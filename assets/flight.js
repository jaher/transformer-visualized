var Xg=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function up(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((p,v)=>i.filter(y=>y.stage===v).length),l=e.map(([p,,v],y)=>{let _=document.createElement("button");return _.style.setProperty("--c",v),_.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+Xg[y]+'"/></svg><span>'+p+"</span>",_.title=p,_.setAttribute("aria-label",p),_.onclick=()=>s(y),n.append(_),_}),c=-1,h=null,f=!1;function u(p){if(p===c||(l[c]?.classList.remove("proposed"),c=p,o.hidden=p<0,p<0))return;let[v,,y]=e[p];l[p].classList.add("proposed"),o.style.setProperty("--c",y);let _=document.createElement("small");_.textContent=a[p],_.setAttribute("aria-label",a[p]+" entries"),o.replaceChildren(v,_)}function d(p){return l.indexOf(p.target.closest("button"))}function g(){h&&(f=!0),h=null,u(-1)}function x(p){g(),l.forEach((v,y)=>{v.classList.toggle("active",y===p),y===p?v.setAttribute("aria-current","location"):v.removeAttribute("aria-current")})}function m(p){if(!h||p.pointerId!==h.id)return;let{centres:v,across:y,rect:_}=h,M=p.clientX,S=p.clientY;if(M<_.left-14||M>_.right+14||S<_.top-14||S>_.bottom+14)return u(-1);let A=y?M:S,T=0;for(let b=1;b<v.length;b++)Math.abs(v[b]-A)<Math.abs(v[T]-A)&&(T=b);u(T)}n.addEventListener("pointerdown",p=>{if(f=!1,!r.matches||!p.isPrimary||p.button!==0)return;let v=d(p);if(v<0)return;let y=n.getBoundingClientRect(),_=y.width>y.height,M=l.map(S=>{let{x:A,y:T,width:b,height:w}=S.getBoundingClientRect();return _?A+.5*b:T+.5*w});h={id:p.pointerId,rect:y,across:_,centres:M},l[v].setPointerCapture(p.pointerId),u(v)}),n.addEventListener("pointermove",m),n.addEventListener("pointerup",p=>{if(!h||p.pointerId!==h.id)return;m(p);let v=c;h=null,u(-1),f=!0,v>=0&&s(v)}),n.addEventListener("click",p=>{f&&p.detail>0&&(p.preventDefault(),p.stopImmediatePropagation()),f=!1},!0);for(let p of["pointercancel","lostpointercapture"])n.addEventListener(p,v=>{v.pointerId===h?.id&&g()});n.addEventListener("pointerover",p=>{r.matches&&!h&&p.pointerType==="mouse"&&u(d(p))}),n.addEventListener("pointerleave",()=>{h||u(-1)}),n.addEventListener("focusin",p=>{r.matches&&!h&&p.target.matches(":focus-visible")&&u(d(p))}),n.addEventListener("focusout",()=>{h||u(-1)}),window.addEventListener("pointerdown",p=>{h&&p.pointerId!==h.id&&g()},!0),window.addEventListener("keydown",p=>{p.key==="Escape"&&g()});for(let p of["resize","blur"])window.addEventListener(p,g);return{select:x}}var Qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},tr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gp=0,ld=1,Wp=2;var hd=1,Xp=2,Ji=3,bs=0,zn=1,qn=2,Ts=0,Cr=1,ei=2,ud=3,dd=4,qp=5,Ys=100,Yp=101,Kp=102,Zp=103,jp=104,Jp=200,$p=201,Qp=202,t1=203,Ac=204,Cc=205,e1=206,n1=207,i1=208,s1=209,r1=210,o1=211,a1=212,c1=213,l1=214,ol=0,al=1,cl=2,Rr=3,ll=4,hl=5,ul=6,dl=7,fl=0,h1=1,u1=2,Es=0,d1=1,f1=2,p1=3,m1=4,g1=5,x1=6,y1=7;var fd=300,zr=301,Br=302,pl=303,ml=304,Ja=306,Rc=1e3,qs=1001,Pc=1002,Xn=1003,v1=1004;var $a=1005;var Qn=1006,gl=1007;var $i=1008;var Fi=1009,pd=1010,md=1011,Ho=1012,xl=1013,Qi=1014,Ui=1015,Go=1016,yl=1017,vl=1018,Wo=1020,gd=35902,xd=35899,yd=1021,vd=1022,pi=1023,Lo=1026,Xo=1027,qo=1028,_l=1029,_d=1030,bl=1031;var Ml=1033,Qa=33776,t0=33777,e0=33778,n0=33779,Sl=35840,wl=35841,Tl=35842,El=35843,Al=36196,Cl=37492,Rl=37496,Pl=37808,Il=37809,Ll=37810,Dl=37811,kl=37812,Fl=37813,Ul=37814,Nl=37815,Ol=37816,zl=37817,Bl=37818,Vl=37819,Hl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Kl=36284,Zl=36285,jl=36286;var Ta=2300,Ic=2301,Ec=2302,td=2400,ed=2401,nd=2402;var _1=3200,b1=3201;var Jl=0,M1=1,As="",Un="srgb",Pr="srgb-linear",Ea="linear",ze="srgb";var Ar=7680;var id=519,S1=512,w1=513,T1=514,bd=515,E1=516,A1=517,C1=518,R1=519,Lc=35044,ts=35048,Md=35040;var Sd="300 es",Ii=2e3,Aa=2001;var Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dp=1234567,Po=Math.PI/180,Do=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ve(n,t,e){return Math.max(t,Math.min(e,n))}function wd(n,t){return(n%t+t)%t}function qg(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Yg(n,t,e){return n!==t?(e-n)/(t-n):0}function Ma(n,t,e){return(1-e)*n+e*t}function Kg(n,t,e,i){return Ma(n,t,1-Math.exp(-e*i))}function Zg(n,t=1){return t-Math.abs(wd(n,t*2)-t)}function jg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jg(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $g(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Qg(n,t){return n+Math.random()*(t-n)}function t4(n){return n*(.5-Math.random())}function e4(n){n!==void 0&&(dp=n);let t=dp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n4(n){return n*Po}function i4(n){return n*Do}function s4(n){return(n&n-1)===0&&n!==0}function r4(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function o4(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a4(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Oe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _e={DEG2RAD:Po,RAD2DEG:Do,generateUUID:vs,clamp:ve,euclideanModulo:wd,mapLinear:qg,inverseLerp:Yg,lerp:Ma,damp:Kg,pingpong:Zg,smoothstep:jg,smootherstep:Jg,randInt:$g,randFloat:Qg,randFloatSpread:t4,seededRandom:e4,degToRad:n4,radToDeg:i4,isPowerOfTwo:s4,ceilPowerOfTwo:r4,floorPowerOfTwo:o4,setQuaternionFromProperEuler:a4,normalize:Oe,denormalize:Pi},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==g){let m=1-a,p=l*u+c*d+h*g+f*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,p*v);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let _=a*v;if(l=l*m+u*_,c=c*m+d*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Au.copy(this).projectOnVector(t),this.sub(Au)}reflect(t){return this.sub(Au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new k,fp=new En,le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],M=s[2],S=s[5],A=s[8];return r[0]=o*x+a*v+l*M,r[3]=o*m+a*y+l*S,r[6]=o*p+a*_+l*A,r[1]=c*x+h*v+f*M,r[4]=c*m+h*y+f*S,r[7]=c*p+h*_+f*A,r[2]=u*x+d*v+g*M,r[5]=u*m+d*y+g*S,r[8]=u*p+d*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Cu.makeScale(t,e)),this}rotate(t){return this.premultiply(Cu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Cu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new le;function Td(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function P1(){let n=Ca("canvas");return n.style.display="block",n}var pp={};function ko(n){n in pp||(pp[n]=!0,console.warn(n))}function I1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var mp=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c4(){let n={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===As?Ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ko("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ko("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Pr]:{primaries:t,whitePoint:i,transfer:Ea,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Ie=c4();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xo,Dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{xo===void 0&&(xo=Ca("canvas")),xo.width=t.width,xo.height=t.height;let s=xo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=xo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l4=0,Fo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l4++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ru(s[o].image)):r.push(Ru(s[o]))}else r=Ru(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ru(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h4=0,Pu=new k,On=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qs,s=qs,r=Qn,o=$i,a=pi,l=Fi,c=n.DEFAULT_ANISOTROPY,h=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h4++}),this.uuid=vs(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rc:t.x=t.x-Math.floor(t.x);break;case qs:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rc:t.y=t.y-Math.floor(t.y);break;case qs:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=fd;On.DEFAULT_ANISOTROPY=1;var We=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,M=(p+1)/2,S=(h+u)/4,A=(f+x)/4,T=(g+m)/4;return y>_&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=A/i):_>M?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=A/r,s=T/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ve(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new On(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends kc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ra=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ai):Ai.fromBufferAttribute(r,o),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Q0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Q0.copy(i.boundingBox)),Q0.applyMatrix4(t.matrixWorld),this.union(Q0)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ma),tc.subVectors(this.max,ma),yo.subVectors(t.a,ma),vo.subVectors(t.b,ma),_o.subVectors(t.c,ma),Bs.subVectors(vo,yo),Vs.subVectors(_o,vo),Sr.subVectors(yo,_o);let e=[0,-Bs.z,Bs.y,0,-Vs.z,Vs.y,0,-Sr.z,Sr.y,Bs.z,0,-Bs.x,Vs.z,0,-Vs.x,Sr.z,0,-Sr.x,-Bs.y,Bs.x,0,-Vs.y,Vs.x,0,-Sr.y,Sr.x,0];return!Iu(e,yo,vo,_o,tc)||(e=[1,0,0,0,1,0,0,0,1],!Iu(e,yo,vo,_o,tc))?!1:(ec.crossVectors(Bs,Vs),e=[ec.x,ec.y,ec.z],Iu(e,yo,vo,_o,tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,Q0=new Me,yo=new k,vo=new k,_o=new k,Bs=new k,Vs=new k,Sr=new k,ma=new k,tc=new k,ec=new k,wr=new k;function Iu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){wr.fromArray(n,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=t.dot(wr),c=e.dot(wr),h=i.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var u4=new Me,ga=new k,Lu=new k,li=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):u4.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ga.subVectors(t,this.center);let e=ga.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ga,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ga.copy(t.center).add(Lu)),this.expandByPoint(ga.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ps=new k,Du=new k,nc=new k,Hs=new k,ku=new k,ic=new k,Fu=new k,Ms=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Du.copy(t).add(e).multiplyScalar(.5),nc.copy(e).sub(t).normalize(),Hs.copy(this.origin).sub(Du);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nc),a=Hs.dot(this.direction),l=-Hs.dot(nc),c=Hs.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Du).addScaledVector(nc,u),d}intersectSphere(t,e){ps.subVectors(t.center,this.origin);let i=ps.dot(this.direction),s=ps.dot(ps)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,i,s,r){ku.subVectors(e,t),ic.subVectors(i,t),Fu.crossVectors(ku,ic);let o=this.direction.dot(Fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hs.subVectors(this.origin,t);let l=a*this.direction.dot(ic.crossVectors(Hs,ic));if(l<0)return null;let c=a*this.direction.dot(ku.cross(Hs));if(c<0||l+c>o)return null;let h=-a*Hs.dot(Fu);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/bo.setFromMatrixColumn(t,0).length(),r=1/bo.setFromMatrixColumn(t,1).length(),o=1/bo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d4,t,f4)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Gs.crossVectors(i,Jn),Gs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Gs.crossVectors(i,Jn)),Gs.normalize(),sc.crossVectors(Jn,Gs),s[0]=Gs.x,s[4]=sc.x,s[8]=Jn.x,s[1]=Gs.y,s[5]=sc.y,s[9]=Jn.y,s[2]=Gs.z,s[6]=sc.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],M=i[15],S=s[0],A=s[4],T=s[8],b=s[12],w=s[1],E=s[5],R=s[9],C=s[13],P=s[2],I=s[6],L=s[10],U=s[14],F=s[3],z=s[7],V=s[11],q=s[15];return r[0]=o*S+a*w+l*P+c*F,r[4]=o*A+a*E+l*I+c*z,r[8]=o*T+a*R+l*L+c*V,r[12]=o*b+a*C+l*U+c*q,r[1]=h*S+f*w+u*P+d*F,r[5]=h*A+f*E+u*I+d*z,r[9]=h*T+f*R+u*L+d*V,r[13]=h*b+f*C+u*U+d*q,r[2]=g*S+x*w+m*P+p*F,r[6]=g*A+x*E+m*I+p*z,r[10]=g*T+x*R+m*L+p*V,r[14]=g*b+x*C+m*U+p*q,r[3]=v*S+y*w+_*P+M*F,r[7]=v*A+y*E+_*I+M*z,r[11]=v*T+y*R+_*L+M*V,r[15]=v*b+y*C+_*U+M*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+m*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=f*m*c-x*u*c+x*l*d-a*m*d-f*l*p+a*u*p,y=g*u*c-h*m*c-g*l*d+o*m*d+h*l*p-o*u*p,_=h*x*c-g*f*c+g*a*d-o*x*d-h*a*p+o*f*p,M=g*f*l-h*x*l-g*a*u+o*x*u+h*a*m-o*f*m,S=e*v+i*y+s*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=v*A,t[1]=(x*u*r-f*m*r-x*s*d+i*m*d+f*s*p-i*u*p)*A,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*A,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*A,t[4]=y*A,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*A,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*A,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*A,t[8]=_*A,t[9]=(g*f*r-h*x*r-g*i*d+e*x*d+h*i*p-e*f*p)*A,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*A,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*A,t[12]=M*A,t[13]=(h*x*s-g*f*s+g*i*u-e*x*u-h*i*m+e*f*m)*A,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,v=l*c,y=l*h,_=l*f,M=i.x,S=i.y,A=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+_)*M,s[2]=(g-y)*M,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(u+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+y)*A,s[9]=(m-v)*A,s[10]=(1-(u+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=bo.set(s[0],s[1],s[2]).length(),o=bo.set(s[4],s[5],s[6]).length(),a=bo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ci.copy(this);let c=1/r,h=1/o,f=1/a;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=h,Ci.elements[5]*=h,Ci.elements[6]*=h,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,e.setFromRotationMatrix(Ci),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Aa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ii,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Aa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},bo=new k,Ci=new de,d4=new k(0,0,0),f4=new k(1,1,1),Gs=new k,sc=new k,Jn=new k,xp=new de,yp=new En,hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yp.setFromEuler(this),this.setFromQuaternion(yp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Uo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p4=0,vp=new k,Mo=new En,ms=new de,rc=new k,xa=new k,m4=new k,g4=new En,_p=new k(1,0,0),bp=new k(0,1,0),Mp=new k(0,0,1),Sp={type:"added"},x4={type:"removed"},So={type:"childadded",child:null},Uu={type:"childremoved",child:null},hn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p4++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new hi,i=new En,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new le}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(_p,t)}rotateY(t){return this.rotateOnAxis(bp,t)}rotateZ(t){return this.rotateOnAxis(Mp,t)}translateOnAxis(t,e){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_p,t)}translateY(t){return this.translateOnAxis(bp,t)}translateZ(t){return this.translateOnAxis(Mp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ms.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rc.copy(t):rc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ms.lookAt(xa,rc,this.up):ms.lookAt(rc,xa,this.up),this.quaternion.setFromRotationMatrix(ms),s&&(ms.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(ms),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sp),So.child=t,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x4),Uu.child=t,this.dispatchEvent(Uu),Uu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sp),So.child=t,this.dispatchEvent(So),So.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,m4),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,g4,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new k(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ri=new k,gs=new k,Nu=new k,xs=new k,wo=new k,To=new k,wp=new k,Ou=new k,zu=new k,Bu=new k,Vu=new We,Hu=new We,Gu=new We,ys=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ri.subVectors(s,e),gs.subVectors(i,e),Nu.subVectors(t,e);let o=Ri.dot(Ri),a=Ri.dot(gs),l=Ri.dot(Nu),c=gs.dot(gs),h=gs.dot(Nu),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xs)===null?!1:xs.x>=0&&xs.y>=0&&xs.x+xs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xs.x),l.addScaledVector(o,xs.y),l.addScaledVector(a,xs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vu.setScalar(0),Hu.setScalar(0),Gu.setScalar(0),Vu.fromBufferAttribute(t,e),Hu.fromBufferAttribute(t,i),Gu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vu,r.x),o.addScaledVector(Hu,r.y),o.addScaledVector(Gu,r.z),o}static isFrontFacing(t,e,i,s){return Ri.subVectors(i,e),gs.subVectors(t,e),Ri.cross(gs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),gs.subVectors(this.a,this.b),Ri.cross(gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;wo.subVectors(s,i),To.subVectors(r,i),Ou.subVectors(t,i);let l=wo.dot(Ou),c=To.dot(Ou);if(l<=0&&c<=0)return e.copy(i);zu.subVectors(t,s);let h=wo.dot(zu),f=To.dot(zu);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(wo,o);Bu.subVectors(t,r);let d=wo.dot(Bu),g=To.dot(Bu);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(To,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return wp.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(wp,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(wo,o).addScaledVector(To,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},L1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},oc={h:0,s:0,l:0};function Wu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=wd(t,1),e=ve(e,0,1),i=ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Wu(o,r,t+1/3),this.g=Wu(o,r,t),this.b=Wu(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=L1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Ie.workingToColorSpace(Tn.copy(this),t),Math.round(ve(Tn.r*255,0,255))*65536+Math.round(ve(Tn.g*255,0,255))*256+Math.round(ve(Tn.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Un){Ie.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ws),this.setHSL(Ws.h+t,Ws.s+e,Ws.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ws),t.getHSL(oc);let i=Ma(Ws.h,oc.h,e),s=Ma(Ws.s,oc.s,e),r=Ma(Ws.l,oc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ot;ot.NAMES=L1;var y4=0,Di=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y4++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Cr,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cr&&(i.blending=this.blending),this.side!==bs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ac&&(i.blendSrc=this.blendSrc),this.blendDst!==Cc&&(i.blendDst=this.blendDst),this.blendEquation!==Ys&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==id&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ji=class extends Di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new k,ac=new Ut,v4=0,bn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v4++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lc,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Lc&&(t.usage=this.usage),t}};var Pa=class extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ia=class extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}},_4=0,ci=new de,Xu=new hn,Eo=new k,$n=new Me,ya=new Me,gn=new k,me=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_4++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Td(t)?Ia:Pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Xu.lookAt(t),Xu.updateMatrix(),this.applyMatrix4(Xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors($n.min,ya.min),$n.expandByPoint(gn),gn.addVectors($n.max,ya.max),$n.expandByPoint(gn)):($n.expandByPoint(ya.min),$n.expandByPoint(ya.max))}$n.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)gn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(gn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)gn.fromBufferAttribute(a,c),l&&(Eo.fromBufferAttribute(t,c),gn.add(Eo)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new k,l[T]=new k;let c=new k,h=new k,f=new k,u=new Ut,d=new Ut,g=new Ut,x=new k,m=new k;function p(T,b,w){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,w),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),d.sub(u),g.sub(u);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(E),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(E),a[T].add(x),a[b].add(x),a[w].add(x),l[T].add(m),l[b].add(m),l[w].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,b=v.length;T<b;++T){let w=v[T],E=w.start,R=w.count;for(let C=E,P=E+R;C<P;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new k,_=new k,M=new k,S=new k;function A(T){M.fromBufferAttribute(s,T),S.copy(M);let b=a[T];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),_.crossVectors(S,b);let E=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,E)}for(let T=0,b=v.length;T<b;++T){let w=v[T],E=w.start,R=w.count;for(let C=E,P=E+R;C<P;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[d++]}return new bn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tp=new de,Tr=new Ms,cc=new li,Ep=new k,lc=new k,hc=new k,uc=new k,qu=new k,dc=new k,Ap=new k,fc=new k,ge=class extends hn{constructor(t=new me,e=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(qu.fromBufferAttribute(f,t),o?dc.addScaledVector(qu,h):dc.addScaledVector(qu.sub(e),h))}e.add(dc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cc.copy(i.boundingSphere),cc.applyMatrix4(r),Tr.copy(t.ray).recast(t.near),!(cc.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(cc,Ep)===null||Tr.origin.distanceToSquared(Ep)>(t.far-t.near)**2))&&(Tp.copy(r).invert(),Tr.copy(t.ray).applyMatrix4(Tp),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Tr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let S=a.getX(_),A=a.getX(_+1),T=a.getX(_+2);s=pc(this,p,t,i,c,h,f,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=pc(this,o,t,i,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,M=y;_<M;_+=3){let S=_,A=_+1,T=_+2;s=pc(this,p,t,i,c,h,f,S,A,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=pc(this,o,t,i,c,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function b4(n,t,e,i,s,r,o,a){let l;if(t.side===zn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bs,a),l===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fc);return c<e.near||c>e.far?null:{distance:c,point:fc.clone(),object:n}}function pc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,lc),n.getVertexPosition(l,hc),n.getVertexPosition(c,uc);let h=b4(n,t,e,i,lc,hc,uc,Ap);if(h){let f=new k;ys.getBarycoord(Ap,lc,hc,uc,f),s&&(h.uv=ys.getInterpolatedAttribute(s,a,l,c,f,new Ut)),r&&(h.uv1=ys.getInterpolatedAttribute(r,a,l,c,f,new Ut)),o&&(h.normal=ys.getInterpolatedAttribute(o,a,l,c,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};ys.getNormal(lc,hc,uc,u.normal),h.face=u,h.barycoord=f}return h}var Mn=class n extends me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function g(x,m,p,v,y,_,M,S,A,T,b){let w=_/A,E=M/T,R=_/2,C=M/2,P=S/2,I=A+1,L=T+1,U=0,F=0,z=new k;for(let V=0;V<L;V++){let q=V*E-C;for(let st=0;st<I;st++){let G=st*w-R;z[x]=G*v,z[m]=q*y,z[p]=P,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[p]=S>0?1:-1,h.push(z.x,z.y,z.z),f.push(st/A),f.push(1-V/T),U+=1}}for(let V=0;V<T;V++)for(let q=0;q<A;q++){let st=u+q+I*V,G=u+q+I*(V+1),tt=u+(q+1)+I*(V+1),it=u+(q+1)+I*V;l.push(st,G,it),l.push(G,tt,it),F+=6}a.addGroup(d,F,b),d+=F,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function An(n){let t={};for(let e=0;e<n.length;e++){let i=Vr(n[e]);for(let s in i)t[s]=i[s]}return t}function M4(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ed(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var D1={clone:Vr,merge:An},S4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends Di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S4,this.fragmentShader=w4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vr(t.uniforms),this.uniformsGroups=M4(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},La=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xs=new k,Cp=new Ut,Rp=new Ut,xn=class extends La{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xs.x,Xs.y).multiplyScalar(-t/Xs.z)}getViewSize(t,e){return this.getViewBounds(t,Cp,Rp),e.subVectors(Rp,Cp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ao=-90,Co=1,Uc=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ao,Co,t,e);s.layers=this.layers,this.add(s);let r=new xn(Ao,Co,t,e);r.layers=this.layers,this.add(r);let o=new xn(Ao,Co,t,e);o.layers=this.layers,this.add(o);let a=new xn(Ao,Co,t,e);a.layers=this.layers,this.add(a);let l=new xn(Ao,Co,t,e);l.layers=this.layers,this.add(l);let c=new xn(Ao,Co,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Da=class extends On{constructor(t=[],e=zr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nc=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Ts});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===$i&&(e.minFilter=Qn),new Uc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Li=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T4={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T4)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ka=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ir=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new k,Ua=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Oe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),i=Oe(i,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Oo=class extends On{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Xn,h=Xn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ro=new de,Pp=new de,mc=[],Ip=new Me,E4=new de,va=new ge,_a=new li,Ks=class extends ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E4)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),Ip.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(Ip)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ro),_a.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(_a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(i),t.ray.intersectsSphere(_a)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ro),Pp.multiplyMatrices(i,Ro),va.matrixWorld=Pp,va.raycast(t,mc);for(let o=0,a=mc.length;o<a;o++){let l=mc[o];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(s*this.count),s,this.count,qo,Ui));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yu=new k,A4=new k,C4=new le,Nn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yu.subVectors(i,e).cross(A4.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||C4.getNormalMatrix(t),s=this.coplanarPoint(Yu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Er=new li,R4=new Ut(.5,.5),gc=new k,Zs=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ii,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-g,M-v).normalize(),s[1].setComponents(c+o,d+h,p+g,M+v).normalize(),s[2].setComponents(c+a,d+f,p+x,M+y).normalize(),s[3].setComponents(c-a,d-f,p-x,M-y).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,d-u,p-m,M-_).normalize();else if(s[4].setComponents(c-l,d-u,p-m,M-_).normalize(),e===Ii)s[5].setComponents(c+l,d+u,p+m,M+_).normalize();else if(e===Aa)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(t){Er.center.set(0,0,0);let e=R4.distanceTo(t.center);return Er.radius=.7071067811865476+e,Er.applyMatrix4(t.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ss=class extends Di{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oc=new k,zc=new k,Lp=new de,ba=new Ms,xc=new li,Ku=new k,Dp=new k,zo=class extends hn{constructor(t=new me,e=new Ss){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Oc.fromBufferAttribute(e,s-1),zc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Oc.distanceTo(zc);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xc.copy(i.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;Lp.copy(s).invert(),ba.copy(t.ray).applyMatrix4(Lp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),y=yc(this,t,ba,l,p,v,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=yc(this,t,ba,l,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=yc(this,t,ba,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=yc(this,t,ba,l,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Oc.fromBufferAttribute(a,s),zc.fromBufferAttribute(a,r),e.distanceSqToSegment(Oc,zc,Ku,Dp)>i)return;Ku.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ku);if(!(c<t.near||c>t.far))return{distance:c,point:Dp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var kp=new k,Fp=new k,Dr=class extends zo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)kp.fromBufferAttribute(e,s),Fp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+kp.distanceTo(Fp);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Bc=class extends Di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Up=new de,sd=new Ms,vc=new li,_c=new k,ui=class extends hn{constructor(t=new me,e=new Bc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;Up.copy(s).invert(),sd.copy(t.ray).applyMatrix4(Up);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=u,x=d;g<x;g++){let m=c.getX(g);_c.fromBufferAttribute(f,m),Np(_c,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let g=u,x=d;g<x;g++)_c.fromBufferAttribute(f,g),Np(_c,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Np(n,t,e,i,s,r,o){let a=sd.distanceSqToPoint(n);if(a<e){let l=new k;sd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var kr=class extends On{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fr=class extends On{constructor(t,e,i=Qi,s,r,o,a=Xn,l=Xn,c,h=Lo,f=1){if(h!==Lo&&h!==Xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Na=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Oa=class n extends me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,x=[],m=i/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function v(){let _=new k,M=new k,S=0,A=(e-t)/i;for(let T=0;T<=r;T++){let b=[],w=T/r,E=w*(e-t)+t;for(let R=0;R<=s;R++){let C=R/s,P=C*l+a,I=Math.sin(P),L=Math.cos(P);M.x=E*I,M.y=-w*i+m,M.z=E*L,f.push(M.x,M.y,M.z),_.set(I,A,L).normalize(),u.push(_.x,_.y,_.z),d.push(C,1-w),b.push(g++)}x.push(b)}for(let T=0;T<s;T++)for(let b=0;b<r;b++){let w=x[b][T],E=x[b+1][T],R=x[b+1][T+1],C=x[b][T+1];(t>0||b!==0)&&(h.push(w,E,C),S+=3),(e>0||b!==r-1)&&(h.push(E,R,C),S+=3)}c.addGroup(p,S,0),p+=S}function y(_){let M=g,S=new Ut,A=new k,T=0,b=_===!0?t:e,w=_===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,m*w,0),u.push(0,w,0),d.push(.5,.5),g++;let E=g;for(let R=0;R<=s;R++){let P=R/s*l+a,I=Math.cos(P),L=Math.sin(P);A.x=b*L,A.y=m*w,A.z=b*I,f.push(A.x,A.y,A.z),u.push(0,w,0),S.x=I*.5+.5,S.y=L*.5*w+.5,d.push(S.x,S.y),g++}for(let R=0;R<s;R++){let C=M+R,P=E+R;_===!0?h.push(P,P+1,C):h.push(P+1,P,C),T+=3}c.addGroup(p,T,_===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vc=class n extends me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new k,_=new k,M=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],_),d(e[S+2],M),l(y,_,M,v)}function l(v,y,_,M){let S=M+1,A=[];for(let T=0;T<=S;T++){A[T]=[];let b=v.clone().lerp(_,T/S),w=y.clone().lerp(_,T/S),E=S-T;for(let R=0;R<=E;R++)R===0&&T===S?A[T][R]=b:A[T][R]=b.clone().lerp(w,R/E)}for(let T=0;T<S;T++)for(let b=0;b<2*(S-T)-1;b++){let w=Math.floor(b/2);b%2===0?(u(A[T][w+1]),u(A[T+1][w]),u(A[T][w])):(u(A[T][w+1]),u(A[T+1][w+1]),u(A[T+1][w]))}}function c(v){let y=new k;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new k;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,M=p(v)/Math.PI+.5;o.push(_,1-M)}g(),f()}function f(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],M=o[v+4],S=Math.max(y,_,M),A=Math.min(y,_,M);S>.9&&A<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),M<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new k,y=new k,_=new k,M=new k,S=new Ut,A=new Ut,T=new Ut;for(let b=0,w=0;b<r.length;b+=9,w+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),T.set(o[w+4],o[w+5]),M.copy(v).add(y).add(_).divideScalar(3);let E=m(M);x(S,w+0,v,E),x(A,w+2,y,E),x(T,w+4,_,E)}}function x(v,y,_,M){M<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=M/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var bc=new k,Mc=new k,Zu=new k,Sc=new ys,za=class extends me{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Po*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=Sc;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Sc.getNormal(Zu),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let v=0;v<3;v++){let y=(v+1)%3,_=f[v],M=f[y],S=Sc[h[v]],A=Sc[h[y]],T=`${_}_${M}`,b=`${M}_${_}`;b in u&&u[b]?(Zu.dot(u[b].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(A.x,A.y,A.z)),u[b]=null):T in u||(u[T]={index0:c[v],index1:c[y],normal:Zu.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:m}=u[g];bc.fromBufferAttribute(a,x),Mc.fromBufferAttribute(a,m),d.push(bc.x,bc.y,bc.z),d.push(Mc.x,Mc.y,Mc.z)}this.setAttribute("position",new ee(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new de;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ve(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ve(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ba=class extends di{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hc=class extends Ba{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var wc=new k,ju=new Ad,Ju=new Ad,$u=new Ad,js=class extends di{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wc.subVectors(s[0],s[1]).add(s[0]),c=wc);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ju.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,m),Ju.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,m),$u.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ju.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ju.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),$u.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ju.calc(l),Ju.calc(l),$u.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Op(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function P4(n,t){let e=1-n;return e*e*t}function I4(n,t){return 2*(1-n)*n*t}function L4(n,t){return n*n*t}function Sa(n,t,e,i){return P4(n,t)+I4(n,e)+L4(n,i)}function D4(n,t){let e=1-n;return e*e*e*t}function k4(n,t){let e=1-n;return 3*e*e*n*t}function F4(n,t){return 3*(1-n)*n*n*t}function U4(n,t){return n*n*n*t}function wa(n,t,e,i,s){return D4(n,t)+k4(n,e)+F4(n,i)+U4(n,s)}var Gc=class extends di{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ws=class extends di{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(wa(t,s.x,r.x,o.x,a.x),wa(t,s.y,r.y,o.y,a.y),wa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends di{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends di{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends di{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends di{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Sa(t,s.x,r.x,o.x),Sa(t,s.y,r.y,o.y),Sa(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends di{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Op(a,l.x,c.x,h.x,f.x),Op(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},N4=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:js,CubicBezierCurve:Gc,CubicBezierCurve3:ws,EllipseCurve:Ba,LineCurve:Wc,LineCurve3:Xc,QuadraticBezierCurve:qc,QuadraticBezierCurve3:Ur,SplineCurve:Yc});var Bo=class n extends Vc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},fi=class n extends me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),M=v+1+c*(p+1),S=v+1+c*p;d.push(y,_,S),d.push(_,M,S)}this.setIndex(d),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Va=class n extends me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new k,g=new Ut;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,y=v,_=v+i+1,M=v+i+2,S=v+1;a.push(y,_,S),a.push(_,M,S)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ha=class n extends me{constructor(t=new Ur(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ut,h=new k,f=[],u=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(u,3)),this.setAttribute("uv",new ee(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,T=Math.sin(A),b=-Math.cos(A);l.x=b*_.x+T*M.x,l.y=b*_.y+T*M.y,l.z=b*_.z+T*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let M=(s+1)*(y-1)+(_-1),S=(s+1)*y+(_-1),A=(s+1)*y+_,T=(s+1)*(y-1)+_;g.push(M,S,T),g.push(S,A,T)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new N4[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ga=class extends Di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Nr=class extends Di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kc=class extends Di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zc=class extends Di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function O4(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Or=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jc=class extends Or{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ed:r=t,a=2*e-i;break;case nd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ed:o=t,l=2*i-e;break;case nd:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+v*o[c+M]+y*o[l+M]+_*o[f+M];return r}},Jc=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},$c=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tc(e,this.TimeBufferType),this.values=Tc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tc(t.times,Array),values:Tc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ta:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case Ec:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&O4(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ec,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ic;var Js=class extends ti{constructor(t,e,i){super(t,e,i)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Ta;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Qc.prototype.ValueTypeName="color";var tl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};tl.prototype.ValueTypeName="number";var el=class extends Or{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)En.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wa=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends ti{constructor(t,e,i){super(t,e,i)}};$s.prototype.ValueTypeName="string";$s.prototype.ValueBufferType=Array;$s.prototype.DefaultInterpolation=Ta;$s.prototype.InterpolantFactoryMethodLinear=void 0;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},k1=new il,sl=class{constructor(t){this.manager=t!==void 0?t:k1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xa=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qa=class extends Xa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qu=new de,zp=new k,Bp=new k,rd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=Fi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zp.setFromMatrixPosition(t.matrixWorld),e.position.copy(zp),Bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bp),e.updateMatrixWorld(),Qu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ya=class extends La{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},od=class extends rd{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vo=class extends Xa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new od}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ka=class extends me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var rl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Cd="\\[\\]\\.:\\/",z4=new RegExp("["+Cd+"]","g"),Rd="[^"+Cd+"]",B4="[^"+Cd.replace("\\.","")+"]",V4=/((?:WC+[\/:])*)/.source.replace("WC",Rd),H4=/(WCOD+)?/.source.replace("WCOD",B4),G4=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),W4=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),X4=new RegExp("^"+V4+H4+G4+W4+"$"),q4=["material","materials","bones","map"],ad=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z4,"")}static parseTrackName(t){let e=X4.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q4.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=ad;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x7=new Float32Array(1);var Vp=new de,Za=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Uo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vp),this}intersectObject(t,e=!0,i=[]){return cd(t,this,i,e),i.sort(Hp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)cd(t[s],this,i,e);return i.sort(Hp),i}};function Hp(n,t){return n.distance-t.distance}function cd(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)cd(r[o],t,e,!0)}}var ki=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ve(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ve(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ja=class extends Zi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Pd(n,t,e,i){let s=Y4(i);switch(e){case yd:return n*t;case qo:return n*t/s.components*s.byteLength;case _l:return n*t/s.components*s.byteLength;case _d:return n*t*2/s.components*s.byteLength;case bl:return n*t*2/s.components*s.byteLength;case vd:return n*t*3/s.components*s.byteLength;case pi:return n*t*4/s.components*s.byteLength;case Ml:return n*t*4/s.components*s.byteLength;case Qa:case t0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case e0:case n0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:case El:return Math.max(n,16)*Math.max(t,8)/4;case Sl:case Tl:return Math.max(n,8)*Math.max(t,8)/2;case Al:case Cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yl:case Kl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Zl:case jl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y4(n){switch(n){case Fi:case pd:return{byteLength:1,components:1};case Ho:case md:case Go:return{byteLength:2,components:1};case yl:case vl:return{byteLength:2,components:4};case Qi:case xl:case Ui:return{byteLength:4,components:1};case gd:case xd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Z4(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var j4=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J4=`#ifdef USE_ALPHAHASH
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
#endif`,$4=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q4=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,n5=`#ifdef USE_AOMAP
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
#endif`,i5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,s5=`#ifdef USE_BATCHING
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
#endif`,r5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,o5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,c5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l5=`#ifdef USE_IRIDESCENCE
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
#endif`,h5=`#ifdef USE_BUMPMAP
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
#endif`,u5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,d5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,p5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,m5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,g5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,x5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v5=`#define PI 3.141592653589793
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
} // validated`,_5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b5=`vec3 transformedNormal = objectNormal;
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
#endif`,M5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E5="gl_FragColor = linearToOutputTexel( gl_FragColor );",A5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C5=`#ifdef USE_ENVMAP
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
#endif`,R5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,P5=`#ifdef USE_ENVMAP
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
#endif`,I5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L5=`#ifdef USE_ENVMAP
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
#endif`,D5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N5=`#ifdef USE_GRADIENTMAP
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
}`,O5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V5=`uniform bool receiveShadow;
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
#endif`,H5=`#ifdef USE_ENVMAP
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
#endif`,G5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,W5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,q5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y5=`PhysicalMaterial material;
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
#endif`,K5=`struct PhysicalMaterial {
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
}`,Z5=`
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
#endif`,j5=`#if defined( RE_IndirectDiffuse )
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
#endif`,J5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q5=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rx=`#if defined( USE_POINTS_UV )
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
#endif`,ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ux=`#ifdef USE_SKINNING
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
#endif`,Nx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$x=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e6=`#include <common>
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
}`,n6=`#if DEPTH_PACKING == 3200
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
}`,i6=`#define DISTANCE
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
}`,s6=`#define DISTANCE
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
}`,r6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o6=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a6=`uniform float scale;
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
}`,c6=`uniform vec3 diffuse;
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
}`,l6=`#include <common>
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
}`,h6=`uniform vec3 diffuse;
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
}`,u6=`#define LAMBERT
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
}`,d6=`#define LAMBERT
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
}`,f6=`#define MATCAP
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
}`,p6=`#define MATCAP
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
}`,m6=`#define NORMAL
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
}`,g6=`#define NORMAL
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
}`,x6=`#define PHONG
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
}`,y6=`#define PHONG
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
}`,v6=`#define STANDARD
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
}`,_6=`#define STANDARD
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
}`,b6=`#define TOON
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
}`,M6=`#define TOON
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
}`,S6=`uniform float size;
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
}`,w6=`uniform vec3 diffuse;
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
}`,T6=`#include <common>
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
}`,E6=`uniform vec3 color;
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
}`,A6=`uniform float rotation;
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
}`,C6=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:j4,alphahash_pars_fragment:J4,alphamap_fragment:$4,alphamap_pars_fragment:Q4,alphatest_fragment:t5,alphatest_pars_fragment:e5,aomap_fragment:n5,aomap_pars_fragment:i5,batching_pars_vertex:s5,batching_vertex:r5,begin_vertex:o5,beginnormal_vertex:a5,bsdfs:c5,iridescence_fragment:l5,bumpmap_pars_fragment:h5,clipping_planes_fragment:u5,clipping_planes_pars_fragment:d5,clipping_planes_pars_vertex:f5,clipping_planes_vertex:p5,color_fragment:m5,color_pars_fragment:g5,color_pars_vertex:x5,color_vertex:y5,common:v5,cube_uv_reflection_fragment:_5,defaultnormal_vertex:b5,displacementmap_pars_vertex:M5,displacementmap_vertex:S5,emissivemap_fragment:w5,emissivemap_pars_fragment:T5,colorspace_fragment:E5,colorspace_pars_fragment:A5,envmap_fragment:C5,envmap_common_pars_fragment:R5,envmap_pars_fragment:P5,envmap_pars_vertex:I5,envmap_physical_pars_fragment:H5,envmap_vertex:L5,fog_vertex:D5,fog_pars_vertex:k5,fog_fragment:F5,fog_pars_fragment:U5,gradientmap_pars_fragment:N5,lightmap_pars_fragment:O5,lights_lambert_fragment:z5,lights_lambert_pars_fragment:B5,lights_pars_begin:V5,lights_toon_fragment:G5,lights_toon_pars_fragment:W5,lights_phong_fragment:X5,lights_phong_pars_fragment:q5,lights_physical_fragment:Y5,lights_physical_pars_fragment:K5,lights_fragment_begin:Z5,lights_fragment_maps:j5,lights_fragment_end:J5,logdepthbuf_fragment:$5,logdepthbuf_pars_fragment:Q5,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ox,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:dx,normal_fragment_begin:fx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Mx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Tx,project_vertex:Ex,dithering_fragment:Ax,dithering_pars_fragment:Cx,roughnessmap_fragment:Rx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:kx,skinbase_vertex:Fx,skinning_pars_vertex:Ux,skinning_vertex:Nx,skinnormal_vertex:Ox,specularmap_fragment:zx,specularmap_pars_fragment:Bx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Hx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Kx,background_vert:Zx,background_frag:jx,backgroundCube_vert:Jx,backgroundCube_frag:$x,cube_vert:Qx,cube_frag:t6,depth_vert:e6,depth_frag:n6,distanceRGBA_vert:i6,distanceRGBA_frag:s6,equirect_vert:r6,equirect_frag:o6,linedashed_vert:a6,linedashed_frag:c6,meshbasic_vert:l6,meshbasic_frag:h6,meshlambert_vert:u6,meshlambert_frag:d6,meshmatcap_vert:f6,meshmatcap_frag:p6,meshnormal_vert:m6,meshnormal_frag:g6,meshphong_vert:x6,meshphong_frag:y6,meshphysical_vert:v6,meshphysical_frag:_6,meshtoon_vert:b6,meshtoon_frag:M6,points_vert:S6,points_frag:w6,shadow_vert:T6,shadow_frag:E6,sprite_vert:A6,sprite_frag:C6},zt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},es={basic:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ot(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:An([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:An([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:An([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ot(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:An([zt.points,zt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:An([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:An([zt.common,zt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:An([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:An([zt.sprite,zt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:An([zt.common,zt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:An([zt.lights,zt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};es.physical={uniforms:An([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var $l={r:0,b:0,g:0},Hr=new hi,R6=new de;function P6(n,t,e,i,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,M=g(y);M===null?p(a,l):M&&M.isColor&&(p(M,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===Ja)?(h===void 0&&(h=new ge(new Mn(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Vr(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Hr.copy(_.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(R6.makeRotationFromEuler(Hr)),h.material.toneMapped=Ie.getTransfer(M.colorSpace)!==ze,(f!==M||u!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ge(new fi(2,2),new he({name:"BackgroundMaterial",uniforms:Vr(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(M.colorSpace)!==ze,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB($l,Ed(n)),i.buffers.color.setClear($l.r,$l.g,$l.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:v}}function I6(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(w,E,R,C,P){let I=!1,L=f(C,R,E);r!==L&&(r=L,c(r.object)),I=d(w,C,R,P),I&&g(w,C,R,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(w,E,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,E,R){let C=R.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[E.id];I===void 0&&(I={},P[E.id]=I);let L=I[C];return L===void 0&&(L=u(l()),I[C]=L),L}function u(w){let E=[],R=[],C=[];for(let P=0;P<e;P++)E[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:w,attributes:{},index:null}}function d(w,E,R,C){let P=r.attributes,I=E.attributes,L=0,U=R.getAttributes();for(let F in U)if(U[F].location>=0){let V=P[F],q=I[F];if(q===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(q=w.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;L++}return r.attributesNum!==L||r.index!==C}function g(w,E,R,C){let P={},I=E.attributes,L=0,U=R.getAttributes();for(let F in U)if(U[F].location>=0){let V=I[F];V===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),P[F]=q,L++}r.attributes=P,r.attributesNum=L,r.index=C}function x(){let w=r.newAttributes;for(let E=0,R=w.length;E<R;E++)w[E]=0}function m(w){p(w,0)}function p(w,E){let R=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;R[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),P[w]!==E&&(n.vertexAttribDivisor(w,E),P[w]=E)}function v(){let w=r.newAttributes,E=r.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==w[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function y(w,E,R,C,P,I,L){L===!0?n.vertexAttribIPointer(w,E,R,P,I):n.vertexAttribPointer(w,E,R,C,P,I)}function _(w,E,R,C){x();let P=C.attributes,I=R.getAttributes(),L=E.defaultAttributeValues;for(let U in I){let F=I[U];if(F.location>=0){let z=P[U];if(z===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let V=z.normalized,q=z.itemSize,st=t.get(z);if(st===void 0)continue;let G=st.buffer,tt=st.type,it=st.bytesPerElement,W=tt===n.INT||tt===n.UNSIGNED_INT||z.gpuType===xl;if(z.isInterleavedBufferAttribute){let $=z.data,ft=$.stride,mt=z.offset;if($.isInstancedInterleavedBuffer){for(let Tt=0;Tt<F.locationSize;Tt++)p(F.location+Tt,$.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)m(F.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,G);for(let Tt=0;Tt<F.locationSize;Tt++)y(F.location+Tt,q/F.locationSize,tt,V,ft*it,(mt+q/F.locationSize*Tt)*it,W)}else{if(z.isInstancedBufferAttribute){for(let $=0;$<F.locationSize;$++)p(F.location+$,z.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<F.locationSize;$++)m(F.location+$);n.bindBuffer(n.ARRAY_BUFFER,G);for(let $=0;$<F.locationSize;$++)y(F.location+$,q/F.locationSize,tt,V,q*it,q/F.locationSize*$*it,W)}}else if(L!==void 0){let V=L[U];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(F.location,V);break;case 3:n.vertexAttrib3fv(F.location,V);break;case 4:n.vertexAttrib4fv(F.location,V);break;default:n.vertexAttrib1fv(F.location,V)}}}}v()}function M(){T();for(let w in i){let E=i[w];for(let R in E){let C=E[R];for(let P in C)h(C[P].object),delete C[P];delete E[R]}delete i[w]}}function S(w){if(i[w.id]===void 0)return;let E=i[w.id];for(let R in E){let C=E[R];for(let P in C)h(C[P].object),delete C[P];delete E[R]}delete i[w.id]}function A(w){for(let E in i){let R=i[E];if(R[w.id]===void 0)continue;let C=R[w.id];for(let P in C)h(C[P].object),delete C[P];delete R[w.id]}}function T(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function L6(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D6(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==pi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===Go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Fi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ui&&!T)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:M,maxSamples:S}}function k6(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Nn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,u,y,d);for(let M=0;M!==y;++M)_[M]=e[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function F6(n){let t=new WeakMap;function e(o,a){return a===pl?o.mapping=zr:a===ml&&(o.mapping=Br),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===pl||a===ml)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Nc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ko=4,F1=[.125,.215,.35,.446,.526,.582],Xr=20,Id=new Ya,U1=new ot,Ld=null,Dd=0,kd=0,Fd=!1,Wr=(1+Math.sqrt(5))/2,Yo=1/Wr,N1=[new k(-Wr,Yo,0),new k(Wr,Yo,0),new k(-Yo,0,Wr),new k(Yo,0,Wr),new k(0,Wr,-Yo),new k(0,Wr,Yo),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],U6=new k,eh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=U6}=r;Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ld,Dd,kd),this._renderer.xr.enabled=Fd,t.scissorTest=!1,Ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),kd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:Go,format:pi,colorSpace:Pr,depthBuffer:!1},s=O1(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O1(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=N6(r)),this._blurMaterial=O6(r,t,e)}return s}_compileMaterial(t){let e=new ge(this._lodPlanes[0],t);this._renderer.compile(e,Id)}_sceneToCubeUV(t,e,i,s,r){let l=new xn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(U1),f.toneMapping=Es,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ji({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),m=new ge(new Mn,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(U1),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;Ql(s,_*M,y>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===zr||t.mapping===Br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=B1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ql(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Id)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=N1[(s-r-1)%N1.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ge(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Xr;m>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xr}`);let p=[],v=0;for(let A=0;A<Xr;++A){let T=A/x,b=Math.exp(-T*T/2);p.push(b),A===0?v+=b:A<m&&(v+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-i;let _=this._sizeLods[s],M=3*_*(s>y-Ko?s-y+Ko:0),S=4*(this._cubeSize-_);Ql(e,M,S,3*_,2*_),l.setRenderTarget(e),l.render(f,Id)}};function N6(n){let t=[],e=[],i=[],s=n,r=n-Ko+1+F1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Ko?l=F1[o-n+Ko-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,T=S>2?0:-1,b=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];v.set(b,x*g*S),y.set(u,m*g*S);let w=[S,S,S,S,S,S];_.set(w,p*g*S)}let M=new me;M.setAttribute("position",new bn(v,x)),M.setAttribute("uv",new bn(y,m)),M.setAttribute("faceIndex",new bn(_,p)),t.push(M),s>Ko&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function O1(n,t,e){let i=new yn(n,t,e);return i.texture.mapping=Ja,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ql(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function O6(n,t,e){let i=new Float32Array(Xr),s=new k(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function z1(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xd(),fragmentShader:`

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
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function B1(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ts,depthTest:!1,depthWrite:!1})}function Xd(){return`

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
	`}function z6(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===pl||l===ml,h=l===zr||l===Br;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new eh(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new eh(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function B6(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ko("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function V6(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let M=v[y+0],S=v[y+1],A=v[y+2];u.push(M,S,S,A,A,M)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let M=y+0,S=y+1,A=y+2;u.push(M,S,S,A,A,M)}}else return;let m=new(Td(u)?Ia:Pa)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function H6(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,u*o,g),e.update(d,i,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function G6(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function W6(n,t,e){let i=new WeakMap,s=new We;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,M=1;_>t.maxTextureSize&&(M=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*M*4*f),A=new Ra(S,_,M,f);A.type=Ui,A.needsUpdate=!0;let T=y*4;for(let w=0;w<f;w++){let E=m[w],R=p[w],C=v[w],P=_*M*4*w;for(let I=0;I<E.count;I++){let L=I*T;d===!0&&(s.fromBufferAttribute(E,I),S[P+L+0]=s.x,S[P+L+1]=s.y,S[P+L+2]=s.z,S[P+L+3]=0),g===!0&&(s.fromBufferAttribute(R,I),S[P+L+4]=s.x,S[P+L+5]=s.y,S[P+L+6]=s.z,S[P+L+7]=0),x===!0&&(s.fromBufferAttribute(C,I),S[P+L+8]=s.x,S[P+L+9]=s.y,S[P+L+10]=s.z,S[P+L+11]=C.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new Ut(_,M)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function X6(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var rm=new On,V1=new Fr(1,1),om=new Ra,am=new Fc,cm=new Da,H1=[],G1=[],W1=new Float32Array(16),X1=new Float32Array(9),q1=new Float32Array(4);function jo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=H1[s];if(r===void 0&&(r=new Float32Array(s),H1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function dn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ih(n,t){let e=G1[t];e===void 0&&(e=new Int32Array(t),G1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function q6(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Y6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function K6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function Z6(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function j6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;q1.set(i),n.uniformMatrix2fv(this.addr,!1,q1),fn(e,i)}}function J6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;X1.set(i),n.uniformMatrix3fv(this.addr,!1,X1),fn(e,i)}}function $6(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(dn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,i))return;W1.set(i),n.uniformMatrix4fv(this.addr,!1,W1),fn(e,i)}}function Q6(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function iy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function ay(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(V1.compareFunction=bd,r=V1):r=rm,e.setTexture2D(t||r,s)}function cy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||am,s)}function ly(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cm,s)}function hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||om,s)}function uy(n){switch(n){case 5126:return q6;case 35664:return Y6;case 35665:return K6;case 35666:return Z6;case 35674:return j6;case 35675:return J6;case 35676:return $6;case 5124:case 35670:return Q6;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return oy;case 35678:case 36198:case 36298:case 36306:case 35682:return ay;case 35679:case 36299:case 36307:return cy;case 35680:case 36300:case 36308:case 36293:return ly;case 36289:case 36303:case 36311:case 36292:return hy}}function dy(n,t){n.uniform1fv(this.addr,t)}function fy(n,t){let e=jo(t,this.size,2);n.uniform2fv(this.addr,e)}function py(n,t){let e=jo(t,this.size,3);n.uniform3fv(this.addr,e)}function my(n,t){let e=jo(t,this.size,4);n.uniform4fv(this.addr,e)}function gy(n,t){let e=jo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xy(n,t){let e=jo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yy(n,t){let e=jo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vy(n,t){n.uniform1iv(this.addr,t)}function _y(n,t){n.uniform2iv(this.addr,t)}function by(n,t){n.uniform3iv(this.addr,t)}function My(n,t){n.uniform4iv(this.addr,t)}function Sy(n,t){n.uniform1uiv(this.addr,t)}function wy(n,t){n.uniform2uiv(this.addr,t)}function Ty(n,t){n.uniform3uiv(this.addr,t)}function Ey(n,t){n.uniform4uiv(this.addr,t)}function Ay(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||rm,r[o])}function Cy(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||am,r[o])}function Ry(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cm,r[o])}function Py(n,t,e){let i=this.cache,s=t.length,r=ih(e,s);dn(i,r)||(n.uniform1iv(this.addr,r),fn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||om,r[o])}function Iy(n){switch(n){case 5126:return dy;case 35664:return fy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return yy;case 5124:case 35670:return vy;case 35667:case 35671:return _y;case 35668:case 35672:return by;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return wy;case 36295:return Ty;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Py}}var Nd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uy(e.type)}},Od=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iy(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ud=/(\w+)(\])?(\[|\.)?/g;function Y1(n,t){n.seq.push(t),n.map[t.id]=t}function Ly(n,t,e){let i=n.name,s=i.length;for(Ud.lastIndex=0;;){let r=Ud.exec(i),o=Ud.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Y1(e,c===void 0?new Nd(a,n,t):new Od(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new zd(a),Y1(e,f)),e=f}}}var Zo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ly(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function K1(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Dy=37297,ky=0;function Fy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Z1=new le;function Uy(n){Ie._getMatrix(Z1,Ie.workingColorSpace,n);let t=`mat3( ${Z1.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case Ea:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function j1(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fy(n.getShaderSource(t),a)}else return r}function Ny(n,t){let e=Uy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Oy(n,t){let e;switch(t){case d1:e="Linear";break;case f1:e="Reinhard";break;case p1:e="Cineon";break;case m1:e="ACESFilmic";break;case x1:e="AgX";break;case y1:e="Neutral";break;case g1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var th=new k;function zy(){Ie.getLuminanceCoefficients(th);let n=th.x.toFixed(4),t=th.y.toFixed(4),e=th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(i0).join(`
`)}function Vy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function i0(n){return n!==""}function J1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bd(n){return n.replace(Gy,Xy)}var Wy=new Map;function Xy(n,t){let e=be[t];if(e===void 0){let i=Wy.get(t);if(i!==void 0)e=be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bd(e)}var qy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q1(n){return n.replace(qy,Yy)}function Yy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ky(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hd?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Zy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Br:t="ENVMAP_TYPE_CUBE";break;case Ja:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Br&&(t="ENVMAP_MODE_REFRACTION"),t}function Jy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fl:t="ENVMAP_BLENDING_MULTIPLY";break;case h1:t="ENVMAP_BLENDING_MIX";break;case u1:t="ENVMAP_BLENDING_ADD";break}return t}function $y(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Ky(e),c=Zy(e),h=jy(e),f=Jy(e),u=$y(e),d=By(e),g=Vy(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(i0).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(i0).join(`
`),p.length>0&&(p+=`
`)):(m=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(i0).join(`
`),p=[tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Es?"#define TONE_MAPPING":"",e.toneMapping!==Es?be.tonemapping_pars_fragment:"",e.toneMapping!==Es?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,Ny("linearToOutputTexel",e.outputColorSpace),zy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(i0).join(`
`)),o=Bd(o),o=J1(o,e),o=$1(o,e),a=Bd(a),a=J1(a,e),a=$1(a,e),o=Q1(o),a=Q1(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,M=K1(s,s.VERTEX_SHADER,y),S=K1(s,s.FRAGMENT_SHADER,_);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(E){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",C=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",I=R.trim(),L=C.trim(),U=P.trim(),F=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let V=j1(s,M,"vertex"),q=j1(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+I+`
`+V+`
`+q)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||U==="")&&(z=!1);z&&(E.diagnostics={runnable:F,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:U,prefix:p}})}s.deleteShader(M),s.deleteShader(S),T=new Zo(s,x),b=Hy(s,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Dy)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ky++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var tv=0,Vd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hd(t),e.set(t,i)),i}},Hd=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(n,t,e,i,s,r,o){let a=new Uo,l=new Vd,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,E,R,C){let P=R.fog,I=C.geometry,L=b.isMeshStandardMaterial?R.environment:null,U=(b.isMeshStandardMaterial?e:t).get(b.envMap||L),F=U&&U.mapping===Ja?U.image.height:null,z=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=V!==void 0?V.length:0,st=0;I.morphAttributes.position!==void 0&&(st=1),I.morphAttributes.normal!==void 0&&(st=2),I.morphAttributes.color!==void 0&&(st=3);let G,tt,it,W;if(z){let Le=es[z];G=Le.vertexShader,tt=Le.fragmentShader}else G=b.vertexShader,tt=b.fragmentShader,l.update(b),it=l.getVertexShaderID(b),W=l.getFragmentShaderID(b);let $=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),mt=C.isInstancedMesh===!0,Tt=C.isBatchedMesh===!0,yt=!!b.map,$t=!!b.matcap,B=!!U,Zt=!!b.aoMap,At=!!b.lightMap,Dt=!!b.bumpMap,Rt=!!b.normalMap,K=!!b.displacementMap,Y=!!b.emissiveMap,lt=!!b.metalnessMap,Lt=!!b.roughnessMap,Vt=b.anisotropy>0,O=b.clearcoat>0,D=b.dispersion>0,Z=b.iridescence>0,nt=b.sheen>0,dt=b.transmission>0,rt=Vt&&!!b.anisotropyMap,Yt=O&&!!b.clearcoatMap,bt=O&&!!b.clearcoatNormalMap,Xt=O&&!!b.clearcoatRoughnessMap,Ht=Z&&!!b.iridescenceMap,xt=Z&&!!b.iridescenceThicknessMap,Ct=nt&&!!b.sheenColorMap,ne=nt&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,It=!!b.specularColorMap,te=!!b.specularIntensityMap,X=dt&&!!b.transmissionMap,vt=dt&&!!b.thicknessMap,Et=!!b.gradientMap,Gt=!!b.alphaMap,Mt=b.alphaTest>0,pt=!!b.alphaHash,Qt=!!b.extensions,ie=Es;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ie=n.toneMapping);let Ve={shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:tt,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&C._colorsTexture!==null,instancing:mt,instancingColor:mt&&C.instanceColor!==null,instancingMorph:mt&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Pr,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:$t,envMap:B,envMapMode:B&&U.mapping,envMapCubeUVHeight:F,aoMap:Zt,lightMap:At,bumpMap:Dt,normalMap:Rt,displacementMap:u&&K,emissiveMap:Y,normalMapObjectSpace:Rt&&b.normalMapType===M1,normalMapTangentSpace:Rt&&b.normalMapType===Jl,metalnessMap:lt,roughnessMap:Lt,anisotropy:Vt,anisotropyMap:rt,clearcoat:O,clearcoatMap:Yt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Xt,dispersion:D,iridescence:Z,iridescenceMap:Ht,iridescenceThicknessMap:xt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:ne,specularMap:Pt,specularColorMap:It,specularIntensityMap:te,transmission:dt,transmissionMap:X,thicknessMap:vt,gradientMap:Et,opaque:b.transparent===!1&&b.blending===Cr&&b.alphaToCoverage===!1,alphaMap:Gt,alphaTest:Mt,alphaHash:pt,combine:b.combine,mapUv:yt&&x(b.map.channel),aoMapUv:Zt&&x(b.aoMap.channel),lightMapUv:At&&x(b.lightMap.channel),bumpMapUv:Dt&&x(b.bumpMap.channel),normalMapUv:Rt&&x(b.normalMap.channel),displacementMapUv:K&&x(b.displacementMap.channel),emissiveMapUv:Y&&x(b.emissiveMap.channel),metalnessMapUv:lt&&x(b.metalnessMap.channel),roughnessMapUv:Lt&&x(b.roughnessMap.channel),anisotropyMapUv:rt&&x(b.anisotropyMap.channel),clearcoatMapUv:Yt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&x(b.sheenRoughnessMap.channel),specularMapUv:Pt&&x(b.specularMap.channel),specularColorMapUv:It&&x(b.specularColorMap.channel),specularIntensityMapUv:te&&x(b.specularIntensityMap.channel),transmissionMapUv:X&&x(b.transmissionMap.channel),thicknessMapUv:vt&&x(b.thicknessMap.channel),alphaMapUv:Gt&&x(b.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Rt||Vt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(yt||Gt),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ft,skinning:C.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:st,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===ze,decodeVideoTextureEmissive:Y&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===ze,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qn,flipSided:b.side===zn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Qt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&b.extensions.multiDraw===!0||Tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let E in b.defines)w.push(E),w.push(b.defines[E]);return b.isRawShaderMaterial===!1&&(v(w,b),y(w,b),w.push(n.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function v(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function y(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let w=g[b.type],E;if(w){let R=es[w];E=D1.clone(R.uniforms)}else E=b.uniforms;return E}function M(b,w){let E;for(let R=0,C=h.length;R<C;R++){let P=h[R];if(P.cacheKey===w){E=P,++E.usedTimes;break}}return E===void 0&&(E=new Qy(n,w,b,r),h.push(E)),E}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:h,dispose:T}}function nv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function iv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function em(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function nm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||iv),i.length>1&&i.sort(u||em),s.length>1&&s.sort(u||em)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function sv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new nm,n.set(i,[o])):s>=r.length?(o=new nm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function rv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new ot};break;case"SpotLight":e={position:new k,direction:new k,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function ov(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var av=0;function cv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lv(n){let t=new rv,e=ov(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new de,o=new de;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,M=0,S=0,A=0;c.sort(cv);for(let b=0,w=c.length;b<w;b++){let E=c[b],R=E.color,C=E.intensity,P=E.distance,I=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=R.r*C,f+=R.g*C,u+=R.b*C;else if(E.isLightProbe){for(let L=0;L<9;L++)i.probe[L].addScaledVector(E.sh.coefficients[L],C);A++}else if(E.isDirectionalLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let U=E.shadow,F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=E.shadow.matrix,v++}i.directional[d]=L,d++}else if(E.isSpotLight){let L=t.get(E);L.position.setFromMatrixPosition(E.matrixWorld),L.color.copy(R).multiplyScalar(C),L.distance=P,L.coneCos=Math.cos(E.angle),L.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),L.decay=E.decay,i.spot[x]=L;let U=E.shadow;if(E.map&&(i.spotLightMap[M]=E.map,M++,U.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[x]=U.matrix,E.castShadow){let F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=I,_++}x++}else if(E.isRectAreaLight){let L=t.get(E);L.color.copy(R).multiplyScalar(C),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=L,m++}else if(E.isPointLight){let L=t.get(E);if(L.color.copy(E.color).multiplyScalar(E.intensity),L.distance=E.distance,L.decay=E.decay,E.castShadow){let U=E.shadow,F=e.get(E);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=E.shadow.matrix,y++}i.point[g]=L,g++}else if(E.isHemisphereLight){let L=t.get(E);L.skyColor.copy(E.color).multiplyScalar(C),L.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[p]=L,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=zt.LTC_FLOAT_1,i.rectAreaLTC2=zt.LTC_FLOAT_2):(i.rectAreaLTC1=zt.LTC_HALF_1,i.rectAreaLTC2=zt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==v||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==M||T.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,T.directionalLength=d,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=v,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=M,T.numLightProbes=A,i.version=av++)}function l(c,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function im(n){let t=new lv(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function hv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new im(n),t.set(s,[a])):r>=o.length?(a=new im(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function fv(n,t,e){let i=new Zs,s=new Ut,r=new Ut,o=new We,a=new Kc({depthPacking:b1}),l=new Zc,c={},h=e.maxTextureSize,f={[bs]:zn,[zn]:bs,[qn]:qn},u=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:uv,fragmentShader:dv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ge(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hd;let p=this.type;this.render=function(S,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),w=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ts),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==Ji&&this.type===Ji,P=p===Ji&&this.type!==Ji;for(let I=0,L=S.length;I<L;I++){let U=S[I],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();if(s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y)),F.map===null||C===!0||P===!0){let q=this.type!==Ji?{minFilter:Xn,magFilter:Xn}:{};F.map!==null&&F.map.dispose(),F.map=new yn(s.x,s.y,q),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let V=F.getViewportCount();for(let q=0;q<V;q++){let st=F.getViewport(q);o.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),R.viewport(o),F.updateMatrices(U,q),i=F.getFrustum(),_(A,T,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===Ji&&v(F,T),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,w,E)};function v(S,A){let T=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,T,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,T,d,x,null)}function y(S,A,T,b){let w=null,E=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)w=E;else if(w=T.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=w.uuid,C=A.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let I=P[C];I===void 0&&(I=w.clone(),P[C]=I,A.addEventListener("dispose",M)),w=I}if(w.visible=A.visible,w.wireframe=A.wireframe,b===Ji?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:f[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=n.properties.get(w);R.light=T}return w}function _(S,A,T,b,w){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Ji)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let C=t.update(S),P=S.material;if(Array.isArray(P)){let I=C.groups;for(let L=0,U=I.length;L<U;L++){let F=I[L],z=P[F.materialIndex];if(z&&z.visible){let V=y(S,z,b,w);S.onBeforeShadow(n,S,A,T,C,V,F),n.renderBufferDirect(T,null,C,V,S,F),S.onAfterShadow(n,S,A,T,C,V,F)}}}else if(P.visible){let I=y(S,P,b,w);S.onBeforeShadow(n,S,A,T,C,I,null),n.renderBufferDirect(T,null,C,I,S,null),S.onAfterShadow(n,S,A,T,C,I,null)}}let R=S.children;for(let C=0,P=R.length;C<P;C++)_(R[C],A,T,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let T in c){let b=c[T],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var pv={[ol]:al,[cl]:ul,[ll]:dl,[Rr]:hl,[al]:ol,[ul]:cl,[dl]:ll,[hl]:Rr};function mv(n,t){function e(){let X=!1,vt=new We,Et=null,Gt=new We(0,0,0,0);return{setMask:function(Mt){Et!==Mt&&!X&&(n.colorMask(Mt,Mt,Mt,Mt),Et=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,pt,Qt,ie,Ve){Ve===!0&&(Mt*=ie,pt*=ie,Qt*=ie),vt.set(Mt,pt,Qt,ie),Gt.equals(vt)===!1&&(n.clearColor(Mt,pt,Qt,ie),Gt.copy(vt))},reset:function(){X=!1,Et=null,Gt.set(-1,0,0,0)}}}function i(){let X=!1,vt=!1,Et=null,Gt=null,Mt=null;return{setReversed:function(pt){if(vt!==pt){let Qt=t.get("EXT_clip_control");pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),vt=pt;let ie=Mt;Mt=null,this.setClear(ie)}},getReversed:function(){return vt},setTest:function(pt){pt?$(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(pt){Et!==pt&&!X&&(n.depthMask(pt),Et=pt)},setFunc:function(pt){if(vt&&(pt=pv[pt]),Gt!==pt){switch(pt){case ol:n.depthFunc(n.NEVER);break;case al:n.depthFunc(n.ALWAYS);break;case cl:n.depthFunc(n.LESS);break;case Rr:n.depthFunc(n.LEQUAL);break;case ll:n.depthFunc(n.EQUAL);break;case hl:n.depthFunc(n.GEQUAL);break;case ul:n.depthFunc(n.GREATER);break;case dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Gt=pt}},setLocked:function(pt){X=pt},setClear:function(pt){Mt!==pt&&(vt&&(pt=1-pt),n.clearDepth(pt),Mt=pt)},reset:function(){X=!1,Et=null,Gt=null,Mt=null,vt=!1}}}function s(){let X=!1,vt=null,Et=null,Gt=null,Mt=null,pt=null,Qt=null,ie=null,Ve=null;return{setTest:function(Le){X||(Le?$(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Le){vt!==Le&&!X&&(n.stencilMask(Le),vt=Le)},setFunc:function(Le,ht,Jt){(Et!==Le||Gt!==ht||Mt!==Jt)&&(n.stencilFunc(Le,ht,Jt),Et=Le,Gt=ht,Mt=Jt)},setOp:function(Le,ht,Jt){(pt!==Le||Qt!==ht||ie!==Jt)&&(n.stencilOp(Le,ht,Jt),pt=Le,Qt=ht,ie=Jt)},setLocked:function(Le){X=Le},setClear:function(Le){Ve!==Le&&(n.clearStencil(Le),Ve=Le)},reset:function(){X=!1,vt=null,Et=null,Gt=null,Mt=null,pt=null,Qt=null,ie=null,Ve=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,M=null,S=null,A=new ot(0,0,0),T=0,b=!1,w=null,E=null,R=null,C=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,U=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=U>=2);let z=null,V={},q=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),G=new We().fromArray(q),tt=new We().fromArray(st);function it(X,vt,Et,Gt){let Mt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(X,pt),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Et;Qt++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Gt,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D(vt+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return pt}let W={};W[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Rr),Dt(!1),Rt(ld),$(n.CULL_FACE),Zt(Ts);function $(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function ft(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function mt(X,vt){return f[X]!==vt?(n.bindFramebuffer(X,vt),f[X]=vt,X===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),X===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Tt(X,vt){let Et=d,Gt=!1;if(X){Et=u.get(vt),Et===void 0&&(Et=[],u.set(vt,Et));let Mt=X.textures;if(Et.length!==Mt.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Qt=Mt.length;pt<Qt;pt++)Et[pt]=n.COLOR_ATTACHMENT0+pt;Et.length=Mt.length,Gt=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,Gt=!0);Gt&&n.drawBuffers(Et)}function yt(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let $t={[Ys]:n.FUNC_ADD,[Yp]:n.FUNC_SUBTRACT,[Kp]:n.FUNC_REVERSE_SUBTRACT};$t[Zp]=n.MIN,$t[jp]=n.MAX;let B={[Jp]:n.ZERO,[$p]:n.ONE,[Qp]:n.SRC_COLOR,[Ac]:n.SRC_ALPHA,[r1]:n.SRC_ALPHA_SATURATE,[i1]:n.DST_COLOR,[e1]:n.DST_ALPHA,[t1]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[s1]:n.ONE_MINUS_DST_COLOR,[n1]:n.ONE_MINUS_DST_ALPHA,[o1]:n.CONSTANT_COLOR,[a1]:n.ONE_MINUS_CONSTANT_COLOR,[c1]:n.CONSTANT_ALPHA,[l1]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(X,vt,Et,Gt,Mt,pt,Qt,ie,Ve,Le){if(X===Ts){x===!0&&(ft(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),X!==qp){if(X!==m||Le!==b){if((p!==Ys||_!==Ys)&&(n.blendEquation(n.FUNC_ADD),p=Ys,_=Ys),Le)switch(X){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case ud:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ud:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}v=null,y=null,M=null,S=null,A.set(0,0,0),T=0,m=X,b=Le}return}Mt=Mt||vt,pt=pt||Et,Qt=Qt||Gt,(vt!==p||Mt!==_)&&(n.blendEquationSeparate($t[vt],$t[Mt]),p=vt,_=Mt),(Et!==v||Gt!==y||pt!==M||Qt!==S)&&(n.blendFuncSeparate(B[Et],B[Gt],B[pt],B[Qt]),v=Et,y=Gt,M=pt,S=Qt),(ie.equals(A)===!1||Ve!==T)&&(n.blendColor(ie.r,ie.g,ie.b,Ve),A.copy(ie),T=Ve),m=X,b=!1}function At(X,vt){X.side===qn?ft(n.CULL_FACE):$(n.CULL_FACE);let Et=X.side===zn;vt&&(Et=!Et),Dt(Et),X.blending===Cr&&X.transparent===!1?Zt(Ts):Zt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Gt=X.stencilWrite;a.setTest(Gt),Gt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Y(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(X){w!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),w=X)}function Rt(X){X!==Gp?($(n.CULL_FACE),X!==E&&(X===ld?n.cullFace(n.BACK):X===Wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),E=X}function K(X){X!==R&&(L&&n.lineWidth(X),R=X)}function Y(X,vt,Et){X?($(n.POLYGON_OFFSET_FILL),(C!==vt||P!==Et)&&(n.polygonOffset(vt,Et),C=vt,P=Et)):ft(n.POLYGON_OFFSET_FILL)}function lt(X){X?$(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Lt(X){X===void 0&&(X=n.TEXTURE0+I-1),z!==X&&(n.activeTexture(X),z=X)}function Vt(X,vt,Et){Et===void 0&&(z===null?Et=n.TEXTURE0+I-1:Et=z);let Gt=V[Et];Gt===void 0&&(Gt={type:void 0,texture:void 0},V[Et]=Gt),(Gt.type!==X||Gt.texture!==vt)&&(z!==Et&&(n.activeTexture(Et),z=Et),n.bindTexture(X,vt||W[X]),Gt.type=X,Gt.texture=vt)}function O(){let X=V[z];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function D(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function nt(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function dt(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ht(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ct(X){G.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),G.copy(X))}function ne(X){tt.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),tt.copy(X))}function Pt(X,vt){let Et=c.get(vt);Et===void 0&&(Et=new WeakMap,c.set(vt,Et));let Gt=Et.get(X);Gt===void 0&&(Gt=n.getUniformBlockIndex(vt,X.name),Et.set(X,Gt))}function It(X,vt){let Gt=c.get(vt).get(X);l.get(vt)!==Gt&&(n.uniformBlockBinding(vt,Gt,X.__bindingPointIndex),l.set(vt,Gt))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,V={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,M=null,S=null,A=new ot(0,0,0),T=0,b=!1,w=null,E=null,R=null,C=null,P=null,G.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ft,bindFramebuffer:mt,drawBuffers:Tt,useProgram:yt,setBlending:Zt,setMaterial:At,setFlipSided:Dt,setCullFace:Rt,setLineWidth:K,setPolygonOffset:Y,setScissorTest:lt,activeTexture:Lt,bindTexture:Vt,unbindTexture:O,compressedTexImage2D:D,compressedTexImage3D:Z,texImage2D:Ht,texImage3D:xt,updateUBOMapping:Pt,uniformBlockBinding:It,texStorage2D:bt,texStorage3D:Xt,texSubImage2D:nt,texSubImage3D:dt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Yt,scissor:Ct,viewport:ne,reset:te}}function gv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,D){return d?new OffscreenCanvas(O,D):Ca("canvas")}function x(O,D,Z){let nt=1,dt=Vt(O);if((dt.width>Z||dt.height>Z)&&(nt=Z/Math.max(dt.width,dt.height)),nt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let rt=Math.floor(nt*dt.width),Yt=Math.floor(nt*dt.height);f===void 0&&(f=g(rt,Yt));let bt=D?g(rt,Yt):f;return bt.width=rt,bt.height=Yt,bt.getContext("2d").drawImage(O,0,0,rt,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+rt+"x"+Yt+")."),bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){n.generateMipmap(O)}function v(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(O,D,Z,nt,dt=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let rt=D;if(D===n.RED&&(Z===n.FLOAT&&(rt=n.R32F),Z===n.HALF_FLOAT&&(rt=n.R16F),Z===n.UNSIGNED_BYTE&&(rt=n.R8)),D===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.R8UI),Z===n.UNSIGNED_SHORT&&(rt=n.R16UI),Z===n.UNSIGNED_INT&&(rt=n.R32UI),Z===n.BYTE&&(rt=n.R8I),Z===n.SHORT&&(rt=n.R16I),Z===n.INT&&(rt=n.R32I)),D===n.RG&&(Z===n.FLOAT&&(rt=n.RG32F),Z===n.HALF_FLOAT&&(rt=n.RG16F),Z===n.UNSIGNED_BYTE&&(rt=n.RG8)),D===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RG16UI),Z===n.UNSIGNED_INT&&(rt=n.RG32UI),Z===n.BYTE&&(rt=n.RG8I),Z===n.SHORT&&(rt=n.RG16I),Z===n.INT&&(rt=n.RG32I)),D===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGB16UI),Z===n.UNSIGNED_INT&&(rt=n.RGB32UI),Z===n.BYTE&&(rt=n.RGB8I),Z===n.SHORT&&(rt=n.RGB16I),Z===n.INT&&(rt=n.RGB32I)),D===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(rt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(rt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(rt=n.RGBA32UI),Z===n.BYTE&&(rt=n.RGBA8I),Z===n.SHORT&&(rt=n.RGBA16I),Z===n.INT&&(rt=n.RGBA32I)),D===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(rt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(rt=n.R11F_G11F_B10F)),D===n.RGBA){let Yt=dt?Ea:Ie.getTransfer(nt);Z===n.FLOAT&&(rt=n.RGBA32F),Z===n.HALF_FLOAT&&(rt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(rt=Yt===ze?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(O,D){let Z;return O?D===null||D===Qi||D===Wo?Z=n.DEPTH24_STENCIL8:D===Ui?Z=n.DEPTH32F_STENCIL8:D===Ho&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Qi||D===Wo?Z=n.DEPTH_COMPONENT24:D===Ui?Z=n.DEPTH_COMPONENT32F:D===Ho&&(Z=n.DEPTH_COMPONENT16),Z}function M(O,D){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Xn&&O.minFilter!==Qn?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function S(O){let D=O.target;D.removeEventListener("dispose",S),T(D),D.isVideoTexture&&h.delete(D)}function A(O){let D=O.target;D.removeEventListener("dispose",A),w(D)}function T(O){let D=i.get(O);if(D.__webglInit===void 0)return;let Z=O.source,nt=u.get(Z);if(nt){let dt=nt[D.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(O),Object.keys(nt).length===0&&u.delete(Z)}i.remove(O)}function b(O){let D=i.get(O);n.deleteTexture(D.__webglTexture);let Z=O.source,nt=u.get(Z);delete nt[D.__cacheKey],o.memory.textures--}function w(O){let D=i.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),i.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(D.__webglFramebuffer[nt]))for(let dt=0;dt<D.__webglFramebuffer[nt].length;dt++)n.deleteFramebuffer(D.__webglFramebuffer[nt][dt]);else n.deleteFramebuffer(D.__webglFramebuffer[nt]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[nt])}else{if(Array.isArray(D.__webglFramebuffer))for(let nt=0;nt<D.__webglFramebuffer.length;nt++)n.deleteFramebuffer(D.__webglFramebuffer[nt]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let nt=0;nt<D.__webglColorRenderbuffer.length;nt++)D.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[nt]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Z=O.textures;for(let nt=0,dt=Z.length;nt<dt;nt++){let rt=i.get(Z[nt]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),o.memory.textures--),i.remove(Z[nt])}i.remove(O)}let E=0;function R(){E=0}function C(){let O=E;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),E+=1,O}function P(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function I(O,D){let Z=i.get(O);if(O.isVideoTexture&&lt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&Z.__version!==O.version){let nt=O.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Z,O,D);return}}else O.isExternalTexture&&(Z.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+D)}function L(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+D)}function U(O,D){let Z=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){W(Z,O,D);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+D)}function F(O,D){let Z=i.get(O);if(O.version>0&&Z.__version!==O.version){$(Z,O,D);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+D)}let z={[Rc]:n.REPEAT,[qs]:n.CLAMP_TO_EDGE,[Pc]:n.MIRRORED_REPEAT},V={[Xn]:n.NEAREST,[v1]:n.NEAREST_MIPMAP_NEAREST,[$a]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},q={[S1]:n.NEVER,[R1]:n.ALWAYS,[w1]:n.LESS,[bd]:n.LEQUAL,[T1]:n.EQUAL,[C1]:n.GEQUAL,[E1]:n.GREATER,[A1]:n.NOTEQUAL};function st(O,D){if(D.type===Ui&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===Qn||D.magFilter===gl||D.magFilter===$a||D.magFilter===$i||D.minFilter===Qn||D.minFilter===gl||D.minFilter===$a||D.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,z[D.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,z[D.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,z[D.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,V[D.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,q[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Xn||D.minFilter!==$a&&D.minFilter!==$i||D.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function G(O,D){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",S));let nt=D.source,dt=u.get(nt);dt===void 0&&(dt={},u.set(nt,dt));let rt=P(D);if(rt!==O.__cacheKey){dt[rt]===void 0&&(dt[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[rt].usedTimes++;let Yt=dt[O.__cacheKey];Yt!==void 0&&(dt[O.__cacheKey].usedTimes--,Yt.usedTimes===0&&b(D)),O.__cacheKey=rt,O.__webglTexture=dt[rt].texture}return Z}function tt(O,D,Z){return Math.floor(Math.floor(O/Z)/D)}function it(O,D,Z,nt){let rt=O.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,D.width,D.height,Z,nt,D.data);else{rt.sort((xt,Ct)=>xt.start-Ct.start);let Yt=0;for(let xt=1;xt<rt.length;xt++){let Ct=rt[Yt],ne=rt[xt],Pt=Ct.start+Ct.count,It=tt(ne.start,D.width,4),te=tt(Ct.start,D.width,4);ne.start<=Pt+1&&It===te&&tt(ne.start+ne.count-1,D.width,4)===It?Ct.count=Math.max(Ct.count,ne.start+ne.count-Ct.start):(++Yt,rt[Yt]=ne)}rt.length=Yt+1;let bt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),Ht=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,D.width);for(let xt=0,Ct=rt.length;xt<Ct;xt++){let ne=rt[xt],Pt=Math.floor(ne.start/4),It=Math.ceil(ne.count/4),te=Pt%D.width,X=Math.floor(Pt/D.width),vt=It,Et=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,te),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,te,X,vt,Et,Z,nt,D.data)}O.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,bt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ht)}}function W(O,D,Z){let nt=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(nt=n.TEXTURE_3D);let dt=G(O,D),rt=D.source;e.bindTexture(nt,O.__webglTexture,n.TEXTURE0+Z);let Yt=i.get(rt);if(rt.version!==Yt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);let bt=Ie.getPrimaries(Ie.workingColorSpace),Xt=D.colorSpace===As?null:Ie.getPrimaries(D.colorSpace),Ht=D.colorSpace===As||bt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let xt=x(D.image,!1,s.maxTextureSize);xt=Lt(D,xt);let Ct=r.convert(D.format,D.colorSpace),ne=r.convert(D.type),Pt=y(D.internalFormat,Ct,ne,D.colorSpace,D.isVideoTexture);st(nt,D);let It,te=D.mipmaps,X=D.isVideoTexture!==!0,vt=Yt.__version===void 0||dt===!0,Et=rt.dataReady,Gt=M(D,xt);if(D.isDepthTexture)Pt=_(D.format===Xo,D.type),vt&&(X?e.texStorage2D(n.TEXTURE_2D,1,Pt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,null));else if(D.isDataTexture)if(te.length>0){X&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data);D.generateMipmaps=!1}else X?(vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,xt.width,xt.height),Et&&it(D,xt,Ct,ne)):e.texImage2D(n.TEXTURE_2D,0,Pt,xt.width,xt.height,0,Ct,ne,xt.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){X&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Pt,te[0].width,te[0].height,xt.depth);for(let Mt=0,pt=te.length;Mt<pt;Mt++)if(It=te[Mt],D.format!==pi)if(Ct!==null)if(X){if(Et)if(D.layerUpdates.size>0){let Qt=Pd(It.width,It.height,D.format,D.type);for(let ie of D.layerUpdates){let Ve=It.data.subarray(ie*Qt/It.data.BYTES_PER_ELEMENT,(ie+1)*Qt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,ie,It.width,It.height,1,Ct,Ve)}D.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,It.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Et&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Mt,0,0,0,It.width,It.height,xt.depth,Ct,ne,It.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Mt,Pt,It.width,It.height,xt.depth,0,Ct,ne,It.data)}else{X&&vt&&e.texStorage2D(n.TEXTURE_2D,Gt,Pt,te[0].width,te[0].height);for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],D.format!==pi?Ct!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,It.width,It.height,Ct,ne,It.data):e.texImage2D(n.TEXTURE_2D,Mt,Pt,It.width,It.height,0,Ct,ne,It.data)}else if(D.isDataArrayTexture)if(X){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Gt,Pt,xt.width,xt.height,xt.depth),Et)if(D.layerUpdates.size>0){let Mt=Pd(xt.width,xt.height,D.format,D.type);for(let pt of D.layerUpdates){let Qt=xt.data.subarray(pt*Mt/xt.data.BYTES_PER_ELEMENT,(pt+1)*Mt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pt,xt.width,xt.height,1,Ct,ne,Qt)}D.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isData3DTexture)X?(vt&&e.texStorage3D(n.TEXTURE_3D,Gt,Pt,xt.width,xt.height,xt.depth),Et&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ct,ne,xt.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,xt.width,xt.height,xt.depth,0,Ct,ne,xt.data);else if(D.isFramebufferTexture){if(vt)if(X)e.texStorage2D(n.TEXTURE_2D,Gt,Pt,xt.width,xt.height);else{let Mt=xt.width,pt=xt.height;for(let Qt=0;Qt<Gt;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,Pt,Mt,pt,0,Ct,ne,null),Mt>>=1,pt>>=1}}else if(te.length>0){if(X&&vt){let Mt=Vt(te[0]);e.texStorage2D(n.TEXTURE_2D,Gt,Pt,Mt.width,Mt.height)}for(let Mt=0,pt=te.length;Mt<pt;Mt++)It=te[Mt],X?Et&&e.texSubImage2D(n.TEXTURE_2D,Mt,0,0,Ct,ne,It):e.texImage2D(n.TEXTURE_2D,Mt,Pt,Ct,ne,It);D.generateMipmaps=!1}else if(X){if(vt){let Mt=Vt(xt);e.texStorage2D(n.TEXTURE_2D,Gt,Pt,Mt.width,Mt.height)}Et&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,ne,xt)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Ct,ne,xt);m(D)&&p(nt),Yt.__version=rt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function $(O,D,Z){if(D.image.length!==6)return;let nt=G(O,D),dt=D.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+Z);let rt=i.get(dt);if(dt.version!==rt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Z);let Yt=Ie.getPrimaries(Ie.workingColorSpace),bt=D.colorSpace===As?null:Ie.getPrimaries(D.colorSpace),Xt=D.colorSpace===As||Yt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Ht=D.isCompressedTexture||D.image[0].isCompressedTexture,xt=D.image[0]&&D.image[0].isDataTexture,Ct=[];for(let pt=0;pt<6;pt++)!Ht&&!xt?Ct[pt]=x(D.image[pt],!0,s.maxCubemapSize):Ct[pt]=xt?D.image[pt].image:D.image[pt],Ct[pt]=Lt(D,Ct[pt]);let ne=Ct[0],Pt=r.convert(D.format,D.colorSpace),It=r.convert(D.type),te=y(D.internalFormat,Pt,It,D.colorSpace),X=D.isVideoTexture!==!0,vt=rt.__version===void 0||nt===!0,Et=dt.dataReady,Gt=M(D,ne);st(n.TEXTURE_CUBE_MAP,D);let Mt;if(Ht){X&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,te,ne.width,ne.height);for(let pt=0;pt<6;pt++){Mt=Ct[pt].mipmaps;for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];D.format!==pi?Pt!==null?X?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,0,0,ie.width,ie.height,Pt,It,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt,te,ie.width,ie.height,0,Pt,It,ie.data)}}}else{if(Mt=D.mipmaps,X&&vt){Mt.length>0&&Gt++;let pt=Vt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,te,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(xt){X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Ct[pt].width,Ct[pt].height,Pt,It,Ct[pt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Ct[pt].width,Ct[pt].height,0,Pt,It,Ct[pt].data);for(let Qt=0;Qt<Mt.length;Qt++){let Ve=Mt[Qt].image[pt].image;X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Ve.width,Ve.height,Pt,It,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Ve.width,Ve.height,0,Pt,It,Ve.data)}}else{X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,Pt,It,Ct[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,te,Pt,It,Ct[pt]);for(let Qt=0;Qt<Mt.length;Qt++){let ie=Mt[Qt];X?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,0,0,Pt,It,ie.image[pt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Qt+1,te,Pt,It,ie.image[pt])}}}m(D)&&p(n.TEXTURE_CUBE_MAP),rt.__version=dt.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function ft(O,D,Z,nt,dt,rt){let Yt=r.convert(Z.format,Z.colorSpace),bt=r.convert(Z.type),Xt=y(Z.internalFormat,Yt,bt,Z.colorSpace),Ht=i.get(D),xt=i.get(Z);if(xt.__renderTarget=D,!Ht.__hasExternalTextures){let Ct=Math.max(1,D.width>>rt),ne=Math.max(1,D.height>>rt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,rt,Xt,Ct,ne,D.depth,0,Yt,bt,null):e.texImage2D(dt,rt,Xt,Ct,ne,0,Yt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,0,K(D)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,dt,xt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(O,D,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,O),D.depthBuffer){let nt=D.depthTexture,dt=nt&&nt.isDepthTexture?nt.type:null,rt=_(D.stencilBuffer,dt),Yt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=K(D);Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,rt,D.width,D.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,rt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,rt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,O)}else{let nt=D.textures;for(let dt=0;dt<nt.length;dt++){let rt=nt[dt],Yt=r.convert(rt.format,rt.colorSpace),bt=r.convert(rt.type),Xt=y(rt.internalFormat,Yt,bt,rt.colorSpace),Ht=K(D);Z&&Y(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,Xt,D.width,D.height):Y(D)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht,Xt,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tt(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(D.depthTexture);nt.__renderTarget=D,(!nt.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let dt=nt.__webglTexture,rt=K(D);if(D.depthTexture.format===Lo)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(D.depthTexture.format===Xo)Y(D)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,rt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function yt(O){let D=i.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==O.depthTexture){let nt=O.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),nt){let dt=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,nt.removeEventListener("dispose",dt)};nt.addEventListener("dispose",dt),D.__depthDisposeCallback=dt}D.__boundDepthTexture=nt}if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let nt=O.texture.mipmaps;nt&&nt.length>0?Tt(D.__webglFramebuffer[0],O):Tt(D.__webglFramebuffer,O)}else if(Z){D.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[nt]),D.__webglDepthbuffer[nt]===void 0)D.__webglDepthbuffer[nt]=n.createRenderbuffer(),mt(D.__webglDepthbuffer[nt],O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}else{let nt=O.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),mt(D.__webglDepthbuffer,O,!1);else{let dt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,rt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(O,D,Z){let nt=i.get(O);D!==void 0&&ft(nt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&yt(O)}function B(O){let D=O.texture,Z=i.get(O),nt=i.get(D);O.addEventListener("dispose",A);let dt=O.textures,rt=O.isWebGLCubeRenderTarget===!0,Yt=dt.length>1;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=D.version,o.memory.textures++),rt){Z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[bt]=[];for(let Xt=0;Xt<D.mipmaps.length;Xt++)Z.__webglFramebuffer[bt][Xt]=n.createFramebuffer()}else Z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let bt=0;bt<D.mipmaps.length;bt++)Z.__webglFramebuffer[bt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let bt=0,Xt=dt.length;bt<Xt;bt++){let Ht=i.get(dt[bt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&Y(O)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let Xt=dt[bt];Z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt]);let Ht=r.convert(Xt.format,Xt.colorSpace),xt=r.convert(Xt.type),Ct=y(Xt.internalFormat,Ht,xt,Xt.colorSpace,O.isXRRenderTarget===!0),ne=K(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Ct,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(Z.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),st(n.TEXTURE_CUBE_MAP,D);for(let bt=0;bt<6;bt++)if(D.mipmaps&&D.mipmaps.length>0)for(let Xt=0;Xt<D.mipmaps.length;Xt++)ft(Z.__webglFramebuffer[bt][Xt],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Xt);else ft(Z.__webglFramebuffer[bt],O,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(D)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let bt=0,Xt=dt.length;bt<Xt;bt++){let Ht=dt[bt],xt=i.get(Ht),Ct=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Ct,xt.__webglTexture),st(Ct,Ht),ft(Z.__webglFramebuffer,O,Ht,n.COLOR_ATTACHMENT0+bt,Ct,0),m(Ht)&&p(Ct)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(bt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,nt.__webglTexture),st(bt,D),D.mipmaps&&D.mipmaps.length>0)for(let Xt=0;Xt<D.mipmaps.length;Xt++)ft(Z.__webglFramebuffer[Xt],O,D,n.COLOR_ATTACHMENT0,bt,Xt);else ft(Z.__webglFramebuffer,O,D,n.COLOR_ATTACHMENT0,bt,0);m(D)&&p(bt),e.unbindTexture()}O.depthBuffer&&yt(O)}function Zt(O){let D=O.textures;for(let Z=0,nt=D.length;Z<nt;Z++){let dt=D[Z];if(m(dt)){let rt=v(O),Yt=i.get(dt).__webglTexture;e.bindTexture(rt,Yt),p(rt),e.unbindTexture()}}}let At=[],Dt=[];function Rt(O){if(O.samples>0){if(Y(O)===!1){let D=O.textures,Z=O.width,nt=O.height,dt=n.COLOR_BUFFER_BIT,rt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(O),bt=D.length>1;if(bt)for(let Ht=0;Ht<D.length;Ht++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let Xt=O.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Ht=0;Ht<D.length;Ht++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let xt=i.get(D[Ht]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,Z,nt,0,0,Z,nt,dt,n.NEAREST),l===!0&&(At.length=0,Dt.length=0,At.push(n.COLOR_ATTACHMENT0+Ht),O.depthBuffer&&O.resolveDepthBuffer===!1&&(At.push(rt),Dt.push(rt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Dt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Ht=0;Ht<D.length;Ht++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[Ht]);let xt=i.get(D[Ht]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ht,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let D=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function K(O){return Math.min(s.maxSamples,O.samples)}function Y(O){let D=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function lt(O){let D=o.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Lt(O,D){let Z=O.colorSpace,nt=O.format,dt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==Pr&&Z!==As&&(Ie.getTransfer(Z)===ze?(nt!==pi||dt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function Vt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=L,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=$t,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Y}function xv(n,t){function e(i,s=As){let r,o=Ie.getTransfer(s);if(i===Fi)return n.UNSIGNED_BYTE;if(i===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pd)return n.BYTE;if(i===md)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===xl)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Go)return n.HALF_FLOAT;if(i===yd)return n.ALPHA;if(i===vd)return n.RGB;if(i===pi)return n.RGBA;if(i===Lo)return n.DEPTH_COMPONENT;if(i===Xo)return n.DEPTH_STENCIL;if(i===qo)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===_d)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Qa||i===t0||i===e0||i===n0)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===t0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===e0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===n0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===t0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===e0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===n0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===wl||i===Tl||i===El)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Al||i===Cl||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Al||i===Cl)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===kl||i===Fl||i===Ul||i===Nl||i===Ol||i===zl||i===Bl||i===Vl||i===Hl||i===Gl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Kl||i===Zl||i===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:yv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wd=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gd,p={},v=e.getContextAttributes(),y=null,_=null,M=[],S=[],A=new Ut,T=null,b=new xn;b.viewport=new We;let w=new xn;w.viewport=new We;let E=[b,w],R=new rl,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let $=M[W];return $===void 0&&($=new No,M[W]=$),$.getTargetRaySpace()},this.getControllerGrip=function(W){let $=M[W];return $===void 0&&($=new No,M[W]=$),$.getGripSpace()},this.getHand=function(W){let $=M[W];return $===void 0&&($=new No,M[W]=$),$.getHandSpace()};function I(W){let $=S.indexOf(W.inputSource);if($===-1)return;let ft=M[$];ft!==void 0&&(ft.update(W.inputSource,W.frame,c||o),ft.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",U);for(let W=0;W<M.length;W++){let $=S[W];$!==null&&(S[W]=null,M[W].disconnect($))}C=null,P=null,m.reset();for(let W in p)delete p[W];t.setRenderTarget(y),d=null,u=null,f=null,s=null,_=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",L),s.addEventListener("inputsourceschange",U),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,mt=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=v.stencil?Xo:Lo,mt=v.stencil?Wo:Qi);let yt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(yt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new yn(u.textureWidth,u.textureHeight,{format:pi,type:Fi,depthTexture:new Fr(u.textureWidth,u.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ft={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new yn(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),it.setContext(s),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(W){for(let $=0;$<W.removed.length;$++){let ft=W.removed[$],mt=S.indexOf(ft);mt>=0&&(S[mt]=null,M[mt].disconnect(ft))}for(let $=0;$<W.added.length;$++){let ft=W.added[$],mt=S.indexOf(ft);if(mt===-1){for(let yt=0;yt<M.length;yt++)if(yt>=S.length){S.push(ft),mt=yt;break}else if(S[yt]===null){S[yt]=ft,mt=yt;break}if(mt===-1)break}let Tt=M[mt];Tt&&Tt.connect(ft)}}let F=new k,z=new k;function V(W,$,ft){F.setFromMatrixPosition($.matrixWorld),z.setFromMatrixPosition(ft.matrixWorld);let mt=F.distanceTo(z),Tt=$.projectionMatrix.elements,yt=ft.projectionMatrix.elements,$t=Tt[14]/(Tt[10]-1),B=Tt[14]/(Tt[10]+1),Zt=(Tt[9]+1)/Tt[5],At=(Tt[9]-1)/Tt[5],Dt=(Tt[8]-1)/Tt[0],Rt=(yt[8]+1)/yt[0],K=$t*Dt,Y=$t*Rt,lt=mt/(-Dt+Rt),Lt=lt*-Dt;if($.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Lt),W.translateZ(lt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Tt[10]===-1)W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Vt=$t+lt,O=B+lt,D=K-Lt,Z=Y+(mt-Lt),nt=Zt*B/O*Vt,dt=At*B/O*Vt;W.projectionMatrix.makePerspective(D,Z,nt,dt,Vt,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,$){$===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices($.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let $=W.near,ft=W.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),R.near=w.near=b.near=$,R.far=w.far=b.far=ft,(C!==R.near||P!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=W.layers.mask|6,b.layers.mask=R.layers.mask&3,w.layers.mask=R.layers.mask&5;let mt=W.parent,Tt=R.cameras;q(R,mt);for(let yt=0;yt<Tt.length;yt++)q(Tt[yt],mt);Tt.length===2?V(R,b,w):R.projectionMatrix.copy(b.projectionMatrix),st(W,R,mt)};function st(W,$,ft){ft===null?W.matrix.copy($.matrixWorld):(W.matrix.copy(ft.matrixWorld),W.matrix.invert(),W.matrix.multiply($.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy($.projectionMatrix),W.projectionMatrixInverse.copy($.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Do*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(W){return p[W]};let G=null;function tt(W,$){if(h=$.getViewerPose(c||o),g=$,h!==null){let ft=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let mt=!1;ft.length!==R.cameras.length&&(R.cameras.length=0,mt=!0);for(let B=0;B<ft.length;B++){let Zt=ft[B],At=null;if(d!==null)At=d.getViewport(Zt);else{let Rt=f.getViewSubImage(u,Zt);At=Rt.viewport,B===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let Dt=E[B];Dt===void 0&&(Dt=new xn,Dt.layers.enable(B),Dt.viewport=new We,E[B]=Dt),Dt.matrix.fromArray(Zt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Zt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),B===0&&(R.matrix.copy(Dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),mt===!0&&R.cameras.push(Dt)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(ft[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let B=0;B<ft.length;B++){let Zt=ft[B].camera;if(Zt){let At=p[Zt];At||(At=new Na,p[Zt]=At);let Dt=f.getCameraImage(Zt);At.sourceTexture=Dt}}}}for(let ft=0;ft<M.length;ft++){let mt=S[ft],Tt=M[ft];mt!==null&&Tt!==void 0&&Tt.update(mt,$,c||o)}G&&G(W,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let it=new sm;it.setAnimationLoop(tt),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}},Gr=new hi,_v=new de;function bv(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ed(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Gr.copy(_),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Gr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let M=y.program;i.updateUBOMapping(v,M);let S=t.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function h(v){let y=f();v.__bindingPointIndex=y;let _=n.createBuffer(),M=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,M=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,A=_.length;S<A;S++){let T=Array.isArray(_[S])?_[S]:[_[S]];for(let b=0,w=T.length;b<w;b++){let E=T[b];if(d(E,S,b,M)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],P=0;for(let I=0;I<C.length;I++){let L=C[I],U=x(L);typeof L=="number"||typeof L=="boolean"?(E.__data[0]=L,n.bufferSubData(n.UNIFORM_BUFFER,R+P,E.__data)):L.isMatrix3?(E.__data[0]=L.elements[0],E.__data[1]=L.elements[1],E.__data[2]=L.elements[2],E.__data[3]=0,E.__data[4]=L.elements[3],E.__data[5]=L.elements[4],E.__data[6]=L.elements[5],E.__data[7]=0,E.__data[8]=L.elements[6],E.__data[9]=L.elements[7],E.__data[10]=L.elements[8],E.__data[11]=0):(L.toArray(E.__data,P),P+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,M){let S=v.value,A=y+"_"+_;if(M[A]===void 0)return typeof S=="number"||typeof S=="boolean"?M[A]=S:M[A]=S.clone(),!0;{let T=M[A];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return M[A]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function g(v){let y=v.uniforms,_=0,M=16;for(let A=0,T=y.length;A<T;A++){let b=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,E=b.length;w<E;w++){let R=b[w],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,I=C.length;P<I;P++){let L=C[P],U=x(L),F=_%M,z=F%U.boundary,V=F+z;_+=z,V!==0&&M-V<U.storage&&(_+=M-V),R.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=U.storage}}}let S=_%M;return S>0&&(_+=M-S),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var nh=class{constructor(t={}){let{canvas:e=P1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=Un;let S=0,A=0,T=null,b=-1,w=null,E=new We,R=new We,C=null,P=new ot(0),I=0,L=e.width,U=e.height,F=1,z=null,V=null,q=new We(0,0,L,U),st=new We(0,0,L,U),G=!1,tt=new Zs,it=!1,W=!1,$=new de,ft=new k,mt=new We,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function $t(){return T===null?F:1}let B=i;function Zt(N,j){return e.getContext(N,j)}try{let N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),B===null){let j="webgl2";if(B=Zt(j,N),B===null)throw Zt(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let At,Dt,Rt,K,Y,lt,Lt,Vt,O,D,Z,nt,dt,rt,Yt,bt,Xt,Ht,xt,Ct,ne,Pt,It,te;function X(){At=new B6(B),At.init(),Pt=new xv(B,At),Dt=new D6(B,At,t,Pt),Rt=new mv(B,At),Dt.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),K=new G6(B),Y=new nv,lt=new gv(B,At,Rt,Y,Dt,Pt,K),Lt=new F6(_),Vt=new z6(_),O=new Z4(B),It=new I6(B,O),D=new V6(B,O,K,It),Z=new X6(B,D,O,K),xt=new W6(B,Dt,lt),bt=new k6(Y),nt=new ev(_,Lt,Vt,At,Dt,It,bt),dt=new bv(_,Y),rt=new sv,Yt=new hv(At),Ht=new P6(_,Lt,Vt,Rt,Z,d,l),Xt=new fv(_,Z,Dt),te=new Mv(B,K,Dt,Rt),Ct=new L6(B,At,K),ne=new H6(B,At,K),K.programs=nt.programs,_.capabilities=Dt,_.extensions=At,_.properties=Y,_.renderLists=rt,_.shadowMap=Xt,_.state=Rt,_.info=K}X();let vt=new Wd(_,B);this.xr=vt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let N=At.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=At.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(L,U,!1))},this.getSize=function(N){return N.set(L,U)},this.setSize=function(N,j,et=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=N,U=j,e.width=Math.floor(N*F),e.height=Math.floor(j*F),et===!0&&(e.style.width=N+"px",e.style.height=j+"px"),this.setViewport(0,0,N,j)},this.getDrawingBufferSize=function(N){return N.set(L*F,U*F).floor()},this.setDrawingBufferSize=function(N,j,et){L=N,U=j,F=et,e.width=Math.floor(N*et),e.height=Math.floor(j*et),this.setViewport(0,0,N,j)},this.getCurrentViewport=function(N){return N.copy(E)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,j,et,Q){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,j,et,Q),Rt.viewport(E.copy(q).multiplyScalar(F).round())},this.getScissor=function(N){return N.copy(st)},this.setScissor=function(N,j,et,Q){N.isVector4?st.set(N.x,N.y,N.z,N.w):st.set(N,j,et,Q),Rt.scissor(R.copy(st).multiplyScalar(F).round())},this.getScissorTest=function(){return G},this.setScissorTest=function(N){Rt.setScissorTest(G=N)},this.setOpaqueSort=function(N){z=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(N=!0,j=!0,et=!0){let Q=0;if(N){let J=!1;if(T!==null){let St=T.texture.format;J=St===Ml||St===bl||St===_l}if(J){let St=T.texture.type,Nt=St===Fi||St===Qi||St===Ho||St===Wo||St===yl||St===vl,ut=Ht.getClearColor(),ct=Ht.getClearAlpha(),kt=ut.r,wt=ut.g,gt=ut.b;Nt?(g[0]=kt,g[1]=wt,g[2]=gt,g[3]=ct,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=kt,x[1]=wt,x[2]=gt,x[3]=ct,B.clearBufferiv(B.COLOR,0,x))}else Q|=B.COLOR_BUFFER_BIT}j&&(Q|=B.DEPTH_BUFFER_BIT),et&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht.dispose(),rt.dispose(),Yt.dispose(),Y.dispose(),Lt.dispose(),Vt.dispose(),Z.dispose(),It.dispose(),te.dispose(),nt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Jt),vt.removeEventListener("sessionend",oe),ye.stop()};function Et(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let N=K.autoReset,j=Xt.enabled,et=Xt.autoUpdate,Q=Xt.needsUpdate,J=Xt.type;X(),K.autoReset=N,Xt.enabled=j,Xt.autoUpdate=et,Xt.needsUpdate=Q,Xt.type=J}function Mt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pt(N){let j=N.target;j.removeEventListener("dispose",pt),Qt(j)}function Qt(N){ie(N),Y.remove(N)}function ie(N){let j=Y.get(N).programs;j!==void 0&&(j.forEach(function(et){nt.releaseProgram(et)}),N.isShaderMaterial&&nt.releaseShaderCache(N))}this.renderBufferDirect=function(N,j,et,Q,J,St){j===null&&(j=Tt);let Nt=J.isMesh&&J.matrixWorld.determinant()<0,ut=cn(N,j,et,Q,J);Rt.setMaterial(Q,Nt);let ct=et.index,kt=1;if(Q.wireframe===!0){if(ct=D.getWireframeAttribute(et),ct===void 0)return;kt=2}let wt=et.drawRange,gt=et.attributes.position,jt=wt.start*kt,Kt=(wt.start+wt.count)*kt;St!==null&&(jt=Math.max(jt,St.start*kt),Kt=Math.min(Kt,(St.start+St.count)*kt)),ct!==null?(jt=Math.max(jt,0),Kt=Math.min(Kt,ct.count)):gt!=null&&(jt=Math.max(jt,0),Kt=Math.min(Kt,gt.count));let ce=Kt-jt;if(ce<0||ce===1/0)return;It.setup(J,Q,ut,et,ct);let qt,Ot=Ct;if(ct!==null&&(qt=O.get(ct),Ot=ne,Ot.setIndex(qt)),J.isMesh)Q.wireframe===!0?(Rt.setLineWidth(Q.wireframeLinewidth*$t()),Ot.setMode(B.LINES)):Ot.setMode(B.TRIANGLES);else if(J.isLine){let Ft=Q.linewidth;Ft===void 0&&(Ft=1),Rt.setLineWidth(Ft*$t()),J.isLineSegments?Ot.setMode(B.LINES):J.isLineLoop?Ot.setMode(B.LINE_LOOP):Ot.setMode(B.LINE_STRIP)}else J.isPoints?Ot.setMode(B.POINTS):J.isSprite&&Ot.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ot.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(At.get("WEBGL_multi_draw"))Ot.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ft=J._multiDrawStarts,se=J._multiDrawCounts,re=J._multiDrawCount,De=ct?O.get(ct).bytesPerElement:1,Je=Y.get(Q).currentProgram.getUniforms();for(let pe=0;pe<re;pe++)Je.setValue(B,"_gl_DrawID",pe),Ot.render(Ft[pe]/De,se[pe])}else if(J.isInstancedMesh)Ot.renderInstances(jt,ce,J.count);else if(et.isInstancedBufferGeometry){let Ft=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,se=Math.min(et.instanceCount,Ft);Ot.renderInstances(jt,ce,se)}else Ot.render(jt,ce)};function Ve(N,j,et){N.transparent===!0&&N.side===qn&&N.forceSinglePass===!1?(N.side=zn,N.needsUpdate=!0,an(N,j,et),N.side=bs,N.needsUpdate=!0,an(N,j,et),N.side=qn):an(N,j,et)}this.compile=function(N,j,et=null){et===null&&(et=N),p=Yt.get(et),p.init(j),y.push(p),et.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),N!==et&&N.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let Q=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let St=J.material;if(St)if(Array.isArray(St))for(let Nt=0;Nt<St.length;Nt++){let ut=St[Nt];Ve(ut,et,J),Q.add(ut)}else Ve(St,et,J),Q.add(St)}),p=y.pop(),Q},this.compileAsync=function(N,j,et=null){let Q=this.compile(N,j,et);return new Promise(J=>{function St(){if(Q.forEach(function(Nt){Y.get(Nt).currentProgram.isReady()&&Q.delete(Nt)}),Q.size===0){J(N);return}setTimeout(St,10)}At.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Le=null;function ht(N){Le&&Le(N)}function Jt(){ye.stop()}function oe(){ye.start()}let ye=new sm;ye.setAnimationLoop(ht),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(N){Le=N,vt.setAnimationLoop(N),N===null?ye.stop():ye.start()},vt.addEventListener("sessionstart",Jt),vt.addEventListener("sessionend",oe),this.render=function(N,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(j),j=vt.getCamera()),N.isScene===!0&&N.onBeforeRender(_,N,j,T),p=Yt.get(N,y.length),p.init(j),y.push(p),$.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),tt.setFromProjectionMatrix($,Ii,j.reversedDepth),W=this.localClippingEnabled,it=bt.init(this.clippingPlanes,W),m=rt.get(N,v.length),m.init(),v.push(m),vt.enabled===!0&&vt.isPresenting===!0){let St=_.xr.getDepthSensingMesh();St!==null&&Ee(St,j,-1/0,_.sortObjects)}Ee(N,j,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(z,V),yt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,yt&&Ht.addToRenderList(m,N),this.info.render.frame++,it===!0&&bt.beginShadows();let et=p.state.shadowsArray;Xt.render(et,N,j),it===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,J=m.transmissive;if(p.setupLights(),j.isArrayCamera){let St=j.cameras;if(J.length>0)for(let Nt=0,ut=St.length;Nt<ut;Nt++){let ct=St[Nt];Se(Q,J,N,ct)}yt&&Ht.render(N);for(let Nt=0,ut=St.length;Nt<ut;Nt++){let ct=St[Nt];He(m,N,ct,ct.viewport)}}else J.length>0&&Se(Q,J,N,j),yt&&Ht.render(N),He(m,N,j);T!==null&&A===0&&(lt.updateMultisampleRenderTarget(T),lt.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(_,N,j),It.resetDefaultState(),b=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],it===!0&&bt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ee(N,j,et,Q){if(N.visible===!1)return;if(N.layers.test(j.layers)){if(N.isGroup)et=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(j);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||tt.intersectsSprite(N)){Q&&mt.setFromMatrixPosition(N.matrixWorld).applyMatrix4($);let Nt=Z.update(N),ut=N.material;ut.visible&&m.push(N,Nt,ut,et,mt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||tt.intersectsObject(N))){let Nt=Z.update(N),ut=N.material;if(Q&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),mt.copy(N.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),mt.copy(Nt.boundingSphere.center)),mt.applyMatrix4(N.matrixWorld).applyMatrix4($)),Array.isArray(ut)){let ct=Nt.groups;for(let kt=0,wt=ct.length;kt<wt;kt++){let gt=ct[kt],jt=ut[gt.materialIndex];jt&&jt.visible&&m.push(N,Nt,jt,et,mt.z,gt)}}else ut.visible&&m.push(N,Nt,ut,et,mt.z,null)}}let St=N.children;for(let Nt=0,ut=St.length;Nt<ut;Nt++)Ee(St[Nt],j,et,Q)}function He(N,j,et,Q){let J=N.opaque,St=N.transmissive,Nt=N.transparent;p.setupLightsView(et),it===!0&&bt.setGlobalState(_.clippingPlanes,et),Q&&Rt.viewport(E.copy(Q)),J.length>0&&Ae(J,j,et),St.length>0&&Ae(St,j,et),Nt.length>0&&Ae(Nt,j,et),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Se(N,j,et,Q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new yn(1,1,{generateMipmaps:!0,type:At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float")?Go:Fi,minFilter:$i,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));let St=p.state.transmissionRenderTarget[Q.id],Nt=Q.viewport||E;St.setSize(Nt.z*_.transmissionResolutionScale,Nt.w*_.transmissionResolutionScale);let ut=_.getRenderTarget(),ct=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(P),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),yt&&Ht.render(et);let wt=_.toneMapping;_.toneMapping=Es;let gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),it===!0&&bt.setGlobalState(_.clippingPlanes,Q),Ae(N,et,Q),lt.updateMultisampleRenderTarget(St),lt.updateRenderTargetMipmap(St),At.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Kt=0,ce=j.length;Kt<ce;Kt++){let qt=j[Kt],Ot=qt.object,Ft=qt.geometry,se=qt.material,re=qt.group;if(se.side===qn&&Ot.layers.test(Q.layers)){let De=se.side;se.side=zn,se.needsUpdate=!0,qe(Ot,et,Q,Ft,se,re),se.side=De,se.needsUpdate=!0,jt=!0}}jt===!0&&(lt.updateMultisampleRenderTarget(St),lt.updateRenderTargetMipmap(St))}_.setRenderTarget(ut,ct,kt),_.setClearColor(P,I),gt!==void 0&&(Q.viewport=gt),_.toneMapping=wt}function Ae(N,j,et){let Q=j.isScene===!0?j.overrideMaterial:null;for(let J=0,St=N.length;J<St;J++){let Nt=N[J],ut=Nt.object,ct=Nt.geometry,kt=Nt.group,wt=Nt.material;wt.allowOverride===!0&&Q!==null&&(wt=Q),ut.layers.test(et.layers)&&qe(ut,j,et,ct,wt,kt)}}function qe(N,j,et,Q,J,St){N.onBeforeRender(_,j,et,Q,J,St),N.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(_,j,et,Q,N,St),J.transparent===!0&&J.side===qn&&J.forceSinglePass===!1?(J.side=zn,J.needsUpdate=!0,_.renderBufferDirect(et,j,Q,J,N,St),J.side=bs,J.needsUpdate=!0,_.renderBufferDirect(et,j,Q,J,N,St),J.side=qn):_.renderBufferDirect(et,j,Q,J,N,St),N.onAfterRender(_,j,et,Q,J,St)}function an(N,j,et){j.isScene!==!0&&(j=Tt);let Q=Y.get(N),J=p.state.lights,St=p.state.shadowsArray,Nt=J.state.version,ut=nt.getParameters(N,J.state,St,j,et),ct=nt.getProgramCacheKey(ut),kt=Q.programs;Q.environment=N.isMeshStandardMaterial?j.environment:null,Q.fog=j.fog,Q.envMap=(N.isMeshStandardMaterial?Vt:Lt).get(N.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&N.envMap===null?j.environmentRotation:N.envMapRotation,kt===void 0&&(N.addEventListener("dispose",pt),kt=new Map,Q.programs=kt);let wt=kt.get(ct);if(wt!==void 0){if(Q.currentProgram===wt&&Q.lightsStateVersion===Nt)return we(N,ut),wt}else ut.uniforms=nt.getUniforms(N),N.onBeforeCompile(ut,_),wt=nt.acquireProgram(ut,ct),kt.set(ct,wt),Q.uniforms=ut.uniforms;let gt=Q.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(gt.clippingPlanes=bt.uniform),we(N,ut),Q.needsLights=Ye(N),Q.lightsStateVersion=Nt,Q.needsLights&&(gt.ambientLightColor.value=J.state.ambient,gt.lightProbe.value=J.state.probe,gt.directionalLights.value=J.state.directional,gt.directionalLightShadows.value=J.state.directionalShadow,gt.spotLights.value=J.state.spot,gt.spotLightShadows.value=J.state.spotShadow,gt.rectAreaLights.value=J.state.rectArea,gt.ltc_1.value=J.state.rectAreaLTC1,gt.ltc_2.value=J.state.rectAreaLTC2,gt.pointLights.value=J.state.point,gt.pointLightShadows.value=J.state.pointShadow,gt.hemisphereLights.value=J.state.hemi,gt.directionalShadowMap.value=J.state.directionalShadowMap,gt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,gt.spotShadowMap.value=J.state.spotShadowMap,gt.spotLightMatrix.value=J.state.spotLightMatrix,gt.spotLightMap.value=J.state.spotLightMap,gt.pointShadowMap.value=J.state.pointShadowMap,gt.pointShadowMatrix.value=J.state.pointShadowMatrix),Q.currentProgram=wt,Q.uniformsList=null,wt}function ue(N){if(N.uniformsList===null){let j=N.currentProgram.getUniforms();N.uniformsList=Zo.seqWithValue(j.seq,N.uniforms)}return N.uniformsList}function we(N,j){let et=Y.get(N);et.outputColorSpace=j.outputColorSpace,et.batching=j.batching,et.batchingColor=j.batchingColor,et.instancing=j.instancing,et.instancingColor=j.instancingColor,et.instancingMorph=j.instancingMorph,et.skinning=j.skinning,et.morphTargets=j.morphTargets,et.morphNormals=j.morphNormals,et.morphColors=j.morphColors,et.morphTargetsCount=j.morphTargetsCount,et.numClippingPlanes=j.numClippingPlanes,et.numIntersection=j.numClipIntersection,et.vertexAlphas=j.vertexAlphas,et.vertexTangents=j.vertexTangents,et.toneMapping=j.toneMapping}function cn(N,j,et,Q,J){j.isScene!==!0&&(j=Tt),lt.resetTextureUnits();let St=j.fog,Nt=Q.isMeshStandardMaterial?j.environment:null,ut=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Pr,ct=(Q.isMeshStandardMaterial?Vt:Lt).get(Q.envMap||Nt),kt=Q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,wt=!!et.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),gt=!!et.morphAttributes.position,jt=!!et.morphAttributes.normal,Kt=!!et.morphAttributes.color,ce=Es;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ce=_.toneMapping);let qt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,Ot=qt!==void 0?qt.length:0,Ft=Y.get(Q),se=p.state.lights;if(it===!0&&(W===!0||N!==w)){let Fe=N===w&&Q.id===b;bt.setState(Q,N,Fe)}let re=!1;Q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==se.state.version||Ft.outputColorSpace!==ut||J.isBatchedMesh&&Ft.batching===!1||!J.isBatchedMesh&&Ft.batching===!0||J.isBatchedMesh&&Ft.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ft.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ft.instancing===!1||!J.isInstancedMesh&&Ft.instancing===!0||J.isSkinnedMesh&&Ft.skinning===!1||!J.isSkinnedMesh&&Ft.skinning===!0||J.isInstancedMesh&&Ft.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ft.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ft.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ft.instancingMorph===!1&&J.morphTexture!==null||Ft.envMap!==ct||Q.fog===!0&&Ft.fog!==St||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==bt.numPlanes||Ft.numIntersection!==bt.numIntersection)||Ft.vertexAlphas!==kt||Ft.vertexTangents!==wt||Ft.morphTargets!==gt||Ft.morphNormals!==jt||Ft.morphColors!==Kt||Ft.toneMapping!==ce||Ft.morphTargetsCount!==Ot)&&(re=!0):(re=!0,Ft.__version=Q.version);let De=Ft.currentProgram;re===!0&&(De=an(Q,j,J));let Je=!1,pe=!1,en=!1,Re=De.getUniforms(),Te=Ft.uniforms;if(Rt.useProgram(De.program)&&(Je=!0,pe=!0,en=!0),Q.id!==b&&(b=Q.id,pe=!0),Je||w!==N){Rt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Re.setValue(B,"projectionMatrix",N.projectionMatrix),Re.setValue(B,"viewMatrix",N.matrixWorldInverse);let Ne=Re.map.cameraPosition;Ne!==void 0&&Ne.setValue(B,ft.setFromMatrixPosition(N.matrixWorld)),Dt.logarithmicDepthBuffer&&Re.setValue(B,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(B,"isOrthographic",N.isOrthographicCamera===!0),w!==N&&(w=N,pe=!0,en=!0)}if(J.isSkinnedMesh){Re.setOptional(B,J,"bindMatrix"),Re.setOptional(B,J,"bindMatrixInverse");let Fe=J.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Re.setValue(B,"boneTexture",Fe.boneTexture,lt))}J.isBatchedMesh&&(Re.setOptional(B,J,"batchingTexture"),Re.setValue(B,"batchingTexture",J._matricesTexture,lt),Re.setOptional(B,J,"batchingIdTexture"),Re.setValue(B,"batchingIdTexture",J._indirectTexture,lt),Re.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(B,"batchingColorTexture",J._colorsTexture,lt));let Ke=et.morphAttributes;if((Ke.position!==void 0||Ke.normal!==void 0||Ke.color!==void 0)&&xt.update(J,et,De),(pe||Ft.receiveShadow!==J.receiveShadow)&&(Ft.receiveShadow=J.receiveShadow,Re.setValue(B,"receiveShadow",J.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Te.envMap.value=ct,Te.flipEnvMap.value=ct.isCubeTexture&&ct.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&j.environment!==null&&(Te.envMapIntensity.value=j.environmentIntensity),pe&&(Re.setValue(B,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Ue(Te,en),St&&Q.fog===!0&&dt.refreshFogUniforms(Te,St),dt.refreshMaterialUniforms(Te,Q,F,U,p.state.transmissionRenderTarget[N.id]),Zo.upload(B,ue(Ft),Te,lt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Zo.upload(B,ue(Ft),Te,lt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(B,"center",J.center),Re.setValue(B,"modelViewMatrix",J.modelViewMatrix),Re.setValue(B,"normalMatrix",J.normalMatrix),Re.setValue(B,"modelMatrix",J.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let Fe=Q.uniformsGroups;for(let Ne=0,zs=Fe.length;Ne<zs;Ne++){let Mr=Fe[Ne];te.update(Mr,De),te.bind(Mr,De)}}return De}function Ue(N,j){N.ambientLightColor.needsUpdate=j,N.lightProbe.needsUpdate=j,N.directionalLights.needsUpdate=j,N.directionalLightShadows.needsUpdate=j,N.pointLights.needsUpdate=j,N.pointLightShadows.needsUpdate=j,N.spotLights.needsUpdate=j,N.spotLightShadows.needsUpdate=j,N.rectAreaLights.needsUpdate=j,N.hemisphereLights.needsUpdate=j}function Ye(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,j,et){let Q=Y.get(N);Q.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Y.get(N.texture).__webglTexture=j,Y.get(N.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:et,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,j){let et=Y.get(N);et.__webglFramebuffer=j,et.__useDefaultFramebuffer=j===void 0};let Gn=B.createFramebuffer();this.setRenderTarget=function(N,j=0,et=0){T=N,S=j,A=et;let Q=!0,J=null,St=!1,Nt=!1;if(N){let ct=Y.get(N);if(ct.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(ct.__webglFramebuffer===void 0)lt.setupRenderTarget(N);else if(ct.__hasExternalTextures)lt.rebindTextures(N,Y.get(N.texture).__webglTexture,Y.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let gt=N.depthTexture;if(ct.__boundDepthTexture!==gt){if(gt!==null&&Y.has(gt)&&(N.width!==gt.image.width||N.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(N)}}let kt=N.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Nt=!0);let wt=Y.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(wt[j])?J=wt[j][et]:J=wt[j],St=!0):N.samples>0&&lt.useMultisampledRTT(N)===!1?J=Y.get(N).__webglMultisampledFramebuffer:Array.isArray(wt)?J=wt[et]:J=wt,E.copy(N.viewport),R.copy(N.scissor),C=N.scissorTest}else E.copy(q).multiplyScalar(F).floor(),R.copy(st).multiplyScalar(F).floor(),C=G;if(et!==0&&(J=Gn),Rt.bindFramebuffer(B.FRAMEBUFFER,J)&&Q&&Rt.drawBuffers(N,J),Rt.viewport(E),Rt.scissor(R),Rt.setScissorTest(C),St){let ct=Y.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct.__webglTexture,et)}else if(Nt){let ct=j;for(let kt=0;kt<N.textures.length;kt++){let wt=Y.get(N.textures[kt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+kt,wt.__webglTexture,et,ct)}}else if(N!==null&&et!==0){let ct=Y.get(N.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(N,j,et,Q,J,St,Nt,ut=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ct=Y.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(ct=ct[Nt]),ct){Rt.bindFramebuffer(B.FRAMEBUFFER,ct);try{let kt=N.textures[ut],wt=kt.format,gt=kt.type;if(!Dt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=N.width-Q&&et>=0&&et<=N.height-J&&(N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut),B.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),St))}finally{let kt=T!==null?Y.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(N,j,et,Q,J,St,Nt,ut=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ct=Y.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Nt!==void 0&&(ct=ct[Nt]),ct)if(j>=0&&j<=N.width-Q&&et>=0&&et<=N.height-J){Rt.bindFramebuffer(B.FRAMEBUFFER,ct);let kt=N.textures[ut],wt=kt.format,gt=kt.type;if(!Dt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,St.byteLength,B.STREAM_READ),N.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ut),B.readPixels(j,et,Q,J,Pt.convert(wt),Pt.convert(gt),0);let Kt=T!==null?Y.get(T).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,Kt);let ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await I1(B,ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,St),B.deleteBuffer(jt),B.deleteSync(ce),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,j=null,et=0){let Q=Math.pow(2,-et),J=Math.floor(N.image.width*Q),St=Math.floor(N.image.height*Q),Nt=j!==null?j.x:0,ut=j!==null?j.y:0;lt.setTexture2D(N,0),B.copyTexSubImage2D(B.TEXTURE_2D,et,0,0,Nt,ut,J,St),Rt.unbindTexture()};let sn=B.createFramebuffer(),Wn=B.createFramebuffer();this.copyTextureToTexture=function(N,j,et=null,Q=null,J=0,St=null){St===null&&(J!==0?(ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=J,J=0):St=0);let Nt,ut,ct,kt,wt,gt,jt,Kt,ce,qt=N.isCompressedTexture?N.mipmaps[St]:N.image;if(et!==null)Nt=et.max.x-et.min.x,ut=et.max.y-et.min.y,ct=et.isBox3?et.max.z-et.min.z:1,kt=et.min.x,wt=et.min.y,gt=et.isBox3?et.min.z:0;else{let Ke=Math.pow(2,-J);Nt=Math.floor(qt.width*Ke),ut=Math.floor(qt.height*Ke),N.isDataArrayTexture?ct=qt.depth:N.isData3DTexture?ct=Math.floor(qt.depth*Ke):ct=1,kt=0,wt=0,gt=0}Q!==null?(jt=Q.x,Kt=Q.y,ce=Q.z):(jt=0,Kt=0,ce=0);let Ot=Pt.convert(j.format),Ft=Pt.convert(j.type),se;j.isData3DTexture?(lt.setTexture3D(j,0),se=B.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(lt.setTexture2DArray(j,0),se=B.TEXTURE_2D_ARRAY):(lt.setTexture2D(j,0),se=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,j.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,j.unpackAlignment);let re=B.getParameter(B.UNPACK_ROW_LENGTH),De=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Je=B.getParameter(B.UNPACK_SKIP_PIXELS),pe=B.getParameter(B.UNPACK_SKIP_ROWS),en=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,qt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),B.pixelStorei(B.UNPACK_SKIP_ROWS,wt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,gt);let Re=N.isDataArrayTexture||N.isData3DTexture,Te=j.isDataArrayTexture||j.isData3DTexture;if(N.isDepthTexture){let Ke=Y.get(N),Fe=Y.get(j),Ne=Y.get(Ke.__renderTarget),zs=Y.get(Fe.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Ne.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,zs.__webglFramebuffer);for(let Mr=0;Mr<ct;Mr++)Re&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(N).__webglTexture,J,gt+Mr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Y.get(j).__webglTexture,St,ce+Mr)),B.blitFramebuffer(kt,wt,Nt,ut,jt,Kt,Nt,ut,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||Y.has(N)){let Ke=Y.get(N),Fe=Y.get(j);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,sn),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Wn);for(let Ne=0;Ne<ct;Ne++)Re?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ke.__webglTexture,J,gt+Ne):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ke.__webglTexture,J),Te?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.__webglTexture,St,ce+Ne):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Fe.__webglTexture,St),J!==0?B.blitFramebuffer(kt,wt,Nt,ut,jt,Kt,Nt,ut,B.COLOR_BUFFER_BIT,B.NEAREST):Te?B.copyTexSubImage3D(se,St,jt,Kt,ce+Ne,kt,wt,Nt,ut):B.copyTexSubImage2D(se,St,jt,Kt,kt,wt,Nt,ut);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Te?N.isDataTexture||N.isData3DTexture?B.texSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,Ft,qt.data):j.isCompressedArrayTexture?B.compressedTexSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,qt.data):B.texSubImage3D(se,St,jt,Kt,ce,Nt,ut,ct,Ot,Ft,qt):N.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,St,jt,Kt,Nt,ut,Ot,Ft,qt.data):N.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,St,jt,Kt,qt.width,qt.height,Ot,qt.data):B.texSubImage2D(B.TEXTURE_2D,St,jt,Kt,Nt,ut,Ot,Ft,qt);B.pixelStorei(B.UNPACK_ROW_LENGTH,re),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,De),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Je),B.pixelStorei(B.UNPACK_SKIP_ROWS,pe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,en),St===0&&j.generateMipmaps&&B.generateMipmap(se),Rt.unbindTexture()},this.initRenderTarget=function(N){Y.get(N).__webglFramebuffer===void 0&&lt.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?lt.setTextureCube(N,0):N.isData3DTexture?lt.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?lt.setTexture2DArray(N,0):lt.setTexture2D(N,0),Rt.unbindTexture()},this.resetState=function(){S=0,A=0,T=null,Rt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var er=(...n)=>new k(...n),s0=n=>n?9.43:5.64;function sh(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=s0(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function qd(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=sh(n,t),c=[];function h(u,d,g,x,m,p){for(let v of[u,d])for(let y of[g,x])for(let _ of[m,p])c.push(er(v,y,_))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let u=0;u<=16;u++){let d=u/16,g=(n===1?.46:1.5+.75*f)*Math.sin(d*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(er(x,g,f*(d-.5)))}return c}function lm(n,t,e,i){let s=e/i<.76,{rise:r}=sh(n,s),o=er(-7.97+7*t,.62+r,0),a=(s?er(-14.22,3.84,4.18):er(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return qr(o,qd(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function qr(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=er().crossVectors(er(0,1,0),e).normalize(),f=er().crossVectors(e,h),u=.5*s/Math.tan(21*Math.PI/180);function d(p,v,y){let _=v/u,M=y/u,S=-1/0,A=1/0;for(let T of t){let b=T.dot(p),w=T.dot(e);S=Math.max(S,b+M*w),A=Math.min(A,b+_*w)}return{d:(S-A)/(M-_),shift:T=>(S+A-(M+_)*T)*.5}}let g=d(h,r-i*.5,o-i*.5),x=d(f,s*.5-l,s*.5-a),m=Math.max(c,g.d,x.d);return n.addScaledVector(h,g.shift(m)).addScaledVector(f,x.shift(m)),{position:n,offset:e.multiplyScalar(m)}}function Jo(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],f=l[i]?i:l.length-1,u=l[f],d=(o?u.cross:u).heads[e],g=o?d.q:c[f].Q[e],x=o?e:d.group,{scores:m,weights:p,value:v}=d,y=Math.max(...m),_=m.map(T=>Math.exp(T-y)),M=_.reduce((T,b)=>T+b,0),S=p.indexOf(Math.max(...p)),A=(o?h:c).map((T,b)=>{let w=T.K[x],E=T.V[x],R=g.map((V,q)=>V*w[q]),C=R.reduce((V,q)=>V+q,0),P=C/Math.sqrt(g.length),I=m[b],L=p[b],U=I===-1/0?b>f?"Future key":"Outside window":"",F=I-y,z=E.map(V=>L*V);return{k:b,K:w,V:E,products:R,dot:C,raw:P,mask:U,score:I,shift:F,exp:_[b],weight:L,contribution:z}});return{layer:t,h:e,q:f,group:x,Q:g,value:v,max:y,sum:M,best:S,terms:A}}var r0=(...n)=>new k(...n),nr=Math.PI*2,rh=Math.PI*.5,Yd=11.74,Kd=n=>-7.97+7*n,mi=(n,t,e=0)=>r0(n*Math.cos(t),n*Math.sin(t),e),Sv=(n,t,e,i)=>r0(Kd(n)-i,Yd+e,t),o0=.451,hm=.301;function um(n,t,e=0,i=-1,s=-1){let r=Jo(n,t,e,i),o=r.terms[s]?s:r.best,a=nr/r.terms.length,l=Math.max(1e-10,...r.terms.flatMap(f=>f.products.map(Math.abs))),c=rh,h=r.terms.map(f=>{let u=rh-a*f.k,d=c-f.weight*nr,g=f.products.map((m,p)=>{let v=u-(p-1.5)*Math.min(.109,a*.209);return{v:m,a:v,depth:.032+.315*Math.abs(m)/l}}),x={...f,u,start:c,stop:d,products:g};return c=d,x});return{row:r,selected:o,step:a,blades:h}}function dm({blades:n,step:t,selected:e},i){let s=Math.hypot(i.x,i.y);if(s>3.64)return-1;if(s<1.29)return e;let r=Math.atan2(i.y,i.x),o=(rh-r+nr)%nr;if(s<1.765){let a=n.findIndex(l=>o<rh-l.stop&&l.weight>0);return a<0?n.findLast(l=>l.weight>0).k:a}return Math.floor(o/t+.5)%n.length}function fm(n,t,e){let i=Sv(n,0,0,0),s=t/e<.78,r=e<=460,o=(s?r0(-1,.096,.104):r0(-1,.156,.279)).normalize(),a=[];for(let u=0;u<64;u++)for(let d of[-.58,.74]){let g=u*nr/64;a.push(r0(-d,3.78*Math.sin(g),3.78*Math.cos(g)))}let l=t>850&&e>680?174:47,c=t-(t>760?77:47),h=r?61:e<=600?t<=560?125:79:s?.11*e+98:t<1e3?152:96,f=e-(e>560?27:0)-(r?121:e<=600?151:t<761?.02*e+168:.04*e+170);return qr(i,a,o,t,e,{left:l,rightEdge:c,top:h,bottom:f},8.9)}var ns=n=>document.getElementById(n);function pm(n,t,e){let i=null,s=0,r=0,o=-1,a=-1,l=ns("scorebar"),c=ns("scoreQuery"),h=ns("scoreKey"),f=ns("scoreHead"),u=document.createElement("button");u.id="scoreEnter",u.title="Explore softmax scores",u.setAttribute("aria-label",u.title),u.innerHTML="<span>Scores</span><b aria-hidden='true'>\u03A3</b>",u.onclick=()=>t(!0),ns("headbar").append(u),ns("scoreReturn").onclick=()=>t(!1),ns("inspectScore").onclick=()=>e(s,r,o,a);function d(x,m,p=-1){if(!i)return;let v=Jo(i,s,Math.max(0,x),m);r=v.h,o=v.q,a=v.terms[p]?p:v.best,f.selectedIndex=r,c.selectedIndex=o,h.selectedIndex=a,c.title="Q"+(o+1)+" \xB7 "+i.tokens[o],h.title="K"+(a+1)+" \xB7 "+i.tokens[a];let y=v.terms[a],_=y.exp>0&&y.exp<.001?y.exp.toExponential(1):y.exp.toFixed(4),M=(100*y.weight).toFixed(2);ns("scoreRead").textContent=y.mask?y.mask+" \xB7 \u2212\u221E \u2192 0%":_+" \xF7 "+v.sum.toFixed(4)+" = "+M+"%",ns("scoreRead").classList.toggle("blocked",!!y.mask),ns("scoreRead").title="exp(score \u2212 maximum) \xF7 sum = probability",n(s,r,o,a)}f.onchange=()=>d(f.selectedIndex,o,a),c.onchange=()=>d(r,c.selectedIndex,a),h.onchange=()=>d(r,o,h.selectedIndex);function g(x,m,p){if(l.hidden=!x,!x){i=null;return}if(x!==i)for(let[v,y]of[[c,"Q"],[h,"K"]])v.replaceChildren(),x.tokens.forEach((_,M)=>v.add(new Option(y+(M+1)+" \xB7 "+_)));i=x,s=m,p?d(p.head,p.query,p.key):d(r,o,a)}return{load:g,choose:d,step(x,m){if(!i)return;let p=i.tokens.length;d(r,(o-m+p)%p,(a+x+p)%p)},state:()=>({head:r,query:o,key:a})}}function ah(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var oh=Array.from({length:127},(n,t)=>ah(t));function wv(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=oh[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<oh[o]?s=o:i=o}let r=(oh[s]+oh[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function mm(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let u=i?.pages[f];if(u&&l===i.pageSize&&(f+1)*l<=i.count)return u;let d=new Uint8Array(l*a);return u&&d.set(u.subarray(0,d.length)),d});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function Zd(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function gm(n,t,e){let i=Zd(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,wv(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function a0(n,t){let e=Zd(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>ah(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function ch(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=a0(i,t),l=s[t].payload,c=l.map((M,S)=>a.values[S]-M),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((M,S)=>M+S*S,0)/l.length),u=e>=0&&e<l.length?e:c.findIndex(M=>Math.abs(M)===h),d=r+Math.floor(u*o/8),g=Zd(i,t),x=o===32?g.getUint32(d,!0):g.getUint8(d),p=(o===4?x>>4*(u%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":u<l.length/2?"K":"V")+" "+(1+u%(s[t].latent?l.length:l.length/2)),_=t%i.pageSize*i.stride+d;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d:u,binary:p,raw:x,pageByte:_,name:y}}var xm=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],c0=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],l0={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},jd={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var $d=new Map;for(let[n,t]of Object.entries(jd))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){$d.set(n,t);continue}for(let e=0;e<4;e++)$d.set(n+e,t.slice(4*e,4*e+4))}var Tv=n=>c0.indexOf(n.toLowerCase()),Bn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Cn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),lh=(n,t)=>n.map((e,i)=>e+t[i]);function Kr(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function Ev(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Jd=new Map;function hh(n,t,e,i){if(i?.checkpoint==="Trained"){let r=$d.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!Jd.has(s)){let r=Ev([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));Jd.set(s,Bn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return Jd.get(s)}function ym(n,t,e,i){return hh(n,t,e,i).map(s=>Cn(s,n))}function Yr(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=Cn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function ni(n,t){return Bn(n/2,e=>t/1e4**(2*e/n))}function Av(n,t){let e=ni(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var uh={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Qd(n,t=uh){let e=Tv(n);return e>=0&&t.checkpoint==="Trained"?jd.embed[e].slice():ym([1],16,"token/"+(c0[e]??n))}function dh(n,t={},e=null){let i={...uh,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=xm.slice(),l=r.map(A=>Qd(A,i)),c=r.map((A,T)=>{let b=ni(16,T);return Bn(16,w=>i.position==="Sinusoidal"?Math.sin(b[Math.floor(w/2)]+w%2*Math.PI/2):0)}),h=l.map((A,T)=>lh(A,c[T])),f=h,u=i.attention==="MLA",d={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((A,T)=>r[T]===A)?e.tokens.length:0,x=i.architecture==="Encoder",m=i.architecture==="Encoder\u2013decoder"?g?e.encoder:dh(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=Bn(3,A=>{let T=(x?"source/":"")+A+"/",b=(L,U,F)=>ym(L,U,T+F,i),w=(L,U)=>i.position==="RoPE"?Av(L,U):L,E=e?.layers[A],R=mm(r.length,u?4:d*8,i,g?E.store:null),C=f.map((L,U)=>{let F=U<g?E.cache[U].pre:Yr(L,i.norm),z=U<g?E.cache[U].q0:Bn(4,it=>b(F.output,4,"Q"+it)),V=U<g&&!u?E.cache[U].k0:u?null:Bn(d,it=>b(F.output,4,"K"+it)),q=E?.cache[U]?.payload;U>=g&&(q=u?b(F.output,4,"latent"):[...V.flatMap(it=>w(it,U)),...Bn(d,it=>b(F.output,4,"V"+it)).flat()],gm(R,U,q));let{values:st}=a0(R,U),G=u?st:null,tt=u?Bn(d,it=>b(G,4,"K"+it)):V;return{pre:F,payload:q,latent:G,q0:z,k0:tt,Q:z.map(it=>w(it,U)),K:Bn(d,it=>u?w(tt[it],U):st.slice(it*4,it*4+4)),V:Bn(d,it=>u?b(G,4,"V"+it):st.slice((d+it)*4,(d+it+1)*4))}}),P=m?g?E.memory:m.context.map(L=>({K:Bn(4,U=>b(L,4,"crossK"+U)),V:Bn(4,U=>b(L,4,"crossV"+U))})):null,I=C.map(({Q:L},U)=>{if(U<g){let yt=E.rows[U];return{...yt,heads:yt.heads.map($t=>({...$t,scores:[...$t.scores,-1/0],weights:[...$t.weights,0]}))}}let F=L.map((yt,$t)=>{let B=Math.floor($t*d/4),Zt=C.map(({K:Rt},K)=>!x&&(K>U||i.mask==="Window 4"&&U-K>=4)?-1/0:Cn(yt,Rt[B])/2),At=Kr(Zt),Dt=Bn(4,Rt=>At.reduce((K,Y,lt)=>K+Y*C[lt].V[B][Rt],0));return{group:B,scores:Zt,weights:At,value:Dt}}),z=b(F.flatMap(yt=>yt.value),16,"O"),V=lh(f[U],z),q=V,st=null;if(P){let yt=Yr(V,i.norm),$t=Bn(4,Zt=>{let At=b(yt.output,4,"crossQ"+Zt),Dt=P.map(Y=>Cn(At,Y.K[Zt])/2),Rt=Kr(Dt),K=Bn(4,Y=>Rt.reduce((lt,Lt,Vt)=>lt+Lt*P[Vt].V[Zt][Y],0));return{q:At,scores:Dt,weights:Rt,value:K}}),B=b($t.flatMap(Zt=>Zt.value),16,"crossO");st={pre:yt,heads:$t,update:B},q=lh(V,B)}let G=Yr(q,i.norm),tt=i.mlp==="MoE"?Kr(b(G.output,4,"router")):[1],it=tt.indexOf(Math.max(...tt)),W=b(G.output,32,"gate"+it),$=b(G.output,32,"up"+it),ft=W.map((yt,$t)=>yt/(1+Math.exp(-yt))*$[$t]),mt=hh(ft,16,T+"down"+it,i),Tt=mt.map(yt=>Cn(yt,ft)*tt[it]);return{heads:F,attention:z,selfResidual:V,cross:st,residual:q,post:G,routing:tt,expert:it,gate:W,up:$,product:ft,downWeights:mt,down:Tt,output:lh(q,Tt)}});return f=I.map(L=>L.output),{cache:C,rows:I,store:R,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:d,reuse:g,context:f.map(A=>Yr(A,i.norm).output)};let v=Yr(f.at(-1),i.norm),y=hh(v.output,a.length,"unembed",i),_=y.map(A=>Cn(A,v.output)),{ranking:M,probabilities:S}=h0({vocab:a,logits:_},i.temperature);return{tokens:r,tokenCount:o,encoder:m,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:v,unembedding:y,logits:_,probabilities:S,ranking:M,groups:d,reuse:g}}function h0({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=Kr(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function fh(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function ph(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function vm(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",u=hh(l,4,f+(o?"latent":i+c),n.cfg),d=u[h].map((M,S)=>l[S]*M),g=d.reduce((M,S)=>M+S,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",m=x?ni(4,e)[Math.floor(h/2)]:null,p=x?Cn(l,u[h^1]):null,v=x?g*Math.cos(m)+(h%2?1:-1)*p*Math.sin(m):g,y=o||!a&&i!=="Q",_=o?r.latent[h]:r[i][c][h];return{input:l,weights:u[h],terms:d,direct:g,angle:m,mate:p,before:v,value:_,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var Cv=new ot("#3effdd"),Rv=new ot("#ff547f"),Ni=-14.37,mh=.136,gh=n=>Math.min(.65,4.8/n);function xh(n,t,e=0,i=gh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(d,g)=>new k(Ni-.003,d+e,l+g),h=o.map((d,g)=>{let x=(3.5-g%8)*mh,m=g<8?-1:1,p=c(x,m*.5*s);return{value:d,d:g,token:a,p,energy:Math.abs(d)/r,paint:d<0?Rv:Cv,box:new Me().setFromCenterAndSize(p,new k(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(g+1)+" \xB7 "+d.toFixed(5),section:"Input",l:0,head:0,key:g}}),f=new Me().setFromCenterAndSize(c(0,0),new k(.006,8*mh,2*s));function u(d){let g=Math.floor((4*mh-(d.y-e))/mh),x=d.z<l?0:8;return g<0||g>=8?null:h[g+x]}return{center:l,span:i,pitch:s,cells:h,box:f,caption:"",resolve:u,y0:e}})}function yh(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new ot("#56e8d7"),h=(m,p,v)=>new k(m,p+o,v+e);function f(m,p){let v=.722-p,y=a-p,_=l-p*(2-Math.SQRT2);return[[v,y-_],[v-_,y],[-v+_,y],[-v,y-_],[-v,-y+_],[-v+_,-y],[v-_,-y],[v,-y+_]].map(([M,S])=>h(m,M,S))}let u=Math.min(.045,a*.16),g=[Ni,Ni+.073,-11.704,-11.63].map((m,p)=>f(m,p===0||p===3?u:0)),x=m=>[m.z-e,m.y-o];for(let m=0;m<3;m++){let p=g[m],v=g[m+1];for(let y=0;y<8;y++){let _=(y+1)%8,M=y%2===0||m!==1?8:y===1||y===5?5:4,S=[p[y],p[_],v[_],v[y]],A=S.map(T=>[T.x+13,M===4?T.z-e:T.y-o,a,M]);t(S,A,c)}}for(let m of[0,3]){let p=m===0?g[m].slice().reverse():g[m];t(p,p.map(v=>[...x(v),a,6]),c)}for(let{p:m,energy:p,paint:v}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([_,M])=>new k(m.x,m.y+_*.061,m.z+M*s*.49)),y.map(([_,M])=>[M,_,p,7]),v)}}var u0=(...n)=>new k(...n);function $o(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function tf(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function _m(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=tf(n,t),c=s?$o(i,e):0,h=s?gh(e)*.62:$o(e-1,e)+gh(e)*.5,f=s?u0(-1,.079,.081):u0(-1,.728,.277);f.normalize();let u=u0(0,1,0).cross(f).normalize(),d=f.clone().cross(u),g=u0(s?Ni:-13,0,c),x=-1/0,m=[];for(let S of[Ni-.009,s?Ni+.09:-11.63])for(let A of[-.725,.725])for(let T of[-h,h]){let b=u0(S,A,T+c).sub(g),w=b.dot(f);x=Math.max(x,w),m.push([b.dot(u),b.dot(d),w])}let p=.5*t/Math.tan(21*Math.PI/180);function v(S,A,T){let b=Math.max(...m.map(E=>E[S]+E[2]*(T/p))),w=Math.min(...m.map(E=>E[S]+E[2]*(A/p)));return{min:(b-w)*p/Math.max(T-A,32),center:E=>(b+w-(A+T)*E/p)*.5}}let y=v(0,r-n/2,o-n/2),_=v(1,t/2-l,t/2-a),M=Math.max(x+.7,y.min,_.min)*(s?1.026:1.041);return{position:g.addScaledVector(u,y.center(M)).addScaledVector(d,_.center(M)),offset:f.multiplyScalar(M)}}var ir={x:-10.904,y:1.812},ef="#54ffd8",bm="#d09bff",Mm=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],d0=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,sf=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function rf(n,t,e){let i=ni(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function nf(n,t,e,i,s=1,r=new k){let o=sf(e,n),{cos:a,sin:l}=rf(2*n,t*s,e);return r.set(ir.x+o*a,ir.y+o*l,i)}function Sm(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=d0(a),{x:h,y:f}=ir,u=y=>$o(y,l),d=y=>new k(h,f,y),g="#19283f",x="#3b5b7e",m="#6f9abf",p=(y,_,M,S)=>{t(A=>new k(h+_*Math.cos(2*Math.PI*A),f+_*Math.sin(2*Math.PI*A),y),48,M,S)};e(h,f,0,.076,.076,6.78,g);for(let y of[-1,1])e(h,f,3.34*y,.56,.574,.354,g),e(h,f,3.163*y,.435,.436,.095,x),i(h,f,3.103*y,.312,.316,.045,c?ef:m),p(y*3.134,.332,.029,m),p(y*3.191,.383,.016,x);let v=c===2?.08:.032;for(let y=0;y<l;y++){let _=d(u(y));if(s(h,f,u(y),c?.061:.087,c?m:x),c===2&&(p(u(y),.685,.013,x),p(u(y),.33,.01,g)),!c){r("Position",0,h,f,u(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let M=0;M<c;M++){let S=nf(c,y,M,u(y)),A=c===2?M===0?ef:bm:Mm[M],T=new ot(A);if(s(S.x,S.y,S.z,v,A),c===2)t(P=>_.clone().lerp(S,P),1,.024,T.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,T);else{let P=nf(c,y,M,u(y)).lerp(_,.105);t(I=>P.clone().lerp(S,I),1,.015,T.clone().multiplyScalar(.39))}let b=ni(2*c,y)[M],w=n.tokens[y]+" \xB7 Pair "+(M+1)+" \xB7 "+b.toFixed(5)+" rad",E=c===2?.103:.039,R=new li(S,E),C=new k;r("Position",0,S.x,S.y,S.z,2*E,2*E,2*E,0,y,w,-1,{rotor:M},P=>P.intersectSphere(R,C)?C.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let _=c===2?y===0?ef:bm:Mm[y],M=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(ni(2*c,l-1)[y]*11/(l-1)))*(l-1);t(A=>nf(c,(l-1)*A,y,u((l-1)*A)),S,c===2?.04:.019,new ot(_).multiplyScalar(M))}}function wm(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new k)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function Tm(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new k)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function Em(n,t,e){let i=5.04+.61*e;return(s,r=new k)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var on=7,Rn=13,Am=1088/2;function Cm(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new k,r=new Map;function o(l,c,h,f,u,d,g,x){r.has(g)||r.set(g,new ot(g)),i[l][c].push({l:c,head:h,token:f,key:u,weight:d,tint:r.get(g),point:x})}function a(l,c){let{step:h,phase:f}=l,u=h.transfer;if(!u)return 0;let d=u==="self",g=d?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),m=0;for(let p of i[u][h.layer]){let{l:v,head:y,token:_,key:M,weight:S,tint:A,point:T}=p;if(_<h.skip||S<=0||d&&(!n(p)||t.x===v*4+y+1&&t.z>=0&&t.z!==M))continue;let b=1.2*f-.11*_/x-.03*y,w=Math.sqrt(S);for(let E=0;E<on;E++){let R=E/(on-1),C=b-R*.105;if(C<0||C>=1.042)continue;T(Math.min(1,C),s);let P=_e.smoothstep(C,0,.036)*(1-_e.smoothstep(C,1,1.042)),I=(.11+1.56*w)*P*(1-.9*R)**2,L=(.53+.56*w)*(1-.45*R);c[m++]=s.x,c[m++]=s.y+g,c[m++]=s.z,c[m++]=-8,c[m++]=L,c[m++]=C,c[m++]=S,c[m++]=A.r*I,c[m++]=A.g*I,c[m++]=A.b*I,c[m++]=y,c[m++]=_,c[m++]=M}}if(m>c.length)throw new Error("Attention pulse capacity exceeded");return m/Rn}return{register:o,write:a,pipes:[]}}var f0=-10.75,p0=2.99,Rm=new ot("#54ffd8"),Pv=new ot("#d09bff"),Iv=new ot("#ff699a"),Lv=new ot("#8cdfff");function m0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var of=(n,t)=>n*(t?.39:.71),af=(n,t)=>n*(.43+.25*t);function Pm({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=d0(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let f=o.length,u=s*Rn,d=r>0;for(let g=n.skip;g<f;g++){let x=h?(g+1-n.skip)/(f-n.skip):1,m=Math.min(1,t/x),p=Math.max(0,Math.min(1,m*10,(1-t)*10,1-(t-x)*10));if(!p)continue;let v=d?m0(f,g):null,y=!h&&d;for(let _=0;_<(y?16:c);_++){let M=y?a[g][_]:g/1e4**(_/c),S=y?_*Math.PI/8:M,A=y?M<0?Iv:Rm:h?_?Pv:Rm:Lv,T=y?.38:Math.min(.31,1.32/(.2+S));for(let b=0;b<on;b++){let w=b/(on-1),E=m-w*T;if(E<0)break;let R=y?S:E*S,C=d?h?of(v.r,_):af(v.r,M)*E:sf(_,c),P=C*Math.cos(R),I=C*Math.sin(R);d?(i[u++]=f0-(h?.193+_*.04:.182)*r,i[u++]=p0+(v.y+I)*r,i[u++]=(v.x+P)*r):(i[u++]=ir.x+P,i[u++]=ir.y+I,i[u++]=o[g].center);let L=h?.56:y?.29:.25,U=p*(1-.91*w)**2*(h?1.24:.57)*(d?r:1);i[u++]=-8,i[u++]=L*(1-.42*w),i[u++]=E,i[u++]=M,i[u++]=A.r*U,i[u++]=A.g*U,i[u++]=A.b*U,i[u++]=g,i[u++]=_,i[u++]=h?13:y?15:14}}}if(u>i.length)throw new Error("Position pulse capacity exceeded");return u/Rn}function Im(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=m0(e,i),{top:l,bottom:c,left:h,right:f}=tf(n,t),u=t*.5/Math.tan(21*Math.PI/180),d=Math.max(.53,u*Math.max(a*.99/Math.max(32,f-h),(2*o+.29)/Math.max(32,c-l))*1.055),g=(f+h-n)*d/(2*u),x=(c+l-t)*d/(2*u);return{position:new k(f0,p0+r-.112+x,s-g),offset:new k(-d-.26,0,0)}}var cf=.29,ii=12.02,vh=6.14,is=n=>cf*(n-7.5),Oi=(n,t)=>(n-(t-1)/2)*vh/t;function Cs(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,f)=>h*s[f]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,f)=>h+Math.exp(f-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function Lm(n){let t=n.ranking.length,e=vh/t,i=16*cf,s=new Me().setFromCenterAndSize(new k(ii,0,0),new k(.028,i,vh)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Cs(n,a);return c.map((h,f)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:f},box:new Me().setFromCenterAndSize(new k(ii,is(f),Oi(a,t)),new k(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(f+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+vh*.5)/e,l=(o.y+i*.5)/cf,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function _h(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Cs(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:is(a),z:Oi(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var Qo=8.56,sr=2.765,lf=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function Dm(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let f=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),u=t/(2*Math.tan(21*Math.PI/180)*f);return{target:[ii-.061,Qo+is(e.channel)+(a+l-t)/2/f,Oi(e.rank,19)+(n-o-r)*.5/f],offset:[-u,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ii,Qo+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function km(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",f="#fdab4e",u="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let m of[-1,1]){i(m*3.63,.13,-.078,.137,6.18,.298,o),i(m*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+m*3.07,-.053,7.43,.086,.288,o),i(0,.13+m*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(m*3.55,p,.067,.16,.42,.125,o),i(m*3.55,p,.138,.086,.177,.016,f,!0)}let d=(m,p,v)=>({section:"Output",rank:m,key:{rank:m,channel:p},head:0,l:2,token:n.tokens.length-1,caption:v}),g=lf(n);n.ranking.forEach((m,p)=>{let{products:v}=Cs(n,p),y=Oi(p,n.ranking.length);for(let[b,w]of v.entries())s(y,is(b),.305,.277,d(p,b,m.token+" \xB7 C"+(b+1)+" \xB7 "+w.toFixed(5)),.061,.048);let _=g*Math.abs(m.logit),M=m.logit>=0?f:u,S=sr+Math.sign(m.logit)*_*.5;i(y,sr,0,.296,.018,.09,a,!0),_>1e-4&&(i(y,S,.05,.177,_,.094,new ot(M).multiplyScalar(.67),!0),i(y,2*S-sr,.061,.215,.034,.138,M,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let A=v.map(Math.abs),T=d(p,A.indexOf(Math.max(...A)),m.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,T,.033,.23),s(y,-2.526,.305,.278,T,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((m,p)=>{let v=is(p);e(String(p+1),l,-3.334,v,.023,.258,.213);let y=Math.abs(m)*.282/x;y>1e-4&&i(3.17+y*.5,v,.044,y,.12,.051,m<0?c:h,!0),s(-3.335,v,.306,.278,d(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,v,.361,.278,d(0,p,"C"+(p+1)+" \xB7 state "+m.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function Fm({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function f(){return Dm(innerWidth,innerHeight,c?h():null)}function u(p=!1,v=!1){if(!l)return;let{rank:y,channel:_}=h(),{item:M,weights:S,state:A,products:T}=Cs(l,y),b=S[_].toPrecision(4)+" \xD7 "+A[_].toPrecision(4)+" = "+T[_].toPrecision(4);a.textContent=T[_].toFixed(4)+" \u2197",a.title=b,a.setAttribute("aria-label","Inspect "+M.token+", channel "+(_+1)+", "+b),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,_),p&&n(f(),v)}function d(p,v,y=c,_=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,v)),u(y,_))}function g(p){if(!p){c=!1,l=null;return}let v=!l,y=h();if((p!==l||s.options[0]?.label!==x(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((_,M)=>new Option(x(M,_),_.token))),l=p,v){let _=Cs(p,y.rank).products.map(Math.abs);y.channel=_.indexOf(Math.max(..._))}d(y.rank,y.channel,!1)}function x(p,v){return p+1+" \xB7 "+v.token}r.replaceChildren(...Array.from({length:16},(p,v)=>new Option("C"+(v+1),String(v))));let m=()=>u(c);return s.onchange=r.onchange=m,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,u(!0)},{load:g,pose:f,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:u,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,d(p.rank,p.component,!0,!0))},match(p,v){let y=h();p>=0&&v>=0&&(p!==y.rank||v!==y.channel)?d(p,v):u()},step(p,v){let y=h();d(y.rank+p,y.channel+v)}}}var Bi=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],rr=(n,t)=>-9.6+7*n+3.87+.676*t;function Um(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function Nm(n,t,e){let i=[],s=[Um(n,0),Um(n,1)];return Bi.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,f=Math.max(...c.map(Math.abs),1e-10);c.forEach((u,d)=>{let g=d<h?0:1,x=1-2*g,m=Math.abs(u)/f,p=.37+m*1.79,v=rr(t,l),y=(d%h-(h-1)/2)*(6.4/h),_=x>0?.935:-.56,M=_+x*p,S=l===3?.251:.233,{index:A,out:T}=s[g],b=l===3?d===T:d===A;i.push({l:t,b:l,d,x:v,y:(_+M)*.5,z:y,h:p,base:_,tip:M,side:x,w:S,depth:l===3?.304:.17,strength:m,value:u,token:e,tint:a,active:b,caption:o+" "+(d+1)+" \xB7 "+u.toFixed(4),key:b?{neuron:A,index:T}:l===3?32+d:d})})}),i}var zi=8,bh=Array.from({length:zi},(n,t)=>{let e=t*2*Math.PI/zi;return[Math.cos(e),Math.sin(e)]}),hf=Math.cos(Math.PI/zi);function ta(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,f=.5*n.h/Math.abs(e.y);l=Math.max(0,h-f),c=h+f}for(let[h,f]of bh){let u=hf-h*i-f*r,d=h*o+f*a;if(Math.abs(d)<1e-12){if(u<0)return 1/0}else d>0?c=Math.min(c,u/d):l=Math.max(l,u/d);if(l>c)return 1/0}return l>0?l:1/0}function Om(n,t,e){let[i,s,r]=Bi[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let f=Math.abs(c)/a,u=.34+2.42*f,d=.52;return{b:t,d:h,value:c,tint:r,strength:f,h:u,base:d,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:d+u*.5,tip:d+u,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function zm({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function f(x,m){x.title=m,x.setAttribute("aria-label",m)}function u(x=!h(),m=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,m?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function d(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),f(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=d,i.onclick=x=>u(!0,!x.detail),r.onclick=x=>u(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function g(x,m,p){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==m&&(a.classList.toggle("resume",m),f(a,m?"Resume playback":"Pause playback"));let v=e("flyView");v.classList.contains("on")!==p&&(v.classList.toggle("on",p),f(v,p?"Leave flight":"Fly through"))}return{active:h,toggle:u,status:g,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let m=x.key.toLowerCase();return m==="h"||h()&&m==="escape"?(x.repeat||u(!h(),!0),x.preventDefault(),!0):m==="f"&&h()&&l?(x.repeat||d(),x.preventDefault(),!0):!1}}}var Dv={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function Bm(n,t){let e=u=>document.getElementById(u),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let u of[r,o])u.addEventListener("keydown",d=>{d.altKey||d.metaKey||d.ctrlKey||!["[","]"].includes(d.key)||(d.preventDefault(),t(d.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function f(u){c=u,h=null;let{steps:d,startAt:g,duration:x,prefill:m}=c,p=1e3/(x+m);a.replaceChildren();for(let[v,y]of d.entries()){let _=g(v)*p,M=g(v+1)*p-_,S=document.createElementNS(l,"rect");S.setAttribute("x",_),S.setAttribute("width",Math.max(1,M-Math.min(3,.14*M))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",Dv[y.section]||"#9bfafa"),a.append(S)}}return function(u,d){if(u!==c&&f(u),h===d)return;let g=c.steps.indexOf(d);if(g<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[g].classList.add("selected"),h=d;let x=g+1+" of "+c.steps.length+" \xB7 "+d.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=g===0,i.title=i.disabled?"Start of pass":c.steps[g-1].label+" \xB7 [",s.disabled=g===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[g+1].label+" \xB7 ]"}}function g0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function Mh(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function Vm(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(g0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function Hm(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),u=new Set([6,Math.floor(h)]),d=m=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(m)))),g=m=>u.add(Math.min(Math.floor(h),Math.max(6,Math.round(m))));for(let m of[0,.5,1])d(n-m*e),g(t-m*i);for(let m of o)d(Math.ceil(m.right+6)),d(Math.floor(m.left-e-6)),g(Math.ceil(m.bottom+6)),g(Math.floor(m.top-i-6));let x=(m,p,v)=>Math.max(0,p-m,m-p-v);for(let m of[40,19,8]){d(n+m),d(n-e-m),g(t+m),g(t-i-m);let p=null,v=1/0;for(let y of u){let _=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),M=x(t,y,i);for(let S of f){if(_.some(R=>S+e+6>R.left&&R.right+6>S))continue;let A=x(n,S,e),T=A*A+M*M;if(T<m*m)continue;let b=S+e*.5-n,w=y+i*.5-t,E=T+.085*b*b+.035*w*w+Math.max(0,w)*1.5;E<v&&(p={left:S,top:y},v=E)}}if(p)return p}return null}function kv(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function Gm(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let d of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#readout,#labels button,#twins button")){let g=d.getBoundingClientRect();g.width&&g.height&&getComputedStyle(d).visibility!=="hidden"&&l.push(g)}let c=n.getBoundingClientRect(),h=d=>Hm(i,s,c.width,c.height,innerWidth,innerHeight,d),f=kv(r,t),u=f?h([...l,f])||!o&&h(l):h(l);n.style.visibility=u?"visible":"hidden",u&&(n.style.transform="translate3d("+u.left+"px,"+u.top+"px,0)")}return function(c,h,f,u,d=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",f),r=u,o=d,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Zr={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},Fv=[3,4,5,6,7,10],Wm=["Auto","All queries","Last query"];function Uv({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,scoring:o,entrance:a,query:l}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(a)?"flight/1/"+a:t===2&&l>=0?"flight/2/dial":o&&t===4?"flight/scores/"+(e+1):r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Zr.architecture[1]?"flight/dual":"flight/"+t+(Fv.includes(t)?"/"+(e+1):"")}function Xm(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:u}=n,d=new URLSearchParams([["view","1"]]);for(let[g,x]of Object.entries(Zr))r[g]!==x[0]&&x.includes(r[g])&&d.set(g,r[g]);return r.temperature!==1&&d.set("temperature",r.temperature),u==="Linear"&&d.set("height","Linear"),f!=="Auto"&&Wm.includes(f)&&d.set("beams",f),o||(n.projected&&n.wall&&(d.set("rank",n.wall.rank+1),d.set("c",n.wall.channel+1),n.zoom&&d.set("zoom","1")),(s||i===4)&&a>=0&&d.set("h",a+1),(s||n.scoring||i===1||i===2)&&l>=0&&d.set("q",l+1),(s||n.scoring)&&c>=0&&d.set("k",c+1),i===1&&h>=0&&d.set("c",h+1)),t&&(d.set("prompt",n.text),r.architecture===Zr.architecture[1]&&d.set("source",r.source)),e&&n.angle&&d.set("pose",n.angle.map(g=>Number(g.toFixed(5))).join(",")),"#"+Uv(n)+"?"+d.toString()}function Nv(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function qm(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Zr)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Zr.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:Wm.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:Nv(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function Ym(n){let t=u=>document.getElementById(u),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let u=new URL(location.href);u.search="",u.hash=Xm(l,r.checked,o.checked),i.value=u.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",u=>{if(u.target!==e)return;let d=e.getBoundingClientRect();(u.clientX<d.left||u.clientX>d.right||u.clientY<d.top||u.clientY>d.bottom)&&h()}),s.onclick=async()=>{let u=i.value;try{await navigator.clipboard.writeText(u),u===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function Km(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let d=n.scrollHeight;d>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),d)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",d=>{a()&&d.button===0&&d.target.closest("button")&&d.preventDefault()}),s.addEventListener("click",d=>{a()&&d.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||(d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),n.blur()),d.key==="Enter"&&!d.shiftKey&&(d.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let d=window.visualViewport,g=d&&a()?Math.max(0,innerHeight-d.height-d.offsetTop):0;g>1?s.style.bottom=g+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let u=0;return new ResizeObserver(([d])=>{u!==d.contentRect.width&&(u=d.contentRect.width,a()?l():h())}).observe(t),{settle:h}}function Sh(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new k(-44,65,1.2):new k(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new k(-1,0,-5.2),a=[];function l(p,v,y,_,M,S){for(let A of[p,v])for(let T of[y,_])for(let b of[M,S])a.push(new k(A,T,b).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,f=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,u=n<761?.02*t+104:.04*t+115,d=t-(h?96:u+(e&&t>620&&!c?54:0)),g=n>=1170?171:n>850?156:n<=600?32:58,x=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(p=>p.clone().add(o)),stripY:c,...qr(o,a,r,n,t,{left:g,rightEdge:x,top:f,bottom:d},32)}}function Zm(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,f=innerHeight,u=o,d=T=>{let b=T.project(n);return{x:(.5+b.x*.5)*h,y:(.5-b.y*.5)*f}};function g(T,b,w,E){let R=T.offsetWidth,C=T.offsetHeight;if(b=Math.round(b-R*.5),w=Math.round(w-C*.5),b<3||b+R>h-3||w<3||w+C>f-3||x.some(P=>b+R+4>P.left&&b-4<P.right&&w+C+4>P.top&&w-4<P.bottom)){T.hidden=!0;return}T.style.transform="translate3d("+b+"px,"+w+"px,0)",T.dataset.dir=E,x.push({left:b,right:b+R,top:w,bottom:w+C})}let x=["header","#hud","#map","#camera","#mini","footer"].map(T=>document.querySelector(T).getBoundingClientRect()),m=x.length,[p,v,y]=i;for(let T of i)T.hidden=!1;let _=u.map(T=>d(T.clone())),M=Math.min(..._.map(T=>T.y)),S=Math.max(..._.map(T=>T.y));function A(T){let b=1/0,w=y.offsetWidth*.5+7;for(let E of _){Math.abs(E.x-T)<=w&&(b=Math.min(b,E.y));for(let R of _)if(!(E.x>=R.x))for(let C of[T-w,T+w])C>E.x&&C<R.x&&(b=Math.min(b,E.y+(R.y-E.y)*(C-E.x)/(R.x-E.x)))}return b}if(a){let T=a,b=Math.min(126,h/2-45);g(p,h*.5-b,T,"none"),g(y,h*.5,T,"none"),g(v,h*.5+b,T,"none")}else if(h/f<.94){let T=d(new k(-1,3.2,-11)).x,b=d(new k(-1,0,0)).x;g(p,T,M-25,"down"),g(v,b,M-25,"down"),g(y,(T+b)*.5,S+28,"up")}else{let T=d(new k(-14.3,2.67,-11)),b=d(new k(-14.4,.2,0)),w=Math.min(..._.map(C=>C.x)),E=d(new k(-1,7,-5));g(p,w-62,T.y,"right"),g(v,w-62,b.y,"right");let R=E.x-.072*h;if(g(y,R,A(R)-25,"down"),p.hidden&&v.hidden&&f>=650){p.hidden=v.hidden=!1;let C=Math.max(..._.map(P=>P.x));g(p,C+62,T.y,"left"),g(v,C+62,b.y,"left")}}if(y.hidden&&f<465){y.hidden=!1;let T=Math.max(..._.map(b=>b.x));g(y,T+73,.331*f,"left")}if(i.some(T=>T.hidden)&&f>620){let T=M-24,[,b,w,E,R]=x,C=U=>U.bottom>T-22&&U.top<T+22,P=Math.max(12,C(b)?b.right+8:0,C(w)?w.right+8:0),I=Math.min(h-12,C(E)?E.left-8:h,C(R)?R.left-8:h),L=(P+I)/2;if(I-P>=320){x.length=m;for(let U of i)U.hidden=!1;g(p,L-115,T,"none"),g(y,L,T,"none"),g(v,L+115,T,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let f=innerWidth+"x"+innerHeight;if(f!==s){s=f,l=!0;let{position:d,offset:g,envelope:x,stripY:m}=Sh(innerWidth,innerHeight);r=d.add(g),o=x,a=m}let u=n.position.distanceToSquared(r)<1e-5;e.hidden===u&&(e.hidden=!u),u&&l&&(l=!1,c())}}function ss(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function jm(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var wh=-2.37;function Th({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var uf=(...n)=>new k(...n);function Jm(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function u(A,T,b,w,E,R){for(let C of[A,T])for(let P of[b,w])for(let I of[E,R])f.push(uf(C,P,I))}if(r===4&&!o){let A=uf(-7.97+7*(a-1),.62+s0(h),0);f=qd(t.tokens.length,h).map(T=>T.add(A))}else o==="source"?u(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((A,T)=>{let{x:b,z:w,height:E}=ss(T,t.ranking,t.heightScale);u(b-.46,b+.46,-2.88,E-2,w-.57,w+.57)}):f=n.subject();if(!f?.length)return;let d=new Me().setFromPoints(f).getCenter(uf());f.forEach(A=>A.sub(d));let g=document.getElementById("narrator").getBoundingClientRect(),x=g.left>l*.5,m=l>1100&&c>630,p=x?58:m?88:l>760?139:c<=630?69:150,v=x?c-14:g.top-14,y=x?14:m?180:l>760?57:20,_=x?g.left-16:l>760?l-74:l-20,M={left:y,rightEdge:_,top:Math.min(p,v-120),bottom:v};if(s){let A=l>600&&c<=630;l>760||A?(M.left=m?174:22,M.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,M.top=A?60:m?86:142,M.bottom=c-17):(M.left=15,M.rightEdge=l-15,M.top=60,M.bottom=c*.42-12)}let S=i.clone().normalize();return qr(d,f,S,l,c,M,r===8?13:6.8)}var or=n=>document.getElementById(n),Ov=n=>(100*n).toFixed(2)+"%",ea=l0.heldout,zv=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${ea.initial.nll.toFixed(3)} \u2192 ${ea.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${ea.initial.correct} \u2192 ${ea.trained.correct} of ${ea.targets}</b></div></div>
<p>The full decoder learned on ${l0.train.sentences} short sentences about machines, light, time and space. These results use ${ea.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${l0.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*l0.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function $m(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",zv);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let u of or("bases").children){let d=u.textContent;u.setAttribute("aria-pressed",String(t.cfg.checkpoint===d)),u.onclick=()=>i(d)}or("modelPrompt").textContent=t.tokens.join(" ");for(let u of or("examples").children)u.onclick=()=>s(u.textContent);let l=t.tokens.filter(u=>!c0.includes(u.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(u=>u.lesson.steps);or("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((u,d)=>({token:u,p:a.map(g=>g.probabilities[d]),peak:Math.max(...a.map(g=>g.probabilities[d]))})).sort((u,d)=>d.peak-u.peak);for(let{token:u,p:d}of f){let g=document.createElement("button");g.className="compareRow";let x=t.ranking.findIndex(m=>m.token===u);g.innerHTML="<span></span><span></span><span></span>",g.children[0].textContent=u,d.forEach((m,p)=>{let v=g.children[p+1];v.style.setProperty("--pct",100*m+"%"),v.textContent=Ov(m),v.title=String(m)}),g.onmouseenter=()=>o(x),g.onmouseleave=()=>o(),g.onclick=()=>r(x),or("odds").append(g)}or("moreWords").onclick=()=>{let u=or("odds").classList.toggle("expanded");or("moreWords").textContent=u?"Top five \u2191":"All 19 words \u2193"}}var rs=(...n)=>new k(...n),{smoothstep:df}=_e,jr=2450,Qm=3700;function Bv({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=ss(t,n,s),l=rs(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new js(i?[l,rs(r,a-1.02,o),rs(13.48,5.38,3.61),rs(6.88,6.77,4.4),rs(-1.1,6.68,4.15),rs(-8.2,5.65,4.08),rs(-12.52,3.68,h+.48),rs(-13,1.134,h)]:[l,rs(r,a-1.17,o),rs(r,a-.54,o)])}function t2(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(d,g)=>new he({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:ei,vertexShader:d,fragmentShader:g}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function u(d){f(),o=d,a=Bv(d),l=new ge(new Ha(a,d.loop?112:8,.037,6),s);let g=new me,x=[],m=[],p=d.loop?608:54;for(let v=0;v<p;v++)x.push(...a.getPointAt(v/p).toArray()),m.push(v/p,v*.61803399%1,v*.821955%1);g.setAttribute("position",new ee(x,3)),g.setAttribute("seed",new ee(m,3)),c=new ui(g,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[d.token],values:[Qd(d.token,d.cfg)]}}return d=>{if(!d||d.elapsed>(d.loop?jr:Qm))return f(),null;d!==o&&u(d);let g=d.elapsed/(d.loop?jr:Qm),x=df(g,0,d.loop?1:.28),m=df(g,0,.075)*(d.loop?1:1-df(g,.77,1));return e.head.value=x,e.alpha.value=m,{step:h,sample:!0,pose:a.getPointAt(x),phase:g,fade:m}}}var Vi=n=>document.getElementById(n),ff=n=>(100*n).toFixed(3)+"%";function e2(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Vi("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+ff(n.p),Vi("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Vi("usedTemperature").textContent=String(c),Vi("resumeLoop").hidden=!e,e&&(Vi("resumeLoop").onclick=e);let h=Vi("cdf"),f=Vi("probe"),u=Vi("bands"),d=0;for(let[x,m]of s.entries()){let p=x===s.length-1?1:Math.min(1,d+m.p),v=d+(p-d)/2,y=document.createElement("span");y.style.width=m.p*100+"%",y.title=m.token+" \xB7 "+ff(m.p),h.append(y);let _=document.createElement("button");_.title="["+d+", "+p+")",_.disabled=!(d<p),_.innerHTML="<span></span><span></span><span></span>",_.children[0].textContent=x+1+"  "+m.token,_.children[1].textContent=ff(m.p),_.children[2].textContent="\u03A3 "+p.toFixed(6),_.onclick=()=>g(v),x===r&&_.classList.add("actual"),u.append(_),d=p}function g(x){f.value=x;let m=fh(n,x);Vi("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+m.token+`
[`+m.low.toFixed(7)+", "+m.high.toFixed(7)+")",Vi("probeWord").title=x+" in ["+m.low+", "+m.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,v)=>{p.classList.toggle("chosen",v===m.rank),u.children[v].setAttribute("aria-pressed",String(v===m.rank))})}f.oninput=()=>g(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),Vi("originalDraw").onclick=()=>g(o),g(o)}var pf=[3,4,5,6,7,10,"encoder","cross"],n2={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function Vv(n,t){if(!n2[n])return null;let[e,i,s,...r]=n2[n];return{x:e+(pf.includes(n)?7*t:0),y:i,z:s,size:r}}function s2(n,t){let e={tone:{value:new ot},dimensions:{value:new k}},i=new he({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:ei,vertexShader:`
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
    }`}),s=new ge(new Mn,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var i2=n=>document.querySelector(n);function r2({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=i2("#content"),h=n.map(([M,S,A],T)=>({stage:T,name:M,tone:A,count:e.filter(b=>b.stage===T).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let u=Math.max(0,h.findIndex(M=>M.stage===i)),d=0,g=[],x=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=f.querySelector(".blockSwitch div");for(let M=0;M<3;M++){let S=document.createElement("button");S.textContent=String(M+1),S.setAttribute("aria-label","Block "+(M+1)),S.onclick=()=>p(M),x.push(S),m.append(S)}function p(M){s=(M+3)%3,x.forEach((S,A)=>S.setAttribute("aria-pressed",String(A===s))),g.forEach(([S],A)=>{let{stage:T}=h[A];S.href="#flight/"+(r&&T===0?"dual":T)+(pf.includes(T)?"/"+(s+1):"")}),v(u,d)}function v(M,S,A=!1){u=M,d=Math.max(0,Math.min(S,g[M].length-1));let T=g[u][d],{stage:b,tone:w}=h[u];i2("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=pf.includes(b)?"Block "+(s+1):"Block";for(let E of g)E[0].parentNode.classList.toggle("highlighted",E.includes(T));if(t.locate(Vv(b,s),w),A){T.focus({preventScroll:!0});let E=c.closest("aside"),R=T.getBoundingClientRect(),C=E.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;R.top<P?E.scrollTop+=R.top-P-4:R.bottom>C.bottom-4&&(E.scrollTop+=R.bottom-C.bottom+8)}}function y(M,S){let A=(u+S+h.length)%h.length;v(A,Math.max(0,d+M),!0)}for(let[M,{name:S,stage:A,count:T,tone:b}]of h.entries()){if(A==="encoder"){let C=document.createElement("small");C.textContent="Encoder\u2013decoder",f.append(C)}let w=document.createElement("div");w.className="destination",w.style.setProperty("--tone",b);let E=document.createElement("a");E.textContent=S,E.setAttribute("aria-label","Fly to "+S),A===i&&E.setAttribute("aria-current","location"),E.dataset.place=A,E.onclick=C=>{C.ctrlKey||C.shiftKey||C.altKey||C.metaKey||(C.preventDefault(),a(E.hash))};let R=[E];if(T){let C=document.createElement("button");C.textContent=T,C.title="Browse "+T+" entries",C.setAttribute("aria-label","Browse "+T+" "+S+" entries"),C.onclick=()=>l(A),R.push(C)}R.forEach((C,P)=>{C.onfocus=()=>v(M,P),C.onpointerenter=I=>{I.pointerType!=="touch"&&v(M,P)},w.append(C)}),g.push(R),f.append(w)}c.replaceChildren(f),p(s);let _=()=>{let M=innerWidth/innerHeight,S=innerWidth<=760,A=(S?new k(-10,49,17):new k(-11,32,23)).multiplyScalar(S?Math.max(1,.66/M):Math.max(.91,1.67/M));r&&A.multiplyScalar(S?1.05:1.16),t.fly(new k(0,.22,r?-4.9:.61),A)};return _(),v(u,0,!0),{view:_,end(){t.locate(null),f.remove()},key(M){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[M])return y(...S[M]),!0;if(M==="[")p(s-1);else if(M==="]")p(s+1);else return!1;return!0},pad(M){if(M(1)){o();return}(M(4)||M(5))&&p(s+(M(4)?-1:1)),(M(12)||M(13))&&y(0,M(12)?-1:1),(M(14)||M(15))&&y(M(14)?-1:1,0),M(0)&&g[u][d].click()}}}function Hi(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],u=(t?f.cross:f).heads[s],d=t?h.memory:h.cache,g=t?s:u.group,x=t?u.q:h.cache[c].Q[s],{weights:m,scores:p,value:v}=u,y=m.indexOf(Math.max(...m)),_=l[r]===void 0?y:r,M=d[_].K[g],S=d[_].V[g],A=x.map((b,w)=>b*M[w]/Math.sqrt(x.length)),T=S.map(b=>b*m[_]);return{queries:a,keys:l,q:c,h:s,k:_,group:g,Q:x,K:M,V:S,weights:m,scores:p,value:v,scaled:A,contribution:T,layer:e,cross:t,best:y}}var Rs=n=>Number(n.toPrecision(6)).toString(),o2=n=>document.getElementById(n),a2=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function c2(n,t,e,i,s){let r=n.source?t.encoder:t,o=vm(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:u,storage:d,value:g,input:x,weights:m,terms:p,reconstructed:v}=o,y=i==="Q"||v?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),_=o2("dotTerms"),M=i==="Latent"?y:y+" \xB7 "+i;_.querySelector("summary").textContent=M+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let S=_.querySelector(".dotMath");S.replaceChildren();let A=E=>{let R=document.createElement("p");R.textContent=E,S.append(R)};A("Dot product of "+(v?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+Rs(f)),c!==null&&(A("RoPE \xB7 \u03B8 = "+Rs(c)+" rad at position "+e),A(Rs(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+Rs(h)+") \xD7 sin \u03B8 = "+Rs(u))),d&&A(d+" write and read \xB7 "+Rs(u)+" \u2192 "+Rs(g)+" \xB7 \u0394 "+Rs(g-u));let T=o2("factor");T.hidden=!0;let b=Math.max(1e-12,...p.map(Math.abs)),w=_.querySelector("tbody");w.replaceChildren();for(let[E,R]of p.entries()){let C=w.insertRow();for(let L of[E+1,x[E],m[E],R]){let U=C.insertCell();U.textContent=Rs(L),U.title=L,U.dataset.exact=L}let P=C.lastElementChild,I=document.createElement("button");I.textContent=P.textContent,I.style.setProperty("--bar",100*Math.abs(R)/b+"%"),I.style.setProperty("--ink",R<0?"#ff529443":"#32ffee32"),I.setAttribute("aria-label","Show full calculation for product "+(E+1)+", "+R),I.setAttribute("aria-pressed","false"),I.setAttribute("aria-controls","factor"),I.onclick=()=>{let L=I.getAttribute("aria-pressed")==="true";for(let F of w.querySelectorAll('[aria-pressed="true"]'))F.setAttribute("aria-pressed","false");if(T.hidden=L,L)return;I.setAttribute("aria-pressed","true"),T.textContent="i = "+(E+1)+" \xB7 "+x[E]+" \xD7 "+m[E]+" = "+R;let U=I.getBoundingClientRect().bottom+8-T.getBoundingClientRect().top;U>0&&(_.closest("aside").scrollTop+=U)},P.replaceChildren(I)}return i!=="Q"&&!v&&i!=="Latent"?l*4/r.groups:l}var si=n=>document.getElementById(n),Hv=`<section id="signal">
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
${a2}
<p id="stepDescription"></p>
</section>`;function Gv(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function mf(n,t,e,i,s=()=>{}){n("Live tensor",Hv,!0);let r=si("packetLane"),o=0,a;si("priorStep").onclick=()=>t(-1),si("nextStep").onclick=()=>t(1),si("resumeSignal").onclick=e;function l({step:c},h,f){if(c===a)return;let u=h.indexOf(c);a=c,si("stepName").textContent=u+1+" / "+h.length+" \xB7 "+c.label,si("priorStep").disabled=u===0,si("nextStep").disabled=u===h.length-1;let d=Math.max(c.focus,c.skip);i=i>=d&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let S=d;S<c.tokens.length;S++)r.add(new Option(S+1+" \xB7 "+c.tokens[S],S));r.value=i,r.disabled=r.length<2;let g=!!c.values.length,x=si("flowCells");x.classList.toggle("vocabulary",!g);let m=c.source?f.encoder:f,p=c.label.includes("Q \xB7 "),v="Q",y=si("roles");y.hidden=si("dotTerms").hidden=!p,si("dotTerms").open=!1,y.replaceChildren();let _=(g?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(p)for(let S of["Q","K","V",...m.cfg.attention==="MLA"?["Latent"]:[]]){let A=document.createElement("button");A.textContent=S,A.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[S],A.onclick=()=>{v=S,M()},y.append(A)}function M(){for(let w of y.children)w.setAttribute("aria-pressed",String(v===w.textContent));let S=p&&m.layers[c.layer].cache[i],A=v==="Q"?Gv(c,f.cfg):v==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[v]+" as read by attention. "+(S.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");si("stepDescription").textContent=A+_+(p?" Expand the products and select a bar for full precision.":"");let T=v==="Latent"?S.latent:v!=="Q"?S[v].flat():g?c.values[i-c.focus]:c.label==="Logits"?f.logits:f.probabilities;o>=T.length&&(o=0),x.replaceChildren();let b=w=>{o=w;for(let[C,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(C===w));si("datum").textContent=(g?"C"+(w+1):f.vocab[w])+" = "+T[w];let E=p?c2(c,f,i,v,w):null,R=E===null?w:4*E+w%4;l.highlight=()=>s(c,i,R),l.highlight()};for(let[w,E]of T.entries()){let R=document.createElement("button"),C=g?"C"+(w+1):f.vocab[w];R.title=C+" = "+E,R.setAttribute("aria-label",R.title),R.dataset.value=E,R.textContent=g?E.toFixed(3):C+" "+E.toFixed(3),R.style.setProperty("--fill",E<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(E))),R.onclick=()=>b(w),x.append(R)}b(o)}r.onchange=()=>{i=+r.value,M()},M()}return l}var x0={self:2.69,cross:3.15,mlp:6.22};function l2(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,u){let d=0;for(let x=1;x<f.length;x++)Math.abs(f[x])>Math.abs(f[d])&&(d=x);let g=Math.sqrt(f.reduce((x,m)=>x+m*m,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:d,rms:g,at:-9.6+s*7+x0[l],before:e[d],update:f[d],after:u[d]}),e=u},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function gf(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var h2=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var u2=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),Eh=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function y0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,u,d,g,x=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:u,values:d,readout:g,layer:x,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:u,store:d}]of r.entries()){let g=-9.6+7*h,x=(y,_,...M)=>l(g+y,"Block "+(h+1)+" \xB7 "+_,...M,h),m=u.at(-1),p=o.norm,v=y=>u.map(_=>_[y]);x(0,p,"Normalization",f.map(y=>y.pre.output),Eh(p,f.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+d.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",u.map(y=>y.heads.flatMap(_=>_.value)),"Head 1 \xB7 "+u2(m.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",v("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),x(x0.self,"Residual","Residual",v("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(x(2.805,p,"Normalization",u.map(y=>y.cross.pre.output),Eh(p,m.cross.pre)),x(2.92,"Cross-attention","Cross-attention",u.map(y=>y.cross.update),"Source \xB7 "+u2(m.cross.heads[0].weights)),a.at(-1).transfer="cross",x(x0.cross,"Residual","Residual",v("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),x(3.42,p,"Normalization",u.map(y=>y.post.output),Eh(p,m.post)),x(4.88,"Feed-forward","Feed-forward",v("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),x(x0.mlp,"Residual","Residual",v("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(u=>u.token+" "+(100*u.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+Eh(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function Xv(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function d2(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=y0(n),l=i?y0(n,!0):[],c=[...l,...a];function h(g){let x=g<i,m=x?(g/i-r)/o:((g-i)/t-s)/(1-s);return{...Xv(x?l:a,m),elapsed:g,done:g>=i+t}}function f(g){return g<l.length?(r+g/l.length*o)*i:i+t*(s+(1-s)*(g-l.length)/a.length)}function u(g){return f(Math.min(c.length-1,Math.max(0,g))+.33)}function d(g){return g<=0?0:g>=c.length?t+i:g===l.length?i:f(g)}return{steps:c,trace:h,seek:u,startAt:d,prefill:i,duration:t}}var qv=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],Yv=qv.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),Kv=.5/Math.tan(21*Math.PI/180);function f2(n,t){let e=t*Kv,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,f=(45-22.71*c)*Math.PI/180,u=Math.cos(h),d=Math.sin(h),g=Math.cos(f),x=Math.sin(f),m=-1/0,p=1/0,v=-1/0,y=1/0;for(let[A,T,b]of Yv){let w=u*A-d*b,E=d*A+u*b,R=x*w+g*T,C=g*w-x*T;m=Math.max(m,E-o*C),p=Math.min(p,E+r*C),v=Math.max(v,R-a*C),y=Math.min(y,R+l*C)}let _=Math.max((m-p)/(r+o),(v-y)/(a+l)),M=.5*(p+m+(r-o)*_),S=.5*(y+v+(l-a)*_);return{target:[d*M+u*x*S,g*S,u*M-d*x*S],offset:[-u*g*_,x*_,d*g*_]}}function v0(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return f2(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(f=>s*f);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=f2(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(f,u)=>f.map((d,g)=>d+(u[g]-d)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var gi=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function p2(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var Zv=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],jv={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function Jv(n){let t=gi.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[p2(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=p2(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,u=1]=Zv[o],d=t[o]++,g=Math.ceil(e[o]/u),x=Math.floor(d/g),m=d%g,p=h<0?-1:1,v=Math.min(g,e[o]-g*x),y=Math.ceil(v/f),_=[l+7*x+p*(m%f-(f-1)/2)*.38,c+.36*(y-1-Math.floor(m/f)),h];return{id:a,stage:o,bank:x,point:_,index:d,total:e[o],banks:u,side:p,rack:{center:[l+7*x,c+.18*(y-1),h],cols:f,rows:y},raw:r,search:(gi[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var $v={attention:120,techniques:76,cache:48,architectures:12};async function Qv(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==$v[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function m2(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(jv).map(async([r,o])=>{let a=await Qv(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=Jv(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var na=n=>document.querySelector(n),Vn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),_0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),yf=n=>n.raw.slug||n.raw.id,xf=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],g2={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},Ah=["#66e6db","#9daeff","#ffbd80","#f599be"];function t8(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+Ah[i%Ah.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+Ah[i%Ah.length]+'"><span>'+Vn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function e8(n,t){return n==="composition"?t8(t):n==="formula"?'<code class="formula" role="math">'+Vn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Vn(e)+'">'+Vn(e)+"</button>").join(""):n==="claimX"?Vn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Vn(t)}function n8(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function i8(n,t){let e=n.raw,i=t.raw;return yf(n)===yf(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function vf(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function x2(n,t,{panel:e,close:i,highlight:s}){let r=gi.map((f,u)=>n.filter(d=>d.stage===u)),o=n.map(f=>{let u=f.raw,d=_0(u.name);return{entry:f,name:d,compact:d.replaceAll(" ",""),slug:_0(yf(f)),aliases:(u.aliases||[]).map(_0),terms:_0(f.search+" "+JSON.stringify(u.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let u=gi[f.stage]+(xf(f)===gi[f.stage]?"":" / "+xf(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+Vn(f.raw.name)+"<small>"+Vn(u)+" \xB7 "+Vn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,u=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+gi.map((p,v)=>'<option value="'+v+'">'+p+" \xB7 "+r[v].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let d=na("#query"),g=na("#district"),x=na("#matches");d.value=u,g.value=f;function m(){s(null);let p=_0(d.value),v=p.split(" "),y=o.filter(({entry:_})=>g.value==="-1"||_.stage===+g.value).map(_=>({e:_.entry,score:n8(_,p,v)})).filter(_=>_.score>=0).sort((_,M)=>M.score-_.score);x.innerHTML=y.map(({e:_})=>l(_)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(na("#resetFilter").onclick=()=>c()),na("#total").textContent=y.length+" of "+n.length+" entries"}d.oninput=g.onchange=m,m(),d.focus(),u&&d.select(),d.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let v=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;v?v.focus():p.key==="ArrowUp"&&d.focus()},x.onfocusin=x.onpointerover=p=>{let v=p.target.closest("a");v&&s(a.get(v.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(f){let{raw:u,stage:d,bank:g,banks:x}=f,m=r[d],p=t[d][2],v=gi[d]+(x>1?" / Block "+(g+1):""),y=b=>"#node/"+m[(f.index+b+m.length)%m.length].id,_=xf(f),M=(_===gi[d]?"":_+" \xB7 ")+u.family+" \xB7 "+u.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+m.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+gi[d]+"</button></div>",A=Object.keys(g2).filter(b=>u[b]!=null&&String(u[b])!=="").map(b=>"<dt>"+g2[b]+'</dt><dd data-field="'+b+'">'+e8(b,u[b])+"</dd>").join(""),T=n.filter(b=>b!==f).map(b=>({other:b,score:i8(f,b)})).filter(b=>b.score>0).sort((b,w)=>w.score-b.score).slice(0,3);e(v,'<article class="entry" style="--tone:'+p+'">'+S+'<div class="stamp">'+Vn(M)+"</div><h2>"+Vn(u.name)+'</h2><p class="intro">'+Vn(u.mechanism||u.tagline)+'</p><div id="nodeActions"><a class="button" href="'+vf(f)+'">Fly to '+(d?t[d][0]:"stack")+" \u2197</a></div><dl>"+A+'</dl><a class="source" target="_blank" rel="noopener" href="'+Vn(u.sourceUrl)+'">'+Vn(u.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+T.map(({other:b})=>l(b)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Vn(JSON.stringify(u))+"</pre></details></article>"),na("#nearby").onclick=()=>c(d);for(let b of document.querySelectorAll("[data-tag]"))b.onclick=()=>c(-1,b.dataset.tag)}return{open:h,search:c}}function y2(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),f=e/(2*Math.tan(21*Math.PI/180)),u=i[2]+s*.19,d=o||l-a<468||h-c<290,g=d?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=d?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=f/m,v=-.136+s*(i[0]-g[0])*.075,y=.102+(i[1]-g[1])*.06,[_,M,S,A]=[Math.sin(v),Math.cos(v),Math.sin(y),Math.cos(y)],T=(t-a-l)*.5/m,b=(c+h-e)*.5/m;return{target:[g[0]+s*(M*T-S*_*b),g[1]+A*b,u-s*(_*T+S*M*b)],offset:[s*_*A*p,S*p,s*M*A*p]}}function v2(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-Cn(n,t)}function s8(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,m)=>r/n.vocab.length+(m===t?1-r:0)),a=Kr(n.logits),l=a.map((x,m)=>x-o[m]),c=l.map(x=>s.map(m=>x*m)),h=Math.sqrt(c.reduce((x,m)=>x+Cn(m,m),0)),f=i==="Clip 1.0"&&h>1?1/h:1,u=n.unembedding.map((x,m)=>x.map((p,v)=>p-e*f*c[m][v])),d=u.map(x=>Cn(x,s)),g=Kr(d);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:u,logits:d,next:g,before:v2(n.logits,o),after:v2(d,o)}}function _2(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>Cn(l,r.final.output)),Object.assign(r,h0(r,r.cfg.temperature)),r.lesson={...s8(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function Ch(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=u=>u)=>{let u=document.createElement("select");u.setAttribute("aria-label",a),u.id=(i?"learn-":"train-")+l,c.forEach((d,g)=>u.add(new Option(f(d),g))),u.selectedIndex=h,u.onchange=()=>e({[l]:l==="target"?u.selectedIndex:c[u.selectedIndex]}),n.append(u)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function b2(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:u,magnitude:d,rate:g,weights:x}=n.lesson,m=v=>v.toFixed(5),p=v=>(100*v).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(d)+(l==="Clip 1.0"?" \xB7 clip factor "+m(u):"")+"<br>W\u2032 = W \u2212 "+g+" \xD7 "+m(u)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var Rh=n=>new js(n.map(t=>new k(...t)),!1,"catmullrom",.5),M2=Rh([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),S2=Rh([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),r8=Rh([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...M2.points.map(n=>n.toArray())]),o8=Rh([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...S2.points.map(n=>n.toArray())]),a8=n=>n*n*(3-2*n);function w2(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=a8(Math.min(1,t*6/e)),c=(i?o8:S2).getPoint(a),h=(i?r8:M2).getPoint(a);if(i){let f=30*t/i,u=_e.smoothstep(f,0,3.65)*(1-_e.smoothstep(f,22,26)),d=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),g=_e.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),m=Math.max((d+.61)/(x*r)+1.17,(d+.18)/(x*g)+.64),p=h.distanceTo(c),v=m-p,y=.5*(v+Math.hypot(v,.84));h.sub(c).setLength(p+y*u).add(c)}if(l<1){let f=new ki().setFromVector3(n.eye.clone().sub(n.center)),u=new ki().setFromVector3(h.clone().sub(c)),d=-Math.PI/4,g=2*Math.PI;f.theta+=g*Math.round((d-f.theta)/g),c.lerp(n.center,1-l),h.setFromSphericalCoords(_e.lerp(f.radius,u.radius,l),_e.lerp(f.phi,u.phi,l),_e.lerp(f.theta,u.theta,l)).add(c)}return{to:c,eye:h}}function T2(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:u}=w2(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:Ih,PI:E2,abs:c8,max:Ph,min:_f,sin:b0,cos:bf,hypot:l8}=Math,A2=({x:n,y:t,z:e})=>Ih(t,l8(n,e));function h8(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-b0(3*E2*t)/(3*E2)):1.5*t-.25;return n>.5?1-e:e}function C2(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=Ih(l.x,l.z),f=Ih(i.x,i.z)-h,u=Ih(b0(f),bf(f)),d=A2(l),g=A2(c),x=l.length(),m=c.length(),p=r.distanceTo(o),v=b0(.5*c8(u)),y=Ph(0,_f(1.34-Ph(d,g),.21,p*.007+.128*v)),_=Ph(0,_f(s-Ph(x,m),5,p*.125+_f(x,m)*.115*v)),M=new k;return(S,A,T)=>{if(S<=0){T.copy(r),A.copy(a);return}if(S>=1){T.copy(o),A.copy(o).add(c);return}let b=h8(S),w=4*b*(1-b),E=h+u*b,R=d+(g-d)*b+y*w,C=x+(m-x)*b+_*w,P=bf(R)*C;M.set(b0(E)*P,b0(R)*C,bf(E)*P),T.lerpVectors(r,o,b),A.copy(T).add(M)}}function R2(n){return new he({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function P2(n,t){n(-10.144,ir.y,0,.002,1.938,6.65,new ot(-1,0,0),t)}var u8=new ot("#76ffd8"),Mf=new ot("#ae7aff"),I2=new ot("#ffac44"),d8=new ot("#ffd171");function L2(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=lf(n);return{state:t.map((s,r)=>({d:r,y:is(r),value:s,energy:Math.abs(s)/e})),tiles:_h(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:ss(o,n.ranking,n.heightScale),port:Oi(o,n.ranking.length),top:sr+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var os=new k;function D2({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ii-(r?.148*s:0),a=0;function l(y,_,M,S,A,T,b,w,E,R,C,P,I){if(!R)return;let L=Math.sqrt(R),U=P*L*(1-.79*S)**2;i[a++]=y,i[a++]=_,i[a++]=M,i[a++]=-8,i[a++]=I*(1-.39*S)*(.57+.43*L),i[a++]=A,i[a++]=E,i[a++]=C.r*U,i[a++]=C.g*U,i[a++]=C.b*U,i[a++]=T,i[a++]=b,i[a++]=w}let{state:c,tiles:h,ports:f}=e,u=n.label==="Final norm",d=n.label==="Logits",g=d&&t<.66,x=g?t/.66:d?(t-.66)/.34:t,m=Math.max(0,Math.min(1,12*x,12*(1-x))),p=r?Qo:0,v=r?s:1;for(let y=0;y<on;y++){let _=y/(on-1),M=x-_*(g?.076:.146);if(M<0)break;if(u)for(let{d:S,y:A,value:T,energy:b}of c)l(o,p+A*v,(3.17+.282*b)*(1-2*M)*v,_,M,-1,S,4,T,b,T<0?Mf:u8,1.28*m,.589);else if(g)for(let{rank:S,d:A,y:T,z:b,fraction:w,value:E}of h){let R=r?sr:-2.47,C=.73*m*(1-.91*M*M);l(o,p+(T+(R-T)*M)*v,b*v,_,M,S,A,5,E,w,E<0?Mf:I2,C,.344)}else if(d||n.label==="Sampling")for(let S=0;S<f.length;S++){let{xz:A,port:T,top:b,logit:w,weight:E,p:R,fraction:C}=f[S];d?(r?os.set(o,p+v*(sr+(b-sr)*M),T*v):Th(A,T,M,os),l(os.x,os.y,os.z,_,M,S,-1,6,w,E,w<0?Mf:I2,1.61*m,.643)):(r?os.set(o,p-2.52*v,(T+.136*(2*M-1))*v):os.set(A.x+.375,wh+A.height*M,A.z),l(os.x,os.y,os.z,_,M,S,-1,7,R,C,d8,1.57*m,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/Rn}function k2(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function F2(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return k2(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?k2(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function U2(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var Jr=(...n)=>new k(...n);function ri(n,t,e=0,i=0){return(s,r=Jr())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var N2=n=>n/(1+Math.exp(-n));function Yn(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new ot(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function O2(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=ri(Jr(rr(t,r),3.59,3.322),Jr(rr(t,a),.984,3.322),0,.19);s.push(Yn({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:f}=r,u=(x,m=Jr())=>{let p=(f<2?x:1-x)*1.1;return m.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[d,g]=f<2?[i?.167:0,.332]:f===2?[.519,.7]:[.822,1];s.push(Yn(r,r.value,u,d,g))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>Jr(x.x,a,x.z));o.forEach((x,m)=>{let p=Jr(x.x,x.tip,x.z);s.push(Yn(x,x.value,m<2?ri(p,l[m]):ri(l[m],p),m<2?.332:m===2?.493:.786,m<2?.389:m===2?.519:.822,1))});let[c,h,f,u]=o,d=f.value*n.downWeights[u.d][f.d]*n.routing[n.expert],g="N"+(f.d+1)+" \u2192 C"+(u.d+1)+" \xB7 ";s.push(Yn(c,N2(c.value),ri(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+N2(c.value).toFixed(4))),s.push(Yn(h,h.value,ri(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(Yn(f,d,ri(l[2],l[3],r>0?.35:-.11),.57,.786,2,g+d.toFixed(4)))}return s}var Lh=Jr();function z2(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d:f,kind:u,value:d,point:g,tint:x,energy:m,active:p}of a[s.layer]){let v=(r-l)/(c-l);if(v<0||v>=1||m===0)continue;let y=u!==0||p,_=y?.196:.145;for(let M=0;M<on;M++){let S=M/(on-1),A=v-S*_;if(A<0)break;g(A,Lh);let T=Math.min(1,v*10,(1-v)*10),b=(y?1.37:.638)*m*T*(1-.81*S)**2;e[o++]=Lh.x,e[o++]=Lh.y,e[o++]=Lh.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*m),e[o++]=A,e[o++]=d,e[o++]=x.r*b,e[o++]=x.g*b,e[o++]=x.b*b,e[o++]=h,e[o++]=f,e[o++]=u}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/Rn}function V2(){return new he({vertexShader:`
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
 }`})}var B2=Array.from({length:zi},(n,t)=>{let e=(t-.5)*Math.PI*2/zi;return[Math.cos(e),Math.sin(e)]});function Dh(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:f,y:u,z:d,h:g,w:x,depth:m,side:p,strength:v,tint:y,value:_,active:M}of n){let S=new ot(y),A=[],T=i.length/3,b=u-.5*g,w=u+.5*g,E=(C,P,I,L,U,F)=>{i.push(f+x*C,u+g*I*.5,d+P*m),a.push(S.r,S.g,S.b),o.push(v,_<0?1:0,+M,F),r.push(...L),s.push(...U)},R=l.length;for(let C=0;C<=zi;C++){let[P,I]=B2[C%zi],L=new k(P/x,0,I/m).normalize().toArray();for(let F of[-1,1])E(P,I,F,L,[C,F===p?g:0],g);if(C===zi)break;let U=T+2*C;if(l.push(U,U+1,U+2,U+2,U+1,U+3),e){let F=bh[C][0]/x,z=bh[C][1]/m;A.push([F,z,hf-.063*Math.hypot(F,z)])}}for(let C of[-1,1]){let P=i.length/3;for(let[I,L]of B2)E(I,L,C,[0,C,0],[I,L],-1);for(let I=1;I<zi-1;I++)C>0?l.push(P,P+I+1,P+I):l.push(P,P+I,P+I+1)}e&&c.push({x:f,z:d,bottom:b,top:w,end:A,start:R,bounds:new Me(new k(f-x,b,d-m),new k(f+x,w,d+m))})}let h=new me;for(let[f,u,d]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(f,new ee(u,d));if(h.setIndex(l),e){let f=h.index.setUsage(ts),u=f.array;e.push((d,g)=>{let x=0;for(let{start:m,end:p,x:v,z:y,top:_,bottom:M,bounds:S}of c){if(!d.intersectsBox(S))continue;let A=m;for(let[b,w,E]of p){if((g.x-v)*b+(g.z-y)*w>=E)for(let R=0;R<6;R++)u[x++]=l[A+R];A+=6}let T=(zi-2)*3;if(g.y<M+.064)for(let b=0;b<T;b++)u[x++]=l[A+b];if(g.y>_-.064)for(let b=0;b<T;b++)u[x++]=l[A+T+b]}h.setDrawRange(0,x),x&&(f.clearUpdateRanges(),f.addUpdateRange(0,x),f.needsUpdate=!0)})}return new ge(h,t)}function H2(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:f}){for(let[u,{rows:d}]of n.layers.entries()){let g=d.length-1,x=d[g],m=Nm(x,u,g);i.push(...m);let p="#14243e",v="#2e4063";Bi.forEach(([,y,_],M)=>{let S=rr(u,M);for(let T of[-1,1])r(S,T>0?.764:-.488,0,.563,T>0?.342:.136,6.45,v),o(S,T>0?.637:-.456,0,.584,.032,6.51,_);let A=M===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,p),a(A,_,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,_),c(S,-1.26,-1.63,2.31,_),l("Feed-forward",u,S,.832,3.3,.634,.3,.16,0,g,y)});for(let y of m){let{x:_,y:M,z:S,h:A,side:T,depth:b,w,base:E,strength:R,tint:C,key:P,caption:I,active:L}=y;l("Feed-forward",u,_,M,S,2*w,A,2*b,0,g,I,-1,P,U=>ta(y,U)),(L||R>.34)&&f(_-w,E,S,-9,A*T,.29+.17*R,C)}s[u]=O2(x,u,m);for(let{kind:y,point:_,tint:M,key:S,caption:A,b:T}of s[u]){if(!y)continue;let b={section:"Feed-forward",l:u,head:0,token:g,key:S,caption:A},w=[0,1,16,18][y];if(h(_,w,[0,.032,.027,.024][y],M,null,b),y===1){let E=_(T<2?1:0);o(E.x,E.y,E.z,.145,.113,.144,M)}}x.routing.length>1&&x.routing.forEach((y,_)=>{let M=rr(u,_),S=3.39,A=_===x.expert,T=A?"#ffc15f":"#667196",b=.21+1.55*y,w=3.62+b*.5;r(M,w,S,.57,b,.47,v),o(M,w,S+.245,.43,b,.016,T),o(M,w+b*.5,S,.5,.068,.43,T),a("E"+(_+1),T,M,3.492,3.63,.51,.23),r(M,3.49,S,.57,.245,.469,p),l("Feed-forward",u,M,w,S,.587,b+.078,.49,0,g,"Expert "+(_+1)+(A?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",u,rr(u,1.5),0,0,2.672,1.1,6.51,0,g,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return Dh(i,t,e)}function G2(n,t){let e=[],i=[],s=[],r=[],o=new de,a=new k,l=new ot,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new k().fromBufferAttribute(c.normal,x));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let m=new Me;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),m.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:m,center:new k().setFromMatrixPosition(o)})}function u(x,m,p){let v=x.length/3;x.push(...e),m.push(...i);let y=new Float32Array(x.length);y.set(s,3*v);for(let _=0;_<e.length/3;_++)p.push(v+_);return{normalData:y,clip:(_,M,S,A)=>g(_,M,S,A,v)}}let d=new k;function g(x,m,p,v,y){for(let{center:_,bounds:M}of r){if(x.intersectsBox(M)){d.subVectors(m,_);for(let S=0;S<h.length;S++){if(d.dot(h[S])<f-.085)continue;let A=y+3*S;p[v++]=A,p[v++]=A+1,p[v++]=A+2}}y+=c.position.count}return v}return{append:u}}var Sf="#101d36",wf="#3a5478";function W2(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=l2(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let u=-12+24*f/168,d=a.find(g=>g.at>=u)??a.at(-1);return{...d,caption:"Skip to "+d.name+" \xB7 C"+(d.channel+1)}})};for(let h of[-1,1]){for(let[f,u]of o.entries()){i(g=>new k(...gf(g,f,h)),168,f===2?.051:.034,new ot(u).multiplyScalar(f===2?.85:.73),null,c);for(let g=0;g<6;g++){let x=(g+.05*f+.3*h)/6;for(let m=0;m<=7;m++)s(x,f,h,4,m/7,.126,u)}}for(let{l:f,token:u,kind:d,at:g,channel:x,caption:m,rms:p,color:v}of a){let _=gf((g+12)/24,1.5,h)[2],M=_+h*.2,S=n.encoder&&d!=="mlp"?.344:.448,A=h*3.32,T=d==="cross"?1:-1,b=.237+T*.554;t(g-.56,b,h*2.98,.25,.174,.865,Sf),t(g-.56,b,A,.287,.226,.217,wf),e(g-.56,b,A+h*.115,.162,.059,.024,v),i(w=>{let E=w*w*(3-2*w);return new k(g-.56*(1-E),b-T*.18*w*w*w,A+(_-A)*(2*w-w*w))},12,.064,v,null,{section:"Residual",l:f,token:u,caption:m,head:0,key:x}),s(g,h,_,-6,T,.86,v),t(g,.237,_,S,.798,.358,Sf);for(let w of[-1,1])t(g,.237+w*.351,_,S+.052,.118,.457,wf),e(g,.237+w*.351,M+h*.033,S*.81,.036,.018,v);t(g,.237,M,S-.01,.47,.052,wf),t(g,.237,M+h*.036,S-.05,.398,.035,Sf);for(let[w,E]of[[.235,.05],[.05,.264]])e(g,.237,M+h*.062,w,E,.011,v);s(g,.237,M+h*.076,-5,p,0,v),r("Residual",f,g,.237,M,S+.04,.8,.39,0,u,m,-1,x)}}}function X2(){return new he({vertexShader:`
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
 }`})}function q2(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function Y2(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,f){return!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(f?.045:.095)),i=0),o(),r):(n++,e=f&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(f?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function K2(n){let t=n.index.setUsage(ts),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new k,o=new k,a=new k,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let f=new Me;for(let g=c;g<h;g++)f.expandByPoint(a.fromBufferAttribute(s,i[g]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let u=o.clone().cross(a).normalize(),d=u.dot(r)-.16;l.push({bounds:f,center:f.getCenter(new k),normal:u,offset:d,i:c,j:h}),c=h}return(c,h)=>{let f=0;for(let u of l)if(!(u.normal.dot(h)<u.offset-87e-5*h.distanceToSquared(u.center)||!c.intersectsBox(u.bounds)))for(let d=u.i;d<u.j;d++)e[f++]=i[d];n.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}function Z2(){let n=new he({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,f,u=0,d=0,g=1){let x=new ot(f).toArray(),m=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function p(v,y){let _=2.92+v,M=3.45+v,S=.627+v*(2-Math.SQRT2);return[[_,M-S],[_-S,M],[-_+S,M],[-_,M-S],[-_,-M+S],[-_+S,-M],[_-S,-M],[_,-M+S]][y%8]}for(let v=0;v<8;v++){let[y,_]=p(0,v),[M,S]=p(0,v+1),A=Math.hypot(M-y,S-_),T=(S-_)/A,b=-(M-y)/A;for(let w=0;w<m.length;w++){let E=m[w],R=m[(w+1)%m.length],C=R[0]-E[0],P=R[1]-E[1],I=Math.hypot(C,P),L=w%2?3:w===2?1:w===6?2:0,U=t.length/3;for(let[F,[z,V]]of[[0,E],[1,E],[1,R],[0,R]]){let[q,st]=p(V,v+F);t.push(h+z*g,u+q*g,d+st*g),e.push(-P/I,T*C/I,b*C/I),i.push(...x),s.push(A*g*F,(L===0?V:z)*g,A*g,L)}r.push(U,U+1,U+2,U,U+2,U+3)}}}function l(h,f,u){let d=new k().subVectors(h[1],h[0]).cross(new k().subVectors(h[2],h[0])).normalize(),g=t.length/3;for(let x=0;x<h.length;x++){let m=h[x];t.push(m.x,m.y,m.z),e.push(d.x,d.y,d.z),i.push(u.r,u.g,u.b),s.push(...f[x]),x>=2&&r.push(g,g+x-1,g+x)}}function c(h){let f=new me;f.setIndex(r);for(let[u,d]of[["position",t],["normal",e],["paint",i],["engraving",s]])f.setAttribute(u,new ee(d,u==="engraving"?4:3));return h&&h.push(K2(f)),new ge(f,n)}return{begin:o,add:a,finish:c,facet:l}}function j2(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,u=.36*c,d=Math.sign(l),g=a-u/2,x=a+u/2,m="#102036",p="#293f61",v=new ot(r).multiplyScalar(.45);for(let _=0;_<=c;_++)t(o,g+_*.36,l,f,.032,.284,m);for(let _ of[-1,1]){let M=o+_*(f*.5+.027);t(M,a,l,.058,u+.11,.225,p),e(M,a,l-d*.123,.018,u,.025,v),e(M,a,l+d*.123,.018,u,.025,v)}if(t(o,g-.075,l,f+.16,.115,.29,p),t(o,x+.05,l,f+.12,.062,.26,m),e(o,x+.085,l,f*.67,.016,.083,v),s===4||s===7||s===2)for(let _ of[-1,1]){let M=o+_*f*.34;t(M,(g-3.1)*.5,l,.118,g+3.1,.14,m),e(M,(g-3.1)*.5,l+.079,.034,g+3.1,.018,v),t(M,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let _=s===3?2.23:-1.74;t(o,(g+_)/2,l,.21,g-_,.22,m),t(o,_,l-.234,.24,.261,.646,p)}else if(s===1)for(let _ of[-1,1])t(o+.29*_,g-.137,l,.08,.164,.09,p);else g>-2.92?(t(o,(g-3.02)/2,l,.24,g+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,x+.09,l-.28,f*.8,.18,.87,p)}}function J2(){return new he({vertexColors:!0,vertexShader:`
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
    }`})}function $2(){return new he({vertexShader:`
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
  }`})}function Q2(){return new he({transparent:!0,depthWrite:!1,blending:ei,vertexShader:`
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
  `})}function t3(n){let t=new he({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new ge(new fi(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var e3=(...n)=>new k(...n),n3=6,kh=168,i3={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function f8(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(i3[t])return i3[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function p8(n,t,e,i,s){let r=t%n3*kh,o=Math.floor(t/n3)*kh;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,kh,kh),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=f8(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,u)=>n.fillText(f,84,104+(u-(l.length-1)/2)*31,134)),n.restore()}function s3(n,t,e,i){let s,r,o,a,l,c=!1,h,f,u,d=1,g=new Map,x=new Map;for(let[b,w]of n.entries()){let E=w.stage+"/"+w.bank;g.has(E)||g.set(E,[]);let R={entry:w,index:b,slot:g.get(E).length,number:w.index+1,key:E};g.get(E).push(R),x.set(w,R)}function m(){let b=document.createElement("canvas");b.width=b.height=1024,a=b.getContext("2d"),l=new kr(b),l.anisotropy=4,l.colorSpace=Un,s=new Ks(new Mn,new Nr({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new he({uniforms:{map:{value:l},tone:{value:new ot},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:b,rows:w,cols:E}},R){let C=.38*E,P=.36*w;s.count=0;function I(z,V,q,st,G,tt,it){let W=s.count++;s.setMatrixAt(W,new de().makeScale(st,G,tt).setPosition(b[0]+z*d,b[1]+V,b[2]+q*d)),s.setColorAt(W,new ot(it))}let L="#253853",U="#0c1a2e",F="#546d87";I(0,0,.07,C+.086,P+.086,.21,U);for(let z of[-1,1]){I(.5*z*(C+.052),0,.09,.047,P+.091,.19,L),I(.5*z*(C+.066),0,.191,.011,P+.009,.009,R),I(0,.5*z*(P+.056),.07,C+.045,.038,.22,L);for(let V of[-1,1])I(V*(.5*C-.061),z*(.5*P+.027),.11,.146,.063,.162,F),I(V*(.5*C-.061),z*(.5*P+.027),.198,.09,.021,.01,U),I(V*(.5*C-.061),z*(.5*P+.027),.206,.044,.01,.01,R);for(let V=0;V<w;V++){let q=(V-(w-1)*.5)*.36;I(z*(C*.5+.045),q,.16,.062,.224,.098,L);for(let st=-2;st<=2;st++)I(z*(C*.5+.046),q+st*.038,.21,.049,.017,.006,U)}for(let V=0;V<E;V++)I(.38*(V-(E-1)*.5),z*(P*.5+.031),.19,.088,.012,.014,V%2===0?R:F)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let v=null,y=0;function _(b){r||m(),h=b;let w=g.get(x.get(b).key);if(w!==u){u=w,r&&(e.remove(r),r.geometry.dispose());let E=t[b.stage][2];o.uniforms.tone.value.set(E),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),d=b.point[2]<0?-1:1,p(b,E);let R=[],C=[],P=[],I=[];for(let U of u){let{entry:F,slot:z,number:V}=U;p8(a,z,F,E,V);let[q,st,G]=F.point;for(let[tt,it]of[[0,0],[1,0],[1,1],[0,1]])R.push(q+d*(tt-.5)*.366,st+(it-.5)*.348,G+d*.19),C.push(z),P.push(tt,it);for(let tt of[0,1,2,0,2,3])I.push(z*4+tt)}let L=new me;L.setAttribute("position",new ee(R,3)),L.setAttribute("uv",new ee(P,2)),L.setAttribute("slot",new ee(C,1)),L.setIndex(I),l.needsUpdate=!0,r=new ge(L,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(b).slot,M(f),i.refresh()}function M(b){if(f=b,!u)return;let w=x.get(b),E=w&&u[w.slot]===w?w.slot:-1;o.uniforms.hover.value!==E&&(o.uniforms.hover.value=E,i.refresh())}function S(b,w=!1){let E=w||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!b&&y===0&&!v)return;let R=b&&u===g.get(x.get(b).key);if(b&&(E||R||!c)){if(_(b),v=null,E||R&&y===1){y=1;return}v={from:0,to:1,start:performance.now()}}else r&&(v={from:y,to:0,start:performance.now(),next:b,duration:E?1:230})}function A(b,w){if(!r)return;if(v){let P=_e.smoothstep(w-v.start,0,v.duration||310);if(y=_e.lerp(v.from,v.to,P),P>=1){let I=v.next;v=null,I&&(_(I),v={from:0,to:1,start:w})}i.refresh()}let E=b.position.distanceTo(e3(...h.point))/Math.max(1,innerHeight/1480),R=(b.position.z-h.point[2])*d,C=y*(1-_e.smoothstep(E,8.5,11.6))*_e.smoothstep(R,.18,1);return o.uniforms.weight.value=C,c=C>.2,r.visible=s.visible=C>.001,s.material.opacity=C,i.reading(h.point[2],C),c&&f&&x.get(f).key===x.get(h).key}function T(b){if(!c||Math.abs(b.direction.z)<1e-5)return;let w=(h.point[2]+.19*d-b.origin.z)/b.direction.z;if(w<0)return;let E=b.at(w,e3());for(let R of u){let[C,P]=R.entry.point;if(Math.abs(E.x-C)<.191&&Math.abs(E.y-P)<.181)return{entry:R.index}}}return{pick:T,tick:A,show:S,mark:M,delay(b){v&&(v.start+=b)}}}var $r="#ffd890",M0="#ff668e",S0="#101d36",Gi="#324964",Fh="#96accc",Uh="#060f20",m8=["#4df0db","#74caff","#c797ff","#ff82bc"],Qr=(n,t)=>new ot(n).multiplyScalar(t),r3=n=>(100*n).toFixed(n>.99999?0:2)+"%";function o3(n,t,e,i,s){let r=Math.floor((s.x-1)/4)===t?(s.x-1)%4:0,o=um(n,t,r,s.y,s.z),{blades:a,selected:l,row:c,step:h}=o,f=a[l],u=m8[r],{dial:d,ring:g,box:x,beam:m}=e,p=(b,w,E,R,C,P,I=!0)=>{P-C>1e-9&&g(0,0,E,b,w,R,I,C,P)},v=(b,w,E,R)=>d(0,0,w,b,E,R);v(3.57,-.27,.39,Gi),v(3.585,-.048,.117,S0),v(3.542,.07,.108,Gi),v(3.49,.147,.102,Uh);for(let[b,w,E,R]of[[3.548,-.465,.022,u],[3.56,.017,.012,$r],[3.495,.134,.028,u],[3.453,.203,.029,Gi],[2.976,.21,.021,Fh],[2.417,.215,.018,Gi],[1.834,.222,.012,u]])g(0,0,w,b,E,R,!0);let y=96;for(let b=0;b<y;b++){let w=b*nr/y,E=mi(3.575,w,-.142);x(E.x,E.y,E.z,.125,.115,.46,b%8?Gi:Fh,!1,w);let R=mi(3.593,w,.101);x(R.x,R.y,R.z,.071,.056,.026,b%8?Qr(u,.26):u,!0,w)}v(1.812,.236,.203,S0),v(1.758,.374,.127,Gi),v(1.301,.447,.232,Uh),v(1.192,.581,.084,S0),g(0,0,.567,1.258,.031,u,!0),g(0,0,.63,1.143,.016,Gi,!0);for(let b=0;b<100;b++){let w=nr*b/100,E=mi(1.781,w,.436);x(E.x,E.y,E.z,b%5===0?.081:.036,.013,.016,b%5===0?Fh:Gi,!0,w)}let _=Math.min(h*.945,1.23);for(let b of a){let w=l===b.k,E=b.mask?M0:w?$r:u,R=b.u,C=R-_*.5,P=R+_*.5;p(3.418,1.516,.219,w?Gi:S0,C,P,!1),p(3.379,.044,.249,Qr(E,w?1:.38),C,P),p(3.028,.024,.249,Qr(E,w?.9:.26),C,P);for(let z of[C,P])m(mi(1.906,z,.232),mi(3.42,z,.232),.024,w?$r:Gi,w);let I=mi(3.205,R,.271);i("K"+(b.k+1),w?$r:b.mask?M0:"#eefbff",I.x,I.y,I.z,.742,.288);let L=Math.min(_*.91,.815),U=R-L*.5;if(p(2.272,.222,.257,Uh,U,U+L),p(2.246,.163,.269,Qr(E,.14),U,U+L),p(2.246,.163,.276,E,U,U+L*b.exp),b.mask){let z=mi(2.17,R,.289);for(let V of[-.76,.76])x(z.x,z.y,z.z,.37,.052,.048,M0,!0,R+V)}for(let z of b.products){let V=mi(2.682,z.a,.258),q=z.v<0?M0:"#72fadb";x(V.x,V.y,.257,.437,.179,.058,Gi,!1,z.a),x(V.x,V.y,.286+z.depth*.5,.364,.164,z.depth,S0,!1,z.a),x(V.x,V.y,.291+z.depth,.315,.148,.015,Qr(q,.21+z.depth*2.4),!0,z.a);let st=mi(2.831,z.a);x(st.x,st.y,.287+.5*z.depth,.021,.134,z.depth,Qr(q,.55),!0,z.a)}let F=Qr(w?$r:u,b.k%2?.44:.94);p(1.727,.373,o0,w?$r:F,b.stop,b.start),b.weight>.007&&m(mi(1.353,b.start,o0+.009),mi(1.73,b.start,o0+.009),.021,Uh)}let M="H"+(r+1)+"  \xB7  Q"+(c.q+1);i(M,u,0,.702,.638,1.31,.219),i("K"+(l+1),$r,0,.367,.639,.782,.275),i(f.mask?"MASK":r3(f.weight),f.mask?M0:"#f4ffff",0,-.026,.639,1.811,.315),i("\u03A3 EXP",Fh,0,-.421,.639,1.03,.197),i(c.sum.toFixed(4),u,0,-.728,.639,1.27,.23);let S=new k,A=new Nn(new k(0,0,1),-hm),T=new Nn(new k(0,0,1),-o0);e.zones.push({resolve(b){if(!b.intersectPlane(T,S)||Math.hypot(S.x,S.y)>1.765&&!b.intersectPlane(A,S))return;let w=dm(o,S);if(w<0)return;let E=a[w];return{section:"Attention",l:t,token:c.q,key:w,head:r,caption:"Q"+(c.q+1)+" \u2192 K"+(w+1)+" \xB7 "+(E.mask?E.mask+" \xB7 \u2212\u221E":r3(E.weight)+" \xB7 exp "+E.exp.toFixed(5))}}})}var Tf=n=>4.79-n*.218,Ef=(n,t)=>.08+(n?.36*t:0),Af=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,Nh=.862,to=new k,g8=new ot("#ffda8d"),a3=new ot("#77cdf8"),c3=new ot("#ff699a"),l3=({d:n})=>n<8?-1:1;function h3(n,t,e,i=new k){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+l3(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(Ni-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(Ni-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(Ni-.012+2.752*(e-.52)/.48,o,a)}function x8(n,t,e,i=new k){h3(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+l3(t)*.047-i.z)*e,i}function Cf({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),f=o[a.t]?a.t:c-1,u=Math.max(0,a.d),d=0;function g(m,p,v,y,_,M,S,A,T,b){i[d++]=to.x,i[d++]=to.y,i[d++]=to.z,i[d++]=-8,i[d++]=b*(.62+.38*A)*(1-.39*S),i[d++]=M,i[d++]=y;let w=T*A*(1-.83*S)**2;i[d++]=w*_.r,i[d++]=w*_.g,i[d++]=w*_.b,i[d++]=m,i[d++]=p,i[d++]=v}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(f<n.skip)return 0;let m=[o[f].cells[u].value,l[f][u],n.values[f][u]];for(let p=0;p<3;p++){let v=m[p],y=v<0?c3:p===0?o[f].cells[u].paint:p===1?a3:g8,_=p===2?(t-.5)*2:t*2;if(!(_<0||_>=1||v===0))for(let M=0;M<on;M++){let S=M/(on-1),A=_-S*.38;if(A<0)break;to.set(-13-1.812*s,Nh+.219*s,((p-1)*2.064+v*.288*A)*s),g(f,u,10+p,v,y,A,S,Math.sqrt(Math.tanh(Math.abs(v))),Math.min(1,_*10,(1-_)*10)*1.37,.58)}}}else for(let m=n.skip;m<c;m++){let p=o[m];for(let v of p.cells){let y=n.values[m][v.d];if(!y)continue;let _=Math.sqrt(Math.tanh(Math.abs(y))),M=r?v.paint:y<0?c3:a3,S=v.d%8*.011,A=1.077*t-S;if(A<0||A>=1)continue;let T=s&&f===m&&u===v.d,b=Math.min(x,A*17,(1-A)*17)*(T?2.18:s?.8:r?.636:.443);for(let w=0;w<on;w++){let E=w/(on-1),R=A-.094*E;if(R<0)break;if(s){let C=Ef(m===f,h)+.029+Af(y,h)+.038,P=y<0?-1:1;to.set(-13-s*C,Nh+Tf(v.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*R*P))}else r?h3(p,v,R,to):x8(p,v,R,to);g(m,v.d,r?8:9,y,M,R,E,_,b,T?.571:.388)}}}if(d>i.length)throw new Error("Embedding pulse capacity exceeded");return d/Rn}var w0=(...n)=>new k(...n),xi="#233853",eo="#112138",Rf="#6283a7",T0="#ffcb76",no="#5debe3",y8="#ff84a9",Oh=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Pf=(n,t)=>new ot(n).multiplyScalar(t),u3=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,zh=n=>(100*n).toFixed(1)+"%";function d3(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:u,strand:d}=e,g=Hi(n,a,t,s,r,o),{h:x,q:m,k:p,queries:v,keys:y,weights:_}=g,M=y.length,S=Oh[x],T=innerWidth/innerHeight<.76?2.78:0,b=F=>3.94+T-(1.13+T/3)*F,w=(F,z,V)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:z,key:{query:m,key:F},caption:V}),E=-3,R=3.05,C=Math.min(1.12+T/5,(4.55+T)/M),P=F=>2.245+T*.5+C*((M-1)/2-F);for(let F of[-1,1]){let z=F*3.03;c(z,-.26,0,2.39,.42,1.63,xi),c(z,-.48,0,2.06,.12,1.44,eo);for(let V of[-.83,.83])c(z+V,-2.92,.05,.26,4.92+T,.54,eo),c(z+V,-2.92,.33,.083,4.8,.036,F<0?no:S,!0);c(z,2.36+T*.5,-.726,1.98,4.75+T,.167,eo);for(let V=0;V<7;V++){let q=(V-3)*.222;c(z+q,2.36+T*.5,-.627,.051,4.72+T,.034,xi),V%2===0&&c(z+q,2.36+T*.5,-.603,.018,4.71+T,.021,Pf(F<0?no:S,.136),!0)}for(let V of[-1,1]){c(z+V,2.38+T*.5,-.4,.16,5.07+T,.52,Rf),c(z+V,2.36+T*.5,-.13,.035,5.05+T,.018,F<0?no:S,!0);for(let q=0;q<9;q++)c(z+V,.03+q*(.597+T/8),-.099,.185,.061,.121,xi)}c(z,4.92+T,-.12,2.2,.44,.98,eo),c(z,5.16+T,-.12,2.26,.038,1.02,F<0?no:S,!0)}i(a?"MEMORY":"SOURCE",no,E,4.92+T,.39,1.97,.38),i("Q"+(m+1)+" "+u3(v[m]),S,R,4.92+T,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,xi);for(let F of[-1,1])u(w0(0,-.27,-.39),w0(1.91*F,.42,-.39),.12,Rf,!1);c(0,-.21,.258,3.63,.555,.413,eo),i("Q"+(m+1)+" \xB7 K"+(p+1)+"    "+zh(_[p]),T0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,xi),c(-1.72*(1-_[p]),.119,.291,3.44*_[p],.061,.17,T0,!0);let I=(F,z=x)=>w(F,z,"H"+(z+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(F+1)+" \xB7 "+y[F]+" \xB7 "+zh(_[F])),L=F=>w0(-1.86,P(F),.41),U=F=>w0(1.913,b(F),.34);for(let F=0;F<M;F++){let z=P(F),V=p===F,q=V?T0:no,st=_[F],G=V?.44:.307;c(E,z,-.035,2.053,C*.882,.63,xi),c(E,z,G-.11,2,C*.82,.225,eo);let tt=M>9?"K"+(F+1)+" "+zh(st):u3(y[F],12);i(tt,V?T0:"#dcefff",E,M>9?z:z+C*.14,G+.018,1.908,Math.min(M>9?.353:.389,C*(M>9?.78:.418))),M<=9&&(i(zh(st),q,E-.5,z-C*.206,G+.018,.86,Math.min(.253,C*.258)),c(E+.445,z-C*.21,G,.868,.054,.034,xi),c(E+.011+st*.434,z-C*.21,G+.027,Math.max(.012,st*.868),.059,.037,q,!0)),c(-1.899,z,.26,.29,Math.min(.32,C*.48),.31,xi),c(-1.855,z,.425,.18,Math.min(.16,C*.305),.04,q,!0),l(-3.01,z,2.34,C*.94,I(F),G,.54)}for(let F=0;F<4;F++){let z=Hi(n,a,t,m,F),V=F===x,q=b(F),st=Oh[F],G=V?.586:.362;c(R,q,-.06,2.06,1.042,.703,xi),c(R,q,G-.117,2.048,.973,.25,eo),c(4.039,q,G,.039,.958,.045,st,!0),f(2.475,q,G,.371,.093,xi),h(2.475,q,G+.056,.338,V?.068:.032,st,!0),h(2.475,q,G+.057,.404,.014,Rf,!0),i("H"+(F+1),st,2.475,q,G+.063,.448,.263),c(1.933,q,.222,.329,.382,.335,xi),c(1.893,q,.402,.19,.237,.09,st,!0);for(let[tt,it]of z.value.entries()){let W=3.039+tt*.234,$=.393*Math.tanh(it);c(W,q,G+.02,.183,.848,.051,xi),c(W,q+$/2,G+.051,.149,Math.max(.02,Math.abs($)),.039,it<0?y8:no,!0),c(W,q,G+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,q,2.25,1.083,w(F===x?p:z.best,F,"Head "+(F+1)+" \xB7 "+v[m]),G,.59)}for(let F of[0,1,2,3]){let{weights:z,best:V}=Hi(n,a,t,m,F),q=F===x;for(let[st,G]of z.entries()){if(!q&&st!==V)continue;let tt=q&&st===p,it=L(st),W=U(F),$=[],ft=q?tt?T0:Pf(Oh[F],.38+.62*Math.sqrt(G)):Pf(Oh[F],.157),mt=q?.023+.115*Math.sqrt(G):.026;for(let Tt=0;Tt<=26;Tt++){let yt=Tt/26,$t=yt*yt*(3-2*yt),B=Math.sin(Math.PI*yt),Zt=w0(it.x+(W.x-it.x)*yt,(1-$t)*it.y+$t*W.y+B*(.68+.46*G),(1-yt)*it.z+yt*W.z+B*(q?.59+.96*G:-1.51));if(q&&Tt&&Tt<26){let At=Math.max(.082,mt*1.07);l(Zt.x,Zt.y,At+.16,At+.2,I(st),Zt.z,At+.145)}$.push(Zt)}if(d($,mt,ft,q?.37+.34*G:.27,st*.641+F*.273),tt)for(let Tt of[6,12,18]){let yt=$[Tt];c(yt.x,yt.y,yt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var io=(...n)=>new k(...n),If="#71beff",Bh="#56f5d6",f3="#ff87b2",Vh="#ffd591",E0="#0a1931",so="#263d5a",Hh="#577399",ro="#ecffff",Gh=(n,t)=>new ot(n).multiplyScalar(t);function p3(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:u}=n,d=c.length,g=Math.min(.94,6/d),x=g*.89,m=Math.min(1,g/.9),p=d*g,v=E=>(E-(d-1)/2)*g,y=Tf,_=l>=0?l:0,M=h[a][_],S=f[a][_],A=u[a][_],T=E=>Array.from(c[E]).slice(0,13).join(""),b=(E,R)=>({l:0,head:0,section:"Input",token:E,key:R,caption:"E"+(E+1)+" \xB7 C"+(R+1)+" \xB7 "+c[E]+" \xB7 "+h[E][R].toFixed(5)}),w=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,E0);for(let E=0;E<d;E++){let R=v(E),C=a===E,P=C?Bh:If,I=Ef(C,m),L=C?1:.59;e(R,2.61,I-.24,x,5.07,.41,so),e(R,3.1,I-.012,x*.94,3.71,.083,E0),e(R,1.05,I-.125,x+.02,.325,.66,so),e(R,.35,I-.19,x+.02,.33,.51,so),e(R,1.04,I+.212,x*.77,.047,.043,P,!0),s(io(R,.05,I+.098),io(R,1.04,I+.098),P,.58,.22*E,.51);for(let F of[-1,1])e(R+F*x*.464,3.08,I+.024,.026,3.76,.092,Hh),e(R+F*x*.464,3.08,I+.084,.015,3.72,.028,Gh(P,L*.37),!0);e(R,5.183,I-.02,x+.043,.404,.68,C?Hh:so),e(R,5.395,I-.018,x*.87,.02,.55,Gh(P,L),!0);let U=g<.61?String(E+1).padStart(2,"0"):T(E);o(U,C?Bh:ro,R,5.181,I+.327,x*.99,.267),i(R,5.182,x,.42,b(E,_),I,.674);for(let F=0;F<16;F++){let z=h[E][F],V=Math.abs(z)/Math.sqrt(3),q=_===F&&C,st=z<0?f3:Bh,G=Af(z,m),tt=q?.168:.133,it=I+.029+G,W=y(F);if(e(R,W,I+.029+G*.5,x*.786,tt,G,q?Hh:so),e(R,W,it+.007,x*.783,tt*.85,.028,Gh(st,L*(.058+.42*V)),!0),e(R+x*.185*Math.sign(z),W,it+.023,x*.312,tt*.4,.012,q?ro:Gh(st,L*(.38+.58*V)),!0),i(R,W,x*.96,.218,b(E,F),I+.029+G*.5,G+.03),q){for(let mt of[-1,1])e(R,W+mt*.098,it,x*.89,.021,.054,Vh,!0);let $=io(R,W,it+.03),ft=io(R+x*.483,W,1.37);r([$,ft,io(R+x*.483,1.061,1.37),io(-2.04,.91,1.37),io(-2.04,.66,1.39)],.02,Vh,.68)}}}for(let E=0;E<16;E++){let R=w-.201;e(R,y(E),.134,.333,.196,.447,E0),o(String(E+1).padStart(2,"0"),E===_?Vh:If,R,y(E),.362,.286,.183),i(R,y(E),.324,.216,b(a,E),.134,.448)}e(0,.416,1.41,6.31,.66,.473,E0),e(0,.07,1.45,6.35,.039,.416,Hh);for(let[E,[R,C,P]]of[["E",M,Bh],["P",S,If],["IN",A,Vh]].entries()){let I=(E-1)*2.064;e(I,.434,1.65,1.82,.56,.18,so),o(R+" "+C.toFixed(4),P,I,.458,1.746,1.71,.339),e(I,.219,1.75,1.76,.048,.03,E0);let L=C*.288;Math.abs(L)>1e-5&&e(I+L*.5,.219,1.782,Math.abs(L),.037,.021,C<0?f3:P,!0),e(I,.219,1.798,.018,.081,.016,ro,!0),i(I,.43,1.85,.53,b(a,_),1.662,.237)}for(let E of[-1,1]){let R=E*1.036;e(R,.435,1.716,.151,.031,.031,ro,!0),E===-1?e(R,.435,1.716,.029,.146,.031,ro,!0):e(R,.357,1.716,.151,.031,.031,ro,!0)}e(0,.91,1.57,2,.26,.169,so),o("C"+(_+1)+" / "+T(a),ro,0,.909,1.667,1.92,.217)}var Wh=(...n)=>new k(...n),Lf="#233b61",m3="#0a162c",v8="#69b7ff",_8="#bf90ff",g3="#ffbb61";function x3(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:u}=n.layers[t],d=f[i],g=!!d.latent,x=g?1:n.groups,m=M=>g?0:u[i].heads[M].group,p=M=>h*((M+.5)/4-.5),v=M=>h*((M+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,m3);for(let M of[-1,1])r(y+.08,-1.536,M*(h/2+.021),.146,1.51,.052,Lf),r(y,-1.54,M*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let M=0;M<4;M++){let S=p(M),A=m(M),T=!s||M===e,b=T?c[M]:"#435472",w=v(A);r(y,-1.035,S,.15,.286,.64,Lf),l("H"+(M+1),b,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:M,caption:"H"+(M+1)+" \xB7 "+(g?"Latent KV":"KV "+(A+1))},S,.68);let E=w+(S-w)*.225;a([Wh(y-.044,-1.739,E),Wh(y-.044,-1.606,E),Wh(y-.044,-1.321,S),Wh(y-.044,-1.156,S)],.02,b,T?.71:0,M*.14),r(y-.045,-1.184,S,.04,.064,.145,b,!0)}let _=h/x;for(let M=0;M<x;M++){let S=v(M),A=_-.083,T=!s||m(e)===M,b=m(e)===M?e:u[i].heads.findIndex(P=>P.group===M),w=g?"LATENT":x===1?"SHARED KV":"KV "+(M+1),E=g?"Latent KV":w;r(y,-1.997,S,.174,.618,A,Lf),r(y-.088,-2.084,S,.016,.336,A-.061,m3),l(w,T?g?g3:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(A-.038,2.48),.228,"left"),(g?[d.latent]:[d.K[M],d.V[M]]).forEach((P,I)=>P.forEach((L,U)=>{let F=g?g3:I===0?v8:_8,z=new ot(F).multiplyScalar((T?1:.26)*(.102+.84*Math.abs(Math.tanh(L)))),V=S+(U-1.5)*.218*A,q=g?-2.102:-2.018-.133*I;r(y-.101,q,V,.024,g?.21:.094,.187*A,z,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:b,token:i,caption:E+" \xB7 "+n.tokens[i]+" \xB7 "+(g?4:8)+" channels"},S,A)}}var ar=(...n)=>new k(...n),Xh="#0c1932",ia="#233b61",b8="#4d628b",A0="#ffd18b",C0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],y3=n=>-1.08+.72*n;function v3(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],f=c.length,u=innerWidth/innerHeight<.76,{pitch:d,len:g,span:x,size:m,center:p,panelX:v,mid:y}=sh(f,u),_=Math.floor((s.x-1)/4)===t,M=_?(s.x-1)%4:0,S=_&&s.y>=0&&s.y<f?s.y:f-1,A=_&&s.z>=0?s.z:-1,T=C0[M],b=c[S].heads[M].group;for(let C=0;C<4;C++){let P=y3(C),I=!_||C===M,L=I?C0[C]:b8;r(P,-.29,0,.645,.31,g,ia),r(P,-.135,0,.612,.063,g,Xh),r(P-.302,-.118,0,.024,.019,g,L,!0),I&&l(ar(P-.302,-.089,-g/2),ar(P-.302,-.089,g/2),L,.43,.21*C,.42),r(P,-.309,g*.5+.017,.691,.44,.115,Xh),r(P,-.31,g*.5+.08,.432,.092,.027,L,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:S,head:C,caption:"Inspect H"+(C+1)},g*.5,.28);for(let U=0;U<f;U++){let F=(U-(f-1)/2)*d,z=C===M&&(S===U||A===U),V=Math.min(.355,d*.779);r(P,-.079,F,.426,.079,V,ia),r(P,-.027,F,.312,.036,.67*V,z?A0:L,!0),r(P,0,F,.193,.093,.19,z?"#e4ffff":L,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:U,head:C,caption:"H"+(C+1)+" \xB7 "+n.tokens[U]},F,V)}}let w=-1.536;r(w+.049,-.432,0,.168,.862,g+.12,Xh);for(let C=0;C<f;C++){let P=(C-(f-1)/2)*d,I=f===1?1.76:d*.969,L=S===C||A===C,U=Array.from(n.tokens[C]),F=f>10?String(C+1):U.length>12?U.slice(0,11).join("")+"\u2026":n.tokens[C];i(F,L?A0:"#d9eaff",w-.044,-.116,P,I,Math.min(.245,I*.55),"left"),[h[C].Q[M],h[C].K[b],h[C].V[b]].forEach((V,q)=>{V.forEach((st,G)=>{let tt=-.327-q*.193,it=P+I*(G-1.5)*.213,W=.24+.74*Math.abs(Math.tanh(st)),$=new ot(C0[q]).multiplyScalar(W);r(w-.052,tt,it,.043,.117,.164*I,$,!0)})}),o(w,-.412,.176,.886,{section:"Attention",l:t,token:C,head:M,caption:"Q"+(C+1)+" \xB7 "+n.tokens[C]+(h[C].latent?" \xB7 Latent \u2192 H"+(M+1):" \xB7 KV "+(b+1))},P,I)}for(let C=0;C<3;C++)i(["Q","K","V"][C],C0[C],w-.066,-.327-C*.193,-g*.5-.188,.261,.191,"left");x3(n,t,M,A>=0?A:S,_,e,i,C0,x);let E=m/f;for(let C of[-1,1]){let P=p+C*(m*.5+.046);r(v+.09,y,P,.316,m+.176,.075,ia),r(v-.071,y,P,.022,m+.112,.019,T,!0)}r(v+.161,y,p,.214,m+.105,m+.095,Xh),r(v,y+m*.5+.214,p,.201,.421,m+.246,ia),o(v,y+m*.5+.214,.21,.45,{section:"Attention",l:t,token:S,head:M,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,m+.246);let R="H"+(M+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(R,T,v-.111,y+m*.5+.208,p,m+.112,.283,"left"),i(f<=5?"SOFTMAX  %":"P = SOFTMAX",A0,v-.085,y-m*.5-.193,p,m,.25,"left"),u)for(let C of[-1,1]){let P=p+C*m*.395;a(ar(v+.018,y+m*.5,P),ar(-1.4,-2.26,P),.091,ia,!1)}else a(ar(v,y-.77,p-m*.5),ar(y3(1),-.296,g*.5),.047,ia,!1);c.forEach(({heads:C},P)=>C[M].weights.forEach((I,L)=>{let U=y+((f-1)*.5-P)*E,F=p+(L-(f-1)*.5)*E,z=P===S&&L===A,V=.078+.81*I,q=z?A0:I?new ot(T).multiplyScalar(V):"#71304e",st=.04+Math.min(.234,E)*I;if(r(v-st*.5,U,F,st,.84*E,.84*E,q,!0),I&&f<=5){let tt=I<5e-4?"<.1":(100*I).toFixed(I>.9995?0:1);i(tt,z?A0:"#ebffff",v-st-.006,U,F,Math.min(1.56,E*.755),Math.min(.64,E*.367),"left")}if(!I&&f<=9){let tt=E*.21;a(ar(v-st-.009,U-tt,F-tt),ar(v-st-.009,U+tt,F+tt),E*.049,"#d57c99")}let G="Q"+(P+1)+" \u2192 K"+(L+1)+" \xB7 "+(I?(I*100).toFixed(2)+"%":"Masked");o(v-st/2,U,st+.058,E,{section:"Attention",l:t,token:P,key:L,head:M,caption:G},F,E)}))}var oi=(...n)=>new k(...n),R0="#5cf5ce",qh="#6bd8ff",M8="#ffbb67",S8="#ff7eaf",w8="#bc8aff",P0="#0f213c",oo="#344c70";function _3(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],u=Math.max(0,c),d=[[-3.95,"INPUT",f,qh],[h.cross?-1.73:-.93,"SELF",h.selfResidual,M8,h.attention],...h.cross?[[.69,"CROSS",h.residual,S8,h.cross.update]]:[],[3.21,"MLP",h.output,w8,h.down]],g=1.33/Math.max(...d.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,m=p=>x+g*p;e(0,.25,0,9.09,.39,4.51,P0),e(0,.457,-.032,9.01,.036,4.36,oo);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,P0),e(0,.632,p*2.163,9.12,.019,.044,qh,!0),i(oi(p*4,.23,-1.9),oi(p*2,1.15,-2.97),.157,oo,!1);for(let p=0;p<16;p++){let v=p===u,y=(p-7.5)*.546,_=1.97-p*.262,M=v?R0:qh,S="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),A={l:t,token:l,head:0,section:"Residual",key:p,caption:S};e(y,.421,2.394,.504,.562,.42,v?R0:oo,v),a(String(p+1).padStart(2,"0"),M,y,.42,2.612,.475,.32),o(y,.421,.537,.69,A,2.39,.54),e(0,.487,_,8.77,.021,.024,P0);for(let w of[-1,1]){let E=w===1?h.output[p]:f[p],R=w*4.48,C=m(E);e(R,(C+.49)/2,_,.134,C-.45,.219,P0),e(R,C,_,.196,.099,.211,M,!0),e(R-.08,(C+.58)/2,_,.022,C-.58,.035,v?R0:oo,!0),o(R,C-.062,.239,.351,A,_,.237)}for(let w of[-1,1]){let E=w*4.472;e(E,x,_,.138,.022,.19,oo,!0)}let T=[oi(-4.47,m(f[p]),_)];d.forEach(([w,E,R,C,P],I)=>{let L=m(R[p]),U=oi(w,L,_),F=T.at(-1),z=w-F.x,V=new ws(F,F.clone().add(oi(z*.43,0,0)),U.clone().sub(oi(z*.43,0,0)),U);if(T.push(...V.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(w,L,_,v?.159:.094,v?.159:.094,v?.166:.101,v?"#ffffff":new ot(C).multiplyScalar(.44),!0),o(w,L,.216,.205,A,_,.19),v&&P){let q=oi(w-1.47,m(d[I-1][2][p]),_-.84);i(q,oi(q.x,.54,q.z),.057,oo,!1),e(q.x,.62,q.z,.18,.083,.19,C,!0);let st=new ws(q,q.clone().add(oi(.55,0,.11)),U.clone().sub(oi(.45,0,.14)),U);r(st.getPoints(15),.062,C,.81,p*.371),e(q.x,q.y,q.z,.167,.219,.148,C,!0)}});for(let w=1;w<=4;w++)T.push(oi(3.21+w*1.25/4,m(h.output[p]),_));let b=new ot(R0).lerp(new ot(qh),p/15);r(T,v?.072:.029,v?R0:b.multiplyScalar(.39),.19+p%4*.017,p*.439),v&&T.forEach((w,E)=>{E%2===0&&o(w.x,w.y,.24,.188,A,w.z,.19)})}d.forEach(([p,v,y,_,M],S)=>{let A=d.length===4?(S-1.5)*2.24:(S-1)*2.94,T=m(y[u]),b=1.97-u*.262,w=oi(A,4.12,-1.98);e(A,4.461,-2.034,2.149,1.044,.203,P0),e(A,4.968,-1.911,2.1,.035,.088,_,!0),e(A,2.22,-2.227,.091,3.99,.125,oo);let E=M?(M[u]>=0?"+":"")+M[u].toFixed(4):"CH "+(u+1);a(v+" "+E,_,A,4.672,-1.922,2.014,.272),a(y[u].toFixed(4),"#effdff",A,4.262,-1.922,1.86,.382);let R=oi(p,T,b);i(w,R,.013,_),s(w,R,_,.42,S*.21,.387)})}var cr=(...n)=>new k(...n),Yh="#6ec7ff",Kh="#ff86ae",sa="#ffbb6a",Zh="#49ffd0",jh="#152343",ao="#283a5f";function b3(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,u=Math.max(...l,...c),d=4.31,g={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,jh);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Kh,!0),e(p*d,.18,-.12,.37,.28,4.29,ao),e(p*d,2.31,-1.908,.224,4.47,.41,jh),e(p*d,2.31,-1.678,.062,4.38,.037,Kh,!0),s(cr(p*d,4.53,-1.89),cr(p*d,.29,1.71),.106,ao,!1),s(cr(p*d,4.58,-1.795),cr(p*d,.28,1.81),.03,Yh);e(0,4.56,-1.89,8.94,1.1,.43,jh),e(0,4.09,-1.642,8.86,.03,.021,ao),e(0,4.97,-1.648,8.86,.024,.028,Kh,!0),o("STEP "+f+" / "+a.method,Kh,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",sa,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+x(l[h])+" \u2192 "+x(c[h]),Zh,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let v=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,v?"#364973":ao),e(y,.379,1.66,.398,.092,1.78,v?sa:ao,v,new En().setFromAxisAngle(cr(1,0,0),Math.PI/6)),o(n.vocab[p],v?sa:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let _=[];for(let[b,w]of[l[p],c[p]].entries()){let E=b?-1.24:.628,R=2.788*w/u,C=new ot(b?Zh:Yh).multiplyScalar(v?1.2:.615),P=v?.361:.311;e(y,.904+R/2,E,P,.105+R,.41,jh),e(y,.904+R/2,E+.215,P*.48,R+.021,.018,C,!0),e(y-P*.5-.01,.904+R/2,E,.018,R+.028,.09,C,!0),e(y,.958+R,E,P+.046,.054,.461,v?"#ffffff":C,!0),(v||w>.6*u)&&r(cr(y,.887,E+.23),cr(y,.992+R,E+.23),C,.69,p*.75,.337),_.push(cr(y,1.007+R,E)),i(y,.904+R/2,.389,R+.323,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},E,.61)}let[M,S]=_,A=v?sa:c[p]>=l[p]?Zh:Yh,T=new ot(A).multiplyScalar(v?.86:.16);s(M,S,v?.043:.016,T),(v||p%2===0)&&r(M,S,A,.423,p*.231,v?.638:.259),e(y,.035,2.436,.38,.065,.125,v?sa:ao,v),i(y,.44,.407,.622,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,ao),o("NOW",Yh,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,sa,-.121,-.087,2.619,3.69,.296),o("STEP +1",Zh,2.453,-.087,2.619,1.648,.282)}var as=(...n)=>new k(...n),Df="#0f1d38",lr="#243653",I0="#435878",cs="#60d5ff",ra="#70f4ca",D0="#ffbc65",kf="#ff7395",T8={Sign:kf,Exponent:D0,Fraction:cs,Integer:ra},L0=Math.PI*2;function oa(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function M3(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let u=n.layers[t],{store:d}=u,{reference:g,packet:x,errors:m,d:p,binary:v,raw:y,name:_}=ch(u,c,h),M={section:"Quantization",l:t,token:c,head:0},S=-1.95,A=2.68;e(-.04,.1,-.12,8.96,.27,1.94,lr),e(-.04,.173,.864,8.87,.032,.018,cs,!0);for(let L of[-3.78,-.1,1.7,3.86])i(as(L,.08,-.54),as(L*.4,1,-2.58),.21,lr,!1),i(as(L,.08,-.39),as(L*.4,1.13,-2.58),.04,cs);r(S,A,-.54,2.57,.68,lr),r(S,A,-.13,2.47,.31,Df),o(S,A,.039,2.416,.022,cs,!0),o(S,A,.049,2.33,.067,lr),o(S,A,.05,1.63,.064,I0),o(S,A,.055,1.108,.015,cs,!0);let T=d.bits===4?v:"0x"+y.toString(16).toUpperCase().padStart(d.bits/4,"0");l(_+" / "+d.precision,ra,S,A+.543,.084,1.74,.273),l(T,"#f0feff",S,A+.195,.091,1.978,.379),l(g[p].toFixed(5),cs,S,A-.181,.091,1.82,.242),l(x.values[p].toFixed(5),D0,S,A-.47,.091,1.72,.242),l("\u0394 "+m[p].toExponential(1),kf,S,A-.751,.091,1.451,.204);for(let L=0;L<64;L++){let U=L0*L/64;e(S+2.324*Math.sin(U),A+2.324*Math.cos(U),.065,.017,L%8?.048:.12,.015,L%8?I0:cs,!0,-U)}for(let L=0;L<d.bits;L++){let U=L0*L/d.bits,F=Math.sin(U),z=Math.cos(U),V=Math.min(.61,10.41/d.bits),q=S+1.93*F,st=A+1.93*z,G=Number(v[L]),tt=T8[oa(d,L)],it=f===L,W=(G?.447:.133)+(it?.29:0);e(q,st,.051+W*.5,V,.624,W,it?I0:lr,!1,-U),e(q,st,.054+W,V*.81,.486,.034,G?tt:new ot(tt).multiplyScalar(.075),!0,-U),e(S+2.21*F,A+2.21*z,W+.08,V*.94,.051,.028,it?"#ffffff":tt,!0,-U),(it||G)&&a(as(q,st,.041),as(q,st,W+.16),tt,.68,L*.646,.34);let $=L0*(.25-(L+.5)/d.bits);o(S,A,.073,1.55,.104,tt,!0,$+.021,$+L0/d.bits-.021),it&&(o(S,A,.092,1.413,.05,"#ffffff",!0,$+.015,$+L0/d.bits-.015),i(as(S+F*1.06,A+z*1.06,.11),as(q,st,W+.197),.033,"#ffffff"));let ft=Math.min(.66,11.3/d.bits);s(q,st,ft,ft,{...M,key:{scalar:p,bit:L},caption:oa(d,L)+" bit "+(d.bits-1-L)+" \xB7 "+G},.05+W/2,W+.176)}let b=Math.max(.001,...g.map(Math.abs),...x.values.map(Math.abs)),w=n.cfg.attention==="MLA",E=w?1:2,R=d.width/E,C=Math.min(.91,4.21/R),P=L=>1.72+L*1.85+(w?.944:0),I=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Df);for(let L=0;L<E;L++){let U=P(L);e(U,I,.096,1.78,4.52,.17,lr),e(U,I,.209,1.66,4.38,.11,Df),l(w?"LATENT":L?"VALUE":"KEY",L?D0:cs,U,4.926,.22,1.73,.31);for(let F=0;F<R;F++){let z=L*R+F,V=z===p,q=I+((R-1)/2-F)*C,st=V?.735:.422;if(e(U,q,(st+.2)/2,1.65,C*.95,st-.2,V?I0:lr),V){e(U,q+C*.432,st+.034,1.64,.026,.044,ra,!0),e(U,q-C*.432,st+.034,1.64,.026,.044,ra,!0);let it=as(U-.82,q,st+.13),W=as(.73,q,st+.13);i(it,W,.03,ra),a(it,W,ra,.64,0,.37)}[g[z],x.values[z]].forEach((it,W)=>{let $=.036+1.33*Math.abs(it)/b,ft=q+(W?-.185:.185)*C;e(U-.749,ft,st+.057,.077,C*.249,.066,it<0?kf:I0,it<0),e(U-.642+$/2,ft,st+.056,$,C*.28,.091,W?D0:cs,!0)});let tt=(w?"Latent":L?"Value":"Key")+" "+(F+1);s(U,q,1.66,C,{...M,key:{scalar:z,bit:-1},caption:tt+" \xB7 "+g[z].toFixed(4)+" \u2192 "+x.values[z].toFixed(4)},(st+.2)/2,st+.012)}}for(let L of[.72,4.59])e(L,2.72,.204,.106,4.96,.68,lr),e(L,2.72,.55,.03,4.89,.026,cs,!0);l(d.stride+" B / TOKEN",D0,2.645,.216,.926,2.93,.231)}var Ps=(...n)=>new k(...n),Jh="#0d1c39",co="#243b61",Ff="#060e22",$h="#547597",k0="#5ed9ff",E8="#ce8aff",F0="#6cffd6",S3="#ffbe7a",w3=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function T3(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,u=f?1:n.groups,d=P=>Math.floor(P*u/4),g=P=>.65+(P-(u-1)*.5)*x,x=u===4?1.56:u===2?2.39:3.07,m=g(0)-x/2,p=g(u-1)+x/2,v=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",_=.101,M=Math.min(.648,(3.88-_*(h.pages.length-1))/v),S=M*v+(h.pages.length-1)*_,A=.47+(3.88-S)*.5,T=A+S,b=p-m+1.67,w=.65-.72,E=T+.33;e(w,(T+A)/2,-.71,b,S+.44,.35,Jh);for(let P of[-1,1]){let I=w+P*b*.5;e(I,T*.5,-.05,.156,T+.35,1.78,co),e(I,T*.5,.848,.041,T+.33,.027,k0,!0),e(I,.05,-.084,.47,.125,2.06,co),e(I,.08,.95,.36,.04,.028,k0,!0),i(Ps(I,1,-1),Ps(I*.31,1,-2.42),.105,co,!1),s(Ps(I,1,-1),Ps(I*.31,1,-2.42),k0)}for(let P of[A-.106,T+.14])e(w,P,-.02,b,.22,1.65,co),e(w,P,.812,b-.14,.024,.026,$h,!0);for(let P=0;P<4;P++){let I=(P-1.5)*1.74+.38,L=w3[P],U=d(P),F=g(U),z=Ps(F,E-.04,.23),V=Ps(I,5.5,-.26);e(V.x,V.y,V.z,1.25,.55,.57,co),e(V.x,V.y-.223,V.z+.297,1.14,.036,.026,L,!0),o("HEAD "+(P+1),L,V.x,V.y,V.z+.29,1.17,.32);let q=l<0||P===l,st=new ot(L).multiplyScalar(q?.86:.29);z.x+=((P+.5)%(4/u)-2/u)*.14,i(z,V,.073,Ff,!1);let G=Ps(0,0,.046);z.add(G),V.add(G),i(z,V,.037,st),q&&s(z,V,L,.52,.13*P),r(V.x,V.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(U+1))},V.z,.57)}let R=l<0?-1:d(l);for(let P=0;P<u;P++){let I=g(P),L=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(I,E,.24,x-.03,.53,.89,Jh),o(L,P===R?F0:k0,I,E,.699,x-.08,.28),e(I,E+.23,.695,x-.16,.035,.02,P===R?F0:$h,!0)}for(let P=0;P<h.pages.length;P++){let I=h.pageSize*M,L=T-P*(I+_)-I*.5,U=w3[P];e(w,L,-.458,b-.06,I,.077,Ff),y&&(e(w,L+I*.5+.022,.824,b-.14,.035,.032,U,!0),o("P"+(P+1),U,p+.55,L,.959,.47,.282),e(p+.498,L,.81,.73,.38,.27,co));for(let F=0;F<h.pageSize;F++){let z=P*h.pageSize+F,V=L+((h.pageSize-1)/2-F)*M,q=z<h.count,st=(z+1).toString().padStart(2,"0")+"  "+(q?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(st,q?z===a?F0:"#bccfed":$h,m-.72,V,.86,1.33,Math.min(.31,M*.93));for(let G=0;G<u;G++){let tt=g(G),it=z===a&&(R<0||R===G),W=h.bits===32?1:h.bits===8?.72:.54,$=q?.62+(it?.26:0)+W*.076:.12;if(e(tt,V,$-W*.5,x-.052,M*.9,W,q?co:Jh),e(tt,V,$+.022,x-.133,M*.767,.041,Ff),!q){e(tt,V,$+.055,x-.32,.026,.022,$h);continue}let ft=f?c[z].latent:[...c[z].K[G],...c[z].V[G]],mt=(x-.27)/(ft.length+(f?0:.53));if(ft.forEach((yt,$t)=>{let B=$t-(ft.length-1)*.5,Zt=tt+(B+(f?0:Math.sign(B)*.265))*mt,At=Math.abs(Math.tanh(yt)),Dt=new ot(f?S3:$t<4?k0:E8).multiplyScalar((it?1:.73)*(.133+At));e(Zt,V,$+.069,mt*.755,M*.535,.079,Dt,!0)}),it){for(let yt of[-1,1])e(tt,V+M*yt*.417,$+.092,x-.108,.023,.031,F0,!0);s(Ps(tt-x/2+.09,V-M*.417,$+.12),Ps(tt+x/2-.09,V-M*.417,$+.12),F0,.45,0,.44)}let Tt="Token "+(z+1)+" \xB7 "+(f?"latent":"KV "+(G+1))+" \xB7 "+h.stride+" B / token";r(tt,V,x-.026,M,{section:"KV cache",l:t,head:G*(4/u),token:z,caption:Tt+" \xB7 "+n.tokens[z]},$-W*.5,W+.23)}}}let C=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+v+"   "+h.bytes+" B";e(w,A-.31,.733,b-.19,.44,.294,Jh),o(C,S3,w,A-.306,.887,Math.min(4.4,b-.36),.334)}function E3(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),f=Math.floor(e/Math.ceil(i/c)),u=Math.max(5,Math.floor(.081*Math.min(h,f))),d=h-2*u,g=f-2*u;if(d<22||g<22)continue;let x=0;for(let m of n)x+=Math.log(Math.min(g/m.height,d/m.width));x>s&&(s=x,r=c,o=h,a=f,l=u)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},f)=>{let u=Math.floor(f/3),d=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(u%r+.5)),y:Math.floor(a*(Math.floor(u/r)+.5)),width:c*d,height:h*d,channel:f%3,pad:l}})}function Qh(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new kr(t);r.anisotropy=4;let o=new he({uniforms:{letters:{value:r},pixelRatio:{value:new Ut},base:{value:new ot("#081422")}},vertexShader:`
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
    `}),a=[],l=[],c=[],h=[],f=null,u,d=new Map;function g(){c=[],a=[],l=[],h=[],d.clear()}function x(v,y,_,M,S,A,T,b="front"){v=String(v);let w=JSON.stringify([v,A,T]),E=d.get(w);E===void 0&&(d.set(w,E=c.length),c.push({text:v,width:A,height:T}));let R=new ot(y);for(let[C,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let I=A*C/2,L=T*P/2;if(b==="up")a.push(_+I,M,S-L);else if(b==="summit"){let U=.515*I-.636*L,F=-.857*I-.382*L;a.push(_+U,M+.671*L,S+F)}else b==="ramp"?a.push(_-L,M+I*.5,S-I*Math.sqrt(.75)):b==="left"?a.push(_,M+L,S+I):a.push(_+I,M+L,S);l.push(R.r,R.g,R.b),h.push(E,C,P)}}function m(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let v=M=>2*Math.ceil(M/2),y=Math.max(1,...u.map(M=>v(M.width))),_=Math.max(1,...u.map(M=>v(M.height)));i.width<y&&(i.width=y),i.height<_&&(i.height=_),s.textAlign="center",s.textBaseline="middle";for(let[M,{x:S,y:A,width:T,height:b,channel:w}]of u.entries()){let E=v(T),R=v(b),{text:C}=c[M],P=Math.max(1,Math.floor(b*.76)),I=F=>{s.font="600 "+F+"px monospace";let z=s.measureText(C);return{w:Math.max(z.width,z.actualBoundingBoxLeft+z.actualBoundingBoxRight,1),h:Math.max(z.actualBoundingBoxAscent+z.actualBoundingBoxDescent,1),x:.5*(z.actualBoundingBoxLeft-z.actualBoundingBoxRight),y:.5*(z.actualBoundingBoxAscent-z.actualBoundingBoxDescent)}},L=P,U=I(L);for(;L>1&&(U.w>T*.95||U.h>b*.92);)L=Math.max(1,Math.min(L-1,Math.floor(L*Math.min(T*.95/U.w,b*.92/U.h)))),U=I(L);s.globalCompositeOperation="source-over",s.clearRect(0,0,E,R),s.fillStyle="#fff",s.fillText(C,E*.5+U.x,R*.5+U.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][w],s.fillRect(0,0,E,R),e.drawImage(i,0,0,E,R,S-E*.5,A-R*.5,E,R)}r.needsUpdate=!0}function p(){let v=JSON.stringify(c);v!==f&&(u=E3(c,t.width,t.height),m(),f=v);let y=[],_=[],M=[];for(let b=0;b<h.length;b+=3){let{x:w,y:E,width:R,height:C,channel:P,pad:I}=u[h[b]];y.push((w+h[b+1]*R*.5)/t.width,1-(E-h[b+2]*C*.5)/t.height),_.push(h[b+1]*.5,h[b+2]*.5),M.push(+(P===0),+(P===1),+(P===2),I)}let S=new me;S.setAttribute("position",new ee(a,3)),S.setAttribute("uv",new ee(y,2)),S.setAttribute("tile",new ee(M,4)),S.setAttribute("localFace",new ee(_,2)),S.setAttribute("ink",new ee(l,3));let A=new ge(S,o),T=new We;return A.onBeforeRender=b=>{b.getCurrentViewport(T),o.uniforms.pixelRatio.value.set(T.z/innerWidth,T.w/innerHeight)},A}return{begin:g,plaque:x,finish:p}}function Uf(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function A3(n,t){let e=n.down.map((r,o)=>Uf(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let f=c>0?Math.max(...o):Math.min(...o),u=o.indexOf(f),d=Math.abs(h)*2.54/i;s.push({channel:r,neuron:u,x:t+c*.527,y:.564+d*.5,z:(r-7.5)*.35,h:d,side:c,sum:h})}return s}var aa=(...n)=>new k(...n),ls="#25345c",Nf="#101e36",C3="#a4bfe3",U0="#46f7d4",Is=Bi.map(([,,n])=>n);function R3(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let f=n.layers[t].rows[l],u=Math.max(0,c),d=h<0?ph(f,c):h,g=[];Bi.forEach(([,v],y)=>{let _=(y-1.5)*1.71,M=Is[y],S=y===3?u:d;e(_,.21,0,1.57,.44,6.25,ls),e(_,.38,0,1.47,.22,6.15,Nf),e(_,.052,0,1.5,.04,6.3,M,!0);for(let A of[-1,1]){let T=_+A*.713;e(T,.45,0,.09,.22,6.08,ls),e(T,.564,0,.024,.014,6.06,M,!0);for(let b=0;b<16;b++)e(T,.565,(b-7.5)*.35,.084,.02,.024,b%4?M:C3,!0)}e(_,.39,3.109,1.62,.63,.144,ls),a(v.toUpperCase(),M,_,.41,3.184,1.58,.4);for(let A of Om(f,y,S)){let{x:T,z:b,w,d:E,tip:R,base:C,active:P,strength:I,caption:L}=A,U=y===3?32+E:{neuron:E,index:u},F={section:"Feed-forward",l:t,head:0,token:l,key:U,caption:L};if(o(A,F),P){g.push(aa(T,R,b)),e(T,R+.07,b,.112,.135,.125,M,!0),i(T,R+.07,.112,.135,F,b,.125);for(let z of[-1,1]){let V=T+z*(w+.017);e(V,C+.035,b,.042,.096,.285,M,!0)}}(P||I>.46)&&r(aa(T-w,C,b),aa(T-w,R,b),M,.32+.19*I,E*.614,.27)}});for(let v of A3(f,1.5*1.71)){let{channel:y,neuron:_,x:M,y:S,z:A,h:T,sum:b,side:w}=v,E=w>0?U0:"#ff4777",R={neuron:_,index:y},C=(w>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+b.toFixed(4)+" \xB7 N"+(_+1);e(M,S,A,.116,T,.177,ls),e(M,S,A,.075,T,.19,new ot(E).multiplyScalar(.66),!0),e(M,S+T*.5,A,.142,.045,.211,E,!0),i(M,S,.143,T+.05,{section:"Feed-forward",l:t,head:0,token:l,key:R,caption:C},A,.213)}let x=3.97;for(let v of[-1,1]){let y=2.56*v;for(let _=0;_<4;_++){let M=(_-1.5)*.676,S=Is[_];e(M,-1.16,y,.18,2.36,.2,ls),e(M,-1.16,y+v*.102,.033,2.36,.01,S,!0),e(M,-.22,y,.31,.45,.34,Nf),e(M,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,ls)}let m=g.map((v,y)=>{let _=aa(v.x,x,v.z);s(v,_,.029,Is[y]),y===0||y===1?r(v,_,Is[y],.65,0):r(_,v,Is[y],.65,-.65);let M={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:d,index:u},caption:Bi[y][1]+" "+((y===3?u:d)+1)+" \xB7 "+f[Bi[y][0]][y===3?u:d].toFixed(4)};return e(_.x,_.y-.055,_.z,.246,.165,.221,ls),e(_.x,_.y-.027,_.z,.251,.067,.226,Is[y],!0),e(_.x,_.y+.062,_.z,.117,.11,.12,"#ecfaff",!0),i(_.x,_.y,.264,.274,M,_.z,.24),_}),p=(v,y,_,M)=>{r(v,y,_,.6,-.34,.5,M);let S=new Ur(v,v.clone().lerp(y,.5).add(aa(0,M,0)),y),A=v;for(let T=1;T<=20;T++){let b=S.getPoint(T/20);s(A,b,.028,_),A=b}};p(m[0],m[2],Is[0],1.55),p(m[1],m[2],Is[1],.47),p(m[2],m[3],Is[3],1.12),f.routing.length>1&&f.routing.forEach((y,_)=>{let M=(_-1.5)*1.72,S=-3.16,A=f.expert===_,T="E"+(_+1)+" "+(y*100).toFixed(1)+"%",b=A?U0:C3;if(e(M,2.36,S,.056,4.04,.07,ls),e(M,4.48,S,1.61,1.25,.34,Nf),e(M,4.48-.42,S+.18,1.45,.123,.06,ls),e(M-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,b,!0),e(M,4.48+.573,S,1.61,.044,.41,A?U0:ls,A),a(T,b,M,4.48+.11,S+.178,1.52,.41),A){let w=aa(M,4.0200000000000005,S+.17);for(let E of[m[0],m[1]])s(w,E,.021,U0),r(w,E,U0,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(_+1)+(A?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var ca="#25395b",I3="#101d34",N0="#456180",la="#57f5cf",Of="#ca9efe",P3="#5edaff",A8="#ff8cba",O0=Math.PI*2,yi=(...n)=>new k(...n);function C8(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new de,c=new En,h=yi(),f=yi(),u=new le,d=yi(0,0,1),g=new Mn;function x(T,b,w,E,R,C,P,I,L=!1,U=0){let F=Number(L);l.compose(yi(b,w,E),U?.isQuaternion?U:c.setFromAxisAngle(d,U),yi(R,C,P)),u.getNormalMatrix(l);let z=new ot(I),V=T.attributes,q=T.index?.array,st=e[F].length/3;for(let G=0;G<(q?.length??V.position.count);G++)i[F].push(st+(q?q[G]:G));for(let G=0;G<V.position.count;G++)h.fromBufferAttribute(V.position,G).applyMatrix4(l),L||f.fromBufferAttribute(V.normal,G).applyNormalMatrix(u),e[F].push(h.x,h.y,h.z),L||r[F].push(f.x,f.y,f.z),s[F].push(z.r,z.g,z.b)}let m=(...T)=>x(g,...T),p=(T,b,w,E,R,C,P=!1,I=0,L=O0)=>{let U=Math.max(4,Math.ceil(84*(L-I)/O0)),F=new Va(E-R,E,U,1,I,L-I);x(F,T,b,w,1,1,1,C,P),F.dispose()},v=(T,b,w,E,R,C)=>{let P=new Oa(E*.96,E,R,64);P.rotateX(Math.PI*.5),x(P,T,b,w,1,1,1,C),P.dispose()},y=yi(0,1,0);function _(T,b,w,E,R=!0){let C=b.clone().sub(T),P=C.length();P<1e-5||m((T.x+b.x)/2,(T.y+b.y)/2,(T.z+b.z)/2,w,P,w,E,R,c.setFromUnitVectors(y,C.normalize()))}function M(T,b,w,E=.8,R=0,C=.48,P=0){a.push([...T.toArray(),P?8:7,P||C,E,R,...new ot(w).toArray(),...b.toArray()])}function S(T,b,w,E=.31,R=0){let C=T.length-1,P=new ot(w).toArray();for(let I=0;I<C;I++){let L=T[I],U=T[I+1];_(L,U,b,w),E&&a.push([...L.toArray(),9,C,E,R-I/C,...P,...U.toArray()])}}return{box:m,beam:_,strand:S,packet:M,packets:a,dial:v,ring:p,hit:(T,b,w,E,R,C=0,P=.7)=>o.push({box:new Me().setFromCenterAndSize(yi(T,b,C),yi(w,E,P)),data:R}),zones:o,cylinder(T,b){t.push(T),o.push({cell:T,data:b})},finish(T,b){t.length&&T.add(Dh(t,n)),g.dispose(),e.forEach((w,E)=>{let R=new me;R.setAttribute("position",new ee(w,3)),R.setAttribute("color",new ee(s[E],3)),R.setIndex(i[E]),r[E].length&&R.setAttribute("normal",new ee(r[E],3)),T.add(new ge(R,b[E]))})}}}function R8(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:f,pitch:u}=m0(o,l),d=n.cfg.position==="RoPE"?la:n.cfg.position==="None"?N0:P3;t(c,h*.5,-.07,.094,h,.13,ca),t(c+.03,h*.5,.008,.025,h,.022,d,!0),e(c,h,.01,f,.18,I3),i(c,h,.105,f*.96,f*.095,ca),i(c,h,.115,f*.932,.019,d,!0),i(c,h,.119,f*.825,.016,N0,!0);for(let p=0;p<24;p++){let v=p*O0/24,y=f*.777;t(c+y*Math.cos(v),h+y*Math.sin(v),.123,f*(p%6?.043:.128),.012,.012,p%6?N0:P3,!0,v)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";ni(4,l).forEach((y,_)=>{let M=p?y:0,S=p?_?Of:la:N0,A=of(f,_);i(c,h,.133+_*.04,A,.016,N0),M!==0&&i(c,h,.14+_*.04,A,.025,S,!0,0,M%O0);let T=A*Math.cos(M),b=A*Math.sin(M);t(c+T/2,h+b/2,.157+_*.04,A,.021,.018,S,!0,M),i(c+T,h+b,.173+_*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((p,v)=>{let y=v*O0/16,_=af(f,p);t(c+Math.cos(y)*_/2,h+Math.sin(y)*_/2,.16,_,.032,.02,p<0?A8:la,!0,y)});e(c,h,.22,.037,.07,ca);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,d,c,h-f-.123,.129,u*.94,.21);let m=n.cfg.position==="RoPE"?" \xB7 "+ni(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,u*.94,f*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+m})})}function P8(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,I3);for(let u=0;u<9;u++)e(0,1.87+.36*(u-4),.04,6.57,.01,.012,u===4?"#929aba":"#26314d",!0);for(let u=0;u<16;u++){let d=(u-7.5)*.403;u===o&&(e(d,1.87,.061,.39,3.07,.018,"#283148",!0),e(d,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,x]of[a[u],l.output[u]].entries()){let m=h*x,p=d+(g?.077:-.077),v=g?la:Of;e(p,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,ca),e(p,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new ot(v).multiplyScalar(.61),!0),e(p,1.87+m,.16,.14,.026,.135,v,!0)}i(d,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:u,caption:"Channel "+(u+1)+" \xB7 "+a[u].toFixed(3)+" \u2192 "+l.output[u].toFixed(3)})}for(let u of[-1,1])e(u*3.44,1.87,0,.12,3.88,.41,ca),e(u*3.44,1.87,.211,.034,3.84,.022,la,!0),e(0,1.87+u*1.86,0,6.88,.117,.44,ca);let f=n.cfg.norm==="LayerNorm";f&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",Of,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,la,-.75,3.52,.17,1.76,.23),s(f?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function L3(n,t,e,i,s,r,o){let a=[new Ga({metalness:.56,roughness:.415,vertexColors:!0}),new ji({vertexColors:!0})],l={query:-1,h:0,key:-1},c,h,f=[],u,d=0,g=0,x=0,m,p=-1,v=-1,y=-1,_=2.99;function M(){h&&(n.remove(h),t.packets(),h.traverse(E=>E.geometry?.dispose()),h=null,f=[])}function S(E){x=E,h.userData.instrument===4?(h.position.y=.62+s.getComponent(g),h.scale.set(1,Math.max(1e-4,E),1),h.visible=E>.012):h.scale.setScalar(Math.max(1e-4,E)),e.set(h.position.x,E,h.userData.instrument),t.refresh()}function A(){if(M(),![1,2,3,4,5,6,7,9,10,11,12,13,14].includes(d))return;if((d===11||d===12)&&!u.encoder){d=0,m=null,e.set(0,0,0);return}h=new Li,h.userData.instrument=d,h.userData.narrow=innerWidth/innerHeight<.76,h.rotation.y=d>=4?0:-Math.PI/2,d===14?(h.rotation.y=-Math.PI/2,h.position.set(Kd(g),Yd,0)):d===13?(h.rotation.y=-Math.PI/2,h.position.set(ii,Qo,0),h.add(o.build(u,!0))):d>=11?(h.position.set(-7.94+7*g,8.35,d===11?-11:-5.77),h.rotation.y=-Math.PI/2):d===1?h.position.set(-13,Nh,0):d===4?h.position.set(-7.97+g*7,3.74,0):d===6?h.position.set(-7.9+7*g,-3.45,7.63):d===9?h.position.set(2.65,-3.75,7.45):d===10?h.position.set(-3.5+7*g,-3.75,7.45):d===5?h.position.set(-8+7*g,-3.75,7.45):h.position.set(d===2?f0:(d===7?-4.7:-9.6)+g*7,d===7?5.86:d===2?p0:_,0);let E=C8(r);if(c??=Qh(512),c.begin(),d===14)o3(u,g,E,c.plaque,i);else if(d===13)km(u,E,c.plaque);else if(d>=11)d3(u,g,E,c.plaque,l.query,l.h,l.key,d===12);else if(d===4)v3(u,g,E,c.plaque,i);else if(d===2)R8(u,E,c.plaque);else{let R={1:p3,3:P8,5:T3,6:_3,7:R3,9:b3,10:M3}[d];R(u,g,E,c.plaque,u.tokens[p]?p:u.tokens.length-1,v,y)}E.finish(h,a),E.packets.length&&t.packets(E.packets,h),h.add(c.finish()),n.add(h),f=E.zones,S(x)}function T(E,R=0,C=!1){[1,2,3,4,5,6,7,9,10,11,12,13,14].includes(E)||(E=0);let P=innerWidth/innerHeight<.76,I=d!==E||g!==R||(E===4||E>=11)&&h?.userData.narrow!==P;if(!E&&!h)return;d=E,E&&(g=R),E&&I&&(x=0,A());let L=E?1:0;C||matchMedia("(prefers-reduced-motion: reduce)").matches?(m=null,S(L),E||M()):m={from:x,to:L,start:performance.now()}}function b(E){if(!m)return;let R=_e.smoothstep(E-m.start,0,h.userData.instrument===4?1100:860);S(_e.lerp(m.from,m.to,R)),R>=1&&(m=null,d||M())}function w(E){if(!d||!h||x<.25)return;h.updateMatrixWorld();let R=E.clone().applyMatrix4(h.matrixWorld.clone().invert()),C=yi(),P=null,I=1/0;for(let L of f){if(L.resolve){let F=L.resolve(R);if(!F)return;let z=new Me(yi(-3.645,-3.645,-.47),yi(3.645,3.645,.67));return{...F,dial:!0,box:z.applyMatrix4(h.matrixWorld)}}let U=L.cell?ta(L.cell,R):R.intersectBox(L.box,C)?C.distanceTo(R.origin):1/0;U<I&&(P=d===2?{...L.data,dial:!0,box:L.box.clone().applyMatrix4(h.matrixWorld)}:L.data,I=U)}return P}return{set:T,animate:b,pick:w,subject(){if(!d||!h)return;let E=[];for(let{geometry:R}of h.children){if(!R?.attributes.position.count)continue;R.boundingBox||R.computeBoundingBox();let{min:C,max:P}=R.boundingBox;for(let I of[C.x,P.x])for(let L of[C.y,P.y])for(let U of[C.z,P.z])E.push(yi(I,L,U).applyQuaternion(h.quaternion).add(h.position))}return E},delay(E){m&&(m.start+=E)},source(E,R,C){E===l.query&&R===l.h&&C===l.key||(l={query:E,h:R,key:C},d>=11&&A())},edge(){(d===4||d===14)&&A()},channel(E=-1,R=-1,C=-1){p===E&&v===R&&y===C||(y=C,p=E,v=R,(d===1||d>=3&&d!==4&&d<11)&&A())},load(E){u=E,d&&A()}}}function D3(n,t,e){let i=n.index.setUsage(ts),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f,plane:u}=c;if(!o.intersectsBox(h))continue;let{min:d,max:g}=h;for(let x=0;x<3;x++){if(u>=0&&x!==u)continue;let m=x===0?"x":x===1?"y":"z",p=f+(u<0?x*12:0),v=a[m]>g[m]?p:a[m]<d[m]?p+6:-1;if(Math.min(Math.abs(a[m]-d[m]),Math.abs(a[m]-g[m]))<.085){for(let y=0;y<12;y++)r[l++]=s[p+y];continue}if(!(v<0))for(let y=0;y<6;y++)r[l++]=s[v+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function k3(n,t,e,i,s){let r=n.index.setUsage(ts),o=r.array.slice();r.array=o;let a=new Me;return(l,c,h)=>{s.value=h;let f=l.planes[5],u=f.normal,d=0;for(let g of t){if(!i(g.data))continue;if(a.copy(g.bounds),g.bank>=0){let m=e.getComponent(g.bank);a.max.y+=m,g.data?.stem||(a.min.y+=m)}if(!l.intersectsBox(a))continue;let x=g.range;if(g.options.length){let{min:m,max:p}=a,v=f.constant+u.x*(u.x>0?m.x:p.x)+u.y*(u.y>0?m.y:p.y)+u.z*(u.z>0?m.z:p.z);for(let y of g.options){if(y.limit>v*h)break;x=y.indices}}o.set(x,d),d+=x.length}n.setDrawRange(0,d),d&&(r.clearUpdateRanges(),r.addUpdateRange(0,d),r.needsUpdate=!0)}}function F3(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let u="#ffb44a",d="#ffdb83",g="#191e34",{ranking:x}=n;s(14.04,4.45,u),r(11.98,u);let m=wh;x.forEach(({token:p,p:v},y)=>{let _=Oi(y,x.length),{height:M,x:S,z:A}=ss(y,x,n.heightScale),T=m+M,b=v/x[0].p,w=new ot(d).multiplyScalar(.55+.45*Math.sqrt(b));h("Output",2,S,(T-2.5)/2,A,.85,T+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(v>0&&v<5e-5?"<0.01":(v*100).toFixed(2))+"%",y);let E=new ot(u).multiplyScalar(.58);e(S,-2.645,A,.83,.43,1.075,g),i(S,-2.46,A,.89,.026,1.085,E),e(S,-2.405,A,.806,.07,.982,"#45516e"),M>1e-4&&e(S,m+M/2,A,.702,M,.89,new ot(b,y/19,0),f);for(let R of[-1,1])i(S+.425,-2.63,A+R*.36,.01,.125,.035,w),i(S+R*.35,T+.068,A,.023,.035,.884,w);e(S,T+.038,A,.79,.079,1.01,"#574857"),e(S,T+.092,A,.724,.067,.909,"#141c30"),i(S,T+.087,A,.748,.016,.967,w),l(p,"#fff0d1",S+.037,T+.249,A+.011,.98,.34,"summit"),o(S,T+.16,A,y<3?1.82:.58,u),c(S+.375,m,A,2,M,.28+.11*b,d),a(R=>Th({x:S,z:A},_,R,t()),8,.013+.033*b,w)})}function U3(n){let t=new Ut(-1,-1),e=new he({side:qn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],f=[];i=o.layers.map(d=>d.rows),a||i.forEach((d,g)=>{let x=1.47/d.length;d.forEach(({heads:m},p)=>m[0].weights.forEach((v,y)=>{let _=-9.6+7*g+1.84+x*(y-(d.length-1)/2),M=2.01-x*(p-(d.length-1)/2),S=l.length/3;for(let[A,T]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(_+A*.405*x,M+T*.405*x,3.55),c.push(p,y,g),h.push(...m.map(b=>b.weights[y]));f.push(S,S+1,S+2,S,S+2,S+3)}))});for(let{rank:d,d:g,value:x,y:m,z:p,fraction:v,threshold:y}of _h(o)){let _=l.length/3;for(let[M,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(p+M*.132,m+S*.132,.061):l.push(ii,m+S*.132,p+M*.132),c.push(g,d,-1),h.push(Math.sign(x)*v,y,M,S);f.push(_,_+1,_+2,_,_+2,_+3)}let u=new me;for(let[d,g,x]of[["position",l,3],["cell",c,3],["weights",h,4]])u.setAttribute(d,new ee(g,x));return u.setIndex(f),new ge(u,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=g=>Math.max(0,Math.min(l.length-1,Math.floor((.5+g/1.47)*l.length))),f=h(a.x-(-9.6+7*o+1.84)),u=h(2.01-a.y),d=l[u].heads[c].weights[f];return{section:"Attention",l:o,head:c,token:u,key:f,caption:"Q"+(u+1)+" \u2192 K"+(f+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var tu=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],I8=tu.map(n=>n*n);function N3(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(u,d,g){a.subVectors(n[u],d);let x=g>0?Math.max(0,Math.min(1,a.dot(o)/g)):0;return a.addScaledVector(o,-x)}function h(u,d,g){if(d-u<=1)return;let x=n[u],m=o.subVectors(n[d],x).lengthSq(),p=-1,v;for(let _=u+1;_<d;_++){let M=c(_,x,m).lengthSq();M>p&&(p=M,v=_)}let y=0;for(;y<g&&p>I8[y];)y++;r[v-t]=y,l|=1<<y,h(u,v,y),h(v,d,y)}h(t,e,tu.length);let f=[];for(let u=0;u<tu.length;u++){if(!(l&1<<u))continue;let d=tu[u],g=[],x=t;for(let m=t+1;m<=e;m++){if(m<e&&r[m-t]<=u)continue;let p=i+2*x,v=i+2*m;if(g.push(p,p+1,v,v,p+1,v+1),m>x+1){let y=n[x],_=o.subVectors(n[m],y).lengthSq();for(let M=x+1;M<m;M++)r[M-t]===u&&s(M,c(M,y,_),d)}x=m}f.push({limit:d,indices:new Uint32Array(g)})}return f}function O3(n,t,e,i){let s={value:0},r=new he({defines:i?{CURVE_DETAIL:1}:{},side:qn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],u=[];function d(A){if(!A)return!0;let{l:T,head:b,token:w,stem:E}=A,R=Math.floor((n.x-1)/4)===T;if(R&&n.x!==T*4+b+1)return!1;if(E)return!0;let C=R&&n.y>=0?n.y:e.value;return C<0||w===C}let g=[],x=[],m=new k;function p(A,T,b,w,E=null,R=null){let C=Array.from({length:T+1},(V,q)=>A(q/T));if(R){let V=new Me().setFromPoints(C).expandByScalar(1.4);a.push({points:C,width:b,bounds:V,bridge:R})}let P=new ot(w),I=l.length/3,L=(V,q,st)=>{let G=(I+2*V)*4;for(let tt of[G,G+4])x[tt]=q.x,x[tt+1]=q.y,x[tt+2]=q.z,x[tt+3]=st};if(i)for(let V=0;V<C.length;V++)x.push(0,0,0,0,0,0,0,0);let U=T>=64?12:T>=20?10:T,F=u.length;for(let V=0;V<T;V+=U){let q=Math.min(T,V+U);g.push({options:i?N3(C,V,q,I,L):[],bounds:new Me().setFromPoints(C.slice(V,q+1)).expandByScalar(.18),bank:E?.l??-1,data:E,offset:F+V*6,count:(q-V)*6})}let z=E?E.l*4+E.head+1:0;E&&!E.stem&&o.push({data:E,points:C,width:b,id:z});for(let V=0;V<=T;V++){let q=l.length/3,st=C[V];m.subVectors(C[Math.min(V+1,T)],C[Math.max(0,V-1)]).normalize();for(let G of[-1,1])l.push(st.x,st.y,st.z),c.push(m.x,m.y,m.z),f.push(b*G,E?.stem?-z:z,E?.token??-1,E?.stem?V/T:E?.key??-1),h.push(P.r,P.g,P.b);V&&u.push(q-2,q-1,q,q,q-1,q+1)}}function v(A){let T=new me;for(let[b,w,E]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])T.setAttribute(b,new ee(w,E));if(T.setIndex(u),A){for(let b of g)b.range=T.index.array.subarray(b.offset,b.offset+b.count);T.setAttribute("chord",new ee(x,4)),A.push(k3(T,g,t,d,s))}return g=[],x=[],T.computeBoundingSphere(),T.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],u=[],new ge(T,r)}let y=new k,_=new k;function M(A,T,b,w,E){let R=null;for(let{points:C,width:P,id:I,data:L}of o)if(!(L.l!==E||!d(L)))for(let U=1;U<C.length;U++){let F=A.distanceSqToSegment(C[U-1],C[U],y),z=_.subVectors(y,A.origin).dot(A.direction);z>T&&z<b&&z<w&&F<(P*.55+z*3.2/innerHeight)**2&&(R={...L,d:z},w=z)}return R}function S(A,T,b,w){let E=null,R=1/0,C=null;for(let{points:P,bounds:I,width:L,bridge:U}of a)if(A.intersectsBox(I)){if(U.peak){let F=.025281-A.distanceSqToPoint(U.peak);if(F>=0){let z=_.subVectors(U.peak,A.origin).dot(A.direction)-Math.sqrt(F);z>=T&&z<b&&z<w&&(C=U,w=z)}}if(!C)for(let F=1;F<P.length;F++){let z=A.distanceSqToSegment(P[F-1],P[F],y),V=_.subVectors(y,A.origin).dot(A.direction);if(V<T||V>b||V>w+.05)continue;let q=L*.5+V*2.1/innerHeight;if(z>q*q)continue;let st=z/(V*V);st>=R||(E=U.segments?U.segments[F]:U,R=st)}}return C??E}return{crossHit:S,visible:d,begin(){o=[],a=[]},path:p,finish:v,intersect:M,line(A,T,b,w){p(E=>E===0?A:T,1,b,w)}}}var B0=n=>Math.min(.713,4.05/n),V0=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),H0=2.399;function z3({encoder:n,tokens:t}){let e=n.tokens.length,i=xh(n,s=>V0(s,e),H0,B0(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var Bf=new ot("#ffc066"),L8=new ot("#ff507d"),Ls=11.3,_i=7.011,vi=.857,ha=1.056,Vf=.308,G0=n=>6.425-Vf*n,Ds=(...n)=>new k(...n),eu=(n,...t)=>new Me().setFromCenterAndSize(n,Ds(...t)),zf=[[-1,-1],[1,-1],[1,1],[-1,1]];function B3({encoder:n,tokens:t}){let e=n.tokens.length,i=B0(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=V0(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,f={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},u=r.map((p,v)=>{let y=Ls+(Math.floor(v/4)-1.5)*.381,_=(v%4-1.5)*.213*i,M=Ds(y,_i,a+_);return{...f,p:M,value:p,d:v,energy:Math.abs(p)/s,tint:p<0?L8:Bf,box:eu(M,.377,.01,.211*i),caption:h+" \xB7 C"+(v+1)+" \xB7 "+p.toFixed(5),key:{...f.key,channel:v}}}),d=[-1,1].map(p=>u.map(v=>({...v,box:eu(Ds(Ls,G0(v.d),a+p*.5*i),1.42,Vf,.008)}))),g=eu(Ds(Ls,.5*(ha+_i),a),2*vi,_i-ha,i);function x(p){let v=p.x-Ls,y=(p.z-a)/i;if(p.y>=_i-1e-5){let _=Math.floor(v/.381+2),M=Math.floor(y/.213+2);if(_>=0&&_<4&&M>=0&&M<4)return u[4*_+M]}if(Math.abs(y)>.4999&&Math.abs(v)<.71){let _=Math.round((G0(0)-p.y)/Vf);if(_>=0&&_<16)return d[y>0?1:0][_]}return f}let m={box:eu(Ds(Ls,_i,a),2*vi,1e-5,Math.min(.86,5/e)),resolve:x,caption:h};return{z:a,depth:i,cells:u,box:g,rim:m,resolve:x,caption:h}})}function V3({cells:n,z:t,depth:e},i){let s=Ls,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[vi,r-o],[vi-o,r],[-vi+o,r],[-vi,r-o],[-vi,-r+o],[-vi+o,-r],[vi-o,-r],[vi,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],f=[[c,ha],[c,_i-.008],[h,_i-.008],[h,ha]],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i(f.map(([[d,g],x])=>Ds(s+d,x,t+g)),f.map(([d,g])=>[d===c?0:u,g,u,9]),Bf)}for(let l of[ha,_i-.008]){let c=l===ha?a:a.slice().reverse();i(c.map(([h,f])=>Ds(s+h,l,t+f)),c.map(([h,f])=>[f,h,r,6]),Bf)}for(let l of n){let c=zf.map(([h,f])=>[h,f,l.energy,7]);i(zf.map(([h,f])=>Ds(l.p.x+.18*h,_i,l.p.z-.1*e*f)),c,l.tint);for(let h of[-1,1])i(zf.map(([f,u])=>Ds(s+h*.71*f,G0(l.d)+.154*u,t+h*e*.5)),c,l.tint)}}var Hf=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),hr=(n,t)=>-9.6+n*7+3.655+t*.424;function H3(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,f)=>h*n.product[f]*n.routing[n.expert])),o=r.map(Hf),a=Hf(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,f=h?n.down:n.product,u=Math.max(...f.map(Math.abs),1e-10);f.forEach((d,g)=>{let x=hr(t,h?4:g%4),m=-11+(h?g-7.5:Math.floor(g/4)-3.5)*(h?.326:.652),p=1.524,v=Math.abs(d)/u,y=.52+2.25*v,_={query:e,neuron:h?o[g]:g,index:h?g:Hf(r.map(M=>M[g]))};i.push({l:t,b:c,d:g,x,y:p+y*.5,z:m,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:v,value:d,key:_,tint:h?"#ffae66":"#46efc1",active:g===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(g+1)+" \xB7 "+d.toFixed(4)})})}return i}var ur=(...n)=>new k(...n),G3=n=>ur(n.x,n.tip,n.z),nu=n=>ur(n.x,4.58,n.z);function Gf(n,t){return ri(nu(n),nu(t),.195)}var Wf=n=>.15+1.29*n;function W3(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=hr(t,l),h=n.routing[l];i.push(Yn({b:4,d:l,active:!0,tint:"#ffc066"},h,ri(ur(c,1.433+Wf(h),-8.12),ur(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:f,tip:u,d}=l,g=l.b===2,x=h+.974*l.depth,m=ur(c,f+.28,x);if(g)for(let v of[0,1]){let y=c+(v?1:-1)*.159,_=ur(y,f+.025,h+.245),M=ur(y,f+.188,h+.245),[S,,A]=Bi[v],T=n[S][d],b={b:v,tint:A,d,active:l.active};i.push(Yn(b,T,ri(_,M),o?.12:0,.225)),i.push(Yn(b,v?T:T/(1+Math.exp(-T)),ri(M,m,0,.039),.225,.367,4))}let p=(v,y=ur())=>{let _=(g?v:1-v)*1.25;return y.set(c,m.y+(u-m.y)*Math.min(1,_),h+(x-h)*Math.min(1,5-4*_))};i.push(Yn(l,l.value,p,g?.367:.836,g?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(Yn(s,s.value,ri(G3(s),nu(s)),.555,.613,1)),i.push(Yn(s,a,Gf(s,r),.613,.78,2)),i.push(Yn(r,r.value,ri(nu(r),G3(r)),.78,.836,1)),i}var W0="#223958",su="#294966",ua="#0a172c",Pn="#46f7dd",X3="#8ccaff",ai="#ffc066",Wi=(n,t)=>new ot(n).multiplyScalar(t),D8=(n,t)=>Wi(t,.12+.78*Math.abs(Math.tanh(n))),Xf=n=>n.indexOf(Math.max(...n));function q3(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:f,path:u,plaque:d,zone:g,seed:x,register:m,colors:p}){let{encoder:v}=n,y=v.tokens.length,_=R=>V0(R,y),M=B0(y),S=n.tokens.length-1,A=(R,C,P,I)=>f(t(...R),t(...C),P,I);function T(R,C,P){l(R,.58,-11,C,.51,6.85,ua),l(R,.91,-11,C-.24,.175,6.656,W0),l(R,.254,-11,C-.48,.168,6.285,su);for(let I of[-1,1]){let L=-11+3.44*I;c(R,.423,L,C-.054,.044,.048,Wi(P,.54)),c(R,.844,L-.107*I,C-.26,.028,.048,P);for(let U of[-1,1]){let F=R+C*.351*U,z=-11+2.663*I;l(F,-2.04,z,C*.19,4.5,.963,ua),l(F,-.352,z,C*.233,.854,1.3,W0),l(F,-4.089,z,C*.25,.634,1.4,su),c(F,-.716,z,C*.241,.052,1.32,Wi(P,.4)),c(F,-3.899,z,C*.253,.062,1.41,Wi(P,.4));for(let V of[-1,1])c(F+V*C*.062,-2.372,z+I*.49,.033,2.28,.025,Wi(P,.26))}for(let U=0;U<4;U++)c(R+(U-1.5)*C*.2,1.009,L-I*.35,C*.165,.019,.063,Wi(P,.42))}}function b(R,C){r.add(R,C,3.602,-11,.891),l(R,3.602,-11,.032,4.96,5.9,C,a);for(let P of[-1,1])h(R,5.93,-11+P*2.78,1.63,C)}T(-12.847,3.64,Pn),T(11.31,2.405,ai),b(-10.696,Pn),b(10.18,ai);let w=z3(n),E=B3(n);for(let R=0;R<y;R++){let C=_(R),P=v.tokens[R],I=Array.from(P).slice(0,14).join("");yh(w[R],r.facet),i.push(w[R]),d(I,Pn,-13,H0+.728,C,2.2,M-.121,"up"),h(-13,H0+.878,C,1.49,Pn,_(1)-_(0),y),V3(E[R],r.facet),i.push(E[R].rim,E[R]),l(-13,1.467,C,2.834,.27,M,W0),c(-13,1.63,C,2.722,.035,.65*M,Wi(Pn,.62)),h(11.3,7.022,C,1.091,ai,_(1)-_(0),y);let L=[t(-12.579,3.068,C)];for(let U=0;U<3;U++){let F=-9.6+7*U;L.push(t(F+3.3,3.068,C),t(F+3.397,1.278,C),t(F+5.609,1.278,C),t(F+5.73,3.068,C))}L.push(t(10.421,3.068,C));for(let U=1;U<L.length;U++)f(L[U-1],L[U],.034,Pn);for(let U=0;U<9;U++)x(0,3.098,C,-4,0,.119+.006*U,U%2?Pn:X3);g("Encoder",0,-13,H0,C,2.738,1.458,M,0,S,"Source "+(R+1)+" \xB7 "+P,-1,{query:R,key:Xf(v.layers[0].rows[R].heads[0].weights)})}d("SOURCE",Pn,-12.844,.631,-7.56,2.92,.348),d("MEMORY",ai,11.31,.631,-7.56,2.116,.339);for(let R of[-1,1])for(let C=0;C<3;C++){let P=3.266+C*.126,I=C===1?"#d1fff4":Pn;u(L=>t(-10.2+21*L,P+.11*Math.sin(12*Math.PI*L),-11+R*(2.67+.81*Math.sin(6*Math.PI*L)**2)),144,C===1?.052:.031,I);for(let L=0;L<11;L++)x(0,P,R,-3,0,.123+C*.011,I)}return v.layers.forEach(({rows:R},C)=>{let P=-9.6+7*C;T(P+2.91,6.7,Pn),b(P,Pn),b(P+3.25,X3),d("ENCODER 0"+(C+1),Pn,P+2.91,.63,-7.56,3.8,.358);let I=R.at(-1);l(P+1.58,2.495,-11,2.666,.639,5.92,ua),l(P+1.58,2.164,-11,2.79,.136,6.026,W0),c(P+1.58,2.064,-11,2.74,.052,5.92,Pn);for(let G=0;G<4;G++){let tt=P+.626+G*.645,it=p[G];l(tt,2.935,-11,.61,.267,6,su),c(tt,3.074,-11,.526,.044,5.94,Wi(it,.48));for(let $=0;$<y;$++){let ft=_($);c(tt,3.156,ft,.286,.118,M*.485,it),c(tt,3.201,ft,.126,.103,M*.314,"#ceffff")}for(let $=0;$<4;$++)c(tt,2.739-$*.136,-8.015,.542,.087,.053,D8(I.heads[G].value[$],it));for(let $ of y===1?[0]:[0,y-1])R[$].heads[G].weights.forEach((mt,Tt)=>{let yt=_(Tt),$t=_($),B=.38+Math.sqrt(mt)*.7,Zt=Wi(it,B),At=Tm(tt,yt,$t);m("encoder",C,G,$,Tt,mt,it,At),u(At,20,.019+.115*mt,Zt),x(tt,3.226,yt,-1,$t,.42+.35*mt,Zt)});h(tt,3.55,-11,3.42,it);let W=G%2?y-1:0;g("Encoder",C,tt,4.411,-11,.639,4.41,6.14,G,S,"Encoder "+(C+1)+" \xB7 H"+(G+1),-1,{query:W,key:Xf(R[W].heads[G].weights)})}let L=H3(I,C,y-1);e.push(...L),s[C]=W3(I,C,L);let U=hr(C,2);l(U,1.213,-11,2.117,.426,5.57,W0),c(U,1.203,-8.206,2.03,.052,.039,Pn);for(let G=0;G<5;G++){let tt=hr(C,G);l(tt,1.475,-11,.399,.098,5.25,ua),c(tt,1.449,-11,.405,.024,5.28,G===4?ai:Pn)}for(let G of L){let{x:tt,y:it,z:W,h:$,w:ft,depth:mt,base:Tt,active:yt,strength:$t,key:B,caption:Zt,tint:At}=G;g("Encoder MLP",C,tt,it,W,2*ft,$,2*mt,0,S,Zt,-1,B,Dt=>ta(G,Dt)),(yt||$t>.28)&&x(tt-ft,Tt,W,-9,$,.29+$t*.16,At)}let[F,z]=L.filter(G=>G.active),V=I.product[F.d]*I.downWeights[z.d][F.d]*I.routing[I.expert],q={section:"Encoder MLP",l:C,head:0,token:S,key:F.key,caption:"N"+(F.d+1)+" \u2192 C"+(z.d+1)+" \xB7 "+V.toFixed(4)};for(let G of[F,z]){let tt=4.58-G.tip;c(G.x,G.tip+.5*tt,G.z,.048,tt,.048,G.tint),c(G.x,4.58,G.z,.149,.125,.135,G.tint),h(G.x,G.tip,G.z,1.74,G.tint)}u(Gf(F,z),18,.036,ai,null,q);for(let G=0;G<4;G++){let tt=hr(C,G),it=I.routing[G];if(I.routing.length===1){G===1&&d("SiLU \xD7 Up",Pn,U-.212,1.332,-8.192,1.535,.183);continue}let W=Wf(it),$=1.433+W*.5,ft=I.expert===G?ai:"#688aa4";l(tt,$,-8.24,.36,W,.173,ua),c(tt,$,-8.143,.274,W,.027,ft),c(tt,$+W*.5,-8.24,.365,.059,.176,ft),d("E"+(G+1),ft,tt,1.333,-8.192,.394,.167),g("Encoder MLP",C,tt,$,-8.222,.365,W+.061,.213,0,S,"Expert "+(G+1)+(I.expert===G?" \xB7 routed":"")+" \xB7 "+(100*it).toFixed(2)+"%",-1,F.key)}d("\u2193",ai,hr(C,4),1.334,-8.192,.32,.17),n.layers[C].rows.at(-1).cross.heads.forEach(({weights:G},tt)=>{let it=P+.52+tt*.77,W=p[tt];l(it,2.731,-7.1,.668,2.51,.62,ua),l(it,2.92,-7.1,.611,1.684,.67,su),c(it,3,-6.749,.316,1.58,.05,W),c(it,4.011,-7.1,.639,.064,.599,ai),x(11.29,4.069,-7.1,-2,it,.229+.018*tt,ai);let $=Xf(G),ft=mt=>"Cross "+(C+1)+" \xB7 H"+(tt+1)+" \u2192 K"+(mt+1);g("Cross-attention",C,it,2.77,-7.1,.69,2.63,.67,tt,S,ft($),-1,{query:S,key:$}),G.forEach((mt,Tt)=>{let yt=(Tt-(y-1)/2)*.61/y;x(it,4.09,-7.1,5,mt,.28+.47*mt,W,0,yt);let $t=Em(it,yt,mt);m("cross",C,tt,S,Tt,mt,W,$t);let B=Tt===$?$t(15/24):null;B&&(o(B.x,B.y,B.z,.159,Wi(W,1.64)),h(B.x,B.y,B.z,1.64,W)),u($t,24,.021+.094*mt,Wi(W,.48+.69*Math.sqrt(mt)),null,{section:"Cross-attention",peak:B,l:C,head:tt,token:S,caption:ft(Tt)+" \xB7 "+(mt*100).toFixed(2)+"%",key:{query:S,key:Tt}})})}),d("CROSS",ai,P+1.638,1.78,-6.706,2.582,.337)}),A([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,ai),A([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,ai),{source:!0,slots:w,selection:{t:-1,d:0},offsets:v.offsets,storage:E}}var ru=new k,lo=(n,t,e)=>n+(t-n)*e,Y3=Ls-vi-.031;function k8(n,t,e,i,s=new k){let r=G0(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=Ls-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(Y3,lo(3.068,r,h),lo(n.z,a,h))}if(i<.34)return s.set(lo(Y3,l,(i-.2)/.14),r,a);if(i<.56)return s.set(lo(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set(lo(c,t.p.x,h),lo(r,_i+.025,h),a)}return s.set(t.p.x,_i+.025,lo(a,t.p.z,(i-.85)/.15))}function K3({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let f=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let u=-1;u<=1;u+=2)for(let d=0;d<on;d++){let g=d/(on-1),x=h-.07*g;if(x<0)break;k8(a,l,u,x,ru);let m=f*(1-.85*g)**2*(x<.2?.42:.85);i[r++]=ru.x,i[r++]=ru.y,i[r++]=ru.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*g),i[r++]=x,i[r++]=c,i[r++]=m*l.tint.r,i[r++]=m*l.tint.g,i[r++]=m*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=u<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/Rn}function Z3(n,t){let e=new Float32Array(Rn*Am*on),i=new Fa(e,Rn).setUsage(Md),s=new me;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new Ua(i,a,l));let r=new ui(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:f}=o.step;f?c=a.write(o,e):o.step.memory?c=K3(o,a.source,e):h==="Output"?c=D2(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?Cf(o,a.source,e):Cf(o,a.entry,e,l.z===1?l.y:0):c=z2(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=Pm(o,a.entry,e,c,l.z===2?l.y:0))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*Rn),i.needsUpdate=!0)}}function j3(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function F8(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function J3(n,t){let e=new yn(1,1),i=new xn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new de,o=new k,a=new Ut;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,u,d,g,x,m,p,v){let y=t.position.y;s.strength.value=0;let _=m*_e.smoothstep(u.position.y-y,.12,1.5);if(!(_<=1e-4)){if(!p){F8(u,y,i),e.setSize(Math.ceil(g/5),Math.ceil(x/8)),d(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}v&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(u.position),a.set(1/g,1/x),s.reflected.value=e.texture}l&&(s.strength.value=_)}}return{uniforms:s,reset:c,render:h,target:e}}var $3=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,Q3=`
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
}`,tg=`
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
}`;function qf(n,t){return t?4.027+1.249*_e.smoothstep(n,-12.5,-8)+2.33*_e.smoothstep(n,7.5,9.15):.076+1.058*(1-_e.smoothstep(n,-10.93,-9.57))}var X0=new k;function bi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;X0.copy(t),X0[i]=0,X0.normalize();let c=.5*o/(o+a),h=1-X0.angleTo(n)/l;return Math.sign(X0[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ou=class n extends Mn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,x=new k,m=.5/o;for(let p=0,v=0;p<f.length;p+=3,v+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=bi(x,c,"z","y",r,i),d[v+1]=1-bi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-bi(x,c,"z","y",r,i),d[v+1]=1-bi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-bi(x,c,"x","z",r,t),d[v+1]=bi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[v+0]=1-bi(x,c,"x","z",r,t),d[v+1]=1-bi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[v+0]=1-bi(x,c,"x","y",r,t),d[v+1]=1-bi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=bi(x,c,"x","y",r,t),d[v+1]=1-bi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function eg(n,t){let e=new ou(1.66,.46,.58,1,.045),i=new Ka;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let A=new Lr(new Float32Array(64),4);return A.setUsage(ts),i.setAttribute(S,A),A}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Oo(a,512,2048,qo);l.minFilter=$i,l.magFilter=Qn,l.generateMipmaps=!0,l.anisotropy=4;let c=new he({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new We},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new ge(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,u,d,g=new Me,x=new k,m=new k,p=new k;function v(S){let A=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),T=Math.min(.641,.825*A);return{pitch:A,width:T}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||d.guided)return;if(d.sample)return g.setFromCenterAndSize(d.pose,p.set(1.66,.46,.641)),S.intersectBox(g,x)?{receipt:!0,caption:d.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:A,x:T}=d,{pitch:b,width:w}=v(A),E=qf(T,A.source),R=(A.source?-11:0)-b*.5*(A.tokens.length-1),C=1/0,P;p.set(1.66,.46,w);for(let I=A.focus;I<A.focus+A.values.length;I++){if(I<A.skip||(m.set(T,E,R+b*I),g.setFromCenterAndSize(m,p),!S.intersectBox(g,x)))continue;let L=S.origin.distanceTo(x);L>=C||S.origin.distanceTo(m)<.45||(C=L,P={packet:d,token:I,caption:A.tokens[I]+" \xB7 "+A.label})}return P}function _(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[T,b]of S.entries()){let w=Array.from(b).slice(0,14).join(""),E=v(f).width,R=Math.min(448/1.66,124/E),C=Math.floor(.61*E*R);do o.font="600 "+C--+"px monospace";while(o.measureText(w).width>1.442*R&&C>10);o.fillText(w,256,128*T+64)}let A=o.getImageData(0,0,r.width,r.height).data;for(let T=0;T<a.length;T++)a[T]=A[T*4];l.needsUpdate=!0,u=S}function M(S){d=S;let A=S?.step;if(h.visible=!!A?.values.length,!h.visible)return;if(A!==f){f=A,A.tokens!==u&&_(A.tokens);let b=u.length,{pitch:w,width:E}=v(A),R=0;A.values.forEach((C,P)=>{let I=A.focus+P;if(!(I<A.skip)){s[0].setXYZW(R,w*(I-.5*(b-1)),E,I,+(I===b-1));for(let L=0;L<4;L++)s[L+1].setXYZW(R,...C.slice(4*L,4*L+4));R++}}),i.instanceCount=R;for(let C of s)C.needsUpdate=!0}let T=c.uniforms;S.sample||(T.height.value=qf(S.x,S.step.source)),S.sample?T.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):T.launch.value.setScalar(0),T.fade.value=S.sample?S.fade:1-_e.smoothstep(S.x,12.38,13.42),T.burst.value=1-S.phase,T.ghost.value=S.guided?0:1,T.follow.value=S.follow?1:0}return{carry:M,pick:y}}function ng(n,t,e,i,s,r,o,a,l){let c=new yn(1,1,{depthTexture:new Fr(1,1,Qi)}),h=new yn(1,1,{depthBuffer:!1}),f=new yn(1,1,{depthBuffer:!1}),u=new yn(1,1,{depthBuffer:!1}),d=new yn(1,1,{depthBuffer:!1}),g=J3(t,l.plane),x={...g.uniforms,twin:{value:0},district:{value:new k},districtSize:{value:new k},reading:{value:new Ut},held:{value:u.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new Ut},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new k},addressing:{value:new k},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:u.texture},resolution:{value:new Ut}},m=new fi(2,2);function p(K){return new ge(m,new he({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
 ${K}`}))}let v=p($3),y=p(Q3),_=p(tg);_.frustumCulled=!1;let M=` if(sweep>-40.){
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
 }`);S.frustumCulled=v.frustumCulled=y.frustumCulled=!1;let A=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${M}
 gl_FragColor=vec4(c,1.);
 }`);A.frustumCulled=!1;let T=new Ir,{carry:b,pick:w}=eg(T,x),E=t2(T,x),R=new me,C=new he({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:ei,vertexShader:`${h2}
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
 }`}),P,I=Z3(T,C),L=new ui(R,C);L.frustumCulled=!1,T.add(L);let U=!0,F=!1,z=0,V=!1,q=1/0,st=1,G=!0,tt=0,it=Y2(),W=new de,$=new de;function ft(K,Y){K.dispose();for(let[lt,Lt,Vt]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])K.setAttribute(lt,new ee(Y.flatMap(O=>O.slice(Vt,Vt+Lt)),Lt))}let mt;function Tt(K,Y){if(mt&&(T.remove(mt),mt.geometry.dispose(),mt=null),!K?.length)return;let lt=new me;ft(lt,K),mt=new ui(lt,C),mt.matrixAutoUpdate=!1,mt.frustumCulled=!1,mt.matrix=Y.matrix,T.add(mt)}function yt(K,Y,lt,Lt,Vt){P=Vt,x.addressing.value.set(Mh(Lt).pitch,Y,Math.max(1,Lt.width/8)),g.reset(),x.twin.value=lt?1:0,q=42e4-Math.max(0,Y-8)*14500,ft(R,K),U=!0}let $t=new Ut,B=!0,Zt=0,At=0;function Dt(K,Y,lt){if(lt){let Lt=x.sweep.value;x.sweep.value=-50,d.setSize(c.width,c.height),n.setRenderTarget(d),n.render(S,e),n.setRenderTarget(null),x.sweep.value=Lt,x.held.value=d.texture,Zt=210,At=K}Zt>0&&(Zt=Y?0:Math.max(0,Zt-Math.min(34,K-At)),At=K,x.blend.value=1-_e.smoothstep(Zt,0,210),Zt||(x.held.value=u.texture,d.setSize(1,1)))}function Rt(K,Y,lt,Lt,Vt,O,D,Z,nt){b(E(Z)??D),x.inPass.value=D?1:0,I(D,P,a);let dt=!$.equals(e.projectionMatrix);for(let Ht=0;Ht<16&&!dt;Ht++)dt=Math.abs(W.elements[Ht]-e.matrixWorld.elements[Ht])>1e-10;dt&&($.copy(e.projectionMatrix),W.copy(e.matrixWorld)),G&&(st=it.observe(K-tt,dt&&V&&!nt&&!F&&!document.hidden,O)),tt=K,F?(z=0,F=!1):dt&&(z=K+160);let rt=B&&nt&&O&&K<z&&st<.8&&!D&&!Z;rt&&(z=0),n.getSize($t);let Yt=$t.x*$t.y*Vt*Vt,bt=nt&&G&&O?Math.max(st,.58):st,Xt=G&&bt<.62?Math.min(bt,Math.max(.38,Math.sqrt(q/Yt))):bt;for(let Ht=rt?2:1;Ht>0;Ht--){let xt=Ht===2||K<z,Ct=xt&&st<.8,ne=rt&&!xt,Pt=Ct&&G&&O&&Yt>56e4;Dt(K,!ne&&(dt||U),ne||V&&!xt&&st<.8&&!dt&&!U);let It=Pt?Vt*Xt:Vt;n.getPixelRatio()!==It&&(n.setPixelRatio(It),U=!0);let te=n.getDrawingBufferSize(x.resolution.value),X=Y==null?-50:-14+Y*28;if(x.sweep.value=X,x.plane.value=lt,D&&x.fillKV.value.set(g0(D,0),g0(D,1),g0(D,2)),x.projecting.value=D?.step.section==="KV cache"?D.step.layer:-1,x.addAt.value=D&&!D.step.source&&D.step.section==="Residual"?D.step.x:-100,dt||U||xt!==V||Ct&&Y!=null){let vt=xt?Pt?1:Xt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(te.x*te.y)))),Et=Math.ceil(te.x*vt),Gt=Math.ceil(te.y*vt);c.setSize(Et,Gt),u.setSize(Pt?1:Math.min(Et,te.x),Pt?1:Math.min(Gt,te.y)),h.setSize(Math.ceil(Et/6),Math.ceil(Gt/6)),x.pixel.value.set(1/Et,1/Gt),x.focus.value=e.position.distanceTo(i.target);let Mt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);g.render(n,e,Lt,Et,Gt,1-Mt,Ct,O),Lt(Gt,Ct),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(v,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(_,e),Pt||(n.setRenderTarget(u),n.render(Ct?S:y,e)),n.setRenderTarget(null),U=!1,V=xt}if(Ct&&!Pt&&(x.sweep.value=-50),x.clock.value=(D?.elapsed??K)*.001,O&&!xt&&X<=-40&&x.blend.value===1&&u.width===te.x&&u.height===te.y){let vt=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(u),vt.bindFramebuffer(vt.DRAW_FRAMEBUFFER,null),vt.blitFramebuffer(0,0,te.x,te.y,0,0,te.x,te.y,vt.COLOR_BUFFER_BIT,vt.NEAREST),n.setRenderTarget(null)}else n.render(Pt?S:A,e);x.sweep.value=X,n.autoClear=!1,n.render(T,e),n.autoClear=!0,ne&&Dt(K,!0,!1),Ct&&O&&B&&(B=!1,n.getContext().flush())}}return{pick:w,load:yt,packets:Tt,render:Rt,release(){j3([t,T,v,_,y,S,A],[c,h,f,u,d,g.target])},restore(){B=!0,g.reset(),x.held.value=u.texture,x.blend.value=1,Zt=z=tt=0,V=!1,U=!0,d.setSize(1,1)},refresh(K=!1){K&&(F=!0),U=!0},locate(K){K?(x.district.value.set(K.x,K.y,K.z),x.districtSize.value.set(...K.size)):x.districtSize.value.setScalar(0),U=!0},reading(K,Y){x.reading.value.set(K,Y)},quality(K,Y=!0){G=Y,st=it.reset(K),U=!0}}}var ig={type:"change"},Kf={type:"start"},rg={type:"end"},au=new Ms,sg=new Nn,U8=Math.cos(70*_e.DEG2RAD),pn=new k,Kn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yf=1e-6,cu=class extends ja{constructor(t,e=null){super(t,e),this.state=Ge.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:tr.ROTATE,TWO:tr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new En,this._lastTargetPosition=new k,this._quat=new En().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ki,this._sphericalDelta=new ki,this._scale=1,this._panOffset=new k,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new k,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O8.bind(this),this._onPointerDown=N8.bind(this),this._onPointerUp=z8.bind(this),this._onContextMenu=q8.bind(this),this._onMouseWheel=H8.bind(this),this._onKeyDown=G8.bind(this),this._onTouchStart=W8.bind(this),this._onTouchMove=X8.bind(this),this._onMouseDown=B8.bind(this),this._onMouseMove=V8.bind(this),this._interceptControlDown=Y8.bind(this),this._interceptControlUp=K8.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ig),this.update(),this.state=Ge.NONE}update(t=null){let e=this.object.position;pn.copy(e).sub(this.target),pn.applyQuaternion(this._quat),this._spherical.setFromVector3(pn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Kn:i>Math.PI&&(i-=Kn),s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(pn.setFromSpherical(this._spherical),pn.applyQuaternion(this._quatInverse),e.copy(this.target).add(pn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=pn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=pn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(au.origin.copy(this.object.position),au.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(au.direction))<U8?this.object.lookAt(this.target):(sg.setFromNormalAndCoplanarPoint(this.object.up,this.target),au.intersectPlane(sg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yf||this._lastTargetPosition.distanceToSquared(this.target)>Yf?(this.dispatchEvent(ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Kn/60*this.autoRotateSpeed*t:Kn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){pn.setFromMatrixColumn(e,0),pn.multiplyScalar(-t),this._panOffset.add(pn)}_panUp(t,e){this.screenSpacePanning===!0?pn.setFromMatrixColumn(e,1):(pn.setFromMatrixColumn(e,0),pn.crossVectors(this.object.up,pn)),pn.multiplyScalar(t),this._panOffset.add(pn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;pn.copy(s).sub(this.target);let r=pn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Kn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function N8(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function O8(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function z8(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rg),this.state=Ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function B8(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ge.DOLLY;break;case Qs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}break;case Qs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Kf)}function V8(n){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function H8(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(n.preventDefault(),this.dispatchEvent(Kf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(rg))}function G8(n){this.enabled!==!1&&this._handleKeyDown(n)}function W8(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case tr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ge.TOUCH_ROTATE;break;case tr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case tr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ge.TOUCH_DOLLY_PAN;break;case tr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Kf)}function X8(n){switch(this._trackPointer(n),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ge.NONE}}function q8(n){this.enabled!==!1&&n.preventDefault()}function Y8(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function K8(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Bt=(...n)=>new k(...n),Mi=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Zf,cos:xE,PI:Z8}=Math;function og(n){let t=new nh({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=F2(t.getContext()),i=e!=="hardware",s=e==="software",r=U2(),o=new de,a=0,l=new Ir,c=new xn(42,1,.09,180);l.background=new ot("#040813"),l.fog=new ka("#061024",.013);let h=new cu(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let f=new Vo(13036287,2.15);f.position.set(-6,14,5);let u=new Vo(9796351,2.6);u.position.set(4,2,-7),l.add(f,u,new qa(10141695,4531830,1.65));let d=new me,g=[];for(let ht=0;ht<5400;ht++)g.push(...Bt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());d.setAttribute("position",new ee(g,3)),l.add(new ui(d,Q2()));let x=t3(l),m,p=!1,v="Auto",y=0,_=0,M=0,S=0,A;function T(){let ht=innerWidth,Jt=innerHeight;if(y===0&&_===0){c.clearViewOffset();return}let oe=ht<=760,ye=ht>=1210?172:0,Ee=400+ht*.02,He=ht-Ee-ye,Se=oe?.82:Math.max(.4,Math.min(.92,He/(ht*.63))),Ae=Jt<=528&&ht>=450,qe=Ae?Math.min(10,.02*Jt):Math.min(54,.075*Jt),an=Ae?.044:Jt<760?.095:.071,ue=_e.lerp(1,Se,y)-an*_,we=oe?0:(Ee-ye)*.5,cn=oe?.25*Jt:0;c.setViewOffset(ht*ue,Jt*ue,(ue-1)*ht/2+we*y,(ue-1)*Jt/2+cn*y+qe*_,ht,Jt)}function b(ht,Jt,oe=!1,ye=!1){let Ee=Number(ye&&!ht);if((+ht!==S||Ee!==M)&&(S=+ht,M=Ee,A={from:y,play:_,start:Jt}),!A)return;let He=oe||matchMedia("(prefers-reduced-motion: reduce)").matches,Se=He?1:_e.smoothstep(Jt-A.start,0,550);He&&!p&&!Ee&&!A.play&&mt.refresh(!0),y=_e.lerp(A.from,S,Se),_=_e.lerp(A.play,M,Se),T(),Se>=1&&(A=null)}function w(){return q2(innerWidth,innerHeight,devicePixelRatio,v,s,t.capabilities.maxTextureSize)}function E(){let ht=innerWidth,Jt=innerHeight;c.aspect=ht/Jt,T(),t.setPixelRatio(w()),t.setSize(ht,Jt,!1)}E();function R(ht=Bt(),Jt,oe=!1){Jt??=Bt(...v0(innerWidth,innerHeight).offset);let ye=c.position.clone(),Ee=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(ye),h.target.copy(Ee),c.lookAt(Ee),m={start:performance.now(),sample:C2(ye,Ee,ht,Jt,h.maxDistance)},(oe||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(ht).add(Jt),h.target.copy(ht),p=!0,m=null,h.update())}h.addEventListener("start",()=>m=null),R(Bt(...v0(innerWidth,innerHeight).target),null,!0);let C=new Mn,P=new fi(2,2),I=J2(),L=X2(),U=Z2(),F=V2(),z=$2(),V=new ji,q=new he({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),st=R2(l.fog),G=new fi,tt=new he({transparent:!0,depthWrite:!1,blending:ei,vertexShader:`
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
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),it=new k,W=new k(0,-1,-1),$={value:-1},ft=new k,mt=ng(t,l,c,h,W,it,$,ft,x),Tt=U3(W),yt=L3(l,mt,ft,W,it,F,Tt);mt.quality(s?.58:1);let $t,B=O3(W,it,$,i),{path:Zt,line:At}=B,Dt=Qh(),Rt=Dt.plaque,K=[],Y=[],lt,Lt=-1,Vt=new Zs,O=new de,D=[];function Z(ht,Jt,oe=c){if(D.length){Vt.setFromProjectionMatrix(O.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse));for(let ye of D)ye(Vt,oe.position,Jt?.32*2/(ht*oe.projectionMatrix.elements[5]):0)}}let nt=new Dr(new za(new Mn(1,1,1)),new Ss({color:"#fffdee"}));nt.visible=!1;let dt=new zo(new me().setAttribute("position",new bn(new Float32Array(102),3)),new Ss({color:"#fff1ae"}));dt.frustumCulled=!1,dt.visible=!1;let rt=new Dr(nt.geometry,new Ss({color:"#6dffe0"}));rt.visible=!1,rt.scale.set(.086,.245,.268);let Yt=-1;l.add(nt,dt,rt);function bt(ht=-1,Jt=-1){let oe=!!Y[ht];if(ht=oe?ht:-1,oe||(Jt=-1),!(ht===Lt&&Yt===Jt)){if(Yt=Jt,Tt.mark(ht,Jt),rt.visible=Jt>=0,Lt=ht,oe){let{x:ye,z:Ee,height:He}=ss(ht,Y,lt),Se=Oi(ht,Y.length);rt.visible&&rt.position.set(ii,is(Jt),Se);let Ae=dt.geometry.getAttribute("position"),qe=12.057;Ae.setXYZ(0,qe,2.35,Se),Ae.setXYZ(1,qe,2.35,Se-.145),Ae.setXYZ(2,qe,-2.35,Se-.145),Ae.setXYZ(3,qe,-2.35,Se+.145),Ae.setXYZ(4,qe,2.35,Se+.145);let an=Bt(qe,2.35,Se),ue=Bt(ye,He-2.37+.45,Ee),we=Math.max(an.y,ue.y)+1,cn=new ws(an,Bt(qe+.2,we,Se),Bt(ye,we,Ee),ue);for(let Ue=0;Ue<=28;Ue++){let Ye=cn.getPoint(Ue/28);Ae.setXYZ(Ue+5,Ye.x,Ye.y,Ye.z)}Ae.needsUpdate=!0,nt.position.set(ye,-2.16+He*.5,Ee),nt.scale.set(.93,He+.6,1.13)}(oe||nt.visible)&&mt.refresh(),nt.visible=dt.visible=oe}}let Xt=new Dr(nt.geometry,new Ss({color:"#fff5aa"}));Xt.visible=!1,l.add(Xt);let Ht=[],xt={t:-1,d:-1};function Ct(ht=-1,Jt=-1){let oe=Ht[ht],ye=oe?.cells[Jt];!ye&&!Xt.visible||(Xt.visible=!!ye,ye&&(Xt.position.copy(ye.p),Xt.scale.set(.009,.132,oe.pitch)),mt.refresh())}function ne(ht){x(ht),K=[],D=[],Y=ht.ranking,lt=ht.heightScale,bt(),Dt.begin(),U.begin(),B.begin();let Jt=[],oe=Cm(B.visible,W,it),ye=3299394;function Ee(){return ye=Math.imul(ye,1664525)+1013904223>>>0,ye/4294967296}function He(ut,ct,kt,wt,gt,jt,Kt,ce=0,qt=-1,Ot=-1){Jt.push([ut,ct,kt,wt,gt,jt,Ee(),...new ot(Kt).toArray(),ce,qt,Ot])}for(let ut=0;ut<580;ut++)He(Ee()*38-19,Ee()*10-5,Ee()*12-6,3,0,.08,Mi[ut%4]);let Se=(ut,ct,kt,wt,gt,jt,Kt,ce,qt=0,Ot=ht.tokens.length-1,Ft="",se=-1,re=-1,De=null)=>{K.push({contact:De,box:new Me().setFromCenterAndSize(Bt(kt,wt,gt),Bt(jt,Kt,ce)),section:ut,l:ct,head:qt,token:Ot,caption:Ft,rank:se,key:re})};$t&&(l.remove($t),$t.traverse(ut=>{ut.isInstancedMesh?ut.dispose():ut.isMesh&&ut.geometry.dispose()})),$t=new Li,l.add($t);let Ae=new Map,qe=new hn;function an(ut,ct,kt,wt,gt,jt,Kt,ce,qt,Ot){qe.position.set(kt,wt,gt),qe.scale.set(jt,Kt,ce),qe.rotation.set(0,0,0),Ot&&qe.quaternion.copy(Ot),qe.updateMatrix();let Ft=ut.uuid+ct.uuid;Ae.has(Ft)||Ae.set(Ft,{geo:ut,mat:ct,items:[]}),Ae.get(Ft).items.push([qe.matrix.clone(),new ot(qt)])}let ue=(ut,ct,kt,wt,gt,jt,Kt,ce=I)=>an(C,ce,ut,ct,kt,wt,gt,jt,Kt),we=(...ut)=>ue(...ut,V),cn=(ut,ct,kt,wt,gt,jt=wt,Kt=1)=>an(G,tt,ut,ct,kt,wt,jt,1/Kt,gt),Ue=(ut,ct,kt,wt,gt)=>an(P,z,ut,ct,kt,wt,wt,wt,gt),Ye="#233653",Gn="#0d192f",sn=Mi[0],Wn=Mi[1],N=Mi[2],j="#ffbd62",et=ht.tokens.length,Q=ut=>$o(ut,et);for(let ut=0;ut<200;ut++)He(0,.29*Zf(ut),Q(ut%et),0,0,.11+.006*(ut%9),ut%3?sn:"#ffffff");j2(Et,ue,we);function J(ut,ct){U.add(ut,ct);for(let kt of[-1,1])cn(ut,2.51,kt*3.26,1.94,ct);ue(ut,0,0,.03,5.6,6.8,ct,st)}function St(ut,ct,kt){ue(ut,-3.12,0,ct,.42,7.65,Gn),ue(ut,-3.39,0,ct*.93,.19,7.35,Ye);for(let gt of[-1,1])we(ut,-3.09,3.84*gt,ct,.042,.04,kt),we(ut+gt*ct/2,-3.1,0,.046,.056,7.6,kt);let wt=new ot(kt).multiplyScalar(.47);for(let gt=0;gt<7;gt++){let jt=(gt-3)*1.035;ue(ut,-2.89,jt,ct*.95,.072,.997,Ye);for(let Kt of[-1,1])ue(ut+ct*.435*Kt,-2.851,jt,.065,.026,.794,Gn),we(ut+ct*.435*Kt,-2.832,jt,.034,.013,.44,wt)}for(let gt of[-1,1]){ue(ut+ct*.5*gt,-3.11,0,.11,.34,7.3,Ye),we(ut+ct*.5*gt+.061*gt,-3.12,0,.014,.04,7.24,kt);for(let jt of[-1,1]){let Kt=ut+gt*ct*.343,ce=jt*2.92;ue(Kt,-3.88,ce,ct*.22,1,1.1,Gn),ue(Kt,-4.28,ce,ct*.26,.29,1.41,Ye),ue(Kt,-3.72,ce,ct*.247,.145,1.26,Ye),we(Kt,-4.12,ce,ct*.249,.05,1.33,wt);for(let qt=0;qt<4;qt++)we(Kt+(qt-1.5)*ct*.034,-3.949,ce+jt*.56,.064,.179,.021,wt)}}}W2(ht,{box:ue,led:we,path:Zt,seed:He,zone:Se}),St(-12.6,4.4,sn),J(-10.75,sn),ue(-12.99,-2.62,0,3.08,.43,6.65,Gn),ue(-12.99,-2.41,0,2.96,.16,6.4,Ye),ue(-12.99,-.934,0,2.93,.16,6.48,Ye),we(-12.99,-1.03,0,2.92,.037,6.44,sn);for(let ut of[-1,1]){ue(-12.99,-1.68,ut*3.04,2.8,1.46,.31,Gn);for(let ct=0;ct<7;ct++)we(-14.4,-2.11+ct*.132,ut*3.04,.02,.046,.265,sn)}Ht=xh(ht,Q),oe.entry={slots:Ht,selection:xt,position:ht.cfg.position,offsets:ht.offsets},Ht.forEach((ut,ct)=>{ue(-12.98,-1.72,Q(ct),2.57,1.17,Math.min(.68,4.81/et),Gn),we(-14.28,-1.72,Q(ct),.05,.89,Math.min(.072,1/et),sn),we(-12.99,-.77,Q(ct),2.54,.08,Math.min(.49,4.21/et),sn);let kt=ut.span;yh(ut,U.facet),K.push(ut),Se("Input",0,-13,0,Q(ct),2.738,1.526,kt,0,ct,ht.tokens[ct]),Rt(Array.from(ht.tokens[ct]).slice(0,14).join(""),sn,-13,.726,Q(ct),2.174,kt-.134,"up"),cn(-13,.85,Q(ct),1.85,sn,Q(1)-Q(0),et);for(let wt=0;wt<5;wt++){let gt=(wt-2)*.12;we(-.7,gt,Q(ct)+.06*Zf(wt),25,.018,.018,[sn,Wn,"#ffffff",N,Wn][wt])}}),Sm(ht,{path:Zt,box:ue,led:we,orb:Ue,zone:Se,glow:cn}),ht.layers.forEach(({rows:ut,cache:ct,store:kt},wt)=>{let gt=-9.6+wt*7;St(gt+2.9,6.62,Wn),Rt("0"+(wt+1)+" / "+ht.cfg.attention,Wn,gt+1.4,-3.11,3.88,2.43,.34),Rt(ht.cfg.norm,sn,gt-.24,2.92,0,2.2,.24,"left"),Rt("KV \xB7 "+ht.cfg.precision,Wn,gt+1.74,-1.685,4.49,1.92,.25),Rt("MASK",sn,gt+1.84,2.99,3.57,1.5,.3),Rt(ht.cfg.mlp,N,gt+4.88,-3.11,3.88,2.4,.34),J(gt,ht.cfg.norm==="RMSNorm"?Wn:sn),Se("Normalization",wt,gt,0,0,.4,6.2,7.1),Se("Normalization",wt,gt+3.42,0,0,.4,6.2,7.1),Se("Residual",wt,gt+1.7,0,0,2.94,.82,6.3),Se("Attention",wt,gt+1.7,-2.38,0,2.94,.88,6.3,0,et-1,"KV cache"),Se("Attention",wt,gt+1.87,1.98,3.55,1.55,1.55,.14,0,et-1,"Mask");for(let qt=0;qt<4;qt++){let Ot=gt+.55+qt*.72;Se("Attention",wt,Ot,3.43,0,.7,5.92,6.3,qt,et-1,"Head "+(qt+1))}J(gt+3.42,N);for(let qt=0;qt<3;qt++){let Ot=[ct.at(-1).Q,ct.at(-1).K,ct.at(-1).V][qt],Ft=-.57-qt*.36;Ot.forEach((se,re)=>{let De=gt+.8+re*.64;ue(De,Ft,0,.55,.28,6.4,Ye),se.forEach((Je,pe)=>we(De-.18+pe*.12,Ft,3.22,.095,.2,.04,new ot(Mi[re]).multiplyScalar(.5+.4*Math.tanh(Je))))})}let jt=ct[0].latent?1:ht.groups,{depth:Kt,pitch:ce}=Mh(kt);for(let qt=0;qt<jt;qt++){let Ot=gt+1.7+.64*(qt-(jt-1)/2),Ft=3.67+Kt+(kt.pages.length>1?.15:0);for(let se of[-1,1])ue(Ot+se*.283,-2.47,3.67+Kt*.5,.038,1.31,Kt+.06,Ye),He(Ot+se*.237,-2.97,Ft+.062,-7,ce,wt,sn)}ue(gt+1.7,-2.3,3.57,2.88,1.58,.11,Gn);for(let qt of[-1,1])we(gt+1.7+qt*1.42,-2.32,4.12,.04,1.6,.05,Wn);for(let qt=0;qt<3;qt++)Rt(["Q","K","V"][qt],Mi[qt],gt+.29,-.57-qt*.36,3.36,.32,.28);ut.forEach((qt,Ot)=>{qt.heads.forEach(({weights:Ft},se)=>{let re=gt+.55+se*.72,De=Mi[se];Ue(re,.62,Q(Ot),.087,De),Zt(Je=>Bt(re,.62+.005*Je,Q(Ot)),1,.032,new ot(De).multiplyScalar(.43),{l:wt,head:se,stem:!0}),He(re,.62,Q(Ot),6,0,.33,De,1+wt*4+se,Ot),Ft.forEach((Je,pe)=>{if(!Je)return;let en=wm(re,Q(pe),Q(Ot));oe.register("self",wt,se,Ot,pe,Je,De,en);let Re=new ot(De).multiplyScalar(.13+1.37*Je);Ot!==pe&&He(re,.62,Q(pe),1,Q(Ot),.4+Je*.52,De,1+wt*4+se,Ot,pe);let Te=Ot===pe?16:et>9?14:28;Zt(Ot===pe?en:Fe=>en(Fe+.075*Zf(2*Z8*Fe)),Te,.019+.074*Je,Re,{section:"Attention",l:wt,head:se,token:Ot,key:pe,caption:"Head "+(se+1)+" \xB7 "+ht.tokens[Ot]+" \u2192 "+ht.tokens[pe]+" \xB7 "+(Je*100).toFixed(2)+"%"})})});for(let Ft=0;Ft<(ht.cfg.attention==="MLA"?1:ht.groups);Ft++){let se=ct[Ot].latent||ct[Ot].K[Ft],re=gt+1.7+.64*(Ft-(jt-1)/2),De=Math.floor(Ot/kt.pageSize),Je=3.67+Kt/2+De%2*.15,pe=-2.97+Ot*ce,en=Je+Kt/2+.012;ue(re,pe,Je,.51,ce*.82,Kt,Ye);let Re=(Te,Ke,Fe,Ne)=>we(re+Te,pe,en,Ke,ce*.593,.023,new ot(Ne).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...Fe)/2)));ct[Ot].latent?Re(0,.411,se,j):(Re(-.109,.19,se,"#50d3ff"),Re(.109,.19,ct[Ot].V[Ft],"#c787ff")),Ot<ht.reuse&&we(re,pe,en+.017,.023,ce*.706,.018,sn),Se("KV cache",wt,re,pe,en,.507,ce*.994,.053,ct[Ot].latent?0:Ft*4/ht.groups,Ot,(ct[Ot].latent?"Latent":"KV "+(Ft+1))+" \xB7 T"+(Ot+1)+" \xB7 P"+(De+1)+(Ot<ht.reuse?" \xB7 Reused":"")),ht.cfg.layout==="Paged"&&Ot%4===0&&we(re,pe-ce*.51,Je,.56,.028,Kt+.04,Mi[De]),ue(re,-2.38,Q(Ot),.53,Kt,Math.min(.78,4.9/et),Gn),se.forEach((Te,Ke)=>we(re-.27,-2.38+(Ke-1.5)*Kt*.22,Q(Ot),.03,.055,Math.min(.65,4.2/et),new ot(Wn).multiplyScalar(.6+.35*Math.tanh(Te))))}});for(let qt=0;qt<4;qt++)cn(gt+.55+qt*.72,1,0,5,Mi[qt])});let Nt=[];ht.encoder&&(oe.source=q3(ht,{register:oe.register,sourcePipes:oe.sourcePipes=[],boxes:K,chambers:Nt,V:Bt,frames:U,orb:Ue,glass:st,box:ue,led:we,glow:cn,line:At,path:Zt,plaque:Rt,zone:Se,seed:He,colors:Mi})),$t.add(H2(ht,F,i?D:null,{pipes:oe.pipes,all:Nt,V:Bt,box:ue,led:we,plaque:Rt,zone:Se,glow:cn,path:Zt,seed:He})),oe.readout=L2(ht),K.push(Lm(ht)),F3(ht,{V:Bt,box:ue,led:we,base:St,arch:J,glow:cn,path:Zt,plaque:Rt,seed:He,zone:Se,facadeGlass:L}),P2(ue,st);for(let{geo:ut,mat:ct,items:kt}of Ae.values()){if(i&&(ct===I||ct===V)){let gt=new me,jt=[],Kt=[],ce=[],qt=[],Ot=[],Ft=[],se=Bt(),re=Bt(),De=new le;for(let[pe,en]of kt){let Re=Kt.length/3;if(De.getNormalMatrix(pe),ut===C){let Te=pe.elements,Ke=new Me().setFromCenterAndSize(Bt(Te[12],Te[13],Te[14]),Bt(Te[0],Te[5],Te[10]));jt.push({bounds:Ke,offset:Ft.length,plane:-1})}if(ct===V&&ut===C){let Te=[pe.elements[0],pe.elements[5],pe.elements[10]],Ke=Math.min(...Te);if(Ke<=.06){let Fe=Te.indexOf(Ke)*8;jt.at(-1).plane=Fe/8;for(let Ne=Fe;Ne<Fe+8;Ne++)Kt.push(...se.fromBufferAttribute(ut.attributes.position,Ne).applyMatrix4(pe).toArray()),Ot.push(en.r,en.g,en.b);for(let Ne=0;Ne<12;Ne++)Ft.push(ut.index.array[Fe*1.5+Ne]-Fe+Re);continue}}for(let Te=0;Te<ut.attributes.position.count;Te++){if(se.fromBufferAttribute(ut.attributes.position,Te),ct===I){let Ke=pe.elements,Fe=Ke[0],Ne=Ke[5],zs=Ke[10];Te<8?qt.push(se.z*zs,se.y*Ne,zs*.5,Ne*.5):Te<16?qt.push(se.x*Fe,se.z*zs,Fe*.5,zs*.5):qt.push(se.x*Fe,se.y*Ne,Fe*.5,Ne*.5)}Kt.push(...se.applyMatrix4(pe).toArray()),Ot.push(en.r,en.g,en.b),ct===I&&ce.push(...re.fromBufferAttribute(ut.attributes.normal,Te).applyNormalMatrix(De).toArray())}if(ut.index)for(let Te of ut.index.array)Ft.push(Te+Re)}let Je=ct===V?vt.append(Kt,Ot,Ft):null;Ft.length&&gt.setIndex(Ft);for(let[pe,en,Re]of[["position",Kt,3],["normal",Je?.normalData??ce,3],["section",qt,4],["color",Ot,3]])en.length&&gt.setAttribute(pe,new ee(en,Re));jt.length&&D.push(D3(gt,jt,Je?.clip)),$t.add(new ge(gt,ct===V?q:I));continue}let wt=new Ks(ut,ct,kt.length);kt.forEach(([gt,jt],Kt)=>{wt.setMatrixAt(Kt,gt),wt.setColorAt(Kt,jt)}),ct===st&&(wt.renderOrder=3),$t.add(wt)}$t.add(Dt.finish(),U.finish(i?D:null),B.finish(i?D:null),Tt.build(ht)),mt.load(Jt,ht.tokens.length,ht.encoder,ht.layers[0].store,oe),yt.load(ht)}let Pt=new Za,It=new Ks(new Bo(.122),new Nr({emissive:528937,shininess:16,specular:1316642}),256),te=new ge(new Bo(.235),new ji({color:16777215,wireframe:!0}));te.visible=!1;let X,vt,Et=[];function Gt(ht,Jt){X=s3(ht,Jt,l,mt);let oe=new Set;ht.forEach(({point:ye,stage:Ee,bank:He,rack:Se},Ae)=>{let[qe,an,ue]=ye,we=Jt[Ee][2];It.setMatrixAt(Ae,new de().makeTranslation(qe,an,ue)),It.setColorAt(Ae,new ot(we).multiplyScalar(.58));let cn=Ee+"/"+He;oe.has(cn)||(Et.push({rack:Se,stage:Ee,color:we}),oe.add(cn))}),i?vt=G2(It,ht.length):l.add(It),l.add(te)}function Mt(ht,Jt){c.updateMatrixWorld(),Pt.setFromCamera({x:ht/innerWidth*2-1,y:1-Jt/innerHeight*2},c);let oe=mt.pick(Pt.ray);if(oe)return oe;let ye=yt.pick(Pt.ray);if(ye)return ye;let Ee=X.pick(Pt.ray);if(Ee)return Ee;let He=Pt.ray.direction.dot(c.getWorldDirection(Bt()));Pt.near=c.near/He,Pt.far=c.far/He;let Se=Pt.intersectObject(It,!1)[0];if(Se)return{entry:Se.instanceId};let Ae=1/0,qe=null,an=Bt(),ue=[0,1,2].map(Ue=>{let Ye=Pt.ray.clone();return Ye.origin.y-=it.getComponent(Ue),Ye}),we=new Set;for(let Ue of K){let Ye=Ue.caption.startsWith("Head "),Gn=Ye?ue[Ue.l]:Pt.ray;if(!Gn.intersectBox(Ue.box,an))continue;let sn=Ue.contact?Ue.contact(Gn):an.distanceTo(Gn.origin);if(!(sn<Pt.near||sn>Pt.far)){if(Ye){if(Math.floor((W.x-1)/4)===Ue.l&&W.x!==Ue.l*4+Ue.head+1)continue;we.add(Ue.l)}if(sn<Ae){let Wn=Ue.resolve?Ue.resolve(an):Ue.caption==="Mask"?Tt.cellAt(Ue.l,an):Ue;if(!Wn)continue;Ae=sn,qe=Wn}}}let cn=qe?.caption.startsWith("Head ")?1/0:Ae;for(let Ue of we){let Ye=B.intersect(ue[Ue],Pt.near,Pt.far,cn,Ue);Ye&&(qe=Ye,cn=Ye.d)}return B.crossHit(Pt.ray,Pt.near,Pt.far,cn)??qe}let pt;function Qt(ht){ht!==pt&&mt.refresh(),pt=ht,X.mark(ht),ht&&te.position.set(...ht.point)}let ie;function Ve(ht=-1,Jt=!1){let oe=Bt();ht>=0&&oe.setComponent(ht,s0(innerWidth/innerHeight<.76)),Jt||matchMedia("(prefers-reduced-motion: reduce)").matches?(ie=null,it.copy(oe),mt.refresh()):oe.equals(ie?.destination||it)||(ie={start:performance.now(),from:it.clone(),destination:oe})}function Le(ht,Jt,oe,ye,Ee){if(ie){let Ae=_e.smoothstep(ht-ie.start,0,1100);it.lerpVectors(ie.from,ie.destination,Ae),mt.refresh(),Ae>=1&&(ie=null)}if(m){let Ae=(ht-m.start)/1200;m.sample(Ae,c.position,h.target),Ae>=1&&(m=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=ht+160);let Ae=ht<a&&v==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(ht,Ae&&!p)&&(s=!0,mt.quality(.58))}let He=Math.hypot(c.position.y,c.position.z);st.uniforms.brightness.value=.019+.054*_e.smoothstep(He,1,9),yt.animate(ht);let Se=X.tick(c,ht);te.visible=!!pt&&!Se,mt.render(ht,Jt,oe,Z,w(),s,ye,Ee,p),p=!1}return{interrupt(){m=null},scope(ht){$.value!==ht&&($.value=ht,mt.refresh())},locate:s2(l,mt),gates:yt.set,subject:yt.subject,selectSource:yt.source,selectChannel(ht=-1,Jt=-1,oe=-1){xt.t=ht,xt.d=Jt,yt.channel(ht,Jt,oe)},cell:Ct,expand:Ve,selectEdge(ht=-1,Jt=-1,oe=-1,ye=-1){let Ee=ht<0||Jt<0?0:ht*4+Jt+1;W.x===Ee&&W.y===oe&&W.z===ye||(W.set(Ee,oe,ye),yt.edge(),mt.refresh())},compose:b,outline:bt,install:Gt,dock(ht,Jt){X.show(ht,Jt)},pick:Mt,highlight:Qt,frame:Le,build:ne,fly:R,resize(){E(),mt.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:mt.release,delayView(ht){for(let Jt of[m,ie,A])Jt&&(Jt.start+=ht);yt.delay(ht),X.delay(ht)},recover(){mt.restore(),E()},quality(ht){v=ht,mt.quality(ht==="Cinematic"?1:ht==="Performance"?.54:s?.58:1,ht==="Auto"),E()}}}function ag(n,t){let e=new Set,i=0,s=[],r=0,o=(p,v,y)=>Math.min(y,Math.max(v,p)),a=p=>p.target.matches("input,select,textarea");function l(p,v){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;v&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+v,0,y.options.length-1),y.dispatchEvent(new Event("change")));let _=[...h.querySelectorAll("#flowCells button")],M=_.findIndex(A=>A.getAttribute("aria-pressed")==="true"),S=_[o(M+p,0,_.length-1)];if(S){p&&S.click(),S.focus({preventScroll:!0});let A=S.getBoundingClientRect();(A.top<h.querySelector(".row").getBoundingClientRect().bottom||A.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let v=p.key.toLowerCase();if(v==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(v.startsWith("arrow")&&p.target.closest("#signal")&&l(+(v==="arrowright")-+(v==="arrowleft"),+(v==="arrowdown")-+(v==="arrowup"))){p.preventDefault();return}(v.startsWith("arrow")||"wasdqe".split("").includes(v))&&(p.preventDefault(),e.add(v)),!p.repeat&&(v==="home"&&t.home(),v==="i"&&t.inspect(),v==="t"&&t.tour(),(v==="["||v==="]")&&t.step(v==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let v=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-v.left)/v.width,0,1),_=o((p.clientY-v.top)/v.height,0,1),M=c.classList.contains("pair"),S=M?_<.37?"encoder":_<.6?"cross":null:null;t.jump(y*32-16,(M?_*2-1:_)*10-5,S)};let{camera:u,controls:d}=n,g=new ki,x=document.getElementById("snapshot");function m(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(L=>L.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let I=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(I){let L=[...x.querySelectorAll("button,input:not(:disabled)")];L[(L.indexOf(document.activeElement)+L.length+I)%L.length]?.focus()}s=P,i=p;return}let v=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),_=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,M=P=>Number(e.has(P)),S=M("d")-M("a")+_(0),A=M("w")-M("s")-_(1),T=M("e")-M("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),b=M("arrowright")-M("arrowleft")+_(2),w=M("arrowdown")-M("arrowup")+_(3);if(y){let P=y.buttons.map(L=>L.pressed),I=L=>P[L]&&!s[L];if(I(8))t.focus();else if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!h.hidden&&h.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let L=Array.from(h.querySelectorAll(".result")),U=L.indexOf(document.activeElement),F=I(0)?Math.max(U,0):U<0?0:o(U+(I(12)?-1:1),0,L.length-1);I(0)?L[F]?.click():L[F]?.focus()}}else{if(h.hidden){let L=Number(I(15))-Number(I(14)),U=Number(I(12))-Number(I(13));(L||U)&&t.tile(L,U)}if(!h.hidden){if(h.querySelector("#packetLane")){let L=Number(I(15))-Number(I(14)),U=Number(I(13))-Number(I(12));(L||U)&&l(L,U)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*v*415;h.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)}if(I(0)){let L=h.hidden?null:h.querySelector("#source-record");L?(L.open=!L.open,L.open&&L.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=P}else s=[];if(S||A||T||b||w){n.interrupt();let P=Bt(S,T,-A).applyQuaternion(u.quaternion).multiplyScalar(v*7);d.target.add(P),u.position.add(P),(b||w)&&(g.setFromVector3(u.position.clone().sub(d.target)),g.theta-=b*v*1.55,g.phi=o(g.phi+w*v*1.55,.025,Math.PI-.025),u.position.setFromSpherical(g).add(d.target)),d.update()}let E=!!(S||A||T||b||w);if(document.body.classList.contains("riding")||!h.hidden)return E;let R=d.target;r=Math.atan2(u.position.x-R.x,u.position.z-R.z)*180/Math.PI;let C="translate("+o(80+R.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+R.z*(25/11):25+R.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==C&&f.setAttribute("transform",C),E}return m}function cg(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?y0(n,!0):[],l=y0(n),c=[...a,...l],h=[],f=0;function u(g,x,m,p,v,y,_){let M=c.slice(f,f+p);f+=p;let S=c[f];h.push({stage:g,title:x,caption:m,block:v,view:y,key:_,operations:M,next:S?.source===M.at(-1).source?S:null})}let d=g=>(100*g).toFixed(2)+"%";if(o){u(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let g=0;g<3;g++){let x=o.tokens.length-1,m=Hi(n,!1,g,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+d(m.weights[x])+" of its attention.";u(0,"Encoder block "+(g+1),p+(g===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),g===2?9:8,g+1,"encoder",x)}}u(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),u(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let g=0;g<3;g++){let x=g+1,m=r[g].rows.at(-1),p=r[g].cache.at(-1).pre,v=m.heads[0],y=v.weights.indexOf(Math.max(...v.weights));if(u(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),u(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[g].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),u(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+d(v.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),u(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+m.selfResidual[0].toFixed(3)+".",1,x),o){let _=Hi(n,!0,g,-1,0);u(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(_.k+1)+" a weight of "+d(_.weights[_.k])+". Add the projected value mixture to the stream.",3,x,"cross",_.k)}u(7,e.mlp==="MoE"?"Route to expert "+(m.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(u(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+d(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(g=>[2,3,4,5,6].includes(g.stage)&&(!g.block||g.block===1)):t==="Generation"?h.filter(g=>[1,5,7,8].includes(g.stage)&&(!g.block||g.block===3)):h}function da(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function lg({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,u=0,d=!1,g=!1,x,m,p,v=0;function y(){!g||!l||(l.cancel(),l.paused&&l.resume())}function _(){if(!g||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function M(){if(!c.length)return;let P=performance.now();if(m)return C(!0);d?(f=P-v,d=!1,g&&l.paused?l.resume():_()):(d=!0,g&&l.speaking&&l.pause()),a("pause").textContent=d?"Play":"Pause"}function S(P){if(P>=c.length){let L=c.at(-1).stage===8;A(),L&&s();return}y(),h=Math.max(0,P);let I=c[h];a("story").textContent=I.caption,a("storytitle").textContent=I.title,a("counter").textContent=h+1+" / "+c.length+(I.block?" \xB7 Block "+I.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",u=Math.max(6800,I.caption.split(" ").length*375),f=performance.now(),v=0,b(da(I,0).step),t(I),d||_()}function A(){c.length&&(y(),m&&R(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function T(){e(),c=cg(n(),a("route").value),p=c.flatMap(P=>P.operations),d=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=d?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function b(P){if(x===P)return;x=P;let L=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let U=a("traceValues");U.replaceChildren();for(let F of L){let z=document.createElement("i");z.style.backgroundColor=F<0?"#ff558e":"#50f9d7",z.style.opacity=.26+.74*Math.abs(Math.tanh(F)),z.style.height=(.38+.62*Math.abs(Math.tanh(F)))*100+"%",U.append(z)}}function w(){if(c.length){if(m)return C(!0);d||M(),a("narrator").inert=!0,m=r(E,()=>C(!0)),t(c[h]),m(da(c[h],v/u),p,n())}}function E(P){let I=da(c[h],v/u).step,L=p[p.indexOf(I)+P];if(!L)return;let U=c.findIndex(V=>V.operations.includes(L));U!==h&&S(U);let F=c[h].operations;v=(F.indexOf(L)+.35)*u/F.length;let z=da(c[h],v/u);b(z.step),m(z,p,n())}function R(){m=null,o(),a("narrator").inert=!1}function C(P=!1){m&&(R(),t(c[h]),P&&M(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=w,a("route").onchange=T,a("tour").hidden=!1,a("tour").onclick=()=>c.length?A():T(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=M,a("voice").hidden=!l,a("voice").onclick=()=>{g&&y(),g=!g,a("voice").setAttribute("aria-pressed",g),g&&_()},{end:A,pause:M,paused:()=>d,active:()=>c.length>0,reading:()=>!!m,inspect:w,back:C,step:P=>m?E(P):S(h+P),refocus(){t(c[h]),m?.highlight?.()},delay(P){c.length&&!d&&(f+=P)},tick(P){if(!c.length||(P-f>=u&&!d&&(!g||!l?.speaking)&&S(h+1),!c.length))return null;d||(v=Math.max(0,Math.min(u,P-f)));let I=v/u,L=da(c[h],I);b(L.step);let U="scaleX("+I+")";return a("stopProgress").style.transform!==U&&(a("stopProgress").style.transform=U),L}}}var j8=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),dr=n=>'<span data-n="'+n+'" title="'+n+'">'+j8(n)+"</span>";function jf(n,t,e,i,s,r){let o=Jo(n,t,e,i,r),a=o.terms[s]||o.terms[o.best],l="Q"+(o.q+1)+" \xD7 K"+(a.k+1),c=(f,u)=>'<div class="score-strip"><b>'+f+"</b>"+u.map(dr).join("")+"</div>",h=o.terms.map(f=>{let u="K"+(f.k+1),d=u+" \xB7 "+(f.mask||"exp = "+f.exp+" \xB7 weight = "+f.weight);return'<button type="button" data-key="'+f.k+'" aria-pressed="'+(f===a)+'" aria-label="'+d+'" title="'+d+'" style="--strength:'+100*f.exp+'%" class="'+(f.mask?"disabled-key":"")+'">'+u+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+l+'</dt><dd id="scoreNote">'+c("Q\xB7K",a.products)+'<div class="scale-step">Sum '+dr(a.dot)+" \xF7 \u221A"+o.Q.length+" = "+dr(a.raw)+"</div>"+(a.mask?'<div class="mask-step">'+a.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+dr(o.max)+" \u2192 "+dr(a.shift)+'</div><div class="exp-keys">'+h+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.</div><div class="scale-step">exp '+dr(a.exp)+" \xF7 sum "+dr(o.sum)+"<br>Weight "+dr(a.weight)+" \xB7 "+(a.weight*100).toFixed(3)+"%</div>"+c("V",a.V)+c("wV",a.contribution)+c("\u03A3 wV",o.value)+"</dd>"}function hg(n,t,e,i,s){let r=d0(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=rf(r*2,e,s),c=M=>M.toFixed(6),h=Array.from({length:r},(M,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),f=(M,S,A)=>'<dd title="'+A.join(" ")+'"><b>'+M+"</b> "+S+"</dd>",u=s*2,d=M=>M.slice(u,u+2),g=M=>M.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+u+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+f("cos \u03B8 / sin \u03B8",g([l,a]),[l,a]);if(r===8){let M=d(n.embeddings[e]),S=d(n.offsets[e]),A=d(n.input[e]);return x+f("Input pair",g(M),M)+f("Add sin \u03B8 and cos \u03B8",g(S),S)+f("Block input",g(A),A)}let m=n.layers[t],p=m.rows[e].heads[i],v=p.group,y=m.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let _=(M,S,A)=>{let[T,b]=d(S),w=[T*l-b*a,T*a+b*l],E=d(A).map((R,C)=>R-w[C]);return f(M,g([T,b])+" \u2192 "+g(w),[T,b,...w])+(M[0]==="K"&&!y.latent?f("Cache error",g(E),E):"")};return x+=_("Query H"+(i+1),y.q0[i],y.Q[i])+_("Key G"+(v+1),y.k0[v],y.K[v]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var ug=n=>n.toFixed(4),Jf=n=>(n>0?"+":"")+ug(n);function dg(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=Uf(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((f,u)=>{let d="Neuron "+(u+1)+" \xB7 "+f,g=Math.abs(f)/Math.max(a,1e-12);return'<button type="button" title="'+d+'" aria-label="'+d+'" aria-pressed="'+(e===u)+'" class="'+(f<0?"negative":"positive")+'" style="--column:'+g+'"><i></i><span>'+(u+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+Jf(r)+'</span><strong title="'+o+'">Net '+ug(o)+'</strong><span title="'+s+'">'+Jf(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+Jf(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var fe=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Wt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+fe(i)+"</span>").join("")+"</dd>"}function ho(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+fe(t.mean)+" \xB7 \u03C3\xB2 "+fe(t.variance)+" \xB7 RMS "+fe(t.rms)+"</dd>"+Wt("Normalized",t.output)}function fg(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let u="Encoder MLP",d="Source input",g=G=>G===u||G===d;r===d&&!n.encoder&&(r="Input",o=o?.channel??0),r===u&&!n.encoder&&(r="Feed-forward");let x=G=>G==="Feed-forward"||G===u,m=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[d,"Encoder",u,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let p=(G,tt,it)=>{let W=document.getElementById(G);return tt.forEach($=>W.add(new Option($))),W.selectedIndex=it,W.onchange=()=>{o=-1,st()},W},v=p("layer",["Block 1","Block 2","Block 3"],e),y=p("token",n.tokens.map((G,tt)=>tt+1+" \xB7 "+G),i),_=p("head",["Head 1","Head 2","Head 3","Head 4"],s),M=p("section",m,Math.max(0,m.indexOf(r))),S=n.encoder?.tokens||[],A=S.length-1,T=G=>S[G]!==void 0?G:A,b=p("originKey",S.map((G,tt)=>"Key "+(tt+1)+" \xB7 "+G),T(o?.key)),w=p("sourceToken",(n.encoder?.tokens||[]).map((G,tt)=>"Source "+(tt+1)+" \xB7 "+G),T(r==="Encoder"||g(r)?o?.query:o?.key)),E=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let R=p("candidate",n.ranking.map(G=>G.token+" \xB7 "+(100*G.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),C=n.layers[0].store.width,P=r==="Quantization"?o:null,I=p("scalar",["Largest absolute error",...Array.from({length:C},(G,tt)=>n.cfg.attention==="MLA"?"Latent "+(tt+1):(tt<C/2?"Key ":"Value ")+(tt%(C/2)+1))],Math.min(C,(P?.scalar??-1)+1)),L=P?.bit??-1;r==="Quantization"&&(o=-1);let U=x(r),F=U?o?.index??(o>=32?o-32:0):0,z=p("neuron",Array.from({length:32},(G,tt)=>"Neuron "+(tt+1)),U?o?.neuron??(o>=0&&o<32?o:ph(r===u?n.encoder.layers[e].rows[w.selectedIndex]:n.layers[e].rows[i],o>=32?F:-1)):0),V=p("channel",Array.from({length:16},(G,tt)=>"Channel "+(tt+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):r==="Output"||r===d?o?.channel??0:r==="Cross-attention"?E:F);(["Output","Input","Normalization","Residual",d].includes(r)||U)&&(o=-1);let q=o?.rotor??0;function st(){R.hidden=M.value!=="Output",l(M.value==="Output"?R.selectedIndex:-1,V.selectedIndex),v.disabled=["Output","Training"].includes(M.value),v.disabled&&(v.selectedIndex=2,y.selectedIndex=n.tokens.length-1),b.hidden=M.value!=="Encoder",w.setAttribute("aria-label",M.value==="Encoder"?"Encoder query":g(M.value)?"Source token":"Source key"),w.hidden=![d,"Encoder",u,"Cross-attention"].includes(M.value),y.hidden=_.hidden=g(M.value),y.disabled=M.value==="Encoder"||g(M.value)||v.disabled,_.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(M.value);let G=y.selectedIndex,tt=_.selectedIndex,it=v.selectedIndex;I.hidden=M.value!=="Quantization",z.hidden=!x(M.value),V.hidden=z.hidden&&!["Input","Normalization","Residual","Output",d,"Cross-attention"].includes(M.value),M.value==="Quantization"?(L>=n.layers[it].store.bits&&(L=-1),c(it,G,I.selectedIndex-1,L,M.value)):M.value==="KV cache"?c(it,G,tt,-1,M.value):V.hidden?c():c(it,G,V.selectedIndex,z.hidden?-1:z.selectedIndex,M.value);let{cache:W,rows:$}=n.layers[it],ft=$[G],{pre:mt,Q:Tt}=W[G],yt=ft.heads[tt],$t=it?n.layers[it-1].rows[G].output:n.input[G],B=n.cfg.norm,Zt=()=>{if(W[G].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let K=ft.heads.flatMap((Y,lt)=>Y.group===yt.group?["H"+(lt+1)]:[]);return"Head "+(tt+1)+" reads KV group "+(yt.group+1)+(K.length===1?" exclusively":", shared by "+K.join(" + "))+"."},At="";switch(M.value){case"Encoder":case"Cross-attention":{let K=M.value==="Cross-attention",Y=K?G:w.selectedIndex,lt=K?w.selectedIndex:b.selectedIndex,Lt=Hi(n,K,it,Y,tt,lt),Vt=Lt.weights[lt],O=Lt.scores[lt],D=Lt.weights.reduce((Z,nt)=>Z+nt,0);if(f(K,it,Y,tt,lt),At='<dt id="sourceRead">H'+(tt+1)+" \xB7 Q"+(Y+1)+" \u2192 K"+(lt+1)+" \xB7 "+(100*Vt).toFixed(3)+"%</dt><dd>"+(K?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(Lt.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Wt(K?"Decoder Q":"Source query",Lt.Q)+Wt("Encoder K",Lt.K)+Wt("Encoder V",Lt.V)+Wt("Products / \u221A4",Lt.scaled)+Wt("QK\u1D40 / \u221A4",Lt.scores,lt)+"<dt>Score = "+fe(O)+" \xB7 softmax sum = "+fe(D)+"</dt>"+Wt(K?"Weights over source":"Bidirectional weights",Lt.weights,lt)+Wt("Weighted V from K"+(lt+1),Lt.contribution)+Wt("Value mixture",Lt.value)+jf(n,it,tt,Y,lt,M.value),K){let Z=V.selectedIndex,nt=n.encoder.layers.at(-1).rows[lt].output,dt=Yr(nt,B),rt=B==="LayerNorm",Yt=rt?dt.mean:0,bt=Math.sqrt((rt?dt.variance:dt.rms**2)+1e-5);At="<dt>Memory K"+(lt+1)+" \xB7 "+B+" \xB7 C"+(Z+1)+'</dt><dd id="memoryEquation">('+fe(nt[Z])+" \u2212 "+fe(Yt)+") / "+fe(bt)+" = "+fe(dt.output[Z])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+At,At+=Wt("Source memory at K"+(lt+1),n.encoder.context[lt],Z)+Wt("Last encoder output",nt,Z)+ho("Final source "+B,dt)+ho(B+" before cross-attention",ft.cross.pre)+Wt("Cross update",ft.cross.update)+Wt("Residual",ft.residual)}else{let Z=n.encoder.layers[it],nt=Z.rows[Y];At+=Wt("Source embedding",n.encoder.embeddings[Y])+Wt("Position offset",n.encoder.offsets[Y])+Wt("Encoder input",n.encoder.input[Y])+ho(B+" before source attention",Z.cache[Y].pre)+Wt("After attention",nt.residual)+ho(B+" before source MLP",nt.post)+Wt("SiLU(gate) \u2299 up",nt.product)+Wt("MLP update",nt.down)+Wt("Block output",nt.output)+Wt("Final source memory",n.encoder.context[Y])}break}case"Position":{At="<dt>"+n.cfg.position+" \xB7 position "+G+"</dt>",At+=hg(n,it,G,tt,q),n.cfg.position==="RoPE"?At+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Wt("Pair angles \xB7 radians",ni(4,G))+Wt("Q before rotation",W[G].q0[tt])+Wt("Q after rotation",Tt[tt])+Wt("K before rotation",W[G].k0[yt.group])+Wt(W[G].latent?"K after reconstruction and rotation":"K after storage",W[G].K[yt.group]):At+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Wt("Token embedding",n.embeddings[G])+Wt("Position offset",n.offsets[G])+Wt("Embedding + offset",n.input[G]);break}case d:case"Input":{let K=M.value===d,Y=K?n.encoder:n,lt=K?w.selectedIndex:y.selectedIndex,Lt=it?Y.layers[it-1].rows[lt].output:Y.input[lt],Vt=V.selectedIndex,O=Math.max(0,Y.tokenCount-Y.tokens.length),D=Y.embeddings[lt][Vt],Z=Y.offsets[lt][Vt];At="<dt>"+(Y.tokenCount?(K?"Source ":"Token ")+(O+lt+1)+" of "+Y.tokenCount+(O?" \xB7 "+O+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+lt+" \xB7 Channel "+(Vt+1)+'</dd><dd id="lookup">E '+D.toFixed(6)+" + P ("+Z.toFixed(6)+") = "+Y.input[lt][Vt].toFixed(6)+"</dd><dd>"+(Y.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":Y.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Wt("Token embedding E",Y.embeddings[lt],Vt)+Wt("Position offset P",Y.offsets[lt],Vt)+Wt("Embedding input \xB7 "+Y.cfg.position,Y.input[lt],Vt)+Wt("Block input",Lt,Vt)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(Y.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let K=V.selectedIndex,Y=B==="LayerNorm"?mt.mean:0,lt=Math.sqrt((B==="LayerNorm"?mt.variance:mt.rms*mt.rms)+1e-5);At="<dt>"+B+" \xB7 channel "+(K+1)+"</dt><dd id='normEquation'>("+fe($t[K])+" \u2212 "+fe(Y)+") / "+fe(lt)+" = "+fe(mt.output[K])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Wt("Pre-attention input",$t)+ho("Pre-attention \xB7 "+B,mt)+ho("Pre-MLP \xB7 "+B,ft.post);break}case"Training":At=b2(n,Wt);break;case"Quantization":{let K=n.layers[it],{store:Y}=K,{d:lt,binary:Lt,raw:Vt,packet:O,pageByte:D,name:Z,maximum:nt,rmse:dt,errors:rt,reference:Yt}=ch(K,G,I.selectedIndex-1),bt=xt=>xt.toPrecision(7),Xt=L<0?"Choose a bit to trace it.":oa(Y,L)+" \xB7 bit "+(Y.bits-1-L)+" = "+Lt[L],Ht=lt%2?"upper":"lower";At="<dt>"+(Y.precision==="FP8"?"FP8 \xB7 E4M3FN":Y.precision)+" \xB7 "+Z+'</dt><dd id="quantEquation">Before storage '+bt(Yt[lt])+"<br>"+(Y.header?(Y.precision==="FP8"?ah(O.codes[lt]):O.codes[lt])+" \xD7 "+bt(O.scale)+" = ":"Stored ")+bt(O.values[lt])+"<br>Signed error "+bt(rt[lt])+'</dd><dd id="bits" data-bit="'+L+'">'+[...Lt].map((xt,Ct)=>'<button data-kind="'+oa(Y,Ct)+'" aria-pressed="'+(L===Ct)+'" aria-label="'+oa(Y,Ct)+" bit "+(Y.bits-1-Ct)+" equals "+xt+'">'+xt+"</button>").join("")+'</dd><dd id="bitDetail">'+Xt+"<br>Page "+(1+Math.floor(G/Y.pageSize))+" \xB7 byte offset "+D+(Y.bits===4?" \xB7 "+Ht+" half of 0x"+Vt.toString(16).padStart(2,"0"):Y.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+bt(nt)+" \xB7 RMS error "+bt(dt)+" over "+Yt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Wt("Before storage",Yt,lt)+Wt("After storage",O.values,lt)+Wt("Signed errors",rt,lt);break}case"KV cache":{let K=n.layers[it].store,Y=a0(K,G);At="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(G/K.pageSize))+" of "+K.pages.length+" \xB7 slot "+(G%K.pageSize+1)+" of "+K.pageSize+"<br>"+K.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+K.count+" / "+K.pageSize*K.pages.length+" slots \xB7 "+K.count*K.stride+" B used \xB7 "+(K.bytes-K.count*K.stride)+" B padding</dd><dd>"+Zt()+(W[G].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",K.header&&(At+="<dt>Per-token scale</dt><dd>"+Y.scale+"</dd>"+Wt(K.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",Y.codes)),At+=Wt(W[G].latent?"Latent KV":"All keys, then values",Y.values)+Wt("Head key",W[G].K[yt.group])+Wt("Head value",W[G].V[yt.group]);break}case"Attention":{let K=yt.group;At="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(W[G].latent?" \xB7 H"+(tt+1)+" reconstruction":" \xB7 KV group "+(K+1))+"</dt><dd>"+Zt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Wt("Q before RoPE",W[G].q0[tt])+Wt("K before RoPE",W[G].k0[K])+Wt("Rotation angles \xB7 radians",ni(4,G)):"")+Wt("Q \xB7 query",Tt[tt])+Wt("K \xB7 this token",W[G].K[K])+Wt("V \xB7 this token",W[G].V[K])+(W[G].latent?Wt("Latent KV",W[G].latent):"")+Wt("QK\u1D40 / \u221A4",W.map(Y=>Cn(Tt[tt],Y.K[K])/2))+Wt("After mask",yt.scores)+Wt("Softmax weights",yt.weights)+Wt("\u03A3 weight \xD7 V",yt.value)+Wt("Concatenate heads \xB7 project",ft.attention)+jf(n,it,tt,G,o,M.value);break}case"Residual":{let K=V.selectedIndex,Y=(lt,Lt,Vt)=>fe(lt[K])+" + ("+fe(Lt[K])+") = "+fe(Vt[K]);At="<dt>Channel "+(K+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+Y($t,ft.attention,ft.selfResidual)+(ft.cross?"<br>Cross \xB7 "+Y(ft.selfResidual,ft.cross.update,ft.residual):"")+"<br>MLP \xB7 "+Y(ft.residual,ft.down,ft.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Wt("x",$t,K)+Wt("Attention",ft.attention,K)+Wt("x + self-attention",ft.selfResidual,K)+(ft.cross?Wt("Cross update",ft.cross.update,K)+Wt("r after cross-attention",ft.residual,K):"")+Wt("MLP",ft.down,K)+Wt("y = r + MLP",ft.output,K);break}case u:case"Feed-forward":{let K=M.value===u?n.encoder.layers[it].rows[w.selectedIndex]:$[G],Y=z.selectedIndex,lt=V.selectedIndex,Lt=K.downWeights[lt],Vt=Lt.map((Z,nt)=>Z*K.product[nt]),O=K.gate[Y],D=O/(1+Math.exp(-O));At="<dt>"+n.cfg.mlp+" \xB7 neuron "+(Y+1)+" \u2192 channel "+(lt+1)+'</dt><dd id="mlpEquation">SiLU('+fe(O)+") = "+fe(D)+"<br>"+fe(D)+" \xD7 "+fe(K.up[Y])+" = "+fe(K.product[Y])+"<br>\xD7 W\u2193 = "+fe(K.product[Y])+" \xD7 "+fe(Lt[Y])+" = "+fe(Vt[Y])+'<br><span id="routedTerm" title="'+Vt[Y]*K.routing[K.expert]+'">N'+(Y+1)+" \u2192 C"+(lt+1)+" \xB7 "+fe(Vt[Y])+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(Vt[Y]*K.routing[K.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+fe(Cn(Lt,K.product))+" \xD7 "+fe(K.routing[K.expert])+" = "+fe(K.down[lt])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+dg(K,lt,Y,M.value===u)+(K.routing.length>1?Wt("Router \xB7 expert "+(K.expert+1),K.routing,K.expert):"")+Wt("Gate",K.gate,Y)+Wt("Up",K.up,Y)+Wt("SiLU(gate) \u2299 up",K.product,Y)+Wt("Down row \xB7 weights",Lt,Y)+Wt("Terms before routing",Vt,Y)+Wt("Down \xB7 weighted output",K.down,lt);break}case"Output":{let K=V.selectedIndex,{item:Y,weights:lt,products:Lt,state:Vt,shifted:O,total:D,numerator:Z,max:nt}=Cs(n,R.selectedIndex);At="<dt>Unembedding \xB7 "+Y.token+"</dt><dd id='logit'>Logit "+fe(Y.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*Y.p).toFixed(3)+"%</dd><dt>Channel "+(K+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+lt[K]+" \xD7 "+Vt[K]+" = "+Lt[K]+'">'+fe(lt[K])+" \xD7 "+fe(Vt[K])+" = "+fe(Lt[K])+"</dd>"+Wt("W \xD7 final state \xB7 16 terms",Lt,K)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+Z+" / "+D+" = "+Y.p+'">Logit / T \u2212 max = '+fe(Y.logit/n.cfg.temperature)+" \u2212 ("+fe(nt)+") = "+fe(O)+"<br>exp("+fe(O)+") / \u03A3 exp = "+fe(Z)+" / "+fe(D)+"<br>p = "+Y.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(R.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+ho("Final token \xB7 "+B,n.final)+Wt("Unembedding row",lt,K)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((dt,rt)=>'<button class="prob" aria-pressed="'+(rt===R.selectedIndex)+'" style="--p:'+dt.p*100/n.ranking[0].p+'%"><b>'+dt.token+"</b><span>"+fe(dt.logit)+"</span><span>"+(100*dt.p).toFixed(3)+"%</span></button>").join("");break}}M.value==="Attention"?a(it,tt,G,o):a();let Dt=document.getElementById("data");Dt.innerHTML=At,Dt.querySelectorAll("#scoreNote button").forEach((K,Y)=>{K.onclick=()=>{M.value==="Encoder"?b.selectedIndex=Y:M.value==="Cross-attention"?w.selectedIndex=Y:o=Y;let lt=Dt.closest("aside"),Lt=K.getBoundingClientRect().top;st();let Vt=Dt.querySelectorAll("#scoreNote button")[Y];lt.scrollTop+=Vt.getBoundingClientRect().top-Lt,Vt.focus({preventScroll:!0})}});let Rt=Dt.querySelector("#pairPlane");if(Rt&&(Rt.onchange=()=>{q=Rt.selectedIndex,st(),document.getElementById("pairPlane").focus({preventScroll:!0})}),M.value==="Output"){let K=Dt.querySelector(".tensor");K.id="logitTerms",Array.from(K.children).forEach((Y,lt)=>{let Lt=document.createElement("button");Lt.type="button",Lt.setAttribute("aria-label","Channel "+(lt+1)+" \xB7 "+Y.title.split(" ")[1]),Lt.setAttribute("aria-pressed",String(lt===V.selectedIndex)),Y.replaceWith(Lt),Lt.append(Y),Lt.onclick=()=>{let Vt=Lt.getBoundingClientRect().top;V.selectedIndex=lt,st();let O=Dt.querySelector("#logitTerms").children[lt];Dt.closest("aside").scrollTop+=O.getBoundingClientRect().top-Vt,O.focus({preventScroll:!0})}})}if(x(M.value)){let K=()=>Dt.querySelectorAll(".weights32 button");K().forEach((Y,lt)=>Y.onclick=()=>{let Lt=Dt.closest("aside"),Vt=Y.getBoundingClientRect().top;z.selectedIndex=lt,st();let O=K()[lt];Lt.scrollTop+=O.getBoundingClientRect().top-Vt,O.focus({preventScroll:!0})})}if(M.value==="Training"&&Ch(document.getElementById("trainingControls"),n,K=>{let Y=document.activeElement?.id;h(K),st(),Y&&document.getElementById(Y)?.focus({preventScroll:!0})},!0),M.value==="Quantization"&&Dt.querySelectorAll("#bits button").forEach((K,Y)=>K.onclick=()=>{L=Y,st(),Dt.querySelectorAll("#bits button")[Y].focus({preventScroll:!0})}),M.value==="Output"&&Dt.querySelectorAll(".prob").forEach((K,Y)=>K.onclick=()=>{R.selectedIndex=Y,st(),R.closest("aside").scrollTop=0}),M.value==="Attention"){let K=document.createElement("div");if(K.className="heat",K.style.setProperty("--n",$.length),$.forEach((Y,lt)=>Y.heads[tt].weights.forEach((Lt,Vt)=>{let O=document.createElement("button");O.style.background=Lt?"rgba(83,242,216,"+(.12+Lt*.88)+")":"#472838",O.title="Query "+(lt+1)+" \u2192 key "+(Vt+1)+" \xB7 "+Lt,O.setAttribute("aria-label",O.title),O.onclick=()=>{y.selectedIndex=lt,o=Vt,st()},lt===G&&(O.style.outline="1px solid white"),lt===G&&Vt===o&&O.classList.add("chosen"),K.append(O)})),Dt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Dt.firstChild.after(K),o>=0){let Y=document.getElementById("edge"),lt=W[o],Lt=Cn(Tt[tt],lt.K[yt.group])/2;Y.textContent="Q"+(G+1)+" \u201C"+n.tokens[G]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+fe(Lt)+(yt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*yt.weights[o]).toFixed(3)+"%",Y.insertAdjacentHTML("afterend",Wt("Selected key",lt.K[yt.group])+Wt("V \xD7 attention weight",lt.V[yt.group].map(Vt=>Vt*yt.weights[o])))}}}st()}var H=n=>document.querySelector(n),J8={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function Mg(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+J8[n.dataset.icon]+'"/></svg>')}Mg();var Zn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],Ei=await m2(n=>{H("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw H("#boot").firstChild.textContent="The station library is incomplete. ",H("#retryScene").hidden=!1,n});H("#boot").firstChild.textContent="Starting WebGL\u2026 ";function $8(){try{return og(H("#world"))}catch(n){throw H("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Pe,sp=_2(),Be={...uh},_t=$8(),Ns=H("#prompt"),rp=Km(Ns),In=T2(_t),mr=zm({flight:op,pause:()=>Ce.active()?Ce.pause():xe!==null&&Us()}),xr=8e3,vn=null,pg="Auto",ks="Auto";function Si(){In.end(),document.body.classList.remove("riding"),H("#ride").setAttribute("aria-pressed","false")}function op(){if(H("#tip").hidden=!0,In.active()){Si(),ke(0);return}rn(),_t.dock(null),wu(),xr=16500,un=-1,H("#headbar").hidden=!0,Qe=!1,wi.load(null),_t.gates(0),H("#gatebar").hidden=!0,_t.expand(),_t.selectEdge(),_t.cell(),In.begin(),document.body.classList.add("riding"),H("#ride").setAttribute("aria-pressed","true")}H("#ride").onclick=op;H("#rowScope").onchange=Pg;for(let n of["mask","attention"]){let t=H("#deck-"+n);t.onchange=()=>{Be[n]=t.value,_n(),H("#phase").textContent=t.value+" active"}}var at,xe=null,ae=0,je=!1,Qe=!1,Sn=null,mn=-1,fa=!1,fo="",Ln,mg,gg,Xi,jn;function xu(){at===mg&&gg===at.ranking&&Ln.duration===xr||(mg=at,gg=at.ranking,Ln=d2(at,xr))}function Sg(n,t=Xi){xe===null||!t||!Ln.steps.includes(t.step)||(vn===null&&Us(),Eu(t.elapsed),Pe&&rn(),jn=mf(kn,ap,Us,n),jn(t,Ln.steps,at))}var yu=1;function Qf(n){return xe===null?0:Math.max(0,((vn??n)-xe)*yu)}function Q8(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=vn??po??performance.now();xe!==null&&(xe=t-Qf(t)/n),yu=n}function ap(n){if(xe===null||Hn)return;vn===null&&Us(),xu();let t=Ln.steps.indexOf(Xi?.step);Eu(Ln.seek(Math.max(0,t)+n)),jn&&jn(Xi,Ln.steps,at)}var wg=Bm(Q8,ap);H("#readout").onclick=()=>Sg();var $e=null,Hn=!1;function Os(){$e=null,Hn=!1,H("#phase").disabled=!0,H("#phase").title=""}function Tg(){$e&&(Hn&&vn===null&&Us(),e2($e,kn,Hn?()=>{rn(),vn!==null&&Us()}:null))}H("#phase").onclick=Tg;function Eg(n=performance.now(),t=!1){let e=fh(at),i=e.token;$e={...e,started:n,elapsed:0,count:at.tokenCount,loop:t,heightScale:at.heightScale,temperature:at.cfg.temperature,cfg:{...at.cfg}},H("#phase").disabled=!1,H("#phase").title="Inspect the random draw",Ns.value=(fo?fo+" ":"")+i,rp.settle();let s=e.p;H("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",H("#readout").textContent=at.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),H("#readout").hidden=!1}var tp;Ns.addEventListener("input",Ag);Ns.addEventListener("compositionend",Ag);function Ag(n){Os(),xe!==null&&Yi(),Ce.active()&&Ce.end(),clearTimeout(tp),n.isComposing||(tp=setTimeout(()=>_n(at),220)),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input"}_t.install(Ei,Zn);function Cg(){if(!H("#bytes"))return;let n=at.layers[0].store;H("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function cp(){let n=H("#leaders");n.replaceChildren(),at.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>_t.outline(i),s.onmouseleave=()=>{H("aside").hidden&&_t.outline()},s.onclick=()=>yr(at,kn,2,at.tokens.length-1,0,"Output",i),n.append(s)}),H("#degree").textContent=Be.temperature.toFixed(2)}H("#heightScale").onchange=n=>{at.heightScale=n.target.value,$e&&($e={...$e,heightScale:at.heightScale}),_t.build(at)};var K0=0;H("#temperature").oninput=n=>{$e&&(Hn&&Yi(),Os(),H("#phase").textContent="Temperature changed",H("#readout").hidden=!0),Be.temperature=Number(n.target.value),at.cfg.temperature=Be.temperature,Object.assign(at,h0(at,Be.temperature)),cp(),cancelAnimationFrame(K0),K0=requestAnimationFrame(()=>{K0=0,_t.build(at)})};function _n(n,t=!1){clearTimeout(tp);let e=Ns.value.trim();if(!at||t&&at.reuse||e!==fo||JSON.stringify(Be)!==JSON.stringify(at.cfg)){Os(),fo=e,cancelAnimationFrame(K0),K0=0;let s=at?.tokens.length;if(at=sp.attach(dh(fo,Be,n)),at.heightScale=H("#heightScale").value,_t.build(at),je&&qi.load(at),Qe&&wi.load(at,tn),mn>=0&&s!==at.tokens.length&&(mn=Math.min(mn,at.tokens.length-1),!Fs&&!In.active()&&Lg(!1)),Sn&&!Fs&&!In.active()&&s!==at.tokens.length&&_u(!1),un>=0&&s!==at.tokens.length&&!Fs){let r=ds;ke(4,!1,Bt(-8+un*7,0,0)),go(r)}}Rg(),cp(),H("#sourceNav").hidden=!at.encoder;let i=H("#mini");i.classList.toggle("pair",!!at.encoder),i.setAttribute("aria-label",at.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),Cg(),Mu(),!H("aside").hidden&&H("#compare")&&Og(),!H("aside").hidden&&H("#layer")&&yr(at,kn,H("#layer").selectedIndex,Math.min(at.tokens.length-1,H("#token").selectedIndex),H("#head").selectedIndex,H("#section").value,["Encoder","Cross-attention"].includes(H("#section").value)&&Dn?{query:Dn.q,key:Dn.k,channel:H("#channel").selectedIndex}:H("#section").value==="Output"?{rank:H("#candidate").selectedIndex,channel:H("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(H("#section").value)?{query:H("#sourceToken").selectedIndex,channel:H("#channel").selectedIndex,index:H("#channel").selectedIndex,neuron:H("#neuron").selectedIndex}:H("#section").value==="Quantization"?{scalar:H("#scalar").selectedIndex-1,bit:Number(H("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(H("#section").value)?H("#channel").selectedIndex:-1),J0()}function ep(){return ks==="Last query"||ks==="Auto"&&at.tokens.length>8}function Rg(){for(let n of["mask","attention"])H("#deck-"+n).value=at.cfg[n];_t.scope(ep()?at.tokens.length-1:-1),H("#rowScope").value=ep()?"Last query":"All queries",H("#rowScope").title=ks==="Auto"?"Auto shows the last query above eight tokens":ks,H("#beamScope")&&(H("#beamScope").value=ks),J0()}function Pg(n){ks=n.target.value,Rg()}function J0(){if(Xe&&at.encoder){H("#meta").textContent="Block "+(tn+1)+" / "+at.encoder.tokens.length+" source \xB7 "+at.tokens.length+" target";return}let n=at.tokens.length,t=Zn[ae][0],e=n===1?" token":" tokens";H("#meta").textContent=un>=0||Qe?"Block "+((Qe?tn:un)+1)+" / "+at.cfg.attention+" \xB7 "+n+e:ae?([3,5,6,7,10].includes(ae)?"Block "+(tn+1):"Decoder")+" / "+t+" \xB7 "+n+e:at.encoder?"3 + 3 blocks \xB7 "+at.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+Ei.length+" entries",ep()&&(un>=0||!ae)&&(H("#meta").textContent+=" \xB7 Q"+n),at.lesson.steps>0&&(H("#meta").textContent+=" \xB7 "+at.lesson.steps+" SGD")}var Fs=!1;function us(n=!0){H("#tip").hidden=!0,n!==Fs&&(Fs=n,document.body.classList.toggle("free-camera",n))}var un=-1,ds=-1;function go(n){ds=n,_t.selectEdge(un,n),H("#headbar").querySelectorAll("button:not(#scoreEnter)").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Mi[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>go(n===ds?-1:n),H("#headbar").append(t)}var lp=(n,t,e,i)=>{yr(at,kn,n,e,t,"Attention",i),H("#scoreNote")?.scrollIntoView({block:"center",behavior:"instant"})},wi=pm(_t.selectEdge,n=>{let t=tn,e=n?Math.max(0,ds):wi.state().head;ke(4,!1,Bt(-8+t*7,.5,0),null,n?"scores":null),n?wi.choose(e,-1,-1):go(e),history.pushState(null,"","#flight/"+(n?"scores":"4")+"/"+(t+1))},lp);function yr(n,t,e,i,s,r,o=-1){fg(n,t,e,i,s,r,o,(a,l,c,h)=>{if(Qe){if(a==null)return;a!==tn&&(ke(4,!1,Bt(-8+a*7,.5,0),null,"scores"),history.replaceState(null,"","#flight/scores/"+(a+1))),wi.choose(l,c,h)}else a==null?_t.selectEdge(un,ds):(un>=0&&un!==a&&(ke(4,!1,Bt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),_t.selectEdge(a,l,c,h))},(a,l)=>je?qi.match(a,l):_t.outline(a,l),(a,l,c,h,f)=>{if(f&&f!==(ae===1?"Input":Zn[ae][0])){_t.selectChannel();return}a!=null&&[3,5,6,7,10].includes(ae)&&tn!==a&&(ke(ae,!1,Bt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+ae+"/"+(a+1))),ae===1&&f==="Input"?pa(l,c):_t.selectChannel(l,c,h)},bu,(a,l,c,h,f)=>{if(!n.encoder||!Xe)return;let u=a?"cross":"encoder";(Xe!==u||l!==tn)&&Ti(u,!1,l,!0),mo(c,h,f)})}var tn=0,Xe=null,Dn=null,vr=-1,_r=0;function vu(){return at.tokens[vr]?vr:at.tokens.length-1}function Ig(){return Im(innerWidth,innerHeight,at.tokens.length,mn)}function Lg(n){let{position:t,offset:e}=Ig();_t.fly(t,e,n)}function mu(n){if(Pe||Ce.active()||xe!==null)return;let t=Math.max(-1,Math.min(at.tokens.length-1,n));ke(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+Be.position)}function t7(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),at.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+mn,t.onchange=()=>mu(t.selectedIndex-1),n.append(t)}function Dg(){return _m(innerWidth,innerHeight,at.tokens.length,vu(),Sn==="zoom")}function _u(n){let{position:t,offset:e}=Dg();_t.fly(t,e,n)}function kg(n){Pe||Ce.active()||(xe!==null&&Yi(),ke(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function pa(n,t){vr=n<at.tokens.length?n:-1,_r=t;let e=vu();if(_t.selectChannel(e,t),Sn&&_t.cell(e,t),H("#lane")){H("#lane").selectedIndex=e,H("#component").selectedIndex=t;let i=s=>s.toFixed(4);H("#sum").textContent="E "+i(at.embeddings[e][t])+" + P ("+i(at.offsets[e][t])+") = "+i(at.input[e][t])}}function e7(n){function t(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(Sn),e.onchange=()=>kg(i[e.selectedIndex]);let s=t("lane","Input token",at.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{pa(s.selectedIndex,r.selectedIndex),Sn==="zoom"&&(us(!1),_u(!1))},pa(vr,_r);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=at.cfg.position,a.onchange=()=>{Be.position=a.value,_n(),H("#phase").textContent="Embedding \xB7 "+Be.position}}function bu(n){xe!==null&&Yi(),Ns.value.trim()!==fo&&_n();let t=at.lesson;Os(),sp.change(at,n),_t.build(at),cp(),J0(),Mu(),H("#readout").hidden=!0,H("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+at.lesson.before.toFixed(3):n==="reset"?Be.checkpoint+" weights restored":"Target \u201C"+at.vocab[at.lesson.target]+"\u201D \xB7 "+at.lesson.method}function Mu(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=H("#gatebar");if(Xe&&at.encoder&&!Pe){t.hidden=!1,d7(t);return}let e=n[ae];if(ae===9&&!Pe){t.hidden=!1,Ch(t,at,bu);return}if(t.hidden=!e||!!Pe,t.hidden)return;t.replaceChildren(),ae===1&&e7(t);let[i,...s]=e;if(ae===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=at.cfg[r],l.onchange=()=>{Be[r]=l.value,_n(),H("#phase").textContent=Be[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(at.cfg[i]===r)),o.onclick=()=>{Be[i]=r,_n(),H("#readout").hidden=!0,H("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}ae===2&&t7(t)}var n7=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],gu=null,q0,qi=Fm({fly:({target:n,offset:t},e)=>{us(!1),_t.fly(Bt(...n),Bt(...t),e)},inspect:n=>yr(at,kn,2,at.tokens.length-1,0,"Output",n),outline:_t.outline});function ke(n,t=!1,e=null,i=null,s=null){_t.cell(),Sn=n===1&&!Pe&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!Sn),je=n===8&&s==="logits",Qe=n===4&&!Pe&&s==="scores",mn=n===2&&!Pe&&Number.isInteger(s)?Math.max(-1,Math.min(s,at.tokens.length-1)):-1,Xe=je||Sn||Qe||n===2?null:s,H("#projector").hidden=H("#focusTerm").hidden=!je,document.body.classList.toggle("projecting",je);let r=H("#project");r.title=je?"Show probability skyline":"Inspect the projection wall",r.textContent=je?"Skyline":"Logits",Xe||(Dn=null),Si(),ae=n,Pe||_t.dock(null,t),n!==1&&(vr>=0||_r!==0)&&(vr=-1,_r=0,_t.selectChannel()),us(!1),_t.outline(),H("#prediction").hidden=n!==8||!!Pe;let o=n===4&&!Qe&&!Pe&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??Zn[n][1])+10)/7)));un=o?a:-1,H("#headbar").hidden=un<0,Qe||go(-1),wi.load(Qe?at:null,a),_t.expand(un,t),tn=a;let l=!Sn&&!Pe&&[1,2,3,5,6,7,9,10].includes(n);if(_t.gates(Qe?14:je?13:Xe?Xe==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let f=innerWidth/innerHeight;e=Bt(-13.48,2.82,0),i=(f<.76?Bt(-11.8,1.64,.92):Bt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/f,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Bt(-7.9+7*a,-1.35,7.63),i=Bt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Bt(2.65,-2.15,7.45),i=Bt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Bt(-3.5+a*7,-1.34,7.94),i=Bt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Bt(-8+a*7,-1.33,7.54),i=Bt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Bt(-4.7+a*7,5.86+1.37,0),i=Bt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l){let f=n===2?-10.75:-9.6+a*7,u=innerWidth/innerHeight;e=Bt(f,n===3?4.78:at.tokens.length>6?4.74:4.02,0),i=u<.8?Bt(-10,1.5,.9).multiplyScalar(1.15/u):Bt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/u))}if(Mu(),Qe&&({position:e,offset:i}=fm(a,innerWidth,innerHeight)),o&&({position:e,offset:i}=lm(at.tokens.length,a,innerWidth,innerHeight),xe===null&&(H("#readout").hidden=!0)),qi.load(je?at:null),Sn&&({position:e,offset:i}=Dg()),mn>=0&&({position:e,offset:i}=Ig()),n===8&&!e){let f=je?qi.pose():jm(innerWidth,innerHeight);e=Bt(...f.target),i=Bt(...f.offset)}!n&&at.encoder&&!e&&({position:e,offset:i}=Sh(innerWidth,innerHeight)),!n&&!e&&(e=Bt(...v0(innerWidth,innerHeight).target)),H("#browse").textContent=gi[n]+" \xB7 "+Ei.filter(f=>f.stage===n).length+" \u2197";let[c,h]=Zn[n];if(document.body.classList.toggle("detail-view",!!n),H("#crumb").textContent=Qe?"Softmax":je?"Unembedding":n?c:at.encoder?"Encoder\u2013decoder":"Decoder stack",J0(),i7.select(n),e??=Bt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Bt(...n7[n]).multiplyScalar(innerWidth<700?1.5:1):null,gu){q0={position:e,offset:i};let f=Jm(_t,at,gu,i,Ce.reading());f&&({position:e,offset:i}=f)}_t.fly(e,i,t)}var i7=up(H("#map"),H("#hud"),Zn,Ei,Ki);function Fg(n){us(),Si(),_t.interrupt();let t=_t.controls.target;_t.camera.position.sub(t).multiplyScalar(n).add(t),_t.controls.update()}var hs=null,np;function Su(n=!0){if(hs&&(hs.end(),hs=null,document.body.classList.remove("mapping"),H("#crumb").setAttribute("aria-expanded","false"),n)){let t=Xe?Xe==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(ae)?ae:0;Qe&&wi.load(at,tn),_t.gates(Sn?0:Qe?14:je?13:t,tn),_t.expand(un),_t.fly(np.target,np.offset),H("#crumb").focus({preventScroll:!0})}}function Ug(){if(hs){rn();return}Pe&&(rn(),ke(ae,!0)),kn("Flight map","");let n=_t.controls.target.clone();np={target:n,offset:_t.camera.position.clone().sub(n)},document.body.classList.add("mapping"),H("#crumb").setAttribute("aria-expanded","true"),_t.gates(0),_t.expand(-1),_t.selectEdge(),hs=r2({stages:Zn,entries:Ei,world:_t,block:tn,current:Xe??ae,dual:!!at.encoder,leave:rn,library:Tu,visit(t){Su(!1),location.hash!==t&&history.pushState(null,"",t),$0()}})}H("#crumb").onclick=Ug;function kn(n,t,e=!1,i=!1){mr.toggle(!1),Su(),jn=null,_t.selectChannel(),_t.outline(),Qe||_t.selectEdge(un,ds),e||Si(),i||Ce.end(),H("aside").hidden=!1,H("#heading").textContent=n,H("#content").innerHTML=t,H("aside").scrollTop=0}function rn(){Su(),jn=null,_t.highlight(null),ae===1&&!Pe?pa(vr,_r):_t.selectChannel(),_t.outline(),Qe?wi.load(at,tn):_t.selectEdge(un,ds),Ce.end(),H("aside").hidden=!0,je&&qi.refresh(),Pe&&(Pe=null,_t.highlight(null),history.replaceState(null,"","#flight/"+ae))}function Ng(){Ce.reading()?Ce.back():rn()}H("#close").onclick=Ng;H("#home").onclick=()=>Ki(0);H("#sourceNav").onclick=()=>Ti(Xe==="encoder"?"cross":"encoder",!1,Xe?tn:1);H("#plus").onclick=()=>Fg(.77);H("#minus").onclick=()=>Fg(1.3);H("#help").onclick=()=>kn("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close. At Embedding, switch between Bars, Tokens and Zoom. Use Z to toggle between the token row and a single token. At Position, select a token for a close-up of its dial or press Z. Gamepad left and right switch tokens. Up or down returns to all dials. At Attention, choose Scores (\u03A3) to inspect softmax. The outer bars show the four signed products. The fill shows exp(score \u2212 max). The inner ring divides one turn by probability. Use the D-pad to select the query and key. At Output, Logits opens the projection wall. Choose a word and channel or use the D-pad. Press Z to zoom on the term or fit the wall.</p><p>H hides the controls. Press H again or use the corner button to bring them back. In this view F toggles fullscreen on supported browsers. On a gamepad use View or Select.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function Og(){let n=sp.attach(dh(fo,{...Be,checkpoint:Be.checkpoint==="Trained"?"Initial":"Trained"}));$m(kn,at,n,{change(t){Be.checkpoint=t,_n(),H("#phase").textContent=t+" weights"},example(t){Ns.value=t,rp.settle(),_n(),H("#phase").textContent=Be.checkpoint+" weights"},inspect(t){yr(at,kn,2,at.tokens.length-1,0,"Output",t)},highlight:_t.outline})}function zg(){xe!==null&&Yi(),Os(),H("#readout").hidden=!0,H("#phase").textContent=Be.checkpoint+" weights",Ki(8),_n(),Og()}H("#contrast").onclick=zg;H("#project").onclick=()=>{je?Ki(8):(rn(),ke(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};H("#settings").onclick=()=>{kn("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Zr).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Be[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),H("#compareLink").onclick=zg,H("#beamScope").value=ks,H("#beamScope").onchange=Pg,H("#quality").value=pg,H("#quality").onchange=n=>_t.quality(pg=n.target.value),H("#sourceForm").hidden=!at.encoder,H("#sourceText").value=Be.source,H("#applySource").onclick=()=>{Be.source=H("#sourceText").value,_n(),Ti("encoder")},H("#bridge").onclick=()=>Ti("cross"),H("#vault").onclick=()=>Ki(5),Cg(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Be[n.id]=n.value,n.id==="architecture"){H("#sourceForm").hidden=Be.architecture==="Decoder",Yi(),_n(),ke(0),history.replaceState(null,"",at.encoder?"#flight/dual":"#flight/0");return}xe!==null?wu():(_n(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input")})};H("#loop").onclick=()=>{H("#loop").setAttribute("aria-pressed",String(fa=!fa))};function wu(n){(jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&rn(),Os(),Xi=null,H("#readout").disabled=!1,H("#readout").title="Pause and inspect the active tensor",Ce.end(),xr=8e3,vn=null,_n(n||at),H("#readout").hidden=!1,H("#readout").textContent=at.tokens.join("  \xB7  "),xe=performance.now(),H("#scrub").hidden=!1,H("#hold").hidden=!1,H("#hold").textContent="\u2161",H("#run").textContent="Stop"}function Yi(){(jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&rn(),Hn&&(Hn=!1,$e.elapsed=jr,$e.started=performance.now()-jr,H("#readout").hidden=!0),Xi=null,H("#readout").disabled=!0,H("#readout").title="",Si(),vn=null,xe=null,H("#scrub").hidden=!0,H("#hold").hidden=!0,H("#run").innerHTML='<i data-icon="play"></i>Run',Mg()}H("form").onsubmit=n=>{n.preventDefault(),xe===null?wu():(Yi(),Os(),H("#readout").hidden=!0,H("#phase").textContent="Stopped")};function s7(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(Xe){let s=Xe==="encoder"&&!n.source?0:t;mo(s,i,-1)}else if(ae===4){let s=at.layers[n.layer].rows[t].heads[i];_t.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else ae===8?_t.outline(n.values.length?-1:at.ranking.findIndex(s=>s.token===at.vocab[e])):[1,3,5,6,7].includes(ae)&&_t.selectChannel(t,ae===5?i:e)}var Ce=lg({model:()=>at,reset(){rn(),Yi(),_n(void 0,!0),Os(),H("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=mf((i,s)=>kn("Tour tensor",s,!0,!0),n,t,void 0,s7);return H("#resumeSignal").textContent="\u25B6 Resume tour",H("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){_t.selectChannel(),_t.outline(),H("aside").hidden=!0,H("#content").replaceChildren()},fly(n){gu=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")Dn=null,Ti(i,!1,r,!0),mo(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;ke(0,!1,Bt(-1,3,-11),o?Bt(-43,29,4):Bt(-21,23,26)),H("#crumb").textContent="Encoder"}else ke(t,!1,e?Bt(-9.6+7*r,1,0):null);t===4&&(go(0),_t.selectEdge(r,0,at.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}H("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":Zn[t][0]),gu=null},release(){q0&&!Fs&&_t.fly(q0.position,q0.offset),q0=null,J0()},complete(){Eg()}});function r7(n){if(jn||xe!==null&&!Hn){ap(n);return}if(Pe&&H(".neighbors")){let t=H(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),$0();return}Ce.active()?Ce.step(n):Ki((ae+n+Zn.length)%Zn.length)}function o7(n,t,e){rn();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(at.encoder&&e){Ti(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;ke(s,!1,Bt(n,s===5?-1.8:.3,t),Bt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var a7=ag(_t,{home:()=>Ki(0),inspect:()=>H("#inspect").click(),close:()=>mr.active()?mr.toggle(!1):Ng(),focus:()=>mr.toggle(),tour:()=>H("#tour").click(),step:r7,map:Ug,board:()=>hs,tile:(n,t)=>{if(Qe)wi.step(n,t);else if(je)qi.step(n,t);else if(ae===2&&!Pe&&!Ce.active()&&xe===null){let e=at.tokens.length;n?mu(mn<0?n>0?0:e-1:(mn+n+e)%e):t&&mu(mn<0?e-1:-1)}else if(ae===1&&!Pe&&!Ce.active()&&xe===null){let e=Math.max(0,Math.min(at.tokens.length-1,vu()+n));pa(e,(_r-t+16)%16),Sn==="zoom"&&n&&(us(!1),_u(!1))}},jump:o7});H("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(_t.resize(),H("#tip").hidden=!0,hs)hs.view();else if(Ce.active())Ce.refocus();else{if(In.active()||Fs)return;if(Pe)Hg(Pe);else if(at.encoder&&Xe)Ti(Xe,!1,tn,!0,!1);else if(Qe)ke(4,!1,Bt(-8+tn*7,.5,0),null,"scores");else if(un>=0){let n=ds;ke(4,!1,Bt(-8+un*7,5.43,0)),go(n)}else[3,5,6,7,10].includes(ae)?ke(ae,!1,Bt(-9.6+tn*7,0,0)):je?ke(8,!1,null,null,"logits"):Sn?ke(1,!1,null,null,Sn):mn>=0?ke(2,!1,null,null,mn):ke(ae)}};var lu=!1,hu=!1,xg=0,uo=null,uu=0;function Bg(){uo=null,uu=0,H("#fps").textContent=""}document.addEventListener("visibilitychange",Bg);var c7=H("#progress div"),du=H("#scrub"),yg=H("#labels"),po=null,gr=null,$f=0,Y0=!1;function fu(n){n=Math.max(n,gr);let t=n-gr;return xe!==null&&vn===null&&(xe+=Math.min(t,Math.max(0,n-xe))),$e&&!Hn&&($e.started+=Math.min(t,Math.max(0,n-$e.started))),Ce.delay(t),_t.delayView(t),gr=n,n}var Vg=H("#world");Vg.addEventListener("webglcontextlost",n=>{n.preventDefault(),po===null&&(po=gr??performance.now(),gr=po,_t.release(),H("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",H("#boot").hidden=!1,Bg())});Vg.addEventListener("webglcontextrestored",()=>{po!==null&&(fu(performance.now()),_t.recover(),Y0=!0,po=null,lu=hu=!1)});var l7=Zm(_t.camera,n=>{n==="decoder"?Ki(4):Ti(n)}),vg=-1;function ip(n){if(po!==null){requestAnimationFrame(ip);return}Y0?n=fu(n):$f>0&&(n=Math.max(n,gr),n-gr>100&&fu(n-100),$f--),a7(n)&&(us(),Si());let t=Ce.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Hn?($e.elapsed=Qf(n),fa?$e.elapsed>=jr&&wu(at):Yi()):$e&&($e.elapsed=Math.max(0,n-$e.started)),xe!==null&&xu();let s=xe===null?0:Ln.prefill,r=Qf(n);if(In.active()?In.update(r,xr,s,at.encoder?.tokens.length):document.body.classList.contains("riding")&&Si(),xe!==null&&!Hn){if(t=Ln.trace(r),t.follow=In.active(),wg(Ln,t.step),i=t.step.source,e=(t.x+14)/28,(Xi?.step!==t.step||H("#phase").textContent!==t.step.label)&&(H("#phase").textContent=t.step.label,H("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),H("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=Vm(t,at);H("#readout").textContent!==h&&(H("#readout").textContent=h)}Xi=t,jn&&jn(t,Ln.steps,at),t.done&&(t=null,Eg(n,fa),In.active()&&(Si(),Ki(fa?0:8)),fa?(Hn=!0,e=null,xe=n,Xi=null,H("#scrub").hidden=!0,H("#readout").disabled=!0,H("#readout").title="",H("#readout").textContent="Returning \u201C"+$e.token+"\u201D to the input"):Yi())}let o=Hn?1-$e.elapsed/jr:xe!==null?Math.max(0,r/(xr+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==vg&&(vg=a,c7.style.transform="scaleX("+a+")",xe!==null)){let h=Math.min(999,Math.round(a*1e3));(vn!==null||du.matches(":hover,:focus")||Math.abs(h-du.valueAsNumber)>=10)&&(du.value=h)}mr.status(xe!==null||Ce.active(),Ce.active()?Ce.paused():vn!==null,In.active()),_t.compose(!H("aside").hidden&&!Pe&&!Ce.reading(),n,!1,xe!==null&&!mr.active()&&!In.active()&&!Fs&&!hs&&!Pe),_t.frame(n,e,i?-11:0,t,$e);let l=!mr.active()&&!Pe&&(!$e||$e.elapsed>3700)&&!Ce.active()&&xe===null&&H("aside").hidden&&ae===0&&!Xe;l7(l&&!!at.encoder&&!Fs&&!hs);let c=l&&!at.encoder;if(yg.hidden===c&&(yg.hidden=!c),c&&m7(),!Pe&&xe===null&&H("aside").hidden&&!Ce.active()&&n-xg>125){xg=n;let{x:h,y:f,z:u}=_t.camera.position,d=Ei.find(({point:[g,x,m]})=>(h-g)**2+(f-x)**2+(u-m)**2<.055);d&&(location.hash="node/"+d.id)}if(!lu&&hu?(H("#boot").hidden=!0,Y0||(H("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),Y0&&(n=fu(performance.now()),$f=4),Y0=!1,lu=!0):hu||(hu=!0),gr=n,lu&&!document.hidden){let h=performance.now();if(uo===null)uo=h;else if(h>uo&&(uu++,h-uo>=1200)){let f=uu*1e3/(h-uo);H("#fps").textContent=(f<1?"<1":Math.round(f))+" FPS",uo=h,uu=0}}requestAnimationFrame(ip)}var{open:h7,search:Tu}=x2(Ei,Zn,{close:rn,panel:kn,highlight:_t.highlight});function Hg(n,t=!1){let e=y2(n,innerWidth,innerHeight);_t.dock(n,t),_t.fly(Bt(...e.target),Bt(...e.offset),t),_t.highlight(n)}var u7={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function Gg(n,t=!1){_t.compose(!1,performance.now(),t),Pe=n,ke(n.stage,t),Hg(n,t);let{raw:e}=n;h7(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=Wg.open,H("#nodeActions").append(i);let s=u7[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Ki(9),bu({method:o});return}Be[r]=o,_n(),r==="architecture"&&e.id==="cross-attention"?Ti("cross"):(history.pushState(null,"",vf(n)),$0()),H("#phase").textContent=o+" active"},H("#nodeActions").append(a)}}function Ki(n){rn(),ke(n);let t="#flight/"+(!n&&at.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function mo(n,t,e){let s=Hi(at,Xe==="cross",tn,n,t,e);Dn=s,_t.selectSource(s.q,s.h,s.k),H("#sourceLane")&&(H("#sourceLane").selectedIndex=s.q,H("#sourceHead").selectedIndex=s.h,H("#sourceLayer").selectedIndex=tn,H("#sourceKey").selectedIndex=s.k)}function d7(n){n.replaceChildren();let t=Xe==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?at:at.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",at.encoder.tokens.map(r("K")));i.onchange=()=>Ti(Xe,!1,i.selectedIndex),s.onchange=o.onchange=()=>mo(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>mo(o.selectedIndex,s.selectedIndex,a.selectedIndex),mo(Dn?.q??-1,Dn?.h??0,Dn?.k??-1)}function Ti(n,t=!1,e=1,i=!1,s=!0){i||rn(),Xe!==n&&(Dn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));ke(r?0:4,t,Bt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Bt(-11.7,1.68,1.48):Bt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),H("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var Wg=Ym(()=>{let n=_t.camera.position.clone().sub(_t.controls.target);return{title:Pe?.raw.name??H("#crumb").textContent,cfg:{...Be},scope:ks,scale:H("#heightScale").value,record:Pe?.id,stage:ae,entrance:Sn,projected:je,...je?qi.link():{},layer:tn,bridge:Xe,head:Dn?.h??ds,query:ae===2?mn:Dn?.q??vr,key:Dn?.k,scoring:Qe,...Qe?wi.state():{},component:_r,text:Ns.value,angle:[..._t.controls.target.toArray(),...n.toArray()]}});function $0(n=!1){let t=location.hash,e=qm(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(H("#snapshot").open&&Wg.close(),Su(!1),jn&&rn(),Ce.end(),Pe=null,_t.highlight(null),H("aside").hidden=!0,e?(xe!==null&&Yi(),Xe=Dn=null,Os(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input",H("#temperature").value=e.cfg.temperature,H("#heightScale").value=e.scale,Object.assign(Be,e.cfg),ks=e.scope,e.text!==null&&(Ns.value=e.text,rp.settle()),at&&at.heightScale!==e.scale&&(at=null),_n(void 0,!0)):at||_n(),f7(i,s,r,!!e||n,!!e),!!e&&(Pe||(Xe?mo(e.query,Math.max(0,e.head),e.key):Qe?wi.load(at,tn,e):je?qi.remember(e):ae===4?go(e.head):ae===2&&mn>=0&&e.query>=0&&e.query!==mn?(mn=Math.min(e.query,at.tokens.length-1),Lg(!0),Mu()):ae===1&&(pa(e.query,e.component),Sn==="zoom"&&_u(!0))),e.angle)){let[o,a,l,c,h,f]=e.angle;_t.fly(Bt(o,a,l),Bt(c,h,f),!0),us()}}function f7(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return ke(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return ke(2,i,null,null,at.tokens.length-1);if(n==="flight"&&t==="scores"){let o=[1,2,3].includes(+e)?+e-1:0;return ke(4,i,Bt(-8+o*7,.5,0),null,"scores")}if(n==="flight"&&t==="8"&&e==="logits")return ke(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){at.encoder||(Be.architecture="Encoder\u2013decoder",_n()),t==="dual"?ke(0,i):Ti(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&Ei.find(o=>o.id===t);if(r)Gg(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);ke(+t,i,Bt(o,+t==5?-2:.5,+t==5?3.6:0))}else ke(n==="flight"&&Zn[+t]?+t:0,i)}window.onhashchange=()=>$0();H("#search").hidden=!1;H("#search").onclick=()=>Tu();H("#browse").onclick=()=>Tu(ae);var fr,Z0,pr,pu=!1,j0=new Set,br=H("#world"),_g=Gm(H("#tip"),_t.camera);br.addEventListener("pointerdown",n=>{if(Z0=null,j0.add(n.pointerId),pu=j0.size>1,fr=[n.clientX,n.clientY],pu||n.button!==0){pu&&us(),In.active()&&Si(),pr=null;return}let t=xe!==null&&_t.pick(n.clientX,n.clientY);pr=t?.packet?t:null});br.addEventListener("wheel",()=>{us(),In.active()&&Si()},{passive:!0});br.addEventListener("pointercancel",n=>{j0.delete(n.pointerId),pr=null});br.addEventListener("pointerup",n=>{j0.delete(n.pointerId),!(pu||n.button!==0)&&(!fr||Math.hypot(n.clientX-fr[0],n.clientY-fr[1])>6||(Z0={x:n.clientX,y:n.clientY}))});br.addEventListener("click",()=>{if(!Z0)return;let{x:n,y:t}=Z0;Z0=null;let e=pr&&Ln?.steps.includes(pr.packet.step)?pr:_t.pick(n,t),i=Ei[e?.entry];if(H("#tip").hidden=!0,pr=null,e?.maskSwitch){rn();let s=H("#deck-mask");s.value=Be.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){Tg();return}if(e?.packet){Sg(e.token,e.packet);return}if(e&&!i){if(rn(),Qe&&e.section==="Attention")return lp(e.l,e.head,e.token,e.key);e.section==="Training"&&bu({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!Xe&&Ti(e.section==="Encoder"?"encoder":"cross",!1,e.l),yr(at,kn,e.l,Math.min(at.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?Gg(i):location.hash="node/"+i.id)});br.addEventListener("pointermove",n=>{j0.has(n.pointerId)&&fr&&Math.hypot(n.clientX-fr[0],n.clientY-fr[1])>6&&(us(),fr=null,pr=null,In.active()&&Si());let t=!n.buttons&&_t.pick(n.clientX,n.clientY),e=Ei[t?.entry];if(_t.highlight(e||Pe),H("aside").hidden&&(je&&(t?.rank??-1)<0?qi.highlight():_t.outline(t?.rank,t?.key?.channel)),br.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+at.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));_g(n,i,t.section==="Output"&&ae===8,t.box,t.dial)}else _g(n,null)});br.onpointerleave=()=>{H("aside").hidden&&(je?qi.highlight():_t.outline()),H("#tip").hidden=!0,_t.highlight(Pe)};window.addEventListener("keydown",n=>{if(!(H("#snapshot").open||mr.key(n))){if(n.key.toLowerCase()==="z"&&(je||[1,2].includes(ae)&&!Pe&&xe===null)&&!Ce.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(je?H("#focusTerm").click():ae===2?mu(mn<0?at.tokens.length-1:-1):kg(Sn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Ce.reading()){Ce.back();return}if(jn){rn();return}In.active()&&(Si(),ke(0)),rn();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&op(),n.key===" "&&Ce.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Ce.pause()),n.key===" "&&xe!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Us()),n.key==="/"&&(n.preventDefault(),Tu()))}});H("#inspect").onclick=()=>{if(Ce.active())return Ce.inspect();if(rn(),Qe){let{head:n,query:t,key:e}=wi.state();return lp(tn,n,t,e)}if(Xe&&Dn){let{cross:n,q:t,k:e,h:i}=Dn;yr(at,kn,tn,n?t:at.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}yr(at,kn,[3,5,6,7,10].includes(ae)?tn:un>=0?un:Math.max(0,Math.min(2,Math.floor((_t.controls.target.x+10)/7))),ae===1?vu():mn>=0?mn:at.tokens.length-1,Math.max(0,ds),ae===1?"Input":ae===5?"KV cache":ae?Zn[ae][0]:"Attention",ae===1?_r:je?qi.selected():-1)};var p7=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Zn[n][2]),r.onclick=()=>Ki(n),H("#labels").append(r),{b:r,anchor:Bt(e,i,s)}}),hp=Ei.filter(n=>n.point[1]>1).map(n=>Bt(...n.point));for(let n=-10.75;n<12;n+=.6)hp.push(Bt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)hp.push(Bt(n,4.98,-2.46));var bg="";function m7(){if(innerWidth<940||innerHeight<660||ae||Ce.active())return;let n=_t.camera.position,t=n.toArray().concat(_t.controls.target.toArray(),innerWidth,innerHeight).join("/");if(bg===t)return;bg=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>H(r).getBoundingClientRect()),s=hp.map(r=>r.clone().project(_t.camera));for(let{b:r,anchor:o}of p7){let a=o.clone().project(_t.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let u=Math.abs(l-(1+f.x)*innerWidth*.5),d=Math.max(0,u-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*d*d)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||_t.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}$0(!0);H("#boot").firstChild.textContent="Rendering "+Ei.length+" stations\u2026 ";requestAnimationFrame(ip);function Eu(n){xe=vn-n/yu,xu(),Xi=Ln.trace(n),wg(Ln,Xi.step);let{prefill:t}=Ln;du.value=Math.min(999,Math.round(1e3*n/(xr+t)))}function Us(){let n=performance.now();vn===null?(vn=n,Hn?xe=vn-$e.elapsed/yu:Eu(Xi?.elapsed??0),H("#hold").textContent="\u25B6"):((jn||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&rn(),xe+=n-vn,vn=null,H("#hold").textContent="\u2161")}H("#hold").onclick=Us;H("#scrub").oninput=n=>{if(xe===null||Hn)return;let t=n.target.valueAsNumber;vn===null&&Us(),xu();let{prefill:e}=Ln;Eu((xr+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
