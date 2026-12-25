var ji={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},zd=0,Jh=1,Vd=2;var $h=1,Hd=2,di=3,Ri=0,pn=1,bn=2,Ii=0,Ss=1,Sn=2,jh=3,Qh=4,Gd=5,Xi=100,Wd=101,Xd=102,qd=103,Yd=104,Kd=200,Zd=201,Jd=202,$d=203,Wa=204,Xa=205,jd=206,Qd=207,tf=208,ef=209,nf=210,sf=211,rf=212,of=213,af=214,Sc=0,wc=1,Tc=2,ws=3,Ec=4,Ac=5,Cc=6,Rc=7,Pc=0,cf=1,lf=2,Di=0,hf=1,uf=2,df=3,ff=4,pf=5,mf=6,gf=7;var tu=300,Us=301,Ns=302,Ic=303,Dc=304,Oo=306,qa=1e3,Wi=1001,Ya=1002,yn=1003,xf=1004;var ko=1005;var Dn=1006,Lc=1007;var fi=1008;var ii=1009,eu=1010,nu=1011,Pr=1012,Uc=1013,pi=1014,si=1015,Ir=1016,Nc=1017,Fc=1018,Dr=1020,iu=35902,su=35899,ru=1021,ou=1022,Wn=1023,yr=1026,Lr=1027,Ur=1028,Oc=1029,au=1030,kc=1031;var Bc=1033,Bo=33776,zo=33777,Vo=33778,Ho=33779,zc=35840,Vc=35841,Hc=35842,Gc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Kc=37809,Zc=37810,Jc=37811,$c=37812,jc=37813,Qc=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,cl=36494,ll=36495,hl=36283,ul=36284,dl=36285,fl=36286;var uo=2300,Ka=2301,Ga=2302,zh=2400,Vh=2401,Hh=2402;var _f=3200,vf=3201;var pl=0,yf=1,Li="",en="srgb",Ts="srgb-linear",fo="linear",be="srgb";var bs=7680;var Gh=519,Mf=512,bf=513,Sf=514,cu=515,wf=516,Tf=517,Ef=518,Af=519,Wh=35044,Nr=35048;var lu="300 es",ti=2e3,po=2001;var li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,_r=Math.PI/180,Mr=180/Math.PI;function Fr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function hu(n,t){return(n%t+t)%t}function Xm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function qm(n,t,e){return n!==t?(e-n)/(t-n):0}function co(n,t,e){return(1-e)*n+e*t}function Ym(n,t,e,i){return co(n,t,1-Math.exp(-e*i))}function Km(n,t=1){return t-Math.abs(hu(n,t*2)-t)}function Zm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $m(n,t){return n+Math.floor(Math.random()*(t-n+1))}function jm(n,t){return n+Math.random()*(t-n)}function Qm(n){return n*(.5-Math.random())}function t0(n){n!==void 0&&(ld=n);let t=ld+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function e0(n){return n*_r}function n0(n){return n*Mr}function i0(n){return(n&n-1)===0&&n!==0}function s0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function r0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*x,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*x,a*c);break;case"ZYZ":n.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var De={DEG2RAD:_r,RAD2DEG:Mr,generateUUID:Fr,clamp:ae,euclideanModulo:hu,mapLinear:Xm,inverseLerp:qm,lerp:co,damp:Ym,pingpong:Km,smoothstep:Zm,smootherstep:Jm,randInt:$m,randFloat:jm,randFloatSpread:Qm,seededRandom:t0,degToRad:e0,radToDeg:n0,isPowerOfTwo:i0,ceilPowerOfTwo:s0,floorPowerOfTwo:r0,setQuaternionFromProperEuler:o0,normalize:un,denormalize:xr},Ut=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Oe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==d||c!==p||h!==x){let m=1-a,f=l*d+c*p+h*x+u*g,M=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,f*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let v=a*M;if(l=l*m+d*v,c=c*m+p*v,h=h*m+x*v,u=u*m+g*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*p-c*d,t[e+1]=l*x+h*d+c*u-a*p,t[e+2]=c*x+h*p+a*d-l*u,t[e+3]=h*x-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fh.copy(this).projectOnVector(t),this.sub(fh)}reflect(t){return this.sub(fh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fh=new k,hd=new Oe,se=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],x=i[8],g=s[0],m=s[3],f=s[6],M=s[1],b=s[4],v=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*g+a*M+l*T,r[3]=o*m+a*b+l*S,r[6]=o*f+a*v+l*w,r[1]=c*g+h*M+u*T,r[4]=c*m+h*b+u*S,r[7]=c*f+h*v+u*w,r[2]=d*g+p*M+x*T,r[5]=d*m+p*b+x*S,r[8]=d*f+p*v+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,x=e*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ph.makeScale(t,e)),this}rotate(t){return this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ph=new se;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cf(){let n=mo("canvas");return n.style.display="block",n}var ud={};function br(n){n in ud||(ud[n]=!0,console.warn(n))}function Rf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var dd=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let n={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?fo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return br("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ts]:{primaries:t,whitePoint:i,transfer:fo,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:i,transfer:be,toXYZ:dd,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var _e=a0();function Ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sr,Za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{sr===void 0&&(sr=mo("canvas")),sr.width=t.width,sr.height=t.height;let s=sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=sr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ci(e[i]/255)*255):e[i]=Ci(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},c0=0,Sr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Fr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function mh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Za.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l0=0,gh=new k,dn=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=Dn,o=fi,a=Wn,l=ii,c=n.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Fr(),this.name="",this.source=new Sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qa:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qa:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=tu;dn.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(p+1)/2,T=(f+1)/2,S=(h+d)/4,w=(u+g)/4,A=(x+m)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=w/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new dn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},go=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(t.matrixWorld),this.union(ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(eo),xa.subVectors(this.max,eo),rr.subVectors(t.a,eo),or.subVectors(t.b,eo),ar.subVectors(t.c,eo),ki.subVectors(or,rr),Bi.subVectors(ar,or),_s.subVectors(rr,ar);let e=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-_s.z,_s.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,_s.z,0,-_s.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-_s.y,_s.x,0];return!xh(e,rr,or,ar,xa)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,rr,or,ar,xa))?!1:(_a.crossVectors(ki,Bi),e=[_a.x,_a.y,_a.z],xh(e,rr,or,ar,xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new k,new k,new k,new k,new k,new k,new k,new k],$n=new k,ga=new ze,rr=new k,or=new k,ar=new k,ki=new k,Bi=new k,_s=new k,eo=new k,xa=new k,_a=new k,vs=new k;function xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vs.fromArray(n,r);let a=s.x*Math.abs(vs.x)+s.y*Math.abs(vs.y)+s.z*Math.abs(vs.z),l=t.dot(vs),c=e.dot(vs),h=i.dot(vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var h0=new ze,no=new k,_h=new k,hi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):h0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;no.subVectors(t,this.center);let e=no.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(no,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_h.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(no.copy(t.center).add(_h)),this.expandByPoint(no.copy(t.center).sub(_h))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new k,vh=new k,va=new k,zi=new k,yh=new k,ya=new k,Mh=new k,Pi=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vh.copy(t).add(e).multiplyScalar(.5),va.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(va),a=zi.dot(this.direction),l=-zi.dot(va),c=zi.lengthSq(),h=Math.abs(1-o*o),u,d,p,x;if(h>0)if(u=o*l-a,d=o*a-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vh).addScaledVector(va,d),p}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){yh.subVectors(e,t),ya.subVectors(i,t),Mh.crossVectors(yh,ya);let o=this.direction.dot(Mh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,t);let l=a*this.direction.dot(ya.crossVectors(zi,ya));if(l<0)return null;let c=a*this.direction.dot(yh.cross(zi));if(c<0||l+c>o)return null;let h=-a*zi.dot(Mh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,x,g,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,x,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,x=c*h,g=c*u;e[0]=d+g*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,x=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+x,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,p=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(u0,t,d0)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Vi.crossVectors(i,Pn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Vi.crossVectors(i,Pn)),Vi.normalize(),Ma.crossVectors(Pn,Vi),s[0]=Vi.x,s[4]=Ma.x,s[8]=Pn.x,s[1]=Vi.y,s[5]=Ma.y,s[9]=Pn.y,s[2]=Vi.z,s[6]=Ma.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],x=i[2],g=i[6],m=i[10],f=i[14],M=i[3],b=i[7],v=i[11],T=i[15],S=s[0],w=s[4],A=s[8],_=s[12],y=s[1],E=s[5],C=s[9],P=s[13],D=s[2],O=s[6],F=s[10],B=s[14],L=s[3],z=s[7],G=s[11],K=s[15];return r[0]=o*S+a*y+l*D+c*L,r[4]=o*w+a*E+l*O+c*z,r[8]=o*A+a*C+l*F+c*G,r[12]=o*_+a*P+l*B+c*K,r[1]=h*S+u*y+d*D+p*L,r[5]=h*w+u*E+d*O+p*z,r[9]=h*A+u*C+d*F+p*G,r[13]=h*_+u*P+d*B+p*K,r[2]=x*S+g*y+m*D+f*L,r[6]=x*w+g*E+m*O+f*z,r[10]=x*A+g*C+m*F+f*G,r[14]=x*_+g*P+m*B+f*K,r[3]=M*S+b*y+v*D+T*L,r[7]=M*w+b*E+v*O+T*z,r[11]=M*A+b*C+v*F+T*G,r[15]=M*_+b*P+v*B+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],g=t[7],m=t[11],f=t[15];return x*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+g*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],g=t[13],m=t[14],f=t[15],M=u*m*c-g*d*c+g*l*p-a*m*p-u*l*f+a*d*f,b=x*d*c-h*m*c-x*l*p+o*m*p+h*l*f-o*d*f,v=h*g*c-x*u*c+x*a*p-o*g*p-h*a*f+o*u*f,T=x*u*l-h*g*l-x*a*d+o*g*d+h*a*m-o*u*m,S=e*M+i*b+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=M*w,t[1]=(g*d*r-u*m*r-g*s*p+i*m*p+u*s*f-i*d*f)*w,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*f+i*l*f)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*w,t[4]=b*w,t[5]=(h*m*r-x*d*r+x*s*p-e*m*p-h*s*f+e*d*f)*w,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*f-e*l*f)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*w,t[8]=v*w,t[9]=(x*u*r-h*g*r-x*i*p+e*g*p+h*i*f-e*u*f)*w,t[10]=(o*g*r-x*a*r+x*i*c-e*g*c-o*i*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*w,t[12]=T*w,t[13]=(h*g*s-x*u*s+x*i*d-e*g*d-h*i*m+e*u*m)*w,t[14]=(x*a*s-o*g*s-x*i*l+e*g*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,x=r*u,g=o*h,m=o*u,f=a*u,M=l*c,b=l*h,v=l*u,T=i.x,S=i.y,w=i.z;return s[0]=(1-(g+f))*T,s[1]=(p+v)*T,s[2]=(x-b)*T,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+f))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(x+b)*w,s[9]=(m-M)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),a=cr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);let c=1/r,h=1/o,u=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=u,jn.elements[9]*=u,jn.elements[10]*=u,e.setFromRotationMatrix(jn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===ti)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===po)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===ti)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===po)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},cr=new k,jn=new ue,u0=new k(0,0,0),d0=new k(1,1,1),Vi=new k,Ma=new k,Pn=new k,pd=new ue,md=new Oe,Vn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return md.setFromEuler(this),this.setFromQuaternion(md,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,gd=new k,lr=new Oe,wi=new ue,ba=new k,io=new k,p0=new k,m0=new Oe,xd=new k(1,0,0),_d=new k(0,1,0),vd=new k(0,0,1),yd={type:"added"},g0={type:"removed"},hr={type:"childadded",child:null},bh={type:"childremoved",child:null},Ge=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Vn,i=new Oe,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new se}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.multiply(lr),this}rotateOnWorldAxis(t,e){return lr.setFromAxisAngle(t,e),this.quaternion.premultiply(lr),this}rotateX(t){return this.rotateOnAxis(xd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return gd.copy(t).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ba.copy(t):ba.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(io,ba,this.up):wi.lookAt(ba,io,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),lr.setFromRotationMatrix(wi),this.quaternion.premultiply(lr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),hr.child=t,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(g0),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),hr.child=t,this.dispatchEvent(hr),hr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,t,p0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(io,m0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new k(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new k,Ti=new k,Sh=new k,Ei=new k,ur=new k,dr=new k,Md=new k,wh=new k,Th=new k,Eh=new k,Ah=new Ie,Ch=new Ie,Rh=new Ie,Ai=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qn.subVectors(t,e),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qn.subVectors(s,e),Ti.subVectors(i,e),Sh.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ti),l=Qn.dot(Sh),c=Ti.dot(Ti),h=Ti.dot(Sh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,x=(o*h-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(o,Ei.y),l.addScaledVector(a,Ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ah.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(t,e),Ch.fromBufferAttribute(t,i),Rh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(t,e,i,s){return Qn.subVectors(i,e),Ti.subVectors(t,e),Qn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ur.subVectors(s,i),dr.subVectors(r,i),wh.subVectors(t,i);let l=ur.dot(wh),c=dr.dot(wh);if(l<=0&&c<=0)return e.copy(i);Th.subVectors(t,s);let h=ur.dot(Th),u=dr.dot(Th);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ur,o);Eh.subVectors(t,r);let p=ur.dot(Eh),x=dr.dot(Eh);if(x>=0&&p<=x)return e.copy(r);let g=p*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(dr,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Md.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Md,a);let f=1/(m+g+d);return o=g*f,a=d*f,e.copy(i).addScaledVector(ur,o).addScaledVector(dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Ph(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=i,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=_e.workingColorSpace){if(t=hu(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ph(o,r,t+1/3),this.g=Ph(o,r,t),this.b=Ph(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let i=Pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return _e.workingToColorSpace(on.copy(this),t),Math.round(ae(on.r*255,0,255))*65536+Math.round(ae(on.g*255,0,255))*256+Math.round(ae(on.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=en){_e.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==en?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Sa);let i=co(Hi.h,Sa.h,e),s=co(Hi.s,Sa.s,e),r=co(Hi.l,Sa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new xt;xt.NAMES=Pf;var x0=0,ni=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=Ss,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Mn=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new k,wa=new Ut,_0=0,vn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=un(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wh&&(t.usage=this.usage),t}};var xo=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var _o=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},v0=0,Bn=new ue,Ih=new Ge,fr=new k,In=new ze,so=new ze,$e=new k,fe=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?_o:xo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Ih.lookAt(t),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];In.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];so.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(In.min,so.min),In.expandByPoint($e),$e.addVectors(In.max,so.max),In.expandByPoint($e)):(In.expandByPoint(so.min),In.expandByPoint(so.max))}In.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(fr.fromBufferAttribute(t,c),$e.add(fr)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new k,l[A]=new k;let c=new k,h=new k,u=new k,d=new Ut,p=new Ut,x=new Ut,g=new k,m=new k;function f(A,_,y){c.fromBufferAttribute(i,A),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,_),x.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(E),a[A].add(g),a[_].add(g),a[y].add(g),l[A].add(m),l[_].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,_=M.length;A<_;++A){let y=M[A],E=y.start,C=y.count;for(let P=E,D=E+C;P<D;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new k,v=new k,T=new k,S=new k;function w(A){T.fromBufferAttribute(s,A),S.copy(T);let _=a[A];b.copy(_),b.sub(T.multiplyScalar(T.dot(_))).normalize(),v.crossVectors(S,_);let E=v.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,E)}for(let A=0,_=M.length;A<_;++A){let y=M[A],E=y.start,C=y.count;for(let P=E,D=E+C;P<D;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new vn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bd=new ue,ys=new Pi,Ta=new hi,Sd=new k,Ea=new k,Aa=new k,Ca=new k,Dh=new k,Ra=new k,wd=new k,Pa=new k,ce=class extends Ge{constructor(t=new fe,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Dh.fromBufferAttribute(u,t),o?Ra.addScaledVector(Dh,h):Ra.addScaledVector(Dh.sub(e),h))}e.add(Ra)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),ys.copy(t.ray).recast(t.near),!(Ta.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Ta,Sd)===null||ys.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(bd.copy(r).invert(),ys.copy(t.ray).applyMatrix4(bd),!(i.boundingBox!==null&&ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let S=a.getX(v),w=a.getX(v+1),A=a.getX(v+2);s=Ia(this,f,t,i,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=Ia(this,o,t,i,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=d.length;x<g;x++){let m=d[x],f=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let S=v,w=v+1,A=v+2;s=Ia(this,f,t,i,c,h,u,S,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=x,f=g;m<f;m+=3){let M=m,b=m+1,v=m+2;s=Ia(this,o,t,i,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function y0(n,t,e,i,s,r,o,a){let l;if(t.side===pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;Pa.copy(a),Pa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Pa);return c<e.near||c>e.far?null:{distance:c,point:Pa.clone(),object:n}}function Ia(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ea),n.getVertexPosition(l,Aa),n.getVertexPosition(c,Ca);let h=y0(n,t,e,i,Ea,Aa,Ca,wd);if(h){let u=new k;Ai.getBarycoord(wd,Ea,Aa,Ca,u),s&&(h.uv=Ai.getInterpolatedAttribute(s,a,l,c,u,new Ut)),r&&(h.uv1=Ai.getInterpolatedAttribute(r,a,l,c,u,new Ut)),o&&(h.normal=Ai.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};Ai.getNormal(Ea,Aa,Ca,d.normal),h.face=d,h.barycoord=u}return h}var nn=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function x(g,m,f,M,b,v,T,S,w,A,_){let y=v/w,E=T/A,C=v/2,P=T/2,D=S/2,O=w+1,F=A+1,B=0,L=0,z=new k;for(let G=0;G<F;G++){let K=G*E-P;for(let j=0;j<O;j++){let ct=j*y-C;z[g]=ct*M,z[m]=K*b,z[f]=D,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[f]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(j/w),u.push(1-G/A),B+=1}}for(let G=0;G<A;G++)for(let K=0;K<w;K++){let j=d+K+O*G,ct=d+K+O*(G+1),St=d+(K+1)+O*(G+1),ot=d+(K+1)+O*G;l.push(j,ct,ot),l.push(ct,St,ot),L+=6}a.addGroup(p,L,_),p+=L,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function cn(n){let t={};for(let e=0;e<n.length;e++){let i=Fs(n[e]);for(let s in i)t[s]=i[s]}return t}function M0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function du(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var If={clone:Fs,merge:cn},b0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},vo=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new k,Td=new Ut,Ed=new Ut,an=class extends vo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mr*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ed),e.subVectors(Ed,Td)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_r*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pr=-90,mr=1,ja=class extends Ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(pr,mr,t,e);s.layers=this.layers,this.add(s);let r=new an(pr,mr,t,e);r.layers=this.layers,this.add(r);let o=new an(pr,mr,t,e);o.layers=this.layers,this.add(o);let a=new an(pr,mr,t,e);a.layers=this.layers,this.add(a);let l=new an(pr,mr,t,e);l.layers=this.layers,this.add(l);let c=new an(pr,mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},yo=class extends dn{constructor(t=[],e=Us,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nn(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Ii});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Dn),new ja(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ei=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Er=class extends dn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=yn,h=yn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},gr=new ue,Ad=new ue,Da=[],Cd=new ze,T0=new ue,ro=new ce,oo=new hi,qi=class extends ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),Cd.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,gr),oo.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),Ad.multiplyMatrices(i,gr),ro.matrixWorld=Ad,ro.raycast(t,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,e.push(l)}Da.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Er(new Float32Array(s*this.count),s,this.count,Ur,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Lh=new k,E0=new k,A0=new se,zn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lh.subVectors(i,e).cross(E0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Lh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||A0.getNormalMatrix(t),s=this.coplanarPoint(Lh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ms=new hi,C0=new Ut(.5,.5),La=new k,Yi=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ti,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],x=r[8],g=r[9],m=r[10],f=r[11],M=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,f-x,T-M).normalize(),s[1].setComponents(c+o,p+h,f+x,T+M).normalize(),s[2].setComponents(c+a,p+u,f+g,T+b).normalize(),s[3].setComponents(c-a,p-u,f-g,T-b).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,p-d,f-m,T-v).normalize();else if(s[4].setComponents(c-l,p-d,f-m,T-v).normalize(),e===ti)s[5].setComponents(c+l,p+d,f+m,T+v).normalize();else if(e===po)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=C0.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(La.x=s.normal.x>0?t.max.x:t.min.x,La.y=s.normal.y>0?t.max.y:t.min.y,La.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ar=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tc=new k,ec=new k,Rd=new ue,ao=new Pi,Ua=new hi,Uh=new k,Pd=new k,nc=class extends Ge{constructor(t=new fe,e=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)tc.fromBufferAttribute(e,s-1),ec.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=tc.distanceTo(ec);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;Rd.copy(s).invert(),ao.copy(t.ray).applyMatrix4(Rd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let f=h.getX(g),M=h.getX(g+1),b=Na(this,t,ao,l,f,M,g);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(x-1),m=h.getX(p),f=Na(this,t,ao,l,g,m,x-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let g=p,m=x-1;g<m;g+=c){let f=Na(this,t,ao,l,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=Na(this,t,ao,l,x-1,p,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),ec.fromBufferAttribute(a,r),e.distanceSqToSegment(tc,ec,Uh,Pd)>i)return;Uh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uh);if(!(c<t.near||c>t.far))return{distance:c,point:Pd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Id=new k,Dd=new k,bo=class extends nc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Id.fromBufferAttribute(e,s),Dd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Id.distanceTo(Dd);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ic=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ld=new ue,Xh=new Pi,Fa=new hi,Oa=new k,ui=class extends Ge{constructor(t=new fe,e=new ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(s),Fa.radius+=r,t.ray.intersectsSphere(Fa)===!1)return;Ld.copy(s).invert(),Xh.copy(t.ray).applyMatrix4(Ld);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,g=p;x<g;x++){let m=c.getX(x);Oa.fromBufferAttribute(u,m),Ud(Oa,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,g=p;x<g;x++)Oa.fromBufferAttribute(u,x),Ud(Oa,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(n,t,e,i,s,r,o){let a=Xh.distanceSqToPoint(n);if(a<e){let l=new k;Xh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Cs=class extends dn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rs=class extends dn{constructor(t,e,i=pi,s,r,o,a=yn,l=yn,c,h=yr,u=1){if(h!==yr&&h!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},So=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var wo=class n extends fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,g=[],m=i/2,f=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2));function M(){let v=new k,T=new k,S=0,w=(e-t)/i;for(let A=0;A<=r;A++){let _=[],y=A/r,E=y*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,D=P*l+a,O=Math.sin(D),F=Math.cos(D);T.x=E*O,T.y=-y*i+m,T.z=E*F,u.push(T.x,T.y,T.z),v.set(O,w,F).normalize(),d.push(v.x,v.y,v.z),p.push(P,1-y),_.push(x++)}g.push(_)}for(let A=0;A<s;A++)for(let _=0;_<r;_++){let y=g[_][A],E=g[_+1][A],C=g[_+1][A+1],P=g[_][A+1];(t>0||_!==0)&&(h.push(y,E,P),S+=3),(e>0||_!==r-1)&&(h.push(E,C,P),S+=3)}c.addGroup(f,S,0),f+=S}function b(v){let T=x,S=new Ut,w=new k,A=0,_=v===!0?t:e,y=v===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),x++;let E=x;for(let C=0;C<=s;C++){let D=C/s*l+a,O=Math.cos(D),F=Math.sin(D);w.x=_*F,w.y=m*y,w.z=_*O,u.push(w.x,w.y,w.z),d.push(0,y,0),S.x=O*.5+.5,S.y=F*.5*y+.5,p.push(S.x,S.y),x++}for(let C=0;C<s;C++){let P=T+C,D=E+C;v===!0?h.push(D,D+1,P):h.push(D+1,D,P),A+=3}c.addGroup(f,A,v===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sc=class n extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new k,v=new k,T=new k;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],v),p(e[S+2],T),l(b,v,T,M)}function l(M,b,v,T){let S=T+1,w=[];for(let A=0;A<=S;A++){w[A]=[];let _=M.clone().lerp(v,A/S),y=b.clone().lerp(v,A/S),E=S-A;for(let C=0;C<=E;C++)C===0&&A===S?w[A][C]=_:w[A][C]=_.clone().lerp(y,C/E)}for(let A=0;A<S;A++)for(let _=0;_<2*(S-A)-1;_++){let y=Math.floor(_/2);_%2===0?(d(w[A][y+1]),d(w[A+1][y]),d(w[A][y])):(d(w[A][y+1]),d(w[A+1][y+1]),d(w[A+1][y]))}}function c(M){let b=new k;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new k;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;o.push(v,1-T)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],v=o[M+2],T=o[M+4],S=Math.max(b,v,T),w=Math.min(b,v,T);S>.9&&w<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function x(){let M=new k,b=new k,v=new k,T=new k,S=new Ut,w=new Ut,A=new Ut;for(let _=0,y=0;_<r.length;_+=9,y+=6){M.set(r[_+0],r[_+1],r[_+2]),b.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),S.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),A.set(o[y+4],o[y+5]),T.copy(M).add(b).add(v).divideScalar(3);let E=m(T);g(S,y+0,M,E),g(w,y+2,b,E),g(A,y+4,v,E)}}function g(M,b,v,T){T<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var ka=new k,Ba=new k,Nh=new k,za=new Ai,To=class extends fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(_r*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let x=0;x<l;x+=3){o?(c[0]=o.getX(x),c[1]=o.getX(x+1),c[2]=o.getX(x+2)):(c[0]=x,c[1]=x+1,c[2]=x+2);let{a:g,b:m,c:f}=za;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),za.getNormal(Nh),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let b=(M+1)%3,v=u[M],T=u[b],S=za[h[M]],w=za[h[b]],A=`${v}_${T}`,_=`${T}_${v}`;_ in d&&d[_]?(Nh.dot(d[_].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),d[_]=null):A in d||(d[A]={index0:c[M],index1:c[b],normal:Nh.clone()})}}for(let x in d)if(d[x]){let{index0:g,index1:m}=d[x];ka.fromBufferAttribute(a,g),Ba.fromBufferAttribute(a,m),p.push(ka.x,ka.y,ka.z),p.push(Ba.x,Ba.y,Ba.z)}this.setAttribute("position",new ee(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ut:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],o=[],a=new k,l=new ue;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Eo=class extends Hn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rc=class extends Eo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Va=new k,Fh=new fu,Oh=new fu,kh=new fu,Ki=class extends Hn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Va.subVectors(s[0],s[1]).add(s[0]),c=Va);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Va),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Fh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,g,m),Oh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,g,m),kh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,g,m)}else this.curveType==="catmullrom"&&(Fh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Oh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),kh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Fh.calc(l),Oh.calc(l),kh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function R0(n,t){let e=1-n;return e*e*t}function P0(n,t){return 2*(1-n)*n*t}function I0(n,t){return n*n*t}function lo(n,t,e,i){return R0(n,t)+P0(n,e)+I0(n,i)}function D0(n,t){let e=1-n;return e*e*e*t}function L0(n,t){let e=1-n;return 3*e*e*n*t}function U0(n,t){return 3*(1-n)*n*n*t}function N0(n,t){return n*n*n*t}function ho(n,t,e,i,s){return D0(n,t)+L0(n,e)+U0(n,i)+N0(n,s)}var oc=class extends Hn{constructor(t=new Ut,e=new Ut,i=new Ut,s=new Ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ps=class extends Hn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ho(t,s.x,r.x,o.x,a.x),ho(t,s.y,r.y,o.y,a.y),ho(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ac=class extends Hn{constructor(t=new Ut,e=new Ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends Hn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Hn{constructor(t=new Ut,e=new Ut,i=new Ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Is=class extends Hn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(lo(t,s.x,r.x,o.x),lo(t,s.y,r.y,o.y),lo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(Nd(a,l.x,c.x,h.x,u.x),Nd(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ut().fromArray(s))}return this}},F0=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Ki,CubicBezierCurve:oc,CubicBezierCurve3:Ps,EllipseCurve:Eo,LineCurve:ac,LineCurve3:cc,QuadraticBezierCurve:lc,QuadraticBezierCurve3:Is,SplineCurve:hc});var Cr=class n extends sc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Gn=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],x=[],g=[],m=[];for(let f=0;f<h;f++){let M=f*d-o;for(let b=0;b<c;b++){let v=b*u-r;x.push(v,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let b=M+c*f,v=M+c*(f+1),T=M+1+c*(f+1),S=M+1+c*f;p.push(b,v,S),p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new ee(x,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ao=class n extends fe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new k,x=new Ut;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let M=f+m,b=M,v=M+i+1,T=M+i+2,S=M+1;a.push(b,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Co=class n extends fe{constructor(t=new Is(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new Ut,h=new k,u=[],d=[],p=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(p,2));function g(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),M(),f()}function m(b){h=t.getPointAt(b/e,h);let v=o.normals[b],T=o.binormals[b];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,A=Math.sin(w),_=-Math.cos(w);l.x=_*v.x+A*T.x,l.y=_*v.y+A*T.y,l.z=_*v.z+A*T.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=e;b++)for(let v=1;v<=s;v++){let T=(s+1)*(b-1)+(v-1),S=(s+1)*b+(v-1),w=(s+1)*b+v,A=(s+1)*(b-1)+v;x.push(T,S,A),x.push(S,w,A)}}function M(){for(let b=0;b<=e;b++)for(let v=0;v<=s;v++)c.x=b/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new F0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ro=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ds=class extends ni{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var uc=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ha(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function O0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ls=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,a=2*e-i;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*i-e;break;case Hh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,f=-d*m+2*d*g-d*x,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,b=(-1-p)*m+(1.5+p)*g+.5*x,v=p*m-p*g;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+M*o[c+T]+b*o[l+T]+v*o[u+T];return r}},pc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},mc=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ha(e,this.TimeBufferType),this.values=Ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ha(t.times,Array),values:Ha(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case uo:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return Ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&O0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let g=e[u+x];if(g!==e[d+x]||g!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ka;var Zi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=uo;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="color";var xc=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};xc.prototype.ValueTypeName="number";var _c=class extends Ls{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Oe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Po=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Ln{constructor(t,e,i){super(t,e,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=uo;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Ln{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="vector";var yc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Df=new yc,Mc=class{constructor(t){this.manager=t!==void 0?t:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Mc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Do=class extends Io{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Bh=new ue,Fd=new k,Od=new k,qh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Yi,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),Bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lo=class extends vo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends qh{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Uo=class extends fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bc=class extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var pu="\\[\\]\\.:\\/",k0=new RegExp("["+pu+"]","g"),mu="[^"+pu+"]",B0="[^"+pu.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",mu),V0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mu),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mu),W0=new RegExp("^"+z0+V0+H0+G0+"$"),X0=["material","materials","bones","map"],Kh=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(t){let e=W0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);X0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Kh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R1=new Float32Array(1);var kd=new ue,No=class{constructor(t,e,i=0,s=1/0){this.ray=new Pi(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,i=[]){return Zh(t,this,i,e),i.sort(Bd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Zh(t[s],this,i,e);return i.sort(Bd),i}};function Bd(n,t){return n.distance-t.distance}function Zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Zh(r[o],t,e,!0)}}var $i=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fo=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function gu(n,t,e,i){let s=q0(i);switch(e){case ru:return n*t;case Ur:return n*t/s.components*s.byteLength;case Oc:return n*t/s.components*s.byteLength;case au:return n*t*2/s.components*s.byteLength;case kc:return n*t*2/s.components*s.byteLength;case ou:return n*t*3/s.components*s.byteLength;case Wn:return n*t*4/s.components*s.byteLength;case Bc:return n*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Vo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vc:case Gc:return Math.max(n,16)*Math.max(t,8)/4;case zc:case Hc:return Math.max(n,8)*Math.max(t,8)/2;case Wc:case Xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case $c:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case al:case cl:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case dl:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(n){switch(n){case ii:case eu:return{byteLength:1,components:1};case Pr:case nu:case Ir:return{byteLength:2,components:1};case Nc:case Fc:return{byteLength:2,components:4};case pi:case Uc:case si:return{byteLength:4,components:1};case iu:case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function np(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function K0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],g=u[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cg=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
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
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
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
#endif`,Yg=`struct PhysicalMaterial {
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
}`,Kg=`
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sx=`#if defined( USE_POINTS_UV )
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
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ax=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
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
#endif`,bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lx=`float getShadowMask() {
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
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,c_=`#include <common>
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
}`,l_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,v_=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,M_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,E_=`uniform float rotation;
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
}`,A_=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:$0,alphamap_pars_fragment:j0,alphatest_fragment:Q0,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:cg,bumpmap_pars_fragment:lg,clipping_planes_fragment:hg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:dg,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:wg,colorspace_fragment:Tg,colorspace_pars_fragment:Eg,envmap_fragment:Ag,envmap_common_pars_fragment:Cg,envmap_pars_fragment:Rg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Vg,envmap_vertex:Ig,fog_vertex:Dg,fog_pars_vertex:Lg,fog_fragment:Ug,fog_pars_fragment:Ng,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Kg,lights_fragment_maps:Zg,lights_fragment_end:Jg,logdepthbuf_fragment:$g,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:tx,map_fragment:ex,map_pars_fragment:nx,map_particle_fragment:ix,map_particle_pars_fragment:sx,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ox,morphinstance_vertex:ax,morphcolor_vertex:cx,morphnormal_vertex:lx,morphtarget_pars_vertex:hx,morphtarget_vertex:ux,normal_fragment_begin:dx,normal_fragment_maps:fx,normal_pars_fragment:px,normal_pars_vertex:mx,normal_vertex:gx,normalmap_pars_fragment:xx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:Mx,opaque_fragment:bx,packing:Sx,premultiplied_alpha_fragment:wx,project_vertex:Tx,dithering_fragment:Ex,dithering_pars_fragment:Ax,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Ix,shadowmap_vertex:Dx,shadowmask_pars_fragment:Lx,skinbase_vertex:Ux,skinning_pars_vertex:Nx,skinning_vertex:Fx,skinnormal_vertex:Ox,specularmap_fragment:kx,specularmap_pars_fragment:Bx,tonemapping_fragment:zx,tonemapping_pars_fragment:Vx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Wx,uv_pars_vertex:Xx,uv_vertex:qx,worldpos_vertex:Yx,background_vert:Kx,background_frag:Zx,backgroundCube_vert:Jx,backgroundCube_frag:$x,cube_vert:jx,cube_frag:Qx,depth_vert:t_,depth_frag:e_,distanceRGBA_vert:n_,distanceRGBA_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:c_,meshbasic_frag:l_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:v_,meshtoon_vert:y_,meshtoon_frag:M_,points_vert:b_,points_frag:S_,shadow_vert:w_,shadow_frag:T_,sprite_vert:E_,sprite_frag:A_},It={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},mi={basic:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new xt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:cn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:cn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:cn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new xt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:cn([It.points,It.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:cn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:cn([It.common,It.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:cn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:cn([It.sprite,It.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:cn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:cn([It.lights,It.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};mi.physical={uniforms:cn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ml={r:0,b:0,g:0},Os=new Vn,C_=new ue;function R_(n,t,e,i,s,r,o){let a=new xt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function g(b){let v=!1,T=x(b);T===null?f(a,l):T&&T.isColor&&(f(T,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let T=x(v);T&&(T.isCubeTexture||T.mapping===Oo)?(h===void 0&&(h=new ce(new nn(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Fs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Os.copy(v.backgroundRotation),Os.x*=-1,Os.y*=-1,Os.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(Os)),h.material.toneMapped=_e.getTransfer(T.colorSpace)!==be,(u!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ce(new Gn(2,2),new pe({name:"BackgroundMaterial",uniforms:Fs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=_e.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(ml,du(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:g,addToRenderList:m,dispose:M}}function P_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,E,C,P,D){let O=!1,F=u(P,C,E);r!==F&&(r=F,c(r.object)),O=p(y,P,C,D),O&&x(y,P,C,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,v(y,E,C,P),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,E,C){let P=C.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let O=D[E.id];O===void 0&&(O={},D[E.id]=O);let F=O[P];return F===void 0&&(F=d(l()),O[P]=F),F}function d(y){let E=[],C=[],P=[];for(let D=0;D<e;D++)E[D]=0,C[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:P,object:y,attributes:{},index:null}}function p(y,E,C,P){let D=r.attributes,O=E.attributes,F=0,B=C.getAttributes();for(let L in B)if(B[L].location>=0){let G=D[L],K=O[L];if(K===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),G===void 0||G.attribute!==K||K&&G.data!==K.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function x(y,E,C,P){let D={},O=E.attributes,F=0,B=C.getAttributes();for(let L in B)if(B[L].location>=0){let G=O[L];G===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let K={};K.attribute=G,G&&G.data&&(K.data=G.data),D[L]=K,F++}r.attributes=D,r.attributesNum=F,r.index=P}function g(){let y=r.newAttributes;for(let E=0,C=y.length;E<C;E++)y[E]=0}function m(y){f(y,0)}function f(y,E){let C=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;C[y]=1,P[y]===0&&(n.enableVertexAttribArray(y),P[y]=1),D[y]!==E&&(n.vertexAttribDivisor(y,E),D[y]=E)}function M(){let y=r.newAttributes,E=r.enabledAttributes;for(let C=0,P=E.length;C<P;C++)E[C]!==y[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function b(y,E,C,P,D,O,F){F===!0?n.vertexAttribIPointer(y,E,C,D,O):n.vertexAttribPointer(y,E,C,P,D,O)}function v(y,E,C,P){g();let D=P.attributes,O=C.getAttributes(),F=E.defaultAttributeValues;for(let B in O){let L=O[B];if(L.location>=0){let z=D[B];if(z===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let G=z.normalized,K=z.itemSize,j=t.get(z);if(j===void 0)continue;let ct=j.buffer,St=j.type,ot=j.bytesPerElement,Z=St===n.INT||St===n.UNSIGNED_INT||z.gpuType===Uc;if(z.isInterleavedBufferAttribute){let tt=z.data,ht=tt.stride,Ot=z.offset;if(tt.isInstancedInterleavedBuffer){for(let H=0;H<L.locationSize;H++)f(L.location+H,tt.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let H=0;H<L.locationSize;H++)m(L.location+H);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let H=0;H<L.locationSize;H++)b(L.location+H,K/L.locationSize,St,G,ht*ot,(Ot+K/L.locationSize*H)*ot,Z)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<L.locationSize;tt++)f(L.location+tt,z.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<L.locationSize;tt++)m(L.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let tt=0;tt<L.locationSize;tt++)b(L.location+tt,K/L.locationSize,St,G,K*ot,K/L.locationSize*tt*ot,Z)}}else if(F!==void 0){let G=F[B];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(L.location,G);break;case 3:n.vertexAttrib3fv(L.location,G);break;case 4:n.vertexAttrib4fv(L.location,G);break;default:n.vertexAttrib1fv(L.location,G)}}}}M()}function T(){A();for(let y in i){let E=i[y];for(let C in E){let P=E[C];for(let D in P)h(P[D].object),delete P[D];delete E[C]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let E=i[y.id];for(let C in E){let P=E[C];for(let D in P)h(P[D].object),delete P[D];delete E[C]}delete i[y.id]}function w(y){for(let E in i){let C=i[E];if(C[y.id]===void 0)continue;let P=C[y.id];for(let D in P)h(P[D].object),delete P[D];delete C[y.id]}}function A(){_(),o=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:_,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function I_(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*d[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function D_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Wn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ii&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==si&&!A)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function L_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zn,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,b=M*4,v=f.clippingState||null;l.value=v,v=h(x,d,b,p);for(let T=0;T!==b;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,x){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let f=p+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==g;++b,v+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function U_(n){let t=new WeakMap;function e(o,a){return a===Ic?o.mapping=Us:a===Dc&&(o.mapping=Ns),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ic||a===Dc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qa(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var kr=4,Lf=[.125,.215,.35,.446,.526,.582],zs=20,xu=new Lo,Uf=new xt,_u=null,vu=0,yu=0,Mu=!1,Bs=(1+Math.sqrt(5))/2,Or=1/Bs,Nf=[new k(-Bs,Or,0),new k(Bs,Or,0),new k(-Or,0,Bs),new k(Or,0,Bs),new k(0,Bs,-Or),new k(0,Bs,Or),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],N_=new k,_l=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=N_}=r;_u=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_u,vu,yu),this._renderer.xr.enabled=Mu,t.scissorTest=!1,gl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Us||t.mapping===Ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_u=this._renderer.getRenderTarget(),vu=this._renderer.getActiveCubeFace(),yu=this._renderer.getActiveMipmapLevel(),Mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ir,format:Wn,colorSpace:Ts,depthBuffer:!1},s=Ff(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ff(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F_(r)),this._blurMaterial=O_(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,xu)}_sceneToCubeUV(t,e,i,s,r){let l=new an(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Uf),u.toneMapping=Di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Mn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new ce(new nn,g),f=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,f=!0):(g.color.copy(Uf),f=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;gl(s,v*T,b>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Us||t.mapping===Ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Of());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;gl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,xu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nf[(s-r-1)%Nf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*zs-1),g=r/x,m=isFinite(r)?1+Math.floor(h*g):zs;m>zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zs}`);let f=[],M=0;for(let w=0;w<zs;++w){let A=w/g,_=Math.exp(-A*A/2);f.push(_),w===0?M+=_:w<m&&(M+=2*_)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=x,d.mipInt.value=b-i;let v=this._sizeLods[s],T=3*v*(s>b-kr?s-b+kr:0),S=4*(this._cubeSize-v);gl(e,T,S,3*v,2*v),l.setRenderTarget(e),l.render(u,xu)}};function F_(n){let t=[],e=[],i=[],s=n,r=n-kr+1+Lf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-kr?l=Lf[o-n+kr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,g=3,m=2,f=1,M=new Float32Array(g*x*p),b=new Float32Array(m*x*p),v=new Float32Array(f*x*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,A=S>2?0:-1,_=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];M.set(_,g*x*S),b.set(d,m*x*S);let y=[S,S,S,S,S,S];v.set(y,f*x*S)}let T=new fe;T.setAttribute("position",new vn(M,g)),T.setAttribute("uv",new vn(b,m)),T.setAttribute("faceIndex",new vn(v,f)),t.push(T),s>kr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ff(n,t,e){let i=new fn(n,t,e);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function O_(n,t,e){let i=new Float32Array(zs),s=new k(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Of(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Iu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function kf(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Iu(){return`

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
	`}function k_(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ic||l===Dc,h=l===Us||l===Ns;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new _l(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new _l(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function B_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function z_(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,x=u.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let b=0,v=M.length;b<v;b+=3){let T=M[b+0],S=M[b+1],w=M[b+2];d.push(T,S,S,w,w,T)}}else if(x!==void 0){let M=x.array;g=x.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let T=b+0,S=b+1,w=b+2;d.push(T,S,S,w,w,T)}}else return;let m=new(uu(d)?_o:xo)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function V_(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,x){x!==0&&(n.drawElementsInstanced(i,p,r,d*o,x),e.update(p,i,x))}function h(d,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];e.update(m,i,1)}function u(d,p,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,g,0,x);let f=0;for(let M=0;M<x;M++)f+=p[M]*g[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function H_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function G_(n,t,e){let i=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let _=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),w=new go(S,v,T,u);w.type=si,w.needsUpdate=!0;let A=b*4;for(let y=0;y<u;y++){let E=m[y],C=f[y],P=M[y],D=v*T*4*y;for(let O=0;O<E.count;O++){let F=O*A;p===!0&&(s.fromBufferAttribute(E,O),S[D+F+0]=s.x,S[D+F+1]=s.y,S[D+F+2]=s.z,S[D+F+3]=0),x===!0&&(s.fromBufferAttribute(C,O),S[D+F+4]=s.x,S[D+F+5]=s.y,S[D+F+6]=s.z,S[D+F+7]=0),g===!0&&(s.fromBufferAttribute(P,O),S[D+F+8]=s.x,S[D+F+9]=s.y,S[D+F+10]=s.z,S[D+F+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Ut(v,T)},i.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function W_(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ip=new dn,Bf=new Rs(1,1),sp=new go,rp=new $a,op=new yo,zf=[],Vf=[],Hf=new Float32Array(16),Gf=new Float32Array(9),Wf=new Float32Array(4);function zr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yl(n,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function X_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function K_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Z_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,i))return;Wf.set(i),n.uniformMatrix2fv(this.addr,!1,Wf),Ke(e,i)}}function J_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,i))return;Gf.set(i),n.uniformMatrix3fv(this.addr,!1,Gf),Ke(e,i)}}function $_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ye(e,i))return;Hf.set(i),n.uniformMatrix4fv(this.addr,!1,Hf),Ke(e,i)}}function j_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function ov(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Bf.compareFunction=cu,r=Bf):r=ip,e.setTexture2D(t||r,s)}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||rp,s)}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||op,s)}function lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||sp,s)}function hv(n){switch(n){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return K_;case 35674:return Z_;case 35675:return J_;case 35676:return $_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}function uv(n,t){n.uniform1fv(this.addr,t)}function dv(n,t){let e=zr(t,this.size,2);n.uniform2fv(this.addr,e)}function fv(n,t){let e=zr(t,this.size,3);n.uniform3fv(this.addr,e)}function pv(n,t){let e=zr(t,this.size,4);n.uniform4fv(this.addr,e)}function mv(n,t){let e=zr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gv(n,t){let e=zr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function xv(n,t){let e=zr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function _v(n,t){n.uniform1iv(this.addr,t)}function vv(n,t){n.uniform2iv(this.addr,t)}function yv(n,t){n.uniform3iv(this.addr,t)}function Mv(n,t){n.uniform4iv(this.addr,t)}function bv(n,t){n.uniform1uiv(this.addr,t)}function Sv(n,t){n.uniform2uiv(this.addr,t)}function wv(n,t){n.uniform3uiv(this.addr,t)}function Tv(n,t){n.uniform4uiv(this.addr,t)}function Ev(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ip,r[o])}function Av(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||rp,r[o])}function Cv(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||op,r[o])}function Rv(n,t,e){let i=this.cache,s=t.length,r=yl(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||sp,r[o])}function Pv(n){switch(n){case 5126:return uv;case 35664:return dv;case 35665:return fv;case 35666:return pv;case 35674:return mv;case 35675:return gv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return vv;case 35668:case 35672:return yv;case 35669:case 35673:return Mv;case 5125:return bv;case 36294:return Sv;case 36295:return wv;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Rv}}var Su=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hv(e.type)}},wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pv(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Xf(n,t){n.seq.push(t),n.map[t.id]=t}function Iv(n,t,e){let i=n.name,s=i.length;for(bu.lastIndex=0;;){let r=bu.exec(i),o=bu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xf(e,c===void 0?new Su(a,n,t):new wu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Tu(a),Xf(e,u)),e=u}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Iv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function qf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Dv=37297,Lv=0;function Uv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Yf=new se;function Nv(n){_e._getMatrix(Yf,_e.workingColorSpace,n);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(n)){case fo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Uv(n.getShaderSource(t),a)}else return r}function Fv(n,t){let e=Nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ov(n,t){let e;switch(t){case hf:e="Linear";break;case uf:e="Reinhard";break;case df:e="Cineon";break;case ff:e="ACESFilmic";break;case mf:e="AgX";break;case gf:e="Neutral";break;case pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var xl=new k;function kv(){_e.getLuminanceCoefficients(xl);let n=xl.x.toFixed(4),t=xl.y.toFixed(4),e=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Go).join(`
`)}function zv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Vv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Go(n){return n!==""}function Zf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eu(n){return n.replace(Hv,Wv)}var Gv=new Map;function Wv(n,t){let e=le[t];if(e===void 0){let i=Gv.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Eu(e)}var Xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(n){return n.replace(Xv,qv)}function qv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Yv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Kv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ns&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pc:t="ENVMAP_BLENDING_MULTIPLY";break;case cf:t="ENVMAP_BLENDING_MIX";break;case lf:t="ENVMAP_BLENDING_ADD";break}return t}function $v(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Yv(e),c=Kv(e),h=Zv(e),u=Jv(e),d=$v(e),p=Bv(e),x=zv(r),g=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Go).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Go).join(`
`),f.length>0&&(f+=`
`)):(m=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Go).join(`
`),f=[jf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Di?"#define TONE_MAPPING":"",e.toneMapping!==Di?le.tonemapping_pars_fragment:"",e.toneMapping!==Di?Ov("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Fv("linearToOutputTexel",e.outputColorSpace),kv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Go).join(`
`)),o=Eu(o),o=Zf(o,e),o=Jf(o,e),a=Eu(a),a=Zf(a,e),a=Jf(a,e),o=$f(o),a=$f(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=M+m+o,v=M+f+a,T=qf(s,s.VERTEX_SHADER,b),S=qf(s,s.FRAGMENT_SHADER,v);s.attachShader(g,T),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(E){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(S)||"",O=C.trim(),F=P.trim(),B=D.trim(),L=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let G=Kf(s,T,"vertex"),K=Kf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+G+`
`+K)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||B==="")&&(z=!1);z&&(E.diagnostics={runnable:L,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:f}})}s.deleteShader(T),s.deleteShader(S),A=new Br(s,g),_=Vv(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let _;this.getAttributes=function(){return _===void 0&&w(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,Dv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var Qv=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cu(t),e.set(t,i)),i}},Cu=class{constructor(t){this.id=Qv++,this.code=t,this.usedTimes=0}};function ty(n,t,e,i,s,r,o){let a=new wr,l=new Au,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,E,C,P){let D=C.fog,O=P.geometry,F=_.isMeshStandardMaterial?C.environment:null,B=(_.isMeshStandardMaterial?e:t).get(_.envMap||F),L=B&&B.mapping===Oo?B.image.height:null,z=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let G=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,K=G!==void 0?G.length:0,j=0;O.morphAttributes.position!==void 0&&(j=1),O.morphAttributes.normal!==void 0&&(j=2),O.morphAttributes.color!==void 0&&(j=3);let ct,St,ot,Z;if(z){let Zt=mi[z];ct=Zt.vertexShader,St=Zt.fragmentShader}else ct=_.vertexShader,St=_.fragmentShader,l.update(_),ot=l.getVertexShaderID(_),Z=l.getFragmentShaderID(_);let tt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),Ot=P.isInstancedMesh===!0,H=P.isBatchedMesh===!0,et=!!_.map,Mt=!!_.matcap,U=!!B,Nt=!!_.aoMap,Tt=!!_.lightMap,Bt=!!_.bumpMap,Ct=!!_.normalMap,ne=!!_.displacementMap,Pt=!!_.emissiveMap,jt=!!_.metalnessMap,de=!!_.roughnessMap,re=_.anisotropy>0,N=_.clearcoat>0,R=_.dispersion>0,$=_.iridescence>0,rt=_.sheen>0,ut=_.transmission>0,nt=re&&!!_.anisotropyMap,Wt=N&&!!_.clearcoatMap,vt=N&&!!_.clearcoatNormalMap,Yt=N&&!!_.clearcoatRoughnessMap,Kt=$&&!!_.iridescenceMap,Y=$&&!!_.iridescenceThicknessMap,lt=rt&&!!_.sheenColorMap,Rt=rt&&!!_.sheenRoughnessMap,wt=!!_.specularMap,dt=!!_.specularColorMap,Vt=!!_.specularIntensityMap,V=ut&&!!_.transmissionMap,at=ut&&!!_.thicknessMap,mt=!!_.gradientMap,ft=!!_.alphaMap,st=_.alphaTest>0,it=!!_.alphaHash,_t=!!_.extensions,Ft=Di;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ft=n.toneMapping);let oe={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:ct,fragmentShader:St,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:Z,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:H,batchingColor:H&&P._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&P.instanceColor!==null,instancingMorph:Ot&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ts,alphaToCoverage:!!_.alphaToCoverage,map:et,matcap:Mt,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:L,aoMap:Nt,lightMap:Tt,bumpMap:Bt,normalMap:Ct,displacementMap:d&&ne,emissiveMap:Pt,normalMapObjectSpace:Ct&&_.normalMapType===yf,normalMapTangentSpace:Ct&&_.normalMapType===pl,metalnessMap:jt,roughnessMap:de,anisotropy:re,anisotropyMap:nt,clearcoat:N,clearcoatMap:Wt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Yt,dispersion:R,iridescence:$,iridescenceMap:Kt,iridescenceThicknessMap:Y,sheen:rt,sheenColorMap:lt,sheenRoughnessMap:Rt,specularMap:wt,specularColorMap:dt,specularIntensityMap:Vt,transmission:ut,transmissionMap:V,thicknessMap:at,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Ss&&_.alphaToCoverage===!1,alphaMap:ft,alphaTest:st,alphaHash:it,combine:_.combine,mapUv:et&&g(_.map.channel),aoMapUv:Nt&&g(_.aoMap.channel),lightMapUv:Tt&&g(_.lightMap.channel),bumpMapUv:Bt&&g(_.bumpMap.channel),normalMapUv:Ct&&g(_.normalMap.channel),displacementMapUv:ne&&g(_.displacementMap.channel),emissiveMapUv:Pt&&g(_.emissiveMap.channel),metalnessMapUv:jt&&g(_.metalnessMap.channel),roughnessMapUv:de&&g(_.roughnessMap.channel),anisotropyMapUv:nt&&g(_.anisotropyMap.channel),clearcoatMapUv:Wt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Kt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&g(_.sheenRoughnessMap.channel),specularMapUv:wt&&g(_.specularMap.channel),specularColorMapUv:dt&&g(_.specularColorMap.channel),specularIntensityMapUv:Vt&&g(_.specularIntensityMap.channel),transmissionMapUv:V&&g(_.transmissionMap.channel),thicknessMapUv:at&&g(_.thicknessMap.channel),alphaMapUv:ft&&g(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ct||re),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(et||ft),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:j,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ft,decodeVideoTexture:et&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===be,decodeVideoTextureEmissive:Pt&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===bn,flipSided:_.side===pn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_t&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&_.extensions.multiDraw===!0||H)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function f(_){let y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)y.push(E),y.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(M(y,_),b(y,_),y.push(n.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function M(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function b(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let y=x[_.type],E;if(y){let C=mi[y];E=If.clone(C.uniforms)}else E=_.uniforms;return E}function T(_,y){let E;for(let C=0,P=h.length;C<P;C++){let D=h[C];if(D.cacheKey===y){E=D,++E.usedTimes;break}}return E===void 0&&(E=new jv(n,y,_,r),h.push(E)),E}function S(_){if(--_.usedTimes===0){let y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function w(_){l.remove(_)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:A}}function ey(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ny(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Qf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function tp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,x,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,d,p,x,g,m){let f=o(u,d,p,x,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,x,g,m){let f=o(u,d,p,x,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||ny),i.length>1&&i.sort(d||Qf),s.length>1&&s.sort(d||Qf)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function iy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new tp,n.set(i,[o])):s>=r.length?(o=new tp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function sy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new xt};break;case"SpotLight":e={position:new k,direction:new k,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function ry(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var oy=0;function ay(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function cy(n){let t=new sy,e=ry(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ue,o=new ue;function a(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,x=0,g=0,m=0,f=0,M=0,b=0,v=0,T=0,S=0,w=0;c.sort(ay);for(let _=0,y=c.length;_<y;_++){let E=c[_],C=E.color,P=E.intensity,D=E.distance,O=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=C.r*P,u+=C.g*P,d+=C.b*P;else if(E.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(E.sh.coefficients[F],P);w++}else if(E.isDirectionalLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let B=E.shadow,L=e.get(E);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=E.shadow.matrix,M++}i.directional[p]=F,p++}else if(E.isSpotLight){let F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(C).multiplyScalar(P),F.distance=D,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,i.spot[g]=F;let B=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,B.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[g]=B.matrix,E.castShadow){let L=e.get(E);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,i.spotShadow[g]=L,i.spotShadowMap[g]=O,v++}g++}else if(E.isRectAreaLight){let F=t.get(E);F.color.copy(C).multiplyScalar(P),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=F,m++}else if(E.isPointLight){let F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){let B=E.shadow,L=e.get(E);L.shadowIntensity=B.intensity,L.shadowBias=B.bias,L.shadowNormalBias=B.normalBias,L.shadowRadius=B.radius,L.shadowMapSize=B.mapSize,L.shadowCameraNear=B.camera.near,L.shadowCameraFar=B.camera.far,i.pointShadow[x]=L,i.pointShadowMap[x]=O,i.pointShadowMatrix[x]=E.shadow.matrix,b++}i.point[x]=F,x++}else if(E.isHemisphereLight){let F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(P),F.groundColor.copy(E.groundColor).multiplyScalar(P),i.hemi[f]=F,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==x||A.spotLength!==g||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==M||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=p,A.pointLength=x,A.spotLength=g,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=M,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=w,i.version=oy++)}function l(c,h){let u=0,d=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let b=c[f];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function ep(n){let t=new cy(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function ly(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ep(n),t.set(s,[a])):r>=o.length?(a=new ep(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var hy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uy=`uniform sampler2D shadow_pass;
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
}`;function dy(n,t,e){let i=new Yi,s=new Ut,r=new Ut,o=new Ie,a=new uc({depthPacking:vf}),l=new dc,c={},h=e.maxTextureSize,u={[Ri]:pn,[pn]:Ri,[bn]:bn},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:hy,fragmentShader:uy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new fe;x.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ce(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let f=this.type;this.render=function(S,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let _=n.getRenderTarget(),y=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Ii),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=f!==di&&this.type===di,D=f===di&&this.type!==di;for(let O=0,F=S.length;O<F;O++){let B=S[O],L=B.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();if(s.multiply(z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||P===!0||D===!0){let K=this.type!==di?{minFilter:yn,magFilter:yn}:{};L.map!==null&&L.map.dispose(),L.map=new fn(s.x,s.y,K),L.map.texture.name=B.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let G=L.getViewportCount();for(let K=0;K<G;K++){let j=L.getViewport(K);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),C.viewport(o),L.updateMatrices(B,K),i=L.getFrustum(),v(w,A,L.camera,B,this.type)}L.isPointLightShadow!==!0&&this.type===di&&M(L,A),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(_,y,E)};function M(S,w){let A=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new fn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,A,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,A,p,g,null)}function b(S,w,A,_){let y=null,E=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)y=E;else if(y=A.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=y.uuid,P=w.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let O=D[P];O===void 0&&(O=y.clone(),D[P]=O,w.addEventListener("dispose",T)),y=O}if(y.visible=w.visible,y.wireframe=w.wireframe,_===di?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=n.properties.get(y);C.light=A}return y}function v(S,w,A,_,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===di)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let P=t.update(S),D=S.material;if(Array.isArray(D)){let O=P.groups;for(let F=0,B=O.length;F<B;F++){let L=O[F],z=D[L.materialIndex];if(z&&z.visible){let G=b(S,z,_,y);S.onBeforeShadow(n,S,w,A,P,G,L),n.renderBufferDirect(A,null,P,G,S,L),S.onAfterShadow(n,S,w,A,P,G,L)}}}else if(D.visible){let O=b(S,D,_,y);S.onBeforeShadow(n,S,w,A,P,O,null),n.renderBufferDirect(A,null,P,O,S,null),S.onAfterShadow(n,S,w,A,P,O,null)}}let C=S.children;for(let P=0,D=C.length;P<D;P++)v(C[P],w,A,_,y)}function T(S){S.target.removeEventListener("dispose",T);for(let A in c){let _=c[A],y=S.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}var fy={[Sc]:wc,[Tc]:Cc,[Ec]:Rc,[ws]:Ac,[wc]:Sc,[Cc]:Tc,[Rc]:Ec,[Ac]:ws};function py(n,t){function e(){let V=!1,at=new Ie,mt=null,ft=new Ie(0,0,0,0);return{setMask:function(st){mt!==st&&!V&&(n.colorMask(st,st,st,st),mt=st)},setLocked:function(st){V=st},setClear:function(st,it,_t,Ft,oe){oe===!0&&(st*=Ft,it*=Ft,_t*=Ft),at.set(st,it,_t,Ft),ft.equals(at)===!1&&(n.clearColor(st,it,_t,Ft),ft.copy(at))},reset:function(){V=!1,mt=null,ft.set(-1,0,0,0)}}}function i(){let V=!1,at=!1,mt=null,ft=null,st=null;return{setReversed:function(it){if(at!==it){let _t=t.get("EXT_clip_control");it?_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.ZERO_TO_ONE_EXT):_t.clipControlEXT(_t.LOWER_LEFT_EXT,_t.NEGATIVE_ONE_TO_ONE_EXT),at=it;let Ft=st;st=null,this.setClear(Ft)}},getReversed:function(){return at},setTest:function(it){it?tt(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(it){mt!==it&&!V&&(n.depthMask(it),mt=it)},setFunc:function(it){if(at&&(it=fy[it]),ft!==it){switch(it){case Sc:n.depthFunc(n.NEVER);break;case wc:n.depthFunc(n.ALWAYS);break;case Tc:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Ec:n.depthFunc(n.EQUAL);break;case Ac:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ft=it}},setLocked:function(it){V=it},setClear:function(it){st!==it&&(at&&(it=1-it),n.clearDepth(it),st=it)},reset:function(){V=!1,mt=null,ft=null,st=null,at=!1}}}function s(){let V=!1,at=null,mt=null,ft=null,st=null,it=null,_t=null,Ft=null,oe=null;return{setTest:function(Zt){V||(Zt?tt(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(Zt){at!==Zt&&!V&&(n.stencilMask(Zt),at=Zt)},setFunc:function(Zt,Be,tn){(mt!==Zt||ft!==Be||st!==tn)&&(n.stencilFunc(Zt,Be,tn),mt=Zt,ft=Be,st=tn)},setOp:function(Zt,Be,tn){(it!==Zt||_t!==Be||Ft!==tn)&&(n.stencilOp(Zt,Be,tn),it=Zt,_t=Be,Ft=tn)},setLocked:function(Zt){V=Zt},setClear:function(Zt){oe!==Zt&&(n.clearStencil(Zt),oe=Zt)},reset:function(){V=!1,at=null,mt=null,ft=null,st=null,it=null,_t=null,Ft=null,oe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,b=null,v=null,T=null,S=null,w=new xt(0,0,0),A=0,_=!1,y=null,E=null,C=null,P=null,D=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(L)[1]),F=B>=1):L.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),F=B>=2);let z=null,G={},K=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),ct=new Ie().fromArray(K),St=new Ie().fromArray(j);function ot(V,at,mt,ft){let st=new Uint8Array(4),it=n.createTexture();n.bindTexture(V,it),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _t=0;_t<mt;_t++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(at+_t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return it}let Z={};Z[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(ws),Bt(!1),Ct(Jh),tt(n.CULL_FACE),Nt(Ii);function tt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function ht(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Ot(V,at){return u[V]!==at?(n.bindFramebuffer(V,at),u[V]=at,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function H(V,at){let mt=p,ft=!1;if(V){mt=d.get(at),mt===void 0&&(mt=[],d.set(at,mt));let st=V.textures;if(mt.length!==st.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let it=0,_t=st.length;it<_t;it++)mt[it]=n.COLOR_ATTACHMENT0+it;mt.length=st.length,ft=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,ft=!0);ft&&n.drawBuffers(mt)}function et(V){return x!==V?(n.useProgram(V),x=V,!0):!1}let Mt={[Xi]:n.FUNC_ADD,[Wd]:n.FUNC_SUBTRACT,[Xd]:n.FUNC_REVERSE_SUBTRACT};Mt[qd]=n.MIN,Mt[Yd]=n.MAX;let U={[Kd]:n.ZERO,[Zd]:n.ONE,[Jd]:n.SRC_COLOR,[Wa]:n.SRC_ALPHA,[nf]:n.SRC_ALPHA_SATURATE,[tf]:n.DST_COLOR,[jd]:n.DST_ALPHA,[$d]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[ef]:n.ONE_MINUS_DST_COLOR,[Qd]:n.ONE_MINUS_DST_ALPHA,[sf]:n.CONSTANT_COLOR,[rf]:n.ONE_MINUS_CONSTANT_COLOR,[of]:n.CONSTANT_ALPHA,[af]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(V,at,mt,ft,st,it,_t,Ft,oe,Zt){if(V===Ii){g===!0&&(ht(n.BLEND),g=!1);return}if(g===!1&&(tt(n.BLEND),g=!0),V!==Gd){if(V!==m||Zt!==_){if((f!==Xi||v!==Xi)&&(n.blendEquation(n.FUNC_ADD),f=Xi,v=Xi),Zt)switch(V){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFunc(n.ONE,n.ONE);break;case jh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,b=null,T=null,S=null,w.set(0,0,0),A=0,m=V,_=Zt}return}st=st||at,it=it||mt,_t=_t||ft,(at!==f||st!==v)&&(n.blendEquationSeparate(Mt[at],Mt[st]),f=at,v=st),(mt!==M||ft!==b||it!==T||_t!==S)&&(n.blendFuncSeparate(U[mt],U[ft],U[it],U[_t]),M=mt,b=ft,T=it,S=_t),(Ft.equals(w)===!1||oe!==A)&&(n.blendColor(Ft.r,Ft.g,Ft.b,oe),w.copy(Ft),A=oe),m=V,_=!1}function Tt(V,at){V.side===bn?ht(n.CULL_FACE):tt(n.CULL_FACE);let mt=V.side===pn;at&&(mt=!mt),Bt(mt),V.blending===Ss&&V.transparent===!1?Nt(Ii):Nt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let ft=V.stencilWrite;a.setTest(ft),ft&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Pt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(V){y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),y=V)}function Ct(V){V!==zd?(tt(n.CULL_FACE),V!==E&&(V===Jh?n.cullFace(n.BACK):V===Vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),E=V}function ne(V){V!==C&&(F&&n.lineWidth(V),C=V)}function Pt(V,at,mt){V?(tt(n.POLYGON_OFFSET_FILL),(P!==at||D!==mt)&&(n.polygonOffset(at,mt),P=at,D=mt)):ht(n.POLYGON_OFFSET_FILL)}function jt(V){V?tt(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function de(V){V===void 0&&(V=n.TEXTURE0+O-1),z!==V&&(n.activeTexture(V),z=V)}function re(V,at,mt){mt===void 0&&(z===null?mt=n.TEXTURE0+O-1:mt=z);let ft=G[mt];ft===void 0&&(ft={type:void 0,texture:void 0},G[mt]=ft),(ft.type!==V||ft.texture!==at)&&(z!==mt&&(n.activeTexture(mt),z=mt),n.bindTexture(V,at||Z[V]),ft.type=V,ft.texture=at)}function N(){let V=G[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ut(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Kt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(V){ct.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ct.copy(V))}function Rt(V){St.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),St.copy(V))}function wt(V,at){let mt=c.get(at);mt===void 0&&(mt=new WeakMap,c.set(at,mt));let ft=mt.get(V);ft===void 0&&(ft=n.getUniformBlockIndex(at,V.name),mt.set(V,ft))}function dt(V,at){let ft=c.get(at).get(V);l.get(at)!==ft&&(n.uniformBlockBinding(at,ft,V.__bindingPointIndex),l.set(at,ft))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,G={},u={},d=new WeakMap,p=[],x=null,g=!1,m=null,f=null,M=null,b=null,v=null,T=null,S=null,w=new xt(0,0,0),A=0,_=!1,y=null,E=null,C=null,P=null,D=null,ct.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:ht,bindFramebuffer:Ot,drawBuffers:H,useProgram:et,setBlending:Nt,setMaterial:Tt,setFlipSided:Bt,setCullFace:Ct,setLineWidth:ne,setPolygonOffset:Pt,setScissorTest:jt,activeTexture:de,bindTexture:re,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:Kt,texImage3D:Y,updateUBOMapping:wt,uniformBlockBinding:dt,texStorage2D:vt,texStorage3D:Yt,texSubImage2D:rt,texSubImage3D:ut,compressedTexSubImage2D:nt,compressedTexSubImage3D:Wt,scissor:lt,viewport:Rt,reset:Vt}}function my(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return p?new OffscreenCanvas(N,R):mo("canvas")}function g(N,R,$){let rt=1,ut=re(N);if((ut.width>$||ut.height>$)&&(rt=$/Math.max(ut.width,ut.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let nt=Math.floor(rt*ut.width),Wt=Math.floor(rt*ut.height);u===void 0&&(u=x(nt,Wt));let vt=R?x(nt,Wt):u;return vt.width=nt,vt.height=Wt,vt.getContext("2d").drawImage(N,0,0,nt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+nt+"x"+Wt+")."),vt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function m(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,R,$,rt,ut=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let nt=R;if(R===n.RED&&($===n.FLOAT&&(nt=n.R32F),$===n.HALF_FLOAT&&(nt=n.R16F),$===n.UNSIGNED_BYTE&&(nt=n.R8)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.R8UI),$===n.UNSIGNED_SHORT&&(nt=n.R16UI),$===n.UNSIGNED_INT&&(nt=n.R32UI),$===n.BYTE&&(nt=n.R8I),$===n.SHORT&&(nt=n.R16I),$===n.INT&&(nt=n.R32I)),R===n.RG&&($===n.FLOAT&&(nt=n.RG32F),$===n.HALF_FLOAT&&(nt=n.RG16F),$===n.UNSIGNED_BYTE&&(nt=n.RG8)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RG8UI),$===n.UNSIGNED_SHORT&&(nt=n.RG16UI),$===n.UNSIGNED_INT&&(nt=n.RG32UI),$===n.BYTE&&(nt=n.RG8I),$===n.SHORT&&(nt=n.RG16I),$===n.INT&&(nt=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),$===n.UNSIGNED_INT&&(nt=n.RGB32UI),$===n.BYTE&&(nt=n.RGB8I),$===n.SHORT&&(nt=n.RGB16I),$===n.INT&&(nt=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),$===n.UNSIGNED_INT&&(nt=n.RGBA32UI),$===n.BYTE&&(nt=n.RGBA8I),$===n.SHORT&&(nt=n.RGBA16I),$===n.INT&&(nt=n.RGBA32I)),R===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),R===n.RGBA){let Wt=ut?fo:_e.getTransfer(rt);$===n.FLOAT&&(nt=n.RGBA32F),$===n.HALF_FLOAT&&(nt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(nt=Wt===be?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(N,R){let $;return N?R===null||R===pi||R===Dr?$=n.DEPTH24_STENCIL8:R===si?$=n.DEPTH32F_STENCIL8:R===Pr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===pi||R===Dr?$=n.DEPTH_COMPONENT24:R===si?$=n.DEPTH_COMPONENT32F:R===Pr&&($=n.DEPTH_COMPONENT16),$}function T(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==yn&&N.minFilter!==Dn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){let R=N.target;R.removeEventListener("dispose",S),A(R),R.isVideoTexture&&h.delete(R)}function w(N){let R=N.target;R.removeEventListener("dispose",w),y(R)}function A(N){let R=i.get(N);if(R.__webglInit===void 0)return;let $=N.source,rt=d.get($);if(rt){let ut=rt[R.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&_(N),Object.keys(rt).length===0&&d.delete($)}i.remove(N)}function _(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let $=N.source,rt=d.get($);delete rt[R.__cacheKey],o.memory.textures--}function y(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(R.__webglFramebuffer[rt]))for(let ut=0;ut<R.__webglFramebuffer[rt].length;ut++)n.deleteFramebuffer(R.__webglFramebuffer[rt][ut]);else n.deleteFramebuffer(R.__webglFramebuffer[rt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[rt])}else{if(Array.isArray(R.__webglFramebuffer))for(let rt=0;rt<R.__webglFramebuffer.length;rt++)n.deleteFramebuffer(R.__webglFramebuffer[rt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let rt=0;rt<R.__webglColorRenderbuffer.length;rt++)R.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[rt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=N.textures;for(let rt=0,ut=$.length;rt<ut;rt++){let nt=i.get($[rt]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove($[rt])}i.remove(N)}let E=0;function C(){E=0}function P(){let N=E;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),E+=1,N}function D(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function O(N,R){let $=i.get(N);if(N.isVideoTexture&&jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let rt=N.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z($,N,R);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function F(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Z($,N,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function B(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){Z($,N,R);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function L(N,R){let $=i.get(N);if(N.version>0&&$.__version!==N.version){tt($,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}let z={[qa]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[Ya]:n.MIRRORED_REPEAT},G={[yn]:n.NEAREST,[xf]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Lc]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},K={[Mf]:n.NEVER,[Af]:n.ALWAYS,[bf]:n.LESS,[cu]:n.LEQUAL,[Sf]:n.EQUAL,[Ef]:n.GEQUAL,[wf]:n.GREATER,[Tf]:n.NOTEQUAL};function j(N,R){if(R.type===si&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Dn||R.magFilter===Lc||R.magFilter===ko||R.magFilter===fi||R.minFilter===Dn||R.minFilter===Lc||R.minFilter===ko||R.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,z[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,z[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,z[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,G[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,K[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===yn||R.minFilter!==ko&&R.minFilter!==fi||R.type===si&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ct(N,R){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));let rt=R.source,ut=d.get(rt);ut===void 0&&(ut={},d.set(rt,ut));let nt=D(R);if(nt!==N.__cacheKey){ut[nt]===void 0&&(ut[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ut[nt].usedTimes++;let Wt=ut[N.__cacheKey];Wt!==void 0&&(ut[N.__cacheKey].usedTimes--,Wt.usedTimes===0&&_(R)),N.__cacheKey=nt,N.__webglTexture=ut[nt].texture}return $}function St(N,R,$){return Math.floor(Math.floor(N/$)/R)}function ot(N,R,$,rt){let nt=N.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,$,rt,R.data);else{nt.sort((Y,lt)=>Y.start-lt.start);let Wt=0;for(let Y=1;Y<nt.length;Y++){let lt=nt[Wt],Rt=nt[Y],wt=lt.start+lt.count,dt=St(Rt.start,R.width,4),Vt=St(lt.start,R.width,4);Rt.start<=wt+1&&dt===Vt&&St(Rt.start+Rt.count-1,R.width,4)===dt?lt.count=Math.max(lt.count,Rt.start+Rt.count-lt.start):(++Wt,nt[Wt]=Rt)}nt.length=Wt+1;let vt=n.getParameter(n.UNPACK_ROW_LENGTH),Yt=n.getParameter(n.UNPACK_SKIP_PIXELS),Kt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Y=0,lt=nt.length;Y<lt;Y++){let Rt=nt[Y],wt=Math.floor(Rt.start/4),dt=Math.ceil(Rt.count/4),Vt=wt%R.width,V=Math.floor(wt/R.width),at=dt,mt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,Vt,V,at,mt,$,rt,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Kt)}}function Z(N,R,$){let rt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(rt=n.TEXTURE_3D);let ut=ct(N,R),nt=R.source;e.bindTexture(rt,N.__webglTexture,n.TEXTURE0+$);let Wt=i.get(nt);if(nt.version!==Wt.__version||ut===!0){e.activeTexture(n.TEXTURE0+$);let vt=_e.getPrimaries(_e.workingColorSpace),Yt=R.colorSpace===Li?null:_e.getPrimaries(R.colorSpace),Kt=R.colorSpace===Li||vt===Yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let Y=g(R.image,!1,s.maxTextureSize);Y=de(R,Y);let lt=r.convert(R.format,R.colorSpace),Rt=r.convert(R.type),wt=b(R.internalFormat,lt,Rt,R.colorSpace,R.isVideoTexture);j(rt,R);let dt,Vt=R.mipmaps,V=R.isVideoTexture!==!0,at=Wt.__version===void 0||ut===!0,mt=nt.dataReady,ft=T(R,Y);if(R.isDepthTexture)wt=v(R.format===Lr,R.type),at&&(V?e.texStorage2D(n.TEXTURE_2D,1,wt,Y.width,Y.height):e.texImage2D(n.TEXTURE_2D,0,wt,Y.width,Y.height,0,lt,Rt,null));else if(R.isDataTexture)if(Vt.length>0){V&&at&&e.texStorage2D(n.TEXTURE_2D,ft,wt,Vt[0].width,Vt[0].height);for(let st=0,it=Vt.length;st<it;st++)dt=Vt[st],V?mt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,lt,Rt,dt.data):e.texImage2D(n.TEXTURE_2D,st,wt,dt.width,dt.height,0,lt,Rt,dt.data);R.generateMipmaps=!1}else V?(at&&e.texStorage2D(n.TEXTURE_2D,ft,wt,Y.width,Y.height),mt&&ot(R,Y,lt,Rt)):e.texImage2D(n.TEXTURE_2D,0,wt,Y.width,Y.height,0,lt,Rt,Y.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,wt,Vt[0].width,Vt[0].height,Y.depth);for(let st=0,it=Vt.length;st<it;st++)if(dt=Vt[st],R.format!==Wn)if(lt!==null)if(V){if(mt)if(R.layerUpdates.size>0){let _t=gu(dt.width,dt.height,R.format,R.type);for(let Ft of R.layerUpdates){let oe=dt.data.subarray(Ft*_t/dt.data.BYTES_PER_ELEMENT,(Ft+1)*_t/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Ft,dt.width,dt.height,1,lt,oe)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,Y.depth,lt,dt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,wt,dt.width,dt.height,Y.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?mt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,dt.width,dt.height,Y.depth,lt,Rt,dt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,wt,dt.width,dt.height,Y.depth,0,lt,Rt,dt.data)}else{V&&at&&e.texStorage2D(n.TEXTURE_2D,ft,wt,Vt[0].width,Vt[0].height);for(let st=0,it=Vt.length;st<it;st++)dt=Vt[st],R.format!==Wn?lt!==null?V?mt&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,lt,dt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,wt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?mt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,dt.width,dt.height,lt,Rt,dt.data):e.texImage2D(n.TEXTURE_2D,st,wt,dt.width,dt.height,0,lt,Rt,dt.data)}else if(R.isDataArrayTexture)if(V){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ft,wt,Y.width,Y.height,Y.depth),mt)if(R.layerUpdates.size>0){let st=gu(Y.width,Y.height,R.format,R.type);for(let it of R.layerUpdates){let _t=Y.data.subarray(it*st/Y.data.BYTES_PER_ELEMENT,(it+1)*st/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,Y.width,Y.height,1,lt,Rt,_t)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,lt,Rt,Y.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,Y.width,Y.height,Y.depth,0,lt,Rt,Y.data);else if(R.isData3DTexture)V?(at&&e.texStorage3D(n.TEXTURE_3D,ft,wt,Y.width,Y.height,Y.depth),mt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,lt,Rt,Y.data)):e.texImage3D(n.TEXTURE_3D,0,wt,Y.width,Y.height,Y.depth,0,lt,Rt,Y.data);else if(R.isFramebufferTexture){if(at)if(V)e.texStorage2D(n.TEXTURE_2D,ft,wt,Y.width,Y.height);else{let st=Y.width,it=Y.height;for(let _t=0;_t<ft;_t++)e.texImage2D(n.TEXTURE_2D,_t,wt,st,it,0,lt,Rt,null),st>>=1,it>>=1}}else if(Vt.length>0){if(V&&at){let st=re(Vt[0]);e.texStorage2D(n.TEXTURE_2D,ft,wt,st.width,st.height)}for(let st=0,it=Vt.length;st<it;st++)dt=Vt[st],V?mt&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,Rt,dt):e.texImage2D(n.TEXTURE_2D,st,wt,lt,Rt,dt);R.generateMipmaps=!1}else if(V){if(at){let st=re(Y);e.texStorage2D(n.TEXTURE_2D,ft,wt,st.width,st.height)}mt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,Rt,Y)}else e.texImage2D(n.TEXTURE_2D,0,wt,lt,Rt,Y);m(R)&&f(rt),Wt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function tt(N,R,$){if(R.image.length!==6)return;let rt=ct(N,R),ut=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+$);let nt=i.get(ut);if(ut.version!==nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+$);let Wt=_e.getPrimaries(_e.workingColorSpace),vt=R.colorSpace===Li?null:_e.getPrimaries(R.colorSpace),Yt=R.colorSpace===Li||Wt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let Kt=R.isCompressedTexture||R.image[0].isCompressedTexture,Y=R.image[0]&&R.image[0].isDataTexture,lt=[];for(let it=0;it<6;it++)!Kt&&!Y?lt[it]=g(R.image[it],!0,s.maxCubemapSize):lt[it]=Y?R.image[it].image:R.image[it],lt[it]=de(R,lt[it]);let Rt=lt[0],wt=r.convert(R.format,R.colorSpace),dt=r.convert(R.type),Vt=b(R.internalFormat,wt,dt,R.colorSpace),V=R.isVideoTexture!==!0,at=nt.__version===void 0||rt===!0,mt=ut.dataReady,ft=T(R,Rt);j(n.TEXTURE_CUBE_MAP,R);let st;if(Kt){V&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Vt,Rt.width,Rt.height);for(let it=0;it<6;it++){st=lt[it].mipmaps;for(let _t=0;_t<st.length;_t++){let Ft=st[_t];R.format!==Wn?wt!==null?V?mt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,Ft.width,Ft.height,wt,Ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Vt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,Ft.width,Ft.height,wt,dt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,Vt,Ft.width,Ft.height,0,wt,dt,Ft.data)}}}else{if(st=R.mipmaps,V&&at){st.length>0&&ft++;let it=re(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ft,Vt,it.width,it.height)}for(let it=0;it<6;it++)if(Y){V?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,lt[it].width,lt[it].height,wt,dt,lt[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,lt[it].width,lt[it].height,0,wt,dt,lt[it].data);for(let _t=0;_t<st.length;_t++){let oe=st[_t].image[it].image;V?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,oe.width,oe.height,wt,dt,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Vt,oe.width,oe.height,0,wt,dt,oe.data)}}else{V?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,wt,dt,lt[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Vt,wt,dt,lt[it]);for(let _t=0;_t<st.length;_t++){let Ft=st[_t];V?mt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,wt,dt,Ft.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,Vt,wt,dt,Ft.image[it])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),nt.__version=ut.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ht(N,R,$,rt,ut,nt){let Wt=r.convert($.format,$.colorSpace),vt=r.convert($.type),Yt=b($.internalFormat,Wt,vt,$.colorSpace),Kt=i.get(R),Y=i.get($);if(Y.__renderTarget=R,!Kt.__hasExternalTextures){let lt=Math.max(1,R.width>>nt),Rt=Math.max(1,R.height>>nt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,nt,Yt,lt,Rt,R.depth,0,Wt,vt,null):e.texImage2D(ut,nt,Yt,lt,Rt,0,Wt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,ut,Y.__webglTexture,0,ne(R)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,ut,Y.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(N,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let rt=R.depthTexture,ut=rt&&rt.isDepthTexture?rt.type:null,nt=v(R.stencilBuffer,ut),Wt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=ne(R);Pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,nt,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,nt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,nt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,N)}else{let rt=R.textures;for(let ut=0;ut<rt.length;ut++){let nt=rt[ut],Wt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),Yt=b(nt.internalFormat,Wt,vt,nt.colorSpace),Kt=ne(R);$&&Pt(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,Yt,R.width,R.height):Pt(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,Yt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Yt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(R.depthTexture);rt.__renderTarget=R,(!rt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let ut=rt.__webglTexture,nt=ne(R);if(R.depthTexture.format===yr)Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ut,0);else if(R.depthTexture.format===Lr)Pt(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function et(N){let R=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),rt){let ut=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,rt.removeEventListener("dispose",ut)};rt.addEventListener("dispose",ut),R.__depthDisposeCallback=ut}R.__boundDepthTexture=rt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let rt=N.texture.mipmaps;rt&&rt.length>0?H(R.__webglFramebuffer[0],N):H(R.__webglFramebuffer,N)}else if($){R.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[rt]),R.__webglDepthbuffer[rt]===void 0)R.__webglDepthbuffer[rt]=n.createRenderbuffer(),Ot(R.__webglDepthbuffer[rt],N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,nt)}}else{let rt=N.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Ot(R.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(N,R,$){let rt=i.get(N);R!==void 0&&ht(rt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&et(N)}function U(N){let R=N.texture,$=i.get(N),rt=i.get(R);N.addEventListener("dispose",w);let ut=N.textures,nt=N.isWebGLCubeRenderTarget===!0,Wt=ut.length>1;if(Wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=R.version,o.memory.textures++),nt){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let Yt=0;Yt<R.mipmaps.length;Yt++)$.__webglFramebuffer[vt][Yt]=n.createFramebuffer()}else $.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)$.__webglFramebuffer[vt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let vt=0,Yt=ut.length;vt<Yt;vt++){let Kt=i.get(ut[vt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Pt(N)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<ut.length;vt++){let Yt=ut[vt];$.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);let Kt=r.convert(Yt.format,Yt.colorSpace),Y=r.convert(Yt.type),lt=b(Yt.internalFormat,Kt,Y,Yt.colorSpace,N.isXRRenderTarget===!0),Rt=ne(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,lt,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),j(n.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Yt=0;Yt<R.mipmaps.length;Yt++)ht($.__webglFramebuffer[vt][Yt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt);else ht($.__webglFramebuffer[vt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(R)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let vt=0,Yt=ut.length;vt<Yt;vt++){let Kt=ut[vt],Y=i.get(Kt),lt=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(lt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,Y.__webglTexture),j(lt,Kt),ht($.__webglFramebuffer,N,Kt,n.COLOR_ATTACHMENT0+vt,lt,0),m(Kt)&&f(lt)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,rt.__webglTexture),j(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let Yt=0;Yt<R.mipmaps.length;Yt++)ht($.__webglFramebuffer[Yt],N,R,n.COLOR_ATTACHMENT0,vt,Yt);else ht($.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,vt,0);m(R)&&f(vt),e.unbindTexture()}N.depthBuffer&&et(N)}function Nt(N){let R=N.textures;for(let $=0,rt=R.length;$<rt;$++){let ut=R[$];if(m(ut)){let nt=M(N),Wt=i.get(ut).__webglTexture;e.bindTexture(nt,Wt),f(nt),e.unbindTexture()}}}let Tt=[],Bt=[];function Ct(N){if(N.samples>0){if(Pt(N)===!1){let R=N.textures,$=N.width,rt=N.height,ut=n.COLOR_BUFFER_BIT,nt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(N),vt=R.length>1;if(vt)for(let Kt=0;Kt<R.length;Kt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Yt=N.texture.mipmaps;Yt&&Yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<R.length;Kt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);let Y=i.get(R[Kt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Y,0)}n.blitFramebuffer(0,0,$,rt,0,0,$,rt,ut,n.NEAREST),l===!0&&(Tt.length=0,Bt.length=0,Tt.push(n.COLOR_ATTACHMENT0+Kt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Tt.push(nt),Bt.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Bt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let Kt=0;Kt<R.length;Kt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Kt]);let Y=i.get(R[Kt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Kt,n.TEXTURE_2D,Y,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ne(N){return Math.min(s.maxSamples,N.samples)}function Pt(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function jt(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function de(N,R){let $=N.colorSpace,rt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Ts&&$!==Li&&(_e.getTransfer($)===be?(rt!==Wn||ut!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function re(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=L,this.rebindTextures=Mt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=Pt}function gy(n,t){function e(i,s=Li){let r,o=_e.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===su)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eu)return n.BYTE;if(i===nu)return n.SHORT;if(i===Pr)return n.UNSIGNED_SHORT;if(i===Uc)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Ir)return n.HALF_FLOAT;if(i===ru)return n.ALPHA;if(i===ou)return n.RGB;if(i===Wn)return n.RGBA;if(i===yr)return n.DEPTH_COMPONENT;if(i===Lr)return n.DEPTH_STENCIL;if(i===Ur)return n.RED;if(i===Oc)return n.RED_INTEGER;if(i===au)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Bc)return n.RGBA_INTEGER;if(i===Bo||i===zo||i===Vo||i===Ho)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Vc||i===Hc||i===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wc||i===Xc)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Yc||i===Kc||i===Zc||i===Jc||i===$c||i===jc||i===Qc||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Yc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Kc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===$c)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===cl||i===ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===al)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===dl||i===fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`,Ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new So(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:xy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,g=typeof XRWebGLBinding<"u",m=new Ru,f={},M=e.getContextAttributes(),b=null,v=null,T=[],S=[],w=new Ut,A=null,_=new an;_.viewport=new Ie;let y=new an;y.viewport=new Ie;let E=[_,y],C=new bc,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=T[Z];return tt===void 0&&(tt=new Tr,T[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=T[Z];return tt===void 0&&(tt=new Tr,T[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=T[Z];return tt===void 0&&(tt=new Tr,T[Z]=tt),tt.getHandSpace()};function O(Z){let tt=S.indexOf(Z.inputSource);if(tt===-1)return;let ht=T[tt];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||o),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<T.length;Z++){let tt=S[Z];tt!==null&&(S[Z]=null,T[Z].disconnect(tt))}P=null,D=null,m.reset();for(let Z in f)delete f[Z];t.setRenderTarget(b),p=null,d=null,u=null,s=null,v=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),M.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,Ot=null,H=null;M.depth&&(H=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?Lr:yr,Ot=M.stencil?Dr:pi);let et={colorFormat:e.RGBA8,depthFormat:H,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(et),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new fn(d.textureWidth,d.textureHeight,{format:Wn,type:ii,depthTexture:new Rs(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new fn(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Z){for(let tt=0;tt<Z.removed.length;tt++){let ht=Z.removed[tt],Ot=S.indexOf(ht);Ot>=0&&(S[Ot]=null,T[Ot].disconnect(ht))}for(let tt=0;tt<Z.added.length;tt++){let ht=Z.added[tt],Ot=S.indexOf(ht);if(Ot===-1){for(let et=0;et<T.length;et++)if(et>=S.length){S.push(ht),Ot=et;break}else if(S[et]===null){S[et]=ht,Ot=et;break}if(Ot===-1)break}let H=T[Ot];H&&H.connect(ht)}}let L=new k,z=new k;function G(Z,tt,ht){L.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(ht.matrixWorld);let Ot=L.distanceTo(z),H=tt.projectionMatrix.elements,et=ht.projectionMatrix.elements,Mt=H[14]/(H[10]-1),U=H[14]/(H[10]+1),Nt=(H[9]+1)/H[5],Tt=(H[9]-1)/H[5],Bt=(H[8]-1)/H[0],Ct=(et[8]+1)/et[0],ne=Mt*Bt,Pt=Mt*Ct,jt=Ot/(-Bt+Ct),de=jt*-Bt;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(de),Z.translateZ(jt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),H[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let re=Mt+jt,N=U+jt,R=ne-de,$=Pt+(Ot-de),rt=Nt*U/N*re,ut=Tt*U/N*re;Z.projectionMatrix.makePerspective(R,$,rt,ut,re,N),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function K(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,ht=Z.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),C.near=y.near=_.near=tt,C.far=y.far=_.far=ht,(P!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,D=C.far),C.layers.mask=Z.layers.mask|6,_.layers.mask=C.layers.mask&3,y.layers.mask=C.layers.mask&5;let Ot=Z.parent,H=C.cameras;K(C,Ot);for(let et=0;et<H.length;et++)K(H[et],Ot);H.length===2?G(C,_,y):C.projectionMatrix.copy(_.projectionMatrix),j(Z,C,Ot)};function j(Z,tt,ht){ht===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Mr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Z){return f[Z]};let ct=null;function St(Z,tt){if(h=tt.getViewerPose(c||o),x=tt,h!==null){let ht=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Ot=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,Ot=!0);for(let U=0;U<ht.length;U++){let Nt=ht[U],Tt=null;if(p!==null)Tt=p.getViewport(Nt);else{let Ct=u.getViewSubImage(d,Nt);Tt=Ct.viewport,U===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(v))}let Bt=E[U];Bt===void 0&&(Bt=new an,Bt.layers.enable(U),Bt.viewport=new Ie,E[U]=Bt),Bt.matrix.fromArray(Nt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Nt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),U===0&&(C.matrix.copy(Bt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ot===!0&&C.cameras.push(Bt)}let H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let U=u.getDepthInformation(ht[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(H&&H.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ht.length;U++){let Nt=ht[U].camera;if(Nt){let Tt=f[Nt];Tt||(Tt=new So,f[Nt]=Tt);let Bt=u.getCameraImage(Nt);Tt.sourceTexture=Bt}}}}for(let ht=0;ht<T.length;ht++){let Ot=S[ht],H=T[ht];Ot!==null&&H!==void 0&&H.update(Ot,tt,c||o)}ct&&ct(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),x=null}let ot=new np;ot.setAnimationLoop(St),this.setAnimationLoop=function(Z){ct=Z},this.dispose=function(){}}},ks=new Vn,vy=new ue;function yy(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,du(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===pn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===pn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,ks.copy(v),ks.x*=-1,ks.y*=-1,ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),m.envMapRotation.value.setFromMatrix4(vy.makeRotationFromEuler(ks)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function My(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let v=b.program;i.uniformBlockBinding(M,v)}function c(M,b){let v=s[M.id];v===void 0&&(x(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let b=u();M.__bindingPointIndex=b;let v=n.createBuffer(),T=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],v=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,w=v.length;S<w;S++){let A=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,y=A.length;_<y;_++){let E=A[_];if(p(E,S,_,T)===!0){let C=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],D=0;for(let O=0;O<P.length;O++){let F=P[O],B=g(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,C+D,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,D),D+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,b,v,T){let S=M.value,w=b+"_"+v;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let A=T[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function x(M){let b=M.uniforms,v=0,T=16;for(let w=0,A=b.length;w<A;w++){let _=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,E=_.length;y<E;y++){let C=_[y],P=Array.isArray(C.value)?C.value:[C.value];for(let D=0,O=P.length;D<O;D++){let F=P[D],B=g(F),L=v%T,z=L%B.boundary,G=L+z;v+=z,G!==0&&T-G<B.storage&&(v+=T-G),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=B.storage}}}let S=v%T;return S>0&&(v+=T-S),M.__size=v,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var vl=class{constructor(t={}){let{canvas:e=Cf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=en;let S=0,w=0,A=null,_=-1,y=null,E=new Ie,C=new Ie,P=null,D=new xt(0),O=0,F=e.width,B=e.height,L=1,z=null,G=null,K=new Ie(0,0,F,B),j=new Ie(0,0,F,B),ct=!1,St=new Yi,ot=!1,Z=!1,tt=new ue,ht=new k,Ot=new Ie,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function Mt(){return A===null?L:1}let U=i;function Nt(I,X){return e.getContext(I,X)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",st,!1),U===null){let X="webgl2";if(U=Nt(X,I),U===null)throw Nt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Tt,Bt,Ct,ne,Pt,jt,de,re,N,R,$,rt,ut,nt,Wt,vt,Yt,Kt,Y,lt,Rt,wt,dt,Vt;function V(){Tt=new B_(U),Tt.init(),wt=new gy(U,Tt),Bt=new D_(U,Tt,t,wt),Ct=new py(U,Tt),Bt.reversedDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),ne=new H_(U),Pt=new ey,jt=new my(U,Tt,Ct,Pt,Bt,wt,ne),de=new U_(v),re=new k_(v),N=new K0(U),dt=new P_(U,N),R=new z_(U,N,ne,dt),$=new W_(U,R,N,ne),Y=new G_(U,Bt,jt),vt=new L_(Pt),rt=new ty(v,de,re,Tt,Bt,dt,vt),ut=new yy(v,Pt),nt=new iy,Wt=new ly(Tt),Kt=new R_(v,de,re,Ct,$,p,l),Yt=new dy(v,$,Bt),Vt=new My(U,ne,Bt,Ct),lt=new I_(U,Tt,ne),Rt=new V_(U,Tt,ne),ne.programs=rt.programs,v.capabilities=Bt,v.extensions=Tt,v.properties=Pt,v.renderLists=nt,v.shadowMap=Yt,v.state=Ct,v.info=ne}V();let at=new Pu(v,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Tt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Tt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(I){I!==void 0&&(L=I,this.setSize(F,B,!1))},this.getSize=function(I){return I.set(F,B)},this.setSize=function(I,X,Q=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,B=X,e.width=Math.floor(I*L),e.height=Math.floor(X*L),Q===!0&&(e.style.width=I+"px",e.style.height=X+"px"),this.setViewport(0,0,I,X)},this.getDrawingBufferSize=function(I){return I.set(F*L,B*L).floor()},this.setDrawingBufferSize=function(I,X,Q){F=I,B=X,L=Q,e.width=Math.floor(I*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,I,X)},this.getCurrentViewport=function(I){return I.copy(E)},this.getViewport=function(I){return I.copy(K)},this.setViewport=function(I,X,Q,J){I.isVector4?K.set(I.x,I.y,I.z,I.w):K.set(I,X,Q,J),Ct.viewport(E.copy(K).multiplyScalar(L).round())},this.getScissor=function(I){return I.copy(j)},this.setScissor=function(I,X,Q,J){I.isVector4?j.set(I.x,I.y,I.z,I.w):j.set(I,X,Q,J),Ct.scissor(C.copy(j).multiplyScalar(L).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(I){Ct.setScissorTest(ct=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){G=I},this.getClearColor=function(I){return I.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(I=!0,X=!0,Q=!0){let J=0;if(I){let W=!1;if(A!==null){let pt=A.texture.format;W=pt===Bc||pt===kc||pt===Oc}if(W){let pt=A.texture.type,gt=pt===ii||pt===pi||pt===Pr||pt===Dr||pt===Nc||pt===Fc,Lt=Kt.getClearColor(),bt=Kt.getClearAlpha(),qt=Lt.r,Qt=Lt.g,$t=Lt.b;gt?(x[0]=qt,x[1]=Qt,x[2]=$t,x[3]=bt,U.clearBufferuiv(U.COLOR,0,x)):(g[0]=qt,g[1]=Qt,g[2]=$t,g[3]=bt,U.clearBufferiv(U.COLOR,0,g))}else J|=U.COLOR_BUFFER_BIT}X&&(J|=U.DEPTH_BUFFER_BIT),Q&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Kt.dispose(),nt.dispose(),Wt.dispose(),Pt.dispose(),de.dispose(),re.dispose(),$.dispose(),dt.dispose(),Vt.dispose(),rt.dispose(),at.dispose(),at.removeEventListener("sessionstart",tn),at.removeEventListener("sessionend",er),Le.stop()};function mt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=ne.autoReset,X=Yt.enabled,Q=Yt.autoUpdate,J=Yt.needsUpdate,W=Yt.type;V(),ne.autoReset=I,Yt.enabled=X,Yt.autoUpdate=Q,Yt.needsUpdate=J,Yt.type=W}function st(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function it(I){let X=I.target;X.removeEventListener("dispose",it),_t(X)}function _t(I){Ft(I),Pt.remove(I)}function Ft(I){let X=Pt.get(I).programs;X!==void 0&&(X.forEach(function(Q){rt.releaseProgram(Q)}),I.isShaderMaterial&&rt.releaseShaderCache(I))}this.renderBufferDirect=function(I,X,Q,J,W,pt){X===null&&(X=H);let gt=W.isMesh&&W.matrixWorld.determinant()<0,Lt=Ce(I,X,Q,J,W);Ct.setMaterial(J,gt);let bt=Q.index,qt=1;if(J.wireframe===!0){if(bt=R.getWireframeAttribute(Q),bt===void 0)return;qt=2}let Qt=Q.drawRange,$t=Q.attributes.position,me=Qt.start*qt,Se=(Qt.start+Qt.count)*qt;pt!==null&&(me=Math.max(me,pt.start*qt),Se=Math.min(Se,(pt.start+pt.count)*qt)),bt!==null?(me=Math.max(me,0),Se=Math.min(Se,bt.count)):$t!=null&&(me=Math.max(me,0),Se=Math.min(Se,$t.count));let Fe=Se-me;if(Fe<0||Fe===1/0)return;dt.setup(W,J,Lt,Q,bt);let Re,Ee=lt;if(bt!==null&&(Re=N.get(bt),Ee=Rt,Ee.setIndex(Re)),W.isMesh)J.wireframe===!0?(Ct.setLineWidth(J.wireframeLinewidth*Mt()),Ee.setMode(U.LINES)):Ee.setMode(U.TRIANGLES);else if(W.isLine){let te=J.linewidth;te===void 0&&(te=1),Ct.setLineWidth(te*Mt()),W.isLineSegments?Ee.setMode(U.LINES):W.isLineLoop?Ee.setMode(U.LINE_LOOP):Ee.setMode(U.LINE_STRIP)}else W.isPoints?Ee.setMode(U.POINTS):W.isSprite&&Ee.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)br("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Tt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let te=W._multiDrawStarts,Ue=W._multiDrawCounts,ye=W._multiDrawCount,Cn=bt?N.get(bt).bytesPerElement:1,ir=Pt.get(J).currentProgram.getUniforms();for(let Rn=0;Rn<ye;Rn++)ir.setValue(U,"_gl_DrawID",Rn),Ee.render(te[Rn]/Cn,Ue[Rn])}else if(W.isInstancedMesh)Ee.renderInstances(me,Fe,W.count);else if(Q.isInstancedBufferGeometry){let te=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ue=Math.min(Q.instanceCount,te);Ee.renderInstances(me,Fe,Ue)}else Ee.render(me,Fe)};function oe(I,X,Q){I.transparent===!0&&I.side===bn&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,ie(I,X,Q),I.side=Ri,I.needsUpdate=!0,ie(I,X,Q),I.side=bn):ie(I,X,Q)}this.compile=function(I,X,Q=null){Q===null&&(Q=I),f=Wt.get(Q),f.init(X),b.push(f),Q.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),I!==Q&&I.traverseVisible(function(W){W.isLight&&W.layers.test(X.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let J=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let gt=0;gt<pt.length;gt++){let Lt=pt[gt];oe(Lt,Q,W),J.add(Lt)}else oe(pt,Q,W),J.add(pt)}),f=b.pop(),J},this.compileAsync=function(I,X,Q=null){let J=this.compile(I,X,Q);return new Promise(W=>{function pt(){if(J.forEach(function(gt){Pt.get(gt).currentProgram.isReady()&&J.delete(gt)}),J.size===0){W(I);return}setTimeout(pt,10)}Tt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Zt=null;function Be(I){Zt&&Zt(I)}function tn(){Le.stop()}function er(){Le.start()}let Le=new np;Le.setAnimationLoop(Be),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(I){Zt=I,at.setAnimationLoop(I),I===null?Le.stop():Le.start()},at.addEventListener("sessionstart",tn),at.addEventListener("sessionend",er),this.render=function(I,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(X),X=at.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,X,A),f=Wt.get(I,b.length),f.init(X),b.push(f),tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),St.setFromProjectionMatrix(tt,ti,X.reversedDepth),Z=this.localClippingEnabled,ot=vt.init(this.clippingPlanes,Z),m=nt.get(I,M.length),m.init(),M.push(m),at.enabled===!0&&at.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&Me(pt,X,-1/0,v.sortObjects)}Me(I,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,G),et=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,et&&Kt.addToRenderList(m,I),this.info.render.frame++,ot===!0&&vt.beginShadows();let Q=f.state.shadowsArray;Yt.render(Q,I,X),ot===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(f.setupLights(),X.isArrayCamera){let pt=X.cameras;if(W.length>0)for(let gt=0,Lt=pt.length;gt<Lt;gt++){let bt=pt[gt];nr(J,W,I,bt)}et&&Kt.render(I);for(let gt=0,Lt=pt.length;gt<Lt;gt++){let bt=pt[gt];gs(m,I,bt,bt.viewport)}}else W.length>0&&nr(J,W,I,X),et&&Kt.render(I),gs(m,I,X);A!==null&&w===0&&(jt.updateMultisampleRenderTarget(A),jt.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(v,I,X),dt.resetDefaultState(),_=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],ot===!0&&vt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Me(I,X,Q,J){if(I.visible===!1)return;if(I.layers.test(X.layers)){if(I.isGroup)Q=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(X);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||St.intersectsSprite(I)){J&&Ot.setFromMatrixPosition(I.matrixWorld).applyMatrix4(tt);let gt=$.update(I),Lt=I.material;Lt.visible&&m.push(I,gt,Lt,Q,Ot.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||St.intersectsObject(I))){let gt=$.update(I),Lt=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ot.copy(I.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ot.copy(gt.boundingSphere.center)),Ot.applyMatrix4(I.matrixWorld).applyMatrix4(tt)),Array.isArray(Lt)){let bt=gt.groups;for(let qt=0,Qt=bt.length;qt<Qt;qt++){let $t=bt[qt],me=Lt[$t.materialIndex];me&&me.visible&&m.push(I,gt,me,Q,Ot.z,$t)}}else Lt.visible&&m.push(I,gt,Lt,Q,Ot.z,null)}}let pt=I.children;for(let gt=0,Lt=pt.length;gt<Lt;gt++)Me(pt[gt],X,Q,J)}function gs(I,X,Q,J){let W=I.opaque,pt=I.transmissive,gt=I.transparent;f.setupLightsView(Q),ot===!0&&vt.setGlobalState(v.clippingPlanes,Q),J&&Ct.viewport(E.copy(J)),W.length>0&&Et(W,X,Q),pt.length>0&&Et(pt,X,Q),gt.length>0&&Et(gt,X,Q),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function nr(I,X,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new fn(1,1,{generateMipmaps:!0,type:Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float")?Ir:ii,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));let pt=f.state.transmissionRenderTarget[J.id],gt=J.viewport||E;pt.setSize(gt.z*v.transmissionResolutionScale,gt.w*v.transmissionResolutionScale);let Lt=v.getRenderTarget(),bt=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(D),O=v.getClearAlpha(),O<1&&v.setClearColor(16777215,.5),v.clear(),et&&Kt.render(Q);let Qt=v.toneMapping;v.toneMapping=Di;let $t=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),ot===!0&&vt.setGlobalState(v.clippingPlanes,J),Et(I,Q,J),jt.updateMultisampleRenderTarget(pt),jt.updateRenderTargetMipmap(pt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let me=!1;for(let Se=0,Fe=X.length;Se<Fe;Se++){let Re=X[Se],Ee=Re.object,te=Re.geometry,Ue=Re.material,ye=Re.group;if(Ue.side===bn&&Ee.layers.test(J.layers)){let Cn=Ue.side;Ue.side=pn,Ue.needsUpdate=!0,At(Ee,Q,J,te,Ue,ye),Ue.side=Cn,Ue.needsUpdate=!0,me=!0}}me===!0&&(jt.updateMultisampleRenderTarget(pt),jt.updateRenderTargetMipmap(pt))}v.setRenderTarget(Lt,bt,qt),v.setClearColor(D,O),$t!==void 0&&(J.viewport=$t),v.toneMapping=Qt}function Et(I,X,Q){let J=X.isScene===!0?X.overrideMaterial:null;for(let W=0,pt=I.length;W<pt;W++){let gt=I[W],Lt=gt.object,bt=gt.geometry,qt=gt.group,Qt=gt.material;Qt.allowOverride===!0&&J!==null&&(Qt=J),Lt.layers.test(Q.layers)&&At(Lt,X,Q,bt,Qt,qt)}}function At(I,X,Q,J,W,pt){I.onBeforeRender(v,X,Q,J,W,pt),I.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(v,X,Q,J,I,pt),W.transparent===!0&&W.side===bn&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,v.renderBufferDirect(Q,X,J,W,I,pt),W.side=Ri,W.needsUpdate=!0,v.renderBufferDirect(Q,X,J,W,I,pt),W.side=bn):v.renderBufferDirect(Q,X,J,W,I,pt),I.onAfterRender(v,X,Q,J,W,pt)}function ie(I,X,Q){X.isScene!==!0&&(X=H);let J=Pt.get(I),W=f.state.lights,pt=f.state.shadowsArray,gt=W.state.version,Lt=rt.getParameters(I,W.state,pt,X,Q),bt=rt.getProgramCacheKey(Lt),qt=J.programs;J.environment=I.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(I.isMeshStandardMaterial?re:de).get(I.envMap||J.environment),J.envMapRotation=J.environment!==null&&I.envMap===null?X.environmentRotation:I.envMapRotation,qt===void 0&&(I.addEventListener("dispose",it),qt=new Map,J.programs=qt);let Qt=qt.get(bt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===gt)return zt(I,Lt),Qt}else Lt.uniforms=rt.getUniforms(I),I.onBeforeCompile(Lt,v),Qt=rt.acquireProgram(Lt,bt),qt.set(bt,Qt),J.uniforms=Lt.uniforms;let $t=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&($t.clippingPlanes=vt.uniform),zt(I,Lt),J.needsLights=Xt(I),J.lightsStateVersion=gt,J.needsLights&&($t.ambientLightColor.value=W.state.ambient,$t.lightProbe.value=W.state.probe,$t.directionalLights.value=W.state.directional,$t.directionalLightShadows.value=W.state.directionalShadow,$t.spotLights.value=W.state.spot,$t.spotLightShadows.value=W.state.spotShadow,$t.rectAreaLights.value=W.state.rectArea,$t.ltc_1.value=W.state.rectAreaLTC1,$t.ltc_2.value=W.state.rectAreaLTC2,$t.pointLights.value=W.state.point,$t.pointLightShadows.value=W.state.pointShadow,$t.hemisphereLights.value=W.state.hemi,$t.directionalShadowMap.value=W.state.directionalShadowMap,$t.directionalShadowMatrix.value=W.state.directionalShadowMatrix,$t.spotShadowMap.value=W.state.spotShadowMap,$t.spotLightMatrix.value=W.state.spotLightMatrix,$t.spotLightMap.value=W.state.spotLightMap,$t.pointShadowMap.value=W.state.pointShadowMap,$t.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function Ht(I){if(I.uniformsList===null){let X=I.currentProgram.getUniforms();I.uniformsList=Br.seqWithValue(X.seq,I.uniforms)}return I.uniformsList}function zt(I,X){let Q=Pt.get(I);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function Ce(I,X,Q,J,W){X.isScene!==!0&&(X=H),jt.resetTextureUnits();let pt=X.fog,gt=J.isMeshStandardMaterial?X.environment:null,Lt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Ts,bt=(J.isMeshStandardMaterial?re:de).get(J.envMap||gt),qt=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),$t=!!Q.morphAttributes.position,me=!!Q.morphAttributes.normal,Se=!!Q.morphAttributes.color,Fe=Di;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Fe=v.toneMapping);let Re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ee=Re!==void 0?Re.length:0,te=Pt.get(J),Ue=f.state.lights;if(ot===!0&&(Z===!0||I!==y)){let hn=I===y&&J.id===_;vt.setState(J,I,hn)}let ye=!1;J.version===te.__version?(te.needsLights&&te.lightsStateVersion!==Ue.state.version||te.outputColorSpace!==Lt||W.isBatchedMesh&&te.batching===!1||!W.isBatchedMesh&&te.batching===!0||W.isBatchedMesh&&te.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&te.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&te.instancing===!1||!W.isInstancedMesh&&te.instancing===!0||W.isSkinnedMesh&&te.skinning===!1||!W.isSkinnedMesh&&te.skinning===!0||W.isInstancedMesh&&te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&te.instancingMorph===!1&&W.morphTexture!==null||te.envMap!==bt||J.fog===!0&&te.fog!==pt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==vt.numPlanes||te.numIntersection!==vt.numIntersection)||te.vertexAlphas!==qt||te.vertexTangents!==Qt||te.morphTargets!==$t||te.morphNormals!==me||te.morphColors!==Se||te.toneMapping!==Fe||te.morphTargetsCount!==Ee)&&(ye=!0):(ye=!0,te.__version=J.version);let Cn=te.currentProgram;ye===!0&&(Cn=ie(J,X,W));let ir=!1,Rn=!1,to=!1,Ne=Cn.getUniforms(),On=te.uniforms;if(Ct.useProgram(Cn.program)&&(ir=!0,Rn=!0,to=!0),J.id!==_&&(_=J.id,Rn=!0),ir||y!==I){Ct.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ne.setValue(U,"projectionMatrix",I.projectionMatrix),Ne.setValue(U,"viewMatrix",I.matrixWorldInverse);let _n=Ne.map.cameraPosition;_n!==void 0&&_n.setValue(U,ht.setFromMatrixPosition(I.matrixWorld)),Bt.logarithmicDepthBuffer&&Ne.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ne.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,Rn=!0,to=!0)}if(W.isSkinnedMesh){Ne.setOptional(U,W,"bindMatrix"),Ne.setOptional(U,W,"bindMatrixInverse");let hn=W.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Ne.setValue(U,"boneTexture",hn.boneTexture,jt))}W.isBatchedMesh&&(Ne.setOptional(U,W,"batchingTexture"),Ne.setValue(U,"batchingTexture",W._matricesTexture,jt),Ne.setOptional(U,W,"batchingIdTexture"),Ne.setValue(U,"batchingIdTexture",W._indirectTexture,jt),Ne.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&Ne.setValue(U,"batchingColorTexture",W._colorsTexture,jt));let kn=Q.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&Y.update(W,Q,Cn),(Rn||te.receiveShadow!==W.receiveShadow)&&(te.receiveShadow=W.receiveShadow,Ne.setValue(U,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(On.envMap.value=bt,On.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(On.envMapIntensity.value=X.environmentIntensity),Rn&&(Ne.setValue(U,"toneMappingExposure",v.toneMappingExposure),te.needsLights&&xe(On,to),pt&&J.fog===!0&&ut.refreshFogUniforms(On,pt),ut.refreshMaterialUniforms(On,J,L,B,f.state.transmissionRenderTarget[I.id]),Br.upload(U,Ht(te),On,jt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Br.upload(U,Ht(te),On,jt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ne.setValue(U,"center",W.center),Ne.setValue(U,"modelViewMatrix",W.modelViewMatrix),Ne.setValue(U,"normalMatrix",W.normalMatrix),Ne.setValue(U,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let hn=J.uniformsGroups;for(let _n=0,dh=hn.length;_n<dh;_n++){let xs=hn[_n];Vt.update(xs,Cn),Vt.bind(xs,Cn)}}return Cn}function xe(I,X){I.ambientLightColor.needsUpdate=X,I.lightProbe.needsUpdate=X,I.directionalLights.needsUpdate=X,I.directionalLightShadows.needsUpdate=X,I.pointLights.needsUpdate=X,I.pointLightShadows.needsUpdate=X,I.spotLights.needsUpdate=X,I.spotLightShadows.needsUpdate=X,I.rectAreaLights.needsUpdate=X,I.hemisphereLights.needsUpdate=X}function Xt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,X,Q){let J=Pt.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Pt.get(I.texture).__webglTexture=X,Pt.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,X){let Q=Pt.get(I);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let Jt=U.createFramebuffer();this.setRenderTarget=function(I,X=0,Q=0){A=I,S=X,w=Q;let J=!0,W=null,pt=!1,gt=!1;if(I){let bt=Pt.get(I);if(bt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(bt.__webglFramebuffer===void 0)jt.setupRenderTarget(I);else if(bt.__hasExternalTextures)jt.rebindTextures(I,Pt.get(I.texture).__webglTexture,Pt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let $t=I.depthTexture;if(bt.__boundDepthTexture!==$t){if($t!==null&&Pt.has($t)&&(I.width!==$t.image.width||I.height!==$t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(gt=!0);let Qt=Pt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?W=Qt[X][Q]:W=Qt[X],pt=!0):I.samples>0&&jt.useMultisampledRTT(I)===!1?W=Pt.get(I).__webglMultisampledFramebuffer:Array.isArray(Qt)?W=Qt[Q]:W=Qt,E.copy(I.viewport),C.copy(I.scissor),P=I.scissorTest}else E.copy(K).multiplyScalar(L).floor(),C.copy(j).multiplyScalar(L).floor(),P=ct;if(Q!==0&&(W=Jt),Ct.bindFramebuffer(U.FRAMEBUFFER,W)&&J&&Ct.drawBuffers(I,W),Ct.viewport(E),Ct.scissor(C),Ct.setScissorTest(P),pt){let bt=Pt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,Q)}else if(gt){let bt=X;for(let qt=0;qt<I.textures.length;qt++){let Qt=Pt.get(I.textures[qt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+qt,Qt.__webglTexture,Q,bt)}}else if(I!==null&&Q!==0){let bt=Pt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bt.__webglTexture,Q)}_=-1},this.readRenderTargetPixels=function(I,X,Q,J,W,pt,gt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){Ct.bindFramebuffer(U.FRAMEBUFFER,bt);try{let qt=I.textures[Lt],Qt=qt.format,$t=qt.type;if(!Bt.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=I.width-J&&Q>=0&&Q<=I.height-W&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(X,Q,J,W,wt.convert(Qt),wt.convert($t),pt))}finally{let qt=A!==null?Pt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(I,X,Q,J,W,pt,gt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=Pt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt)if(X>=0&&X<=I.width-J&&Q>=0&&Q<=I.height-W){Ct.bindFramebuffer(U.FRAMEBUFFER,bt);let qt=I.textures[Lt],Qt=qt.format,$t=qt.type;if(!Bt.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Lt),U.readPixels(X,Q,J,W,wt.convert(Qt),wt.convert($t),0);let Se=A!==null?Pt.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(U.FRAMEBUFFER,Se);let Fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rf(U,Fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,me),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(me),U.deleteSync(Fe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,X=null,Q=0){let J=Math.pow(2,-Q),W=Math.floor(I.image.width*J),pt=Math.floor(I.image.height*J),gt=X!==null?X.x:0,Lt=X!==null?X.y:0;jt.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,gt,Lt,W,pt),Ct.unbindTexture()};let ve=U.createFramebuffer(),he=U.createFramebuffer();this.copyTextureToTexture=function(I,X,Q=null,J=null,W=0,pt=null){pt===null&&(W!==0?(br("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let gt,Lt,bt,qt,Qt,$t,me,Se,Fe,Re=I.isCompressedTexture?I.mipmaps[pt]:I.image;if(Q!==null)gt=Q.max.x-Q.min.x,Lt=Q.max.y-Q.min.y,bt=Q.isBox3?Q.max.z-Q.min.z:1,qt=Q.min.x,Qt=Q.min.y,$t=Q.isBox3?Q.min.z:0;else{let kn=Math.pow(2,-W);gt=Math.floor(Re.width*kn),Lt=Math.floor(Re.height*kn),I.isDataArrayTexture?bt=Re.depth:I.isData3DTexture?bt=Math.floor(Re.depth*kn):bt=1,qt=0,Qt=0,$t=0}J!==null?(me=J.x,Se=J.y,Fe=J.z):(me=0,Se=0,Fe=0);let Ee=wt.convert(X.format),te=wt.convert(X.type),Ue;X.isData3DTexture?(jt.setTexture3D(X,0),Ue=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(jt.setTexture2DArray(X,0),Ue=U.TEXTURE_2D_ARRAY):(jt.setTexture2D(X,0),Ue=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ye=U.getParameter(U.UNPACK_ROW_LENGTH),Cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),ir=U.getParameter(U.UNPACK_SKIP_PIXELS),Rn=U.getParameter(U.UNPACK_SKIP_ROWS),to=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Re.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Re.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,qt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$t);let Ne=I.isDataArrayTexture||I.isData3DTexture,On=X.isDataArrayTexture||X.isData3DTexture;if(I.isDepthTexture){let kn=Pt.get(I),hn=Pt.get(X),_n=Pt.get(kn.__renderTarget),dh=Pt.get(hn.__renderTarget);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,_n.__webglFramebuffer),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,dh.__webglFramebuffer);for(let xs=0;xs<bt;xs++)Ne&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(I).__webglTexture,W,$t+xs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.get(X).__webglTexture,pt,Fe+xs)),U.blitFramebuffer(qt,Qt,gt,Lt,me,Se,gt,Lt,U.DEPTH_BUFFER_BIT,U.NEAREST);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||Pt.has(I)){let kn=Pt.get(I),hn=Pt.get(X);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,ve),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,he);for(let _n=0;_n<bt;_n++)Ne?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kn.__webglTexture,W,$t+_n):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,kn.__webglTexture,W),On?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,pt,Fe+_n):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,pt),W!==0?U.blitFramebuffer(qt,Qt,gt,Lt,me,Se,gt,Lt,U.COLOR_BUFFER_BIT,U.NEAREST):On?U.copyTexSubImage3D(Ue,pt,me,Se,Fe+_n,qt,Qt,gt,Lt):U.copyTexSubImage2D(Ue,pt,me,Se,qt,Qt,gt,Lt);Ct.bindFramebuffer(U.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else On?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(Ue,pt,me,Se,Fe,gt,Lt,bt,Ee,te,Re.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Ue,pt,me,Se,Fe,gt,Lt,bt,Ee,Re.data):U.texSubImage3D(Ue,pt,me,Se,Fe,gt,Lt,bt,Ee,te,Re):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,me,Se,gt,Lt,Ee,te,Re.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,me,Se,Re.width,Re.height,Ee,Re.data):U.texSubImage2D(U.TEXTURE_2D,pt,me,Se,gt,Lt,Ee,te,Re);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,ir),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,to),pt===0&&X.generateMipmaps&&U.generateMipmap(Ue),Ct.unbindTexture()},this.initRenderTarget=function(I){Pt.get(I).__webglFramebuffer===void 0&&jt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?jt.setTextureCube(I,0):I.isData3DTexture?jt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?jt.setTexture2DArray(I,0):jt.setTexture2D(I,0),Ct.unbindTexture()},this.resetState=function(){S=0,w=0,A=null,Ct.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};function Wo(n,t){return{x:12.67+.94*Math.floor(n/5),z:[0,1.23,-1.23,2.46,-2.46][n%5],height:7.1*t[n].p/t[0].p}}function ap(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h}){let u="#ffb44a",d="#ffdb83",p="#191e34",{ranking:x}=n;s(14.04,4.45,u),r(11.98,u);let g=-2.37,m=6.14/x.length;x.forEach(({token:f,p:M},b)=>{let v=n.vocab.indexOf(f),T=(b-(x.length-1)/2)*m;n.unembedding[v].forEach((C,P)=>{let D=C*n.final.output[P],O=new xt(D>=0?"#ffbc63":"#b188e5").multiplyScalar(.028+.5*Math.tanh(Math.abs(D)*2));i(12.02,.29*(P-7.5),T,.022,.178,m*.66,O)});let{height:S,x:w,z:A}=Wo(b,x),_=g+S,y=M/x[0].p,E=new xt(d).multiplyScalar(.55+.45*Math.sqrt(y));h("Output",2,w,(_-2.86)/2,A,.85,_+2.98,1.06,0,n.tokens.length-1,f+" \xB7 "+(M*100).toFixed(2)+"%",b),e(w,-2.64,A,.86,.51,1.08,p),i(w,-2.39,A,.835,.042,1.04,u),e(w,g+S/2,A,.74,S,.94,"#393049");for(let C of[-1,1])i(w+C*.38,g+S/2,A,.025,S,.2,E),i(w,g+S/2,A+C*.47,.46,S,.025,new xt(u).multiplyScalar(.32)),i(w+C*.28,g+S/2,A+.482,.042,S,.025,E);for(let C=.12;C<S-.06;C+=.25)i(w+.39,g+C,A,.024,.049,.87,E),i(w-.39,g+C,A,.024,.049,.87,E);i(w,_,A,.81,.064,1.014,E),l(f,"#fff0d1",w,_+.04,A,.76,.31,"up"),o(w,_+.16,A,b<3?2.25:1,u),c(w+.4,g,A,2,S,.28+.11*y,d),a(C=>t(12.025+(w-12.025)*C,-2.47+.33*Math.sin(Math.PI*C),T+(A-T)*C),8,.013+.033*y,E)})}function bl(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Ml=Array.from({length:127},(n,t)=>bl(t));function by(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Ml[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Ml[o]?s=o:i=o}let r=(Ml[s]+Ml[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function cp(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,u)=>{let d=i?.pages[u];if(d&&l===i.pageSize&&(u+1)*l<=i.count)return d;let p=new Uint8Array(l*a);return d&&p.set(d.subarray(0,p.length)),p});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function Du(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function lp(n,t,e){let i=Du(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,by(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let u=4+Math.floor(c/2);i.setUint8(u,c%2?i.getUint8(u)&15|(h&15)<<4:h&15)}})}function Xo(n,t){let e=Du(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>bl(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Sl(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=Xo(i,t),l=s[t].payload,c=l.map((T,S)=>a.values[S]-T),h=Math.max(...c.map(Math.abs)),u=Math.sqrt(c.reduce((T,S)=>T+S*S,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(T=>Math.abs(T)===h),p=r+Math.floor(d*o/8),x=Du(i,t),g=o===32?x.getUint32(p,!0):x.getUint8(p),f=(o===4?g>>4*(d%2)&15:g).toString(2).padStart(o,"0"),b=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+p;return{packet:a,reference:l,errors:c,rmse:u,maximum:h,d,binary:f,raw:g,pageByte:v,name:b}}var mn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),gn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),wl=(n,t)=>n.map((e,i)=>e+t[i]);function Vs(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function Sy(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Lu=new Map;function Uu(n,t,e){let i=[e,n.length,t].join("/");if(!Lu.has(i)){let s=Sy([...i].reduce((r,o)=>Math.imul(31,r)+o.charCodeAt(0),17));Lu.set(i,mn(t,()=>n.map(()=>(s()-.5)*Math.sqrt(12/n.length))))}return Lu.get(i)}function hp(n,t,e){return Uu(n,t,e).map(i=>gn(i,n))}function qo(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=gn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function ts(n,t){return mn(n/2,e=>t/1e4**(2*e/n))}function wy(n,t){let e=ts(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var Nu={architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Fu(n){return hp([1],16,"token/"+n)}function Ou(n,t={},e=null){let i={...Nu,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a="the future is built with light we explore a world of machines learn to see through time and space".split(" "),l=r.map(w=>Fu(w,i)),c=r.map((w,A)=>{let _=ts(16,A);return mn(16,y=>i.position==="Sinusoidal"?Math.sin(_[Math.floor(y/2)]+y%2*Math.PI/2):0)}),h=l.map((w,A)=>wl(w,c[A])),u=h,d=i.attention==="MLA",p={GQA:2,MQA:1}[i.attention]||4,x=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((w,A)=>r[A]===w)?e.tokens.length:0,g=i.architecture==="Encoder",m=i.architecture==="Encoder\u2013decoder"?x?e.encoder:Ou(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,f=mn(3,w=>{let A=(g?"source/":"")+w+"/",_=(F,B,L)=>hp(F,B,A+L),y=(F,B)=>i.position==="RoPE"?wy(F,B):F,E=e?.layers[w],C=cp(r.length,d?4:p*8,i,x?E.store:null),P=u.map((F,B)=>{let L=B<x?E.cache[B].pre:qo(F,i.norm),z=B<x?E.cache[B].q0:mn(4,ot=>_(L.output,4,"Q"+ot)),G=B<x&&!d?E.cache[B].k0:d?null:mn(p,ot=>_(L.output,4,"K"+ot)),K=E?.cache[B]?.payload;B>=x&&(K=d?_(L.output,4,"latent"):[...G.flatMap(ot=>y(ot,B)),...mn(p,ot=>_(L.output,4,"V"+ot)).flat()],lp(C,B,K));let{values:j}=Xo(C,B),ct=d?j:null,St=d?mn(p,ot=>_(ct,4,"K"+ot)):G;return{pre:L,payload:K,latent:ct,q0:z,k0:St,Q:z.map(ot=>y(ot,B)),K:mn(p,ot=>d?y(St[ot],B):j.slice(ot*4,ot*4+4)),V:mn(p,ot=>d?_(ct,4,"V"+ot):j.slice((p+ot)*4,(p+ot+1)*4))}}),D=m?x?E.memory:m.context.map(F=>({K:mn(4,B=>_(F,4,"crossK"+B)),V:mn(4,B=>_(F,4,"crossV"+B))})):null,O=P.map(({Q:F},B)=>{if(B<x){let et=E.rows[B];return{...et,heads:et.heads.map(Mt=>({...Mt,scores:[...Mt.scores,-1/0],weights:[...Mt.weights,0]}))}}let L=F.map((et,Mt)=>{let U=Math.floor(Mt*p/4),Nt=P.map(({K:Ct},ne)=>!g&&(ne>B||i.mask==="Window 4"&&B-ne>=4)?-1/0:gn(et,Ct[U])/2),Tt=Vs(Nt),Bt=mn(4,Ct=>Tt.reduce((ne,Pt,jt)=>ne+Pt*P[jt].V[U][Ct],0));return{group:U,scores:Nt,weights:Tt,value:Bt}}),z=_(L.flatMap(et=>et.value),16,"O"),G=wl(u[B],z),K=G,j=null;if(D){let et=qo(G,i.norm),Mt=mn(4,Nt=>{let Tt=_(et.output,4,"crossQ"+Nt),Bt=D.map(Pt=>gn(Tt,Pt.K[Nt])/2),Ct=Vs(Bt),ne=mn(4,Pt=>Ct.reduce((jt,de,re)=>jt+de*D[re].V[Nt][Pt],0));return{q:Tt,scores:Bt,weights:Ct,value:ne}}),U=_(Mt.flatMap(Nt=>Nt.value),16,"crossO");j={pre:et,heads:Mt,update:U},K=wl(G,U)}let ct=qo(K,i.norm),St=i.mlp==="MoE"?Vs(_(ct.output,4,"router")):[1],ot=St.indexOf(Math.max(...St)),Z=_(ct.output,32,"gate"+ot),tt=_(ct.output,32,"up"+ot),ht=Z.map((et,Mt)=>et/(1+Math.exp(-et))*tt[Mt]),Ot=Uu(ht,16,A+"down"+ot),H=Ot.map(et=>gn(et,ht)*St[ot]);return{heads:L,attention:z,selfResidual:G,cross:j,residual:K,post:ct,routing:St,expert:ot,gate:Z,up:tt,product:ht,downWeights:Ot,down:H,output:wl(K,H)}});return u=O.map(F=>F.output),{cache:P,rows:O,store:C,memory:D}});if(g)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:f,groups:p,reuse:x,context:u.map(w=>qo(w,i.norm).output)};let M=qo(u.at(-1),i.norm),b=Uu(M.output,a.length,"unembed"),v=b.map(w=>gn(w,M.output)),{ranking:T,probabilities:S}=Yo({vocab:a,logits:v},i.temperature);return{tokens:r,tokenCount:o,encoder:m,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:f,final:M,unembedding:b,logits:v,probabilities:S,ranking:T,groups:p,reuse:x}}function Yo({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=Vs(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function Tl(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function El(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}var gi=(...n)=>new k(...n),{smoothstep:ku}=De,Hs=2450,up=3700;function Ty({ranking:n,rank:t,count:e,loop:i}){let{x:s,z:r,height:o}=Wo(t,n),a=gi(s,o-2.18,r),l=Math.min(16,e+1),c=.5*(l-1)*Math.min(.94,6/l);return new Ki(i?[a,gi(s,o-1.02,r),gi(13.48,5.38,3.61),gi(6.88,6.77,4.4),gi(-1.1,6.68,4.15),gi(-8.2,5.65,4.08),gi(-12.52,3.68,c+.48),gi(-13,1.134,c)]:[a,gi(s,o-1.17,r),gi(s,o-.54,r)])}function dp(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(p,x)=>new pe({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:Sn,vertexShader:p,fragmentShader:x}),s=i(`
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
  }`),o,a,l,c,h;function u(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function d(p){u(),o=p,a=Ty(p),l=new ce(new Co(a,p.loop?112:8,.037,6),s);let x=new fe,g=[],m=[],f=p.loop?608:54;for(let M=0;M<f;M++)g.push(...a.getPointAt(M/f).toArray()),m.push(M/f,M*.61803399%1,M*.821955%1);x.setAttribute("position",new ee(g,3)),x.setAttribute("seed",new ee(m,3)),c=new ui(x,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[p.token],values:[Fu(p.token,p.cfg)]}}return p=>{if(!p||p.elapsed>(p.loop?Hs:up))return u(),null;p!==o&&d(p);let x=p.elapsed/(p.loop?Hs:up),g=ku(x,0,p.loop?1:.28),m=ku(x,0,.075)*(p.loop?1:1-ku(x,.77,1));return e.head.value=g,e.alpha.value=m,{step:h,sample:!0,pose:a.getPointAt(g),phase:x,fade:m}}}var ri=n=>document.getElementById(n),Bu=n=>(100*n).toFixed(3)+"%";function fp(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),ri("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+Bu(n.p),ri("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",ri("usedTemperature").textContent=String(c),ri("resumeLoop").hidden=!e,e&&(ri("resumeLoop").onclick=e);let h=ri("cdf"),u=ri("probe"),d=ri("bands"),p=0;for(let[g,m]of s.entries()){let f=g===s.length-1?1:Math.min(1,p+m.p),M=p+(f-p)/2,b=document.createElement("span");b.style.width=m.p*100+"%",b.title=m.token+" \xB7 "+Bu(m.p),h.append(b);let v=document.createElement("button");v.title="["+p+", "+f+")",v.disabled=!(p<f),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=g+1+"  "+m.token,v.children[1].textContent=Bu(m.p),v.children[2].textContent="\u03A3 "+f.toFixed(6),v.onclick=()=>x(M),g===r&&v.classList.add("actual"),d.append(v),p=f}function x(g){u.value=g;let m=Tl(n,g);ri("probeWord").textContent="r = "+g.toFixed(7)+" \u2192 "+m.token+`
[`+m.low.toFixed(7)+", "+m.high.toFixed(7)+")",ri("probeWord").title=g+" in ["+m.low+", "+m.high+")",h.style.setProperty("--at",g*100+"%"),[...h.children].forEach((f,M)=>{f.classList.toggle("chosen",M===m.rank),d.children[M].setAttribute("aria-pressed",String(M===m.rank))})}u.oninput=()=>x(Math.min(1-Number.EPSILON/2,u.valueAsNumber)),ri("originalDraw").onclick=()=>x(o),x(o)}var zu=[3,4,5,6,7,10,"encoder","cross"],pp={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function Ey(n,t){if(!pp[n])return null;let[e,i,s,...r]=pp[n];return{x:e+(zu.includes(n)?7*t:0),y:i,z:s,size:r}}function gp(n,t){let e={tone:{value:new xt},dimensions:{value:new k}},i=new pe({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,vertexShader:`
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
    }`}),s=new ce(new nn,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var mp=n=>document.querySelector(n);function xp({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=mp("#content"),h=n.map(([T,S,w],A)=>({stage:A,name:T,tone:w,count:e.filter(_=>_.stage===A).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let u=document.createElement("div");u.id="destinations";let d=Math.max(0,h.findIndex(T=>T.stage===i)),p=0,x=[],g=[];u.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=u.querySelector(".blockSwitch div");for(let T=0;T<3;T++){let S=document.createElement("button");S.textContent=String(T+1),S.setAttribute("aria-label","Block "+(T+1)),S.onclick=()=>f(T),g.push(S),m.append(S)}function f(T){s=(T+3)%3,g.forEach((S,w)=>S.setAttribute("aria-pressed",String(w===s))),x.forEach(([S],w)=>{let{stage:A}=h[w];S.href="#flight/"+(r&&A===0?"dual":A)+(zu.includes(A)?"/"+(s+1):"")}),M(d,p)}function M(T,S,w=!1){d=T,p=Math.max(0,Math.min(S,x[T].length-1));let A=x[d][p],{stage:_,tone:y}=h[d];mp("#heading").textContent="Flight map \xB7 "+e.length,u.querySelector(".blockSwitch span").textContent=zu.includes(_)?"Block "+(s+1):"Block";for(let E of x)E[0].parentNode.classList.toggle("highlighted",E.includes(A));if(t.locate(Ey(_,s),y),w){A.focus({preventScroll:!0});let E=c.closest("aside"),C=A.getBoundingClientRect(),P=E.getBoundingClientRect(),D=u.firstChild.getBoundingClientRect().bottom;C.top<D?E.scrollTop+=C.top-D-4:C.bottom>P.bottom-4&&(E.scrollTop+=C.bottom-P.bottom+8)}}function b(T,S){let w=(d+S+h.length)%h.length;M(w,Math.max(0,p+T),!0)}for(let[T,{name:S,stage:w,count:A,tone:_}]of h.entries()){if(w==="encoder"){let P=document.createElement("small");P.textContent="Encoder\u2013decoder",u.append(P)}let y=document.createElement("div");y.className="destination",y.style.setProperty("--tone",_);let E=document.createElement("a");E.textContent=S,E.setAttribute("aria-label","Fly to "+S),w===i&&E.setAttribute("aria-current","location"),E.dataset.place=w,E.onclick=P=>{P.ctrlKey||P.shiftKey||P.altKey||P.metaKey||(P.preventDefault(),a(E.hash))};let C=[E];if(A){let P=document.createElement("button");P.textContent=A,P.title="Browse "+A+" entries",P.setAttribute("aria-label","Browse "+A+" "+S+" entries"),P.onclick=()=>l(w),C.push(P)}C.forEach((P,D)=>{P.onfocus=()=>M(T,D),P.onpointerenter=O=>{O.pointerType!=="touch"&&M(T,D)},y.append(P)}),x.push(C),u.append(y)}c.replaceChildren(u),f(s);let v=()=>{let T=innerWidth/innerHeight,S=innerWidth<=760,w=(S?new k(-10,49,17):new k(-11,32,23)).multiplyScalar(S?Math.max(1,.66/T):Math.max(.91,1.67/T));r&&w.multiplyScalar(S?1.05:1.16),t.fly(new k(0,.22,r?-4.9:.61),w)};return v(),M(d,0,!0),{view:v,end(){t.locate(null),u.remove()},key(T){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[T])return b(...S[T]),!0;if(T==="[")f(s-1);else if(T==="]")f(s+1);else return!1;return!0},pad(T){if(T(1)){o();return}(T(4)||T(5))&&f(s+(T(4)?-1:1)),(T(12)||T(13))&&b(0,T(12)?-1:1),(T(14)||T(15))&&b(T(14)?-1:1,0),T(0)&&x[d][p].click()}}}function es(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],u=h.rows[c],d=(t?u.cross:u).heads[s],p=t?h.memory:h.cache,x=t?s:d.group,g=t?d.q:h.cache[c].Q[s],{weights:m,scores:f,value:M}=d,b=m.indexOf(Math.max(...m)),v=l[r]===void 0?b:r,T=p[v].K[x],S=p[v].V[x],w=g.map((_,y)=>_*T[y]/Math.sqrt(g.length)),A=S.map(_=>_*m[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:x,Q:g,K:T,V:S,weights:m,scores:f,value:M,scaled:w,contribution:A,layer:e,cross:t,best:b}}var xi=n=>document.getElementById(n),Ay=`<section id="signal">
<div class="signalBar">
<button id="priorStep" aria-label="Previous operation">\u2190</button>
<button id="resumeSignal">\u25B6 Resume</button>
<button id="nextStep" aria-label="Next operation">\u2192</button>
</div>
<p id="stepName"></p>
<label>Token<select id="packetLane"></select></label>
<div id="flowCells"></div>
<output id="datum"></output>
<p id="stepDescription"></p>
</section>`;function Cy(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. The keys and values are stored separately.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?"This demo uses a seeded embedding per token.":"Normalized encoder output for cross-attention."}function _p(n,t,e,i){n("Live tensor",Ay,!0);let s=xi("packetLane"),r=0,o;xi("priorStep").onclick=()=>t(-1),xi("nextStep").onclick=()=>t(1),xi("resumeSignal").onclick=e;function a({step:l},c,h){if(l===o)return;let u=c.indexOf(l);o=l,xi("stepName").textContent=u+1+" / "+c.length+" \xB7 "+l.label,xi("priorStep").disabled=u===0,xi("nextStep").disabled=u===c.length-1;let d=Math.max(l.focus,l.skip);i=i>=d&&i<l.tokens.length?i:l.tokens.length-1,s.replaceChildren();for(let m=d;m<l.tokens.length;m++)s.add(new Option(m+1+" \xB7 "+l.tokens[m],m));s.value=i,s.disabled=s.length<2;let p=!!l.values.length,x=xi("flowCells");x.classList.toggle("vocabulary",!p);function g(){let m=p?l.values[i-l.focus]:l.label==="Logits"?h.logits:h.probabilities;r>=m.length&&(r=0),x.replaceChildren();let f=M=>{r=M;for(let[b,v]of Array.from(x.children).entries())v.setAttribute("aria-pressed",String(b===M));xi("datum").textContent=(p?"C"+(M+1):h.vocab[M])+" = "+m[M]};for(let[M,b]of m.entries()){let v=document.createElement("button"),T=p?"C"+(M+1):h.vocab[M];v.title=T+" = "+b,v.setAttribute("aria-label",v.title),v.dataset.value=b,v.textContent=p?b.toFixed(3):T+" "+b.toFixed(3),v.style.setProperty("--fill",b<0?"255 64 138":"31 255 209"),v.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(b))),v.onclick=()=>f(M),x.append(v)}f(r)}s.onchange=()=>{i=+s.value,g()},g(),xi("stepDescription").textContent=Cy(l,h.cfg)+(p?" Mint is nonnegative. Pink is negative.":"")+(l.skip&&l.values.length>1?" "+l.skip+" cached tokens skipped.":"")}return a}var vp=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),Al=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function yp(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,u,d,p,x,g=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+u,section:d,values:p,readout:x,layer:g,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:u,rows:d,store:p}]of r.entries()){let x=-9.6+7*h,g=(b,v,...T)=>l(x+b,"Block "+(h+1)+" \xB7 "+v,...T,h),m=d.at(-1),f=o.norm,M=b=>d.map(v=>v[b]);g(0,f,"Normalization",u.map(b=>b.pre.output),Al(f,u.at(-1).pre)),g(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",u.map(b=>b.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+p.bytes+" B \xB7 "+e.reuse+" reused tokens"),g(1.26,"Weighted values","Attention",d.map(b=>b.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+vp(m.heads[0].weights)),g(1.72,"Attention","Attention",M("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),g(2.69,"Residual","Residual",M("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(g(2.805,f,"Normalization",d.map(b=>b.cross.pre.output),Al(f,m.cross.pre)),g(2.92,"Cross-attention","Cross-attention",d.map(b=>b.cross.update),"Source \xB7 "+vp(m.cross.heads[0].weights)),g(3.15,"Residual","Residual",M("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),g(3.42,f,"Normalization",d.map(b=>b.post.output),Al(f,m.post)),g(4.88,"Feed-forward","Feed-forward",M("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),g(6.22,"Residual","Residual",M("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2);else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),u=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+Al(o.norm,e.final),2,u),l(13.46,"Logits","Output",[],h,2,u),l(14.87,"Sampling","Output",[],h,2,u)}return a}function Ry(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function Mp(n,t){let e=n.encoder&&!n.reuse?3200:0,i=t>8e3?.17:0,s=yp(n),r=e?yp(n,!0):[],o=[...r,...s];function a(c){let h=c<e,u=h?c/e:((c-e)/t-i)/(1-i);return{...Ry(h?r:s,u),elapsed:c,done:c>=e+t}}function l(c){let h=Math.min(o.length-1,Math.max(0,c))+.33;return h<r.length?h/r.length*e:e+t*(i+(1-i)*(h-r.length)/s.length)}return{steps:o,trace:a,seek:l,prefill:e,duration:t}}function Ko(n,t){let e=n/t,i=e<.9,s=i?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t);return{target:[-1.6,.02,0],offset:(i?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(r=>s*r)}}var Xn=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function bp(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var Py=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],Iy={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function Dy(n){let t=Xn.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[bp(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=bp(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,u,d=1]=Py[o],p=t[o]++,x=Math.ceil(e[o]/d),g=Math.floor(p/x),m=p%x,f=h<0?-1:1,M=Math.min(x,e[o]-x*g),b=Math.ceil(M/u),v=[l+7*g+f*(m%u-(u-1)/2)*.38,c+.36*(b-1-Math.floor(m/u)),h];return{id:a,stage:o,bank:g,point:v,index:p,total:e[o],banks:d,side:f,rack:{center:[l+7*g,c+.18*(b-1),h],cols:u,rows:b},raw:r,search:(Xn[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}async function Sp(){let n=Dy(Object.fromEntries(await Promise.all(Object.entries(Iy).map(async([t,e])=>{let i=await fetch("./data/"+e+".json");if(!i.ok)throw Error(e);return[t,await i.json()]}))));if(n.length!==256||new Set(n.map(t=>t.id)).size!==256)throw Error("Incomplete atlas");return n}var Vr=n=>document.querySelector(n),xn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Zo=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Hu=n=>n.raw.slug||n.raw.id,Vu=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],wp={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},Cl=["#66e6db","#9daeff","#ffbd80","#f599be"];function Ly(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+Cl[i%Cl.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+Cl[i%Cl.length]+'"><span>'+xn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function Uy(n,t){return n==="composition"?Ly(t):n==="formula"?'<code class="formula" role="math">'+xn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+xn(e)+'">'+xn(e)+"</button>").join(""):n==="claimX"?xn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":xn(t)}function Ny(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function Fy(n,t){let e=n.raw,i=t.raw;return Hu(n)===Hu(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Gu(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function Tp(n,t,{panel:e,close:i,highlight:s}){let r=Xn.map((u,d)=>n.filter(p=>p.stage===d)),o=n.map(u=>{let d=u.raw,p=Zo(d.name);return{entry:u,name:p,compact:p.replaceAll(" ",""),slug:Zo(Hu(u)),aliases:(d.aliases||[]).map(Zo),terms:Zo(u.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(u=>[u.id,u]));function l(u){let d=Xn[u.stage]+(Vu(u)===Xn[u.stage]?"":" / "+Vu(u));return'<a class="result" style="--c:'+t[u.stage][2]+'" href="#node/'+u.id+'">'+xn(u.raw.name)+"<small>"+xn(d)+" \xB7 "+xn(u.raw.family)+" \xB7 "+u.raw.year+"</small></a>"}function c(u=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+Xn.map((f,M)=>'<option value="'+M+'">'+f+" \xB7 "+r[M].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let p=Vr("#query"),x=Vr("#district"),g=Vr("#matches");p.value=d,x.value=u;function m(){s(null);let f=Zo(p.value),M=f.split(" "),b=o.filter(({entry:v})=>x.value==="-1"||v.stage===+x.value).map(v=>({e:v.entry,score:Ny(v,f,M)})).filter(v=>v.score>=0).sort((v,T)=>T.score-v.score);g.innerHTML=b.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',b.length||(Vr("#resetFilter").onclick=()=>c()),Vr("#total").textContent=b.length+" of "+n.length+" entries"}p.oninput=x.onchange=m,m(),p.focus(),d&&p.select(),p.onkeydown=f=>{f.key==="Enter"&&g.querySelector("a")?.click(),f.key==="ArrowDown"&&(f.preventDefault(),g.querySelector("a")?.focus())},g.onkeydown=f=>{if(!["ArrowDown","ArrowUp"].includes(f.key))return;f.preventDefault(),f.stopPropagation();let M=f.key==="ArrowDown"?f.target.nextElementSibling:f.target.previousElementSibling;M?M.focus():f.key==="ArrowUp"&&p.focus()},g.onfocusin=g.onpointerover=f=>{let M=f.target.closest("a");M&&s(a.get(M.hash.slice(6)))},g.onfocusout=g.onpointerleave=()=>s(null)}function h(u){let{raw:d,stage:p,bank:x,banks:g}=u,m=r[p],f=t[p][2],M=Xn[p]+(g>1?" / Block "+(x+1):""),b=_=>"#node/"+m[(u.index+_+m.length)%m.length].id,v=Vu(u),T=(v===Xn[p]?"":v+" \xB7 ")+d.family+" \xB7 "+d.year,S='<div class="neighbors"><a href="'+b(-1)+'" aria-label="Previous station">\u2190</a><span>'+(u.index+1)+" / "+m.length+'</span><a href="'+b(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+Xn[p]+"</button></div>",w=Object.keys(wp).filter(_=>d[_]!=null&&String(d[_])!=="").map(_=>"<dt>"+wp[_]+'</dt><dd data-field="'+_+'">'+Uy(_,d[_])+"</dd>").join(""),A=n.filter(_=>_!==u).map(_=>({other:_,score:Fy(u,_)})).filter(_=>_.score>0).sort((_,y)=>y.score-_.score).slice(0,3);e(M,'<article class="entry" style="--tone:'+f+'">'+S+'<div class="stamp">'+xn(T)+"</div><h2>"+xn(d.name)+'</h2><p class="intro">'+xn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Gu(u)+'">Fly to '+(p?t[p][0]:"stack")+" \u2197</a></div><dl>"+w+'</dl><a class="source" target="_blank" rel="noopener" href="'+xn(d.sourceUrl)+'">'+xn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+A.map(({other:_})=>l(_)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+xn(JSON.stringify(d))+"</pre></details></article>"),Vr("#nearby").onclick=()=>c(p);for(let _ of document.querySelectorAll("[data-tag]"))_.onclick=()=>c(-1,_.dataset.tag)}return{open:h,search:c}}function Ep(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),u=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,p=o||l-a<468||h-c<290,x=p?i:r.center,g=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=p?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,g)),f=u/m,M=-.136+s*(i[0]-x[0])*.075,b=.102+(i[1]-x[1])*.06,[v,T,S,w]=[Math.sin(M),Math.cos(M),Math.sin(b),Math.cos(b)],A=(t-a-l)*.5/m,_=(c+h-e)*.5/m;return{target:[x[0]+s*(T*A-S*v*_),x[1]+w*_,d-s*(v*A+S*T*_)],offset:[s*v*w*f,S*f,s*T*w*f]}}function Ap(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-gn(n,t)}function Oy(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((g,m)=>r/n.vocab.length+(m===t?1-r:0)),a=Vs(n.logits),l=a.map((g,m)=>g-o[m]),c=l.map(g=>s.map(m=>g*m)),h=Math.sqrt(c.reduce((g,m)=>g+gn(m,m),0)),u=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((g,m)=>g.map((f,M)=>f-e*u*c[m][M])),p=d.map(g=>gn(g,s)),x=Vs(p);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:u,weights:d,logits:p,next:x,before:Ap(n.logits,o),after:Ap(p,o)}}function Cp(){let n=null,t=null,e=0,i={target:5,method:"SGD",rate:.1};function s(o){return o.lesson||(t=o.unembedding),o.unembedding=n??t,o.logits=o.unembedding.map(a=>gn(a,o.final.output)),Object.assign(o,Yo(o,o.cfg.temperature)),o.lesson={...Oy(o,i.target,i.rate,i.method),steps:e},o}function r(o,a){return a==="step"?(n=o.lesson.weights,e++):a==="reset"?(n=null,e=0):i={...i,...a},s(o)}return{attach:s,change:r}}function Rl(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,u=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((p,x)=>d.add(new Option(u(p),x))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function Rp(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:u,clip:d,magnitude:p,rate:x,weights:g}=n.lesson,m=M=>M.toFixed(5),f=M=>(100*M).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(u)+"<br>Probability "+f(s[e])+" \u2192 "+f(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset or reload restores the seeded weights.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(p)+(l==="Clip 1.0"?" \xB7 clip factor "+m(d):"")+"<br>W\u2032 = W \u2212 "+x+" \xD7 "+m(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",g[e])+t("Next softmax",r,e)}var Pp=n=>new Ki(n.map(t=>new k(...t))),ky=Pp([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),By=Pp([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),zy=n=>n*n*(3-2*n);function Ip(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a){if(!t)return;let l=Math.min(1,Math.max(0,a)),c=zy(Math.min(1,l*6)),h=By.getPoint(l),u=ky.getPoint(l);if(c<1){let d=t.eye.clone().sub(t.center),p=u.clone().sub(h),x=new Oe().setFromUnitVectors(d.clone().normalize(),p.clone().normalize()),g=d.length()*(1-c)+p.length()*c;h.lerp(t.center,1-c),u.copy(d).applyQuaternion(new Oe().slerp(x,c)).setLength(g).add(h)}i.target.copy(h),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}function Dp(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function Lp(){let n=0,t=0,e=0,i=1,s=1;function r(){n=t=0}function o(l){return r(),e=0,s=i=l,s}function a(l,c,h){return!c||l<3||l>100?(e>=105&&(s=Math.min(i,s+(h?.045:.095)),e=0),r(),s):(n++,l>22?(t+=l>40?2:1,e=Math.max(0,e-20)):e++,n>=21&&(t>=4&&(s=Math.max(h?.435:.57,s*(t>=9?.82:.9)),e=0),r()),s)}return{observe:a,reset:o}}function Up(){let n=new pe({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(c,h){let u=new xt(h).toArray(),d=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function p(x,g){let m=2.92+x,f=3.45+x,M=.627+x*(2-Math.SQRT2);return[[m,f-M],[m-M,f],[-m+M,f],[-m,f-M],[-m,-f+M],[-m+M,-f],[m-M,-f],[m,-f+M]][g%8]}for(let x=0;x<8;x++){let[g,m]=p(0,x),[f,M]=p(0,x+1),b=Math.hypot(f-g,M-m),v=(M-m)/b,T=-(f-g)/b;for(let S=0;S<d.length;S++){let w=d[S],A=d[(S+1)%d.length],_=A[0]-w[0],y=A[1]-w[1],E=Math.hypot(_,y),C=S%2?3:S===2?1:S===6?2:0,P=t.length/3;for(let[D,[O,F]]of[[0,w],[1,w],[1,A],[0,A]])t.push(c+O,...p(F,x+D)),e.push(-y/E,v*_/E,T*_/E),i.push(...u),s.push(b*D,C===0?F:O,b,C);r.push(P,P+1,P+2,P,P+2,P+3)}}}function l(){let c=new fe;c.setIndex(r);for(let[h,u]of[["position",t],["normal",e],["paint",i],["engraving",s]])c.setAttribute(h,new ee(u,h==="engraving"?4:3));return new ce(c,n)}return{begin:o,add:a,finish:l}}function Np(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,u=.38*h,d=.36*c,p=Math.sign(l),x=a-d/2,g=a+d/2,m="#102036",f="#293f61",M=new xt(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,x+v*.36,l,u,.032,.284,m);for(let v of[-1,1]){let T=o+v*(u*.5+.027);t(T,a,l,.058,d+.11,.225,f),e(T,a,l-p*.123,.018,d,.025,M),e(T,a,l+p*.123,.018,d,.025,M)}if(t(o,x-.075,l,u+.16,.115,.29,f),t(o,g+.05,l,u+.12,.062,.26,m),e(o,g+.085,l,u*.67,.016,.083,M),s===4||s===7||s===2)for(let v of[-1,1]){let T=o+v*u*.34;t(T,(x-3.1)*.5,l,.118,x+3.1,.14,m),e(T,(x-3.1)*.5,l+.079,.034,x+3.1,.018,M),t(T,-3.07,l+.22,.205,.263,.69,f)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(x+v)/2,l,.21,x-v,.22,m),t(o,v,l-.234,.24,.261,.646,f)}else if(s===1)for(let v of[-1,1])t(o+.29*v,x-.137,l,.08,.164,.09,f);else x>-2.92?(t(o,(x-3.02)/2,l,.24,x+3.02,.17,f),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,g+.09,l-.28,u*.8,.18,.87,f)}}function Fp(){return new pe({vertexColors:!0,vertexShader:`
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
    }`})}function Op(){return new pe({vertexShader:`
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
  }`})}function kp(){return new pe({transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`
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
  `})}function Bp(n){let t=new pe({uniforms:{twin:{value:0}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
 varying vec3 pos;
 uniform float twin;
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
   surface=mix(vec3(.0005,.002,.005),surface,fade);
   float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   surface+=(dither-.5)*(1./255.)*fade;
   gl_FragColor=vec4(surface,1.);
 }`}),e=new ce(new Gn(154,154),t);return e.rotation.x=-Math.PI*.5,e.position.y=-4.43,n.add(e),i=>t.uniforms.twin.value=+!!i.encoder}var zp=(...n)=>new k(...n),Vp=6,Pl=168,Hp={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function Vy(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(Hp[t])return Hp[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function Hy(n,t,e,i,s){let r=t%Vp*Pl,o=Math.floor(t/Vp)*Pl;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,Pl,Pl),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=Vy(e.raw),c=Math.max(...l.map(u=>u.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((u,d)=>n.fillText(u,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function Gp(n,t,e,i){let s,r,o,a,l,c=!1,h,u,d,p=1,x=new Map,g=new Map;for(let[_,y]of n.entries()){let E=y.stage+"/"+y.bank;x.has(E)||x.set(E,[]);let C={entry:y,index:_,slot:x.get(E).length,number:y.index+1,key:E};x.get(E).push(C),g.set(y,C)}function m(){let _=document.createElement("canvas");_.width=_.height=1024,a=_.getContext("2d"),l=new Cs(_),l.anisotropy=4,l.colorSpace=en,s=new qi(new nn,new Ds({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new pe({uniforms:{map:{value:l},tone:{value:new xt},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function f({rack:{center:_,rows:y,cols:E}},C){let P=.38*E,D=.36*y;s.count=0;function O(z,G,K,j,ct,St,ot){let Z=s.count++;s.setMatrixAt(Z,new ue().makeScale(j,ct,St).setPosition(_[0]+z*p,_[1]+G,_[2]+K*p)),s.setColorAt(Z,new xt(ot))}let F="#253853",B="#0c1a2e",L="#546d87";O(0,0,.07,P+.086,D+.086,.21,B);for(let z of[-1,1]){O(.5*z*(P+.052),0,.09,.047,D+.091,.19,F),O(.5*z*(P+.066),0,.191,.011,D+.009,.009,C),O(0,.5*z*(D+.056),.07,P+.045,.038,.22,F);for(let G of[-1,1])O(G*(.5*P-.061),z*(.5*D+.027),.11,.146,.063,.162,L),O(G*(.5*P-.061),z*(.5*D+.027),.198,.09,.021,.01,B),O(G*(.5*P-.061),z*(.5*D+.027),.206,.044,.01,.01,C);for(let G=0;G<y;G++){let K=(G-(y-1)*.5)*.36;O(z*(P*.5+.045),K,.16,.062,.224,.098,F);for(let j=-2;j<=2;j++)O(z*(P*.5+.046),K+j*.038,.21,.049,.017,.006,B)}for(let G=0;G<E;G++)O(.38*(G-(E-1)*.5),z*(D*.5+.031),.19,.088,.012,.014,G%2===0?C:L)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let M=null,b=0;function v(_){r||m(),h=_;let y=x.get(g.get(_).key);if(y!==d){d=y,r&&(e.remove(r),r.geometry.dispose());let E=t[_.stage][2];o.uniforms.tone.value.set(E),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),p=_.point[2]<0?-1:1,f(_,E);let C=[],P=[],D=[],O=[];for(let B of d){let{entry:L,slot:z,number:G}=B;Hy(a,z,L,E,G);let[K,j,ct]=L.point;for(let[St,ot]of[[0,0],[1,0],[1,1],[0,1]])C.push(K+p*(St-.5)*.366,j+(ot-.5)*.348,ct+p*.19),P.push(z),D.push(St,ot);for(let St of[0,1,2,0,2,3])O.push(z*4+St)}let F=new fe;F.setAttribute("position",new ee(C,3)),F.setAttribute("uv",new ee(D,2)),F.setAttribute("slot",new ee(P,1)),F.setIndex(O),l.needsUpdate=!0,r=new ce(F,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=g.get(_).slot,T(u),i.refresh()}function T(_){if(u=_,!d)return;let y=g.get(_),E=y&&d[y.slot]===y?y.slot:-1;o.uniforms.hover.value!==E&&(o.uniforms.hover.value=E,i.refresh())}function S(_,y=!1){let E=y||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!_&&b===0&&!M)return;let C=_&&d===x.get(g.get(_).key);if(_&&(E||C||!c)){if(v(_),M=null,E||C&&b===1){b=1;return}M={from:0,to:1,start:performance.now()}}else r&&(M={from:b,to:0,start:performance.now(),next:_,duration:E?1:230})}function w(_,y){if(!r)return;if(M){let D=De.smoothstep(y-M.start,0,M.duration||310);if(b=De.lerp(M.from,M.to,D),D>=1){let O=M.next;M=null,O&&(v(O),M={from:0,to:1,start:y})}i.refresh()}let E=_.position.distanceTo(zp(...h.point))/Math.max(1,innerHeight/1480),C=(_.position.z-h.point[2])*p,P=b*(1-De.smoothstep(E,8.5,11.6))*De.smoothstep(C,.18,1);return o.uniforms.weight.value=P,c=P>.2,r.visible=s.visible=P>.001,s.material.opacity=P,i.reading(h.point[2],P),c&&u&&g.get(u).key===g.get(h).key}function A(_){if(!c||Math.abs(_.direction.z)<1e-5)return;let y=(h.point[2]+.19*p-_.origin.z)/_.direction.z;if(y<0)return;let E=_.at(y,zp());for(let C of d){let[P,D]=C.entry.point;if(Math.abs(E.x-P)<.191&&Math.abs(E.y-D)<.181)return{entry:C.index}}}return{pick:A,tick:w,show:S,mark:T,delay(_){M&&(M.start+=_)}}}var Jo=(...n)=>new k(...n),qn="#233853",Gs="#112138",Wu="#6283a7",$o="#ffcb76",Ws="#5debe3",Gy="#ff84a9",Il=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Xu=(n,t)=>new xt(n).multiplyScalar(t),Wp=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,Dl=n=>(100*n).toFixed(1)+"%";function Xp(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:u,beam:d,strand:p}=e,x=es(n,a,t,s,r,o),{h:g,q:m,k:f,queries:M,keys:b,weights:v}=x,T=b.length,S=Il[g],A=innerWidth/innerHeight<.76?2.78:0,_=L=>3.94+A-(1.13+A/3)*L,y=(L,z,G)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:z,key:{query:m,key:L},caption:G}),E=-3,C=3.05,P=Math.min(1.12+A/5,(4.55+A)/T),D=L=>2.245+A*.5+P*((T-1)/2-L);for(let L of[-1,1]){let z=L*3.03;c(z,-.26,0,2.39,.42,1.63,qn),c(z,-.48,0,2.06,.12,1.44,Gs);for(let G of[-.83,.83])c(z+G,-2.92,.05,.26,4.92+A,.54,Gs),c(z+G,-2.92,.33,.083,4.8,.036,L<0?Ws:S,!0);c(z,2.36+A*.5,-.726,1.98,4.75+A,.167,Gs);for(let G=0;G<7;G++){let K=(G-3)*.222;c(z+K,2.36+A*.5,-.627,.051,4.72+A,.034,qn),G%2===0&&c(z+K,2.36+A*.5,-.603,.018,4.71+A,.021,Xu(L<0?Ws:S,.136),!0)}for(let G of[-1,1]){c(z+G,2.38+A*.5,-.4,.16,5.07+A,.52,Wu),c(z+G,2.36+A*.5,-.13,.035,5.05+A,.018,L<0?Ws:S,!0);for(let K=0;K<9;K++)c(z+G,.03+K*(.597+A/8),-.099,.185,.061,.121,qn)}c(z,4.92+A,-.12,2.2,.44,.98,Gs),c(z,5.16+A,-.12,2.26,.038,1.02,L<0?Ws:S,!0)}i(a?"MEMORY":"SOURCE",Ws,E,4.92+A,.39,1.97,.38),i("Q"+(m+1)+" "+Wp(M[m]),S,C,4.92+A,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,qn);for(let L of[-1,1])d(Jo(0,-.27,-.39),Jo(1.91*L,.42,-.39),.12,Wu,!1);c(0,-.21,.258,3.63,.555,.413,Gs),i("Q"+(m+1)+" \xB7 K"+(f+1)+"    "+Dl(v[f]),$o,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,qn),c(-1.72*(1-v[f]),.119,.291,3.44*v[f],.061,.17,$o,!0);let O=(L,z=g)=>y(L,z,"H"+(z+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(L+1)+" \xB7 "+b[L]+" \xB7 "+Dl(v[L])),F=L=>Jo(-1.86,D(L),.41),B=L=>Jo(1.913,_(L),.34);for(let L=0;L<T;L++){let z=D(L),G=f===L,K=G?$o:Ws,j=v[L],ct=G?.44:.307;c(E,z,-.035,2.053,P*.882,.63,qn),c(E,z,ct-.11,2,P*.82,.225,Gs);let St=T>9?"K"+(L+1)+" "+Dl(j):Wp(b[L],12);i(St,G?$o:"#dcefff",E,T>9?z:z+P*.14,ct+.018,1.908,Math.min(T>9?.353:.389,P*(T>9?.78:.418))),T<=9&&(i(Dl(j),K,E-.5,z-P*.206,ct+.018,.86,Math.min(.253,P*.258)),c(E+.445,z-P*.21,ct,.868,.054,.034,qn),c(E+.011+j*.434,z-P*.21,ct+.027,Math.max(.012,j*.868),.059,.037,K,!0)),c(-1.899,z,.26,.29,Math.min(.32,P*.48),.31,qn),c(-1.855,z,.425,.18,Math.min(.16,P*.305),.04,K,!0),l(-3.01,z,2.34,P*.94,O(L),ct,.54)}for(let L=0;L<4;L++){let z=es(n,a,t,m,L),G=L===g,K=_(L),j=Il[L],ct=G?.586:.362;c(C,K,-.06,2.06,1.042,.703,qn),c(C,K,ct-.117,2.048,.973,.25,Gs),c(4.039,K,ct,.039,.958,.045,j,!0),u(2.475,K,ct,.371,.093,qn),h(2.475,K,ct+.056,.338,G?.068:.032,j,!0),h(2.475,K,ct+.057,.404,.014,Wu,!0),i("H"+(L+1),j,2.475,K,ct+.063,.448,.263),c(1.933,K,.222,.329,.382,.335,qn),c(1.893,K,.402,.19,.237,.09,j,!0);for(let[St,ot]of z.value.entries()){let Z=3.039+St*.234,tt=.393*Math.tanh(ot);c(Z,K,ct+.02,.183,.848,.051,qn),c(Z,K+tt/2,ct+.051,.149,Math.max(.02,Math.abs(tt)),.039,ot<0?Gy:Ws,!0),c(Z,K,ct+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,K,2.25,1.083,y(L===g?f:z.best,L,"Head "+(L+1)+" \xB7 "+M[m]),ct,.59)}for(let L of[0,1,2,3]){let{weights:z,best:G}=es(n,a,t,m,L),K=L===g;for(let[j,ct]of z.entries()){if(!K&&j!==G)continue;let St=K&&j===f,ot=F(j),Z=B(L),tt=[],ht=K?St?$o:Xu(Il[L],.38+.62*Math.sqrt(ct)):Xu(Il[L],.157),Ot=K?.023+.115*Math.sqrt(ct):.026;for(let H=0;H<=26;H++){let et=H/26,Mt=et*et*(3-2*et),U=Math.sin(Math.PI*et),Nt=Jo(ot.x+(Z.x-ot.x)*et,(1-Mt)*ot.y+Mt*Z.y+U*(.68+.46*ct),(1-et)*ot.z+et*Z.z+U*(K?.59+.96*ct:-1.51));if(K&&H&&H<26){let Tt=Math.max(.082,Ot*1.07);l(Nt.x,Nt.y,Tt+.16,Tt+.2,O(j),Nt.z,Tt+.145)}tt.push(Nt)}if(p(tt,Ot,ht,K?.37+.34*ct:.27,j*.641+L*.273),St)for(let H of[6,12,18]){let et=tt[H];c(et.x,et.y,et.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var Xs=(...n)=>new k(...n),qu="#71beff",Ll="#56f5d6",qp="#ff87b2",Ul="#ffd591",jo="#0a1931",qs="#263d5a",Nl="#577399",Ys="#ecffff",Fl=(n,t)=>new xt(n).multiplyScalar(t);function Yp(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:u,input:d}=n,p=c.length,x=Math.min(.94,6/p),g=x*.89,m=Math.min(1,x/.9),f=p*x,M=E=>(E-(p-1)/2)*x,b=E=>4.79-E*.218,v=l>=0?l:0,T=h[a][v],S=u[a][v],w=d[a][v],A=E=>Array.from(c[E]).slice(0,13).join(""),_=(E,C)=>({l:0,head:0,section:"Input",token:E,key:C,caption:"E"+(E+1)+" \xB7 C"+(C+1)+" \xB7 "+c[E]+" \xB7 "+h[E][C].toFixed(5)}),y=-f*.5;e(0,.02,.06,Math.max(2.85,f+.64),.214,1.78,jo);for(let E=0;E<p;E++){let C=M(E),P=a===E,D=P?Ll:qu,O=.08+(P?.36*m:0),F=P?1:.59;e(C,2.61,O-.24,g,5.07,.41,qs),e(C,3.1,O-.012,g*.94,3.71,.083,jo),e(C,1.05,O-.125,g+.02,.325,.66,qs),e(C,.35,O-.19,g+.02,.33,.51,qs),e(C,1.04,O+.212,g*.77,.047,.043,D,!0),s(Xs(C,.05,O+.098),Xs(C,1.04,O+.098),D,.58,.22*E,.51);for(let L of[-1,1])e(C+L*g*.464,3.08,O+.024,.026,3.76,.092,Nl),e(C+L*g*.464,3.08,O+.084,.015,3.72,.028,Fl(D,F*.37),!0);e(C,5.183,O-.02,g+.043,.404,.68,P?Nl:qs),e(C,5.395,O-.018,g*.87,.02,.55,Fl(D,F),!0);let B=x<.61?String(E+1).padStart(2,"0"):A(E);o(B,P?Ll:Ys,C,5.181,O+.327,g*.99,.267),i(C,5.182,g,.42,_(E,v),O,.674);for(let L=0;L<16;L++){let z=h[E][L],G=Math.abs(z)/Math.sqrt(3),K=v===L&&P,j=z<0?qp:Ll,ct=.072+.385*G*m,St=K?.168:.133,ot=O+.029+ct,Z=b(L);if(e(C,Z,O+.029+ct*.5,g*.786,St,ct,K?Nl:qs),e(C,Z,ot+.007,g*.783,St*.85,.028,Fl(j,F*(.058+.42*G)),!0),e(C+g*.185*Math.sign(z),Z,ot+.023,g*.312,St*.4,.012,K?Ys:Fl(j,F*(.38+.58*G)),!0),i(C,Z,g*.96,.218,_(E,L),O+.029+ct*.5,ct+.03),K){for(let Ot of[-1,1])e(C,Z+Ot*.098,ot,g*.89,.021,.054,Ul,!0);let tt=Xs(C,Z,ot+.03),ht=Xs(C+g*.483,Z,1.37);r([tt,ht,Xs(C+g*.483,1.061,1.37),Xs(-2.04,.91,1.37),Xs(-2.04,.66,1.39)],.02,Ul,.68)}}}for(let E=0;E<16;E++){let C=y-.201;e(C,b(E),.134,.333,.196,.447,jo),o(String(E+1).padStart(2,"0"),E===v?Ul:qu,C,b(E),.362,.286,.183),i(C,b(E),.324,.216,_(a,E),.134,.448)}e(0,.416,1.41,6.31,.66,.473,jo),e(0,.07,1.45,6.35,.039,.416,Nl);for(let[E,[C,P,D]]of[["E",T,Ll],["P",S,qu],["IN",w,Ul]].entries()){let O=(E-1)*2.064;e(O,.434,1.65,1.82,.56,.18,qs),o(C+" "+P.toFixed(4),D,O,.458,1.746,1.71,.339),e(O,.219,1.75,1.76,.048,.03,jo);let F=P*.288;Math.abs(F)>1e-5&&e(O+F*.5,.219,1.782,Math.abs(F),.037,.021,P<0?qp:D,!0),e(O,.219,1.798,.018,.081,.016,Ys,!0),i(O,.43,1.85,.53,_(a,v),1.662,.237)}for(let E of[-1,1]){let C=E*1.036;e(C,.435,1.716,.151,.031,.031,Ys,!0),E===-1?e(C,.435,1.716,.029,.146,.031,Ys,!0):e(C,.357,1.716,.151,.031,.031,Ys,!0)}e(0,.91,1.57,2,.26,.169,qs),o("C"+(v+1)+" / "+A(a),Ys,0,.909,1.667,1.92,.217)}var ns=(...n)=>new k(...n),Ol="#0c1932",Hr="#233b61",Wy="#4d628b",Qo="#ffd18b",kl=["#50f6e3","#66bcff","#c894ff","#ff84bd"],Kp=n=>-1.08+.72*n;function Zp(n,t,{box:e,hit:i,beam:s,packet:r},o,a){let{rows:l,cache:c}=n.layers[t],h=l.length,u=Math.min(.94,6/h),d=h*u,p=Math.floor((a.x-1)/4)===t,x=p?(a.x-1)%4:0,g=p&&a.y>=0&&a.y<h?a.y:h-1,m=p&&a.z>=0?a.z:-1,f=kl[x],M=l[g].heads[x].group,b=Math.max(d,2);for(let C=0;C<4;C++){let P=Kp(C),D=!p||C===x,O=D?kl[C]:Wy;e(P,-.29,0,.645,.31,b,Hr),e(P,-.135,0,.612,.063,b,Ol),e(P-.302,-.118,0,.024,.019,b,O,!0),D&&r(ns(P-.302,-.089,-b/2),ns(P-.302,-.089,b/2),O,.43,.21*C,.42),e(P,-.309,b*.5+.017,.691,.44,.115,Ol),o("H"+(C+1),O,P,-.299,b*.5+.08,.601,.257),i(P,-.31,.66,.51,{section:"Attention",l:t,token:g,head:C,caption:"Inspect H"+(C+1)},b*.5,.28);for(let F=0;F<h;F++){let B=(F-(h-1)/2)*u,L=C===x&&(g===F||m===F),z=Math.min(.355,u*.779);e(P,-.079,B,.426,.079,z,Hr),e(P,-.027,B,.312,.036,.67*z,L?Qo:O,!0),e(P,0,B,.193,.093,.19,L?"#e4ffff":O,!0),i(P,-.041,.43,.31,{section:"Attention",l:t,token:F,head:C,caption:"H"+(C+1)+" \xB7 "+n.tokens[F]},B,z)}}let v=-1.536;e(v+.049,-.432,0,.168,.862,b+.12,Ol);for(let C=0;C<h;C++){let P=(C-(h-1)/2)*u,D=h===1?1.76:u*.969,O=g===C||m===C,F=Array.from(n.tokens[C]),B=h>10?String(C+1):F.length>12?F.slice(0,11).join("")+"\u2026":n.tokens[C];o(B,O?Qo:"#d9eaff",v-.044,-.116,P,D,Math.min(.245,D*.55),"left"),[c[C].Q[x],c[C].K[M],c[C].V[M]].forEach((z,G)=>{z.forEach((K,j)=>{let ct=-.327-G*.193,St=P+D*(j-1.5)*.213,ot=.24+.74*Math.abs(Math.tanh(K)),Z=new xt(kl[G]).multiplyScalar(ot);e(v-.052,ct,St,.043,.117,.164*D,Z,!0)})}),i(v,-.412,.176,.886,{section:"Attention",l:t,token:C,head:x,caption:"Q"+(C+1)+" \xB7 "+n.tokens[C]+" \xB7 KV "+(M+1)},P,D)}for(let C=0;C<3;C++)o(["Q","K","V"][C],kl[C],v-.066,-.327-C*.193,-b*.5-.188,.261,.191,"left");let T=innerWidth/innerHeight<.76,S=T?Math.min(2.94,2.22+.095*h):h>9?2.74:2.36,w=T?.816:b*.5+S*.5+.53,A=T?-2.63:-.37,_=T?-S*.5-1.44:1.64,y=S/h;for(let C of[-1,1]){let P=w+C*(S*.5+.046);e(A+.09,_,P,.316,S+.176,.075,Hr),e(A-.071,_,P,.022,S+.112,.019,f,!0)}e(A+.161,_,w,.214,S+.105,S+.095,Ol),e(A,_+S*.5+.214,w,.201,.421,S+.246,Hr);let E="H"+(x+1)+"   "+n.cfg.mask.toUpperCase();if(o(E,f,A-.111,_+S*.5+.208,w,S+.112,.283,"left"),o(h<=5?"SOFTMAX  %":"P = SOFTMAX",Qo,A-.085,_-S*.5-.193,w,S,.25,"left"),T)for(let C of[-1,1]){let P=w+C*S*.395;s(ns(A+.018,_+S*.5,P),ns(-1.4,-.725,P),.091,Hr,!1)}else s(ns(A,_-.77,w-S*.5),ns(Kp(1),-.296,b*.5),.047,Hr,!1);l.forEach(({heads:C},P)=>C[x].weights.forEach((D,O)=>{let F=_+((h-1)*.5-P)*y,B=w+(O-(h-1)*.5)*y,L=P===g&&O===m,z=.078+.81*D,G=L?Qo:D?new xt(f).multiplyScalar(z):"#71304e",K=.04+Math.min(.234,y)*D;if(e(A-K*.5,F,B,K,.84*y,.84*y,G,!0),D&&h<=5){let ct=D<5e-4?"<.1":(100*D).toFixed(D>.9995?0:1);o(ct,L?Qo:"#ebffff",A-K-.006,F,B,Math.min(1.56,y*.755),Math.min(.64,y*.367),"left")}if(!D&&h<=9){let ct=y*.21;s(ns(A-K-.009,F-ct,B-ct),ns(A-K-.009,F+ct,B+ct),y*.049,"#d57c99")}let j="Q"+(P+1)+" \u2192 K"+(O+1)+" \xB7 "+(D?(D*100).toFixed(2)+"%":"Masked");i(A-K/2,F,K+.058,y,{section:"Attention",l:t,token:P,key:O,head:x,caption:j},B,y)}))}var Un=(...n)=>new k(...n),ta="#5cf5ce",Bl="#6bd8ff",Xy="#ffbb67",qy="#ff7eaf",Yy="#bc8aff",ea="#0f213c",Ks="#344c70";function Jp(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],u=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),p=[[-3.95,"INPUT",u,Bl],[h.cross?-1.73:-.93,"SELF",h.selfResidual,Xy,h.attention],...h.cross?[[.69,"CROSS",h.residual,qy,h.cross.update]]:[],[3.21,"MLP",h.output,Yy,h.down]],x=1.33/Math.max(...p.flatMap(f=>f[2].map(Math.abs)),.01),g=2.39,m=f=>g+x*f;e(0,.25,0,9.09,.39,4.51,ea),e(0,.457,-.032,9.01,.036,4.36,Ks);for(let f of[-1,1])e(0,.54,f*2.163,9.12,.181,.115,ea),e(0,.632,f*2.163,9.12,.019,.044,Bl,!0),i(Un(f*4,.23,-1.9),Un(f*2,1.15,-2.97),.157,Ks,!1);for(let f=0;f<16;f++){let M=f===d,b=(f-7.5)*.546,v=1.97-f*.262,T=M?ta:Bl,S="Channel "+(f+1)+" \xB7 "+u[f].toFixed(3)+" \u2192 "+h.output[f].toFixed(3),w={l:t,token:l,head:0,section:"Residual",key:f,caption:S};e(b,.421,2.394,.504,.562,.42,M?ta:Ks,M),a(String(f+1).padStart(2,"0"),T,b,.42,2.612,.475,.32),o(b,.421,.537,.69,w,2.39,.54),e(0,.487,v,8.77,.021,.024,ea);for(let y of[-1,1]){let E=y===1?h.output[f]:u[f],C=y*4.48,P=m(E);e(C,(P+.49)/2,v,.134,P-.45,.219,ea),e(C,P,v,.196,.099,.211,T,!0),e(C-.08,(P+.58)/2,v,.022,P-.58,.035,M?ta:Ks,!0),o(C,P-.062,.239,.351,w,v,.237)}for(let y of[-1,1]){let E=y*4.472;e(E,g,v,.138,.022,.19,Ks,!0)}let A=[Un(-4.47,m(u[f]),v)];p.forEach(([y,E,C,P,D],O)=>{let F=m(C[f]),B=Un(y,F,v),L=A.at(-1),z=y-L.x,G=new Ps(L,L.clone().add(Un(z*.43,0,0)),B.clone().sub(Un(z*.43,0,0)),B);if(A.push(...G.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(y,F,v,M?.159:.094,M?.159:.094,M?.166:.101,M?"#ffffff":new xt(P).multiplyScalar(.44),!0),o(y,F,.216,.205,w,v,.19),M&&D){let K=Un(y-1.47,m(p[O-1][2][f]),v-.84);i(K,Un(K.x,.54,K.z),.057,Ks,!1),e(K.x,.62,K.z,.18,.083,.19,P,!0);let j=new Ps(K,K.clone().add(Un(.55,0,.11)),B.clone().sub(Un(.45,0,.14)),B);r(j.getPoints(15),.062,P,.81,f*.371),e(K.x,K.y,K.z,.167,.219,.148,P,!0)}});for(let y=1;y<=4;y++)A.push(Un(3.21+y*1.25/4,m(h.output[f]),v));let _=new xt(ta).lerp(new xt(Bl),f/15);r(A,M?.072:.029,M?ta:_.multiplyScalar(.39),.19+f%4*.017,f*.439),M&&A.forEach((y,E)=>{E%2===0&&o(y.x,y.y,.24,.188,w,y.z,.19)})}p.forEach(([f,M,b,v,T],S)=>{let w=p.length===4?(S-1.5)*2.24:(S-1)*2.94,A=m(b[d]),_=1.97-d*.262,y=Un(w,4.12,-1.98);e(w,4.461,-2.034,2.149,1.044,.203,ea),e(w,4.968,-1.911,2.1,.035,.088,v,!0),e(w,2.22,-2.227,.091,3.99,.125,Ks);let E=T?(T[d]>=0?"+":"")+T[d].toFixed(4):"CH "+(d+1);a(M+" "+E,v,w,4.672,-1.922,2.014,.272),a(b[d].toFixed(4),"#effdff",w,4.262,-1.922,1.86,.382);let C=Un(f,A,_);i(y,C,.013,v),s(y,C,v,.42,S*.21,.387)})}var is=(...n)=>new k(...n),zl="#6ec7ff",Vl="#ff86ae",Gr="#ffbb6a",Hl="#49ffd0",Gl="#152343",Zs="#283a5f";function $p(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:u}=a,d=Math.max(...l,...c),p=4.31,x={section:"Training",l:2,token:n.tokens.length-1,head:0},g=f=>(f*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,Gl);for(let f of[-1,1])e(0,.205,f*2.046,8.98,.019,.024,Vl,!0),e(f*p,.18,-.12,.37,.28,4.29,Zs),e(f*p,2.31,-1.908,.224,4.47,.41,Gl),e(f*p,2.31,-1.678,.062,4.38,.037,Vl,!0),s(is(f*p,4.53,-1.89),is(f*p,.29,1.71),.106,Zs,!1),s(is(f*p,4.58,-1.795),is(f*p,.28,1.81),.03,zl);e(0,4.56,-1.89,8.94,1.1,.43,Gl),e(0,4.09,-1.642,8.86,.03,.021,Zs),e(0,4.97,-1.648,8.86,.024,.028,Vl,!0),o("STEP "+u+" / "+a.method,Vl,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",Gr,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+g(l[h])+" \u2192 "+g(c[h]),Hl,1.48,4.315,-1.644,5.14,.294);for(let f=0;f<19;f++){let M=f===h,b=(f-9)*.426;e(b,.421,-.355,.396,.886,2.65,M?"#364973":Zs),e(b,.379,1.66,.398,.092,1.78,M?Gr:Zs,M,new Oe().setFromAxisAngle(is(1,0,0),Math.PI/6)),o(n.vocab[f],M?Gr:"#c6dcf1",b,.434,1.69,1.718,.338,"ramp"),i(b,.433,.405,.9,{...x,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},1.682,1.45);let v=[];for(let[_,y]of[l[f],c[f]].entries()){let E=_?-1.24:.628,C=2.788*y/d,P=new xt(_?Hl:zl).multiplyScalar(M?1.2:.615),D=M?.361:.311;e(b,.904+C/2,E,D,.105+C,.41,Gl),e(b,.904+C/2,E+.215,D*.48,C+.021,.018,P,!0),e(b-D*.5-.01,.904+C/2,E,.018,C+.028,.09,P,!0),e(b,.958+C,E,D+.046,.054,.461,M?"#ffffff":P,!0),(M||y>.6*d)&&r(is(b,.887,E+.23),is(b,.992+C,E+.23),P,.69,f*.75,.337),v.push(is(b,1.007+C,E)),i(b,.904+C/2,.389,C+.323,{...x,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},E,.61)}let[T,S]=v,w=M?Gr:c[f]>=l[f]?Hl:zl,A=new xt(w).multiplyScalar(M?.86:.16);s(T,S,M?.043:.016,A),(M||f%2===0)&&r(T,S,w,.423,f*.231,M?.638:.259),e(b,.035,2.436,.38,.065,.125,M?Gr:Zs,M),i(b,.44,.407,.622,{...x,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,Zs),o("NOW",zl,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,Gr,-.121,-.087,2.619,3.69,.296),o("STEP +1",Hl,2.453,-.087,2.619,1.648,.282)}var _i=(...n)=>new k(...n),Yu="#0f1d38",ss="#243653",na="#435878",vi="#60d5ff",Wr="#70f4ca",sa="#ffbc65",Ku="#ff7395",Ky={Sign:Ku,Exponent:sa,Fraction:vi,Integer:Wr},ia=Math.PI*2;function Xr(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function jp(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,u){let d=n.layers[t],{store:p}=d,{reference:x,packet:g,errors:m,d:f,binary:M,raw:b,name:v}=Sl(d,c,h),T={section:"Quantization",l:t,token:c,head:0},S=-1.95,w=2.68;e(-.04,.1,-.12,8.96,.27,1.94,ss),e(-.04,.173,.864,8.87,.032,.018,vi,!0);for(let F of[-3.78,-.1,1.7,3.86])i(_i(F,.08,-.54),_i(F*.4,1,-2.58),.21,ss,!1),i(_i(F,.08,-.39),_i(F*.4,1.13,-2.58),.04,vi);r(S,w,-.54,2.57,.68,ss),r(S,w,-.13,2.47,.31,Yu),o(S,w,.039,2.416,.022,vi,!0),o(S,w,.049,2.33,.067,ss),o(S,w,.05,1.63,.064,na),o(S,w,.055,1.108,.015,vi,!0);let A=p.bits===4?M:"0x"+b.toString(16).toUpperCase().padStart(p.bits/4,"0");l(v+" / "+p.precision,Wr,S,w+.543,.084,1.74,.273),l(A,"#f0feff",S,w+.195,.091,1.978,.379),l(x[f].toFixed(5),vi,S,w-.181,.091,1.82,.242),l(g.values[f].toFixed(5),sa,S,w-.47,.091,1.72,.242),l("\u0394 "+m[f].toExponential(1),Ku,S,w-.751,.091,1.451,.204);for(let F=0;F<64;F++){let B=ia*F/64;e(S+2.324*Math.sin(B),w+2.324*Math.cos(B),.065,.017,F%8?.048:.12,.015,F%8?na:vi,!0,-B)}for(let F=0;F<p.bits;F++){let B=ia*F/p.bits,L=Math.sin(B),z=Math.cos(B),G=Math.min(.61,10.41/p.bits),K=S+1.93*L,j=w+1.93*z,ct=Number(M[F]),St=Ky[Xr(p,F)],ot=u===F,Z=(ct?.447:.133)+(ot?.29:0);e(K,j,.051+Z*.5,G,.624,Z,ot?na:ss,!1,-B),e(K,j,.054+Z,G*.81,.486,.034,ct?St:new xt(St).multiplyScalar(.075),!0,-B),e(S+2.21*L,w+2.21*z,Z+.08,G*.94,.051,.028,ot?"#ffffff":St,!0,-B),(ot||ct)&&a(_i(K,j,.041),_i(K,j,Z+.16),St,.68,F*.646,.34);let tt=ia*(.25-(F+.5)/p.bits);o(S,w,.073,1.55,.104,St,!0,tt+.021,tt+ia/p.bits-.021),ot&&(o(S,w,.092,1.413,.05,"#ffffff",!0,tt+.015,tt+ia/p.bits-.015),i(_i(S+L*1.06,w+z*1.06,.11),_i(K,j,Z+.197),.033,"#ffffff"));let ht=Math.min(.66,11.3/p.bits);s(K,j,ht,ht,{...T,key:{scalar:f,bit:F},caption:Xr(p,F)+" bit "+(p.bits-1-F)+" \xB7 "+ct},.05+Z/2,Z+.176)}let _=Math.max(.001,...x.map(Math.abs),...g.values.map(Math.abs)),y=n.cfg.attention==="MLA",E=y?1:2,C=p.width/E,P=Math.min(.91,4.21/C),D=F=>1.72+F*1.85+(y?.944:0),O=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Yu);for(let F=0;F<E;F++){let B=D(F);e(B,O,.096,1.78,4.52,.17,ss),e(B,O,.209,1.66,4.38,.11,Yu),l(y?"LATENT":F?"VALUE":"KEY",F?sa:vi,B,4.926,.22,1.73,.31);for(let L=0;L<C;L++){let z=F*C+L,G=z===f,K=O+((C-1)/2-L)*P,j=G?.735:.422;if(e(B,K,(j+.2)/2,1.65,P*.95,j-.2,G?na:ss),G){e(B,K+P*.432,j+.034,1.64,.026,.044,Wr,!0),e(B,K-P*.432,j+.034,1.64,.026,.044,Wr,!0);let ot=_i(B-.82,K,j+.13),Z=_i(.73,K,j+.13);i(ot,Z,.03,Wr),a(ot,Z,Wr,.64,0,.37)}[x[z],g.values[z]].forEach((ot,Z)=>{let tt=.036+1.33*Math.abs(ot)/_,ht=K+(Z?-.185:.185)*P;e(B-.749,ht,j+.057,.077,P*.249,.066,ot<0?Ku:na,ot<0),e(B-.642+tt/2,ht,j+.056,tt,P*.28,.091,Z?sa:vi,!0)});let St=(y?"Latent":F?"Value":"Key")+" "+(L+1);s(B,K,1.66,P,{...T,key:{scalar:z,bit:-1},caption:St+" \xB7 "+x[z].toFixed(4)+" \u2192 "+g.values[z].toFixed(4)},(j+.2)/2,j+.012)}}for(let F of[.72,4.59])e(F,2.72,.204,.106,4.96,.68,ss),e(F,2.72,.55,.03,4.89,.026,vi,!0);l(p.stride+" B / TOKEN",sa,2.645,.216,.926,2.93,.231)}var Ui=(...n)=>new k(...n),Wl="#0d1c39",Js="#243b61",Zu="#060e22",Xl="#547597",ra="#5ed9ff",Zy="#ce8aff",oa="#6cffd6",Qp="#ffbe7a",tm=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function em(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],u=!!c[0].latent,d=u?1:n.groups,p=D=>Math.floor(D*d/4),x=D=>.65+(D-(d-1)*.5)*g,g=d===4?1.56:d===2?2.39:3.07,m=x(0)-g/2,f=x(d-1)+g/2,M=h.pageSize*h.pages.length,b=n.cfg.layout==="Paged",v=.101,T=Math.min(.648,(3.88-v*(h.pages.length-1))/M),S=T*M+(h.pages.length-1)*v,w=.47+(3.88-S)*.5,A=w+S,_=f-m+1.67,y=.65-.72,E=A+.33;e(y,(A+w)/2,-.71,_,S+.44,.35,Wl);for(let D of[-1,1]){let O=y+D*_*.5;e(O,A*.5,-.05,.156,A+.35,1.78,Js),e(O,A*.5,.848,.041,A+.33,.027,ra,!0),e(O,.05,-.084,.47,.125,2.06,Js),e(O,.08,.95,.36,.04,.028,ra,!0),i(Ui(O,1,-1),Ui(O*.31,1,-2.42),.105,Js,!1),s(Ui(O,1,-1),Ui(O*.31,1,-2.42),ra)}for(let D of[w-.106,A+.14])e(y,D,-.02,_,.22,1.65,Js),e(y,D,.812,_-.14,.024,.026,Xl,!0);for(let D=0;D<4;D++){let O=(D-1.5)*1.74+.38,F=tm[D],B=p(D),L=x(B),z=Ui(L,E-.04,.23),G=Ui(O,5.5,-.26);e(G.x,G.y,G.z,1.25,.55,.57,Js),e(G.x,G.y-.223,G.z+.297,1.14,.036,.026,F,!0),o("HEAD "+(D+1),F,G.x,G.y,G.z+.29,1.17,.32);let K=l<0||D===l,j=new xt(F).multiplyScalar(K?.86:.29);z.x+=((D+.5)%(4/d)-2/d)*.14,i(z,G,.073,Zu,!1);let ct=Ui(0,0,.046);z.add(ct),G.add(ct),i(z,G,.037,j),K&&s(z,G,F,.52,.13*D),r(G.x,G.y,1.28,.55,{section:"KV cache",token:a,head:D,l:t,caption:"Head "+(D+1)+" \xB7 "+(u?"latent":"group "+(B+1))},G.z,.57)}let C=l<0?-1:p(l);for(let D=0;D<d;D++){let O=x(D),F=u?"LATENT \xB7 4":"K"+(D+1)+" / V"+(D+1);e(O,E,.24,g-.03,.53,.89,Wl),o(F,D===C?oa:ra,O,E,.699,g-.08,.28),e(O,E+.23,.695,g-.16,.035,.02,D===C?oa:Xl,!0)}for(let D=0;D<h.pages.length;D++){let O=h.pageSize*T,F=A-D*(O+v)-O*.5,B=tm[D];e(y,F,-.458,_-.06,O,.077,Zu),b&&(e(y,F+O*.5+.022,.824,_-.14,.035,.032,B,!0),o("P"+(D+1),B,f+.55,F,.959,.47,.282),e(f+.498,F,.81,.73,.38,.27,Js));for(let L=0;L<h.pageSize;L++){let z=D*h.pageSize+L,G=F+((h.pageSize-1)/2-L)*T,K=z<h.count,j=(z+1).toString().padStart(2,"0")+"  "+(K?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(j,K?z===a?oa:"#bccfed":Xl,m-.72,G,.86,1.33,Math.min(.31,T*.93));for(let ct=0;ct<d;ct++){let St=x(ct),ot=z===a&&(C<0||C===ct),Z=h.bits===32?1:h.bits===8?.72:.54,tt=K?.62+(ot?.26:0)+Z*.076:.12;if(e(St,G,tt-Z*.5,g-.052,T*.9,Z,K?Js:Wl),e(St,G,tt+.022,g-.133,T*.767,.041,Zu),!K){e(St,G,tt+.055,g-.32,.026,.022,Xl);continue}let ht=u?c[z].latent:[...c[z].K[ct],...c[z].V[ct]],Ot=(g-.27)/(ht.length+(u?0:.53));if(ht.forEach((et,Mt)=>{let U=Mt-(ht.length-1)*.5,Nt=St+(U+(u?0:Math.sign(U)*.265))*Ot,Tt=Math.abs(Math.tanh(et)),Bt=new xt(u?Qp:Mt<4?ra:Zy).multiplyScalar((ot?1:.73)*(.133+Tt));e(Nt,G,tt+.069,Ot*.755,T*.535,.079,Bt,!0)}),ot){for(let et of[-1,1])e(St,G+T*et*.417,tt+.092,g-.108,.023,.031,oa,!0);s(Ui(St-g/2+.09,G-T*.417,tt+.12),Ui(St+g/2-.09,G-T*.417,tt+.12),oa,.45,0,.44)}let H="Token "+(z+1)+" \xB7 "+(u?"latent":"KV "+(ct+1))+" \xB7 "+h.stride+" B / token";r(St,G,g-.026,T,{section:"KV cache",l:t,head:ct*(4/d),token:z,caption:H+" \xB7 "+n.tokens[z]},tt-Z*.5,Z+.23)}}}let P=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+M+"   "+h.bytes+" B";e(y,w-.31,.733,_-.19,.44,.294,Wl),o(P,Qp,y,w-.306,.887,Math.min(4.4,_-.36),.334)}function ql(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=new Cs(t);i.colorSpace=en,i.anisotropy=4;let s=new Mn({map:i}),r=[],o=[],a=0;function l(){a=0,r=[],o=[],e.fillStyle="#081422",e.fillRect(0,0,t.width,t.height),e.textAlign="center",e.textBaseline="middle"}function c(u,d,p,x,g,m,f,M="front"){let b=a%4*256,v=Math.floor(a/4)*52;if(a++,v+52>t.height)throw Error("Label atlas is full");let T=Math.min(244,44*m/f),S=T*f/m,w=b+128,A=v+26;e.fillStyle=d;let _=Math.floor(S*.76);for(e.font="600 "+_+"px monospace";e.measureText(u).width>T*.95&&_>8;)e.font="600 "+--_+"px monospace";e.fillText(u,w,A,T*.96);for(let[y,E]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let C=m*y/2,P=f*E/2;M==="up"?r.push(p+C,x,g-P):M==="ramp"?r.push(p-P,x+C*.5,g-C*Math.sqrt(.75)):M==="left"?r.push(p,x+P,g+C):r.push(p+C,x+P,g),o.push((w+y*T/2)/1024,1-(A-E*S/2)/t.height)}}function h(){let u=new fe;return u.setAttribute("position",new ee(r,3)),u.setAttribute("uv",new ee(o,2)),i.needsUpdate=!0,new ce(u,s)}return{begin:l,plaque:c,finish:h}}var qr=(...n)=>new k(...n),rs="#25345c",Ju="#101e36",nm="#a4bfe3",Yl="#46f7d4",Jy="#ff5b99",im=["Gate","Up","SiLU \xD7 Up","Down"],os=["#55c8ff","#be8aff","#58f6d4","#ffad6b"];function sm(n,t,{box:e,hit:i,beam:s,packet:r},o,a,l,c){let h=n.layers[t].rows[a],u=Math.max(0,l),d=c<0?El(h,l):c,p=[];[h.gate,h.up,h.product,h.down].forEach((f,M)=>{let b=(M-1.5)*1.71,v=os[M],T=M===3?u:d;e(b,.21,0,1.57,.44,6.25,rs),e(b,.38,0,1.47,.22,6.15,Ju),e(b,.052,0,1.5,.04,6.3,v,!0);for(let w of[-1,1]){let A=b+w*.713;e(A,.45,0,.09,.22,6.08,rs),e(A,.564,0,.024,.014,6.06,v,!0);for(let _=0;_<16;_++)e(A,.565,(_-7.5)*.35,.084,.02,.024,_%4?v:nm,!0)}e(b,.39,3.109,1.62,.63,.144,rs),o(im[M].toUpperCase(),v,b,.41,3.184,1.58,.4);let S=Math.max(1e-5,...f.map(Math.abs));f.forEach((w,A)=>{let _=M===3?b:b+(A<16?-.314:.314),y=(A%16-7.5)*.35,E=Math.abs(w)/S,C=.32+2.44*E,P=.52+C*.5,D=M===3?.88:.44,O=T===A,F=new xt(v).multiplyScalar(O?1.05:.35+.38*E);if(e(_,.53,y,D+.052,.091,.298,w<0?Jy:rs,w<0),e(_,P,y,D,C,.274,Ju),e(_,P,y,D-.056,C+.016,.241,rs),e(_,.52+C,y,D+.012,.067,.294,O?"#ffffff":F,!0),e(_-D/2-.002,P,y,.011,C,.056,F,!0),e(_,P,y+.138,O?D*.74:D*.18,C,.018,F,!0),O){let B=qr(_,.565+C,y);p.push(B),e(_,P,y,D+.025,C,.228,v,!0),e(_,.62+C,y,D*.42,.092,.165,v,!0)}(O||E>.37)&&r(qr(_-D/2-.02,.51,y),qr(_-D/2-.02,.5+C,y),v,.32+.19*E,A*.614,.27),i(_,P,D+.043,C+.13,{section:"Feed-forward",l:t,head:0,token:a,key:M===3?32+A:A,caption:im[M]+" "+(A+1)+" \xB7 "+w.toFixed(4)},y,.31)})});let x=3.97,g=p.map((f,M)=>{let b=qr(f.x,x,f.z);return s(f,b,.029,os[M]),M===0||M===1?r(f,b,os[M],.65,0):r(b,f,os[M],.65,-.65),e(b.x,b.y,b.z,.155,.155,.155,os[M],!0),b}),m=(f,M,b,v)=>{r(f,M,b,.6,-.34,.5,v);let T=new Is(f,f.clone().lerp(M,.5).add(qr(0,v,0)),M),S=f;for(let w=1;w<=20;w++){let A=T.getPoint(w/20);s(S,A,.028,b),S=A}};m(g[0],g[2],os[0],1.55),m(g[1],g[2],os[1],.47),m(g[2],g[3],os[3],1.12),h.routing.length>1&&h.routing.forEach((M,b)=>{let v=(b-1.5)*1.72,T=-3.16,S=h.expert===b,w="E"+(b+1)+" "+(M*100).toFixed(1)+"%",A=S?Yl:nm;if(e(v,2.36,T,.056,4.04,.07,rs),e(v,4.48,T,1.61,1.25,.34,Ju),e(v,4.48-.42,T+.18,1.45,.123,.06,rs),e(v-1.45*(1-M)/2,4.48-.42,T+.22,M*1.45,.12,.04,A,!0),e(v,4.48+.573,T,1.61,.044,.41,S?Yl:rs,S),o(w,A,v,4.48+.11,T+.178,1.52,.41),S){let _=qr(v,4.0200000000000005,T+.17);for(let y of[g[0],g[1]])s(_,y,.021,Yl),r(_,y,Yl,.62)}i(v,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:a,head:0,caption:"Expert "+(b+1)+(S?" \xB7 routed":"")+" \xB7 "+(M*100).toFixed(2)+"%"},T,.42)})}var Yr="#25395b",om="#101d34",aa="#456180",Kr="#57f5cf",$u="#ca9efe",rm="#5edaff",$y="#ff8cba",ca=Math.PI*2,Ni=(...n)=>new k(...n);function jy(){let n=[[],[]],t=[[],[]],e=[[],[]],i=[[],[]],s=[],r=[],o=new ue,a=new Oe,l=Ni(),c=Ni(),h=new se,u=Ni(0,0,1),d=new nn;function p(S,w,A,_,y,E,C,P,D=!1,O=0){let F=Number(D);o.compose(Ni(w,A,_),O?.isQuaternion?O:a.setFromAxisAngle(u,O),Ni(y,E,C)),h.getNormalMatrix(o);let B=new xt(P),L=S.attributes,z=S.index?.array,G=n[F].length/3;for(let K=0;K<(z?.length??L.position.count);K++)t[F].push(G+(z?z[K]:K));for(let K=0;K<L.position.count;K++)l.fromBufferAttribute(L.position,K).applyMatrix4(o),D||c.fromBufferAttribute(L.normal,K).applyNormalMatrix(h),n[F].push(l.x,l.y,l.z),D||i[F].push(c.x,c.y,c.z),e[F].push(B.r,B.g,B.b)}let x=(...S)=>p(d,...S),g=(S,w,A,_,y,E,C=!1,P=0,D=ca)=>{let O=Math.max(4,Math.ceil(84*(D-P)/ca)),F=new Ao(_-y,_,O,1,P,D-P);p(F,S,w,A,1,1,1,E,C),F.dispose()},m=(S,w,A,_,y,E)=>{let C=new wo(_*.96,_,y,64);C.rotateX(Math.PI*.5),p(C,S,w,A,1,1,1,E),C.dispose()},f=Ni(0,1,0);function M(S,w,A,_,y=!0){let E=w.clone().sub(S),C=E.length();C<1e-5||x((S.x+w.x)/2,(S.y+w.y)/2,(S.z+w.z)/2,A,C,A,_,y,a.setFromUnitVectors(f,E.normalize()))}function b(S,w,A,_=.8,y=0,E=.48,C=0){r.push([...S.toArray(),C?8:7,C||E,_,y,...new xt(A).toArray(),...w.toArray()])}function v(S,w,A,_=.31,y=0){let E=S.length-1,C=new xt(A).toArray();for(let P=0;P<E;P++){let D=S[P],O=S[P+1];M(D,O,w,A),_&&r.push([...D.toArray(),9,E,_,y-P/E,...C,...O.toArray()])}}return{box:x,beam:M,strand:v,packet:b,packets:r,dial:m,ring:g,hit:(S,w,A,_,y,E=0,C=.7)=>s.push({box:new ze().setFromCenterAndSize(Ni(S,w,E),Ni(A,_,C)),data:y}),zones:s,finish(S,w){d.dispose(),n.forEach((A,_)=>{let y=new fe;y.setAttribute("position",new ee(A,3)),y.setAttribute("color",new ee(e[_],3)),y.setIndex(t[_]),i[_].length&&y.setAttribute("normal",new ee(i[_],3)),S.add(new ce(y,w[_]))})}}}function Qy(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length,a=o>6?Math.ceil(o/2):o,l=Math.min(2.01,6.96/a),c=l*.44;n.tokens.forEach((h,u)=>{let d=Math.floor(u/a),p=l*(u%a-(Math.min(a,o-d*a)-1)/2),x=.51+c+d*(l+.28),g=n.cfg.position==="RoPE"?Kr:n.cfg.position==="None"?aa:rm;t(p,x*.5,-.07,.094,x,.13,Yr),t(p+.03,x*.5,.008,.025,x,.022,g,!0),e(p,x,.01,c,.18,om),i(p,x,.105,c*.96,c*.095,Yr),i(p,x,.115,c*.932,.019,g,!0),i(p,x,.119,c*.825,.016,aa,!0);for(let b=0;b<24;b++){let v=b*ca/24,T=c*.777;t(p+T*Math.cos(v),x+T*Math.sin(v),.123,c*(b%6?.043:.128),.012,.012,b%6?aa:rm,!0,v)}if(n.cfg.position!=="Sinusoidal"){let b=n.cfg.position==="RoPE";ts(4,u).forEach((T,S)=>{let w=b?T:0,A=b?S?$u:Kr:aa,_=c*(S?.39:.71);i(p,x,.133+S*.04,_,.016,aa),w!==0&&i(p,x,.14+S*.04,_,.025,A,!0,0,w%ca);let y=_*Math.cos(w),E=_*Math.sin(w);t(p+y/2,x+E/2,.157+S*.04,_,.021,.018,A,!0,w),i(p+y,x+E,.173+S*.04,.048,.047,A,!0)})}else n.offsets[u].forEach((b,v)=>{let T=v*ca/16,S=c*(.43+.25*b);t(p+Math.cos(T)*S/2,x+Math.sin(T)*S/2,.16,S,.032,.02,b<0?$y:Kr,!0,T)});e(p,x,.22,.037,.07,Yr);let f=Array.from(h).slice(0,14).join("");r(u+1+" / "+f,g,p,x-c-.123,.129,l*.94,.21);let M=n.cfg.position==="RoPE"?" \xB7 "+ts(4,u).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(p,x-.07,c*2,c*2+.25,{section:"Position",l:0,token:u,head:0,caption:h+M})})}function t1(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,om);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let p=(d-7.5)*.403;d===o&&(e(p,1.87,.061,.39,3.07,.018,"#283148",!0),e(p,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[x,g]of[a[d],l.output[d]].entries()){let m=h*g,f=p+(x?.077:-.077),M=x?Kr:$u;e(f,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,Yr),e(f,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new xt(M).multiplyScalar(.61),!0),e(f,1.87+m,.16,.14,.026,.135,M,!0)}i(p,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,Yr),e(d*3.44,1.87,.211,.034,3.84,.022,Kr,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,Yr);let u=n.cfg.norm==="LayerNorm";u&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",$u,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,Kr,-.75,3.52,.17,1.76,.23),s(u?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function am(n,t,e,i,s){let r=[new Ro({metalness:.56,roughness:.415,vertexColors:!0}),new Mn({vertexColors:!0})],o={query:-1,h:0,key:-1},a,l,c=[],h,u=0,d=0,p=0,x,g=-1,m=-1,f=-1,M=2.99;function b(){l&&(n.remove(l),t.packets(),l.traverse(_=>_.geometry?.dispose()),l=null,c=[])}function v(_){p=_,l.userData.instrument===4?(l.position.y=.62+s.getComponent(d),l.scale.set(1,Math.max(1e-4,_),1),l.visible=_>.012):l.scale.setScalar(Math.max(1e-4,_)),e.set(l.position.x,_,l.userData.instrument),t.refresh()}function T(){if(b(),![1,2,3,4,5,6,7,9,10,11,12].includes(u))return;if(u>=11&&!h.encoder){u=0,x=null,e.set(0,0,0);return}l=new ei,l.userData.instrument=u,l.userData.narrow=innerWidth/innerHeight<.76,l.rotation.y=u>=4?0:-Math.PI/2,u>=11?(l.position.set(-7.94+7*d,8.35,u===11?-11:-5.77),l.rotation.y=-Math.PI/2):u===1?l.position.set(-13,.862,0):u===4?l.position.set(-7.97+d*7,3.74,0):u===6?l.position.set(-7.9+7*d,-3.45,7.63):u===9?l.position.set(2.65,-3.75,7.45):u===10?l.position.set(-3.5+7*d,-3.75,7.45):u===5?l.position.set(-8+7*d,-3.75,7.45):l.position.set(u===2?-10.75:(u===7?-4.7:-9.6)+d*7,M,0);let _=jy();if(a??=ql(512),a.begin(),u>=11)Xp(h,d,_,a.plaque,o.query,o.h,o.key,u===12);else if(u===4)Zp(h,d,_,a.plaque,i);else if(u===2)Qy(h,_,a.plaque);else{let y={1:Yp,3:t1,5:em,6:Jp,7:sm,9:$p,10:jp}[u];y(h,d,_,a.plaque,h.tokens[g]?g:h.tokens.length-1,m,f)}_.finish(l,r),_.packets.length&&t.packets(_.packets,l),l.add(a.finish()),n.add(l),c=_.zones,v(p)}function S(_,y=0,E=!1){[1,2,3,4,5,6,7,9,10,11,12].includes(_)||(_=0);let C=innerWidth/innerHeight<.76,P=u!==_||d!==y||(_===4||_>=11)&&l?.userData.narrow!==C;if(!_&&!l)return;u=_,_&&(d=y),_&&P&&(p=0,T());let D=_?1:0;E||matchMedia("(prefers-reduced-motion: reduce)").matches?(x=null,v(D),_||b()):x={from:p,to:D,start:performance.now()}}function w(_){if(!x)return;let y=De.smoothstep(_-x.start,0,l.userData.instrument===4?1100:860);v(De.lerp(x.from,x.to,y)),y>=1&&(x=null,u||b())}function A(_){if(!u||!l||p<.25)return;l.updateMatrixWorld();let y=_.clone().applyMatrix4(l.matrixWorld.clone().invert()),E=Ni(),C=null,P=1/0;for(let D of c)if(y.intersectBox(D.box,E)){let O=E.distanceTo(y.origin);O<P&&(C=D.data,P=O)}return C}return{set:S,animate:w,pick:A,delay(_){x&&(x.start+=_)},source(_,y,E){_===o.query&&y===o.h&&E===o.key||(o={query:_,h:y,key:E},u>=11&&T())},edge(){u===4&&T()},channel(_=-1,y=-1,E=-1){g===_&&m===y&&f===E||(f=E,g=_,m=y,(u===1||u>=3&&u!==4&&u<11)&&T())},load(_){h=_,u&&T()}}}function cm(n,t){let e=n.index.setUsage(Nr),i=e.array.slice(),s=e.array;return(r,o)=>{let a=0;for(let l of t){let{bounds:c,offset:h,plane:u}=l;if(!r.intersectsBox(c))continue;let{min:d,max:p}=c;for(let x=0;x<3;x++){if(u>=0&&x!==u)continue;let g=x===0?"x":x===1?"y":"z",m=h+(u<0?x*12:0),f=o[g]>p[g]?m:o[g]<d[g]?m+6:-1;if(Math.min(Math.abs(o[g]-d[g]),Math.abs(o[g]-p[g]))<.085){for(let M=0;M<12;M++)s[a++]=i[m+M];continue}if(!(f<0))for(let M=0;M<6;M++)s[a++]=i[f+M]}}n.setDrawRange(0,a),a&&(e.clearUpdateRanges(),e.addUpdateRange(0,a),e.needsUpdate=!0)}}function lm(n,t,e,i){let s=n.index.setUsage(Nr),r=s.array.slice();s.array=r;let o=new ze;return a=>{let l=0;for(let c of t)i(c.data)&&(o.copy(c.bounds),c.bank>=0&&(o.max.y+=e.getComponent(c.bank)),a.intersectsBox(o)&&(r.set(c.range,l),l+=c.range.length));n.setDrawRange(0,l),l&&(s.clearUpdateRanges(),s.addUpdateRange(0,l),s.needsUpdate=!0)}}function hm(n){let t=new pe({side:bn,uniforms:{selection:{value:n}},vertexShader:`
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
      }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),e;function i(r){let o=[],a=[],l=[],c=[];e=r.layers.map(u=>u.rows),e.forEach((u,d)=>{let p=1.47/u.length;u.forEach(({heads:x},g)=>x[0].weights.forEach((m,f)=>{let M=-9.6+7*d+1.84+p*(f-(u.length-1)/2),b=2.01-p*(g-(u.length-1)/2),v=o.length/3;for(let[T,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(M+T*.405*p,b+S*.405*p,3.55),a.push(g,f,d),l.push(...x.map(w=>w.weights[f]));c.push(v,v+1,v+2,v,v+2,v+3)}))});let h=new fe;for(let[u,d,p]of[["position",o,3],["cell",a,3],["weights",l,4]])h.setAttribute(u,new ee(d,p));return h.setIndex(c),new ce(h,t)}function s(r,o){let a=e[r],l=Math.floor((n.x-1)/4)===r?(n.x-1)%4:0,c=p=>Math.max(0,Math.min(a.length-1,Math.floor((.5+p/1.47)*a.length))),h=c(o.x-(-9.6+7*r+1.84)),u=c(2.01-o.y),d=a[u].heads[l].weights[h];return{section:"Attention",l:r,head:l,token:u,key:h,caption:"Q"+(u+1)+" \u2192 K"+(h+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:i,cellAt:s}}function um(n,t,e){let i=new pe({side:bn,uniforms:{rowScope:e,selection:{value:n},rise:{value:t}},vertexShader:`
      uniform vec3 selection,rise;uniform float rowScope;
      attribute vec3 hue, axis;
      attribute vec4 edge;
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
        vec3 normal=cross(mat3(modelViewMatrix)*axis,p.xyz);
        p.xyz+=normal*inversesqrt(max(1.e-9,dot(normal,normal)))*side*max(.5*lateral,-p.z*.00056);
        gl_Position=projectionMatrix*p;
      }`,fragmentShader:`
      varying vec3 tint;
      varying float span;
      void main(){
        float core=1.-abs(span);
        gl_FragColor=vec4(tint*(.55+.86*core)+.128*core*core*length(tint),1.);
      }`}),s=[],r=[],o=[],a=[],l=[],c=[];function h(M){if(!M)return!0;let{l:b,head:v,token:T,stem:S}=M,w=Math.floor((n.x-1)/4)===b;if(w&&n.x!==b*4+v+1)return!1;if(S)return!0;let A=w&&n.y>=0?n.y:e.value;return A<0||T===A}let u=[],d=new k;function p(M,b,v,T,S=null){let w=Array.from({length:b+1},(y,E)=>M(E/b)),A=new xt(T);u.push({bounds:new ze().setFromPoints(w).expandByScalar(.18),bank:S?.l??-1,data:S,offset:c.length,count:b*6});let _=S?S.l*4+S.head+1:0;S&&!S.stem&&s.push({data:S,points:w,width:v,id:_});for(let y=0;y<=b;y++){let E=r.length/3,C=w[y];d.subVectors(w[Math.min(y+1,b)],w[Math.max(0,y-1)]).normalize();for(let P of[-1,1])r.push(C.x,C.y,C.z),o.push(d.x,d.y,d.z),l.push(v*P,S?.stem?-_:_,S?.token??-1,S?.stem?y/b:S?.key??-1),a.push(A.r,A.g,A.b);y&&c.push(E-2,E-1,E,E,E-1,E+1)}}function x(M){let b=new fe;for(let[v,T,S]of[["position",r,3],["axis",o,3],["hue",a,3],["edge",l,4]])b.setAttribute(v,new ee(T,S));if(b.setIndex(c),M){for(let v of u)v.range=b.index.array.subarray(v.offset,v.offset+v.count);M.push(lm(b,u,t,h))}return u=[],b.computeBoundingSphere(),b.boundingSphere.radius+=4,r=[],o=[],a=[],l=[],c=[],new ce(b,i)}let g=new k,m=new k;function f(M,b,v,T,S){let w=null;for(let{points:A,width:_,id:y,data:E}of s)if(!(E.l!==S||!h(E)))for(let C=1;C<A.length;C++){let P=M.distanceSqToSegment(A[C-1],A[C],g),D=m.subVectors(g,M.origin).dot(M.direction);D>b&&D<v&&D<T&&P<(_*.55+D*3.2/innerHeight)**2&&(w={...E,d:D},T=D)}return w}return{begin(){s=[]},path:p,finish:x,intersect:f,line(M,b,v,T){p(S=>S===0?M:b,1,v,T)}}}function dm(n,{V:t,box:e,led:i,glow:s,line:r,path:o,plaque:a,zone:l,seed:c,colors:h}){let{encoder:u}=n,d=u.tokens.length,p="#183550",x="#42ffe9",g="#ffc477",m=b=>-11+(b-(d-1)/2)*Math.min(.86,5/d),f=(b,v,T,S)=>r(t(...b),t(...v),T,S),M=(b,v,T,S,w=3)=>a(b,x,v,T,S,w,.42);for(let b=0;b<d;b++){let v=m(b);e(-12.8,3,v,2.9,.53,Math.min(.78,4.6/d),p),i(-12.8,3.3,v,2.8,.06,Math.min(.7,4/d),x),i(-1,3,v,23,.046,.052,x),c(0,3,v,0,0,.16,x)}M("SOURCE",-12.8,2.42,-8),u.layers.forEach(({rows:b},v)=>{let T=-9.6+v*7;e(T+2.7,1.1,-11,6.5,.46,6.18,p),i(T+2.7,1,-7.88,6.5,.06,.06,x),M("ENCODER 0"+(v+1),T+2.7,1.3,-7.83),l("Encoder",v,T+2.7,3.45,-11,6.45,5.1,6.3,0,d-1,"Encoder "+(v+1));for(let w of[-1,1])e(T,3.25,-11+w*2.94,.31,4.36,.31,p),i(T-.17,3.25,-11+w*2.94,.04,4.36,.11,x);e(T,5.5,-11,.36,.3,6.22,p),i(T-.2,5.5,-11,.036,.08,6.2,x),b.at(-1).heads.forEach(({weights:w},A)=>{let _=T+.62+A*.67;w.forEach((y,E)=>{let C=P=>[_+.15*Math.sin(P*Math.PI*2),3.13+(.54+Math.abs(m(d-1)-m(E))*.62)*Math.sin(Math.PI*P),m(E)*(1-P)+m(d-1)*P];o(P=>t(...C(P)),20,.026+.092*y,h[A])}),s(_,3.4,-11,3.6,h[A])});for(let w=0;w<32;w++){let A=T+3.55+w%3*.79,_=-13.5+Math.floor(w/3)*.49,y=.9+3.9*Math.abs(Math.tanh(b.at(-1).product[w]));e(A,1.39+y*.5,_,.48,y,.32,p),i(A,1.42+y,_,.5,.09,.34,x),i(A-.26,1.39+y*.5,_,.03,y,.12,h[1])}let S=n.layers[v].rows.at(-1).cross;l("Cross-attention",v,T+1.84,3.1,-5.76,3.4,5.8,3.68,0,n.tokens.length-1,"Cross-attention"),S.heads.forEach(({weights:w},A)=>{let _=T+.52+A*.77;e(_,3,-7.1,.47,1.6,.48,p),i(_,3,-6.84,.28,1.52,.05,h[A]),w.forEach((y,E)=>{c(_,3,-7.1,5,y,.28+.47*y,h[A]);let C=P=>[_+(E-(d-1)/2)*.61/d*(1-P),3-2.3*P+(1+3.85*y)*Math.sin(P*Math.PI),-7.1+4.4*P];o(P=>t(...C(P)),24,.02+.085*y,h[A])})}),M("CROSS",T+1.65,2.19,-6.76,2.3)}),e(11.3,3,-11,1.4,2.8,6,p);for(let b=0;b<d;b++)i(11.31,4.44,m(b),1.44,.08,Math.min(.46,4/d),g);f([11.3,3,-8],[11.3,3,-7.1],.09,g),f([11.3,3,-7.1],[-9,3,-7.1],.09,g),M("MEMORY",11.3,3.52,-7.95,2.35)}var la=new k;function Yn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;la.copy(t),la[i]=0,la.normalize();let c=.5*o/(o+a),h=1-la.angleTo(n)/l;return Math.sign(la[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Kl=class n extends nn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new k,c=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=u.length/6,g=new k,m=.5/o;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/x)){case 0:g.set(1,0,0),p[M+0]=Yn(g,c,"z","y",r,i),p[M+1]=1-Yn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[M+0]=1-Yn(g,c,"z","y",r,i),p[M+1]=1-Yn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[M+0]=1-Yn(g,c,"x","z",r,t),p[M+1]=Yn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[M+0]=1-Yn(g,c,"x","z",r,t),p[M+1]=1-Yn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[M+0]=1-Yn(g,c,"x","y",r,t),p[M+1]=1-Yn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[M+0]=Yn(g,c,"x","y",r,t),p[M+1]=1-Yn(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function fm(n,t){let e=new Kl(1.66,.46,.58,1,.045),i=new Uo;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let w=new As(new Float32Array(64),4);return w.setUsage(Nr),i.setAttribute(S,w),w}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new Er(a,512,2048,Ur);l.minFilter=fi,l.magFilter=Dn,l.generateMipmaps=!0,l.anisotropy=4;let c=new pe({uniforms:{...t,words:{value:l},launch:{value:new Ie},fade:{value:1},burst:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
    uniform float sweep,plane;
    uniform vec4 launch;
    attribute vec4 lane,first,second,third,fourth;
    varying vec4 a,b,c,d;
    varying vec3 side,dims,coord;
    varying float eyeDepth,tag,last;
    void main(){
      float gate=smoothstep(-10.93,-9.57,sweep);
      vec3 origin=vec3(sweep,(plane<0.?3.17:.076)+1.058*(1.-gate),lane.x+plane);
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
   uniform float fade,burst;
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
     float alpha=mix(.255+.235*rim,.965,front)*smoothstep(.38,1.88,eyeDepth)*fade;
     gl_FragColor=vec4(paint,alpha);
   }`}),h=new ce(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let u,d,p,x=new ze,g=new k,m=new k,f=new k;function M(S){let w=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),A=Math.min(.641,.825*w);return{pitch:w,width:A}}function b(S){if(!h.visible||c.uniforms.fade.value<.2)return;if(p.sample)return x.setFromCenterAndSize(p.pose,f.set(1.66,.46,.641)),S.intersectBox(x,g)?{receipt:!0,caption:p.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:w,x:A}=p,{pitch:_,width:y}=M(w),E=(w.source?3.17:.076)+1.058*(1-De.smoothstep(A,-10.93,-9.57)),C=(w.source?-11:0)-_*.5*(w.tokens.length-1),P=1/0,D;f.set(1.66,.46,y);for(let O=w.focus;O<w.focus+w.values.length;O++){if(O<w.skip||(m.set(A,E,C+_*O),x.setFromCenterAndSize(m,f),!S.intersectBox(x,g)))continue;let F=S.origin.distanceTo(g);F>=P||S.origin.distanceTo(m)<.45||(P=F,D={packet:p,token:O,caption:w.tokens[O]+" \xB7 "+w.label})}return D}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[A,_]of S.entries()){let y=Array.from(_).slice(0,14).join(""),E=M(u).width,C=Math.min(448/1.66,124/E),P=Math.floor(.61*E*C);do o.font="600 "+P--+"px monospace";while(o.measureText(y).width>1.442*C&&P>10);o.fillText(y,256,128*A+64)}let w=o.getImageData(0,0,r.width,r.height).data;for(let A=0;A<a.length;A++)a[A]=w[A*4];l.needsUpdate=!0,d=S}function T(S){p=S;let w=S?.step;if(h.visible=!!w?.values.length,!h.visible)return;if(w!==u){u=w,w.tokens!==d&&v(w.tokens);let _=d.length,{pitch:y,width:E}=M(w),C=0;w.values.forEach((P,D)=>{let O=w.focus+D;if(!(O<w.skip)){s[0].setXYZW(C,y*(O-.5*(_-1)),E,O,+(O===_-1));for(let F=0;F<4;F++)s[F+1].setXYZW(C,...P.slice(4*F,4*F+4));C++}}),i.instanceCount=C;for(let P of s)P.needsUpdate=!0}let A=c.uniforms;S.sample?A.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):A.launch.value.setScalar(0),A.fade.value=S.sample?S.fade:1-De.smoothstep(S.x,12.38,13.42),A.burst.value=1-S.phase}return{carry:T,pick:b}}function pm(n,t,e,i,s,r,o,a){let l=new fn(1,1,{depthTexture:new Rs(1,1,pi)}),c=new fn(1,1,{depthBuffer:!1}),h=new fn(1,1,{depthBuffer:!1}),u=new fn(1,1,{depthBuffer:!1}),d={district:{value:new k},districtSize:{value:new k},reading:{value:new Ut},held:{value:h.texture},blend:{value:1},source:{value:l.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:l.depthTexture},bloom:{value:c.texture},focus:{value:35},pixel:{value:new Ut},clock:{value:0},sweep:{value:-60},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:h.texture},resolution:{value:new Ut}},p=new Gn(2,2);function x(H){return new ce(p,new pe({uniforms:d,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source,depthMap,bloom,still;uniform float focus,clock,sweep,plane;uniform vec3 rise,focal,district,districtSize;uniform vec2 pixel,reading;uniform mat4 eye,projectInv;
float spot(vec3 p){
 if(districtSize.x>0.){
  vec3 outside=max(abs(p-district)-districtSize*.5,vec3(0.));
  return 1.22-1.05*smoothstep(.0,.79,length(outside));
 }
 float factor=1.-reading.y*smoothstep(.25,.94,abs(p.z-reading.x))*.855;
 for(int i=0;i<3;i++){
   float activeHead=smoothstep(0.,3.12,rise[i]);
   float center=-7.97+7.*float(i);
   float y=p.y-max(0.,rise[i]-3.12);
   float selected=(1.-smoothstep(1.79,1.99,abs(p.x-center)))*smoothstep(2.68,3.04,y)*(1.-smoothstep(3.03,3.4,abs(p.z)));
   float maskPlate=(1.-smoothstep(.57,.86,abs(p.x-center+.37)))*smoothstep(3.1,3.51,y)*smoothstep(.65,1.02,p.z)*(1.-smoothstep(6.28,6.56,p.z));
   float foldMask=(1.-smoothstep(.31,.42,abs(p.x-center+2.63)))*smoothstep(-1.48,-1.23,y)*(1.-smoothstep(2.89,3.13,y))*(1.-smoothstep(1.62,1.73,abs(p.z-.816)));
   selected=max(selected,mix(maskPlate,foldMask,smoothstep(3.12,4.85,rise[i])));
   factor*=1.-activeHead*(1.-selected)*.94;
 }
if(focal.z==4.)return factor;
float radius=focal.z==7.?3.52:.34;
float depth=focal.z==7.?3.19:3.7;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,p.y)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${H}`}))}let g=x(`
 void main(){
 vec3 c=vec3(0.);
 for(int i=0;i<12;i++){
 float a=float(i)*2.4;
 vec3 s=texture2D(source,v+vec2(sin(a),cos(a))*pixel*(float(i)+1.)*1.15).rgb;
 c+=s*smoothstep(.32,.97,max(max(s.r,s.g),s.b));
 }
 gl_FragColor=vec4(c/12.,1.);
 }`),m=x(`
 void main(){
 float d=texture2D(depthMap,v).r;
 float z=.09*180./(180.-d*(180.-.09));
 float blur=smoothstep(.26,1.6,abs(z-focus)/focus)*step(d,.99999);
 vec2 r=pixel*(.58+blur*(1.1+reading.y*1.55));
 vec3 center=texture2D(source,v).rgb;
 vec3 c=(texture2D(source,v+r).rgb+texture2D(source,v-r).rgb+texture2D(source,v+vec2(r.x,-r.y)).rgb+texture2D(source,v+vec2(-r.x,r.y)).rgb)*.25;
 c=mix(center,c,.29+.6*blur);
 vec3 haze=texture2D(bloom,v).rgb*.2;
 for(int i=0;i<8;i++){
 float angle=.785398*float(i);
 haze+=texture2D(bloom,v+vec2(cos(angle),sin(angle))*pixel*8.).rgb*.1;
 }
 c+=haze*.375;
 float density=1.-exp(-min(z,60.)*.011);
 c+=vec3(.003,.009,.032)*density*(.1+.9*pow(1.-abs(v.y-.52),6.));
 // Integrate a Gaussian volume along the visible segment of each view ray.
 vec4 endPoint=projectInv*vec4(v*2.-1.,d*2.-1.,1.);
 vec3 ray=(eye*vec4(endPoint.xyz/endPoint.w,0.)).xyz;
 vec3 axis=normalize(ray);
 for(int i=0;i<3;i++){
 vec3 diff=vec3(float(i)*7.-8.,1.,0.)-eye[3].xyz;
 float along=dot(diff,axis);
 float visibility=smoothstep(-4.,4.,length(ray)-along)*step(0.,along);
 vec3 perp=diff-along*axis;
 c+=vec3(.009,.021,.057)*exp(-.05*dot(perp,perp))*visibility;
 }
 vec3 p=ray+eye[3].xyz;
 c*=spot(p);
 c*=1.08-.62*dot(v-.5,v-.5);
 gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(.49)),1.);
 }`),f=` if(sweep>-40.){
 float z=texture2D(depthMap,v).r;
 vec4 local=projectInv*vec4(v*2.-1.,z*2.-1.,1.);
 vec3 p=(eye*(local/local.w)).xyz;
 float energy=exp(-1.55*abs(sweep-p.x))*step(abs(p.z-plane),4.5);
 float inMachine=step(abs(p.z-plane),4.5)*step(abs(p.x),16.)*step(abs(p.y),6.);
 c*=1.-.44*inMachine*smoothstep(.7,2.,p.x-sweep);
 c+=energy*(.5*c+vec3(.085,.19,.21));
 }
`,M=x(`
 void main(){
 vec3 color=texture2D(source,v).rgb;
 color+=texture2D(bloom,v).rgb*.29;
 vec3 c=sqrt(color+vec3(.001,.003,.008));
 if(dot(rise,rise)>.001||focal.y>0.||reading.y>0.||districtSize.x>0.){
   vec4 viewPos=projectInv*vec4(v*2.-1.,texture2D(depthMap,v).r*2.-1.,1.);
   c*=sqrt(spot((eye*(viewPos/viewPos.w)).xyz));
 }
 ${f}
 gl_FragColor=vec4(c,1.);
 }`);M.frustumCulled=g.frustumCulled=m.frustumCulled=!1;let b=x(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${f}
 gl_FragColor=vec4(c,1.);
 }`);b.frustumCulled=!1;let v=new Es,{carry:T,pick:S}=fm(v,d),w=dp(v,d),A=new fe,_=new pe({uniforms:d,transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,vertexShader:`uniform float clock,sweep,plane;uniform vec2 resolution;attribute vec4 path;attribute vec3 tint;attribute vec3 edge;uniform vec3 selection,rise,focal;uniform float rowScope;varying vec3 color;
 void main(){
 vec3 p=position;float phase=fract(clock*path.z+path.w);
 if(path.x==9.){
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
 if(path.x==0.){p.x=-14.+phase*28.;p.y+=.08*sin(6.28*phase+path.w);}
 else if(path.x==1.){p.x+=.08*sin(phase*3.14159);p.z=mix(position.z,path.y,phase);p.y+=sin(phase*3.14159)*(1.5+abs(path.y-position.z)*.75);}
 else if(path.x==2.){p.y+=phase*path.y;}
 else if(path.x==4.){p.x=-12.+phase*24.;p.y+=.04+.16*sin(phase*37.699);p.z*=2.6+1.64*pow(abs(sin(phase*18.84956)),2.);}
 else if(path.x==5.){p.z=-7.1+4.4*phase;p.y=3.-2.3*phase+(1.+3.85*path.y)*sin(phase*3.14159);}
 else if(path.x==3.){p.y+=2.*phase;}
 float wake=exp(-abs(sweep-p.x))*step(abs(p.z-plane),6.);
 color=tint*(.58+1.8*wake)*(.5+.5*sin(3.14159*phase));
 if(path.x>=7.)color*=2.4*focal.y;else if(focal.z!=4.)color*=1.-.92*focal.y;
 if(path.x==6.)color*=1.8;
 if(edge.x<1.&&path.x<7.)color*=1.-.8*smoothstep(0.,3.12,max(max(rise.x,rise.y),rise.z));
 vec4 eye=modelViewMatrix*vec4(p,1.);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp((path.x==3.? .12:path.x==7.?path.y:.50)*resolution.y/max(.1,-eye.z),1.,85.);
 }`,fragmentShader:`uniform sampler2D depthMap;uniform vec2 resolution;varying vec3 color;
 void main(){
 float depth=texture2D(depthMap,gl_FragCoord.xy/resolution).r;
 float visibility=gl_FragCoord.z<depth+.000012?1.:.075;
 float d=length(gl_PointCoord-.5);
 float core=exp(-d*d*190.)+.25*exp(-d*d*17.);
 gl_FragColor=vec4(color,core*visibility);
 }`}),y=new ui(A,_);y.frustumCulled=!1,v.add(y);let E=!0,C=0,P=!1,D=1/0,O=1,F=!0,B=0,L=Lp(),z=new ue,G=new ue;function K(H,et){H.dispose();for(let[Mt,U,Nt]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])H.setAttribute(Mt,new ee(et.flatMap(Tt=>Tt.slice(Nt,Nt+U)),U))}let j;function ct(H,et){if(j&&(v.remove(j),j.geometry.dispose(),j=null),!H?.length)return;let Mt=new fe;K(Mt,H),j=new ui(Mt,_),j.matrixAutoUpdate=!1,j.frustumCulled=!1,j.matrix=et.matrix,v.add(j)}function St(H,et){D=42e4-Math.max(0,et-8)*14500,K(A,H),E=!0}let ot=new Ut,Z=0,tt=0;function ht(H,et,Mt){if(Mt){let U=d.sweep.value;d.sweep.value=-50,u.setSize(l.width,l.height),n.setRenderTarget(u),n.render(M,e),n.setRenderTarget(null),d.sweep.value=U,d.held.value=u.texture,Z=210,tt=H}Z>0&&(Z=et?0:Math.max(0,Z-Math.min(34,H-tt)),tt=H,d.blend.value=1-De.smoothstep(Z,0,210),Z||(d.held.value=h.texture,u.setSize(1,1)))}function Ot(H,et,Mt,U,Nt,Tt,Bt,Ct){T(w(Ct)??Bt);let ne=!z.equals(e.matrixWorld)||!G.equals(e.projectionMatrix);G.copy(e.projectionMatrix),z.copy(e.matrixWorld),F&&(O=L.observe(H-B,ne&&P,Tt)),B=H,ne&&(C=H+160);let Pt=H<C;n.getSize(ot);let jt=ot.x*ot.y*Nt*Nt,de=Pt&&O<.8,re=F&&O<.62?Math.min(O,Math.max(.38,Math.sqrt(D/jt))):O,N=de&&F&&Tt&&jt>56e4;ht(H,ne||E,P&&!Pt&&O<.8&&!ne&&!E);let R=N?Nt*re:Nt;n.getPixelRatio()!==R&&(n.setPixelRatio(R),E=!0);let $=n.getDrawingBufferSize(d.resolution.value),rt=et==null?-50:-14+et*28;if(d.sweep.value=rt,d.plane.value=Mt,ne||E||Pt!==P||de&&et!=null){let ut=Pt?N?1:re:Math.max(1,Math.min(1.55,Math.sqrt(26e5/($.x*$.y)))),nt=Math.ceil($.x*ut),Wt=Math.ceil($.y*ut);l.setSize(nt,Wt),h.setSize(N?1:Math.min(nt,$.x),N?1:Math.min(Wt,$.y)),c.setSize(Math.ceil(nt/6),Math.ceil(Wt/6)),d.pixel.value.set(1/nt,1/Wt),d.focus.value=e.position.distanceTo(i.target),U(),n.setRenderTarget(l),n.render(t,e),n.setRenderTarget(c),n.render(g,e),N||(n.setRenderTarget(h),n.render(de?M:m,e)),n.setRenderTarget(null),E=!1,P=Pt}de&&!N&&(d.sweep.value=-50),d.clock.value=H*.001,n.render(N?M:b,e),d.sweep.value=rt,n.autoClear=!1,n.render(v,e),n.autoClear=!0}return{pick:S,load:St,packets:ct,render:Ot,restore(){d.held.value=h.texture,d.blend.value=1,Z=C=B=0,P=!1,E=!0,u.setSize(1,1)},refresh(){E=!0},locate(H){H?(d.district.value.set(H.x,H.y,H.z),d.districtSize.value.set(...H.size)):d.districtSize.value.setScalar(0),E=!0},reading(H,et){d.reading.value.set(H,et)},quality(H,et=!0){F=et,O=L.reset(H),E=!0}}}var mm={type:"change"},Qu={type:"start"},xm={type:"end"},Zl=new Pi,gm=new zn,e1=Math.cos(70*De.DEG2RAD),Ze=new k,wn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ju=1e-6,Jl=class extends Fo{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ji.ROTATE,MIDDLE:ji.DOLLY,RIGHT:ji.PAN},this.touches={ONE:Qi.ROTATE,TWO:Qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Oe,this._lastTargetPosition=new k,this._quat=new Oe().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $i,this._sphericalDelta=new $i,this._scale=1,this._panOffset=new k,this._rotateStart=new Ut,this._rotateEnd=new Ut,this._rotateDelta=new Ut,this._panStart=new Ut,this._panEnd=new Ut,this._panDelta=new Ut,this._dollyStart=new Ut,this._dollyEnd=new Ut,this._dollyDelta=new Ut,this._dollyDirection=new k,this._mouse=new Ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=i1.bind(this),this._onPointerDown=n1.bind(this),this._onPointerUp=s1.bind(this),this._onContextMenu=u1.bind(this),this._onMouseWheel=a1.bind(this),this._onKeyDown=c1.bind(this),this._onTouchStart=l1.bind(this),this._onTouchMove=h1.bind(this),this._onMouseDown=r1.bind(this),this._onMouseMove=o1.bind(this),this._interceptControlDown=d1.bind(this),this._interceptControlUp=f1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mm),this.update(),this.state=we.NONE}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new k(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zl.origin.copy(this.object.position),Zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zl.direction))<e1?this.object.lookAt(this.target):(gm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zl.intersectPlane(gm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ju||this._lastTargetPosition.distanceToSquared(this.target)>ju?(this.dispatchEvent(mm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function n1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function i1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function s1(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xm),this.state=we.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function r1(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ji.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=we.DOLLY;break;case ji.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}break;case ji.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Qu)}function o1(n){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function a1(n){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(n.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(xm))}function c1(n){this.enabled!==!1&&this._handleKeyDown(n)}function l1(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=we.TOUCH_ROTATE;break;case Qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=we.TOUCH_DOLLY_PAN;break;case Qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Qu)}function h1(n){switch(this._trackPointer(n),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=we.NONE}}function u1(n){this.enabled!==!1&&n.preventDefault()}function d1(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function f1(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var kt=(...n)=>new k(...n),Nn=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Fi,cos:nT,PI:as}=Math;function _m(n){let t=new vl({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/SwiftShader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=new Es,o=new an(42,1,.09,180);r.background=new xt("#040813"),r.fog=new Mo("#061024",.013);let a=new Jl(o,n);a.enableDamping=!0,a.dampingFactor=.13,a.minDistance=.65,a.maxDistance=94,a.zoomToCursor=!0;let l=new Rr(13036287,2.15);l.position.set(-6,14,5);let c=new Rr(9796351,2.6);c.position.set(4,2,-7),r.add(l,c,new Do(10141695,4531830,1.65));let h=new fe,u=[];for(let Y=0;Y<5400;Y++)u.push(...kt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());h.setAttribute("position",new ee(u,3)),r.add(new ui(h,kp()));let d=Bp(r),p,x="Auto",g=0,m=0,f;function M(){let Y=innerWidth,lt=innerHeight;if(g===0){o.clearViewOffset();return}let Rt=Y<=760,wt=Y>=1210?172:0,dt=400+Y*.02,Vt=Y-dt-wt,V=Rt?.82:Math.max(.4,Math.min(.92,Vt/(Y*.63))),at=De.lerp(1,V,g),mt=Rt?0:(dt-wt)*.5,ft=Rt?.25*lt:0;o.setViewOffset(Y*at,lt*at,(at-1)*Y/2+mt*g,(at-1)*lt/2+ft*g,Y,lt)}function b(Y,lt,Rt=!1){if(+Y!==m&&(m=+Y,f={from:g,start:lt}),!f)return;let wt=Rt||matchMedia("(prefers-reduced-motion: reduce)").matches?1:De.smoothstep(lt-f.start,0,550);g=De.lerp(f.from,m,wt),M(),wt>=1&&(f=null)}function v(){return Dp(innerWidth,innerHeight,devicePixelRatio,x,s,t.capabilities.maxTextureSize)}function T(){let Y=innerWidth,lt=innerHeight;o.aspect=Y/lt,M(),t.setPixelRatio(v()),t.setSize(Y,lt,!1)}T();function S(Y=kt(),lt,Rt=!1){lt??=kt(...Ko(innerWidth,innerHeight).offset),a.enableDamping=!1,a.update(),a.enableDamping=!0,p={start:performance.now(),from:a.target.clone(),a:o.position.clone().sub(a.target),target:Y,offset:lt},(Rt||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(o.position.copy(Y).add(lt),a.target.copy(Y),p=null,a.update())}a.addEventListener("start",()=>p=null),S(kt(...Ko(innerWidth,innerHeight).target),null,!0);let w=new nn,A=new Gn(2,2),_=Fp(),y=Up(),E=Op(),C=new Mn,P=new Mn({vertexColors:!0}),D=new pe({vertexColors:!0,vertexShader:`
      varying vec3 radiance;
      void main(){
        vec3 n=normal;
        vec3 view=normalize(cameraPosition-position);
        vec3 key=normalize(vec3(-6.,14.,5.));
        vec3 edge=normalize(vec3(4.,2.,-7.));
        vec3 sky=mix(vec3(.08,.045,.17),vec3(.36,.49,.77),.5+.5*n.y);
        float glint=pow(max(0.,dot(n,normalize(key+view))),32.);
        float rim=pow(max(0.,1.-abs(dot(n,view))),4.);
        radiance=color*(sky+vec3(.62,.79,1.)*max(0.,dot(n,key))+vec3(.4,.26,1.)*max(0.,dot(n,edge)));
        radiance+=vec3(.065,.14,.22)*rim+vec3(.48,.78,1.)*glint*.27;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:"varying vec3 radiance;void main(){gl_FragColor=vec4(radiance,1.);}"}),O=new Mn({transparent:!0,opacity:.12,depthWrite:!1,blending:Sn}),F=new Gn,B=new pe({transparent:!0,depthWrite:!1,blending:Sn,vertexShader:"varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),L=new k,z=new k(0,-1,-1),G={value:-1},K=new k,j=pm(t,r,o,a,z,L,G,K),ct=am(r,j,K,z,L);j.quality(s?.58:1);let St,ot=um(z,L,G),Z=hm(z),{path:tt,line:ht}=ot,Ot=ql(),H=Ot.plaque,et=[],Mt=[],U=-1,Nt=new Yi,Tt=new ue,Bt=[];function Ct(){if(Bt.length){Nt.setFromProjectionMatrix(Tt.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(let Y of Bt)Y(Nt,o.position)}}let ne=new bo(new To(new nn(1,1,1)),new Ar({color:"#fffdee"}));ne.visible=!1,r.add(ne);function Pt(Y=-1){let lt=!!Mt[Y];if(Y=lt?Y:-1,Y!==U){if(U=Y,lt){let{x:Rt,z:wt,height:dt}=Wo(Y,Mt);ne.position.set(Rt,-2.4+dt*.5,wt),ne.scale.set(.93,dt+.25,1.13)}(lt||ne.visible)&&j.refresh(),ne.visible=lt}}function jt(Y){d(Y),et=[],Bt=[],Mt=Y.ranking,Pt(),Ot.begin(),y.begin(),ot.begin();let lt=[],Rt=3299394;function wt(){return Rt=Math.imul(Rt,1664525)+1013904223>>>0,Rt/4294967296}function dt(Et,At,ie,Ht,zt,Ce,xe,Xt=0,Jt=-1,ve=-1){lt.push([Et,At,ie,Ht,zt,Ce,wt(),...new xt(xe).toArray(),Xt,Jt,ve])}for(let Et=0;Et<580;Et++)dt(wt()*38-19,wt()*10-5,wt()*12-6,3,0,.08,Nn[Et%4]);let Vt=(Et,At,ie,Ht,zt,Ce,xe,Xt,Jt=0,ve=Y.tokens.length-1,he="",I=-1)=>{et.push({box:new ze().setFromCenterAndSize(kt(ie,Ht,zt),kt(Ce,xe,Xt)),section:Et,l:At,head:Jt,token:ve,caption:he,rank:I})};St&&(r.remove(St),St.traverse(Et=>{Et.isInstancedMesh?Et.dispose():Et.isMesh&&Et.geometry.dispose()})),St=new ei,r.add(St);let V=new Map,at=new Ge;function mt(Et,At,ie,Ht,zt,Ce,xe,Xt,Jt,ve){at.position.set(ie,Ht,zt),at.scale.set(Ce,xe,Xt),at.rotation.set(0,0,0),ve&&at.quaternion.copy(ve),at.updateMatrix();let he=Et.uuid+At.uuid;V.has(he)||V.set(he,{geo:Et,mat:At,items:[]}),V.get(he).items.push([at.matrix.clone(),new xt(Jt)])}let ft=(Et,At,ie,Ht,zt,Ce,xe,Xt=_)=>mt(w,Xt,Et,At,ie,Ht,zt,Ce,xe),st=(...Et)=>ft(...Et,C),it=(Et,At,ie,Ht,zt)=>mt(F,B,Et,At,ie,Ht,Ht,Ht,zt),_t=(Et,At,ie,Ht,zt)=>mt(A,E,Et,At,ie,Ht,Ht,Ht,zt),Ft="#233653",oe="#0d192f",Zt=Nn[0],Be=Nn[1],tn=Nn[2],er="#ffbd62",Le=Y.tokens.length,Me=Et=>(Et-(Le-1)/2)*Math.min(.94,6/Le);for(let Et=0;Et<200;Et++)dt(0,.29*Fi(Et),Me(Et%Le),0,0,.11+.006*(Et%9),Et%3?Zt:"#ffffff");Np($,ft,st);function gs(Et,At){y.add(Et,At);for(let ie of[-1,1])it(Et,2.51,ie*3.26,1.94,At);ft(Et,0,0,.03,5.6,6.8,At,O)}function nr(Et,At,ie){ft(Et,-3.12,0,At,.42,7.65,oe),ft(Et,-3.39,0,At*.93,.19,7.35,Ft);for(let zt of[-1,1])st(Et,-3.09,3.84*zt,At,.042,.04,ie),st(Et+zt*At/2,-3.1,0,.046,.056,7.6,ie);let Ht=new xt(ie).multiplyScalar(.47);for(let zt=0;zt<7;zt++){let Ce=(zt-3)*1.035;ft(Et,-2.89,Ce,At*.95,.072,.997,Ft);for(let xe of[-1,1])ft(Et+At*.435*xe,-2.851,Ce,.065,.026,.794,oe),st(Et+At*.435*xe,-2.832,Ce,.034,.013,.44,Ht)}for(let zt of[-1,1]){ft(Et+At*.5*zt,-3.11,0,.11,.34,7.3,Ft),st(Et+At*.5*zt+.061*zt,-3.12,0,.014,.04,7.24,ie);for(let Ce of[-1,1]){let xe=Et+zt*At*.343,Xt=Ce*2.92;ft(xe,-3.88,Xt,At*.22,1,1.1,oe),ft(xe,-4.28,Xt,At*.26,.29,1.41,Ft),ft(xe,-3.72,Xt,At*.247,.145,1.26,Ft),st(xe,-4.12,Xt,At*.249,.05,1.33,Ht);for(let Jt=0;Jt<4;Jt++)st(xe+(Jt-1.5)*At*.034,-3.949,Xt+Ce*.56,.064,.179,.021,Ht)}}}for(let Et of[-1,1])for(let At=0;At<4;At++){tt(Ht=>kt(-12+24*Ht,.04+At*.11+.16*Fi(Ht*as*12),Et*(2.6+1.64*Math.pow(Fi(Ht*as*6),2))),168,At===1?.058:.032,At===1?"#bafff5":Zt);for(let Ht=0;Ht<15;Ht++)dt(0,At*.11,Et,4,0,.12+At*.008,Zt)}nr(-12.6,4.4,Zt),gs(-10.75,Zt),ft(-12.99,-2.62,0,3.08,.43,6.65,oe),ft(-12.99,-2.41,0,2.96,.16,6.4,Ft),ft(-12.99,-.934,0,2.93,.16,6.48,Ft),st(-12.99,-1.03,0,2.92,.037,6.44,Zt);for(let Et of[-1,1]){ft(-12.99,-1.68,Et*3.04,2.8,1.46,.31,oe);for(let At=0;At<7;At++)st(-14.4,-2.11+At*.132,Et*3.04,.02,.046,.265,Zt)}if(Y.input.forEach((Et,At)=>{ft(-12.98,-1.72,Me(At),2.57,1.17,Math.min(.68,4.81/Le),oe),st(-14.28,-1.72,Me(At),.05,.89,Math.min(.072,1/Le),Zt),st(-12.99,-.77,Me(At),2.54,.08,Math.min(.49,4.21/Le),Zt);let ie=Math.min(.65,4.8/Le);Vt("Input",0,-13,0,Me(At),2.8,1.6,ie,0,At,Y.tokens[At]),H(Array.from(Y.tokens[At]).slice(0,14).join(""),Zt,-13,.79,Me(At),2.33,ie*.9,"up"),ft(-13,0,Me(At),2.72,1.42,ie,oe),st(-13,.735,Me(At),2.73,.05,ie*.36,Zt);for(let Ht=0;Ht<7;Ht++)st(-14.2+Ht*.39,.73,Me(At),.051,.04,ie*.98,Zt);for(let Ht=0;Ht<4;Ht++)st(-13,Ht*.3-.4,Me(At)+ie*.51,2.56,.032,.022,Zt);Et.forEach((Ht,zt)=>st(-14.38,zt%8*.15-.5,Me(At)+(zt<8?-1:1)*ie*.22,.04,.095,ie*.3,new xt(Zt).multiplyScalar(.38+Ht*.19))),it(-13,.85,Me(At),2.5,Zt);for(let Ht=0;Ht<5;Ht++){let zt=(Ht-2)*.12;st(-.7,zt,Me(At)+.06*Fi(Ht),25,.018,.018,[Zt,Be,"#ffffff",tn,Be][Ht])}}),Y.cfg.position!=="None")for(let Et=0;Et<(Y.cfg.position==="RoPE"?2:1);Et++)tt(ie=>kt(-12+ie*1.8,.95+.52*Fi(ie*as*5+Et*as),6*ie-3),96,.045,Et?Zt:Be);Y.layers.forEach(({rows:Et,cache:At,store:ie},Ht)=>{let zt=-9.6+Ht*7;nr(zt+2.9,6.62,Be),H("0"+(Ht+1)+" / "+Y.cfg.attention,Be,zt+1.4,-3.11,3.88,2.43,.34),H(Y.cfg.norm,Zt,zt-.24,2.92,0,2.2,.24,"left"),H(Y.cfg.precision,Be,zt+1.74,-1.82,4.49,1.3,.26),H("MASK",Zt,zt+1.84,2.99,3.57,1.5,.3),H(Y.cfg.mlp,tn,zt+4.88,-3.11,3.88,2.4,.34);for(let Xt=0;Xt<3;Xt++)H(["GATE","UP","DOWN"][Xt],tn,zt+4.1+Xt*.87,-2.56,3.36,.82,.24);gs(zt,Y.cfg.norm==="RMSNorm"?Be:Zt),Vt("Normalization",Ht,zt,0,0,.4,6.2,7.1),Vt("Normalization",Ht,zt+3.42,0,0,.4,6.2,7.1),Vt("Feed-forward",Ht,zt+5,0,0,2.68,6.45,6.6,0,Le-1,Y.cfg.mlp==="MoE"?"Expert "+(Et.at(-1).expert+1):"SwiGLU"),Vt("Residual",Ht,zt+1.7,0,0,2.94,.82,6.3),Vt("Residual",Ht,zt+2,.15,3.89,4,.84,.55),Vt("Attention",Ht,zt+1.45,-2.36,3.98,2.7,1.9,.64,0,Le-1,"KV cache"),Vt("Attention",Ht,zt+1.7,-2.38,0,2.94,.88,6.3,0,Le-1,"KV cache"),Vt("Attention",Ht,zt+1.87,1.98,3.55,1.55,1.55,.14,0,Le-1,"Mask");for(let Xt=0;Xt<4;Xt++){let Jt=zt+.55+Xt*.72;Vt("Attention",Ht,Jt,3.43,0,.7,5.92,6.3,Xt,Le-1,"Head "+(Xt+1))}gs(zt+3.42,tn);for(let Xt=0;Xt<3;Xt++){let Jt=[At.at(-1).Q,At.at(-1).K,At.at(-1).V][Xt],ve=-.57-Xt*.36;Jt.forEach((he,I)=>{let X=zt+.8+I*.64;ft(X,ve,0,.55,.28,6.4,Ft),he.forEach((Q,J)=>st(X-.18+J*.12,ve,3.22,.095,.2,.04,new xt(Nn[I]).multiplyScalar(.5+.4*Math.tanh(Q))))})}let Ce=At[0].latent?1:Y.groups;ft(zt+1.7,-2.3,3.57,2.88,1.58,.11,oe);for(let Xt of[-1,1])st(zt+1.7+Xt*1.42,-2.32,4.12,.04,1.6,.05,Be);for(let Xt=0;Xt<3;Xt++)H(["Q","K","V"][Xt],Nn[Xt],zt+.29,-.57-Xt*.36,3.36,.32,.28);Et.forEach((Xt,Jt)=>{Xt.heads.forEach(({weights:ve},he)=>{let I=zt+.55+he*.72,X=Nn[he];_t(I,.62,Me(Jt),.087,X),tt(Q=>kt(I,.62+.005*Q,Me(Jt)),1,.032,new xt(X).multiplyScalar(.43),{l:Ht,head:he,stem:!0}),dt(I,.62,Me(Jt),6,0,.33,X,1+Ht*4+he,Jt),ve.forEach((Q,J)=>{if(!Q)return;let W=bt=>kt(I+(Jt===J?.14*Fi(2*as*bt):.08*Fi(as*bt)),.62+(Jt===J?.46:1.5+Math.abs(Me(Jt)-Me(J))*.75)*Fi(as*bt),Me(J)+(Me(Jt)-Me(J))*bt),pt=new xt(X).multiplyScalar(.13+1.37*Q);Jt!==J&&dt(I,.62,Me(J),1,Me(Jt),.4+Q*.52,X,1+Ht*4+he,Jt,J);let gt=Jt===J?16:Le>9?14:28;tt(Jt===J?W:bt=>W(bt+.075*Fi(2*as*bt)),gt,.019+.074*Q,pt,{section:"Attention",l:Ht,head:he,token:Jt,key:J,caption:"Head "+(he+1)+" \xB7 "+Y.tokens[Jt]+" \u2192 "+Y.tokens[J]+" \xB7 "+(Q*100).toFixed(2)+"%"})})});for(let ve=0;ve<(Y.cfg.attention==="MLA"?1:Y.groups);ve++){let he=At[Jt].latent||At[Jt].K[ve],I=zt+1.7+.64*(ve-(Ce-1)/2),X=Math.floor(Jt/ie.pageSize),Q={32:.54,8:.31,4:.16}[ie.bits],J=3.67+Q/2+X%2*.15,W=1.13/Math.max(6,ie.pageSize*ie.pages.length),pt=-2.97+Jt*W,gt=At[Jt].latent?tn:[Be,Zt,er][[32,8,4].indexOf(ie.bits)];ft(I,pt,J,.51,W*.82,Q,Ft),st(I,pt,J+Q/2+.012,.42,W*.6,.023,new xt(gt).multiplyScalar(.46+.34*Math.tanh(he[0]))),Y.cfg.layout==="Paged"&&Jt%4===0&&st(I,pt-W*.51,J,.56,.028,Q+.04,Nn[X]),ft(I,-2.38,Me(Jt),.53,Q,Math.min(.78,4.9/Le),oe),he.forEach((Lt,bt)=>st(I-.27,-2.38+(bt-1.5)*Q*.22,Me(Jt),.03,.055,Math.min(.65,4.2/Le),new xt(Be).multiplyScalar(.6+.35*Math.tanh(Lt))))}});for(let Xt=0;Xt<4;Xt++)it(zt+.55+Xt*.72,1,0,5,Nn[Xt]);let xe=Et.at(-1);Y.cfg.mlp==="MoE"&&xe.routing.forEach((Xt,Jt)=>{let ve=zt+4+Jt*.6,he=3.4+Xt*.9;ft(ve,he,2.5,.47,.34+Xt*1.8,.52,Ft),st(ve,he,2.78,.39,.34+Xt*1.8,.035,Jt===xe.expert?er:"#413963"),Jt===xe.expert&&ht(kt(zt+3.6,.35,3),kt(ve,he,2.8),.065,er)});for(let Xt=0;Xt<32;Xt++){let Jt=(Xt%16-7.5)*.4,ve=Xt<16?1:-1;for(let he=0;he<3;he++){if(he===2&&Xt>=16)continue;let I=zt+4.1+he*.87,X=[xe.gate[Xt],xe.up[Xt],xe.down[Xt%16]][he],Q=.44+Math.abs(Math.tanh(X))*(he===2?1.6:2.9),J=ve*(.48+Q/2),W=[tn,"#985cff",Nn[3]][he];ft(I,J,Jt,.46,Q,.29,Ft),st(I-.24,J,Jt,.035,Q,.095,W),st(I,ve*(.48+Q),Jt,.46,.07,.29,W),he===0&&dt(I-.25,ve*.48,Jt,2,Q*ve,.42,W),Xt%4===0&&it(I,ve*1.5,Jt,3,W)}}}),ap(Y,{V:kt,box:ft,led:st,base:nr,arch:gs,glow:it,path:tt,plaque:H,seed:dt,zone:Vt}),Y.encoder&&dm(Y,{V:kt,box:ft,led:st,glow:it,line:ht,path:tt,plaque:H,zone:Vt,seed:dt,colors:Nn});for(let{geo:Et,mat:At,items:ie}of V.values()){if(s&&(At===_||At===C)){let zt=new fe,Ce=[],xe=[],Xt=[],Jt=[],ve=[],he=[],I=kt(),X=kt(),Q=new se;for(let[J,W]of ie){let pt=xe.length/3;if(Q.getNormalMatrix(J),Et===w){let gt=J.elements,Lt=new ze().setFromCenterAndSize(kt(gt[12],gt[13],gt[14]),kt(gt[0],gt[5],gt[10]));Ce.push({bounds:Lt,offset:he.length,plane:-1})}if(At===C&&Et===w){let gt=[J.elements[0],J.elements[5],J.elements[10]],Lt=Math.min(...gt);if(Lt<=.06){let bt=gt.indexOf(Lt)*8;Ce.at(-1).plane=bt/8;for(let qt=bt;qt<bt+8;qt++)xe.push(...I.fromBufferAttribute(Et.attributes.position,qt).applyMatrix4(J).toArray()),ve.push(W.r,W.g,W.b);for(let qt=0;qt<12;qt++)he.push(Et.index.array[bt*1.5+qt]-bt+pt);continue}}for(let gt=0;gt<Et.attributes.position.count;gt++){if(I.fromBufferAttribute(Et.attributes.position,gt),At===_){let Lt=J.elements,bt=Lt[0],qt=Lt[5],Qt=Lt[10];gt<8?Jt.push(I.z*Qt,I.y*qt,Qt*.5,qt*.5):gt<16?Jt.push(I.x*bt,I.z*Qt,bt*.5,Qt*.5):Jt.push(I.x*bt,I.y*qt,bt*.5,qt*.5)}xe.push(...I.applyMatrix4(J).toArray()),ve.push(W.r,W.g,W.b),At===_&&Xt.push(...X.fromBufferAttribute(Et.attributes.normal,gt).applyNormalMatrix(Q).toArray())}if(Et.index)for(let gt of Et.index.array)he.push(gt+pt)}he.length&&zt.setIndex(he);for(let[J,W,pt]of[["position",xe,3],["normal",Xt,3],["section",Jt,4],["color",ve,3]])W.length&&zt.setAttribute(J,new ee(W,pt));Ce.length&&Bt.push(cm(zt,Ce)),St.add(new ce(zt,At===C?P:_));continue}let Ht=new qi(Et,At,ie.length);ie.forEach(([zt,Ce],xe)=>{Ht.setMatrixAt(xe,zt),Ht.setColorAt(xe,Ce)}),St.add(Ht)}St.add(Ot.finish(),y.finish(),ot.finish(s?Bt:null),Z.build(Y)),j.load(lt,Y.tokens.length),ct.load(Y)}let de=new No,re=new qi(new Cr(.122),new Ds({emissive:528937,shininess:16,specular:1316642}),256),N=new ce(new Cr(.235),new Mn({color:16777215,wireframe:!0}));N.visible=!1;let R,$=[];function rt(Y,lt){R=Gp(Y,lt,r,j);let Rt=new Set;if(Y.forEach(({point:wt,stage:dt,bank:Vt,rack:V},at)=>{let[mt,ft,st]=wt,it=lt[dt][2];re.setMatrixAt(at,new ue().makeTranslation(mt,ft,st)),re.setColorAt(at,new xt(it).multiplyScalar(.58));let _t=dt+"/"+Vt;Rt.has(_t)||($.push({rack:V,stage:dt,color:it}),Rt.add(_t))}),s){let wt=new fe,dt=[],Vt=[],V=[],at=new ue,mt=kt(),ft=new xt,st=re.geometry.attributes;for(let it=0;it<Y.length;it++){re.getMatrixAt(it,at),re.getColorAt(it,ft);for(let _t=0;_t<st.position.count;_t++)dt.push(...mt.fromBufferAttribute(st.position,_t).applyMatrix4(at).toArray()),Vt.push(...mt.fromBufferAttribute(st.normal,_t).toArray()),V.push(ft.r,ft.g,ft.b)}for(let[it,_t]of[["position",dt],["normal",Vt],["color",V]])wt.setAttribute(it,new ee(_t,3));r.add(new ce(wt,D))}else r.add(re);r.add(N)}function ut(Y,lt){o.updateMatrixWorld(),de.setFromCamera({x:Y/innerWidth*2-1,y:1-lt/innerHeight*2},o);let Rt=j.pick(de.ray);if(Rt)return Rt;let wt=ct.pick(de.ray);if(wt)return wt;let dt=R.pick(de.ray);if(dt)return dt;let Vt=de.intersectObject(re,!1)[0];if(Vt)return{entry:Vt.instanceId};let V=1/0,at=null,mt=kt(),ft=[0,1,2].map(_t=>{let Ft=de.ray.clone();return Ft.origin.y-=L.getComponent(_t),Ft}),st=new Set;for(let _t of et){let Ft=_t.caption.startsWith("Head "),oe=Ft?ft[_t.l]:de.ray;if(!oe.intersectBox(_t.box,mt))continue;let Zt=mt.distanceTo(oe.origin);if(Ft){if(Math.floor((z.x-1)/4)===_t.l&&z.x!==_t.l*4+_t.head+1)continue;st.add(_t.l)}Zt<V&&(V=Zt,at=_t.caption==="Mask"?Z.cellAt(_t.l,mt):_t)}let it=at?.caption.startsWith("Head ")?1/0:V;for(let _t of st){let Ft=ot.intersect(ft[_t],o.near,o.far,it,_t);Ft&&(at=Ft,it=Ft.d)}return at}let nt;function Wt(Y){Y!==nt&&j.refresh(),nt=Y,R.mark(Y),Y&&N.position.set(...Y.point)}let vt;function Yt(Y=-1,lt=!1){let Rt=kt();Y>=0&&Rt.setComponent(Y,innerWidth/innerHeight<.76?7.81:3.12),lt||matchMedia("(prefers-reduced-motion: reduce)").matches?(vt=null,L.copy(Rt),j.refresh()):Rt.equals(vt?.destination||L)||(vt={start:performance.now(),from:L.clone(),destination:Rt})}function Kt(Y,lt,Rt,wt,dt){if(vt){let at=De.smoothstep(Y-vt.start,0,1100);L.lerpVectors(vt.from,vt.destination,at),j.refresh(),at>=1&&(vt=null)}if(p){let{start:at,a:mt,from:ft,target:st,offset:it}=p,_t=Math.min(1,Math.max(0,(Y-at)/1200)),Ft=_t*_t*(3-2*_t);a.target.lerpVectors(ft,st,Ft);let oe=new Oe().setFromUnitVectors(mt.clone().normalize(),it.clone().normalize());o.position.copy(mt).applyQuaternion(new Oe().slerp(oe,Ft)).setLength(mt.length()*(1-Ft)+it.length()*Ft).add(a.target),_t===1&&(p=null)}a.update(),o.updateMatrixWorld();let Vt=Math.hypot(o.position.y,o.position.z);O.opacity=.019+.054*De.smoothstep(Vt,1,9),ct.animate(Y);let V=R.tick(o,Y);N.visible=!!nt&&!V,j.render(Y,lt,Rt,Ct,v(),s,wt,dt)}return{interrupt(){p=null},scope(Y){G.value!==Y&&(G.value=Y,j.refresh())},locate:gp(r,j),gates:ct.set,selectSource:ct.source,selectChannel:ct.channel,expand:Yt,selectEdge(Y=-1,lt=-1,Rt=-1,wt=-1){let dt=Y<0||lt<0?0:Y*4+lt+1;z.x===dt&&z.y===Rt&&z.z===wt||(z.set(dt,Rt,wt),ct.edge(),j.refresh())},compose:b,outline:Pt,install:rt,dock(Y,lt){R.show(Y,lt)},pick:ut,highlight:Wt,frame:Kt,build:jt,fly:S,resize(){T(),j.refresh()},camera:o,controls:a,renderer:t,recover(Y){for(let lt of[p,vt,f])lt&&(lt.start+=Y);ct.delay(Y),R.delay(Y),j.restore(),T()},quality(Y){x=Y,j.quality(Y==="Cinematic"?1:Y==="Performance"?.54:s?.58:1,Y==="Auto"),T()}}}function vm(n,t){let e=new Set,i=0,s=[],r=0,o=(g,m,f)=>Math.min(f,Math.max(m,g)),a=g=>g.target.matches("input,select,textarea");addEventListener("keydown",g=>{if(a(g)||g.metaKey||g.altKey||g.ctrlKey||g.defaultPrevented)return;let m=g.key.toLowerCase();if(m==="m"&&!g.repeat){g.preventDefault(),t.map();return}if(t.board()?.key(g.key)){g.preventDefault();return}(m.startsWith("arrow")||"wasdqe".split("").includes(m))&&(g.preventDefault(),e.add(m)),!g.repeat&&(m==="home"&&t.home(),m==="i"&&t.inspect(),m==="t"&&t.tour(),(m==="["||m==="]")&&t.step(m==="["?-1:1))}),addEventListener("keyup",g=>e.delete(g.key.toLowerCase())),addEventListener("blur",()=>e.clear());let l=document.querySelector("#mini"),c=document.querySelector("aside"),h=document.querySelector("#cursor");l.onclick=g=>{let m=l.getBoundingClientRect();t.jump((g.clientX-m.left)/m.width*32-16,(g.clientY-m.top)/m.height*10-5)};let{camera:u,controls:d}=n,p=new $i;function x(g){let m=Math.min(.05,(g-i)/1e3);i=g;let f=navigator.getGamepads?.()?.find(Boolean),M=C=>Math.abs(f?.axes[C])>.18?f.axes[C]:0,b=C=>Number(e.has(C)),v=b("d")-b("a")+M(0),T=b("w")-b("s")-M(1),S=b("e")-b("q")+(f?.buttons[7]?.value||0)-(f?.buttons[6]?.value||0),w=b("arrowright")-b("arrowleft")+M(2),A=b("arrowdown")-b("arrowup")+M(3);if(f){let C=f.buttons.map(D=>D.pressed),P=D=>C[D]&&!s[D];if(P(2))t.map();else if(P(9))t.home();else if(t.board())t.board().pad(P);else if(!c.hidden&&c.querySelector("#matches")){if(P(1)&&t.close(),P(12)||P(13)||P(0)){let D=Array.from(c.querySelectorAll(".result")),O=D.indexOf(document.activeElement),F=P(0)?Math.max(O,0):O<0?0:o(O+(P(12)?-1:1),0,D.length-1);P(0)?D[F]?.click():D[F]?.focus()}}else{if(c.hidden||(c.scrollTop+=((C[13]?1:0)-(C[12]?1:0))*m*415,c.querySelector(".neighbors")&&(P(14)||P(15))&&t.step(P(14)?-1:1)),P(0)){let D=c.hidden?null:c.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!c.hidden&&c.querySelector("#resumeSignal")?c.querySelector("#resumeSignal").click():t.inspect()}P(1)&&t.close(),P(3)&&t.tour(),(P(4)||P(5))&&t.step(P(4)?-1:1)}s=C}else s=[];if(v||T||S||w||A){n.interrupt();let C=kt(v,S,-T).applyQuaternion(u.quaternion).multiplyScalar(m*7);d.target.add(C),u.position.add(C),(w||A)&&(p.setFromVector3(u.position.clone().sub(d.target)),p.theta-=w*m*1.55,p.phi=o(p.phi+A*m*1.55,.025,Math.PI-.025),u.position.setFromSpherical(p).add(d.target)),d.update()}let _=!!(v||T||S||w||A);if(document.body.classList.contains("riding")||!c.hidden)return _;let y=d.target;r=Math.atan2(u.position.x-y.x,u.position.z-y.z)*180/Math.PI;let E="translate("+o(80+y.x*5,3,157)+" "+o(25+y.z*5,3,47)+") rotate("+-r+")";return h.getAttribute("transform")!==E&&h.setAttribute("transform",E),_}return x}function p1(n){let{cfg:t,tokens:e,ranking:i,layers:s}=n,r=[];function o(a,l,c,h,u,d,p,x){r.push({stage:a,x:l,y:c,z:h,title:u,caption:d,offset:p,block:x})}n.encoder&&o(0,-1,3,-11,"Encode the source",n.encoder.tokens.length+" source tokens interact in both directions. Every encoder position can see every other position. The final states feed all three decoder blocks.",[-11,13,18]),o(1,-13,0,0,"From words to vectors",e.length+" tokens enter in parallel. Each luminous lane carries a 16-channel embedding. This small decoder uses fixed, untrained weights.",[-8,5,7]),o(2,-10.75,.54,0,t.position,t.position==="RoPE"?"Position rotates pairs of query and key channels inside every attention head. Their dot product depends on the relative position.":t.position==="None"?"There is no explicit positional signal. The causal mask still limits each query to its prefix.":"Sinusoids at different frequencies are added to each embedding before the first block.",[-6,3,9]);for(let a=0;a<3;a++){let l=-9.6+a*7,c=a+1,h=s[a].rows.at(-1),u=h.heads[0],d=s[a].cache.at(-1).pre;o(3,l,0,0,t.norm+" gate",t.norm==="LayerNorm"?"The last token has mean "+d.mean.toFixed(3)+" and variance "+d.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"Scale each token by 1 / \u221A(mean square + \u03B5). The last token has RMS "+d.rms.toFixed(3)+". The skip path keeps the original vector.",[-6,4,9],c),o(4,l+1.6,2.3,0,"Four attention heads","Queries meet keys. Divide the dot products by \u221A4, mask "+(t.mask==="Causal"?"future tokens":"future tokens and keys outside the last four positions")+" and apply softmax. Head 1\u2019s strongest final-query weight is "+(100*Math.max(...u.weights)).toFixed(1)+"%.",[-10,3.05,5.65],c),o(5,l+1.7,-1.94,3.6,"Inside the KV vault",t.attention==="MLA"?"Compress each normalized token to four latent channels and expand them into keys and values. This demo retains projections for inspection.":t.attention+" uses "+n.groups+" KV "+(n.groups===1?"group":"groups")+" per token. Reuse past keys and values when appending a token to the same prefix.",[-1.6,1,7],c),o(6,l+2,.14,3.45,"Add the attention update","Each head mixes its values using the softmax weights. Project the four concatenated results and add them to the original stream. Channel 1 becomes "+h.selfResidual[0].toFixed(3)+".",[-2,3,8],c),n.encoder&&o(4,l+1.7,3,-5.3,"Cross-attention","The decoder queries the encoder\u2019s keys. The strongest source weight in head 1 is "+(100*Math.max(...h.cross.heads[0].weights)).toFixed(1)+"%. Add the projected value mixture to the stream.",[-5,8,6],c),o(7,l+4.9,.42,0,t.mlp==="MoE"?"Route to expert "+(h.expert+1):"Expand and gate","Normalize again. Two projections expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(t.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",[-4,6,10],c)}return o(8,13.9,1.3,0,"Predict the next token","Normalize the last state, project to logits and apply softmax. \u201C"+i[0].token+"\u201D leads at "+(i[0].p*100).toFixed(2)+"%. Sampling can choose any token. Run with looping enabled to feed each sample back.",[13.75,6.2,10.5]),r}function ym({model:n,fly:t,reset:e,complete:i}){let s=g=>document.getElementById(g),r=window.speechSynthesis,o=[],a=0,l=0,c=!1,h=!1;function u(){if(!h||!r)return;r.cancel();let g=new SpeechSynthesisUtterance(o[a].title+". "+o[a].caption);g.lang="en-US",r.speak(g)}function d(g){if(g>=o.length){p(),i();return}a=Math.max(0,g);let m=o[a];s("story").textContent=m.caption,s("storytitle").textContent=m.title,s("counter").textContent=a+1+" / "+o.length+(m.block?" \xB7 Block "+m.block:""),s("back").disabled=!a,s("next").textContent=a===o.length-1?"Finish":"Next \u2192",t(m),l=performance.now()+Math.max(6800,m.caption.split(" ").length*375),c||u()}function p(){o.length&&(h&&r?.cancel(),o=[],s("narrator").hidden=!0,s("tour").textContent="Start tour")}function x(){e(),o=p1(n());let g=s("route").value;g==="Attention"&&(o=o.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1))),g==="Generation"&&(o=o.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3))),c=matchMedia("(prefers-reduced-motion: reduce)").matches,s("pause").textContent=c?"Play":"Pause",s("narrator").hidden=!1,s("tour").textContent="End tour",d(0)}return s("route").onchange=x,s("tour").hidden=!1,s("tour").onclick=()=>o.length?p():x(),s("back").onclick=()=>d(a-1),s("next").onclick=()=>d(a+1),s("pause").onclick=()=>{c=!c,c&&h&&r.cancel(),c||d(a),s("pause").textContent=c?"Play":"Pause"},s("voice").hidden=!r,s("voice").onclick=()=>{h=!h,s("voice").setAttribute("aria-pressed",h),h?u():r.cancel()},{end:p,active:()=>o.length>0,step:g=>d(a+g),refocus:()=>t(o[a]),delay(g){o.length&&(l+=g)},tick(g){return o.length?(g>l&&!c&&(!h||!r?.speaking)&&d(a+1),o.length?(o[a].x+14)/28:null):null}}}var Ae=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Gt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+Ae(i)+"</span>").join("")+"</dd>"}function $l(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+Ae(t.mean)+" \xB7 \u03C3\xB2 "+Ae(t.variance)+" \xB7 RMS "+Ae(t.rms)+"</dd>"+Gt("Normalized",t.output)}function Mm(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},u=()=>{}){let d=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?["Encoder","Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>Seeded decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>');let p=(B,L,z)=>{let G=document.getElementById(B);return L.forEach(K=>G.add(new Option(K))),G.selectedIndex=z,G.onchange=()=>{o=-1,F()},G},x=p("layer",["Block 1","Block 2","Block 3"],e),g=p("token",n.tokens.map((B,L)=>L+1+" \xB7 "+B),i),m=p("head",["Head 1","Head 2","Head 3","Head 4"],s),f=p("section",d,Math.max(0,d.indexOf(r))),M=n.encoder?.tokens||[],b=M.length-1,v=B=>M[B]!==void 0?B:b,T=p("originKey",M.map((B,L)=>"Key "+(L+1)+" \xB7 "+B),v(o?.key)),S=p("sourceToken",(n.encoder?.tokens||[]).map((B,L)=>"Source "+(L+1)+" \xB7 "+B),v(r==="Encoder"?o?.query:o?.key));["Encoder","Cross-attention"].includes(r)&&(o=-1);let w=p("candidate",n.ranking.map(B=>B.token+" \xB7 "+(100*B.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o):0),A=n.layers[0].store.width,_=r==="Quantization"?o:null,y=p("scalar",["Largest absolute error",...Array.from({length:A},(B,L)=>n.cfg.attention==="MLA"?"Latent "+(L+1):(L<A/2?"Key ":"Value ")+(L%(A/2)+1))],Math.min(A,(_?.scalar??-1)+1)),E=_?.bit??-1;r==="Quantization"&&(o=-1);let C=r==="Feed-forward",P=C?o?.index??(o>=32?o-32:0):0,D=p("neuron",Array.from({length:32},(B,L)=>"Neuron "+(L+1)),C?o?.neuron??(o>=0&&o<32?o:El(n.layers[e].rows[i],o>=32?P:-1)):0),O=p("channel",Array.from({length:16},(B,L)=>"Channel "+(L+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):P);(["Output","Input","Normalization","Residual"].includes(r)||C)&&(o=-1);function F(){w.hidden=f.value!=="Output",l(f.value==="Output"?w.selectedIndex:-1),x.disabled=["Output","Training"].includes(f.value),x.disabled&&(x.selectedIndex=2,g.selectedIndex=n.tokens.length-1),T.hidden=f.value!=="Encoder",S.setAttribute("aria-label",f.value==="Encoder"?"Encoder query":"Source key"),S.hidden=!["Encoder","Cross-attention"].includes(f.value),g.disabled=f.value==="Encoder"||x.disabled,m.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(f.value);let B=g.selectedIndex,L=m.selectedIndex,z=x.selectedIndex;y.hidden=f.value!=="Quantization",D.hidden=f.value!=="Feed-forward",O.hidden=D.hidden&&!["Input","Normalization","Residual"].includes(f.value),f.value==="Quantization"?(E>=n.layers[z].store.bits&&(E=-1),c(z,B,y.selectedIndex-1,E,f.value)):f.value==="KV cache"?c(z,B,L,-1,f.value):O.hidden?c():c(z,B,O.selectedIndex,D.hidden?-1:D.selectedIndex,f.value);let{cache:G,rows:K}=n.layers[z],j=K[B],{pre:ct,Q:St}=G[B],ot=j.heads[L],Z=z?n.layers[z-1].rows[B].output:n.input[B],tt=n.cfg.norm,ht="";switch(f.value){case"Encoder":case"Cross-attention":{let H=f.value==="Cross-attention",et=H?B:S.selectedIndex,Mt=H?S.selectedIndex:T.selectedIndex,U=es(n,H,z,et,L,Mt),Nt=U.weights[Mt],Tt=U.scores[Mt],Bt=U.weights.reduce((Ct,ne)=>Ct+ne,0);if(u(H,z,et,L,Mt),ht='<dt id="sourceRead">H'+(L+1)+" \xB7 Q"+(et+1)+" \u2192 K"+(Mt+1)+" \xB7 "+(100*Nt).toFixed(3)+"%</dt><dd>"+(H?"A target query reads every source position. This projection uses four KV heads.":"Each source query can read earlier and later positions. KV group "+(U.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Gt(H?"Decoder Q":"Source query",U.Q)+Gt("Encoder K",U.K)+Gt("Encoder V",U.V)+Gt("Products / \u221A4",U.scaled)+Gt("QK\u1D40 / \u221A4",U.scores,Mt)+"<dt>Score = "+Ae(Tt)+" \xB7 softmax sum = "+Ae(Bt)+"</dt>"+Gt(H?"Weights over source":"Bidirectional weights",U.weights,Mt)+Gt("Weighted V from K"+(Mt+1),U.contribution)+Gt("Value mixture",U.value),H)ht+=$l(tt+" before cross-attention",j.cross.pre)+Gt("Cross update",j.cross.update)+Gt("Residual",j.residual);else{let Ct=n.encoder.layers[z].rows[et];ht+=Gt("After attention",Ct.residual)+Gt("Block output",Ct.output)+Gt("Final source memory",n.encoder.context[et])}break}case"Position":{ht="<dt>"+n.cfg.position+" \xB7 position "+B+"</dt>",n.cfg.position==="RoPE"?ht+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians.</dd>"+Gt("Pair angles \xB7 radians",ts(4,B))+Gt("Q before rotation",G[B].q0[L])+Gt("Q after rotation",St[L])+Gt("K before rotation",G[B].k0[ot.group])+Gt("K after storage",G[B].K[ot.group]):ht+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative.")+"</dd>"+Gt("Token embedding",n.embeddings[B])+Gt("Position offset",n.offsets[B])+Gt("Embedding + offset",n.input[B]);break}case"Input":{let H=O.selectedIndex,et=Math.max(0,n.tokenCount-n.tokens.length),Mt=n.embeddings[B][H],U=n.offsets[B][H];ht="<dt>"+(n.tokenCount?"Token "+(et+B+1)+" of "+n.tokenCount+(et?" \xB7 "+et+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+B+" \xB7 Channel "+(H+1)+'</dd><dd id="lookup">E '+Mt.toFixed(6)+" + P ("+U.toFixed(6)+") = "+n.input[B][H].toFixed(6)+"</dd><dd>"+(n.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":n.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Gt("Token embedding E",n.embeddings[B],H)+Gt("Position offset P",n.offsets[B],H)+Gt("Embedding input \xB7 "+n.cfg.position,n.input[B],H)+Gt("Block input",Z,H)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. A fixed seed maps each distinct spelling to a 16\u2011value vector, so repeated words share the same embedding.</dd>";break}case"Normalization":{let H=O.selectedIndex,et=tt==="LayerNorm"?ct.mean:0,Mt=Math.sqrt((tt==="LayerNorm"?ct.variance:ct.rms*ct.rms)+1e-5);ht="<dt>"+tt+" \xB7 channel "+(H+1)+"</dt><dd id='normEquation'>("+Ae(Z[H])+" \u2212 "+Ae(et)+") / "+Ae(Mt)+" = "+Ae(ct.output[H])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Gt("Pre-attention input",Z)+$l("Pre-attention \xB7 "+tt,ct)+$l("Pre-MLP \xB7 "+tt,j.post);break}case"Training":ht=Rp(n,Gt);break;case"Quantization":{let H=n.layers[z],{store:et}=H,{d:Mt,binary:U,raw:Nt,packet:Tt,pageByte:Bt,name:Ct,maximum:ne,rmse:Pt,errors:jt,reference:de}=Sl(H,B,y.selectedIndex-1),re=$=>$.toPrecision(7),N=E<0?"Choose a bit to trace it.":Xr(et,E)+" \xB7 bit "+(et.bits-1-E)+" = "+U[E],R=Mt%2?"upper":"lower";ht="<dt>"+(et.precision==="FP8"?"FP8 \xB7 E4M3FN":et.precision)+" \xB7 "+Ct+'</dt><dd id="quantEquation">Before storage '+re(de[Mt])+"<br>"+(et.header?(et.precision==="FP8"?bl(Tt.codes[Mt]):Tt.codes[Mt])+" \xD7 "+re(Tt.scale)+" = ":"Stored ")+re(Tt.values[Mt])+"<br>Signed error "+re(jt[Mt])+'</dd><dd id="bits" data-bit="'+E+'">'+[...U].map(($,rt)=>'<button data-kind="'+Xr(et,rt)+'" aria-pressed="'+(E===rt)+'" aria-label="'+Xr(et,rt)+" bit "+(et.bits-1-rt)+" equals "+$+'">'+$+"</button>").join("")+'</dd><dd id="bitDetail">'+N+"<br>Page "+(1+Math.floor(B/et.pageSize))+" \xB7 byte offset "+Bt+(et.bits===4?" \xB7 "+R+" half of 0x"+Nt.toString(16).padStart(2,"0"):et.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+re(ne)+" \xB7 RMS error "+re(Pt)+" over "+de.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Gt("Before storage",de,Mt)+Gt("After storage",Tt.values,Mt)+Gt("Signed errors",jt,Mt);break}case"KV cache":{let H=n.layers[z].store,et=Xo(H,B);ht="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(B/H.pageSize))+" of "+H.pages.length+" \xB7 slot "+(B%H.pageSize+1)+" of "+H.pageSize+"<br>"+H.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+H.count+" / "+H.pageSize*H.pages.length+" slots \xB7 "+H.count*H.stride+" B used \xB7 "+(H.bytes-H.count*H.stride)+" B padding</dd><dd>"+(G[B].latent?"All four heads reconstruct keys and values from one latent vector.":"Head "+(L+1)+" reads KV group "+(ot.group+1)+". Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",H.header&&(ht+="<dt>Per-token scale</dt><dd>"+et.scale+"</dd>"+Gt(H.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",et.codes)),ht+=Gt(G[B].latent?"Latent KV":"All keys, then values",et.values)+Gt("Head key",G[B].K[ot.group])+Gt("Head value",G[B].V[ot.group]);break}case"Attention":{let H=ot.group;ht="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+" \xB7 KV group "+(H+1)+"</dt><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Gt("Q before RoPE",G[B].q0[L])+Gt("K before RoPE",G[B].k0[H])+Gt("Rotation angles \xB7 radians",ts(4,B)):"")+Gt("Q \xB7 query",St[L])+Gt("K \xB7 this token",G[B].K[H])+Gt("V \xB7 this token",G[B].V[H])+(G[B].latent?Gt("Latent KV",G[B].latent):"")+Gt("QK\u1D40 / \u221A4",G.map(et=>gn(St[L],et.K[H])/2))+Gt("After mask",ot.scores)+Gt("Softmax weights",ot.weights)+Gt("\u03A3 weight \xD7 V",ot.value)+Gt("Concatenate heads \xB7 project",j.attention);break}case"Residual":{let H=O.selectedIndex,et=(Mt,U,Nt)=>Ae(Mt[H])+" + ("+Ae(U[H])+") = "+Ae(Nt[H]);ht="<dt>Channel "+(H+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+et(Z,j.attention,j.selfResidual)+(j.cross?"<br>Cross \xB7 "+et(j.selfResidual,j.cross.update,j.residual):"")+"<br>MLP \xB7 "+et(j.residual,j.down,j.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Gt("x",Z,H)+Gt("Attention",j.attention,H)+Gt("x + self-attention",j.selfResidual,H)+(j.cross?Gt("Cross update",j.cross.update,H)+Gt("r after cross-attention",j.residual,H):"")+Gt("MLP",j.down,H)+Gt("y = r + MLP",j.output,H);break}case"Feed-forward":{let H=D.selectedIndex,et=O.selectedIndex,Mt=j.downWeights[et],U=Mt.map((Bt,Ct)=>Bt*j.product[Ct]),Nt=j.gate[H],Tt=Nt/(1+Math.exp(-Nt));ht="<dt>"+n.cfg.mlp+" \xB7 neuron "+(H+1)+" \u2192 channel "+(et+1)+'</dt><dd id="mlpEquation">SiLU('+Ae(Nt)+") = "+Ae(Tt)+"<br>"+Ae(Tt)+" \xD7 "+Ae(j.up[H])+" = "+Ae(j.product[H])+"<br>\xD7 W\u2193 = "+Ae(j.product[H])+" \xD7 "+Ae(Mt[H])+" = "+Ae(U[H])+"<br>\u03A3\u2083\u2082 \xD7 route = "+Ae(gn(Mt,j.product))+" \xD7 "+Ae(j.routing[j.expert])+" = "+Ae(j.down[et])+"</dd><dd>Each bank scales height by its own peak magnitude. A rose base marks a negative value. Follow the bright path from one neuron into the selected channel.</dd>"+(j.routing.length>1?Gt("Router \xB7 expert "+(j.expert+1),j.routing,j.expert):"")+Gt("Gate",j.gate,H)+Gt("Up",j.up,H)+Gt("SiLU(gate) \u2299 up",j.product,H)+Gt("Down row \xB7 weights",Mt,H)+Gt("Terms before routing",U,H)+Gt("Down \xB7 weighted output",j.down,et);break}case"Output":{let H=n.ranking[w.selectedIndex],et=n.vocab.indexOf(H.token),Mt=n.unembedding[et].map((U,Nt)=>U*n.final.output[Nt]);ht="<dt>Unembedding \xB7 "+H.token+"</dt><dd id='logit'>Logit "+Ae(H.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*H.p).toFixed(3)+"%</dd>"+Gt("W \xD7 final state \xB7 16 terms",Mt)+"<dd>Sum the 16 terms to get this logit. Each column of the projection wall represents one token, ranked left to right from the input side.</dd>"+$l("Final token \xB7 "+tt,n.final)+Gt("Unembedding row",n.unembedding[et])+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((U,Nt)=>'<button class="prob" aria-pressed="'+(Nt===w.selectedIndex)+'" style="--p:'+U.p*100/n.ranking[0].p+'%"><b>'+U.token+"</b><span>"+Ae(U.logit)+"</span><span>"+(100*U.p).toFixed(3)+"%</span></button>").join("");break}}f.value==="Attention"?a(z,L,B,o):a();let Ot=document.getElementById("data");if(Ot.innerHTML=ht,f.value==="Training"&&Rl(document.getElementById("trainingControls"),n,H=>{let et=document.activeElement?.id;h(H),F(),et&&document.getElementById(et)?.focus({preventScroll:!0})},!0),f.value==="Quantization"&&Ot.querySelectorAll("#bits button").forEach((H,et)=>H.onclick=()=>{E=et,F(),Ot.querySelectorAll("#bits button")[et].focus({preventScroll:!0})}),f.value==="Output"&&Ot.querySelectorAll(".prob").forEach((H,et)=>H.onclick=()=>{w.selectedIndex=et,F(),w.closest("aside").scrollTop=0}),f.value==="Attention"){let H=document.createElement("div");if(H.className="heat",H.style.setProperty("--n",K.length),K.forEach((et,Mt)=>et.heads[L].weights.forEach((U,Nt)=>{let Tt=document.createElement("button");Tt.style.background=U?"rgba(83,242,216,"+(.12+U*.88)+")":"#472838",Tt.title="Query "+(Mt+1)+" \u2192 key "+(Nt+1)+" \xB7 "+U,Tt.setAttribute("aria-label",Tt.title),Tt.onclick=()=>{g.selectedIndex=Mt,o=Nt,F()},Mt===B&&(Tt.style.outline="1px solid white"),Mt===B&&Nt===o&&Tt.classList.add("chosen"),H.append(Tt)})),Ot.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Ot.firstChild.after(H),o>=0){let et=document.getElementById("edge"),Mt=G[o],U=gn(St[L],Mt.K[ot.group])/2;et.textContent="Q"+(B+1)+" \u201C"+n.tokens[B]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+Ae(U)+(ot.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*ot.weights[o]).toFixed(3)+"%",et.insertAdjacentHTML("afterend",Gt("Selected key",Mt.K[ot.group])+Gt("V \xD7 attention weight",Mt.V[ot.group].map(Nt=>Nt*ot.weights[o])))}}}F()}var q=n=>document.querySelector(n),m1={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function Rm(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+m1[n.dataset.icon]+'"/></svg>')}Rm();var En=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],ci=await Sp().catch(n=>{throw q("#boot").firstChild.textContent="Could not load the four data files. Reload or ",n});function g1(){try{return _m(q("#world"))}catch(n){throw q("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var ke,Pm=Cp(),Je={...Nu},Dt=g1(),Jr=q("#prompt"),yi=Ip(Dt),us=8e3,sn=null,bm="Auto",$s="Auto";function Jn(){yi.end(),document.body.classList.remove("riding"),q("#ride").setAttribute("aria-pressed","false")}function Im(){if(q("#tip").hidden=!0,yi.active()){Jn(),Qe(0);return}Ve(),Dt.dock(null),lh(),us=16500,Xe=-1,q("#headbar").hidden=!0,Dt.gates(0),q("#gatebar").hidden=!0,Dt.expand(),Dt.selectEdge(),yi.begin(),document.body.classList.add("riding"),q("#ride").setAttribute("aria-pressed","true")}q("#ride").onclick=Im;q("#rowScope").onchange=km;for(let n of["mask","attention"]){let t=q("#deck-"+n);t.onchange=()=>{Je[n]=t.value,Tn(),q("#phase").textContent=t.value+" active"}}var yt,Te=null,ge=0,Zr=!1,$r="",Kn,Sm,wm,Mi,Fn;function x1(){yt===Sm&&wm===yt.ranking&&Kn.duration===us||(Sm=yt,wm=yt.ranking,Kn=Mp(yt,us))}function Dm(n,t=Mi){Te===null||!t||!Kn.steps.includes(t.step)||(sn===null&&Qs(),uh(t.elapsed),ke&&Ve(),Fn=_p(ai,Lm,Qs,n),Fn(t,Kn.steps,yt))}function Lm(n){let t=Kn.steps.indexOf(Mi.step);uh(Kn.seek(t+n)),Mi=Kn.trace(sn-Te),Fn(Mi,Kn.steps,yt)}q("#readout").onclick=()=>Dm();var je=null,Zn=!1;function tr(){je=null,Zn=!1,q("#phase").disabled=!0,q("#phase").title=""}function Um(){je&&(Zn&&sn===null&&Qs(),fp(je,ai,Zn?()=>{Ve(),sn!==null&&Qs()}:null))}q("#phase").onclick=Um;function Nm(n=performance.now(),t=!1){let e=Tl(yt),i=e.token;je={...e,started:n,elapsed:0,count:yt.tokenCount,loop:t,temperature:yt.cfg.temperature,cfg:{...yt.cfg}},q("#phase").disabled=!1,q("#phase").title="Inspect the random draw",Jr.value=($r?$r+" ":"")+i,Jr.scrollLeft=Jr.scrollWidth;let s=e.p;q("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",q("#readout").textContent=yt.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),q("#readout").hidden=!1}var td;Jr.addEventListener("input",()=>{tr(),Te!==null&&ds(),ln.active()&&ln.end(),clearTimeout(td),td=setTimeout(()=>Tn(yt),220),q("#readout").hidden=!0,q("#phase").textContent="\u25CF  Ready for input"});Dt.install(ci,En);function Fm(){if(!q("#bytes"))return;let n=yt.layers[0].store;q("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function od(){let n=q("#leaders");n.replaceChildren(),yt.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>Dt.outline(i),s.onmouseleave=()=>{q("aside").hidden&&Dt.outline()},s.onclick=()=>da(yt,ai,2,yt.tokens.length-1,0,"Output",i),n.append(s)}),q("#degree").textContent=Je.temperature.toFixed(2)}var ha=0;q("#temperature").oninput=n=>{je&&(Zn&&ds(),tr(),q("#phase").textContent="Temperature changed",q("#readout").hidden=!0),Je.temperature=Number(n.target.value),yt.cfg.temperature=Je.temperature,Object.assign(yt,Yo(yt,Je.temperature)),od(),cancelAnimationFrame(ha),ha=requestAnimationFrame(()=>{ha=0,Dt.build(yt)})};function Tn(n){clearTimeout(td);let t=Jr.value.trim();if(!yt||t!==$r||JSON.stringify(Je)!==JSON.stringify(yt.cfg)){tr(),$r=t,cancelAnimationFrame(ha),ha=0;let e=yt?.tokens.length;if(yt=Pm.attach(Ou($r,Je,n)),Dt.build(yt),Xe>=0&&e!==yt.tokens.length&&!pa){let i=ps;Qe(4,!1,kt(-8+Xe*7,0,0)),oh(i)}}Om(),od(),q("#sourceNav").hidden=!yt.encoder,Fm(),ad(),!q("aside").hidden&&q("#layer")&&da(yt,ai,q("#layer").selectedIndex,Math.min(yt.tokens.length-1,q("#token").selectedIndex),q("#head").selectedIndex,q("#section").value,["Encoder","Cross-attention"].includes(q("#section").value)&&oi?{query:oi.q,key:oi.k}:q("#section").value==="Output"?q("#candidate").selectedIndex:q("#section").value==="Feed-forward"?{index:q("#channel").selectedIndex,neuron:q("#neuron").selectedIndex}:q("#section").value==="Quantization"?{scalar:q("#scalar").selectedIndex-1,bit:Number(q("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(q("#section").value)?q("#channel").selectedIndex:-1),rh()}function ed(){return $s==="Last query"||$s==="Auto"&&yt.tokens.length>8}function Om(){for(let n of["mask","attention"])q("#deck-"+n).value=yt.cfg[n];Dt.scope(ed()?yt.tokens.length-1:-1),q("#rowScope").value=ed()?"Last query":"All queries",q("#rowScope").title=$s==="Auto"?"Auto shows the last query above eight tokens":$s,q("#beamScope")&&(q("#beamScope").value=$s),rh()}function km(n){$s=n.target.value,Om()}function rh(){if(qe&&yt.encoder){q("#meta").textContent="Block "+(An+1)+" / "+yt.encoder.tokens.length+" source \xB7 "+yt.tokens.length+" target";return}let n=yt.tokens.length,t=En[ge][0],e=n===1?" token":" tokens";q("#meta").textContent=Xe>=0?"Block "+(Xe+1)+" / "+yt.cfg.attention+" \xB7 "+n+e:ge?([3,5,6,7,10].includes(ge)?"Block "+(An+1):"Decoder")+" / "+t+" \xB7 "+n+e:yt.encoder?"3 + 3 blocks \xB7 "+yt.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+ci.length+" entries",ed()&&(Xe>=0||!ge)&&(q("#meta").textContent+=" \xB7 Q"+n),yt.lesson.steps>0&&(q("#meta").textContent+=" \xB7 "+yt.lesson.steps+" SGD")}var pa=!1;Dt.controls.addEventListener("start",()=>{pa=!0});var Xe=-1,ps=-1;function oh(n){ps=n,Dt.selectEdge(Xe,n),q("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Nn[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>oh(n===ps?-1:n),q("#headbar").append(t)}function da(n,t,e,i,s,r,o=-1){Mm(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?Dt.selectEdge(Xe,ps):(Xe>=0&&Xe!==a&&(Qe(4,!1,kt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),Dt.selectEdge(a,l,c,h))},Dt.outline,(a,l,c,h,u)=>{if(u&&u!==(ge===1?"Input":En[ge][0])){Dt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(ge)&&An!==a&&(Qe(ge,!1,kt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+ge+"/"+(a+1))),ge===1&&u==="Input"?sh(l,c):Dt.selectChannel(l,c,h)},ah,(a,l,c,h,u)=>{if(!n.encoder||!qe)return;let d=a?"cross":"encoder";(qe!==d||l!==An)&&Oi(d,!1,l,!0),ih(c,h,u)})}var An=0,qe=null,oi=null,js=-1,Qr=0;function Bm(){return yt.tokens[js]?js:yt.tokens.length-1}function sh(n,t){js=n<yt.tokens.length?n:-1,Qr=t;let e=Bm();if(Dt.selectChannel(e,t),q("#lane")){q("#lane").selectedIndex=e,q("#component").selectedIndex=t;let i=s=>s.toFixed(4);q("#sum").textContent="E "+i(yt.embeddings[e][t])+" + P ("+i(yt.offsets[e][t])+") = "+i(yt.input[e][t])}}function _1(n){function t(o,a,l){let c=document.createElement("select");return c.id=o,c.setAttribute("aria-label",a),l.forEach(h=>c.add(new Option(h))),n.append(c),c}let e=t("lane","Input token",yt.tokens.map((o,a)=>a+1+" \xB7 "+o)),i=t("component","Embedding channel",Array.from({length:16},(o,a)=>"Ch "+(a+1))),s=document.createElement("output");s.id="sum",n.append(s),e.onchange=i.onchange=()=>sh(e.selectedIndex,i.selectedIndex),sh(js,Qr);let r=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);r.value=yt.cfg.position,r.onchange=()=>{Je.position=r.value,Tn(),q("#phase").textContent="Embedding \xB7 "+Je.position}}function ah(n){Te!==null&&ds(),Jr.value.trim()!==$r&&Tn();let t=yt.lesson;tr(),Pm.change(yt,n),Dt.build(yt),od(),rh(),ad(),q("#readout").hidden=!0,q("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+yt.lesson.before.toFixed(3):n==="reset"?"Seeded weights restored":"Target \u201C"+yt.vocab[yt.lesson.target]+"\u201D \xB7 "+yt.lesson.method}function ad(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=q("#gatebar");if(qe&&yt.encoder&&!ke){t.hidden=!1,E1(t);return}let e=n[ge];if(ge===9&&!ke){t.hidden=!1,Rl(t,yt,ah);return}if(t.hidden=!e||!!ke,t.hidden)return;t.replaceChildren(),ge===1&&_1(t);let[i,...s]=e;if(ge===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=yt.cfg[r],l.onchange=()=>{Je[r]=l.value,Tn(),q("#phase").textContent=Je[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(yt.cfg[i]===r)),o.onclick=()=>{Je[i]=r,Tn(),q("#readout").hidden=!0,q("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}}var v1=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]];function Qe(n,t=!1,e=null,i=null,s=null){qe=s,s||(oi=null),Jn(),ge=n,ke||Dt.dock(null,t),n!==1&&(js>=0||Qr!==0)&&(js=-1,Qr=0,Dt.selectChannel()),pa=!1,Dt.outline(),q("#prediction").hidden=n!==8||!!ke;let r=n===4&&!ke&&(e?.z??0)>-4,o=Math.max(0,Math.min(2,Math.floor(((e?.x??En[n][1])+10)/7)));Xe=r?o:-1,q("#headbar").hidden=Xe<0,oh(-1),Dt.expand(Xe,t),An=o;let a=!ke&&[1,2,3,5,6,7,9,10].includes(n);if(Dt.gates(qe?qe==="cross"?12:11:a||r?n:0,o,t),a&&n===1){let h=innerWidth/innerHeight;e=kt(-13.48,2.82,0),i=(h<.76?kt(-11.8,1.64,.92):kt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/h,Math.min(1.41,720/innerHeight)))}else if(a&&n===6)e=kt(-7.9+7*o,-1.35,7.63),i=kt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(a&&n===9)e=kt(2.65,-2.15,7.45),i=kt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(a&&n===10)e=kt(-3.5+o*7,-1.34,7.94),i=kt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(a&&n===5)e=kt(-8+o*7,-1.33,7.54),i=kt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(a&&n===7)e=kt(-4.7+o*7,4.36,0),i=kt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(a){let h=n===2?-10.75:-9.6+o*7,u=innerWidth/innerHeight;e=kt(h,n===3?4.78:yt.tokens.length>6?4.74:4.02,0),i=u<.8?kt(-10,1.5,.9).multiplyScalar(1.15/u):kt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/u))}if(ad(),r){let h=yt.tokens.length,u=(h-1)*Math.min(.94,6/h),d=Math.max(0,u-3.76),p=Math.min(1,.802+.072*u)+d*.068;e=kt(-7.97+7*o,4.92+.37*d-.18*Math.max(0,3.76-u),1.12),i=kt(-11.9,3.75,5.9).multiplyScalar(p*Math.max(1,(1.016+.046*d)*innerHeight/(innerWidth-56),Math.min(1.31,742/innerHeight))),innerWidth/innerHeight<.76&&(e=kt(-7.97+7*o,8.18+.28*d-(h===1?1.42:0),.06),i=kt(-14.22,3.84,4.18).multiplyScalar(Math.max(1.48,1.612*Math.pow(790/innerHeight,.69),.717*innerHeight/innerWidth)*((h===1?.81:.97)+d*.069))),Te===null&&(q("#readout").hidden=!0)}!n&&yt.encoder&&!e&&(e=kt(-1,innerWidth<700?1.3:-.65,-5.2),i=innerWidth<700?kt(-69,41,4):kt(-21,27,39).multiplyScalar(Math.max(.9,1.5*innerHeight/innerWidth))),!n&&!e&&(e=kt(...Ko(innerWidth,innerHeight).target)),q("#browse").textContent=Xn[n]+" \xB7 "+ci.filter(h=>h.stage===n).length+" \u2197";let[l,c]=En[n];document.body.classList.toggle("detail-view",!!n),q("#crumb").textContent=n?l:yt.encoder?"Encoder\u2013decoder":"Decoder stack",rh(),q("#map").querySelectorAll("button").forEach((h,u)=>h.classList.toggle("active",n===u)),Dt.fly(e??kt(c,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??(n?kt(...v1[n]).multiplyScalar(innerWidth<700?1.5:1):null),t)}En.forEach(([n,t,e],i)=>{let s=document.createElement("button");s.style.setProperty("--c",e),s.innerHTML="<span>"+n+"</span>",s.title=n,s.setAttribute("aria-label",n),s.onclick=()=>ms(i),q("#map").append(s)});function zm(n){pa=!0,Jn(),Dt.interrupt();let t=Dt.controls.target;Dt.camera.position.sub(t).multiplyScalar(n).add(t),Dt.controls.update()}var hs=null,nd;function ch(n=!0){if(hs&&(hs.end(),hs=null,document.body.classList.remove("mapping"),q("#crumb").setAttribute("aria-expanded","false"),n)){let t=qe?qe==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(ge)?ge:0;Dt.gates(t,An),Dt.expand(Xe),Dt.fly(nd.target,nd.offset),q("#crumb").focus({preventScroll:!0})}}function Vm(){if(hs){Ve();return}ke&&(Ve(),Qe(ge,!0)),ai("Flight map","");let n=Dt.controls.target.clone();nd={target:n,offset:Dt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),q("#crumb").setAttribute("aria-expanded","true"),Dt.gates(0),Dt.expand(-1),Dt.selectEdge(),hs=xp({stages:En,entries:ci,world:Dt,block:An,current:qe??ge,dual:!!yt.encoder,leave:Ve,library:hh,visit(t){ch(!1),location.hash!==t&&history.pushState(null,"",t),ma()}})}q("#crumb").onclick=Vm;function ai(n,t,e=!1){ch(),Fn=null,Dt.selectChannel(),Dt.outline(),Dt.selectEdge(Xe,ps),e||Jn(),ln.end(),q("aside").hidden=!1,q("#heading").textContent=n,q("#content").innerHTML=t,q("aside").scrollTop=0}function Ve(){ch(),Fn=null,Dt.highlight(null),ge===1&&!ke?sh(js,Qr):Dt.selectChannel(),Dt.outline(),Dt.selectEdge(Xe,ps),ln.end(),q("aside").hidden=!0,ke&&(ke=null,Dt.highlight(null),history.replaceState(null,"","#flight/"+ge))}q("#close").onclick=Ve;q("#home").onclick=()=>ms(0);q("#sourceNav").onclick=()=>Oi(qe==="encoder"?"cross":"encoder",!1,qe?An:1);q("#plus").onclick=()=>zm(.77);q("#minus").onclick=()=>zm(1.3);q("#help").onclick=()=>ai("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the timeline to inspect a stage. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Seeded demo weights \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");q("#settings").onclick=()=>{ai("Model settings",Object.entries({architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]}).map(([t,e])=>"<label>"+(t==="layout"?"KV LAYOUT":t==="precision"?"KV PRECISION":t.toUpperCase())+'<select id="'+t+'">'+e.map(i=>"<option "+(i===Je[t]?"selected":"")+">"+i+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Seeded weights. Training updates only the output matrix until reset or reload. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),q("#beamScope").value=$s,q("#beamScope").onchange=km,q("#quality").value=bm,q("#quality").onchange=t=>Dt.quality(bm=t.target.value),q("#sourceForm").hidden=!yt.encoder,q("#sourceText").value=Je.source,q("#applySource").onclick=()=>{Je.source=q("#sourceText").value,Tn(),Oi("encoder")},q("#bridge").onclick=()=>Oi("cross"),q("#vault").onclick=()=>ms(5),Fm(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(t=>t.onchange=()=>{if(Je[t.id]=t.value,t.id==="architecture"){q("#sourceForm").hidden=Je.architecture==="Decoder",ds(),Tn(),Qe(0),history.replaceState(null,"",yt.encoder?"#flight/dual":"#flight/0");return}Te!==null?lh():(Tn(),q("#readout").hidden=!0,q("#phase").textContent="\u25CF  Ready for input")})};q("#loop").onclick=()=>{q("#loop").setAttribute("aria-pressed",String(Zr=!Zr))};function lh(n){(Fn||!q("aside").hidden&&q("#sampleDetail"))&&Ve(),tr(),Mi=null,q("#readout").disabled=!1,q("#readout").title="Pause and inspect the active tensor",ln.end(),us=8e3,sn=null,Tn(n||yt),q("#readout").hidden=!1,q("#readout").textContent=yt.tokens.join("  \xB7  "),Te=performance.now(),q("#scrub").hidden=!1,q("#hold").hidden=!1,q("#hold").textContent="\u2161",q("#run").textContent="Stop"}function ds(){(Fn||!q("aside").hidden&&q("#sampleDetail"))&&Ve(),Zn&&(Zn=!1,je.elapsed=Hs,je.started=performance.now()-Hs,q("#readout").hidden=!0),Mi=null,q("#readout").disabled=!0,q("#readout").title="",Jn(),sn=null,Te=null,q("#scrub").hidden=!0,q("#hold").hidden=!0,q("#run").innerHTML='<i data-icon="play"></i>Run',Rm()}q("form").onsubmit=n=>{n.preventDefault(),Te===null?lh():(ds(),tr(),q("#readout").hidden=!0,q("#phase").textContent="Stopped")};var ln=ym({model:()=>yt,reset(){Ve(),ds(),Tn(),tr(),q("#phase").textContent="\u25CF  Ready for input"},fly(n){let t=kt(n.x,n.y,n.z),e=kt(...n.offset).multiplyScalar(innerWidth<700?1.55:1);Qe(n.stage,!1,t,e),q("#meta").textContent=(n.z<-8?"Encoder / ":"Decoder / ")+(n.block?"Block "+n.block+" / ":"")+En[n.stage][0],history.replaceState(null,"","#flight/"+n.stage+(n.block?"/"+n.block:""))},complete(){Nm()}});function y1(n){if(Fn){Lm(n);return}if(ke&&q(".neighbors")){let t=q(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),ma();return}ln.active()?ln.step(n):ms((ge+n+En.length)%En.length)}function M1(n,t){Ve();let e=Math.min(2,Math.max(0,Math.floor((n+10)/7))),i=n<-11?1:n<-10?2:n>11?8:n+9.6-7*e<3.4?t>3?5:4:7;Qe(i,!1,kt(n,i===5?-1.8:.3,t),kt(-4,5,11)),history.pushState(null,"","#flight/"+i+"/"+(e+1))}var b1=vm(Dt,{home:()=>ms(0),inspect:()=>q("#inspect").click(),close:Ve,tour:()=>q("#tour").click(),step:y1,map:Vm,board:()=>hs,jump:M1});q("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(Dt.resize(),hs)hs.view();else if(ln.active())ln.refocus();else if(ke)Gm(ke);else if(yt.encoder&&qe)Oi(qe,!1,An,!0);else if(Xe>=0){let n=ps;Qe(4,!1,kt(-8+Xe*7,5.43,0)),oh(n)}else[3,5,6,7,10].includes(ge)?Qe(ge,!1,kt(-9.6+An*7,0,0)):Qe(ge)};var th=!1,eh=!1,Tm=0,jl=performance.now(),Ql=0,S1=q("#progress div"),nh=q("#scrub"),Em=q("#labels"),jr=null,id=!1,Hm=q("#world");Hm.addEventListener("webglcontextlost",n=>{n.preventDefault(),jr===null&&(jr=performance.now(),q("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",q("#boot").hidden=!1,q("#fps").textContent="")});Hm.addEventListener("webglcontextrestored",()=>{if(jr===null)return;let n=performance.now(),t=n-jr;Te!==null&&sn===null&&(Te+=Math.min(t,n-Te)),ln.delay(t),Dt.recover(t),id=!0,jr=null,th=eh=!1});var Am=-1;function sd(n){if(jr!==null){requestAnimationFrame(sd);return}b1(n)&&(pa=!0,Jn());let t=ln.tick(n),e=yt.encoder&&ln.active()&&Dt.controls.target.z<-8;Zn?(je.elapsed=Math.max(0,(sn??n)-Te),Zr?je.elapsed>=Hs&&lh(yt):ds()):je&&(je.elapsed=Math.max(0,n-je.started)),Te!==null&&x1();let i=Te===null?0:Kn.prefill,s=Math.max(0,(sn??n)-Te);yi.active()?yi.update((s-i)/us):document.body.classList.contains("riding")&&Jn();let r=null;Te!==null&&!Zn&&(r=Kn.trace(s),e=r.step.source,t=(r.x+14)/28,(Mi?.step!==r.step||q("#phase").textContent!==r.step.label)&&(q("#phase").textContent=r.step.label,q("#readout").textContent=r.step.readout),Mi=r,Fn&&Fn(r,Kn.steps,yt),r.done&&(r=null,Nm(n,Zr),yi.active()&&(Jn(),ms(Zr?0:8)),Zr?(Zn=!0,t=null,Te=n,Mi=null,q("#scrub").hidden=!0,q("#readout").disabled=!0,q("#readout").title="",q("#readout").textContent="Returning \u201C"+je.token+"\u201D to the input"):ds()));let o=Zn?1-je.elapsed/Hs:Te!==null?Math.max(0,s/(us+i)):t,a=Math.min(1,Math.max(0,o??0));if(a!==Am&&(Am=a,S1.style.transform="scaleX("+a+")",Te!==null)){let c=Math.min(999,Math.round(a*1e3));(sn!==null||nh.matches(":hover,:focus")||Math.abs(c-nh.valueAsNumber)>=10)&&(nh.value=c)}Dt.compose(!q("aside").hidden&&!ke,n),Dt.frame(n,t,e?-11:0,r,je);let l=!ke&&(!je||je.elapsed>3700)&&!ln.active()&&Te===null&&q("aside").hidden&&ge===0&&!yt.encoder;if(Em.hidden===l&&(Em.hidden=!l),l&&C1(),!ke&&Te===null&&q("aside").hidden&&!ln.active()&&n-Tm>125){Tm=n;let{x:c,y:h,z:u}=Dt.camera.position,d=ci.find(({point:[p,x,g]})=>(c-p)**2+(h-x)**2+(u-g)**2<.055);d&&(location.hash="node/"+d.id)}!th&&eh?(q("#boot").hidden=!0,id||(q("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),id=!1,th=!0,jl=n,Ql=0):eh?Ql++:eh=!0,th&&n-jl>1200&&(q("#fps").textContent=Math.round(Ql*1e3/(n-jl))+" FPS",jl=n,Ql=0),requestAnimationFrame(sd)}var{open:w1,search:hh}=Tp(ci,En,{close:Ve,panel:ai,highlight:Dt.highlight});function Gm(n,t=!1){let e=Ep(n,innerWidth,innerHeight);Dt.dock(n,t),Dt.fly(kt(...e.target),kt(...e.offset),t),Dt.highlight(n)}var T1={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function Wm(n,t=!1){Dt.compose(!1,performance.now(),t),ke=n,Qe(n.stage,t),Gm(n,t);let{raw:e}=n;w1(n);let i=T1[e.slug||e.id];if(i){let[s,r]=i,o=document.createElement("button");o.className="primary try",o.textContent="Try "+r,o.onclick=()=>{if(s==="training"){ms(9),ah({method:r});return}Je[s]=r,Tn(),s==="architecture"&&e.id==="cross-attention"?Oi("cross"):(history.pushState(null,"",Gu(n)),ma()),q("#phase").textContent=r+" active"},q("#nodeActions").append(o)}}function ms(n){Ve(),Qe(n);let t="#flight/"+(!n&&yt.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function ih(n,t,e){let s=es(yt,qe==="cross",An,n,t,e);oi=s,Dt.selectSource(s.q,s.h,s.k),q("#sourceLane")&&(q("#sourceLane").selectedIndex=s.q,q("#sourceHead").selectedIndex=s.h,q("#sourceLayer").selectedIndex=An,q("#sourceKey").selectedIndex=s.k)}function E1(n){n.replaceChildren();let t=qe==="cross";function e(l,c,h){let u=document.createElement("select");return u.id=l,u.setAttribute("aria-label",c),h.forEach(d=>u.add(new Option(d))),n.append(u),u}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?yt:yt.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",yt.encoder.tokens.map(r("K")));i.onchange=()=>Oi(qe,!1,i.selectedIndex),s.onchange=o.onchange=()=>ih(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>ih(o.selectedIndex,s.selectedIndex,a.selectedIndex),ih(oi?.q??-1,oi?.h??0,oi?.k??-1)}function Oi(n,t=!1,e=1,i=!1){i||Ve(),qe!==n&&(oi=null);let s=n==="encoder",r=innerWidth/innerHeight<.76,o=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));Qe(s?0:4,t,kt(-7.94+7*e,r?11.97:10.05,s?-11:-5.77),(r?kt(-11.7,1.68,1.48):kt(-12.99,2.5,3.28)).multiplyScalar(o),n),document.body.classList.add("detail-view"),q("#crumb").textContent=s?"Encoder":"Cross-attention",history.replaceState(null,"","#flight/"+n+"/"+(e+1))}function ma(n=!1){ch(!1),Fn&&Ve(),ln.end();let[t,e,i]=location.hash.slice(1).split("/");if(ke=null,Dt.highlight(null),q("aside").hidden=!0,t==="flight"&&["encoder","cross","dual"].includes(e)){yt.encoder||(Je.architecture="Encoder\u2013decoder",Tn()),e==="dual"?Qe(0,n):Oi(e,n,[1,2,3].includes(+i)?+i-1:1);return}let s=t==="node"&&ci.find(r=>r.id===e);if(s)Wm(s,n);else if(t==="flight"&&[3,4,5,6,7,10].includes(+e)&&[1,2,3].includes(+i)){let r={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+e]+7*(i-1);Qe(+e,n,kt(r,+e==5?-2:.5,+e==5?3.6:0))}else Qe(t==="flight"&&En[+e]?+e:0,n)}window.onhashchange=()=>ma();q("#search").hidden=!1;q("#search").onclick=()=>hh();q("#browse").onclick=()=>hh(ge);var cs,ua,ls,rd=!1,fa=new Set,fs=q("#world");fs.addEventListener("pointerdown",n=>{if(ua=null,fa.add(n.pointerId),rd=fa.size>1,cs=[n.clientX,n.clientY],rd||n.button!==0){yi.active()&&Jn(),ls=null;return}let t=Te!==null&&Dt.pick(n.clientX,n.clientY);ls=t?.packet?t:null});fs.addEventListener("wheel",()=>{yi.active()&&Jn()},{passive:!0});fs.addEventListener("pointercancel",n=>{fa.delete(n.pointerId),ls=null});fs.addEventListener("pointerup",n=>{fa.delete(n.pointerId),!(rd||n.button!==0)&&(!cs||Math.hypot(n.clientX-cs[0],n.clientY-cs[1])>6||(ua={x:n.clientX,y:n.clientY}))});fs.addEventListener("click",()=>{if(!ua)return;let{x:n,y:t}=ua;ua=null;let e=ls&&Kn?.steps.includes(ls.packet.step)?ls:Dt.pick(n,t),i=ci[e?.entry];if(q("#tip").hidden=!0,ls=null,e?.receipt){Um();return}if(e?.packet){Dm(e.token,e.packet);return}if(e&&!i){Ve(),e.section==="Training"&&ah({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!qe&&Oi(e.section==="Encoder"?"encoder":"cross",!1,e.l),da(yt,ai,e.l,Math.min(yt.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?Wm(i):location.hash="node/"+i.id)});fs.addEventListener("pointermove",n=>{fa.has(n.pointerId)&&cs&&Math.hypot(n.clientX-cs[0],n.clientY-cs[1])>6&&(cs=null,ls=null,yi.active()&&Jn());let t=!n.buttons&&Dt.pick(n.clientX,n.clientY),e=ci[t?.entry];Dt.highlight(e||ke),q("aside").hidden&&Dt.outline(t?.rank),fs.style.cursor=t?"pointer":"",q("#tip").hidden=!t,t&&(q("#tip").textContent=t.receipt?t.caption:t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"?"token "+(t.token+1):"block "+(t.l+1)),q("#tip").style.left=Math.max(4,Math.min(n.clientX+12,innerWidth-252))+"px",q("#tip").style.top=Math.max(10,n.clientY-60)+"px")});fs.onpointerleave=()=>{q("aside").hidden&&Dt.outline(),q("#tip").hidden=!0,Dt.highlight(ke)};window.addEventListener("keydown",n=>{if(n.key==="Escape"){if(Fn){Ve();return}yi.active()&&(Jn(),Qe(0)),Ve();return}n.target.matches("input,select")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&Im(),n.key===" "&&Te!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Qs()),n.key==="/"&&(n.preventDefault(),hh()))});q("#inspect").onclick=()=>{if(Ve(),qe&&oi){let{cross:n,q:t,k:e,h:i}=oi;da(yt,ai,An,n?t:yt.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}da(yt,ai,[3,5,6,7,10].includes(ge)?An:Xe>=0?Xe:Math.max(0,Math.min(2,Math.floor((Dt.controls.target.x+10)/7))),ge===1?Bm():yt.tokens.length-1,Math.max(0,ps),ge===1?"Input":ge===5?"KV cache":ge?En[ge][0]:"Attention",ge===1?Qr:-1)};var A1=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",En[n][2]),r.onclick=()=>ms(n),q("#labels").append(r),{b:r,anchor:kt(e,i,s)}}),cd=ci.filter(n=>n.point[1]>1).map(n=>kt(...n.point));for(let n=-10.75;n<12;n+=.6)cd.push(kt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)cd.push(kt(n,4.98,-2.46));var Cm="";function C1(){if(innerWidth<940||innerHeight<660||ge||ln.active())return;let n=Dt.camera.position,t=n.toArray().concat(Dt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(Cm===t)return;Cm=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>q(r).getBoundingClientRect()),s=cd.map(r=>r.clone().project(Dt.camera));for(let{b:r,anchor:o}of A1){let a=o.clone().project(Dt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let u of s){let d=Math.abs(l-(1+u.x)*innerWidth*.5),p=Math.max(0,d-72);c=Math.min(c,(1-u.y)*innerHeight*.5+4+.043*p*p)}let h=l;for(let u of i)u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63&&u.right+76-h<64&&(h=u.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(u=>u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||Dt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}Tn();ma(!0);q("#boot").firstChild.textContent="Rendering "+ci.length+" stations\u2026 ";requestAnimationFrame(sd);function uh(n){Te=sn-n;let t=yt.encoder&&!yt.reuse?3200:0;nh.value=Math.min(999,Math.round(1e3*n/(us+t)))}function Qs(){let n=performance.now();sn===null?(sn=n,Zn?Te=sn-je.elapsed:uh(Mi?.elapsed??0),q("#hold").textContent="\u25B6"):((Fn||!q("aside").hidden&&q("#sampleDetail"))&&Ve(),Te+=n-sn,sn=null,q("#hold").textContent="\u2161")}q("#hold").onclick=Qs;q("#scrub").oninput=n=>{if(Te===null||Zn)return;let t=n.target.valueAsNumber;sn===null&&Qs();let e=yt.encoder&&!yt.reuse?3200:0;uh((us+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
