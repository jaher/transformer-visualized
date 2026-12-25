var qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,Lh=1,bd=2;var Uh=1,Sd=2,oi=3,bi=0,dn=1,vn=2,wi=0,gs=1,Vn=2,Nh=3,Fh=4,wd=5,ki=100,Td=101,Ed=102,Ad=103,Cd=104,Rd=200,Pd=201,Id=202,Dd=203,Da=204,La=205,Ld=206,Ud=207,Nd=208,Fd=209,Od=210,Bd=211,kd=212,zd=213,Vd=214,rc=0,oc=1,ac=2,_s=3,cc=4,lc=5,hc=6,uc=7,dc=0,Hd=1,Gd=2,Ti=0,Wd=1,Xd=2,qd=3,Yd=4,Kd=5,Zd=6,Jd=7;var Oh=300,Ts=301,Es=302,fc=303,pc=304,To=306,Ua=1e3,Bi=1001,Na=1002,xn=1003,$d=1004;var Eo=1005;var Rn=1006,mc=1007;var ai=1008;var ti=1009,Bh=1010,kh=1011,vr=1012,gc=1013,ci=1014,ei=1015,Mr=1016,_c=1017,xc=1018,br=1020,zh=35902,Vh=35899,Hh=1021,Gh=1022,Hn=1023,cr=1026,Sr=1027,wr=1028,yc=1029,Wh=1030,vc=1031;var Mc=1033,Ao=33776,Co=33777,Ro=33778,Po=33779,bc=35840,Sc=35841,wc=35842,Tc=35843,Ec=36196,Ac=37492,Cc=37496,Rc=37808,Pc=37809,Ic=37810,Dc=37811,Lc=37812,Uc=37813,Nc=37814,Fc=37815,Oc=37816,Bc=37817,kc=37818,zc=37819,Vc=37820,Hc=37821,Gc=36492,Wc=36494,Xc=36495,qc=36283,Yc=36284,Kc=36285,Zc=36286;var Qr=2300,Fa=2301,Ia=2302,Sh=2400,wh=2401,Th=2402;var jd=3200,Qd=3201;var Jc=0,tf=1,Ei="",tn="srgb",xs="srgb-linear",to="linear",be="srgb";var ms=7680;var Eh=519,ef=512,nf=513,sf=514,Xh=515,rf=516,of=517,af=518,cf=519,Ah=35044,Tr=35048;var qh="300 es",$n=2e3,eo=2001;var si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xu=1234567,or=Math.PI/180,lr=180/Math.PI;function Er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Yh(n,t){return(n%t+t)%t}function Sm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function wm(n,t,e){return n!==t?(e-n)/(t-n):0}function jr(n,t,e){return(1-e)*n+e*t}function Tm(n,t,e,i){return jr(n,t,1-Math.exp(-e*i))}function Em(n,t=1){return t-Math.abs(Yh(n,t*2)-t)}function Am(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Cm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Pm(n,t){return n+Math.random()*(t-n)}function Im(n){return n*(.5-Math.random())}function Dm(n){n!==void 0&&(Xu=n);let t=Xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lm(n){return n*or}function Um(n){return n*lr}function Nm(n){return(n&n-1)===0&&n!==0}function Fm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Om(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Bm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),p=r((i-t)/2),_=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*_,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*_,a*c);break;case"ZYZ":n.set(l*_,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ln(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Oe={DEG2RAD:or,RAD2DEG:lr,generateUUID:Er,clamp:ae,euclideanModulo:Yh,mapLinear:Sm,inverseLerp:wm,lerp:jr,damp:Tm,pingpong:Em,smoothstep:Am,smootherstep:Cm,randInt:Rm,randFloat:Pm,randFloatSpread:Im,seededRandom:Dm,degToRad:Lm,radToDeg:Um,isPowerOfTwo:Nm,ceilPowerOfTwo:Fm,floorPowerOfTwo:Om,setQuaternionFromProperEuler:Bm,normalize:ln,denormalize:rr},Kt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(u!==g||l!==d||c!==p||h!==_){let m=1-a,f=l*d+c*p+h*_+u*g,M=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let T=Math.sqrt(b),S=Math.atan2(T,f*M);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let v=a*M;if(l=l*m+d*v,c=c*m+p*v,h=h*m+_*v,u=u*m+g*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*u+l*p-c*d,t[e+1]=l*_+h*d+c*u-a*p,t[e+2]=c*_+h*p+a*d-l*u,t[e+3]=h*_-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u+d*p*_;break;case"YZX":this._x=d*h*u+c*p*_,this._y=c*p*u+d*h*_,this._z=c*h*_-d*p*u,this._w=c*h*u-d*p*_;break;case"XZY":this._x=d*h*u-c*p*_,this._y=c*p*u-d*h*_,this._z=c*h*_+d*p*u,this._w=c*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new B,qu=new Fe,ne=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],_=i[8],g=s[0],m=s[3],f=s[6],M=s[1],b=s[4],v=s[7],T=s[2],S=s[5],w=s[8];return r[0]=o*g+a*M+l*T,r[3]=o*m+a*b+l*S,r[6]=o*f+a*v+l*w,r[1]=c*g+h*M+u*T,r[4]=c*m+h*b+u*S,r[7]=c*f+h*v+u*w,r[2]=d*g+p*M+_*T,r[5]=d*m+p*b+_*S,r[8]=d*f+p*v+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,_=e*u+i*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=u*g,t[1]=(s*c-h*i)*g,t[2]=(a*i-s*o)*g,t[3]=d*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new ne;function Kh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lf(){let n=no("canvas");return n.style.display="block",n}var Yu={};function hr(n){n in Yu||(Yu[n]=!0,console.warn(n))}function hf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ku=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zu=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function km(){let n={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return hr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xs]:{primaries:t,whitePoint:i,transfer:to,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:be,toXYZ:Ku,fromXYZ:Zu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var xe=km();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{qs===void 0&&(qs=no("canvas")),qs.width=t.width,qs.height=t.height;let s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Mi(e[i]/255)*255):e[i]=Mi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zm=0,ur=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jl(s[o].image)):r.push(Jl(s[o]))}else r=Jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vm=0,$l=new B,hn=class n extends si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=Rn,o=ai,a=Hn,l=ti,c=n.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Er(),this.name="",this.source=new ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ua:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ua:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Oh;hn.DEFAULT_ANISOTROPY=1;var Ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],_=l[9],g=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(p+1)/2,T=(f+1)/2,S=(h+d)/4,w=(u+g)/4,C=(_+m)/4;return b>v&&b>T?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=S/i,r=w/i):v>T?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=C/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new hn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ur(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},io=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ka=class extends hn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xr),ra.subVectors(this.max,Xr),Ys.subVectors(t.a,Xr),Ks.subVectors(t.b,Xr),Zs.subVectors(t.c,Xr),Di.subVectors(Ks,Ys),Li.subVectors(Zs,Ks),us.subVectors(Ys,Zs);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-us.z,us.y,Di.z,0,-Di.x,Li.z,0,-Li.x,us.z,0,-us.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-us.y,us.x,0];return!jl(e,Ys,Ks,Zs,ra)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,Ys,Ks,Zs,ra))?!1:(oa.crossVectors(Di,Li),e=[oa.x,oa.y,oa.z],jl(e,Ys,Ks,Zs,ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mi=[new B,new B,new B,new B,new B,new B,new B,new B],Kn=new B,sa=new ze,Ys=new B,Ks=new B,Zs=new B,Di=new B,Li=new B,us=new B,Xr=new B,ra=new B,oa=new B,ds=new B;function jl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ds.fromArray(n,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Hm=new ze,qr=new B,Ql=new B,ri=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qr.subVectors(t,this.center);let e=qr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(qr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qr.copy(t.center).add(Ql)),this.expandByPoint(qr.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gi=new B,th=new B,aa=new B,Ui=new B,eh=new B,ca=new B,nh=new B,Si=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gi.copy(this.origin).addScaledVector(this.direction,e),gi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){th.copy(t).add(e).multiplyScalar(.5),aa.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(aa),a=Ui.dot(this.direction),l=-Ui.dot(aa),c=Ui.lengthSq(),h=Math.abs(1-o*o),u,d,p,_;if(h>0)if(u=o*l-a,d=o*a-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(th).addScaledVector(aa,d),p}intersectSphere(t,e){gi.subVectors(t.center,this.origin);let i=gi.dot(this.direction),s=gi.dot(gi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gi)!==null}intersectTriangle(t,e,i,s,r){eh.subVectors(e,t),ca.subVectors(i,t),nh.crossVectors(eh,ca);let o=this.direction.dot(nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ui.subVectors(this.origin,t);let l=a*this.direction.dot(ca.crossVectors(Ui,ca));if(l<0)return null;let c=a*this.direction.dot(eh.cross(Ui));if(c<0||l+c>o)return null;let h=-a*Ui.dot(nh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,d,p,_,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,p,_,g,m)}set(t,e,i,s,r,o,a,l,c,h,u,d,p,_,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+_*c,e[5]=d-g*c,e[9]=-a*l,e[2]=g-d*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,_=c*h,g=c*u;e[0]=d+g*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=g+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,_=c*h,g=c*u;e[0]=d-g*a,e[4]=-o*u,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,_=a*h,g=a*u;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+g,e[1]=l*u,e[5]=g*c+d,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=g-d*u,e[8]=_*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+_,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=a*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gm,t,Wm)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ni.crossVectors(i,An),Ni.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ni.crossVectors(i,An)),Ni.normalize(),la.crossVectors(An,Ni),s[0]=Ni.x,s[4]=la.x,s[8]=An.x,s[1]=Ni.y,s[5]=la.y,s[9]=An.y,s[2]=Ni.z,s[6]=la.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],_=i[2],g=i[6],m=i[10],f=i[14],M=i[3],b=i[7],v=i[11],T=i[15],S=s[0],w=s[4],C=s[8],x=s[12],y=s[1],A=s[5],E=s[9],I=s[13],D=s[2],F=s[6],O=s[10],k=s[14],L=s[3],z=s[7],W=s[11],K=s[15];return r[0]=o*S+a*y+l*D+c*L,r[4]=o*w+a*A+l*F+c*z,r[8]=o*C+a*E+l*O+c*W,r[12]=o*x+a*I+l*k+c*K,r[1]=h*S+u*y+d*D+p*L,r[5]=h*w+u*A+d*F+p*z,r[9]=h*C+u*E+d*O+p*W,r[13]=h*x+u*I+d*k+p*K,r[2]=_*S+g*y+m*D+f*L,r[6]=_*w+g*A+m*F+f*z,r[10]=_*C+g*E+m*O+f*W,r[14]=_*x+g*I+m*k+f*K,r[3]=M*S+b*y+v*D+T*L,r[7]=M*w+b*A+v*F+T*z,r[11]=M*C+b*E+v*O+T*W,r[15]=M*x+b*I+v*k+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],_=t[3],g=t[7],m=t[11],f=t[15];return _*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*p-i*l*p)+g*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+i*o*p+r*a*h-i*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],_=t[12],g=t[13],m=t[14],f=t[15],M=u*m*c-g*d*c+g*l*p-a*m*p-u*l*f+a*d*f,b=_*d*c-h*m*c-_*l*p+o*m*p+h*l*f-o*d*f,v=h*g*c-_*u*c+_*a*p-o*g*p-h*a*f+o*u*f,T=_*u*l-h*g*l-_*a*d+o*g*d+h*a*m-o*u*m,S=e*M+i*b+s*v+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=M*w,t[1]=(g*d*r-u*m*r-g*s*p+i*m*p+u*s*f-i*d*f)*w,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*f+i*l*f)*w,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*p-i*l*p)*w,t[4]=b*w,t[5]=(h*m*r-_*d*r+_*s*p-e*m*p-h*s*f+e*d*f)*w,t[6]=(_*l*r-o*m*r-_*s*c+e*m*c+o*s*f-e*l*f)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*w,t[8]=v*w,t[9]=(_*u*r-h*g*r-_*i*p+e*g*p+h*i*f-e*u*f)*w,t[10]=(o*g*r-_*a*r+_*i*c-e*g*c-o*i*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*p-e*a*p)*w,t[12]=T*w,t[13]=(h*g*s-_*u*s+_*i*d-e*g*d-h*i*m+e*u*m)*w,t[14]=(_*a*s-o*g*s-_*i*l+e*g*l+o*i*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,_=r*u,g=o*h,m=o*u,f=a*u,M=l*c,b=l*h,v=l*u,T=i.x,S=i.y,w=i.z;return s[0]=(1-(g+f))*T,s[1]=(p+v)*T,s[2]=(_-b)*T,s[3]=0,s[4]=(p-v)*S,s[5]=(1-(d+f))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(_+b)*w,s[9]=(m-M)*w,s[10]=(1-(d+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Js.set(s[0],s[1],s[2]).length(),o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/o,u=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),p=(i+s)/(i-s),_,g;if(l)_=r/(o-r),g=o*r/(o-r);else if(a===$n)_=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===eo)_=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),p=-(i+s)/(i-s),_,g;if(l)_=1/(o-r),g=o/(o-r);else if(a===$n)_=-2/(o-r),g=-(o+r)/(o-r);else if(a===eo)_=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Js=new B,Zn=new ue,Gm=new B(0,0,0),Wm=new B(1,1,1),Ni=new B,la=new B,An=new B,Ju=new ue,$u=new Fe,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ju.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ju,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $u.setFromEuler(this),this.setFromQuaternion($u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xm=0,ju=new B,$s=new Fe,_i=new ue,ha=new B,Yr=new B,qm=new B,Ym=new Fe,Qu=new B(1,0,0),td=new B(0,1,0),ed=new B(0,0,1),nd={type:"added"},Km={type:"removed"},js={type:"childadded",child:null},ih={type:"childremoved",child:null},He=class n extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new kn,i=new Fe,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ne}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis(Qu,t)}rotateY(t){return this.rotateOnAxis(td,t)}rotateZ(t){return this.rotateOnAxis(ed,t)}translateOnAxis(t,e){return ju.copy(t).applyQuaternion(this.quaternion),this.position.add(ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qu,t)}translateY(t){return this.translateOnAxis(td,t)}translateZ(t){return this.translateOnAxis(ed,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Yr,ha,this.up):_i.lookAt(ha,Yr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(_i),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nd),js.child=t,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Km),ih.child=t,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_i.multiply(t.parent.matrixWorld)),t.applyMatrix4(_i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nd),js.child=t,this.dispatchEvent(js),js.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,qm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Ym,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};He.DEFAULT_UP=new B(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new B,xi=new B,sh=new B,yi=new B,Qs=new B,tr=new B,id=new B,rh=new B,oh=new B,ah=new B,ch=new Ue,lh=new Ue,hh=new Ue,vi=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),xi.subVectors(i,e),sh.subVectors(t,e);let o=Jn.dot(Jn),a=Jn.dot(xi),l=Jn.dot(sh),c=xi.dot(xi),h=xi.dot(sh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,_=(o*h-a*l)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ch.setScalar(0),lh.setScalar(0),hh.setScalar(0),ch.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,i),hh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ch,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(hh,r.z),o}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),xi.subVectors(t,e),Jn.cross(xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Jn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Qs.subVectors(s,i),tr.subVectors(r,i),rh.subVectors(t,i);let l=Qs.dot(rh),c=tr.dot(rh);if(l<=0&&c<=0)return e.copy(i);oh.subVectors(t,s);let h=Qs.dot(oh),u=tr.dot(oh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Qs,o);ah.subVectors(t,r);let p=Qs.dot(ah),_=tr.dot(ah);if(_>=0&&p<=_)return e.copy(r);let g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(tr,a);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return id.subVectors(r,s),a=(u-h)/(u-h+(p-_)),e.copy(s).addScaledVector(id,a);let f=1/(m+g+d);return o=g*f,a=d*f,e.copy(i).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},ua={h:0,s:0,l:0};function uh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=Yh(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=uh(o,r,t+1/3),this.g=uh(o,r,t),this.b=uh(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=uf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return xe.workingToColorSpace(sn.copy(this),t),Math.round(ae(sn.r*255,0,255))*65536+Math.round(ae(sn.g*255,0,255))*256+Math.round(ae(sn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=tn){xe.workingToColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(ua);let i=jr(Fi.h,ua.h,e),s=jr(Fi.s,ua.s,e),r=jr(Fi.l,ua.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new xt;xt.NAMES=uf;var Zm=0,Qn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Er(),this.name="",this.type="Material",this.blending=gs,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=La,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==La&&(i.blendDst=this.blendDst),this.blendEquation!==ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yn=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new B,da=new Kt,Jm=0,_n=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ah,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=rr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ln(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=ln(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array),s=ln(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ln(e,this.array),i=ln(i,this.array),s=ln(s,this.array),r=ln(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ah&&(t.usage=this.usage),t}};var so=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ro=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var se=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}},$m=0,On=new ue,dh=new He,er=new B,Cn=new ze,Kr=new ze,$e=new B,ge=class n extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?ro:so)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(Cn.min,Kr.min),Cn.expandByPoint($e),$e.addVectors(Cn.max,Kr.max),Cn.expandByPoint($e)):(Cn.expandByPoint(Kr.min),Cn.expandByPoint(Kr.max))}Cn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$e.fromBufferAttribute(a,c),l&&(er.fromBufferAttribute(t,c),$e.add(er)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new B,l[C]=new B;let c=new B,h=new B,u=new B,d=new Kt,p=new Kt,_=new Kt,g=new B,m=new B;function f(C,x,y){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,x),_.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),_.sub(d);let A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(A),a[C].add(g),a[x].add(g),a[y].add(g),l[C].add(m),l[x].add(m),l[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,x=M.length;C<x;++C){let y=M[C],A=y.start,E=y.count;for(let I=A,D=A+E;I<D;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let b=new B,v=new B,T=new B,S=new B;function w(C){T.fromBufferAttribute(s,C),S.copy(T);let x=a[C];b.copy(x),b.sub(T.multiplyScalar(T.dot(x))).normalize(),v.crossVectors(S,x);let A=v.dot(l[C])<0?-1:1;o.setXYZW(C,b.x,b.y,b.z,A)}for(let C=0,x=M.length;C<x;++C){let y=M[C],A=y.start,E=y.count;for(let I=A,D=A+E;I<D;I+=3)w(t.getX(I+0)),w(t.getX(I+1)),w(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let f=0;f<h;f++)d[_++]=c[p++]}return new _n(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=new ue,fs=new Si,fa=new ri,rd=new B,pa=new B,ma=new B,ga=new B,fh=new B,_a=new B,od=new B,xa=new B,de=class extends He{constructor(t=new ge,e=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fh.fromBufferAttribute(u,t),o?_a.addScaledVector(fh,h):_a.addScaledVector(fh.sub(e),h))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(fa.containsPoint(fs.origin)===!1&&(fs.intersectSphere(fa,rd)===null||fs.origin.distanceToSquared(rd)>(t.far-t.near)**2))&&(sd.copy(r).invert(),fs.copy(t.ray).applyMatrix4(sd),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],f=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let S=a.getX(v),w=a.getX(v+1),C=a.getX(v+2);s=ya(this,f,t,i,c,h,u,S,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){let M=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);s=ya(this,o,t,i,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let m=d[_],f=o[m.materialIndex],M=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=b;v<T;v+=3){let S=v,w=v+1,C=v+2;s=ya(this,f,t,i,c,h,u,S,w,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){let M=m,b=m+1,v=m+2;s=ya(this,o,t,i,c,h,u,M,b,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jm(n,t,e,i,s,r,o,a){let l;if(t.side===dn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===bi,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xa);return c<e.near||c>e.far?null:{distance:c,point:xa.clone(),object:n}}function ya(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,pa),n.getVertexPosition(l,ma),n.getVertexPosition(c,ga);let h=jm(n,t,e,i,pa,ma,ga,od);if(h){let u=new B;vi.getBarycoord(od,pa,ma,ga,u),s&&(h.uv=vi.getInterpolatedAttribute(s,a,l,c,u,new Kt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,l,c,u,new Kt)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new B,materialIndex:0};vi.getNormal(pa,ma,ga,d.normal),h.face=d,h.barycoord=u}return h}var en=class n extends ge{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new se(c,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function _(g,m,f,M,b,v,T,S,w,C,x){let y=v/w,A=T/C,E=v/2,I=T/2,D=S/2,F=w+1,O=C+1,k=0,L=0,z=new B;for(let W=0;W<O;W++){let K=W*A-I;for(let Q=0;Q<F;Q++){let at=Q*y-E;z[g]=at*M,z[m]=K*b,z[f]=D,c.push(z.x,z.y,z.z),z[g]=0,z[m]=0,z[f]=S>0?1:-1,h.push(z.x,z.y,z.z),u.push(Q/w),u.push(1-W/C),k+=1}}for(let W=0;W<C;W++)for(let K=0;K<w;K++){let Q=d+K+F*W,at=d+K+F*(W+1),St=d+(K+1)+F*(W+1),ht=d+(K+1)+F*W;l.push(Q,at,ht),l.push(at,St,ht),L+=6}a.addGroup(p,L,x),p+=L,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function Qm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var df={clone:As,merge:on},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=Qm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},oo=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new B,ad=new Kt,cd=new Kt,rn=class extends oo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,ad,cd),e.subVectors(cd,ad)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(or*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nr=-90,ir=1,za=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new rn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new rn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new rn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new rn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new rn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===$n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===eo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},ao=class extends hn{constructor(t=[],e=Ts,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Va=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ao(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new en(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:wi});r.uniforms.tEquirect.value=e;let o=new de(s,r),a=e.minFilter;return e.minFilter===ai&&(e.minFilter=Rn),new za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},jn=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},n0={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},co=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new xt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var pr=class extends hn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=xn,h=xn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new ue,ld=new ue,va=[],hd=new ze,i0=new ue,Zr=new de,Jr=new ri,zi=class extends de{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,i0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ze),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),hd.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),Jr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(i),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),ld.multiplyMatrices(i,sr),Zr.matrixWorld=ld,Zr.raycast(t,va);for(let o=0,a=va.length;o<a;o++){let l=va[o];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pr(new Float32Array(s*this.count),s,this.count,wr,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ph=new B,s0=new B,r0=new ne,Bn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ph.subVectors(i,e).cross(s0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ph),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||r0.getNormalMatrix(t),s=this.coplanarPoint(ph).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new ri,o0=new Kt(.5,.5),Ma=new B,Vi=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=$n,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],_=r[8],g=r[9],m=r[10],f=r[11],M=r[12],b=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,f-_,T-M).normalize(),s[1].setComponents(c+o,p+h,f+_,T+M).normalize(),s[2].setComponents(c+a,p+u,f+g,T+b).normalize(),s[3].setComponents(c-a,p-u,f-g,T-b).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,p-d,f-m,T-v).normalize();else if(s[4].setComponents(c-l,p-d,f-m,T-v).normalize(),e===$n)s[5].setComponents(c+l,p+d,f+m,T+v).normalize();else if(e===eo)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){ps.center.set(0,0,0);let e=o0.distanceTo(t.center);return ps.radius=.7071067811865476+e,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var mr=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ha=new B,Ga=new B,ud=new ue,$r=new Si,ba=new ri,mh=new B,dd=new B,Wa=class extends He{constructor(t=new ge,e=new mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Ha.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Ha.distanceTo(Ga);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;ud.copy(s).invert(),$r.copy(t.ray).applyMatrix4(ud);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let p=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let g=p,m=_-1;g<m;g+=c){let f=h.getX(g),M=h.getX(g+1),b=Sa(this,t,$r,l,f,M,g);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(_-1),m=h.getX(p),f=Sa(this,t,$r,l,g,m,_-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=p,m=_-1;g<m;g+=c){let f=Sa(this,t,$r,l,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=Sa(this,t,$r,l,_-1,p,_-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sa(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),e.distanceSqToSegment(Ha,Ga,mh,dd)>i)return;mh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(mh);if(!(c<t.near||c>t.far))return{distance:c,point:dd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var fd=new B,pd=new B,lo=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)fd.fromBufferAttribute(e,s),pd.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+fd.distanceTo(pd);t.setAttribute("lineDistance",new se(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Xa=class extends Qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},md=new ue,Ch=new Si,wa=new ri,Ta=new B,Hi=class extends He{constructor(t=new ge,e=new Xa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;md.copy(s).invert(),Ch.copy(t.ray).applyMatrix4(md);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,g=p;_<g;_++){let m=c.getX(_);Ta.fromBufferAttribute(u,m),gd(Ta,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,g=p;_<g;_++)Ta.fromBufferAttribute(u,_),gd(Ta,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function gd(n,t,e,i,s,r,o){let a=Ch.distanceSqToPoint(n);if(a<e){let l=new B;Ch.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ms=class extends hn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bs=class extends hn{constructor(t,e,i=ci,s,r,o,a=xn,l=xn,c,h=cr,u=1){if(h!==cr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ho=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var uo=class n extends ge{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],_=0,g=[],m=i/2,f=0;M(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(d,3)),this.setAttribute("uv",new se(p,2));function M(){let v=new B,T=new B,S=0,w=(e-t)/i;for(let C=0;C<=r;C++){let x=[],y=C/r,A=y*(e-t)+t;for(let E=0;E<=s;E++){let I=E/s,D=I*l+a,F=Math.sin(D),O=Math.cos(D);T.x=A*F,T.y=-y*i+m,T.z=A*O,u.push(T.x,T.y,T.z),v.set(F,w,O).normalize(),d.push(v.x,v.y,v.z),p.push(I,1-y),x.push(_++)}g.push(x)}for(let C=0;C<s;C++)for(let x=0;x<r;x++){let y=g[x][C],A=g[x+1][C],E=g[x+1][C+1],I=g[x][C+1];(t>0||x!==0)&&(h.push(y,A,I),S+=3),(e>0||x!==r-1)&&(h.push(A,E,I),S+=3)}c.addGroup(f,S,0),f+=S}function b(v){let T=_,S=new Kt,w=new B,C=0,x=v===!0?t:e,y=v===!0?1:-1;for(let E=1;E<=s;E++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),_++;let A=_;for(let E=0;E<=s;E++){let D=E/s*l+a,F=Math.cos(D),O=Math.sin(D);w.x=x*O,w.y=m*y,w.z=x*F,u.push(w.x,w.y,w.z),d.push(0,y,0),S.x=F*.5+.5,S.y=O*.5*y+.5,p.push(S.x,S.y),_++}for(let E=0;E<s;E++){let I=T+E,D=A+E;v===!0?h.push(D,D+1,I):h.push(D+1,D,I),C+=3}c.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qa=class n extends ge{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let b=new B,v=new B,T=new B;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],v),p(e[S+2],T),l(b,v,T,M)}function l(M,b,v,T){let S=T+1,w=[];for(let C=0;C<=S;C++){w[C]=[];let x=M.clone().lerp(v,C/S),y=b.clone().lerp(v,C/S),A=S-C;for(let E=0;E<=A;E++)E===0&&C===S?w[C][E]=x:w[C][E]=x.clone().lerp(y,E/A)}for(let C=0;C<S;C++)for(let x=0;x<2*(S-C)-1;x++){let y=Math.floor(x/2);x%2===0?(d(w[C][y+1]),d(w[C+1][y]),d(w[C][y])):(d(w[C][y+1]),d(w[C+1][y+1]),d(w[C+1][y]))}}function c(M){let b=new B;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(M),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function h(){let M=new B;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let v=m(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;o.push(v,1-T)}_(),u()}function u(){for(let M=0;M<o.length;M+=6){let b=o[M+0],v=o[M+2],T=o[M+4],S=Math.max(b,v,T),w=Math.min(b,v,T);S>.9&&w<.1&&(b<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),T<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,b){let v=M*3;b.x=t[v+0],b.y=t[v+1],b.z=t[v+2]}function _(){let M=new B,b=new B,v=new B,T=new B,S=new Kt,w=new Kt,C=new Kt;for(let x=0,y=0;x<r.length;x+=9,y+=6){M.set(r[x+0],r[x+1],r[x+2]),b.set(r[x+3],r[x+4],r[x+5]),v.set(r[x+6],r[x+7],r[x+8]),S.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),T.copy(M).add(b).add(v).divideScalar(3);let A=m(T);g(S,y+0,M,A),g(w,y+2,b,A),g(C,y+4,v,A)}}function g(M,b,v,T){T<0&&M.x===1&&(o[b]=M.x-1),v.x===0&&v.z===0&&(o[b]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Ea=new B,Aa=new B,gh=new B,Ca=new vi,fo=class extends ge{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(or*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);let{a:g,b:m,c:f}=Ca;if(g.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Ca.getNormal(gh),u[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let b=(M+1)%3,v=u[M],T=u[b],S=Ca[h[M]],w=Ca[h[b]],C=`${v}_${T}`,x=`${T}_${v}`;x in d&&d[x]?(gh.dot(d[x].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(w.x,w.y,w.z)),d[x]=null):C in d||(d[C]={index0:c[M],index1:c[b],normal:gh.clone()})}}for(let _ in d)if(d[_]){let{index0:g,index1:m}=d[_];Ea.fromBufferAttribute(a,g),Aa.fromBufferAttribute(a,m),p.push(Ea.x,Ea.y,Ea.z),p.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new se(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},gr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Kt:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new ue;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(ae(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ae(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Jh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ra=new B,_h=new Jh,xh=new Jh,yh=new Jh,po=class extends gr{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),c=Ra);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),_h.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,_,g,m),xh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,_,g,m),yh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,_,g,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(_h.calc(l),xh.calc(l),yh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function a0(n,t){let e=1-n;return e*e*t}function c0(n,t){return 2*(1-n)*n*t}function l0(n,t){return n*n*t}function vh(n,t,e,i){return a0(n,t)+c0(n,e)+l0(n,i)}function h0(n,t){let e=1-n;return e*e*e*t}function u0(n,t){let e=1-n;return 3*e*e*n*t}function d0(n,t){return 3*(1-n)*n*n*t}function f0(n,t){return n*n*n*t}function Mh(n,t,e,i,s){return h0(n,t)+u0(n,e)+d0(n,i)+f0(n,s)}var _r=class extends gr{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Mh(t,s.x,r.x,o.x,a.x),Mh(t,s.y,r.y,o.y,a.y),Mh(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};var mo=class extends gr{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vh(t,s.x,r.x,o.x),vh(t,s.y,r.y,o.y),vh(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};var xr=class n extends qa{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},zn=class n extends ge{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],_=[],g=[],m=[];for(let f=0;f<h;f++){let M=f*d-o;for(let b=0;b<c;b++){let v=b*u-r;_.push(v,-M,0),g.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let b=M+c*f,v=M+c*(f+1),T=M+1+c*(f+1),S=M+1+c*f;p.push(b,v,S),p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new se(_,3)),this.setAttribute("normal",new se(g,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},go=class n extends ge{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new B,_=new Kt;for(let g=0;g<=s;g++){for(let m=0;m<=i;m++){let f=r+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}u+=d}for(let g=0;g<s;g++){let m=g*(i+1);for(let f=0;f<i;f++){let M=f+m,b=M,v=M+i+1,T=M+i+2,S=M+1;a.push(b,v,S),a.push(v,T,S)}}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _o=class extends Qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ss=class extends Qn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xt(16777215),this.specular=new xt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function p0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Za=class extends ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:r=t,a=2*e-i;break;case Th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=t,l=2*i-e;break;case Th:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(i-e)/(s-e),g=_*_,m=g*_,f=-d*m+2*d*g-d*_,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,b=(-1-p)*m+(1.5+p)*g+.5*_,v=p*m-p*g;for(let T=0;T!==a;++T)r[T]=f*o[h+T]+M*o[c+T]+b*o[l+T]+v*o[u+T];return r}},Ja=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},$a=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&p0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ia,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,d=u-i,p=u+i;for(let _=0;_!==i;++_){let g=e[u+_];if(g!==e[d+_]||g!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Fa;var Gi=class extends Pn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Qr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Qa.prototype.ValueTypeName="number";var tc=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Fe.slerpFlat(r,0,o,c-a,o,c,l);return r}},xo=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};xo.prototype.ValueTypeName="quaternion";xo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Pn{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Qr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="vector";var nc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],_=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ff=new nc,ic=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vo=class extends yo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},bh=new ue,_d=new B,xd=new B,Rh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;_d.setFromMatrixPosition(t.matrixWorld),e.position.copy(_d),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(bh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mo=class extends oo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ph=class extends Rh{constructor(){super(new Mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Ph}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var bo=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $h="\\[\\]\\.:\\/",m0=new RegExp("["+$h+"]","g"),jh="[^"+$h+"]",g0="[^"+$h.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",jh),x0=/(WCOD+)?/.source.replace("WCOD",g0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),M0=new RegExp("^"+_0+x0+y0+v0+"$"),b0=["material","materials","bones","map"],Ih=class{constructor(t,e,i){let s=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let e=M0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);b0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Ih;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r1=new Float32Array(1);var yd=new ue,So=class{constructor(t,e,i=0,s=1/0){this.ray=new Si(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,i=[]){return Dh(t,this,i,e),i.sort(vd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,i,e);return i.sort(vd),i}};function vd(n,t){return n.distance-t.distance}function Dh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Dh(r[o],t,e,!0)}}var Xi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wo=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Qh(n,t,e,i){let s=S0(i);switch(e){case Hh:return n*t;case wr:return n*t/s.components*s.byteLength;case yc:return n*t/s.components*s.byteLength;case Wh:return n*t*2/s.components*s.byteLength;case vc:return n*t*2/s.components*s.byteLength;case Gh:return n*t*3/s.components*s.byteLength;case Hn:return n*t*4/s.components*s.byteLength;case Mc:return n*t*4/s.components*s.byteLength;case Ao:case Co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ro:case Po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:case Tc:return Math.max(n,16)*Math.max(t,8)/4;case bc:case wc:return Math.max(n,8)*Math.max(t,8)/2;case Ec:case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Hc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qc:case Yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kc:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(n){switch(n){case ti:case Bh:return{byteLength:1,components:1};case vr:case kh:case Mr:return{byteLength:2,components:1};case _c:case xc:return{byteLength:2,components:4};case ci:case gc:case ei:return{byteLength:4,components:1};case zh:case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Of(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function T0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){let _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let g=u[p];n.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A0=`#ifdef USE_ALPHAHASH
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
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k0=`#ifdef USE_IRIDESCENCE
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
#endif`,z0=`#ifdef USE_BUMPMAP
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Z0=`#define PI 3.141592653589793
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
} // validated`,J0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$0=`vec3 transformedNormal = objectNormal;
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
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_g=`uniform bool receiveShadow;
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
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,wg=`struct PhysicalMaterial {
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
}`,Tg=`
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,__=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,D_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,U_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,V_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,G_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,K_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define STANDARD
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
}`,$_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,tx=`uniform vec3 diffuse;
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
}`,ex=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:E0,alphahash_pars_fragment:A0,alphamap_fragment:C0,alphamap_pars_fragment:R0,alphatest_fragment:P0,alphatest_pars_fragment:I0,aomap_fragment:D0,aomap_pars_fragment:L0,batching_pars_vertex:U0,batching_vertex:N0,begin_vertex:F0,beginnormal_vertex:O0,bsdfs:B0,iridescence_fragment:k0,bumpmap_pars_fragment:z0,clipping_planes_fragment:V0,clipping_planes_pars_fragment:H0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:X0,color_pars_fragment:q0,color_pars_vertex:Y0,color_vertex:K0,common:Z0,cube_uv_reflection_fragment:J0,defaultnormal_vertex:$0,displacementmap_pars_vertex:j0,displacementmap_vertex:Q0,emissivemap_fragment:tg,emissivemap_pars_fragment:eg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:xg,envmap_vertex:cg,fog_vertex:lg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:_g,lights_toon_fragment:yg,lights_toon_pars_fragment:vg,lights_phong_fragment:Mg,lights_phong_pars_fragment:bg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Tg,lights_fragment_maps:Eg,lights_fragment_end:Ag,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Dg,map_pars_fragment:Lg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:Og,morphinstance_vertex:Bg,morphcolor_vertex:kg,morphnormal_vertex:zg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Wg,normal_pars_fragment:Xg,normal_pars_vertex:qg,normal_vertex:Yg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:jg,opaque_fragment:Qg,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:o_,shadowmap_pars_fragment:a_,shadowmap_pars_vertex:c_,shadowmap_vertex:l_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:d_,skinning_vertex:f_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:__,tonemapping_pars_fragment:x_,transmission_fragment:y_,transmission_pars_fragment:v_,uv_pars_fragment:M_,uv_pars_vertex:b_,uv_vertex:S_,worldpos_vertex:w_,background_vert:T_,background_frag:E_,backgroundCube_vert:A_,backgroundCube_frag:C_,cube_vert:R_,cube_frag:P_,depth_vert:I_,depth_frag:D_,distanceRGBA_vert:L_,distanceRGBA_frag:U_,equirect_vert:N_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:k_,meshbasic_frag:z_,meshlambert_vert:V_,meshlambert_frag:H_,meshmatcap_vert:G_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:K_,meshphysical_vert:Z_,meshphysical_frag:J_,meshtoon_vert:$_,meshtoon_frag:j_,points_vert:Q_,points_frag:tx,shadow_vert:ex,shadow_frag:nx,sprite_vert:ix,sprite_frag:sx},Dt={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},li={basic:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new xt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:on([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:on([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:on([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new xt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:on([Dt.points,Dt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:on([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:on([Dt.common,Dt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:on([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:on([Dt.sprite,Dt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:on([Dt.common,Dt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:on([Dt.lights,Dt.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};li.physical={uniforms:on([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var $c={r:0,b:0,g:0},Cs=new kn,rx=new ue;function ox(n,t,e,i,s,r,o){let a=new xt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function _(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?e:t).get(v)),v}function g(b){let v=!1,T=_(b);T===null?f(a,l):T&&T.isColor&&(f(T,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,v){let T=_(v);T&&(T.isCubeTexture||T.mapping===To)?(h===void 0&&(h=new de(new en(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:As(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Cs.copy(v.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rx.makeRotationFromEuler(Cs)),h.material.toneMapped=xe.getTransfer(T.colorSpace)!==be,(u!==T||d!==T.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new de(new zn(2,2),new pe({name:"BackgroundMaterial",uniforms:As(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=xe.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB($c,Zh(n)),i.buffers.color.setClear($c.r,$c.g,$c.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:g,addToRenderList:m,dispose:M}}function ax(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(y,A,E,I,D){let F=!1,O=u(I,E,A);r!==O&&(r=O,c(r.object)),F=p(y,I,E,D),F&&_(y,I,E,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(y,A,E,I),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,A,E){let I=E.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let F=D[A.id];F===void 0&&(F={},D[A.id]=F);let O=F[I];return O===void 0&&(O=d(l()),F[I]=O),O}function d(y){let A=[],E=[],I=[];for(let D=0;D<e;D++)A[D]=0,E[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:I,object:y,attributes:{},index:null}}function p(y,A,E,I){let D=r.attributes,F=A.attributes,O=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let W=D[L],K=F[L];if(K===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),W===void 0||W.attribute!==K||K&&W.data!==K.data)return!0;O++}return r.attributesNum!==O||r.index!==I}function _(y,A,E,I){let D={},F=A.attributes,O=0,k=E.getAttributes();for(let L in k)if(k[L].location>=0){let W=F[L];W===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));let K={};K.attribute=W,W&&W.data&&(K.data=W.data),D[L]=K,O++}r.attributes=D,r.attributesNum=O,r.index=I}function g(){let y=r.newAttributes;for(let A=0,E=y.length;A<E;A++)y[A]=0}function m(y){f(y,0)}function f(y,A){let E=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;E[y]=1,I[y]===0&&(n.enableVertexAttribArray(y),I[y]=1),D[y]!==A&&(n.vertexAttribDivisor(y,A),D[y]=A)}function M(){let y=r.newAttributes,A=r.enabledAttributes;for(let E=0,I=A.length;E<I;E++)A[E]!==y[E]&&(n.disableVertexAttribArray(E),A[E]=0)}function b(y,A,E,I,D,F,O){O===!0?n.vertexAttribIPointer(y,A,E,D,F):n.vertexAttribPointer(y,A,E,I,D,F)}function v(y,A,E,I){g();let D=I.attributes,F=E.getAttributes(),O=A.defaultAttributeValues;for(let k in F){let L=F[k];if(L.location>=0){let z=D[k];if(z===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let W=z.normalized,K=z.itemSize,Q=t.get(z);if(Q===void 0)continue;let at=Q.buffer,St=Q.type,ht=Q.bytesPerElement,H=St===n.INT||St===n.UNSIGNED_INT||z.gpuType===gc;if(z.isInterleavedBufferAttribute){let tt=z.data,ft=tt.stride,mt=z.offset;if(tt.isInstancedInterleavedBuffer){for(let Y=0;Y<L.locationSize;Y++)f(L.location+Y,tt.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Y=0;Y<L.locationSize;Y++)m(L.location+Y);n.bindBuffer(n.ARRAY_BUFFER,at);for(let Y=0;Y<L.locationSize;Y++)b(L.location+Y,K/L.locationSize,St,W,ft*ht,(mt+K/L.locationSize*Y)*ht,H)}else{if(z.isInstancedBufferAttribute){for(let tt=0;tt<L.locationSize;tt++)f(L.location+tt,z.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let tt=0;tt<L.locationSize;tt++)m(L.location+tt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let tt=0;tt<L.locationSize;tt++)b(L.location+tt,K/L.locationSize,St,W,K*ht,K/L.locationSize*tt*ht,H)}}else if(O!==void 0){let W=O[k];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(L.location,W);break;case 3:n.vertexAttrib3fv(L.location,W);break;case 4:n.vertexAttrib4fv(L.location,W);break;default:n.vertexAttrib1fv(L.location,W)}}}}M()}function T(){C();for(let y in i){let A=i[y];for(let E in A){let I=A[E];for(let D in I)h(I[D].object),delete I[D];delete A[E]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let A=i[y.id];for(let E in A){let I=A[E];for(let D in I)h(I[D].object),delete I[D];delete A[E]}delete i[y.id]}function w(y){for(let A in i){let E=i[A];if(E[y.id]===void 0)continue;let I=E[y.id];for(let D in I)h(I[D].object),delete I[D];delete E[y.id]}}function C(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:x,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function cx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Hn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===Mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ti&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ei&&!C)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function hx(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bn,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,b=M*4,v=f.clippingState||null;l.value=v,v=h(_,d,b,p);for(let T=0;T!==b;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,_){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,_!==!0||m===null){let f=p+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==g;++b,v+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function ux(n){let t=new WeakMap;function e(o,a){return a===fc?o.mapping=Ts:a===pc&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===pc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Va(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Cr=4,pf=[.125,.215,.35,.446,.526,.582],Is=20,tu=new Mo,mf=new xt,eu=null,nu=0,iu=0,su=!1,Ps=(1+Math.sqrt(5))/2,Ar=1/Ps,gf=[new B(-Ps,Ar,0),new B(Ps,Ar,0),new B(-Ar,0,Ps),new B(Ar,0,Ps),new B(0,Ps,-Ar),new B(0,Ps,Ar),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],dx=new B,tl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=dx}=r;eu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(eu,nu,iu),this._renderer.xr.enabled=su,t.scissorTest=!1,jc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),eu=this._renderer.getRenderTarget(),nu=this._renderer.getActiveCubeFace(),iu=this._renderer.getActiveMipmapLevel(),su=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Mr,format:Hn,colorSpace:xs,depthBuffer:!1},s=_f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fx(r)),this._blurMaterial=px(r,t,e)}return s}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,tu)}_sceneToCubeUV(t,e,i,s,r){let l=new rn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(mf),u.toneMapping=Ti,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new yn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),m=new de(new en,g),f=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,f=!0):(g.color.copy(mf),f=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;jc(s,v*T,b>2?T:0,T,T),u.setRenderTarget(s),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ts||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new de(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;jc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,tu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gf[(s-r-1)%gf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Is-1),g=r/_,m=isFinite(r)?1+Math.floor(h*g):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let f=[],M=0;for(let w=0;w<Is;++w){let C=w/g,x=Math.exp(-C*C/2);f.push(x),w===0?M+=x:w<m&&(M+=2*x)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=_,d.mipInt.value=b-i;let v=this._sizeLods[s],T=3*v*(s>b-Cr?s-b+Cr:0),S=4*(this._cubeSize-v);jc(e,T,S,3*v,2*v),l.setRenderTarget(e),l.render(u,tu)}};function fx(n){let t=[],e=[],i=[],s=n,r=n-Cr+1+pf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Cr?l=pf[o-n+Cr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,g=3,m=2,f=1,M=new Float32Array(g*_*p),b=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let S=0;S<p;S++){let w=S%3*2/3-1,C=S>2?0:-1,x=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];M.set(x,g*_*S),b.set(d,m*_*S);let y=[S,S,S,S,S,S];v.set(y,f*_*S)}let T=new ge;T.setAttribute("position",new _n(M,g)),T.setAttribute("uv",new _n(b,m)),T.setAttribute("faceIndex",new _n(v,f)),t.push(T),s>Cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _f(n,t,e){let i=new un(n,t,e);return i.texture.mapping=To,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function jc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function px(n,t,e){let i=new Float32Array(Is),s=new B(0,1,0);return new pe({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pu(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function xf(){return new pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pu(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function yf(){return new pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function pu(){return`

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
	`}function mx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===fc||l===pc,h=l===Ts||l===Es;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new tl(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new tl(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function gx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&hr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _x(n,t,e,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],n.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,_=u.attributes.position,g=0;if(p!==null){let M=p.array;g=p.version;for(let b=0,v=M.length;b<v;b+=3){let T=M[b+0],S=M[b+1],w=M[b+2];d.push(T,S,S,w,w,T)}}else if(_!==void 0){let M=_.array;g=_.version;for(let b=0,v=M.length/3-1;b<v;b+=3){let T=b+0,S=b+1,w=b+2;d.push(T,S,S,w,w,T)}}else return;let m=new(Kh(d)?ro:so)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function xx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,d*o,_),e.update(p,i,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];e.update(m,i,1)}function u(d,p,_,g){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,g,0,_);let f=0;for(let M=0;M<_;M++)f+=p[M]*g[M];e.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function yx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vx(n,t,e){let i=new WeakMap,s=new Ue;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let x=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;p===!0&&(b=1),_===!0&&(b=2),g===!0&&(b=3);let v=a.attributes.position.count*b,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*T*4*u),w=new io(S,v,T,u);w.type=ei,w.needsUpdate=!0;let C=b*4;for(let y=0;y<u;y++){let A=m[y],E=f[y],I=M[y],D=v*T*4*y;for(let F=0;F<A.count;F++){let O=F*C;p===!0&&(s.fromBufferAttribute(A,F),S[D+O+0]=s.x,S[D+O+1]=s.y,S[D+O+2]=s.z,S[D+O+3]=0),_===!0&&(s.fromBufferAttribute(E,F),S[D+O+4]=s.x,S[D+O+5]=s.y,S[D+O+6]=s.z,S[D+O+7]=0),g===!0&&(s.fromBufferAttribute(I,F),S[D+O+8]=s.x,S[D+O+9]=s.y,S[D+O+10]=s.z,S[D+O+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new Kt(v,T)},i.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Mx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Bf=new hn,vf=new bs(1,1),kf=new io,zf=new ka,Vf=new ao,Mf=[],bf=[],Sf=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);function Pr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mf[s];if(r===void 0&&(r=new Float32Array(s),Mf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=bf[t];e===void 0&&(e=new Int32Array(t),bf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function Ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Tf.set(i),n.uniformMatrix2fv(this.addr,!1,Tf),Ye(e,i)}}function Ax(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;wf.set(i),n.uniformMatrix3fv(this.addr,!1,wf),Ye(e,i)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;Sf.set(i),n.uniformMatrix4fv(this.addr,!1,Sf),Ye(e,i)}}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Ox(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(vf.compareFunction=Xh,r=vf):r=Bf,e.setTexture2D(t||r,s)}function Bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zf,s)}function kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Vf,s)}function zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kf,s)}function Vx(n){switch(n){case 5126:return bx;case 35664:return Sx;case 35665:return wx;case 35666:return Tx;case 35674:return Ex;case 35675:return Ax;case 35676:return Cx;case 5124:case 35670:return Rx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Dx;case 5125:return Lx;case 36294:return Ux;case 36295:return Nx;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return zx}}function Hx(n,t){n.uniform1fv(this.addr,t)}function Gx(n,t){let e=Pr(t,this.size,2);n.uniform2fv(this.addr,e)}function Wx(n,t){let e=Pr(t,this.size,3);n.uniform3fv(this.addr,e)}function Xx(n,t){let e=Pr(t,this.size,4);n.uniform4fv(this.addr,e)}function qx(n,t){let e=Pr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Yx(n,t){let e=Pr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kx(n,t){let e=Pr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Zx(n,t){n.uniform1iv(this.addr,t)}function Jx(n,t){n.uniform2iv(this.addr,t)}function $x(n,t){n.uniform3iv(this.addr,t)}function jx(n,t){n.uniform4iv(this.addr,t)}function Qx(n,t){n.uniform1uiv(this.addr,t)}function ty(n,t){n.uniform2uiv(this.addr,t)}function ey(n,t){n.uniform3uiv(this.addr,t)}function ny(n,t){n.uniform4uiv(this.addr,t)}function iy(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bf,r[o])}function sy(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function ry(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vf,r[o])}function oy(n,t,e){let i=this.cache,s=t.length,r=nl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kf,r[o])}function ay(n){switch(n){case 5126:return Hx;case 35664:return Gx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Kx;case 5124:case 35670:return Zx;case 35667:case 35671:return Jx;case 35668:case 35672:return $x;case 35669:case 35673:return jx;case 5125:return Qx;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return sy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return oy}}var ou=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vx(e.type)}},au=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ay(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Ef(n,t){n.seq.push(t),n.map[t.id]=t}function cy(n,t,e){let i=n.name,s=i.length;for(ru.lastIndex=0;;){let r=ru.exec(i),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ef(e,c===void 0?new ou(a,n,t):new au(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new cu(a),Ef(e,u)),e=u}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Af(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ly=37297,hy=0;function uy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Cf=new ne;function dy(n){xe._getMatrix(Cf,xe.workingColorSpace,n);let t=`mat3( ${Cf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case to:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uy(n.getShaderSource(t),a)}else return r}function fy(n,t){let e=dy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function py(n,t){let e;switch(t){case Wd:e="Linear";break;case Xd:e="Reinhard";break;case qd:e="Cineon";break;case Yd:e="ACESFilmic";break;case Zd:e="AgX";break;case Jd:e="Neutral";break;case Kd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Qc=new B;function my(){xe.getLuminanceCoefficients(Qc);let n=Qc.x.toFixed(4),t=Qc.y.toFixed(4),e=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function _y(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Io(n){return n!==""}function Pf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function lu(n){return n.replace(yy,My)}var vy=new Map;function My(n,t){let e=ce[t];if(e===void 0){let i=vy.get(t);if(i!==void 0)e=ce[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return lu(e)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Df(n){return n.replace(by,Sy)}function Sy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function wy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ty(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case Es:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ey(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function Ay(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Hd:t="ENVMAP_BLENDING_MIX";break;case Gd:t="ENVMAP_BLENDING_ADD";break}return t}function Cy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ry(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=wy(e),c=Ty(e),h=Ey(e),u=Ay(e),d=Cy(e),p=gy(e),_=_y(r),g=s.createProgram(),m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Io).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Io).join(`
`),f.length>0&&(f+=`
`)):(m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),f=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ti?py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,fy("linearToOutputTexel",e.outputColorSpace),my(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=lu(o),o=Pf(o,e),o=If(o,e),a=lu(a),a=Pf(a,e),a=If(a,e),o=Df(o),a=Df(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=M+m+o,v=M+f+a,T=Af(s,s.VERTEX_SHADER,b),S=Af(s,s.FRAGMENT_SHADER,v);s.attachShader(g,T),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(S)||"",F=E.trim(),O=I.trim(),k=D.trim(),L=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,T,S);else{let W=Rf(s,T,"vertex"),K=Rf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+W+`
`+K)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||k==="")&&(z=!1);z&&(A.diagnostics={runnable:L,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(T),s.deleteShader(S),C=new Rr(s,g),x=xy(s,g)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,ly)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=S,this}var Py=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new uu(t),e.set(t,i)),i}},uu=class{constructor(t){this.id=Py++,this.code=t,this.usedTimes=0}};function Iy(n,t,e,i,s,r,o){let a=new dr,l=new hu,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,y,A,E,I){let D=E.fog,F=I.geometry,O=x.isMeshStandardMaterial?E.environment:null,k=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),L=k&&k.mapping===To?k.image.height:null,z=_[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let W=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=W!==void 0?W.length:0,Q=0;F.morphAttributes.position!==void 0&&(Q=1),F.morphAttributes.normal!==void 0&&(Q=2),F.morphAttributes.color!==void 0&&(Q=3);let at,St,ht,H;if(z){let Zt=li[z];at=Zt.vertexShader,St=Zt.fragmentShader}else at=x.vertexShader,St=x.fragmentShader,l.update(x),ht=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);let tt=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),mt=I.isInstancedMesh===!0,Y=I.isBatchedMesh===!0,rt=!!x.map,bt=!!x.matcap,U=!!k,Ot=!!x.aoMap,Et=!!x.lightMap,Ut=!!x.bumpMap,At=!!x.normalMap,ie=!!x.displacementMap,It=!!x.emissiveMap,Jt=!!x.metalnessMap,re=!!x.roughnessMap,oe=x.anisotropy>0,N=x.clearcoat>0,R=x.dispersion>0,$=x.iridescence>0,nt=x.sheen>0,lt=x.transmission>0,st=oe&&!!x.anisotropyMap,Yt=N&&!!x.clearcoatMap,vt=N&&!!x.clearcoatNormalMap,Xt=N&&!!x.clearcoatRoughnessMap,qt=$&&!!x.iridescenceMap,q=$&&!!x.iridescenceThicknessMap,ct=nt&&!!x.sheenColorMap,Pt=nt&&!!x.sheenRoughnessMap,Tt=!!x.specularMap,ut=!!x.specularColorMap,zt=!!x.specularIntensityMap,V=lt&&!!x.transmissionMap,ot=lt&&!!x.thicknessMap,gt=!!x.gradientMap,dt=!!x.alphaMap,it=x.alphaTest>0,et=!!x.alphaHash,yt=!!x.extensions,Bt=Ti;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Bt=n.toneMapping);let le={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:St,defines:x.defines,customVertexShaderID:ht,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Y,batchingColor:Y&&I._colorsTexture!==null,instancing:mt,instancingColor:mt&&I.instanceColor!==null,instancingMorph:mt&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:xs,alphaToCoverage:!!x.alphaToCoverage,map:rt,matcap:bt,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:L,aoMap:Ot,lightMap:Et,bumpMap:Ut,normalMap:At,displacementMap:d&&ie,emissiveMap:It,normalMapObjectSpace:At&&x.normalMapType===tf,normalMapTangentSpace:At&&x.normalMapType===Jc,metalnessMap:Jt,roughnessMap:re,anisotropy:oe,anisotropyMap:st,clearcoat:N,clearcoatMap:Yt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Xt,dispersion:R,iridescence:$,iridescenceMap:qt,iridescenceThicknessMap:q,sheen:nt,sheenColorMap:ct,sheenRoughnessMap:Pt,specularMap:Tt,specularColorMap:ut,specularIntensityMap:zt,transmission:lt,transmissionMap:V,thicknessMap:ot,gradientMap:gt,opaque:x.transparent===!1&&x.blending===gs&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:it,alphaHash:et,combine:x.combine,mapUv:rt&&g(x.map.channel),aoMapUv:Ot&&g(x.aoMap.channel),lightMapUv:Et&&g(x.lightMap.channel),bumpMapUv:Ut&&g(x.bumpMap.channel),normalMapUv:At&&g(x.normalMap.channel),displacementMapUv:ie&&g(x.displacementMap.channel),emissiveMapUv:It&&g(x.emissiveMap.channel),metalnessMapUv:Jt&&g(x.metalnessMap.channel),roughnessMapUv:re&&g(x.roughnessMap.channel),anisotropyMapUv:st&&g(x.anisotropyMap.channel),clearcoatMapUv:Yt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:q&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(x.sheenRoughnessMap.channel),specularMapUv:Tt&&g(x.specularMap.channel),specularColorMapUv:ut&&g(x.specularColorMap.channel),specularIntensityMapUv:zt&&g(x.specularIntensityMap.channel),transmissionMapUv:V&&g(x.transmissionMap.channel),thicknessMapUv:ot&&g(x.thicknessMap.channel),alphaMapUv:dt&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(At||oe),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!F.attributes.uv&&(rt||dt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Bt,decodeVideoTexture:rt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:yt&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&x.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function f(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(M(y,x),b(y,x),y.push(n.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function M(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function b(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let y=_[x.type],A;if(y){let E=li[y];A=df.clone(E.uniforms)}else A=x.uniforms;return A}function T(x,y){let A;for(let E=0,I=h.length;E<I;E++){let D=h[E];if(D.cacheKey===y){A=D,++A.usedTimes;break}}return A===void 0&&(A=new Ry(n,y,x,r),h.push(A)),A}function S(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),x.destroy()}}function w(x){l.remove(x)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:C}}function Dy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Uf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,p,_,g,m){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function a(u,d,p,_,g,m){let f=o(u,d,p,_,g,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,_,g,m){let f=o(u,d,p,_,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Ly),i.length>1&&i.sort(d||Uf),s.length>1&&s.sort(d||Uf)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nf,n.set(i,[o])):s>=r.length?(o=new Nf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new xt};break;case"SpotLight":e={position:new B,direction:new B,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":e={color:new xt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Oy=0;function By(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ky(n){let t=new Ny,e=Fy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,r=new ue,o=new ue;function a(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,_=0,g=0,m=0,f=0,M=0,b=0,v=0,T=0,S=0,w=0;c.sort(By);for(let x=0,y=c.length;x<y;x++){let A=c[x],E=A.color,I=A.intensity,D=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=E.r*I,u+=E.g*I,d+=E.b*I;else if(A.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(A.sh.coefficients[O],I);w++}else if(A.isDirectionalLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,L=e.get(A);L.shadowIntensity=k.intensity,L.shadowBias=k.bias,L.shadowNormalBias=k.normalBias,L.shadowRadius=k.radius,L.shadowMapSize=k.mapSize,i.directionalShadow[p]=L,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=A.shadow.matrix,M++}i.directional[p]=O,p++}else if(A.isSpotLight){let O=t.get(A);O.position.setFromMatrixPosition(A.matrixWorld),O.color.copy(E).multiplyScalar(I),O.distance=D,O.coneCos=Math.cos(A.angle),O.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),O.decay=A.decay,i.spot[g]=O;let k=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,k.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[g]=k.matrix,A.castShadow){let L=e.get(A);L.shadowIntensity=k.intensity,L.shadowBias=k.bias,L.shadowNormalBias=k.normalBias,L.shadowRadius=k.radius,L.shadowMapSize=k.mapSize,i.spotShadow[g]=L,i.spotShadowMap[g]=F,v++}g++}else if(A.isRectAreaLight){let O=t.get(A);O.color.copy(E).multiplyScalar(I),O.halfWidth.set(A.width*.5,0,0),O.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=O,m++}else if(A.isPointLight){let O=t.get(A);if(O.color.copy(A.color).multiplyScalar(A.intensity),O.distance=A.distance,O.decay=A.decay,A.castShadow){let k=A.shadow,L=e.get(A);L.shadowIntensity=k.intensity,L.shadowBias=k.bias,L.shadowNormalBias=k.normalBias,L.shadowRadius=k.radius,L.shadowMapSize=k.mapSize,L.shadowCameraNear=k.camera.near,L.shadowCameraFar=k.camera.far,i.pointShadow[_]=L,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=A.shadow.matrix,b++}i.point[_]=O,_++}else if(A.isHemisphereLight){let O=t.get(A);O.skyColor.copy(A.color).multiplyScalar(I),O.groundColor.copy(A.groundColor).multiplyScalar(I),i.hemi[f]=O,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Dt.LTC_FLOAT_1,i.rectAreaLTC2=Dt.LTC_FLOAT_2):(i.rectAreaLTC1=Dt.LTC_HALF_1,i.rectAreaLTC2=Dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=v+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,C.directionalLength=p,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=w,i.version=Oy++)}function l(c,h){let u=0,d=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let b=c[f];if(b.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=i.rectArea[_];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=i.hemi[g];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function Ff(n){let t=new ky(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function zy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ff(n),t.set(s,[a])):r>=o.length?(a=new Ff(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hy=`uniform sampler2D shadow_pass;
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
}`;function Gy(n,t,e){let i=new Vi,s=new Kt,r=new Kt,o=new Ue,a=new Ya({depthPacking:Qd}),l=new Ka,c={},h=e.maxTextureSize,u={[bi]:dn,[dn]:bi,[vn]:vn},d=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Vy,fragmentShader:Hy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new ge;_.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new de(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let f=this.type;this.render=function(S,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let x=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),E=n.state;E.setBlending(wi),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let I=f!==oi&&this.type===oi,D=f===oi&&this.type!==oi;for(let F=0,O=S.length;F<O;F++){let k=S[F],L=k.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let z=L.getFrameExtents();if(s.multiply(z),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,L.mapSize.y=r.y)),L.map===null||I===!0||D===!0){let K=this.type!==oi?{minFilter:xn,magFilter:xn}:{};L.map!==null&&L.map.dispose(),L.map=new un(s.x,s.y,K),L.map.texture.name=k.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let W=L.getViewportCount();for(let K=0;K<W;K++){let Q=L.getViewport(K);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),E.viewport(o),L.updateMatrices(k,K),i=L.getFrustum(),v(w,C,L.camera,k,this.type)}L.isPointLightShadow!==!0&&this.type===oi&&M(L,C),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(x,y,A)};function M(S,w){let C=t.update(g);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new un(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,C,d,g,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,C,p,g,null)}function b(S,w,C,x){let y=null,A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)y=A;else if(y=C.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let E=y.uuid,I=w.uuid,D=c[E];D===void 0&&(D={},c[E]=D);let F=D[I];F===void 0&&(F=y.clone(),D[I]=F,w.addEventListener("dispose",T)),y=F}if(y.visible=w.visible,y.wireframe=w.wireframe,x===oi?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let E=n.properties.get(y);E.light=C}return y}function v(S,w,C,x,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===oi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let I=t.update(S),D=S.material;if(Array.isArray(D)){let F=I.groups;for(let O=0,k=F.length;O<k;O++){let L=F[O],z=D[L.materialIndex];if(z&&z.visible){let W=b(S,z,x,y);S.onBeforeShadow(n,S,w,C,I,W,L),n.renderBufferDirect(C,null,I,W,S,L),S.onAfterShadow(n,S,w,C,I,W,L)}}}else if(D.visible){let F=b(S,D,x,y);S.onBeforeShadow(n,S,w,C,I,F,null),n.renderBufferDirect(C,null,I,F,S,null),S.onAfterShadow(n,S,w,C,I,F,null)}}let E=S.children;for(let I=0,D=E.length;I<D;I++)v(E[I],w,C,x,y)}function T(S){S.target.removeEventListener("dispose",T);for(let C in c){let x=c[C],y=S.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var Wy={[rc]:oc,[ac]:hc,[cc]:uc,[_s]:lc,[oc]:rc,[hc]:ac,[uc]:cc,[lc]:_s};function Xy(n,t){function e(){let V=!1,ot=new Ue,gt=null,dt=new Ue(0,0,0,0);return{setMask:function(it){gt!==it&&!V&&(n.colorMask(it,it,it,it),gt=it)},setLocked:function(it){V=it},setClear:function(it,et,yt,Bt,le){le===!0&&(it*=Bt,et*=Bt,yt*=Bt),ot.set(it,et,yt,Bt),dt.equals(ot)===!1&&(n.clearColor(it,et,yt,Bt),dt.copy(ot))},reset:function(){V=!1,gt=null,dt.set(-1,0,0,0)}}}function i(){let V=!1,ot=!1,gt=null,dt=null,it=null;return{setReversed:function(et){if(ot!==et){let yt=t.get("EXT_clip_control");et?yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.ZERO_TO_ONE_EXT):yt.clipControlEXT(yt.LOWER_LEFT_EXT,yt.NEGATIVE_ONE_TO_ONE_EXT),ot=et;let Bt=it;it=null,this.setClear(Bt)}},getReversed:function(){return ot},setTest:function(et){et?tt(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(et){gt!==et&&!V&&(n.depthMask(et),gt=et)},setFunc:function(et){if(ot&&(et=Wy[et]),dt!==et){switch(et){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case cc:n.depthFunc(n.EQUAL);break;case lc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}dt=et}},setLocked:function(et){V=et},setClear:function(et){it!==et&&(ot&&(et=1-et),n.clearDepth(et),it=et)},reset:function(){V=!1,gt=null,dt=null,it=null,ot=!1}}}function s(){let V=!1,ot=null,gt=null,dt=null,it=null,et=null,yt=null,Bt=null,le=null;return{setTest:function(Zt){V||(Zt?tt(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(Zt){ot!==Zt&&!V&&(n.stencilMask(Zt),ot=Zt)},setFunc:function(Zt,ke,Qe){(gt!==Zt||dt!==ke||it!==Qe)&&(n.stencilFunc(Zt,ke,Qe),gt=Zt,dt=ke,it=Qe)},setOp:function(Zt,ke,Qe){(et!==Zt||yt!==ke||Bt!==Qe)&&(n.stencilOp(Zt,ke,Qe),et=Zt,yt=ke,Bt=Qe)},setLocked:function(Zt){V=Zt},setClear:function(Zt){le!==Zt&&(n.clearStencil(Zt),le=Zt)},reset:function(){V=!1,ot=null,gt=null,dt=null,it=null,et=null,yt=null,Bt=null,le=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,M=null,b=null,v=null,T=null,S=null,w=new xt(0,0,0),C=0,x=!1,y=null,A=null,E=null,I=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(L)[1]),O=k>=1):L.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),O=k>=2);let z=null,W={},K=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),at=new Ue().fromArray(K),St=new Ue().fromArray(Q);function ht(V,ot,gt,dt){let it=new Uint8Array(4),et=n.createTexture();n.bindTexture(V,et),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let yt=0;yt<gt;yt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,it):n.texImage2D(ot+yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,it);return et}let H={};H[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(n.DEPTH_TEST),o.setFunc(_s),Ut(!1),At(Lh),tt(n.CULL_FACE),Ot(wi);function tt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function ft(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function mt(V,ot){return u[V]!==ot?(n.bindFramebuffer(V,ot),u[V]=ot,V===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ot),V===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ot),!0):!1}function Y(V,ot){let gt=p,dt=!1;if(V){gt=d.get(ot),gt===void 0&&(gt=[],d.set(ot,gt));let it=V.textures;if(gt.length!==it.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,yt=it.length;et<yt;et++)gt[et]=n.COLOR_ATTACHMENT0+et;gt.length=it.length,dt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,dt=!0);dt&&n.drawBuffers(gt)}function rt(V){return _!==V?(n.useProgram(V),_=V,!0):!1}let bt={[ki]:n.FUNC_ADD,[Td]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};bt[Ad]=n.MIN,bt[Cd]=n.MAX;let U={[Rd]:n.ZERO,[Pd]:n.ONE,[Id]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Nd]:n.DST_COLOR,[Ld]:n.DST_ALPHA,[Dd]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[Fd]:n.ONE_MINUS_DST_COLOR,[Ud]:n.ONE_MINUS_DST_ALPHA,[Bd]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[zd]:n.CONSTANT_ALPHA,[Vd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ot(V,ot,gt,dt,it,et,yt,Bt,le,Zt){if(V===wi){g===!0&&(ft(n.BLEND),g=!1);return}if(g===!1&&(tt(n.BLEND),g=!0),V!==wd){if(V!==m||Zt!==x){if((f!==ki||v!==ki)&&(n.blendEquation(n.FUNC_ADD),f=ki,v=ki),Zt)switch(V){case gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFunc(n.ONE,n.ONE);break;case Nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,b=null,T=null,S=null,w.set(0,0,0),C=0,m=V,x=Zt}return}it=it||ot,et=et||gt,yt=yt||dt,(ot!==f||it!==v)&&(n.blendEquationSeparate(bt[ot],bt[it]),f=ot,v=it),(gt!==M||dt!==b||et!==T||yt!==S)&&(n.blendFuncSeparate(U[gt],U[dt],U[et],U[yt]),M=gt,b=dt,T=et,S=yt),(Bt.equals(w)===!1||le!==C)&&(n.blendColor(Bt.r,Bt.g,Bt.b,le),w.copy(Bt),C=le),m=V,x=!1}function Et(V,ot){V.side===vn?ft(n.CULL_FACE):tt(n.CULL_FACE);let gt=V.side===dn;ot&&(gt=!gt),Ut(gt),V.blending===gs&&V.transparent===!1?Ot(wi):Ot(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let dt=V.stencilWrite;a.setTest(dt),dt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),It(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(V){y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),y=V)}function At(V){V!==Md?(tt(n.CULL_FACE),V!==A&&(V===Lh?n.cullFace(n.BACK):V===bd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),A=V}function ie(V){V!==E&&(O&&n.lineWidth(V),E=V)}function It(V,ot,gt){V?(tt(n.POLYGON_OFFSET_FILL),(I!==ot||D!==gt)&&(n.polygonOffset(ot,gt),I=ot,D=gt)):ft(n.POLYGON_OFFSET_FILL)}function Jt(V){V?tt(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function re(V){V===void 0&&(V=n.TEXTURE0+F-1),z!==V&&(n.activeTexture(V),z=V)}function oe(V,ot,gt){gt===void 0&&(z===null?gt=n.TEXTURE0+F-1:gt=z);let dt=W[gt];dt===void 0&&(dt={type:void 0,texture:void 0},W[gt]=dt),(dt.type!==V||dt.texture!==ot)&&(z!==gt&&(n.activeTexture(gt),z=gt),n.bindTexture(V,ot||H[V]),dt.type=V,dt.texture=ot)}function N(){let V=W[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(V){at.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),at.copy(V))}function Pt(V){St.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),St.copy(V))}function Tt(V,ot){let gt=c.get(ot);gt===void 0&&(gt=new WeakMap,c.set(ot,gt));let dt=gt.get(V);dt===void 0&&(dt=n.getUniformBlockIndex(ot,V.name),gt.set(V,dt))}function ut(V,ot){let dt=c.get(ot).get(V);l.get(ot)!==dt&&(n.uniformBlockBinding(ot,dt,V.__bindingPointIndex),l.set(ot,dt))}function zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,W={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,M=null,b=null,v=null,T=null,S=null,w=new xt(0,0,0),C=0,x=!1,y=null,A=null,E=null,I=null,D=null,at.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:ft,bindFramebuffer:mt,drawBuffers:Y,useProgram:rt,setBlending:Ot,setMaterial:Et,setFlipSided:Ut,setCullFace:At,setLineWidth:ie,setPolygonOffset:It,setScissorTest:Jt,activeTexture:re,bindTexture:oe,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:$,texImage2D:qt,texImage3D:q,updateUBOMapping:Tt,uniformBlockBinding:ut,texStorage2D:vt,texStorage3D:Xt,texSubImage2D:nt,texSubImage3D:lt,compressedTexSubImage2D:st,compressedTexSubImage3D:Yt,scissor:ct,viewport:Pt,reset:zt}}function qy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Kt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,R){return p?new OffscreenCanvas(N,R):no("canvas")}function g(N,R,$){let nt=1,lt=oe(N);if((lt.width>$||lt.height>$)&&(nt=$/Math.max(lt.width,lt.height)),nt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let st=Math.floor(nt*lt.width),Yt=Math.floor(nt*lt.height);u===void 0&&(u=_(st,Yt));let vt=R?_(st,Yt):u;return vt.width=st,vt.height=Yt,vt.getContext("2d").drawImage(N,0,0,st,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+st+"x"+Yt+")."),vt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),N;return N}function m(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,R,$,nt,lt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let st=R;if(R===n.RED&&($===n.FLOAT&&(st=n.R32F),$===n.HALF_FLOAT&&(st=n.R16F),$===n.UNSIGNED_BYTE&&(st=n.R8)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.R8UI),$===n.UNSIGNED_SHORT&&(st=n.R16UI),$===n.UNSIGNED_INT&&(st=n.R32UI),$===n.BYTE&&(st=n.R8I),$===n.SHORT&&(st=n.R16I),$===n.INT&&(st=n.R32I)),R===n.RG&&($===n.FLOAT&&(st=n.RG32F),$===n.HALF_FLOAT&&(st=n.RG16F),$===n.UNSIGNED_BYTE&&(st=n.RG8)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RG8UI),$===n.UNSIGNED_SHORT&&(st=n.RG16UI),$===n.UNSIGNED_INT&&(st=n.RG32UI),$===n.BYTE&&(st=n.RG8I),$===n.SHORT&&(st=n.RG16I),$===n.INT&&(st=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RGB8UI),$===n.UNSIGNED_SHORT&&(st=n.RGB16UI),$===n.UNSIGNED_INT&&(st=n.RGB32UI),$===n.BYTE&&(st=n.RGB8I),$===n.SHORT&&(st=n.RGB16I),$===n.INT&&(st=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(st=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(st=n.RGBA16UI),$===n.UNSIGNED_INT&&(st=n.RGBA32UI),$===n.BYTE&&(st=n.RGBA8I),$===n.SHORT&&(st=n.RGBA16I),$===n.INT&&(st=n.RGBA32I)),R===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(st=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(st=n.R11F_G11F_B10F)),R===n.RGBA){let Yt=lt?to:xe.getTransfer(nt);$===n.FLOAT&&(st=n.RGBA32F),$===n.HALF_FLOAT&&(st=n.RGBA16F),$===n.UNSIGNED_BYTE&&(st=Yt===be?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function v(N,R){let $;return N?R===null||R===ci||R===br?$=n.DEPTH24_STENCIL8:R===ei?$=n.DEPTH32F_STENCIL8:R===vr&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ci||R===br?$=n.DEPTH_COMPONENT24:R===ei?$=n.DEPTH_COMPONENT32F:R===vr&&($=n.DEPTH_COMPONENT16),$}function T(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==xn&&N.minFilter!==Rn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){let R=N.target;R.removeEventListener("dispose",S),C(R),R.isVideoTexture&&h.delete(R)}function w(N){let R=N.target;R.removeEventListener("dispose",w),y(R)}function C(N){let R=i.get(N);if(R.__webglInit===void 0)return;let $=N.source,nt=d.get($);if(nt){let lt=nt[R.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&x(N),Object.keys(nt).length===0&&d.delete($)}i.remove(N)}function x(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let $=N.source,nt=d.get($);delete nt[R.__cacheKey],o.memory.textures--}function y(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(R.__webglFramebuffer[nt]))for(let lt=0;lt<R.__webglFramebuffer[nt].length;lt++)n.deleteFramebuffer(R.__webglFramebuffer[nt][lt]);else n.deleteFramebuffer(R.__webglFramebuffer[nt]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[nt])}else{if(Array.isArray(R.__webglFramebuffer))for(let nt=0;nt<R.__webglFramebuffer.length;nt++)n.deleteFramebuffer(R.__webglFramebuffer[nt]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let nt=0;nt<R.__webglColorRenderbuffer.length;nt++)R.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[nt]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let $=N.textures;for(let nt=0,lt=$.length;nt<lt;nt++){let st=i.get($[nt]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove($[nt])}i.remove(N)}let A=0;function E(){A=0}function I(){let N=A;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),A+=1,N}function D(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function F(N,R){let $=i.get(N);if(N.isVideoTexture&&Jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let nt=N.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H($,N,R);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function O(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){H($,N,R);return}e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function k(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){H($,N,R);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function L(N,R){let $=i.get(N);if(N.version>0&&$.__version!==N.version){tt($,N,R);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}let z={[Ua]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},W={[xn]:n.NEAREST,[$d]:n.NEAREST_MIPMAP_NEAREST,[Eo]:n.NEAREST_MIPMAP_LINEAR,[Rn]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[ai]:n.LINEAR_MIPMAP_LINEAR},K={[ef]:n.NEVER,[cf]:n.ALWAYS,[nf]:n.LESS,[Xh]:n.LEQUAL,[sf]:n.EQUAL,[af]:n.GEQUAL,[rf]:n.GREATER,[of]:n.NOTEQUAL};function Q(N,R){if(R.type===ei&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===Rn||R.magFilter===mc||R.magFilter===Eo||R.magFilter===ai||R.minFilter===Rn||R.minFilter===mc||R.minFilter===Eo||R.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,z[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,z[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,z[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,W[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,W[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,K[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==Eo&&R.minFilter!==ai||R.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function at(N,R){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));let nt=R.source,lt=d.get(nt);lt===void 0&&(lt={},d.set(nt,lt));let st=D(R);if(st!==N.__cacheKey){lt[st]===void 0&&(lt[st]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),lt[st].usedTimes++;let Yt=lt[N.__cacheKey];Yt!==void 0&&(lt[N.__cacheKey].usedTimes--,Yt.usedTimes===0&&x(R)),N.__cacheKey=st,N.__webglTexture=lt[st].texture}return $}function St(N,R,$){return Math.floor(Math.floor(N/$)/R)}function ht(N,R,$,nt){let st=N.updateRanges;if(st.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,$,nt,R.data);else{st.sort((q,ct)=>q.start-ct.start);let Yt=0;for(let q=1;q<st.length;q++){let ct=st[Yt],Pt=st[q],Tt=ct.start+ct.count,ut=St(Pt.start,R.width,4),zt=St(ct.start,R.width,4);Pt.start<=Tt+1&&ut===zt&&St(Pt.start+Pt.count-1,R.width,4)===ut?ct.count=Math.max(ct.count,Pt.start+Pt.count-ct.start):(++Yt,st[Yt]=Pt)}st.length=Yt+1;let vt=n.getParameter(n.UNPACK_ROW_LENGTH),Xt=n.getParameter(n.UNPACK_SKIP_PIXELS),qt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let q=0,ct=st.length;q<ct;q++){let Pt=st[q],Tt=Math.floor(Pt.start/4),ut=Math.ceil(Pt.count/4),zt=Tt%R.width,V=Math.floor(Tt/R.width),ot=ut,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,zt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,zt,V,ot,gt,$,nt,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,vt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(n.UNPACK_SKIP_ROWS,qt)}}function H(N,R,$){let nt=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(nt=n.TEXTURE_3D);let lt=at(N,R),st=R.source;e.bindTexture(nt,N.__webglTexture,n.TEXTURE0+$);let Yt=i.get(st);if(st.version!==Yt.__version||lt===!0){e.activeTexture(n.TEXTURE0+$);let vt=xe.getPrimaries(xe.workingColorSpace),Xt=R.colorSpace===Ei?null:xe.getPrimaries(R.colorSpace),qt=R.colorSpace===Ei||vt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let q=g(R.image,!1,s.maxTextureSize);q=re(R,q);let ct=r.convert(R.format,R.colorSpace),Pt=r.convert(R.type),Tt=b(R.internalFormat,ct,Pt,R.colorSpace,R.isVideoTexture);Q(nt,R);let ut,zt=R.mipmaps,V=R.isVideoTexture!==!0,ot=Yt.__version===void 0||lt===!0,gt=st.dataReady,dt=T(R,q);if(R.isDepthTexture)Tt=v(R.format===Sr,R.type),ot&&(V?e.texStorage2D(n.TEXTURE_2D,1,Tt,q.width,q.height):e.texImage2D(n.TEXTURE_2D,0,Tt,q.width,q.height,0,ct,Pt,null));else if(R.isDataTexture)if(zt.length>0){V&&ot&&e.texStorage2D(n.TEXTURE_2D,dt,Tt,zt[0].width,zt[0].height);for(let it=0,et=zt.length;it<et;it++)ut=zt[it],V?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,ct,Pt,ut.data):e.texImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,ct,Pt,ut.data);R.generateMipmaps=!1}else V?(ot&&e.texStorage2D(n.TEXTURE_2D,dt,Tt,q.width,q.height),gt&&ht(R,q,ct,Pt)):e.texImage2D(n.TEXTURE_2D,0,Tt,q.width,q.height,0,ct,Pt,q.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Tt,zt[0].width,zt[0].height,q.depth);for(let it=0,et=zt.length;it<et;it++)if(ut=zt[it],R.format!==Hn)if(ct!==null)if(V){if(gt)if(R.layerUpdates.size>0){let yt=Qh(ut.width,ut.height,R.format,R.type);for(let Bt of R.layerUpdates){let le=ut.data.subarray(Bt*yt/ut.data.BYTES_PER_ELEMENT,(Bt+1)*yt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Bt,ut.width,ut.height,1,ct,le)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,q.depth,ct,ut.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,Tt,ut.width,ut.height,q.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,ut.width,ut.height,q.depth,ct,Pt,ut.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,Tt,ut.width,ut.height,q.depth,0,ct,Pt,ut.data)}else{V&&ot&&e.texStorage2D(n.TEXTURE_2D,dt,Tt,zt[0].width,zt[0].height);for(let it=0,et=zt.length;it<et;it++)ut=zt[it],R.format!==Hn?ct!==null?V?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,ct,ut.data):e.compressedTexImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ut.width,ut.height,ct,Pt,ut.data):e.texImage2D(n.TEXTURE_2D,it,Tt,ut.width,ut.height,0,ct,Pt,ut.data)}else if(R.isDataArrayTexture)if(V){if(ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,Tt,q.width,q.height,q.depth),gt)if(R.layerUpdates.size>0){let it=Qh(q.width,q.height,R.format,R.type);for(let et of R.layerUpdates){let yt=q.data.subarray(et*it/q.data.BYTES_PER_ELEMENT,(et+1)*it/q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,q.width,q.height,1,ct,Pt,yt)}R.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,ct,Pt,q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Tt,q.width,q.height,q.depth,0,ct,Pt,q.data);else if(R.isData3DTexture)V?(ot&&e.texStorage3D(n.TEXTURE_3D,dt,Tt,q.width,q.height,q.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,ct,Pt,q.data)):e.texImage3D(n.TEXTURE_3D,0,Tt,q.width,q.height,q.depth,0,ct,Pt,q.data);else if(R.isFramebufferTexture){if(ot)if(V)e.texStorage2D(n.TEXTURE_2D,dt,Tt,q.width,q.height);else{let it=q.width,et=q.height;for(let yt=0;yt<dt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Tt,it,et,0,ct,Pt,null),it>>=1,et>>=1}}else if(zt.length>0){if(V&&ot){let it=oe(zt[0]);e.texStorage2D(n.TEXTURE_2D,dt,Tt,it.width,it.height)}for(let it=0,et=zt.length;it<et;it++)ut=zt[it],V?gt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,ct,Pt,ut):e.texImage2D(n.TEXTURE_2D,it,Tt,ct,Pt,ut);R.generateMipmaps=!1}else if(V){if(ot){let it=oe(q);e.texStorage2D(n.TEXTURE_2D,dt,Tt,it.width,it.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct,Pt,q)}else e.texImage2D(n.TEXTURE_2D,0,Tt,ct,Pt,q);m(R)&&f(nt),Yt.__version=st.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function tt(N,R,$){if(R.image.length!==6)return;let nt=at(N,R),lt=R.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+$);let st=i.get(lt);if(lt.version!==st.__version||nt===!0){e.activeTexture(n.TEXTURE0+$);let Yt=xe.getPrimaries(xe.workingColorSpace),vt=R.colorSpace===Ei?null:xe.getPrimaries(R.colorSpace),Xt=R.colorSpace===Ei||Yt===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let qt=R.isCompressedTexture||R.image[0].isCompressedTexture,q=R.image[0]&&R.image[0].isDataTexture,ct=[];for(let et=0;et<6;et++)!qt&&!q?ct[et]=g(R.image[et],!0,s.maxCubemapSize):ct[et]=q?R.image[et].image:R.image[et],ct[et]=re(R,ct[et]);let Pt=ct[0],Tt=r.convert(R.format,R.colorSpace),ut=r.convert(R.type),zt=b(R.internalFormat,Tt,ut,R.colorSpace),V=R.isVideoTexture!==!0,ot=st.__version===void 0||nt===!0,gt=lt.dataReady,dt=T(R,Pt);Q(n.TEXTURE_CUBE_MAP,R);let it;if(qt){V&&ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,zt,Pt.width,Pt.height);for(let et=0;et<6;et++){it=ct[et].mipmaps;for(let yt=0;yt<it.length;yt++){let Bt=it[yt];R.format!==Hn?Tt!==null?V?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,Bt.width,Bt.height,Tt,Bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,zt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,0,0,Bt.width,Bt.height,Tt,ut,Bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt,zt,Bt.width,Bt.height,0,Tt,ut,Bt.data)}}}else{if(it=R.mipmaps,V&&ot){it.length>0&&dt++;let et=oe(ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,dt,zt,et.width,et.height)}for(let et=0;et<6;et++)if(q){V?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ct[et].width,ct[et].height,Tt,ut,ct[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,zt,ct[et].width,ct[et].height,0,Tt,ut,ct[et].data);for(let yt=0;yt<it.length;yt++){let le=it[yt].image[et].image;V?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,le.width,le.height,Tt,ut,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,zt,le.width,le.height,0,Tt,ut,le.data)}}else{V?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt,ut,ct[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,zt,Tt,ut,ct[et]);for(let yt=0;yt<it.length;yt++){let Bt=it[yt];V?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,0,0,Tt,ut,Bt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,yt+1,zt,Tt,ut,Bt.image[et])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),st.__version=lt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function ft(N,R,$,nt,lt,st){let Yt=r.convert($.format,$.colorSpace),vt=r.convert($.type),Xt=b($.internalFormat,Yt,vt,$.colorSpace),qt=i.get(R),q=i.get($);if(q.__renderTarget=R,!qt.__hasExternalTextures){let ct=Math.max(1,R.width>>st),Pt=Math.max(1,R.height>>st);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,Xt,ct,Pt,R.depth,0,Yt,vt,null):e.texImage2D(lt,st,Xt,ct,Pt,0,Yt,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),It(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,lt,q.__webglTexture,0,ie(R)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,lt,q.__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(N,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let nt=R.depthTexture,lt=nt&&nt.isDepthTexture?nt.type:null,st=v(R.stencilBuffer,lt),Yt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=ie(R);It(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,st,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,st,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,st,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Yt,n.RENDERBUFFER,N)}else{let nt=R.textures;for(let lt=0;lt<nt.length;lt++){let st=nt[lt],Yt=r.convert(st.format,st.colorSpace),vt=r.convert(st.type),Xt=b(st.internalFormat,Yt,vt,st.colorSpace),qt=ie(R);$&&It(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt,Xt,R.width,R.height):It(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt,Xt,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Y(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=i.get(R.depthTexture);nt.__renderTarget=R,(!nt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let lt=nt.__webglTexture,st=ie(R);if(R.depthTexture.format===cr)It(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,lt,0);else if(R.depthTexture.format===Sr)It(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0,st):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function rt(N){let R=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let nt=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),nt){let lt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,nt.removeEventListener("dispose",lt)};nt.addEventListener("dispose",lt),R.__depthDisposeCallback=lt}R.__boundDepthTexture=nt}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let nt=N.texture.mipmaps;nt&&nt.length>0?Y(R.__webglFramebuffer[0],N):Y(R.__webglFramebuffer,N)}else if($){R.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[nt]),R.__webglDepthbuffer[nt]===void 0)R.__webglDepthbuffer[nt]=n.createRenderbuffer(),mt(R.__webglDepthbuffer[nt],N,!1);else{let lt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer[nt];n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,st)}}else{let nt=N.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),mt(R.__webglDepthbuffer,N,!1);else{let lt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,lt,n.RENDERBUFFER,st)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(N,R,$){let nt=i.get(N);R!==void 0&&ft(nt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&rt(N)}function U(N){let R=N.texture,$=i.get(N),nt=i.get(R);N.addEventListener("dispose",w);let lt=N.textures,st=N.isWebGLCubeRenderTarget===!0,Yt=lt.length>1;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=R.version,o.memory.textures++),st){$.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer[vt]=[];for(let Xt=0;Xt<R.mipmaps.length;Xt++)$.__webglFramebuffer[vt][Xt]=n.createFramebuffer()}else $.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){$.__webglFramebuffer=[];for(let vt=0;vt<R.mipmaps.length;vt++)$.__webglFramebuffer[vt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Yt)for(let vt=0,Xt=lt.length;vt<Xt;vt++){let qt=i.get(lt[vt]);qt.__webglTexture===void 0&&(qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&It(N)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let vt=0;vt<lt.length;vt++){let Xt=lt[vt];$.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[vt]);let qt=r.convert(Xt.format,Xt.colorSpace),q=r.convert(Xt.type),ct=b(Xt.internalFormat,qt,q,Xt.colorSpace,N.isXRRenderTarget===!0),Pt=ie(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,ct,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,$.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),mt($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),Q(n.TEXTURE_CUBE_MAP,R);for(let vt=0;vt<6;vt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Xt=0;Xt<R.mipmaps.length;Xt++)ft($.__webglFramebuffer[vt][Xt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Xt);else ft($.__webglFramebuffer[vt],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(R)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let vt=0,Xt=lt.length;vt<Xt;vt++){let qt=lt[vt],q=i.get(qt),ct=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ct=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,q.__webglTexture),Q(ct,qt),ft($.__webglFramebuffer,N,qt,n.COLOR_ATTACHMENT0+vt,ct,0),m(qt)&&f(ct)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(vt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),Q(vt,R),R.mipmaps&&R.mipmaps.length>0)for(let Xt=0;Xt<R.mipmaps.length;Xt++)ft($.__webglFramebuffer[Xt],N,R,n.COLOR_ATTACHMENT0,vt,Xt);else ft($.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,vt,0);m(R)&&f(vt),e.unbindTexture()}N.depthBuffer&&rt(N)}function Ot(N){let R=N.textures;for(let $=0,nt=R.length;$<nt;$++){let lt=R[$];if(m(lt)){let st=M(N),Yt=i.get(lt).__webglTexture;e.bindTexture(st,Yt),f(st),e.unbindTexture()}}}let Et=[],Ut=[];function At(N){if(N.samples>0){if(It(N)===!1){let R=N.textures,$=N.width,nt=N.height,lt=n.COLOR_BUFFER_BIT,st=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Yt=i.get(N),vt=R.length>1;if(vt)for(let qt=0;qt<R.length;qt++)e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer);let Xt=N.texture.mipmaps;Xt&&Xt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let qt=0;qt<R.length;qt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[qt]);let q=i.get(R[qt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,q,0)}n.blitFramebuffer(0,0,$,nt,0,0,$,nt,lt,n.NEAREST),l===!0&&(Et.length=0,Ut.length=0,Et.push(n.COLOR_ATTACHMENT0+qt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Et.push(st),Ut.push(st),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ut)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let qt=0;qt<R.length;qt++){e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.RENDERBUFFER,Yt.__webglColorRenderbuffer[qt]);let q=i.get(R[qt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qt,n.TEXTURE_2D,q,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function ie(N){return Math.min(s.maxSamples,N.samples)}function It(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Jt(N){let R=o.render.frame;h.get(N)!==R&&(h.set(N,R),N.update())}function re(N,R){let $=N.colorSpace,nt=N.format,lt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==xs&&$!==Ei&&(xe.getTransfer($)===be?(nt!==Hn||lt!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),R}function oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=E,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=k,this.setTextureCube=L,this.rebindTextures=bt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=It}function Yy(n,t){function e(i,s=Ei){let r,o=xe.getTransfer(s);if(i===ti)return n.UNSIGNED_BYTE;if(i===_c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===kh)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===gc)return n.INT;if(i===ci)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Mr)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Gh)return n.RGB;if(i===Hn)return n.RGBA;if(i===cr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===wr)return n.RED;if(i===yc)return n.RED_INTEGER;if(i===Wh)return n.RG;if(i===vc)return n.RG_INTEGER;if(i===Mc)return n.RGBA_INTEGER;if(i===Ao||i===Co||i===Ro||i===Po)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bc||i===Sc||i===wc||i===Tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ec||i===Ac||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ec||i===Ac)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Rc||i===Pc||i===Ic||i===Dc||i===Lc||i===Uc||i===Nc||i===Fc||i===Oc||i===Bc||i===kc||i===zc||i===Vc||i===Hc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hc)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qc||i===Yc||i===Kc||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===qc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ky=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zy=`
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

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:Ky,fragmentShader:Zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends si{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,_=null,g=typeof XRWebGLBinding<"u",m=new du,f={},M=e.getContextAttributes(),b=null,v=null,T=[],S=[],w=new Kt,C=null,x=new rn;x.viewport=new Ue;let y=new rn;y.viewport=new Ue;let A=[x,y],E=new sc,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let tt=T[H];return tt===void 0&&(tt=new fr,T[H]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(H){let tt=T[H];return tt===void 0&&(tt=new fr,T[H]=tt),tt.getGripSpace()},this.getHand=function(H){let tt=T[H];return tt===void 0&&(tt=new fr,T[H]=tt),tt.getHandSpace()};function F(H){let tt=S.indexOf(H.inputSource);if(tt===-1)return;let ft=T[tt];ft!==void 0&&(ft.update(H.inputSource,H.frame,c||o),ft.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let H=0;H<T.length;H++){let tt=S[H];tt!==null&&(S[H]=null,T[H].disconnect(tt))}I=null,D=null,m.reset();for(let H in f)delete f[H];t.setRenderTarget(b),p=null,d=null,u=null,s=null,v=null,ht.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,mt=null,Y=null;M.depth&&(Y=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=M.stencil?Sr:cr,mt=M.stencil?br:ci);let rt={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new un(d.textureWidth,d.textureHeight,{format:Hn,type:ti,depthTexture:new bs(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new un(p.framebufferWidth,p.framebufferHeight,{format:Hn,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(H){for(let tt=0;tt<H.removed.length;tt++){let ft=H.removed[tt],mt=S.indexOf(ft);mt>=0&&(S[mt]=null,T[mt].disconnect(ft))}for(let tt=0;tt<H.added.length;tt++){let ft=H.added[tt],mt=S.indexOf(ft);if(mt===-1){for(let rt=0;rt<T.length;rt++)if(rt>=S.length){S.push(ft),mt=rt;break}else if(S[rt]===null){S[rt]=ft,mt=rt;break}if(mt===-1)break}let Y=T[mt];Y&&Y.connect(ft)}}let L=new B,z=new B;function W(H,tt,ft){L.setFromMatrixPosition(tt.matrixWorld),z.setFromMatrixPosition(ft.matrixWorld);let mt=L.distanceTo(z),Y=tt.projectionMatrix.elements,rt=ft.projectionMatrix.elements,bt=Y[14]/(Y[10]-1),U=Y[14]/(Y[10]+1),Ot=(Y[9]+1)/Y[5],Et=(Y[9]-1)/Y[5],Ut=(Y[8]-1)/Y[0],At=(rt[8]+1)/rt[0],ie=bt*Ut,It=bt*At,Jt=mt/(-Ut+At),re=Jt*-Ut;if(tt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(re),H.translateZ(Jt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Y[10]===-1)H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let oe=bt+Jt,N=U+Jt,R=ie-re,$=It+(mt-re),nt=Ot*U/N*oe,lt=Et*U/N*oe;H.projectionMatrix.makePerspective(R,$,nt,lt,oe,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function K(H,tt){tt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(tt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let tt=H.near,ft=H.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(ft=m.depthFar)),E.near=y.near=x.near=tt,E.far=y.far=x.far=ft,(I!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,D=E.far),E.layers.mask=H.layers.mask|6,x.layers.mask=E.layers.mask&3,y.layers.mask=E.layers.mask&5;let mt=H.parent,Y=E.cameras;K(E,mt);for(let rt=0;rt<Y.length;rt++)K(Y[rt],mt);Y.length===2?W(E,x,y):E.projectionMatrix.copy(x.projectionMatrix),Q(H,E,mt)};function Q(H,tt,ft){ft===null?H.matrix.copy(tt.matrixWorld):(H.matrix.copy(ft.matrixWorld),H.matrix.invert(),H.matrix.multiply(tt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(tt.projectionMatrix),H.projectionMatrixInverse.copy(tt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=lr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(H){return f[H]};let at=null;function St(H,tt){if(h=tt.getViewerPose(c||o),_=tt,h!==null){let ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let mt=!1;ft.length!==E.cameras.length&&(E.cameras.length=0,mt=!0);for(let U=0;U<ft.length;U++){let Ot=ft[U],Et=null;if(p!==null)Et=p.getViewport(Ot);else{let At=u.getViewSubImage(d,Ot);Et=At.viewport,U===0&&(t.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(v))}let Ut=A[U];Ut===void 0&&(Ut=new rn,Ut.layers.enable(U),Ut.viewport=new Ue,A[U]=Ut),Ut.matrix.fromArray(Ot.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Ot.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(Et.x,Et.y,Et.width,Et.height),U===0&&(E.matrix.copy(Ut.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),mt===!0&&E.cameras.push(Ut)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let U=u.getDepthInformation(ft[0]);U&&U.isValid&&U.texture&&m.init(U,s.renderState)}if(Y&&Y.includes("camera-access")&&g){t.state.unbindTexture(),u=i.getBinding();for(let U=0;U<ft.length;U++){let Ot=ft[U].camera;if(Ot){let Et=f[Ot];Et||(Et=new ho,f[Ot]=Et);let Ut=u.getCameraImage(Ot);Et.sourceTexture=Ut}}}}for(let ft=0;ft<T.length;ft++){let mt=S[ft],Y=T[ft];mt!==null&&Y!==void 0&&Y.update(mt,tt,c||o)}at&&at(H,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),_=null}let ht=new Of;ht.setAnimationLoop(St),this.setAnimationLoop=function(H){at=H},this.dispose=function(){}}},Rs=new kn,Jy=new ue;function $y(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Zh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,M,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),_(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===dn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===dn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=t.get(f),b=M.envMap,v=M.envMapRotation;b&&(m.envMap.value=b,Rs.copy(v),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let v=b.program;i.uniformBlockBinding(M,v)}function c(M,b){let v=s[M.id];v===void 0&&(_(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",m));let T=b.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(d(M),r[M.id]=S)}function h(M){let b=u();M.__bindingPointIndex=b;let v=n.createBuffer(),T=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,v),v}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],v=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let S=0,w=v.length;S<w;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let x=0,y=C.length;x<y;x++){let A=C[x];if(p(A,S,x,T)===!0){let E=A.__offset,I=Array.isArray(A.value)?A.value:[A.value],D=0;for(let F=0;F<I.length;F++){let O=I[F],k=g(O);typeof O=="number"||typeof O=="boolean"?(A.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,E+D,A.__data)):O.isMatrix3?(A.__data[0]=O.elements[0],A.__data[1]=O.elements[1],A.__data[2]=O.elements[2],A.__data[3]=0,A.__data[4]=O.elements[3],A.__data[5]=O.elements[4],A.__data[6]=O.elements[5],A.__data[7]=0,A.__data[8]=O.elements[6],A.__data[9]=O.elements[7],A.__data[10]=O.elements[8],A.__data[11]=0):(O.toArray(A.__data,D),D+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,b,v,T){let S=M.value,w=b+"_"+v;if(T[w]===void 0)return typeof S=="number"||typeof S=="boolean"?T[w]=S:T[w]=S.clone(),!0;{let C=T[w];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return T[w]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function _(M){let b=M.uniforms,v=0,T=16;for(let w=0,C=b.length;w<C;w++){let x=Array.isArray(b[w])?b[w]:[b[w]];for(let y=0,A=x.length;y<A;y++){let E=x[y],I=Array.isArray(E.value)?E.value:[E.value];for(let D=0,F=I.length;D<F;D++){let O=I[D],k=g(O),L=v%T,z=L%k.boundary,W=L+z;v+=z,W!==0&&T-W<k.storage&&(v+=T-W),E.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=k.storage}}}let S=v%T;return S>0&&(v+=T-S),M.__size=v,M.__cache={},this}function g(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var el=class{constructor(t={}){let{canvas:e=lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,M=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=tn;let S=0,w=0,C=null,x=-1,y=null,A=new Ue,E=new Ue,I=null,D=new xt(0),F=0,O=e.width,k=e.height,L=1,z=null,W=null,K=new Ue(0,0,O,k),Q=new Ue(0,0,O,k),at=!1,St=new Vi,ht=!1,H=!1,tt=new ue,ft=new B,mt=new Ue,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function bt(){return C===null?L:1}let U=i;function Ot(P,X){return e.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",it,!1),U===null){let X="webgl2";if(U=Ot(X,P),U===null)throw Ot(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Et,Ut,At,ie,It,Jt,re,oe,N,R,$,nt,lt,st,Yt,vt,Xt,qt,q,ct,Pt,Tt,ut,zt;function V(){Et=new gx(U),Et.init(),Tt=new Yy(U,Et),Ut=new lx(U,Et,t,Tt),At=new Xy(U,Et),Ut.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),ie=new yx(U),It=new Dy,Jt=new qy(U,Et,At,It,Ut,Tt,ie),re=new ux(v),oe=new mx(v),N=new T0(U),ut=new ax(U,N),R=new _x(U,N,ie,ut),$=new Mx(U,R,N,ie),q=new vx(U,Ut,Jt),vt=new hx(It),nt=new Iy(v,re,oe,Et,Ut,ut,vt),lt=new $y(v,It),st=new Uy,Yt=new zy(Et),qt=new ox(v,re,oe,At,$,p,l),Xt=new Gy(v,$,Ut),zt=new jy(U,ie,Ut,At),ct=new cx(U,Et,ie),Pt=new xx(U,Et,ie),ie.programs=nt.programs,v.capabilities=Ut,v.extensions=Et,v.properties=It,v.renderLists=st,v.shadowMap=Xt,v.state=At,v.info=ie}V();let ot=new fu(v,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let P=Et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(P){P!==void 0&&(L=P,this.setSize(O,k,!1))},this.getSize=function(P){return P.set(O,k)},this.setSize=function(P,X,j=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,k=X,e.width=Math.floor(P*L),e.height=Math.floor(X*L),j===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(O*L,k*L).floor()},this.setDrawingBufferSize=function(P,X,j){O=P,k=X,L=j,e.width=Math.floor(P*j),e.height=Math.floor(X*j),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(K)},this.setViewport=function(P,X,j,Z){P.isVector4?K.set(P.x,P.y,P.z,P.w):K.set(P,X,j,Z),At.viewport(A.copy(K).multiplyScalar(L).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,X,j,Z){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,j,Z),At.scissor(E.copy(Q).multiplyScalar(L).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(P){At.setScissorTest(at=P)},this.setOpaqueSort=function(P){z=P},this.setTransparentSort=function(P){W=P},this.getClearColor=function(P){return P.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,j=!0){let Z=0;if(P){let G=!1;if(C!==null){let pt=C.texture.format;G=pt===Mc||pt===vc||pt===yc}if(G){let pt=C.texture.type,_t=pt===ti||pt===ci||pt===vr||pt===br||pt===_c||pt===xc,Nt=qt.getClearColor(),wt=qt.getClearAlpha(),Wt=Nt.r,Qt=Nt.g,jt=Nt.b;_t?(_[0]=Wt,_[1]=Qt,_[2]=jt,_[3]=wt,U.clearBufferuiv(U.COLOR,0,_)):(g[0]=Wt,g[1]=Qt,g[2]=jt,g[3]=wt,U.clearBufferiv(U.COLOR,0,g))}else Z|=U.COLOR_BUFFER_BIT}X&&(Z|=U.DEPTH_BUFFER_BIT),j&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",it,!1),qt.dispose(),st.dispose(),Yt.dispose(),It.dispose(),re.dispose(),oe.dispose(),$.dispose(),ut.dispose(),zt.dispose(),nt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Qe),ot.removeEventListener("sessionend",Gs),Ie.stop()};function gt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=ie.autoReset,X=Xt.enabled,j=Xt.autoUpdate,Z=Xt.needsUpdate,G=Xt.type;V(),ie.autoReset=P,Xt.enabled=X,Xt.autoUpdate=j,Xt.needsUpdate=Z,Xt.type=G}function it(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function et(P){let X=P.target;X.removeEventListener("dispose",et),yt(X)}function yt(P){Bt(P),It.remove(P)}function Bt(P){let X=It.get(P).programs;X!==void 0&&(X.forEach(function(j){nt.releaseProgram(j)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,j,Z,G,pt){X===null&&(X=Y);let _t=G.isMesh&&G.matrixWorld.determinant()<0,Nt=Ae(P,X,j,Z,G);At.setMaterial(Z,_t);let wt=j.index,Wt=1;if(Z.wireframe===!0){if(wt=R.getWireframeAttribute(j),wt===void 0)return;Wt=2}let Qt=j.drawRange,jt=j.attributes.position,fe=Qt.start*Wt,Se=(Qt.start+Qt.count)*Wt;pt!==null&&(fe=Math.max(fe,pt.start*Wt),Se=Math.min(Se,(pt.start+pt.count)*Wt)),wt!==null?(fe=Math.max(fe,0),Se=Math.min(Se,wt.count)):jt!=null&&(fe=Math.max(fe,0),Se=Math.min(Se,jt.count));let Ne=Se-fe;if(Ne<0||Ne===1/0)return;ut.setup(G,Z,Nt,j,wt);let Ce,Te=ct;if(wt!==null&&(Ce=N.get(wt),Te=Pt,Te.setIndex(Ce)),G.isMesh)Z.wireframe===!0?(At.setLineWidth(Z.wireframeLinewidth*bt()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(G.isLine){let te=Z.linewidth;te===void 0&&(te=1),At.setLineWidth(te*bt()),G.isLineSegments?Te.setMode(U.LINES):G.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else G.isPoints?Te.setMode(U.POINTS):G.isSprite&&Te.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)hr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Et.get("WEBGL_multi_draw"))Te.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let te=G._multiDrawStarts,De=G._multiDrawCounts,ve=G._multiDrawCount,Tn=wt?N.get(wt).bytesPerElement:1,Xs=It.get(Z).currentProgram.getUniforms();for(let En=0;En<ve;En++)Xs.setValue(U,"_gl_DrawID",En),Te.render(te[En]/Tn,De[En])}else if(G.isInstancedMesh)Te.renderInstances(fe,Ne,G.count);else if(j.isInstancedBufferGeometry){let te=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,De=Math.min(j.instanceCount,te);Te.renderInstances(fe,Ne,De)}else Te.render(fe,Ne)};function le(P,X,j){P.transparent===!0&&P.side===vn&&P.forceSinglePass===!1?(P.side=dn,P.needsUpdate=!0,ee(P,X,j),P.side=bi,P.needsUpdate=!0,ee(P,X,j),P.side=vn):ee(P,X,j)}this.compile=function(P,X,j=null){j===null&&(j=P),f=Yt.get(j),f.init(X),b.push(f),j.traverseVisible(function(G){G.isLight&&G.layers.test(X.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),P!==j&&P.traverseVisible(function(G){G.isLight&&G.layers.test(X.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();let Z=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let pt=G.material;if(pt)if(Array.isArray(pt))for(let _t=0;_t<pt.length;_t++){let Nt=pt[_t];le(Nt,j,G),Z.add(Nt)}else le(pt,j,G),Z.add(pt)}),f=b.pop(),Z},this.compileAsync=function(P,X,j=null){let Z=this.compile(P,X,j);return new Promise(G=>{function pt(){if(Z.forEach(function(_t){It.get(_t).currentProgram.isReady()&&Z.delete(_t)}),Z.size===0){G(P);return}setTimeout(pt,10)}Et.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Zt=null;function ke(P){Zt&&Zt(P)}function Qe(){Ie.stop()}function Gs(){Ie.start()}let Ie=new Of;Ie.setAnimationLoop(ke),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(P){Zt=P,ot.setAnimationLoop(P),P===null?Ie.stop():Ie.start()},ot.addEventListener("sessionstart",Qe),ot.addEventListener("sessionend",Gs),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(X),X=ot.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,C),f=Yt.get(P,b.length),f.init(X),b.push(f),tt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),St.setFromProjectionMatrix(tt,$n,X.reversedDepth),H=this.localClippingEnabled,ht=vt.init(this.clippingPlanes,H),m=st.get(P,M.length),m.init(),M.push(m),ot.enabled===!0&&ot.isPresenting===!0){let pt=v.xr.getDepthSensingMesh();pt!==null&&Me(pt,X,-1/0,v.sortObjects)}Me(P,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,W),rt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,rt&&qt.addToRenderList(m,P),this.info.render.frame++,ht===!0&&vt.beginShadows();let j=f.state.shadowsArray;Xt.render(j,P,X),ht===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,G=m.transmissive;if(f.setupLights(),X.isArrayCamera){let pt=X.cameras;if(G.length>0)for(let _t=0,Nt=pt.length;_t<Nt;_t++){let wt=pt[_t];Ws(Z,G,P,wt)}rt&&qt.render(P);for(let _t=0,Nt=pt.length;_t<Nt;_t++){let wt=pt[_t];ls(m,P,wt,wt.viewport)}}else G.length>0&&Ws(Z,G,P,X),rt&&qt.render(P),ls(m,P,X);C!==null&&w===0&&(Jt.updateMultisampleRenderTarget(C),Jt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(v,P,X),ut.resetDefaultState(),x=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],ht===!0&&vt.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Me(P,X,j,Z){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||St.intersectsSprite(P)){Z&&mt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(tt);let _t=$.update(P),Nt=P.material;Nt.visible&&m.push(P,_t,Nt,j,mt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||St.intersectsObject(P))){let _t=$.update(P),Nt=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),mt.copy(P.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),mt.copy(_t.boundingSphere.center)),mt.applyMatrix4(P.matrixWorld).applyMatrix4(tt)),Array.isArray(Nt)){let wt=_t.groups;for(let Wt=0,Qt=wt.length;Wt<Qt;Wt++){let jt=wt[Wt],fe=Nt[jt.materialIndex];fe&&fe.visible&&m.push(P,_t,fe,j,mt.z,jt)}}else Nt.visible&&m.push(P,_t,Nt,j,mt.z,null)}}let pt=P.children;for(let _t=0,Nt=pt.length;_t<Nt;_t++)Me(pt[_t],X,j,Z)}function ls(P,X,j,Z){let G=P.opaque,pt=P.transmissive,_t=P.transparent;f.setupLightsView(j),ht===!0&&vt.setGlobalState(v.clippingPlanes,j),Z&&At.viewport(A.copy(Z)),G.length>0&&Ct(G,X,j),pt.length>0&&Ct(pt,X,j),_t.length>0&&Ct(_t,X,j),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ws(P,X,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new un(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float")?Mr:ti,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let pt=f.state.transmissionRenderTarget[Z.id],_t=Z.viewport||A;pt.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);let Nt=v.getRenderTarget(),wt=v.getActiveCubeFace(),Wt=v.getActiveMipmapLevel();v.setRenderTarget(pt),v.getClearColor(D),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),rt&&qt.render(j);let Qt=v.toneMapping;v.toneMapping=Ti;let jt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),ht===!0&&vt.setGlobalState(v.clippingPlanes,Z),Ct(P,j,Z),Jt.updateMultisampleRenderTarget(pt),Jt.updateRenderTargetMipmap(pt),Et.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Se=0,Ne=X.length;Se<Ne;Se++){let Ce=X[Se],Te=Ce.object,te=Ce.geometry,De=Ce.material,ve=Ce.group;if(De.side===vn&&Te.layers.test(Z.layers)){let Tn=De.side;De.side=dn,De.needsUpdate=!0,Rt(Te,j,Z,te,De,ve),De.side=Tn,De.needsUpdate=!0,fe=!0}}fe===!0&&(Jt.updateMultisampleRenderTarget(pt),Jt.updateRenderTargetMipmap(pt))}v.setRenderTarget(Nt,wt,Wt),v.setClearColor(D,F),jt!==void 0&&(Z.viewport=jt),v.toneMapping=Qt}function Ct(P,X,j){let Z=X.isScene===!0?X.overrideMaterial:null;for(let G=0,pt=P.length;G<pt;G++){let _t=P[G],Nt=_t.object,wt=_t.geometry,Wt=_t.group,Qt=_t.material;Qt.allowOverride===!0&&Z!==null&&(Qt=Z),Nt.layers.test(j.layers)&&Rt(Nt,X,j,wt,Qt,Wt)}}function Rt(P,X,j,Z,G,pt){P.onBeforeRender(v,X,j,Z,G,pt),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(v,X,j,Z,P,pt),G.transparent===!0&&G.side===vn&&G.forceSinglePass===!1?(G.side=dn,G.needsUpdate=!0,v.renderBufferDirect(j,X,Z,G,P,pt),G.side=bi,G.needsUpdate=!0,v.renderBufferDirect(j,X,Z,G,P,pt),G.side=vn):v.renderBufferDirect(j,X,Z,G,P,pt),P.onAfterRender(v,X,j,Z,G,pt)}function ee(P,X,j){X.isScene!==!0&&(X=Y);let Z=It.get(P),G=f.state.lights,pt=f.state.shadowsArray,_t=G.state.version,Nt=nt.getParameters(P,G.state,pt,X,j),wt=nt.getProgramCacheKey(Nt),Wt=Z.programs;Z.environment=P.isMeshStandardMaterial?X.environment:null,Z.fog=X.fog,Z.envMap=(P.isMeshStandardMaterial?oe:re).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",et),Wt=new Map,Z.programs=Wt);let Qt=Wt.get(wt);if(Qt!==void 0){if(Z.currentProgram===Qt&&Z.lightsStateVersion===_t)return kt(P,Nt),Qt}else Nt.uniforms=nt.getUniforms(P),P.onBeforeCompile(Nt,v),Qt=nt.acquireProgram(Nt,wt),Wt.set(wt,Qt),Z.uniforms=Nt.uniforms;let jt=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(jt.clippingPlanes=vt.uniform),kt(P,Nt),Z.needsLights=Gt(P),Z.lightsStateVersion=_t,Z.needsLights&&(jt.ambientLightColor.value=G.state.ambient,jt.lightProbe.value=G.state.probe,jt.directionalLights.value=G.state.directional,jt.directionalLightShadows.value=G.state.directionalShadow,jt.spotLights.value=G.state.spot,jt.spotLightShadows.value=G.state.spotShadow,jt.rectAreaLights.value=G.state.rectArea,jt.ltc_1.value=G.state.rectAreaLTC1,jt.ltc_2.value=G.state.rectAreaLTC2,jt.pointLights.value=G.state.point,jt.pointLightShadows.value=G.state.pointShadow,jt.hemisphereLights.value=G.state.hemi,jt.directionalShadowMap.value=G.state.directionalShadowMap,jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,jt.spotShadowMap.value=G.state.spotShadowMap,jt.spotLightMatrix.value=G.state.spotLightMatrix,jt.spotLightMap.value=G.state.spotLightMap,jt.pointShadowMap.value=G.state.pointShadowMap,jt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Qt,Z.uniformsList=null,Qt}function Vt(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Rr.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function kt(P,X){let j=It.get(P);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function Ae(P,X,j,Z,G){X.isScene!==!0&&(X=Y),Jt.resetTextureUnits();let pt=X.fog,_t=Z.isMeshStandardMaterial?X.environment:null,Nt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:xs,wt=(Z.isMeshStandardMaterial?oe:re).get(Z.envMap||_t),Wt=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),jt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Se=!!j.morphAttributes.color,Ne=Ti;Z.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ne=v.toneMapping);let Ce=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Te=Ce!==void 0?Ce.length:0,te=It.get(Z),De=f.state.lights;if(ht===!0&&(H===!0||P!==y)){let cn=P===y&&Z.id===x;vt.setState(Z,P,cn)}let ve=!1;Z.version===te.__version?(te.needsLights&&te.lightsStateVersion!==De.state.version||te.outputColorSpace!==Nt||G.isBatchedMesh&&te.batching===!1||!G.isBatchedMesh&&te.batching===!0||G.isBatchedMesh&&te.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&te.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&te.instancing===!1||!G.isInstancedMesh&&te.instancing===!0||G.isSkinnedMesh&&te.skinning===!1||!G.isSkinnedMesh&&te.skinning===!0||G.isInstancedMesh&&te.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&te.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&te.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&te.instancingMorph===!1&&G.morphTexture!==null||te.envMap!==wt||Z.fog===!0&&te.fog!==pt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==vt.numPlanes||te.numIntersection!==vt.numIntersection)||te.vertexAlphas!==Wt||te.vertexTangents!==Qt||te.morphTargets!==jt||te.morphNormals!==fe||te.morphColors!==Se||te.toneMapping!==Ne||te.morphTargetsCount!==Te)&&(ve=!0):(ve=!0,te.__version=Z.version);let Tn=te.currentProgram;ve===!0&&(Tn=ee(Z,X,G));let Xs=!1,En=!1,Wr=!1,Le=Tn.getUniforms(),Nn=te.uniforms;if(At.useProgram(Tn.program)&&(Xs=!0,En=!0,Wr=!0),Z.id!==x&&(x=Z.id,En=!0),Xs||y!==P){At.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Le.setValue(U,"projectionMatrix",P.projectionMatrix),Le.setValue(U,"viewMatrix",P.matrixWorldInverse);let gn=Le.map.cameraPosition;gn!==void 0&&gn.setValue(U,ft.setFromMatrixPosition(P.matrixWorld)),Ut.logarithmicDepthBuffer&&Le.setValue(U,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Le.setValue(U,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,En=!0,Wr=!0)}if(G.isSkinnedMesh){Le.setOptional(U,G,"bindMatrix"),Le.setOptional(U,G,"bindMatrixInverse");let cn=G.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Le.setValue(U,"boneTexture",cn.boneTexture,Jt))}G.isBatchedMesh&&(Le.setOptional(U,G,"batchingTexture"),Le.setValue(U,"batchingTexture",G._matricesTexture,Jt),Le.setOptional(U,G,"batchingIdTexture"),Le.setValue(U,"batchingIdTexture",G._indirectTexture,Jt),Le.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Le.setValue(U,"batchingColorTexture",G._colorsTexture,Jt));let Fn=j.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&q.update(G,j,Tn),(En||te.receiveShadow!==G.receiveShadow)&&(te.receiveShadow=G.receiveShadow,Le.setValue(U,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Nn.envMap.value=wt,Nn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&X.environment!==null&&(Nn.envMapIntensity.value=X.environmentIntensity),En&&(Le.setValue(U,"toneMappingExposure",v.toneMappingExposure),te.needsLights&&_e(Nn,Wr),pt&&Z.fog===!0&&lt.refreshFogUniforms(Nn,pt),lt.refreshMaterialUniforms(Nn,Z,L,k,f.state.transmissionRenderTarget[P.id]),Rr.upload(U,Vt(te),Nn,Jt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Rr.upload(U,Vt(te),Nn,Jt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Le.setValue(U,"center",G.center),Le.setValue(U,"modelViewMatrix",G.modelViewMatrix),Le.setValue(U,"normalMatrix",G.normalMatrix),Le.setValue(U,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let cn=Z.uniformsGroups;for(let gn=0,Yl=cn.length;gn<Yl;gn++){let hs=cn[gn];zt.update(hs,Tn),zt.bind(hs,Tn)}}return Tn}function _e(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function Gt(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,X,j){let Z=It.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),It.get(P.texture).__webglTexture=X,It.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let j=It.get(P);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let $t=U.createFramebuffer();this.setRenderTarget=function(P,X=0,j=0){C=P,S=X,w=j;let Z=!0,G=null,pt=!1,_t=!1;if(P){let wt=It.get(P);if(wt.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(U.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(P);else if(wt.__hasExternalTextures)Jt.rebindTextures(P,It.get(P.texture).__webglTexture,It.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let jt=P.depthTexture;if(wt.__boundDepthTexture!==jt){if(jt!==null&&It.has(jt)&&(P.width!==jt.image.width||P.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(P)}}let Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(_t=!0);let Qt=It.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?G=Qt[X][j]:G=Qt[X],pt=!0):P.samples>0&&Jt.useMultisampledRTT(P)===!1?G=It.get(P).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[j]:G=Qt,A.copy(P.viewport),E.copy(P.scissor),I=P.scissorTest}else A.copy(K).multiplyScalar(L).floor(),E.copy(Q).multiplyScalar(L).floor(),I=at;if(j!==0&&(G=$t),At.bindFramebuffer(U.FRAMEBUFFER,G)&&Z&&At.drawBuffers(P,G),At.viewport(A),At.scissor(E),At.setScissorTest(I),pt){let wt=It.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,j)}else if(_t){let wt=X;for(let Wt=0;Wt<P.textures.length;Wt++){let Qt=It.get(P.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,Qt.__webglTexture,j,wt)}}else if(P!==null&&j!==0){let wt=It.get(P.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wt.__webglTexture,j)}x=-1},this.readRenderTargetPixels=function(P,X,j,Z,G,pt,_t,Nt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=It.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){At.bindFramebuffer(U.FRAMEBUFFER,wt);try{let Wt=P.textures[Nt],Qt=Wt.format,jt=Wt.type;if(!Ut.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Z&&j>=0&&j<=P.height-G&&(P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(X,j,Z,G,Tt.convert(Qt),Tt.convert(jt),pt))}finally{let Wt=C!==null?It.get(C).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,X,j,Z,G,pt,_t,Nt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=It.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt)if(X>=0&&X<=P.width-Z&&j>=0&&j<=P.height-G){At.bindFramebuffer(U.FRAMEBUFFER,wt);let Wt=P.textures[Nt],Qt=Wt.format,jt=Wt.type;if(!Ut.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),P.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Nt),U.readPixels(X,j,Z,G,Tt.convert(Qt),Tt.convert(jt),0);let Se=C!==null?It.get(C).__webglFramebuffer:null;At.bindFramebuffer(U.FRAMEBUFFER,Se);let Ne=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await hf(U,Ne,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,fe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.deleteBuffer(fe),U.deleteSync(Ne),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,j=0){let Z=Math.pow(2,-j),G=Math.floor(P.image.width*Z),pt=Math.floor(P.image.height*Z),_t=X!==null?X.x:0,Nt=X!==null?X.y:0;Jt.setTexture2D(P,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,_t,Nt,G,pt),At.unbindTexture()};let ye=U.createFramebuffer(),he=U.createFramebuffer();this.copyTextureToTexture=function(P,X,j=null,Z=null,G=0,pt=null){pt===null&&(G!==0?(hr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=G,G=0):pt=0);let _t,Nt,wt,Wt,Qt,jt,fe,Se,Ne,Ce=P.isCompressedTexture?P.mipmaps[pt]:P.image;if(j!==null)_t=j.max.x-j.min.x,Nt=j.max.y-j.min.y,wt=j.isBox3?j.max.z-j.min.z:1,Wt=j.min.x,Qt=j.min.y,jt=j.isBox3?j.min.z:0;else{let Fn=Math.pow(2,-G);_t=Math.floor(Ce.width*Fn),Nt=Math.floor(Ce.height*Fn),P.isDataArrayTexture?wt=Ce.depth:P.isData3DTexture?wt=Math.floor(Ce.depth*Fn):wt=1,Wt=0,Qt=0,jt=0}Z!==null?(fe=Z.x,Se=Z.y,Ne=Z.z):(fe=0,Se=0,Ne=0);let Te=Tt.convert(X.format),te=Tt.convert(X.type),De;X.isData3DTexture?(Jt.setTexture3D(X,0),De=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Jt.setTexture2DArray(X,0),De=U.TEXTURE_2D_ARRAY):(Jt.setTexture2D(X,0),De=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ve=U.getParameter(U.UNPACK_ROW_LENGTH),Tn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Xs=U.getParameter(U.UNPACK_SKIP_PIXELS),En=U.getParameter(U.UNPACK_SKIP_ROWS),Wr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ce.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ce.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let Le=P.isDataArrayTexture||P.isData3DTexture,Nn=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let Fn=It.get(P),cn=It.get(X),gn=It.get(Fn.__renderTarget),Yl=It.get(cn.__renderTarget);At.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yl.__webglFramebuffer);for(let hs=0;hs<wt;hs++)Le&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(P).__webglTexture,G,jt+hs),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(X).__webglTexture,pt,Ne+hs)),U.blitFramebuffer(Wt,Qt,_t,Nt,fe,Se,_t,Nt,U.DEPTH_BUFFER_BIT,U.NEAREST);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||It.has(P)){let Fn=It.get(P),cn=It.get(X);At.bindFramebuffer(U.READ_FRAMEBUFFER,ye),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,he);for(let gn=0;gn<wt;gn++)Le?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Fn.__webglTexture,G,jt+gn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fn.__webglTexture,G),Nn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,cn.__webglTexture,pt,Ne+gn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,cn.__webglTexture,pt),G!==0?U.blitFramebuffer(Wt,Qt,_t,Nt,fe,Se,_t,Nt,U.COLOR_BUFFER_BIT,U.NEAREST):Nn?U.copyTexSubImage3D(De,pt,fe,Se,Ne+gn,Wt,Qt,_t,Nt):U.copyTexSubImage2D(De,pt,fe,Se,Wt,Qt,_t,Nt);At.bindFramebuffer(U.READ_FRAMEBUFFER,null),At.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Nn?P.isDataTexture||P.isData3DTexture?U.texSubImage3D(De,pt,fe,Se,Ne,_t,Nt,wt,Te,te,Ce.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(De,pt,fe,Se,Ne,_t,Nt,wt,Te,Ce.data):U.texSubImage3D(De,pt,fe,Se,Ne,_t,Nt,wt,Te,te,Ce):P.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,fe,Se,_t,Nt,Te,te,Ce.data):P.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,fe,Se,Ce.width,Ce.height,Te,Ce.data):U.texSubImage2D(U.TEXTURE_2D,pt,fe,Se,_t,Nt,Te,te,Ce);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Tn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Xs),U.pixelStorei(U.UNPACK_SKIP_ROWS,En),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Wr),pt===0&&X.generateMipmaps&&U.generateMipmap(De),At.unbindTexture()},this.initRenderTarget=function(P){It.get(P).__webglFramebuffer===void 0&&Jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Jt.setTextureCube(P,0):P.isData3DTexture?Jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Jt.setTexture2DArray(P,0):Jt.setTexture2D(P,0),At.unbindTexture()},this.resetState=function(){S=0,w=0,C=null,At.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var mu=[3,4,5,6,7,10,"encoder","cross"],Hf={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function Qy(n,t){if(!Hf[n])return null;let[e,i,s,...r]=Hf[n];return{x:e+(mu.includes(n)?7*t:0),y:i,z:s,size:r}}function Wf(n,t){let e={tone:{value:new xt},dimensions:{value:new B}},i=new pe({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn,vertexShader:`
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
    }`}),s=new de(new en,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var Gf=n=>document.querySelector(n);function Xf({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=Gf("#content"),h=n.map(([T,S,w],C)=>({stage:C,name:T,tone:w,count:e.filter(x=>x.stage===C).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let u=document.createElement("div");u.id="destinations";let d=Math.max(0,h.findIndex(T=>T.stage===i)),p=0,_=[],g=[];u.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=u.querySelector(".blockSwitch div");for(let T=0;T<3;T++){let S=document.createElement("button");S.textContent=String(T+1),S.setAttribute("aria-label","Block "+(T+1)),S.onclick=()=>f(T),g.push(S),m.append(S)}function f(T){s=(T+3)%3,g.forEach((S,w)=>S.setAttribute("aria-pressed",String(w===s))),_.forEach(([S],w)=>{let{stage:C}=h[w];S.href="#flight/"+(r&&C===0?"dual":C)+(mu.includes(C)?"/"+(s+1):"")}),M(d,p)}function M(T,S,w=!1){d=T,p=Math.max(0,Math.min(S,_[T].length-1));let C=_[d][p],{stage:x,tone:y}=h[d];Gf("#heading").textContent="Flight map \xB7 "+e.length,u.querySelector(".blockSwitch span").textContent=mu.includes(x)?"Block "+(s+1):"Block";for(let A of _)A[0].parentNode.classList.toggle("highlighted",A.includes(C));if(t.locate(Qy(x,s),y),w){C.focus({preventScroll:!0});let A=c.closest("aside"),E=C.getBoundingClientRect(),I=A.getBoundingClientRect(),D=u.firstChild.getBoundingClientRect().bottom;E.top<D?A.scrollTop+=E.top-D-4:E.bottom>I.bottom-4&&(A.scrollTop+=E.bottom-I.bottom+8)}}function b(T,S){let w=(d+S+h.length)%h.length;M(w,Math.max(0,p+T),!0)}for(let[T,{name:S,stage:w,count:C,tone:x}]of h.entries()){if(w==="encoder"){let I=document.createElement("small");I.textContent="Encoder\u2013decoder",u.append(I)}let y=document.createElement("div");y.className="destination",y.style.setProperty("--tone",x);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),w===i&&A.setAttribute("aria-current","location"),A.dataset.place=w,A.onclick=I=>{I.ctrlKey||I.shiftKey||I.altKey||I.metaKey||(I.preventDefault(),a(A.hash))};let E=[A];if(C){let I=document.createElement("button");I.textContent=C,I.title="Browse "+C+" entries",I.setAttribute("aria-label","Browse "+C+" "+S+" entries"),I.onclick=()=>l(w),E.push(I)}E.forEach((I,D)=>{I.onfocus=()=>M(T,D),I.onpointerenter=F=>{F.pointerType!=="touch"&&M(T,D)},y.append(I)}),_.push(E),u.append(y)}c.replaceChildren(u),f(s);let v=()=>{let T=innerWidth/innerHeight,S=innerWidth<=760,w=(S?new B(-10,49,17):new B(-11,32,23)).multiplyScalar(S?Math.max(1,.66/T):Math.max(.91,1.67/T));r&&w.multiplyScalar(S?1.05:1.16),t.fly(new B(0,.22,r?-4.9:.61),w)};return v(),M(d,0,!0),{view:v,end(){t.locate(null),u.remove()},key(T){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[T])return b(...S[T]),!0;if(T==="[")f(s-1);else if(T==="]")f(s+1);else return!1;return!0},pad(T){if(T(1)){o();return}(T(4)||T(5))&&f(s+(T(4)?-1:1)),(T(12)||T(13))&&b(0,T(12)?-1:1),(T(14)||T(15))&&b(T(14)?-1:1,0),T(0)&&_[d][p].click()}}}function Ki(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],u=h.rows[c],d=(t?u.cross:u).heads[s],p=t?h.memory:h.cache,_=t?s:d.group,g=t?d.q:h.cache[c].Q[s],{weights:m,scores:f,value:M}=d,b=m.indexOf(Math.max(...m)),v=l[r]===void 0?b:r,T=p[v].K[_],S=p[v].V[_],w=g.map((x,y)=>x*T[y]/Math.sqrt(g.length)),C=S.map(x=>x*m[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:_,Q:g,K:T,V:S,weights:m,scores:f,value:M,scaled:w,contribution:C,layer:e,cross:t,best:b}}var hi=n=>document.getElementById(n),tv=`<section id="signal">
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
</section>`;function ev(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. The keys and values are stored separately.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?"This demo uses a seeded embedding per token.":"Normalized encoder output for cross-attention."}function qf(n,t,e,i){n("Live tensor",tv,!0);let s=hi("packetLane"),r=0,o;hi("priorStep").onclick=()=>t(-1),hi("nextStep").onclick=()=>t(1),hi("resumeSignal").onclick=e;function a({step:l},c,h){if(l===o)return;let u=c.indexOf(l);o=l,hi("stepName").textContent=u+1+" / "+c.length+" \xB7 "+l.label,hi("priorStep").disabled=u===0,hi("nextStep").disabled=u===c.length-1;let d=Math.max(l.focus,l.skip);i=i>=d&&i<l.tokens.length?i:l.tokens.length-1,s.replaceChildren();for(let m=d;m<l.tokens.length;m++)s.add(new Option(m+1+" \xB7 "+l.tokens[m],m));s.value=i,s.disabled=s.length<2;let p=!!l.values.length,_=hi("flowCells");_.classList.toggle("vocabulary",!p);function g(){let m=p?l.values[i-l.focus]:l.label==="Logits"?h.logits:h.probabilities;r>=m.length&&(r=0),_.replaceChildren();let f=M=>{r=M;for(let[b,v]of Array.from(_.children).entries())v.setAttribute("aria-pressed",String(b===M));hi("datum").textContent=(p?"C"+(M+1):h.vocab[M])+" = "+m[M]};for(let[M,b]of m.entries()){let v=document.createElement("button"),T=p?"C"+(M+1):h.vocab[M];v.title=T+" = "+b,v.setAttribute("aria-label",v.title),v.dataset.value=b,v.textContent=p?b.toFixed(3):T+" "+b.toFixed(3),v.style.setProperty("--fill",b<0?"255 64 138":"31 255 209"),v.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(b))),v.onclick=()=>f(M),_.append(v)}f(r)}s.onchange=()=>{i=+s.value,g()},g(),hi("stepDescription").textContent=ev(l,h.cfg)+(p?" Mint is nonnegative. Pink is negative.":"")+(l.skip&&l.values.length>1?" "+l.skip+" cached tokens skipped.":"")}return a}var Yf=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),il=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function Kf(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,u,d,p,_,g=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+u,section:d,values:p,readout:_,layer:g,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:u,rows:d,store:p}]of r.entries()){let _=-9.6+7*h,g=(b,v,...T)=>l(_+b,"Block "+(h+1)+" \xB7 "+v,...T,h),m=d.at(-1),f=o.norm,M=b=>d.map(v=>v[b]);g(0,f,"Normalization",u.map(b=>b.pre.output),il(f,u.at(-1).pre)),g(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",u.map(b=>b.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+p.bytes+" B \xB7 "+e.reuse+" reused tokens"),g(1.26,"Weighted values","Attention",d.map(b=>b.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+Yf(m.heads[0].weights)),g(1.72,"Attention","Attention",M("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),g(2.69,"Residual","Residual",M("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(g(2.805,f,"Normalization",d.map(b=>b.cross.pre.output),il(f,m.cross.pre)),g(2.92,"Cross-attention","Cross-attention",d.map(b=>b.cross.update),"Source \xB7 "+Yf(m.cross.heads[0].weights)),g(3.15,"Residual","Residual",M("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),g(3.42,f,"Normalization",d.map(b=>b.post.output),il(f,m.post)),g(4.88,"Feed-forward","Feed-forward",M("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),g(6.22,"Residual","Residual",M("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2);else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),u=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+il(o.norm,e.final),2,u),l(13.46,"Logits","Output",[],h,2,u),l(14.87,"Sampling","Output",[],h,2,u)}return a}function nv(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function Zf(n,t){let e=n.encoder&&!n.reuse?3200:0,i=t>8e3?.17:0,s=Kf(n),r=e?Kf(n,!0):[],o=[...r,...s];function a(c){let h=c<e,u=h?c/e:((c-e)/t-i)/(1-i);return{...nv(h?r:s,u),elapsed:c,done:c>=e+t}}function l(c){let h=Math.min(o.length-1,Math.max(0,c))+.33;return h<r.length?h/r.length*e:e+t*(i+(1-i)*(h-r.length)/s.length)}return{steps:o,trace:a,seek:l,prefill:e,duration:t}}function Do(n,t){let e=n/t,i=e<.9,s=i?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t);return{target:[-1.6,.02,0],offset:(i?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(r=>s*r)}}var Gn=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function Jf(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var iv=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],sv={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function rv(n){let t=Gn.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[Jf(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=Jf(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,u,d=1]=iv[o],p=t[o]++,_=Math.ceil(e[o]/d),g=Math.floor(p/_),m=p%_,f=h<0?-1:1,M=Math.min(_,e[o]-_*g),b=Math.ceil(M/u),v=[l+7*g+f*(m%u-(u-1)/2)*.38,c+.36*(b-1-Math.floor(m/u)),h];return{id:a,stage:o,bank:g,point:v,index:p,total:e[o],banks:d,side:f,rack:{center:[l+7*g,c+.18*(b-1),h],cols:u,rows:b},raw:r,search:(Gn[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}async function $f(){let n=rv(Object.fromEntries(await Promise.all(Object.entries(sv).map(async([t,e])=>{let i=await fetch("./data/"+e+".json");if(!i.ok)throw Error(e);return[t,await i.json()]}))));if(n.length!==256||new Set(n.map(t=>t.id)).size!==256)throw Error("Incomplete atlas");return n}var Ir=n=>document.querySelector(n),fn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Lo=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),_u=n=>n.raw.slug||n.raw.id,gu=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],jf={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},sl=["#66e6db","#9daeff","#ffbd80","#f599be"];function ov(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+sl[i%sl.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+sl[i%sl.length]+'"><span>'+fn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function av(n,t){return n==="composition"?ov(t):n==="formula"?'<code class="formula" role="math">'+fn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+fn(e)+'">'+fn(e)+"</button>").join(""):n==="claimX"?fn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":fn(t)}function cv(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function lv(n,t){let e=n.raw,i=t.raw;return _u(n)===_u(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function xu(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function Qf(n,t,{panel:e,close:i,highlight:s}){let r=Gn.map((u,d)=>n.filter(p=>p.stage===d)),o=n.map(u=>{let d=u.raw,p=Lo(d.name);return{entry:u,name:p,compact:p.replaceAll(" ",""),slug:Lo(_u(u)),aliases:(d.aliases||[]).map(Lo),terms:Lo(u.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(u=>[u.id,u]));function l(u){let d=Gn[u.stage]+(gu(u)===Gn[u.stage]?"":" / "+gu(u));return'<a class="result" style="--c:'+t[u.stage][2]+'" href="#node/'+u.id+'">'+fn(u.raw.name)+"<small>"+fn(d)+" \xB7 "+fn(u.raw.family)+" \xB7 "+u.raw.year+"</small></a>"}function c(u=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+Gn.map((f,M)=>'<option value="'+M+'">'+f+" \xB7 "+r[M].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let p=Ir("#query"),_=Ir("#district"),g=Ir("#matches");p.value=d,_.value=u;function m(){s(null);let f=Lo(p.value),M=f.split(" "),b=o.filter(({entry:v})=>_.value==="-1"||v.stage===+_.value).map(v=>({e:v.entry,score:cv(v,f,M)})).filter(v=>v.score>=0).sort((v,T)=>T.score-v.score);g.innerHTML=b.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',b.length||(Ir("#resetFilter").onclick=()=>c()),Ir("#total").textContent=b.length+" of "+n.length+" entries"}p.oninput=_.onchange=m,m(),p.focus(),d&&p.select(),p.onkeydown=f=>{f.key==="Enter"&&g.querySelector("a")?.click(),f.key==="ArrowDown"&&(f.preventDefault(),g.querySelector("a")?.focus())},g.onkeydown=f=>{if(!["ArrowDown","ArrowUp"].includes(f.key))return;f.preventDefault(),f.stopPropagation();let M=f.key==="ArrowDown"?f.target.nextElementSibling:f.target.previousElementSibling;M?M.focus():f.key==="ArrowUp"&&p.focus()},g.onfocusin=g.onpointerover=f=>{let M=f.target.closest("a");M&&s(a.get(M.hash.slice(6)))},g.onfocusout=g.onpointerleave=()=>s(null)}function h(u){let{raw:d,stage:p,bank:_,banks:g}=u,m=r[p],f=t[p][2],M=Gn[p]+(g>1?" / Block "+(_+1):""),b=x=>"#node/"+m[(u.index+x+m.length)%m.length].id,v=gu(u),T=(v===Gn[p]?"":v+" \xB7 ")+d.family+" \xB7 "+d.year,S='<div class="neighbors"><a href="'+b(-1)+'" aria-label="Previous station">\u2190</a><span>'+(u.index+1)+" / "+m.length+'</span><a href="'+b(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+Gn[p]+"</button></div>",w=Object.keys(jf).filter(x=>d[x]!=null&&String(d[x])!=="").map(x=>"<dt>"+jf[x]+'</dt><dd data-field="'+x+'">'+av(x,d[x])+"</dd>").join(""),C=n.filter(x=>x!==u).map(x=>({other:x,score:lv(u,x)})).filter(x=>x.score>0).sort((x,y)=>y.score-x.score).slice(0,3);e(M,'<article class="entry" style="--tone:'+f+'">'+S+'<div class="stamp">'+fn(T)+"</div><h2>"+fn(d.name)+'</h2><p class="intro">'+fn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+xu(u)+'">Fly to '+(p?t[p][0]:"stack")+" \u2197</a></div><dl>"+w+'</dl><a class="source" target="_blank" rel="noopener" href="'+fn(d.sourceUrl)+'">'+fn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+C.map(({other:x})=>l(x)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+fn(JSON.stringify(d))+"</pre></details></article>"),Ir("#nearby").onclick=()=>c(p);for(let x of document.querySelectorAll("[data-tag]"))x.onclick=()=>c(-1,x.dataset.tag)}return{open:h,search:c}}function tp(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),u=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,p=o||l-a<468||h-c<290,_=p?i:r.center,g=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=p?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,g)),f=u/m,M=-.136+s*(i[0]-_[0])*.075,b=.102+(i[1]-_[1])*.06,[v,T,S,w]=[Math.sin(M),Math.cos(M),Math.sin(b),Math.cos(b)],C=(t-a-l)*.5/m,x=(c+h-e)*.5/m;return{target:[_[0]+s*(T*C-S*v*x),_[1]+w*x,d-s*(v*C+S*T*x)],offset:[s*v*w*f,S*f,s*T*w*f]}}function ol(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var rl=Array.from({length:127},(n,t)=>ol(t));function hv(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=rl[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<rl[o]?s=o:i=o}let r=(rl[s]+rl[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function ep(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,u)=>{let d=i?.pages[u];if(d&&l===i.pageSize&&(u+1)*l<=i.count)return d;let p=new Uint8Array(l*a);return d&&p.set(d.subarray(0,p.length)),p});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function yu(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function np(n,t,e){let i=yu(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,hv(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let u=4+Math.floor(c/2);i.setUint8(u,c%2?i.getUint8(u)&15|(h&15)<<4:h&15)}})}function Uo(n,t){let e=yu(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>ol(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function al(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=Uo(i,t),l=s[t].payload,c=l.map((T,S)=>a.values[S]-T),h=Math.max(...c.map(Math.abs)),u=Math.sqrt(c.reduce((T,S)=>T+S*S,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(T=>Math.abs(T)===h),p=r+Math.floor(d*o/8),_=yu(i,t),g=o===32?_.getUint32(p,!0):_.getUint8(p),f=(o===4?g>>4*(d%2)&15:g).toString(2).padStart(o,"0"),b=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+p;return{packet:a,reference:l,errors:c,rmse:u,maximum:h,d,binary:f,raw:g,pageByte:v,name:b}}var pn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),mn=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),cl=(n,t)=>n.map((e,i)=>e+t[i]);function Ds(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function uv(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var vu=new Map;function Mu(n,t,e){let i=[e,n.length,t].join("/");if(!vu.has(i)){let s=uv([...i].reduce((r,o)=>Math.imul(31,r)+o.charCodeAt(0),17));vu.set(i,pn(t,()=>n.map(()=>(s()-.5)*Math.sqrt(12/n.length))))}return vu.get(i)}function ip(n,t,e){return Mu(n,t,e).map(i=>mn(i,n))}function No(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=mn(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function Zi(n,t){return pn(n/2,e=>t/1e4**(2*e/n))}function dv(n,t){let e=Zi(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var bu={architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Su(n,t={},e=null){let i={...bu,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a="the future is built with light we explore a world of machines learn to see through time and space".split(" "),l=C=>ip([1],16,"token/"+C),c=r.map(l),h=r.map((C,x)=>{let y=Zi(16,x);return pn(16,A=>i.position==="Sinusoidal"?Math.sin(y[Math.floor(A/2)]+A%2*Math.PI/2):0)}),u=c.map((C,x)=>cl(C,h[x])),d=u,p=i.attention==="MLA",_={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((C,x)=>r[x]===C)?e.tokens.length:0,m=i.architecture==="Encoder",f=i.architecture==="Encoder\u2013decoder"?g?e.encoder:Su(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,M=pn(3,C=>{let x=(m?"source/":"")+C+"/",y=(k,L,z)=>ip(k,L,x+z),A=(k,L)=>i.position==="RoPE"?dv(k,L):k,E=e?.layers[C],I=ep(r.length,p?4:_*8,i,g?E.store:null),D=d.map((k,L)=>{let z=L<g?E.cache[L].pre:No(k,i.norm),W=L<g?E.cache[L].q0:pn(4,H=>y(z.output,4,"Q"+H)),K=L<g&&!p?E.cache[L].k0:p?null:pn(_,H=>y(z.output,4,"K"+H)),Q=E?.cache[L]?.payload;L>=g&&(Q=p?y(z.output,4,"latent"):[...K.flatMap(H=>A(H,L)),...pn(_,H=>y(z.output,4,"V"+H)).flat()],np(I,L,Q));let{values:at}=Uo(I,L),St=p?at:null,ht=p?pn(_,H=>y(St,4,"K"+H)):K;return{pre:z,payload:Q,latent:St,q0:W,k0:ht,Q:W.map(H=>A(H,L)),K:pn(_,H=>p?A(ht[H],L):at.slice(H*4,H*4+4)),V:pn(_,H=>p?y(St,4,"V"+H):at.slice((_+H)*4,(_+H+1)*4))}}),F=f?g?E.memory:f.context.map(k=>({K:pn(4,L=>y(k,4,"crossK"+L)),V:pn(4,L=>y(k,4,"crossV"+L))})):null,O=D.map(({Q:k},L)=>{if(L<g){let bt=E.rows[L];return{...bt,heads:bt.heads.map(U=>({...U,scores:[...U.scores,-1/0],weights:[...U.weights,0]}))}}let z=k.map((bt,U)=>{let Ot=Math.floor(U*_/4),Et=D.map(({K:ie},It)=>!m&&(It>L||i.mask==="Window 4"&&L-It>=4)?-1/0:mn(bt,ie[Ot])/2),Ut=Ds(Et),At=pn(4,ie=>Ut.reduce((It,Jt,re)=>It+Jt*D[re].V[Ot][ie],0));return{group:Ot,scores:Et,weights:Ut,value:At}}),W=y(z.flatMap(bt=>bt.value),16,"O"),K=cl(d[L],W),Q=K,at=null;if(F){let bt=No(K,i.norm),U=pn(4,Et=>{let Ut=y(bt.output,4,"crossQ"+Et),At=F.map(Jt=>mn(Ut,Jt.K[Et])/2),ie=Ds(At),It=pn(4,Jt=>ie.reduce((re,oe,N)=>re+oe*F[N].V[Et][Jt],0));return{q:Ut,scores:At,weights:ie,value:It}}),Ot=y(U.flatMap(Et=>Et.value),16,"crossO");at={pre:bt,heads:U,update:Ot},Q=cl(K,Ot)}let St=No(Q,i.norm),ht=i.mlp==="MoE"?Ds(y(St.output,4,"router")):[1],H=ht.indexOf(Math.max(...ht)),tt=y(St.output,32,"gate"+H),ft=y(St.output,32,"up"+H),mt=tt.map((bt,U)=>bt/(1+Math.exp(-bt))*ft[U]),Y=Mu(mt,16,x+"down"+H),rt=Y.map(bt=>mn(bt,mt)*ht[H]);return{heads:z,attention:W,selfResidual:K,cross:at,residual:Q,post:St,routing:ht,expert:H,gate:tt,up:ft,product:mt,downWeights:Y,down:rt,output:cl(Q,rt)}});return d=O.map(k=>k.output),{cache:D,rows:O,store:I,memory:F}});if(m)return{tokens:r,tokenCount:o,embeddings:c,offsets:h,input:u,cfg:i,layers:M,groups:_,reuse:g,context:d.map(C=>No(C,i.norm).output)};let b=No(d.at(-1),i.norm),v=Mu(b.output,a.length,"unembed"),T=v.map(C=>mn(C,b.output)),{ranking:S,probabilities:w}=Fo({vocab:a,logits:T},i.temperature);return{tokens:r,tokenCount:o,encoder:f,embeddings:c,offsets:h,vocab:a,cfg:i,input:u,layers:M,final:b,unembedding:v,logits:T,probabilities:w,ranking:S,groups:_,reuse:g}}function Fo({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=Ds(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function sp(n,t=Math.random()){for(let e of n.ranking)if((t-=e.p)<=0)return e.token;return n.ranking.at(-1).token}function ll(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function rp(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-mn(n,t)}function fv(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((g,m)=>r/n.vocab.length+(m===t?1-r:0)),a=Ds(n.logits),l=a.map((g,m)=>g-o[m]),c=l.map(g=>s.map(m=>g*m)),h=Math.sqrt(c.reduce((g,m)=>g+mn(m,m),0)),u=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((g,m)=>g.map((f,M)=>f-e*u*c[m][M])),p=d.map(g=>mn(g,s)),_=Ds(p);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:u,weights:d,logits:p,next:_,before:rp(n.logits,o),after:rp(p,o)}}function op(){let n=null,t=null,e=0,i={target:5,method:"SGD",rate:.1};function s(o){return o.lesson||(t=o.unembedding),o.unembedding=n??t,o.logits=o.unembedding.map(a=>mn(a,o.final.output)),Object.assign(o,Fo(o,o.cfg.temperature)),o.lesson={...fv(o,i.target,i.rate,i.method),steps:e},o}function r(o,a){return a==="step"?(n=o.lesson.weights,e++):a==="reset"?(n=null,e=0):i={...i,...a},s(o)}return{attach:s,change:r}}function hl(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,u=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((p,_)=>d.add(new Option(u(p),_))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function ap(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:u,clip:d,magnitude:p,rate:_,weights:g}=n.lesson,m=M=>M.toFixed(5),f=M=>(100*M).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(u)+"<br>Probability "+f(s[e])+" \u2192 "+f(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset or reload restores the seeded weights.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(p)+(l==="Clip 1.0"?" \xB7 clip factor "+m(d):"")+"<br>W\u2032 = W \u2212 "+_+" \xD7 "+m(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",g[e])+t("Next softmax",r,e)}var cp=n=>new po(n.map(t=>new B(...t))),pv=cp([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),mv=cp([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),gv=n=>n*n*(3-2*n);function lp(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a){if(!t)return;let l=Math.min(1,Math.max(0,a)),c=gv(Math.min(1,l*6)),h=mv.getPoint(l),u=pv.getPoint(l);if(c<1){let d=t.eye.clone().sub(t.center),p=u.clone().sub(h),_=new Fe().setFromUnitVectors(d.clone().normalize(),p.clone().normalize()),g=d.length()*(1-c)+p.length()*c;h.lerp(t.center,1-c),u.copy(d).applyQuaternion(new Fe().slerp(_,c)).setLength(g).add(h)}i.target.copy(h),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}function hp(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function up(){let n=0,t=0,e=0,i=1,s=1;function r(){n=t=0}function o(l){return r(),e=0,s=i=l,s}function a(l,c,h){return!c||l<3||l>100?(e>=105&&(s=Math.min(i,s+(h?.045:.095)),e=0),r(),s):(n++,l>22?(t+=l>40?2:1,e=Math.max(0,e-20)):e++,n>=21&&(t>=4&&(s=Math.max(h?.435:.57,s*(t>=9?.82:.9)),e=0),r()),s)}return{observe:a,reset:o}}function dp(){let n=new pe({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(c,h){let u=new xt(h).toArray(),d=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function p(_,g){let m=2.92+_,f=3.45+_,M=.627+_*(2-Math.SQRT2);return[[m,f-M],[m-M,f],[-m+M,f],[-m,f-M],[-m,-f+M],[-m+M,-f],[m-M,-f],[m,-f+M]][g%8]}for(let _=0;_<8;_++){let[g,m]=p(0,_),[f,M]=p(0,_+1),b=Math.hypot(f-g,M-m),v=(M-m)/b,T=-(f-g)/b;for(let S=0;S<d.length;S++){let w=d[S],C=d[(S+1)%d.length],x=C[0]-w[0],y=C[1]-w[1],A=Math.hypot(x,y),E=S%2?3:S===2?1:S===6?2:0,I=t.length/3;for(let[D,[F,O]]of[[0,w],[1,w],[1,C],[0,C]])t.push(c+F,...p(O,_+D)),e.push(-y/A,v*x/A,T*x/A),i.push(...u),s.push(b*D,E===0?O:F,b,E);r.push(I,I+1,I+2,I,I+2,I+3)}}}function l(){let c=new ge;c.setIndex(r);for(let[h,u]of[["position",t],["normal",e],["paint",i],["engraving",s]])c.setAttribute(h,new se(u,h==="engraving"?4:3));return new de(c,n)}return{begin:o,add:a,finish:l}}function fp(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,u=.38*h,d=.36*c,p=Math.sign(l),_=a-d/2,g=a+d/2,m="#102036",f="#293f61",M=new xt(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,_+v*.36,l,u,.032,.284,m);for(let v of[-1,1]){let T=o+v*(u*.5+.027);t(T,a,l,.058,d+.11,.225,f),e(T,a,l-p*.123,.018,d,.025,M),e(T,a,l+p*.123,.018,d,.025,M)}if(t(o,_-.075,l,u+.16,.115,.29,f),t(o,g+.05,l,u+.12,.062,.26,m),e(o,g+.085,l,u*.67,.016,.083,M),s===4||s===7||s===2)for(let v of[-1,1]){let T=o+v*u*.34;t(T,(_-3.1)*.5,l,.118,_+3.1,.14,m),e(T,(_-3.1)*.5,l+.079,.034,_+3.1,.018,M),t(T,-3.07,l+.22,.205,.263,.69,f)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(_+v)/2,l,.21,_-v,.22,m),t(o,v,l-.234,.24,.261,.646,f)}else if(s===1)for(let v of[-1,1])t(o+.29*v,_-.137,l,.08,.164,.09,f);else _>-2.92?(t(o,(_-3.02)/2,l,.24,_+3.02,.17,f),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,g+.09,l-.28,u*.8,.18,.87,f)}}function pp(){return new pe({vertexColors:!0,vertexShader:`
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
    }`})}function mp(){return new pe({vertexShader:`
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
  }`})}function gp(){return new pe({transparent:!0,depthWrite:!1,blending:Vn,vertexShader:`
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
  `})}function _p(n){let t=new pe({uniforms:{twin:{value:0}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new de(new zn(154,154),t);return e.rotation.x=-Math.PI*.5,e.position.y=-4.43,n.add(e),i=>t.uniforms.twin.value=+!!i.encoder}var xp=(...n)=>new B(...n),yp=6,ul=168,vp={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function _v(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(vp[t])return vp[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function xv(n,t,e,i,s){let r=t%yp*ul,o=Math.floor(t/yp)*ul;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,ul,ul),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=_v(e.raw),c=Math.max(...l.map(u=>u.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((u,d)=>n.fillText(u,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function Mp(n,t,e,i){let s,r,o,a,l,c=!1,h,u,d,p=1,_=new Map,g=new Map;for(let[x,y]of n.entries()){let A=y.stage+"/"+y.bank;_.has(A)||_.set(A,[]);let E={entry:y,index:x,slot:_.get(A).length,number:y.index+1,key:A};_.get(A).push(E),g.set(y,E)}function m(){let x=document.createElement("canvas");x.width=x.height=1024,a=x.getContext("2d"),l=new Ms(x),l.anisotropy=4,l.colorSpace=tn,s=new zi(new en,new Ss({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new pe({uniforms:{map:{value:l},tone:{value:new xt},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function f({rack:{center:x,rows:y,cols:A}},E){let I=.38*A,D=.36*y;s.count=0;function F(z,W,K,Q,at,St,ht){let H=s.count++;s.setMatrixAt(H,new ue().makeScale(Q,at,St).setPosition(x[0]+z*p,x[1]+W,x[2]+K*p)),s.setColorAt(H,new xt(ht))}let O="#253853",k="#0c1a2e",L="#546d87";F(0,0,.07,I+.086,D+.086,.21,k);for(let z of[-1,1]){F(.5*z*(I+.052),0,.09,.047,D+.091,.19,O),F(.5*z*(I+.066),0,.191,.011,D+.009,.009,E),F(0,.5*z*(D+.056),.07,I+.045,.038,.22,O);for(let W of[-1,1])F(W*(.5*I-.061),z*(.5*D+.027),.11,.146,.063,.162,L),F(W*(.5*I-.061),z*(.5*D+.027),.198,.09,.021,.01,k),F(W*(.5*I-.061),z*(.5*D+.027),.206,.044,.01,.01,E);for(let W=0;W<y;W++){let K=(W-(y-1)*.5)*.36;F(z*(I*.5+.045),K,.16,.062,.224,.098,O);for(let Q=-2;Q<=2;Q++)F(z*(I*.5+.046),K+Q*.038,.21,.049,.017,.006,k)}for(let W=0;W<A;W++)F(.38*(W-(A-1)*.5),z*(D*.5+.031),.19,.088,.012,.014,W%2===0?E:L)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let M=null,b=0;function v(x){r||m(),h=x;let y=_.get(g.get(x).key);if(y!==d){d=y,r&&(e.remove(r),r.geometry.dispose());let A=t[x.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),p=x.point[2]<0?-1:1,f(x,A);let E=[],I=[],D=[],F=[];for(let k of d){let{entry:L,slot:z,number:W}=k;xv(a,z,L,A,W);let[K,Q,at]=L.point;for(let[St,ht]of[[0,0],[1,0],[1,1],[0,1]])E.push(K+p*(St-.5)*.366,Q+(ht-.5)*.348,at+p*.19),I.push(z),D.push(St,ht);for(let St of[0,1,2,0,2,3])F.push(z*4+St)}let O=new ge;O.setAttribute("position",new se(E,3)),O.setAttribute("uv",new se(D,2)),O.setAttribute("slot",new se(I,1)),O.setIndex(F),l.needsUpdate=!0,r=new de(O,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=g.get(x).slot,T(u),i.refresh()}function T(x){if(u=x,!d)return;let y=g.get(x),A=y&&d[y.slot]===y?y.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(x,y=!1){let A=y||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!x&&b===0&&!M)return;let E=x&&d===_.get(g.get(x).key);if(x&&(A||E||!c)){if(v(x),M=null,A||E&&b===1){b=1;return}M={from:0,to:1,start:performance.now()}}else r&&(M={from:b,to:0,start:performance.now(),next:x,duration:A?1:230})}function w(x,y){if(!r)return;if(M){let D=Oe.smoothstep(y-M.start,0,M.duration||310);if(b=Oe.lerp(M.from,M.to,D),D>=1){let F=M.next;M=null,F&&(v(F),M={from:0,to:1,start:y})}i.refresh()}let A=x.position.distanceTo(xp(...h.point))/Math.max(1,innerHeight/1480),E=(x.position.z-h.point[2])*p,I=b*(1-Oe.smoothstep(A,8.5,11.6))*Oe.smoothstep(E,.18,1);return o.uniforms.weight.value=I,c=I>.2,r.visible=s.visible=I>.001,s.material.opacity=I,i.reading(h.point[2],I),c&&u&&g.get(u).key===g.get(h).key}function C(x){if(!c||Math.abs(x.direction.z)<1e-5)return;let y=(h.point[2]+.19*p-x.origin.z)/x.direction.z;if(y<0)return;let A=x.at(y,xp());for(let E of d){let[I,D]=E.entry.point;if(Math.abs(A.x-I)<.191&&Math.abs(A.y-D)<.181)return{entry:E.index}}}return{pick:C,tick:w,show:S,mark:T,delay(x){M&&(M.start+=x)}}}var Oo=(...n)=>new B(...n),Wn="#233853",Ls="#112138",wu="#6283a7",Bo="#ffcb76",Us="#5debe3",yv="#ff84a9",dl=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Tu=(n,t)=>new xt(n).multiplyScalar(t),bp=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,fl=n=>(100*n).toFixed(1)+"%";function Sp(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:u,beam:d,strand:p}=e,_=Ki(n,a,t,s,r,o),{h:g,q:m,k:f,queries:M,keys:b,weights:v}=_,T=b.length,S=dl[g],C=innerWidth/innerHeight<.76?2.78:0,x=L=>3.94+C-(1.13+C/3)*L,y=(L,z,W)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:z,key:{query:m,key:L},caption:W}),A=-3,E=3.05,I=Math.min(1.12+C/5,(4.55+C)/T),D=L=>2.245+C*.5+I*((T-1)/2-L);for(let L of[-1,1]){let z=L*3.03;c(z,-.26,0,2.39,.42,1.63,Wn),c(z,-.48,0,2.06,.12,1.44,Ls);for(let W of[-.83,.83])c(z+W,-2.92,.05,.26,4.92+C,.54,Ls),c(z+W,-2.92,.33,.083,4.8,.036,L<0?Us:S,!0);c(z,2.36+C*.5,-.726,1.98,4.75+C,.167,Ls);for(let W=0;W<7;W++){let K=(W-3)*.222;c(z+K,2.36+C*.5,-.627,.051,4.72+C,.034,Wn),W%2===0&&c(z+K,2.36+C*.5,-.603,.018,4.71+C,.021,Tu(L<0?Us:S,.136),!0)}for(let W of[-1,1]){c(z+W,2.38+C*.5,-.4,.16,5.07+C,.52,wu),c(z+W,2.36+C*.5,-.13,.035,5.05+C,.018,L<0?Us:S,!0);for(let K=0;K<9;K++)c(z+W,.03+K*(.597+C/8),-.099,.185,.061,.121,Wn)}c(z,4.92+C,-.12,2.2,.44,.98,Ls),c(z,5.16+C,-.12,2.26,.038,1.02,L<0?Us:S,!0)}i(a?"MEMORY":"SOURCE",Us,A,4.92+C,.39,1.97,.38),i("Q"+(m+1)+" "+bp(M[m]),S,E,4.92+C,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,Wn);for(let L of[-1,1])d(Oo(0,-.27,-.39),Oo(1.91*L,.42,-.39),.12,wu,!1);c(0,-.21,.258,3.63,.555,.413,Ls),i("Q"+(m+1)+" \xB7 K"+(f+1)+"    "+fl(v[f]),Bo,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,Wn),c(-1.72*(1-v[f]),.119,.291,3.44*v[f],.061,.17,Bo,!0);let F=(L,z=g)=>y(L,z,"H"+(z+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(L+1)+" \xB7 "+b[L]+" \xB7 "+fl(v[L])),O=L=>Oo(-1.86,D(L),.41),k=L=>Oo(1.913,x(L),.34);for(let L=0;L<T;L++){let z=D(L),W=f===L,K=W?Bo:Us,Q=v[L],at=W?.44:.307;c(A,z,-.035,2.053,I*.882,.63,Wn),c(A,z,at-.11,2,I*.82,.225,Ls);let St=T>9?"K"+(L+1)+" "+fl(Q):bp(b[L],12);i(St,W?Bo:"#dcefff",A,T>9?z:z+I*.14,at+.018,1.908,Math.min(T>9?.353:.389,I*(T>9?.78:.418))),T<=9&&(i(fl(Q),K,A-.5,z-I*.206,at+.018,.86,Math.min(.253,I*.258)),c(A+.445,z-I*.21,at,.868,.054,.034,Wn),c(A+.011+Q*.434,z-I*.21,at+.027,Math.max(.012,Q*.868),.059,.037,K,!0)),c(-1.899,z,.26,.29,Math.min(.32,I*.48),.31,Wn),c(-1.855,z,.425,.18,Math.min(.16,I*.305),.04,K,!0),l(-3.01,z,2.34,I*.94,F(L),at,.54)}for(let L=0;L<4;L++){let z=Ki(n,a,t,m,L),W=L===g,K=x(L),Q=dl[L],at=W?.586:.362;c(E,K,-.06,2.06,1.042,.703,Wn),c(E,K,at-.117,2.048,.973,.25,Ls),c(4.039,K,at,.039,.958,.045,Q,!0),u(2.475,K,at,.371,.093,Wn),h(2.475,K,at+.056,.338,W?.068:.032,Q,!0),h(2.475,K,at+.057,.404,.014,wu,!0),i("H"+(L+1),Q,2.475,K,at+.063,.448,.263),c(1.933,K,.222,.329,.382,.335,Wn),c(1.893,K,.402,.19,.237,.09,Q,!0);for(let[St,ht]of z.value.entries()){let H=3.039+St*.234,tt=.393*Math.tanh(ht);c(H,K,at+.02,.183,.848,.051,Wn),c(H,K+tt/2,at+.051,.149,Math.max(.02,Math.abs(tt)),.039,ht<0?yv:Us,!0),c(H,K,at+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,K,2.25,1.083,y(L===g?f:z.best,L,"Head "+(L+1)+" \xB7 "+M[m]),at,.59)}for(let L of[0,1,2,3]){let{weights:z,best:W}=Ki(n,a,t,m,L),K=L===g;for(let[Q,at]of z.entries()){if(!K&&Q!==W)continue;let St=K&&Q===f,ht=O(Q),H=k(L),tt=[],ft=K?St?Bo:Tu(dl[L],.38+.62*Math.sqrt(at)):Tu(dl[L],.157),mt=K?.023+.115*Math.sqrt(at):.026;for(let Y=0;Y<=26;Y++){let rt=Y/26,bt=rt*rt*(3-2*rt),U=Math.sin(Math.PI*rt),Ot=Oo(ht.x+(H.x-ht.x)*rt,(1-bt)*ht.y+bt*H.y+U*(.68+.46*at),(1-rt)*ht.z+rt*H.z+U*(K?.59+.96*at:-1.51));if(K&&Y&&Y<26){let Et=Math.max(.082,mt*1.07);l(Ot.x,Ot.y,Et+.16,Et+.2,F(Q),Ot.z,Et+.145)}tt.push(Ot)}if(p(tt,mt,ft,K?.37+.34*at:.27,Q*.641+L*.273),St)for(let Y of[6,12,18]){let rt=tt[Y];c(rt.x,rt.y,rt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var Ns=(...n)=>new B(...n),Eu="#71beff",pl="#56f5d6",wp="#ff87b2",ml="#ffd591",ko="#0a1931",Fs="#263d5a",gl="#577399",Os="#ecffff",_l=(n,t)=>new xt(n).multiplyScalar(t);function Tp(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:u,input:d}=n,p=c.length,_=Math.min(.94,6/p),g=_*.89,m=Math.min(1,_/.9),f=p*_,M=A=>(A-(p-1)/2)*_,b=A=>4.79-A*.218,v=l>=0?l:0,T=h[a][v],S=u[a][v],w=d[a][v],C=A=>Array.from(c[A]).slice(0,13).join(""),x=(A,E)=>({l:0,head:0,section:"Input",token:A,key:E,caption:"E"+(A+1)+" \xB7 C"+(E+1)+" \xB7 "+c[A]+" \xB7 "+h[A][E].toFixed(5)}),y=-f*.5;e(0,.02,.06,Math.max(2.85,f+.64),.214,1.78,ko);for(let A=0;A<p;A++){let E=M(A),I=a===A,D=I?pl:Eu,F=.08+(I?.36*m:0),O=I?1:.59;e(E,2.61,F-.24,g,5.07,.41,Fs),e(E,3.1,F-.012,g*.94,3.71,.083,ko),e(E,1.05,F-.125,g+.02,.325,.66,Fs),e(E,.35,F-.19,g+.02,.33,.51,Fs),e(E,1.04,F+.212,g*.77,.047,.043,D,!0),s(Ns(E,.05,F+.098),Ns(E,1.04,F+.098),D,.58,.22*A,.51);for(let L of[-1,1])e(E+L*g*.464,3.08,F+.024,.026,3.76,.092,gl),e(E+L*g*.464,3.08,F+.084,.015,3.72,.028,_l(D,O*.37),!0);e(E,5.183,F-.02,g+.043,.404,.68,I?gl:Fs),e(E,5.395,F-.018,g*.87,.02,.55,_l(D,O),!0);let k=_<.61?String(A+1).padStart(2,"0"):C(A);o(k,I?pl:Os,E,5.181,F+.327,g*.99,.267),i(E,5.182,g,.42,x(A,v),F,.674);for(let L=0;L<16;L++){let z=h[A][L],W=Math.abs(z)/Math.sqrt(3),K=v===L&&I,Q=z<0?wp:pl,at=.072+.385*W*m,St=K?.168:.133,ht=F+.029+at,H=b(L);if(e(E,H,F+.029+at*.5,g*.786,St,at,K?gl:Fs),e(E,H,ht+.007,g*.783,St*.85,.028,_l(Q,O*(.058+.42*W)),!0),e(E+g*.185*Math.sign(z),H,ht+.023,g*.312,St*.4,.012,K?Os:_l(Q,O*(.38+.58*W)),!0),i(E,H,g*.96,.218,x(A,L),F+.029+at*.5,at+.03),K){for(let mt of[-1,1])e(E,H+mt*.098,ht,g*.89,.021,.054,ml,!0);let tt=Ns(E,H,ht+.03),ft=Ns(E+g*.483,H,1.37);r([tt,ft,Ns(E+g*.483,1.061,1.37),Ns(-2.04,.91,1.37),Ns(-2.04,.66,1.39)],.02,ml,.68)}}}for(let A=0;A<16;A++){let E=y-.201;e(E,b(A),.134,.333,.196,.447,ko),o(String(A+1).padStart(2,"0"),A===v?ml:Eu,E,b(A),.362,.286,.183),i(E,b(A),.324,.216,x(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,ko),e(0,.07,1.45,6.35,.039,.416,gl);for(let[A,[E,I,D]]of[["E",T,pl],["P",S,Eu],["IN",w,ml]].entries()){let F=(A-1)*2.064;e(F,.434,1.65,1.82,.56,.18,Fs),o(E+" "+I.toFixed(4),D,F,.458,1.746,1.71,.339),e(F,.219,1.75,1.76,.048,.03,ko);let O=I*.288;Math.abs(O)>1e-5&&e(F+O*.5,.219,1.782,Math.abs(O),.037,.021,I<0?wp:D,!0),e(F,.219,1.798,.018,.081,.016,Os,!0),i(F,.43,1.85,.53,x(a,v),1.662,.237)}for(let A of[-1,1]){let E=A*1.036;e(E,.435,1.716,.151,.031,.031,Os,!0),A===-1?e(E,.435,1.716,.029,.146,.031,Os,!0):e(E,.357,1.716,.151,.031,.031,Os,!0)}e(0,.91,1.57,2,.26,.169,Fs),o("C"+(v+1)+" / "+C(a),Os,0,.909,1.667,1.92,.217)}var Ji=(...n)=>new B(...n),xl="#0c1932",Dr="#233b61",vv="#4d628b",zo="#ffd18b",yl=["#50f6e3","#66bcff","#c894ff","#ff84bd"],Ep=n=>-1.08+.72*n;function Ap(n,t,{box:e,hit:i,beam:s,packet:r},o,a){let{rows:l,cache:c}=n.layers[t],h=l.length,u=Math.min(.94,6/h),d=h*u,p=Math.floor((a.x-1)/4)===t,_=p?(a.x-1)%4:0,g=p&&a.y>=0&&a.y<h?a.y:h-1,m=p&&a.z>=0?a.z:-1,f=yl[_],M=l[g].heads[_].group,b=Math.max(d,2);for(let E=0;E<4;E++){let I=Ep(E),D=!p||E===_,F=D?yl[E]:vv;e(I,-.29,0,.645,.31,b,Dr),e(I,-.135,0,.612,.063,b,xl),e(I-.302,-.118,0,.024,.019,b,F,!0),D&&r(Ji(I-.302,-.089,-b/2),Ji(I-.302,-.089,b/2),F,.43,.21*E,.42),e(I,-.309,b*.5+.017,.691,.44,.115,xl),o("H"+(E+1),F,I,-.299,b*.5+.08,.601,.257),i(I,-.31,.66,.51,{section:"Attention",l:t,token:g,head:E,caption:"Inspect H"+(E+1)},b*.5,.28);for(let O=0;O<h;O++){let k=(O-(h-1)/2)*u,L=E===_&&(g===O||m===O),z=Math.min(.355,u*.779);e(I,-.079,k,.426,.079,z,Dr),e(I,-.027,k,.312,.036,.67*z,L?zo:F,!0),e(I,0,k,.193,.093,.19,L?"#e4ffff":F,!0),i(I,-.041,.43,.31,{section:"Attention",l:t,token:O,head:E,caption:"H"+(E+1)+" \xB7 "+n.tokens[O]},k,z)}}let v=-1.536;e(v+.049,-.432,0,.168,.862,b+.12,xl);for(let E=0;E<h;E++){let I=(E-(h-1)/2)*u,D=h===1?1.76:u*.969,F=g===E||m===E,O=Array.from(n.tokens[E]),k=h>10?String(E+1):O.length>12?O.slice(0,11).join("")+"\u2026":n.tokens[E];o(k,F?zo:"#d9eaff",v-.044,-.116,I,D,Math.min(.245,D*.55),"left"),[c[E].Q[_],c[E].K[M],c[E].V[M]].forEach((z,W)=>{z.forEach((K,Q)=>{let at=-.327-W*.193,St=I+D*(Q-1.5)*.213,ht=.24+.74*Math.abs(Math.tanh(K)),H=new xt(yl[W]).multiplyScalar(ht);e(v-.052,at,St,.043,.117,.164*D,H,!0)})}),i(v,-.412,.176,.886,{section:"Attention",l:t,token:E,head:_,caption:"Q"+(E+1)+" \xB7 "+n.tokens[E]+" \xB7 KV "+(M+1)},I,D)}for(let E=0;E<3;E++)o(["Q","K","V"][E],yl[E],v-.066,-.327-E*.193,-b*.5-.188,.261,.191,"left");let T=innerWidth/innerHeight<.76,S=T?Math.min(2.94,2.22+.095*h):h>9?2.74:2.36,w=T?.816:b*.5+S*.5+.53,C=T?-2.63:-.37,x=T?-S*.5-1.44:1.64,y=S/h;for(let E of[-1,1]){let I=w+E*(S*.5+.046);e(C+.09,x,I,.316,S+.176,.075,Dr),e(C-.071,x,I,.022,S+.112,.019,f,!0)}e(C+.161,x,w,.214,S+.105,S+.095,xl),e(C,x+S*.5+.214,w,.201,.421,S+.246,Dr);let A="H"+(_+1)+"   "+n.cfg.mask.toUpperCase();if(o(A,f,C-.111,x+S*.5+.208,w,S+.112,.283,"left"),o(h<=5?"SOFTMAX  %":"P = SOFTMAX",zo,C-.085,x-S*.5-.193,w,S,.25,"left"),T)for(let E of[-1,1]){let I=w+E*S*.395;s(Ji(C+.018,x+S*.5,I),Ji(-1.4,-.725,I),.091,Dr,!1)}else s(Ji(C,x-.77,w-S*.5),Ji(Ep(1),-.296,b*.5),.047,Dr,!1);l.forEach(({heads:E},I)=>E[_].weights.forEach((D,F)=>{let O=x+((h-1)*.5-I)*y,k=w+(F-(h-1)*.5)*y,L=I===g&&F===m,z=.078+.81*D,W=L?zo:D?new xt(f).multiplyScalar(z):"#71304e",K=.04+Math.min(.234,y)*D;if(e(C-K*.5,O,k,K,.84*y,.84*y,W,!0),D&&h<=5){let at=D<5e-4?"<.1":(100*D).toFixed(D>.9995?0:1);o(at,L?zo:"#ebffff",C-K-.006,O,k,Math.min(1.56,y*.755),Math.min(.64,y*.367),"left")}if(!D&&h<=9){let at=y*.21;s(Ji(C-K-.009,O-at,k-at),Ji(C-K-.009,O+at,k+at),y*.049,"#d57c99")}let Q="Q"+(I+1)+" \u2192 K"+(F+1)+" \xB7 "+(D?(D*100).toFixed(2)+"%":"Masked");i(C-K/2,O,K+.058,y,{section:"Attention",l:t,token:I,key:F,head:_,caption:Q},k,y)}))}var In=(...n)=>new B(...n),Vo="#5cf5ce",vl="#6bd8ff",Mv="#ffbb67",bv="#ff7eaf",Sv="#bc8aff",Ho="#0f213c",Bs="#344c70";function Cp(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],u=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),p=[[-3.95,"INPUT",u,vl],[h.cross?-1.73:-.93,"SELF",h.selfResidual,Mv,h.attention],...h.cross?[[.69,"CROSS",h.residual,bv,h.cross.update]]:[],[3.21,"MLP",h.output,Sv,h.down]],_=1.33/Math.max(...p.flatMap(f=>f[2].map(Math.abs)),.01),g=2.39,m=f=>g+_*f;e(0,.25,0,9.09,.39,4.51,Ho),e(0,.457,-.032,9.01,.036,4.36,Bs);for(let f of[-1,1])e(0,.54,f*2.163,9.12,.181,.115,Ho),e(0,.632,f*2.163,9.12,.019,.044,vl,!0),i(In(f*4,.23,-1.9),In(f*2,1.15,-2.97),.157,Bs,!1);for(let f=0;f<16;f++){let M=f===d,b=(f-7.5)*.546,v=1.97-f*.262,T=M?Vo:vl,S="Channel "+(f+1)+" \xB7 "+u[f].toFixed(3)+" \u2192 "+h.output[f].toFixed(3),w={l:t,token:l,head:0,section:"Residual",key:f,caption:S};e(b,.421,2.394,.504,.562,.42,M?Vo:Bs,M),a(String(f+1).padStart(2,"0"),T,b,.42,2.612,.475,.32),o(b,.421,.537,.69,w,2.39,.54),e(0,.487,v,8.77,.021,.024,Ho);for(let y of[-1,1]){let A=y===1?h.output[f]:u[f],E=y*4.48,I=m(A);e(E,(I+.49)/2,v,.134,I-.45,.219,Ho),e(E,I,v,.196,.099,.211,T,!0),e(E-.08,(I+.58)/2,v,.022,I-.58,.035,M?Vo:Bs,!0),o(E,I-.062,.239,.351,w,v,.237)}for(let y of[-1,1]){let A=y*4.472;e(A,g,v,.138,.022,.19,Bs,!0)}let C=[In(-4.47,m(u[f]),v)];p.forEach(([y,A,E,I,D],F)=>{let O=m(E[f]),k=In(y,O,v),L=C.at(-1),z=y-L.x,W=new _r(L,L.clone().add(In(z*.43,0,0)),k.clone().sub(In(z*.43,0,0)),k);if(C.push(...W.getPoints(Math.max(2,Math.round(z*3.5))).slice(1)),e(y,O,v,M?.159:.094,M?.159:.094,M?.166:.101,M?"#ffffff":new xt(I).multiplyScalar(.44),!0),o(y,O,.216,.205,w,v,.19),M&&D){let K=In(y-1.47,m(p[F-1][2][f]),v-.84);i(K,In(K.x,.54,K.z),.057,Bs,!1),e(K.x,.62,K.z,.18,.083,.19,I,!0);let Q=new _r(K,K.clone().add(In(.55,0,.11)),k.clone().sub(In(.45,0,.14)),k);r(Q.getPoints(15),.062,I,.81,f*.371),e(K.x,K.y,K.z,.167,.219,.148,I,!0)}});for(let y=1;y<=4;y++)C.push(In(3.21+y*1.25/4,m(h.output[f]),v));let x=new xt(Vo).lerp(new xt(vl),f/15);r(C,M?.072:.029,M?Vo:x.multiplyScalar(.39),.19+f%4*.017,f*.439),M&&C.forEach((y,A)=>{A%2===0&&o(y.x,y.y,.24,.188,w,y.z,.19)})}p.forEach(([f,M,b,v,T],S)=>{let w=p.length===4?(S-1.5)*2.24:(S-1)*2.94,C=m(b[d]),x=1.97-d*.262,y=In(w,4.12,-1.98);e(w,4.461,-2.034,2.149,1.044,.203,Ho),e(w,4.968,-1.911,2.1,.035,.088,v,!0),e(w,2.22,-2.227,.091,3.99,.125,Bs);let A=T?(T[d]>=0?"+":"")+T[d].toFixed(4):"CH "+(d+1);a(M+" "+A,v,w,4.672,-1.922,2.014,.272),a(b[d].toFixed(4),"#effdff",w,4.262,-1.922,1.86,.382);let E=In(f,C,x);i(y,E,.013,v),s(y,E,v,.42,S*.21,.387)})}var $i=(...n)=>new B(...n),Ml="#6ec7ff",bl="#ff86ae",Lr="#ffbb6a",Sl="#49ffd0",wl="#152343",ks="#283a5f";function Rp(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:u}=a,d=Math.max(...l,...c),p=4.31,_={section:"Training",l:2,token:n.tokens.length-1,head:0},g=f=>(f*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,wl);for(let f of[-1,1])e(0,.205,f*2.046,8.98,.019,.024,bl,!0),e(f*p,.18,-.12,.37,.28,4.29,ks),e(f*p,2.31,-1.908,.224,4.47,.41,wl),e(f*p,2.31,-1.678,.062,4.38,.037,bl,!0),s($i(f*p,4.53,-1.89),$i(f*p,.29,1.71),.106,ks,!1),s($i(f*p,4.58,-1.795),$i(f*p,.28,1.81),.03,Ml);e(0,4.56,-1.89,8.94,1.1,.43,wl),e(0,4.09,-1.642,8.86,.03,.021,ks),e(0,4.97,-1.648,8.86,.024,.028,bl,!0),o("STEP "+u+" / "+a.method,bl,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",Lr,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+g(l[h])+" \u2192 "+g(c[h]),Sl,1.48,4.315,-1.644,5.14,.294);for(let f=0;f<19;f++){let M=f===h,b=(f-9)*.426;e(b,.421,-.355,.396,.886,2.65,M?"#364973":ks),e(b,.379,1.66,.398,.092,1.78,M?Lr:ks,M,new Fe().setFromAxisAngle($i(1,0,0),Math.PI/6)),o(n.vocab[f],M?Lr:"#c6dcf1",b,.434,1.69,1.718,.338,"ramp"),i(b,.433,.405,.9,{..._,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},1.682,1.45);let v=[];for(let[x,y]of[l[f],c[f]].entries()){let A=x?-1.24:.628,E=2.788*y/d,I=new xt(x?Sl:Ml).multiplyScalar(M?1.2:.615),D=M?.361:.311;e(b,.904+E/2,A,D,.105+E,.41,wl),e(b,.904+E/2,A+.215,D*.48,E+.021,.018,I,!0),e(b-D*.5-.01,.904+E/2,A,.018,E+.028,.09,I,!0),e(b,.958+E,A,D+.046,.054,.461,M?"#ffffff":I,!0),(M||y>.6*d)&&r($i(b,.887,A+.23),$i(b,.992+E,A+.23),I,.69,f*.75,.337),v.push($i(b,1.007+E,A)),i(b,.904+E/2,.389,E+.323,{..._,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},A,.61)}let[T,S]=v,w=M?Lr:c[f]>=l[f]?Sl:Ml,C=new xt(w).multiplyScalar(M?.86:.16);s(T,S,M?.043:.016,C),(M||f%2===0)&&r(T,S,w,.423,f*.231,M?.638:.259),e(b,.035,2.436,.38,.065,.125,M?Lr:ks,M),i(b,.44,.407,.622,{..._,key:f,caption:n.vocab[f]+" \xB7 "+g(l[f])+" \u2192 "+g(c[f])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,ks),o("NOW",Ml,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,Lr,-.121,-.087,2.619,3.69,.296),o("STEP +1",Sl,2.453,-.087,2.619,1.648,.282)}var ui=(...n)=>new B(...n),Au="#0f1d38",ji="#243653",Go="#435878",di="#60d5ff",Ur="#70f4ca",Xo="#ffbc65",Cu="#ff7395",wv={Sign:Cu,Exponent:Xo,Fraction:di,Integer:Ur},Wo=Math.PI*2;function Nr(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function Pp(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,u){let d=n.layers[t],{store:p}=d,{reference:_,packet:g,errors:m,d:f,binary:M,raw:b,name:v}=al(d,c,h),T={section:"Quantization",l:t,token:c,head:0},S=-1.95,w=2.68;e(-.04,.1,-.12,8.96,.27,1.94,ji),e(-.04,.173,.864,8.87,.032,.018,di,!0);for(let O of[-3.78,-.1,1.7,3.86])i(ui(O,.08,-.54),ui(O*.4,1,-2.58),.21,ji,!1),i(ui(O,.08,-.39),ui(O*.4,1.13,-2.58),.04,di);r(S,w,-.54,2.57,.68,ji),r(S,w,-.13,2.47,.31,Au),o(S,w,.039,2.416,.022,di,!0),o(S,w,.049,2.33,.067,ji),o(S,w,.05,1.63,.064,Go),o(S,w,.055,1.108,.015,di,!0);let C=p.bits===4?M:"0x"+b.toString(16).toUpperCase().padStart(p.bits/4,"0");l(v+" / "+p.precision,Ur,S,w+.543,.084,1.74,.273),l(C,"#f0feff",S,w+.195,.091,1.978,.379),l(_[f].toFixed(5),di,S,w-.181,.091,1.82,.242),l(g.values[f].toFixed(5),Xo,S,w-.47,.091,1.72,.242),l("\u0394 "+m[f].toExponential(1),Cu,S,w-.751,.091,1.451,.204);for(let O=0;O<64;O++){let k=Wo*O/64;e(S+2.324*Math.sin(k),w+2.324*Math.cos(k),.065,.017,O%8?.048:.12,.015,O%8?Go:di,!0,-k)}for(let O=0;O<p.bits;O++){let k=Wo*O/p.bits,L=Math.sin(k),z=Math.cos(k),W=Math.min(.61,10.41/p.bits),K=S+1.93*L,Q=w+1.93*z,at=Number(M[O]),St=wv[Nr(p,O)],ht=u===O,H=(at?.447:.133)+(ht?.29:0);e(K,Q,.051+H*.5,W,.624,H,ht?Go:ji,!1,-k),e(K,Q,.054+H,W*.81,.486,.034,at?St:new xt(St).multiplyScalar(.075),!0,-k),e(S+2.21*L,w+2.21*z,H+.08,W*.94,.051,.028,ht?"#ffffff":St,!0,-k),(ht||at)&&a(ui(K,Q,.041),ui(K,Q,H+.16),St,.68,O*.646,.34);let tt=Wo*(.25-(O+.5)/p.bits);o(S,w,.073,1.55,.104,St,!0,tt+.021,tt+Wo/p.bits-.021),ht&&(o(S,w,.092,1.413,.05,"#ffffff",!0,tt+.015,tt+Wo/p.bits-.015),i(ui(S+L*1.06,w+z*1.06,.11),ui(K,Q,H+.197),.033,"#ffffff"));let ft=Math.min(.66,11.3/p.bits);s(K,Q,ft,ft,{...T,key:{scalar:f,bit:O},caption:Nr(p,O)+" bit "+(p.bits-1-O)+" \xB7 "+at},.05+H/2,H+.176)}let x=Math.max(.001,..._.map(Math.abs),...g.values.map(Math.abs)),y=n.cfg.attention==="MLA",A=y?1:2,E=p.width/A,I=Math.min(.91,4.21/E),D=O=>1.72+O*1.85+(y?.944:0),F=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Au);for(let O=0;O<A;O++){let k=D(O);e(k,F,.096,1.78,4.52,.17,ji),e(k,F,.209,1.66,4.38,.11,Au),l(y?"LATENT":O?"VALUE":"KEY",O?Xo:di,k,4.926,.22,1.73,.31);for(let L=0;L<E;L++){let z=O*E+L,W=z===f,K=F+((E-1)/2-L)*I,Q=W?.735:.422;if(e(k,K,(Q+.2)/2,1.65,I*.95,Q-.2,W?Go:ji),W){e(k,K+I*.432,Q+.034,1.64,.026,.044,Ur,!0),e(k,K-I*.432,Q+.034,1.64,.026,.044,Ur,!0);let ht=ui(k-.82,K,Q+.13),H=ui(.73,K,Q+.13);i(ht,H,.03,Ur),a(ht,H,Ur,.64,0,.37)}[_[z],g.values[z]].forEach((ht,H)=>{let tt=.036+1.33*Math.abs(ht)/x,ft=K+(H?-.185:.185)*I;e(k-.749,ft,Q+.057,.077,I*.249,.066,ht<0?Cu:Go,ht<0),e(k-.642+tt/2,ft,Q+.056,tt,I*.28,.091,H?Xo:di,!0)});let St=(y?"Latent":O?"Value":"Key")+" "+(L+1);s(k,K,1.66,I,{...T,key:{scalar:z,bit:-1},caption:St+" \xB7 "+_[z].toFixed(4)+" \u2192 "+g.values[z].toFixed(4)},(Q+.2)/2,Q+.012)}}for(let O of[.72,4.59])e(O,2.72,.204,.106,4.96,.68,ji),e(O,2.72,.55,.03,4.89,.026,di,!0);l(p.stride+" B / TOKEN",Xo,2.645,.216,.926,2.93,.231)}var Ai=(...n)=>new B(...n),Tl="#0d1c39",zs="#243b61",Ru="#060e22",El="#547597",qo="#5ed9ff",Tv="#ce8aff",Yo="#6cffd6",Ip="#ffbe7a",Dp=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function Lp(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],u=!!c[0].latent,d=u?1:n.groups,p=D=>Math.floor(D*d/4),_=D=>.65+(D-(d-1)*.5)*g,g=d===4?1.56:d===2?2.39:3.07,m=_(0)-g/2,f=_(d-1)+g/2,M=h.pageSize*h.pages.length,b=n.cfg.layout==="Paged",v=.101,T=Math.min(.648,(3.88-v*(h.pages.length-1))/M),S=T*M+(h.pages.length-1)*v,w=.47+(3.88-S)*.5,C=w+S,x=f-m+1.67,y=.65-.72,A=C+.33;e(y,(C+w)/2,-.71,x,S+.44,.35,Tl);for(let D of[-1,1]){let F=y+D*x*.5;e(F,C*.5,-.05,.156,C+.35,1.78,zs),e(F,C*.5,.848,.041,C+.33,.027,qo,!0),e(F,.05,-.084,.47,.125,2.06,zs),e(F,.08,.95,.36,.04,.028,qo,!0),i(Ai(F,1,-1),Ai(F*.31,1,-2.42),.105,zs,!1),s(Ai(F,1,-1),Ai(F*.31,1,-2.42),qo)}for(let D of[w-.106,C+.14])e(y,D,-.02,x,.22,1.65,zs),e(y,D,.812,x-.14,.024,.026,El,!0);for(let D=0;D<4;D++){let F=(D-1.5)*1.74+.38,O=Dp[D],k=p(D),L=_(k),z=Ai(L,A-.04,.23),W=Ai(F,5.5,-.26);e(W.x,W.y,W.z,1.25,.55,.57,zs),e(W.x,W.y-.223,W.z+.297,1.14,.036,.026,O,!0),o("HEAD "+(D+1),O,W.x,W.y,W.z+.29,1.17,.32);let K=l<0||D===l,Q=new xt(O).multiplyScalar(K?.86:.29);z.x+=((D+.5)%(4/d)-2/d)*.14,i(z,W,.073,Ru,!1);let at=Ai(0,0,.046);z.add(at),W.add(at),i(z,W,.037,Q),K&&s(z,W,O,.52,.13*D),r(W.x,W.y,1.28,.55,{section:"KV cache",token:a,head:D,l:t,caption:"Head "+(D+1)+" \xB7 "+(u?"latent":"group "+(k+1))},W.z,.57)}let E=l<0?-1:p(l);for(let D=0;D<d;D++){let F=_(D),O=u?"LATENT \xB7 4":"K"+(D+1)+" / V"+(D+1);e(F,A,.24,g-.03,.53,.89,Tl),o(O,D===E?Yo:qo,F,A,.699,g-.08,.28),e(F,A+.23,.695,g-.16,.035,.02,D===E?Yo:El,!0)}for(let D=0;D<h.pages.length;D++){let F=h.pageSize*T,O=C-D*(F+v)-F*.5,k=Dp[D];e(y,O,-.458,x-.06,F,.077,Ru),b&&(e(y,O+F*.5+.022,.824,x-.14,.035,.032,k,!0),o("P"+(D+1),k,f+.55,O,.959,.47,.282),e(f+.498,O,.81,.73,.38,.27,zs));for(let L=0;L<h.pageSize;L++){let z=D*h.pageSize+L,W=O+((h.pageSize-1)/2-L)*T,K=z<h.count,Q=(z+1).toString().padStart(2,"0")+"  "+(K?Array.from(n.tokens[z]).slice(0,12).join("")+(Array.from(n.tokens[z]).length>12?"\u2026":""):"FREE");o(Q,K?z===a?Yo:"#bccfed":El,m-.72,W,.86,1.33,Math.min(.31,T*.93));for(let at=0;at<d;at++){let St=_(at),ht=z===a&&(E<0||E===at),H=h.bits===32?1:h.bits===8?.72:.54,tt=K?.62+(ht?.26:0)+H*.076:.12;if(e(St,W,tt-H*.5,g-.052,T*.9,H,K?zs:Tl),e(St,W,tt+.022,g-.133,T*.767,.041,Ru),!K){e(St,W,tt+.055,g-.32,.026,.022,El);continue}let ft=u?c[z].latent:[...c[z].K[at],...c[z].V[at]],mt=(g-.27)/(ft.length+(u?0:.53));if(ft.forEach((rt,bt)=>{let U=bt-(ft.length-1)*.5,Ot=St+(U+(u?0:Math.sign(U)*.265))*mt,Et=Math.abs(Math.tanh(rt)),Ut=new xt(u?Ip:bt<4?qo:Tv).multiplyScalar((ht?1:.73)*(.133+Et));e(Ot,W,tt+.069,mt*.755,T*.535,.079,Ut,!0)}),ht){for(let rt of[-1,1])e(St,W+T*rt*.417,tt+.092,g-.108,.023,.031,Yo,!0);s(Ai(St-g/2+.09,W-T*.417,tt+.12),Ai(St+g/2-.09,W-T*.417,tt+.12),Yo,.45,0,.44)}let Y="Token "+(z+1)+" \xB7 "+(u?"latent":"KV "+(at+1))+" \xB7 "+h.stride+" B / token";r(St,W,g-.026,T,{section:"KV cache",l:t,head:at*(4/d),token:z,caption:Y+" \xB7 "+n.tokens[z]},tt-H*.5,H+.23)}}}let I=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+M+"   "+h.bytes+" B";e(y,w-.31,.733,x-.19,.44,.294,Tl),o(I,Ip,y,w-.306,.887,Math.min(4.4,x-.36),.334)}function Al(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=new Ms(t);i.colorSpace=tn,i.anisotropy=4;let s=new yn({map:i}),r=[],o=[],a=0;function l(){a=0,r=[],o=[],e.fillStyle="#081422",e.fillRect(0,0,t.width,t.height),e.textAlign="center",e.textBaseline="middle"}function c(u,d,p,_,g,m,f,M="front"){let b=a%4*256,v=Math.floor(a/4)*52;if(a++,v+52>t.height)throw Error("Label atlas is full");let T=Math.min(244,44*m/f),S=T*f/m,w=b+128,C=v+26;e.fillStyle=d;let x=Math.floor(S*.76);for(e.font="600 "+x+"px monospace";e.measureText(u).width>T*.95&&x>8;)e.font="600 "+--x+"px monospace";e.fillText(u,w,C,T*.96);for(let[y,A]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let E=m*y/2,I=f*A/2;M==="up"?r.push(p+E,_,g-I):M==="ramp"?r.push(p-I,_+E*.5,g-E*Math.sqrt(.75)):M==="left"?r.push(p,_+I,g+E):r.push(p+E,_+I,g),o.push((w+y*T/2)/1024,1-(C-A*S/2)/t.height)}}function h(){let u=new ge;return u.setAttribute("position",new se(r,3)),u.setAttribute("uv",new se(o,2)),i.needsUpdate=!0,new de(u,s)}return{begin:l,plaque:c,finish:h}}var Fr=(...n)=>new B(...n),Qi="#25345c",Pu="#101e36",Up="#a4bfe3",Cl="#46f7d4",Ev="#ff5b99",Np=["Gate","Up","SiLU \xD7 Up","Down"],ts=["#55c8ff","#be8aff","#58f6d4","#ffad6b"];function Fp(n,t,{box:e,hit:i,beam:s,packet:r},o,a,l,c){let h=n.layers[t].rows[a],u=Math.max(0,l),d=c<0?ll(h,l):c,p=[];[h.gate,h.up,h.product,h.down].forEach((f,M)=>{let b=(M-1.5)*1.71,v=ts[M],T=M===3?u:d;e(b,.21,0,1.57,.44,6.25,Qi),e(b,.38,0,1.47,.22,6.15,Pu),e(b,.052,0,1.5,.04,6.3,v,!0);for(let w of[-1,1]){let C=b+w*.713;e(C,.45,0,.09,.22,6.08,Qi),e(C,.564,0,.024,.014,6.06,v,!0);for(let x=0;x<16;x++)e(C,.565,(x-7.5)*.35,.084,.02,.024,x%4?v:Up,!0)}e(b,.39,3.109,1.62,.63,.144,Qi),o(Np[M].toUpperCase(),v,b,.41,3.184,1.58,.4);let S=Math.max(1e-5,...f.map(Math.abs));f.forEach((w,C)=>{let x=M===3?b:b+(C<16?-.314:.314),y=(C%16-7.5)*.35,A=Math.abs(w)/S,E=.32+2.44*A,I=.52+E*.5,D=M===3?.88:.44,F=T===C,O=new xt(v).multiplyScalar(F?1.05:.35+.38*A);if(e(x,.53,y,D+.052,.091,.298,w<0?Ev:Qi,w<0),e(x,I,y,D,E,.274,Pu),e(x,I,y,D-.056,E+.016,.241,Qi),e(x,.52+E,y,D+.012,.067,.294,F?"#ffffff":O,!0),e(x-D/2-.002,I,y,.011,E,.056,O,!0),e(x,I,y+.138,F?D*.74:D*.18,E,.018,O,!0),F){let k=Fr(x,.565+E,y);p.push(k),e(x,I,y,D+.025,E,.228,v,!0),e(x,.62+E,y,D*.42,.092,.165,v,!0)}(F||A>.37)&&r(Fr(x-D/2-.02,.51,y),Fr(x-D/2-.02,.5+E,y),v,.32+.19*A,C*.614,.27),i(x,I,D+.043,E+.13,{section:"Feed-forward",l:t,head:0,token:a,key:M===3?32+C:C,caption:Np[M]+" "+(C+1)+" \xB7 "+w.toFixed(4)},y,.31)})});let _=3.97,g=p.map((f,M)=>{let b=Fr(f.x,_,f.z);return s(f,b,.029,ts[M]),M===0||M===1?r(f,b,ts[M],.65,0):r(b,f,ts[M],.65,-.65),e(b.x,b.y,b.z,.155,.155,.155,ts[M],!0),b}),m=(f,M,b,v)=>{r(f,M,b,.6,-.34,.5,v);let T=new mo(f,f.clone().lerp(M,.5).add(Fr(0,v,0)),M),S=f;for(let w=1;w<=20;w++){let C=T.getPoint(w/20);s(S,C,.028,b),S=C}};m(g[0],g[2],ts[0],1.55),m(g[1],g[2],ts[1],.47),m(g[2],g[3],ts[3],1.12),h.routing.length>1&&h.routing.forEach((M,b)=>{let v=(b-1.5)*1.72,T=-3.16,S=h.expert===b,w="E"+(b+1)+" "+(M*100).toFixed(1)+"%",C=S?Cl:Up;if(e(v,2.36,T,.056,4.04,.07,Qi),e(v,4.48,T,1.61,1.25,.34,Pu),e(v,4.48-.42,T+.18,1.45,.123,.06,Qi),e(v-1.45*(1-M)/2,4.48-.42,T+.22,M*1.45,.12,.04,C,!0),e(v,4.48+.573,T,1.61,.044,.41,S?Cl:Qi,S),o(w,C,v,4.48+.11,T+.178,1.52,.41),S){let x=Fr(v,4.0200000000000005,T+.17);for(let y of[g[0],g[1]])s(x,y,.021,Cl),r(x,y,Cl,.62)}i(v,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:a,head:0,caption:"Expert "+(b+1)+(S?" \xB7 routed":"")+" \xB7 "+(M*100).toFixed(2)+"%"},T,.42)})}var Or="#25395b",Bp="#101d34",Ko="#456180",Br="#57f5cf",Iu="#ca9efe",Op="#5edaff",Av="#ff8cba",Zo=Math.PI*2,Ci=(...n)=>new B(...n);function Cv(){let n=[[],[]],t=[[],[]],e=[[],[]],i=[[],[]],s=[],r=[],o=new ue,a=new Fe,l=Ci(),c=Ci(),h=new ne,u=Ci(0,0,1),d=new en;function p(S,w,C,x,y,A,E,I,D=!1,F=0){let O=Number(D);o.compose(Ci(w,C,x),F?.isQuaternion?F:a.setFromAxisAngle(u,F),Ci(y,A,E)),h.getNormalMatrix(o);let k=new xt(I),L=S.attributes,z=S.index?.array,W=n[O].length/3;for(let K=0;K<(z?.length??L.position.count);K++)t[O].push(W+(z?z[K]:K));for(let K=0;K<L.position.count;K++)l.fromBufferAttribute(L.position,K).applyMatrix4(o),D||c.fromBufferAttribute(L.normal,K).applyNormalMatrix(h),n[O].push(l.x,l.y,l.z),D||i[O].push(c.x,c.y,c.z),e[O].push(k.r,k.g,k.b)}let _=(...S)=>p(d,...S),g=(S,w,C,x,y,A,E=!1,I=0,D=Zo)=>{let F=Math.max(4,Math.ceil(84*(D-I)/Zo)),O=new go(x-y,x,F,1,I,D-I);p(O,S,w,C,1,1,1,A,E),O.dispose()},m=(S,w,C,x,y,A)=>{let E=new uo(x*.96,x,y,64);E.rotateX(Math.PI*.5),p(E,S,w,C,1,1,1,A),E.dispose()},f=Ci(0,1,0);function M(S,w,C,x,y=!0){let A=w.clone().sub(S),E=A.length();E<1e-5||_((S.x+w.x)/2,(S.y+w.y)/2,(S.z+w.z)/2,C,E,C,x,y,a.setFromUnitVectors(f,A.normalize()))}function b(S,w,C,x=.8,y=0,A=.48,E=0){r.push([...S.toArray(),E?8:7,E||A,x,y,...new xt(C).toArray(),...w.toArray()])}function v(S,w,C,x=.31,y=0){let A=S.length-1,E=new xt(C).toArray();for(let I=0;I<A;I++){let D=S[I],F=S[I+1];M(D,F,w,C),x&&r.push([...D.toArray(),9,A,x,y-I/A,...E,...F.toArray()])}}return{box:_,beam:M,strand:v,packet:b,packets:r,dial:m,ring:g,hit:(S,w,C,x,y,A=0,E=.7)=>s.push({box:new ze().setFromCenterAndSize(Ci(S,w,A),Ci(C,x,E)),data:y}),zones:s,finish(S,w){d.dispose(),n.forEach((C,x)=>{let y=new ge;y.setAttribute("position",new se(C,3)),y.setAttribute("color",new se(e[x],3)),y.setIndex(t[x]),i[x].length&&y.setAttribute("normal",new se(i[x],3)),S.add(new de(y,w[x]))})}}}function Rv(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length,a=o>6?Math.ceil(o/2):o,l=Math.min(2.01,6.96/a),c=l*.44;n.tokens.forEach((h,u)=>{let d=Math.floor(u/a),p=l*(u%a-(Math.min(a,o-d*a)-1)/2),_=.51+c+d*(l+.28),g=n.cfg.position==="RoPE"?Br:n.cfg.position==="None"?Ko:Op;t(p,_*.5,-.07,.094,_,.13,Or),t(p+.03,_*.5,.008,.025,_,.022,g,!0),e(p,_,.01,c,.18,Bp),i(p,_,.105,c*.96,c*.095,Or),i(p,_,.115,c*.932,.019,g,!0),i(p,_,.119,c*.825,.016,Ko,!0);for(let b=0;b<24;b++){let v=b*Zo/24,T=c*.777;t(p+T*Math.cos(v),_+T*Math.sin(v),.123,c*(b%6?.043:.128),.012,.012,b%6?Ko:Op,!0,v)}if(n.cfg.position!=="Sinusoidal"){let b=n.cfg.position==="RoPE";Zi(4,u).forEach((T,S)=>{let w=b?T:0,C=b?S?Iu:Br:Ko,x=c*(S?.39:.71);i(p,_,.133+S*.04,x,.016,Ko),w!==0&&i(p,_,.14+S*.04,x,.025,C,!0,0,w%Zo);let y=x*Math.cos(w),A=x*Math.sin(w);t(p+y/2,_+A/2,.157+S*.04,x,.021,.018,C,!0,w),i(p+y,_+A,.173+S*.04,.048,.047,C,!0)})}else n.offsets[u].forEach((b,v)=>{let T=v*Zo/16,S=c*(.43+.25*b);t(p+Math.cos(T)*S/2,_+Math.sin(T)*S/2,.16,S,.032,.02,b<0?Av:Br,!0,T)});e(p,_,.22,.037,.07,Or);let f=Array.from(h).slice(0,14).join("");r(u+1+" / "+f,g,p,_-c-.123,.129,l*.94,.21);let M=n.cfg.position==="RoPE"?" \xB7 "+Zi(4,u).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(p,_-.07,c*2,c*2+.25,{section:"Position",l:0,token:u,head:0,caption:h+M})})}function Pv(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,Bp);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let p=(d-7.5)*.403;d===o&&(e(p,1.87,.061,.39,3.07,.018,"#283148",!0),e(p,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[_,g]of[a[d],l.output[d]].entries()){let m=h*g,f=p+(_?.077:-.077),M=_?Br:Iu;e(f,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,Or),e(f,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new xt(M).multiplyScalar(.61),!0),e(f,1.87+m,.16,.14,.026,.135,M,!0)}i(p,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,Or),e(d*3.44,1.87,.211,.034,3.84,.022,Br,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,Or);let u=n.cfg.norm==="LayerNorm";u&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",Iu,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,Br,-.75,3.52,.17,1.76,.23),s(u?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function kp(n,t,e,i,s){let r=[new _o({metalness:.56,roughness:.415,vertexColors:!0}),new yn({vertexColors:!0})],o={query:-1,h:0,key:-1},a,l,c=[],h,u=0,d=0,p=0,_,g=-1,m=-1,f=-1,M=2.99;function b(){l&&(n.remove(l),t.packets(),l.traverse(x=>x.geometry?.dispose()),l=null,c=[])}function v(x){p=x,l.userData.instrument===4?(l.position.y=.62+s.getComponent(d),l.scale.set(1,Math.max(1e-4,x),1),l.visible=x>.012):l.scale.setScalar(Math.max(1e-4,x)),e.set(l.position.x,x,l.userData.instrument),t.refresh()}function T(){if(b(),![1,2,3,4,5,6,7,9,10,11,12].includes(u))return;if(u>=11&&!h.encoder){u=0,_=null,e.set(0,0,0);return}l=new jn,l.userData.instrument=u,l.userData.narrow=innerWidth/innerHeight<.76,l.rotation.y=u>=4?0:-Math.PI/2,u>=11?(l.position.set(-7.94+7*d,8.35,u===11?-11:-5.77),l.rotation.y=-Math.PI/2):u===1?l.position.set(-13,.862,0):u===4?l.position.set(-7.97+d*7,3.74,0):u===6?l.position.set(-7.9+7*d,-3.45,7.63):u===9?l.position.set(2.65,-3.75,7.45):u===10?l.position.set(-3.5+7*d,-3.75,7.45):u===5?l.position.set(-8+7*d,-3.75,7.45):l.position.set(u===2?-10.75:(u===7?-4.7:-9.6)+d*7,M,0);let x=Cv();if(a??=Al(512),a.begin(),u>=11)Sp(h,d,x,a.plaque,o.query,o.h,o.key,u===12);else if(u===4)Ap(h,d,x,a.plaque,i);else if(u===2)Rv(h,x,a.plaque);else{let y={1:Tp,3:Pv,5:Lp,6:Cp,7:Fp,9:Rp,10:Pp}[u];y(h,d,x,a.plaque,h.tokens[g]?g:h.tokens.length-1,m,f)}x.finish(l,r),x.packets.length&&t.packets(x.packets,l),l.add(a.finish()),n.add(l),c=x.zones,v(p)}function S(x,y=0,A=!1){[1,2,3,4,5,6,7,9,10,11,12].includes(x)||(x=0);let E=innerWidth/innerHeight<.76,I=u!==x||d!==y||(x===4||x>=11)&&l?.userData.narrow!==E;if(!x&&!l)return;u=x,x&&(d=y),x&&I&&(p=0,T());let D=x?1:0;A||matchMedia("(prefers-reduced-motion: reduce)").matches?(_=null,v(D),x||b()):_={from:p,to:D,start:performance.now()}}function w(x){if(!_)return;let y=Oe.smoothstep(x-_.start,0,l.userData.instrument===4?1100:860);v(Oe.lerp(_.from,_.to,y)),y>=1&&(_=null,u||b())}function C(x){if(!u||!l||p<.25)return;l.updateMatrixWorld();let y=x.clone().applyMatrix4(l.matrixWorld.clone().invert()),A=Ci(),E=null,I=1/0;for(let D of c)if(y.intersectBox(D.box,A)){let F=A.distanceTo(y.origin);F<I&&(E=D.data,I=F)}return E}return{set:S,animate:w,pick:C,delay(x){_&&(_.start+=x)},source(x,y,A){x===o.query&&y===o.h&&A===o.key||(o={query:x,h:y,key:A},u>=11&&T())},edge(){u===4&&T()},channel(x=-1,y=-1,A=-1){g===x&&m===y&&f===A||(f=A,g=x,m=y,(u===1||u>=3&&u!==4&&u<11)&&T())},load(x){h=x,u&&T()}}}function zp(n,t){let e=n.index.setUsage(Tr),i=e.array.slice(),s=e.array;return(r,o)=>{let a=0;for(let l of t){let{bounds:c,offset:h,plane:u}=l;if(!r.intersectsBox(c))continue;let{min:d,max:p}=c;for(let _=0;_<3;_++){if(u>=0&&_!==u)continue;let g=_===0?"x":_===1?"y":"z",m=h+(u<0?_*12:0),f=o[g]>p[g]?m:o[g]<d[g]?m+6:-1;if(Math.min(Math.abs(o[g]-d[g]),Math.abs(o[g]-p[g]))<.085){for(let M=0;M<12;M++)s[a++]=i[m+M];continue}if(!(f<0))for(let M=0;M<6;M++)s[a++]=i[f+M]}}n.setDrawRange(0,a),a&&(e.clearUpdateRanges(),e.addUpdateRange(0,a),e.needsUpdate=!0)}}function Vp(n,t,e,i){let s=n.index.setUsage(Tr),r=s.array.slice();s.array=r;let o=new ze;return a=>{let l=0;for(let c of t)i(c.data)&&(o.copy(c.bounds),c.bank>=0&&(o.max.y+=e.getComponent(c.bank)),a.intersectsBox(o)&&(r.set(c.range,l),l+=c.range.length));n.setDrawRange(0,l),l&&(s.clearUpdateRanges(),s.addUpdateRange(0,l),s.needsUpdate=!0)}}function Du(n,t){return{x:12.67+.94*Math.floor(n/5),z:[0,1.23,-1.23,2.46,-2.46][n%5],height:7.1*t[n].p/t[0].p}}function Hp(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h}){let u="#ffb44a",d="#ffdb83",p="#191e34",{ranking:_}=n;s(14.04,4.45,u),r(11.98,u);let g=-2.37,m=6.14/_.length;_.forEach(({token:f,p:M},b)=>{let v=n.vocab.indexOf(f),T=(b-(_.length-1)/2)*m;n.unembedding[v].forEach((E,I)=>{let D=E*n.final.output[I],F=new xt(D>=0?"#ffbc63":"#b188e5").multiplyScalar(.028+.5*Math.tanh(Math.abs(D)*2));i(12.02,.29*(I-7.5),T,.022,.178,m*.66,F)});let{height:S,x:w,z:C}=Du(b,_),x=g+S,y=M/_[0].p,A=new xt(d).multiplyScalar(.55+.45*Math.sqrt(y));h("Output",2,w,(x-2.86)/2,C,.85,x+2.98,1.06,0,n.tokens.length-1,f+" \xB7 "+(M*100).toFixed(2)+"%",b),e(w,-2.64,C,.86,.51,1.08,p),i(w,-2.39,C,.835,.042,1.04,u),e(w,g+S/2,C,.74,S,.94,"#393049");for(let E of[-1,1])i(w+E*.38,g+S/2,C,.025,S,.2,A),i(w,g+S/2,C+E*.47,.46,S,.025,new xt(u).multiplyScalar(.32)),i(w+E*.28,g+S/2,C+.482,.042,S,.025,A);for(let E=.12;E<S-.06;E+=.25)i(w+.39,g+E,C,.024,.049,.87,A),i(w-.39,g+E,C,.024,.049,.87,A);i(w,x,C,.81,.064,1.014,A),l(f,"#fff0d1",w,x+.04,C,.76,.31,"up"),o(w,x+.16,C,b<3?2.25:1,u),c(w+.4,g,C,2,S,.28+.11*y,d),a(E=>t(12.025+(w-12.025)*E,-2.47+.33*Math.sin(Math.PI*E),T+(C-T)*E),8,.013+.033*y,A)})}function Gp(n){let t=new pe({side:vn,uniforms:{selection:{value:n}},vertexShader:`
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
      }`,fragmentShader:"varying vec3 tint;void main(){gl_FragColor=vec4(tint,1.);}"}),e;function i(r){let o=[],a=[],l=[],c=[];e=r.layers.map(u=>u.rows),e.forEach((u,d)=>{let p=1.47/u.length;u.forEach(({heads:_},g)=>_[0].weights.forEach((m,f)=>{let M=-9.6+7*d+1.84+p*(f-(u.length-1)/2),b=2.01-p*(g-(u.length-1)/2),v=o.length/3;for(let[T,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])o.push(M+T*.405*p,b+S*.405*p,3.55),a.push(g,f,d),l.push(..._.map(w=>w.weights[f]));c.push(v,v+1,v+2,v,v+2,v+3)}))});let h=new ge;for(let[u,d,p]of[["position",o,3],["cell",a,3],["weights",l,4]])h.setAttribute(u,new se(d,p));return h.setIndex(c),new de(h,t)}function s(r,o){let a=e[r],l=Math.floor((n.x-1)/4)===r?(n.x-1)%4:0,c=p=>Math.max(0,Math.min(a.length-1,Math.floor((.5+p/1.47)*a.length))),h=c(o.x-(-9.6+7*r+1.84)),u=c(2.01-o.y),d=a[u].heads[l].weights[h];return{section:"Attention",l:r,head:l,token:u,key:h,caption:"Q"+(u+1)+" \u2192 K"+(h+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:i,cellAt:s}}function Wp(n,t,e){let i=new pe({side:vn,uniforms:{rowScope:e,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),s=[],r=[],o=[],a=[],l=[],c=[];function h(M){if(!M)return!0;let{l:b,head:v,token:T,stem:S}=M,w=Math.floor((n.x-1)/4)===b;if(w&&n.x!==b*4+v+1)return!1;if(S)return!0;let C=w&&n.y>=0?n.y:e.value;return C<0||T===C}let u=[],d=new B;function p(M,b,v,T,S=null){let w=Array.from({length:b+1},(y,A)=>M(A/b)),C=new xt(T);u.push({bounds:new ze().setFromPoints(w).expandByScalar(.18),bank:S?.l??-1,data:S,offset:c.length,count:b*6});let x=S?S.l*4+S.head+1:0;S&&!S.stem&&s.push({data:S,points:w,width:v,id:x});for(let y=0;y<=b;y++){let A=r.length/3,E=w[y];d.subVectors(w[Math.min(y+1,b)],w[Math.max(0,y-1)]).normalize();for(let I of[-1,1])r.push(E.x,E.y,E.z),o.push(d.x,d.y,d.z),l.push(v*I,S?.stem?-x:x,S?.token??-1,S?.stem?y/b:S?.key??-1),a.push(C.r,C.g,C.b);y&&c.push(A-2,A-1,A,A,A-1,A+1)}}function _(M){let b=new ge;for(let[v,T,S]of[["position",r,3],["axis",o,3],["hue",a,3],["edge",l,4]])b.setAttribute(v,new se(T,S));if(b.setIndex(c),M){for(let v of u)v.range=b.index.array.subarray(v.offset,v.offset+v.count);M.push(Vp(b,u,t,h))}return u=[],b.computeBoundingSphere(),b.boundingSphere.radius+=4,r=[],o=[],a=[],l=[],c=[],new de(b,i)}let g=new B,m=new B;function f(M,b,v,T,S){let w=null;for(let{points:C,width:x,id:y,data:A}of s)if(!(A.l!==S||!h(A)))for(let E=1;E<C.length;E++){let I=M.distanceSqToSegment(C[E-1],C[E],g),D=m.subVectors(g,M.origin).dot(M.direction);D>b&&D<v&&D<T&&I<(x*.55+D*3.2/innerHeight)**2&&(w={...A,d:D},T=D)}return w}return{begin(){s=[]},path:p,finish:_,intersect:f,line(M,b,v,T){p(S=>S===0?M:b,1,v,T)}}}function Xp(n,{V:t,box:e,led:i,glow:s,line:r,path:o,plaque:a,zone:l,seed:c,colors:h}){let{encoder:u}=n,d=u.tokens.length,p="#183550",_="#42ffe9",g="#ffc477",m=b=>-11+(b-(d-1)/2)*Math.min(.86,5/d),f=(b,v,T,S)=>r(t(...b),t(...v),T,S),M=(b,v,T,S,w=3)=>a(b,_,v,T,S,w,.42);for(let b=0;b<d;b++){let v=m(b);e(-12.8,3,v,2.9,.53,Math.min(.78,4.6/d),p),i(-12.8,3.3,v,2.8,.06,Math.min(.7,4/d),_),i(-1,3,v,23,.046,.052,_),c(0,3,v,0,0,.16,_)}M("SOURCE",-12.8,2.42,-8),u.layers.forEach(({rows:b},v)=>{let T=-9.6+v*7;e(T+2.7,1.1,-11,6.5,.46,6.18,p),i(T+2.7,1,-7.88,6.5,.06,.06,_),M("ENCODER 0"+(v+1),T+2.7,1.3,-7.83),l("Encoder",v,T+2.7,3.45,-11,6.45,5.1,6.3,0,d-1,"Encoder "+(v+1));for(let w of[-1,1])e(T,3.25,-11+w*2.94,.31,4.36,.31,p),i(T-.17,3.25,-11+w*2.94,.04,4.36,.11,_);e(T,5.5,-11,.36,.3,6.22,p),i(T-.2,5.5,-11,.036,.08,6.2,_),b.at(-1).heads.forEach(({weights:w},C)=>{let x=T+.62+C*.67;w.forEach((y,A)=>{let E=I=>[x+.15*Math.sin(I*Math.PI*2),3.13+(.54+Math.abs(m(d-1)-m(A))*.62)*Math.sin(Math.PI*I),m(A)*(1-I)+m(d-1)*I];o(I=>t(...E(I)),20,.026+.092*y,h[C])}),s(x,3.4,-11,3.6,h[C])});for(let w=0;w<32;w++){let C=T+3.55+w%3*.79,x=-13.5+Math.floor(w/3)*.49,y=.9+3.9*Math.abs(Math.tanh(b.at(-1).product[w]));e(C,1.39+y*.5,x,.48,y,.32,p),i(C,1.42+y,x,.5,.09,.34,_),i(C-.26,1.39+y*.5,x,.03,y,.12,h[1])}let S=n.layers[v].rows.at(-1).cross;l("Cross-attention",v,T+1.84,3.1,-5.76,3.4,5.8,3.68,0,n.tokens.length-1,"Cross-attention"),S.heads.forEach(({weights:w},C)=>{let x=T+.52+C*.77;e(x,3,-7.1,.47,1.6,.48,p),i(x,3,-6.84,.28,1.52,.05,h[C]),w.forEach((y,A)=>{c(x,3,-7.1,5,y,.28+.47*y,h[C]);let E=I=>[x+(A-(d-1)/2)*.61/d*(1-I),3-2.3*I+(1+3.85*y)*Math.sin(I*Math.PI),-7.1+4.4*I];o(I=>t(...E(I)),24,.02+.085*y,h[C])})}),M("CROSS",T+1.65,2.19,-6.76,2.3)}),e(11.3,3,-11,1.4,2.8,6,p);for(let b=0;b<d;b++)i(11.31,4.44,m(b),1.44,.08,Math.min(.46,4/d),g);f([11.3,3,-8],[11.3,3,-7.1],.09,g),f([11.3,3,-7.1],[-9,3,-7.1],.09,g),M("MEMORY",11.3,3.52,-7.95,2.35)}var Jo=new B;function Xn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Jo.copy(t),Jo[i]=0,Jo.normalize();let c=.5*o/(o+a),h=1-Jo.angleTo(n)/l;return Math.sign(Jo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Rl=class n extends en{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=u.length/6,g=new B,m=.5/o;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/_)){case 0:g.set(1,0,0),p[M+0]=Xn(g,c,"z","y",r,i),p[M+1]=1-Xn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),p[M+0]=1-Xn(g,c,"z","y",r,i),p[M+1]=1-Xn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),p[M+0]=1-Xn(g,c,"x","z",r,t),p[M+1]=Xn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),p[M+0]=1-Xn(g,c,"x","z",r,t),p[M+1]=1-Xn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),p[M+0]=1-Xn(g,c,"x","y",r,t),p[M+1]=1-Xn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),p[M+0]=Xn(g,c,"x","y",r,t),p[M+1]=1-Xn(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function qp(n,t){let e=new Rl(1.66,.46,.58,1,.045),i=new bo;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let w=new vs(new Float32Array(64),4);return w.setUsage(Tr),i.setAttribute(S,w),w}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new pr(a,512,2048,wr);l.minFilter=ai,l.magFilter=Rn,l.generateMipmaps=!0,l.anisotropy=4;let c=new pe({uniforms:{...t,words:{value:l},fade:{value:1},burst:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
    uniform float sweep,plane;
    attribute vec4 lane,first,second,third,fourth;
    varying vec4 a,b,c,d;
    varying vec3 side,dims,coord;
    varying float eyeDepth,tag,last;
    void main(){
      float gate=smoothstep(-10.93,-9.57,sweep);
      vec3 origin=vec3(sweep,(plane<0.?3.17:.076)+1.058*(1.-gate),lane.x+plane);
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
   }`}),h=new de(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let u,d,p,_=new ze,g=new B,m=new B,f=new B;function M(S){let w=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),C=Math.min(.641,.825*w);return{pitch:w,width:C}}function b(S){if(!h.visible||c.uniforms.fade.value<.2)return;let{step:w,x:C}=p,{pitch:x,width:y}=M(w),A=(w.source?3.17:.076)+1.058*(1-Oe.smoothstep(C,-10.93,-9.57)),E=(w.source?-11:0)-x*.5*(w.tokens.length-1),I=1/0,D;f.set(1.66,.46,y);for(let F=w.focus;F<w.focus+w.values.length;F++){if(F<w.skip||(m.set(C,A,E+x*F),_.setFromCenterAndSize(m,f),!S.intersectBox(_,g)))continue;let O=S.origin.distanceTo(g);O>=I||S.origin.distanceTo(m)<.45||(I=O,D={packet:p,token:F,caption:w.tokens[F]+" \xB7 "+w.label})}return D}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[C,x]of S.entries()){let y=Array.from(x).slice(0,14).join(""),A=M(u).width,E=Math.min(448/1.66,124/A),I=Math.floor(.61*A*E);do o.font="600 "+I--+"px monospace";while(o.measureText(y).width>1.442*E&&I>10);o.fillText(y,256,128*C+64)}let w=o.getImageData(0,0,r.width,r.height).data;for(let C=0;C<a.length;C++)a[C]=w[C*4];l.needsUpdate=!0,d=S}function T(S){p=S;let w=S?.step;if(h.visible=!!w?.values.length,!h.visible)return;if(w!==u){u=w,w.tokens!==d&&v(w.tokens);let x=d.length,{pitch:y,width:A}=M(w),E=0;w.values.forEach((I,D)=>{let F=w.focus+D;if(!(F<w.skip)){s[0].setXYZW(E,y*(F-.5*(x-1)),A,F,+(F===x-1));for(let O=0;O<4;O++)s[O+1].setXYZW(E,...I.slice(4*O,4*O+4));E++}}),i.instanceCount=E;for(let I of s)I.needsUpdate=!0}let C=c.uniforms;C.fade.value=1-Oe.smoothstep(S.x,12.38,13.42),C.burst.value=1-S.phase}return{carry:T,pick:b}}function Yp(n,t,e,i,s,r,o,a){let l=new un(1,1,{depthTexture:new bs(1,1,ci)}),c=new un(1,1,{depthBuffer:!1}),h=new un(1,1,{depthBuffer:!1}),u=new un(1,1,{depthBuffer:!1}),d={district:{value:new B},districtSize:{value:new B},reading:{value:new Kt},held:{value:h.texture},blend:{value:1},source:{value:l.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:l.depthTexture},bloom:{value:c.texture},focus:{value:35},pixel:{value:new Kt},clock:{value:0},sweep:{value:-60},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:h.texture},resolution:{value:new Kt}},p=new zn(2,2);function _(mt){return new de(p,new pe({uniforms:d,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D source,depthMap,bloom,still;uniform float focus,clock,sweep,plane;uniform vec3 rise,focal,district,districtSize;uniform vec2 pixel,reading;uniform mat4 eye,projectInv;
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
 ${mt}`}))}let g=_(`
 void main(){
 vec3 c=vec3(0.);
 for(int i=0;i<12;i++){
 float a=float(i)*2.4;
 vec3 s=texture2D(source,v+vec2(sin(a),cos(a))*pixel*(float(i)+1.)*1.15).rgb;
 c+=s*smoothstep(.32,.97,max(max(s.r,s.g),s.b));
 }
 gl_FragColor=vec4(c/12.,1.);
 }`),m=_(`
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
`,M=_(`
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
 }`);M.frustumCulled=g.frustumCulled=m.frustumCulled=!1;let b=_(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${f}
 gl_FragColor=vec4(c,1.);
 }`);b.frustumCulled=!1;let v=new ys,{carry:T,pick:S}=qp(v,d),w=new ge,C=new pe({uniforms:d,transparent:!0,depthWrite:!1,depthTest:!1,blending:Vn,vertexShader:`uniform float clock,sweep,plane;uniform vec2 resolution;attribute vec4 path;attribute vec3 tint;attribute vec3 edge;uniform vec3 selection,rise,focal;uniform float rowScope;varying vec3 color;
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
 }`}),x=new Hi(w,C);x.frustumCulled=!1,v.add(x);let y=!0,A=0,E=!1,I=1/0,D=1,F=!0,O=0,k=up(),L=new ue,z=new ue;function W(mt,Y){mt.dispose();for(let[rt,bt,U]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])mt.setAttribute(rt,new se(Y.flatMap(Ot=>Ot.slice(U,U+bt)),bt))}let K;function Q(mt,Y){if(K&&(v.remove(K),K.geometry.dispose(),K=null),!mt?.length)return;let rt=new ge;W(rt,mt),K=new Hi(rt,C),K.matrixAutoUpdate=!1,K.frustumCulled=!1,K.matrix=Y.matrix,v.add(K)}function at(mt,Y){I=42e4-Math.max(0,Y-8)*14500,W(w,mt),y=!0}let St=new Kt,ht=0,H=0;function tt(mt,Y,rt){if(rt){let bt=d.sweep.value;d.sweep.value=-50,u.setSize(l.width,l.height),n.setRenderTarget(u),n.render(M,e),n.setRenderTarget(null),d.sweep.value=bt,d.held.value=u.texture,ht=210,H=mt}ht>0&&(ht=Y?0:Math.max(0,ht-Math.min(34,mt-H)),H=mt,d.blend.value=1-Oe.smoothstep(ht,0,210),ht||(d.held.value=h.texture,u.setSize(1,1)))}function ft(mt,Y,rt,bt,U,Ot,Et){T(Et);let Ut=!L.equals(e.matrixWorld)||!z.equals(e.projectionMatrix);z.copy(e.projectionMatrix),L.copy(e.matrixWorld),F&&(D=k.observe(mt-O,Ut&&E,Ot)),O=mt,Ut&&(A=mt+160);let At=mt<A;n.getSize(St);let ie=St.x*St.y*U*U,It=At&&D<.8,Jt=F&&D<.62?Math.min(D,Math.max(.38,Math.sqrt(I/ie))):D,re=It&&F&&Ot&&ie>56e4;tt(mt,Ut||y,E&&!At&&D<.8&&!Ut&&!y);let oe=re?U*Jt:U;n.getPixelRatio()!==oe&&(n.setPixelRatio(oe),y=!0);let N=n.getDrawingBufferSize(d.resolution.value),R=Y==null?-50:-14+Y*28;if(d.sweep.value=R,d.plane.value=rt,Ut||y||At!==E||It&&Y!=null){let $=At?re?1:Jt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(N.x*N.y)))),nt=Math.ceil(N.x*$),lt=Math.ceil(N.y*$);l.setSize(nt,lt),h.setSize(re?1:Math.min(nt,N.x),re?1:Math.min(lt,N.y)),c.setSize(Math.ceil(nt/6),Math.ceil(lt/6)),d.pixel.value.set(1/nt,1/lt),d.focus.value=e.position.distanceTo(i.target),bt(),n.setRenderTarget(l),n.render(t,e),n.setRenderTarget(c),n.render(g,e),re||(n.setRenderTarget(h),n.render(It?M:m,e)),n.setRenderTarget(null),y=!1,E=At}It&&!re&&(d.sweep.value=-50),d.clock.value=mt*.001,n.render(re?M:b,e),d.sweep.value=R,n.autoClear=!1,n.render(v,e),n.autoClear=!0}return{pick:S,load:at,packets:Q,render:ft,restore(){d.held.value=h.texture,d.blend.value=1,ht=A=O=0,E=!1,y=!0,u.setSize(1,1)},refresh(){y=!0},locate(mt){mt?(d.district.value.set(mt.x,mt.y,mt.z),d.districtSize.value.set(...mt.size)):d.districtSize.value.setScalar(0),y=!0},reading(mt,Y){d.reading.value.set(mt,Y)},quality(mt,Y=!0){F=Y,D=k.reset(mt),y=!0}}}var Kp={type:"change"},Uu={type:"start"},Jp={type:"end"},Pl=new Si,Zp=new Bn,Iv=Math.cos(70*Oe.DEG2RAD),Ze=new B,Mn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lu=1e-6,Il=class extends wo{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Yi.ROTATE,TWO:Yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new Fe,this._lastTargetPosition=new B,this._quat=new Fe().setFromUnitVectors(t.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xi,this._sphericalDelta=new Xi,this._scale=1,this._panOffset=new B,this._rotateStart=new Kt,this._rotateEnd=new Kt,this._rotateDelta=new Kt,this._panStart=new Kt,this._panEnd=new Kt,this._panDelta=new Kt,this._dollyStart=new Kt,this._dollyEnd=new Kt,this._dollyDelta=new Kt,this._dollyDirection=new B,this._mouse=new Kt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Lv.bind(this),this._onPointerDown=Dv.bind(this),this._onPointerUp=Uv.bind(this),this._onContextMenu=Vv.bind(this),this._onMouseWheel=Ov.bind(this),this._onKeyDown=Bv.bind(this),this._onTouchStart=kv.bind(this),this._onTouchMove=zv.bind(this),this._onMouseDown=Nv.bind(this),this._onMouseMove=Fv.bind(this),this._interceptControlDown=Hv.bind(this),this._interceptControlUp=Gv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kp),this.update(),this.state=we.NONE}update(t=null){let e=this.object.position;Ze.copy(e).sub(this.target),Ze.applyQuaternion(this._quat),this._spherical.setFromVector3(Ze),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Mn:i>Math.PI&&(i-=Mn),s<-Math.PI?s+=Mn:s>Math.PI&&(s-=Mn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ze.setFromSpherical(this._spherical),Ze.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ze),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ze.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new B(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ze.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<Iv?this.object.lookAt(this.target):(Zp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(Zp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lu||this._lastTargetPosition.distanceToSquared(this.target)>Lu?(this.dispatchEvent(Kp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Mn/60*this.autoRotateSpeed*t:Mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ze.setFromMatrixColumn(e,0),Ze.multiplyScalar(-t),this._panOffset.add(Ze)}_panUp(t,e){this.screenSpacePanning===!0?Ze.setFromMatrixColumn(e,1):(Ze.setFromMatrixColumn(e,0),Ze.crossVectors(this.object.up,Ze)),Ze.multiplyScalar(t),this._panOffset.add(Ze)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ze.copy(s).sub(this.target);let r=Ze.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Kt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Dv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Lv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Uv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jp),this.state=we.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Nv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=we.DOLLY;break;case qi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}break;case qi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uu)}function Fv(n){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ov(n){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(n.preventDefault(),this.dispatchEvent(Uu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Jp))}function Bv(n){this.enabled!==!1&&this._handleKeyDown(n)}function kv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Yi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=we.TOUCH_ROTATE;break;case Yi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=we.TOUCH_DOLLY_PAN;break;case Yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Uu)}function zv(n){switch(this._trackPointer(n),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=we.NONE}}function Vv(n){this.enabled!==!1&&n.preventDefault()}function Hv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Gv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ft=(...n)=>new B(...n),Dn=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Ri,cos:Uw,PI:es}=Math;function $p(n){let t=new el({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),s=i&&/SwiftShader|llvmpipe/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=new ys,o=new rn(42,1,.09,180);r.background=new xt("#040813"),r.fog=new co("#061024",.013);let a=new Il(o,n);a.enableDamping=!0,a.dampingFactor=.13,a.minDistance=.65,a.maxDistance=94,a.zoomToCursor=!0;let l=new yr(13036287,2.15);l.position.set(-6,14,5);let c=new yr(9796351,2.6);c.position.set(4,2,-7),r.add(l,c,new vo(10141695,4531830,1.65));let h=new ge,u=[];for(let q=0;q<5400;q++)u.push(...Ft(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());h.setAttribute("position",new se(u,3)),r.add(new Hi(h,gp()));let d=_p(r),p,_="Auto",g=0,m=0,f;function M(){let q=innerWidth,ct=innerHeight;if(g===0){o.clearViewOffset();return}let Pt=q<=760,Tt=q>=1210?172:0,ut=400+q*.02,zt=q-ut-Tt,V=Pt?.82:Math.max(.4,Math.min(.92,zt/(q*.63))),ot=Oe.lerp(1,V,g),gt=Pt?0:(ut-Tt)*.5,dt=Pt?.25*ct:0;o.setViewOffset(q*ot,ct*ot,(ot-1)*q/2+gt*g,(ot-1)*ct/2+dt*g,q,ct)}function b(q,ct,Pt=!1){if(+q!==m&&(m=+q,f={from:g,start:ct}),!f)return;let Tt=Pt||matchMedia("(prefers-reduced-motion: reduce)").matches?1:Oe.smoothstep(ct-f.start,0,550);g=Oe.lerp(f.from,m,Tt),M(),Tt>=1&&(f=null)}function v(){return hp(innerWidth,innerHeight,devicePixelRatio,_,s,t.capabilities.maxTextureSize)}function T(){let q=innerWidth,ct=innerHeight;o.aspect=q/ct,M(),t.setPixelRatio(v()),t.setSize(q,ct,!1)}T();function S(q=Ft(),ct,Pt=!1){ct??=Ft(...Do(innerWidth,innerHeight).offset),a.enableDamping=!1,a.update(),a.enableDamping=!0,p={start:performance.now(),from:a.target.clone(),a:o.position.clone().sub(a.target),target:q,offset:ct},(Pt||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(o.position.copy(q).add(ct),a.target.copy(q),p=null,a.update())}a.addEventListener("start",()=>p=null),S(Ft(...Do(innerWidth,innerHeight).target),null,!0);let w=new en,C=new zn(2,2),x=pp(),y=dp(),A=mp(),E=new yn,I=new yn({vertexColors:!0}),D=new pe({vertexColors:!0,vertexShader:`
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
      }`,fragmentShader:"varying vec3 radiance;void main(){gl_FragColor=vec4(radiance,1.);}"}),F=new yn({transparent:!0,opacity:.12,depthWrite:!1,blending:Vn}),O=new zn,k=new pe({transparent:!0,depthWrite:!1,blending:Vn,vertexShader:"varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),L=new B,z=new B(0,-1,-1),W={value:-1},K=new B,Q=Yp(t,r,o,a,z,L,W,K),at=kp(r,Q,K,z,L);Q.quality(s?.58:1);let St,ht=Wp(z,L,W),H=Gp(z),{path:tt,line:ft}=ht,mt=Al(),Y=mt.plaque,rt=[],bt=[],U=-1,Ot=new Vi,Et=new ue,Ut=[];function At(){if(Ut.length){Ot.setFromProjectionMatrix(Et.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(let q of Ut)q(Ot,o.position)}}let ie=new lo(new fo(new en(1,1,1)),new mr({color:"#fffdee"}));ie.visible=!1,r.add(ie);function It(q=-1){let ct=!!bt[q];if(q=ct?q:-1,q!==U){if(U=q,ct){let{x:Pt,z:Tt,height:ut}=Du(q,bt);ie.position.set(Pt,-2.4+ut*.5,Tt),ie.scale.set(.93,ut+.25,1.13)}(ct||ie.visible)&&Q.refresh(),ie.visible=ct}}function Jt(q){d(q),rt=[],Ut=[],bt=q.ranking,It(),mt.begin(),y.begin(),ht.begin();let ct=[],Pt=3299394;function Tt(){return Pt=Math.imul(Pt,1664525)+1013904223>>>0,Pt/4294967296}function ut(Ct,Rt,ee,Vt,kt,Ae,_e,Gt=0,$t=-1,ye=-1){ct.push([Ct,Rt,ee,Vt,kt,Ae,Tt(),...new xt(_e).toArray(),Gt,$t,ye])}for(let Ct=0;Ct<580;Ct++)ut(Tt()*38-19,Tt()*10-5,Tt()*12-6,3,0,.08,Dn[Ct%4]);let zt=(Ct,Rt,ee,Vt,kt,Ae,_e,Gt,$t=0,ye=q.tokens.length-1,he="",P=-1)=>{rt.push({box:new ze().setFromCenterAndSize(Ft(ee,Vt,kt),Ft(Ae,_e,Gt)),section:Ct,l:Rt,head:$t,token:ye,caption:he,rank:P})};St&&(r.remove(St),St.traverse(Ct=>{Ct.isInstancedMesh?Ct.dispose():Ct.isMesh&&Ct.geometry.dispose()})),St=new jn,r.add(St);let V=new Map,ot=new He;function gt(Ct,Rt,ee,Vt,kt,Ae,_e,Gt,$t,ye){ot.position.set(ee,Vt,kt),ot.scale.set(Ae,_e,Gt),ot.rotation.set(0,0,0),ye&&ot.quaternion.copy(ye),ot.updateMatrix();let he=Ct.uuid+Rt.uuid;V.has(he)||V.set(he,{geo:Ct,mat:Rt,items:[]}),V.get(he).items.push([ot.matrix.clone(),new xt($t)])}let dt=(Ct,Rt,ee,Vt,kt,Ae,_e,Gt=x)=>gt(w,Gt,Ct,Rt,ee,Vt,kt,Ae,_e),it=(...Ct)=>dt(...Ct,E),et=(Ct,Rt,ee,Vt,kt)=>gt(O,k,Ct,Rt,ee,Vt,Vt,Vt,kt),yt=(Ct,Rt,ee,Vt,kt)=>gt(C,A,Ct,Rt,ee,Vt,Vt,Vt,kt),Bt="#233653",le="#0d192f",Zt=Dn[0],ke=Dn[1],Qe=Dn[2],Gs="#ffbd62",Ie=q.tokens.length,Me=Ct=>(Ct-(Ie-1)/2)*Math.min(.94,6/Ie);for(let Ct=0;Ct<200;Ct++)ut(0,.29*Ri(Ct),Me(Ct%Ie),0,0,.11+.006*(Ct%9),Ct%3?Zt:"#ffffff");fp($,dt,it);function ls(Ct,Rt){y.add(Ct,Rt);for(let ee of[-1,1])et(Ct,2.51,ee*3.26,1.94,Rt);dt(Ct,0,0,.03,5.6,6.8,Rt,F)}function Ws(Ct,Rt,ee){dt(Ct,-3.12,0,Rt,.42,7.65,le),dt(Ct,-3.39,0,Rt*.93,.19,7.35,Bt);for(let kt of[-1,1])it(Ct,-3.09,3.84*kt,Rt,.042,.04,ee),it(Ct+kt*Rt/2,-3.1,0,.046,.056,7.6,ee);let Vt=new xt(ee).multiplyScalar(.47);for(let kt=0;kt<7;kt++){let Ae=(kt-3)*1.035;dt(Ct,-2.89,Ae,Rt*.95,.072,.997,Bt);for(let _e of[-1,1])dt(Ct+Rt*.435*_e,-2.851,Ae,.065,.026,.794,le),it(Ct+Rt*.435*_e,-2.832,Ae,.034,.013,.44,Vt)}for(let kt of[-1,1]){dt(Ct+Rt*.5*kt,-3.11,0,.11,.34,7.3,Bt),it(Ct+Rt*.5*kt+.061*kt,-3.12,0,.014,.04,7.24,ee);for(let Ae of[-1,1]){let _e=Ct+kt*Rt*.343,Gt=Ae*2.92;dt(_e,-3.88,Gt,Rt*.22,1,1.1,le),dt(_e,-4.28,Gt,Rt*.26,.29,1.41,Bt),dt(_e,-3.72,Gt,Rt*.247,.145,1.26,Bt),it(_e,-4.12,Gt,Rt*.249,.05,1.33,Vt);for(let $t=0;$t<4;$t++)it(_e+($t-1.5)*Rt*.034,-3.949,Gt+Ae*.56,.064,.179,.021,Vt)}}}for(let Ct of[-1,1])for(let Rt=0;Rt<4;Rt++){tt(Vt=>Ft(-12+24*Vt,.04+Rt*.11+.16*Ri(Vt*es*12),Ct*(2.6+1.64*Math.pow(Ri(Vt*es*6),2))),168,Rt===1?.058:.032,Rt===1?"#bafff5":Zt);for(let Vt=0;Vt<15;Vt++)ut(0,Rt*.11,Ct,4,0,.12+Rt*.008,Zt)}Ws(-12.6,4.4,Zt),ls(-10.75,Zt),dt(-12.99,-2.62,0,3.08,.43,6.65,le),dt(-12.99,-2.41,0,2.96,.16,6.4,Bt),dt(-12.99,-.934,0,2.93,.16,6.48,Bt),it(-12.99,-1.03,0,2.92,.037,6.44,Zt);for(let Ct of[-1,1]){dt(-12.99,-1.68,Ct*3.04,2.8,1.46,.31,le);for(let Rt=0;Rt<7;Rt++)it(-14.4,-2.11+Rt*.132,Ct*3.04,.02,.046,.265,Zt)}if(q.input.forEach((Ct,Rt)=>{dt(-12.98,-1.72,Me(Rt),2.57,1.17,Math.min(.68,4.81/Ie),le),it(-14.28,-1.72,Me(Rt),.05,.89,Math.min(.072,1/Ie),Zt),it(-12.99,-.77,Me(Rt),2.54,.08,Math.min(.49,4.21/Ie),Zt);let ee=Math.min(.65,4.8/Ie);zt("Input",0,-13,0,Me(Rt),2.8,1.6,ee,0,Rt,q.tokens[Rt]),Y(Array.from(q.tokens[Rt]).slice(0,14).join(""),Zt,-13,.79,Me(Rt),2.33,ee*.9,"up"),dt(-13,0,Me(Rt),2.72,1.42,ee,le),it(-13,.735,Me(Rt),2.73,.05,ee*.36,Zt);for(let Vt=0;Vt<7;Vt++)it(-14.2+Vt*.39,.73,Me(Rt),.051,.04,ee*.98,Zt);for(let Vt=0;Vt<4;Vt++)it(-13,Vt*.3-.4,Me(Rt)+ee*.51,2.56,.032,.022,Zt);Ct.forEach((Vt,kt)=>it(-14.38,kt%8*.15-.5,Me(Rt)+(kt<8?-1:1)*ee*.22,.04,.095,ee*.3,new xt(Zt).multiplyScalar(.38+Vt*.19))),et(-13,.85,Me(Rt),2.5,Zt);for(let Vt=0;Vt<5;Vt++){let kt=(Vt-2)*.12;it(-.7,kt,Me(Rt)+.06*Ri(Vt),25,.018,.018,[Zt,ke,"#ffffff",Qe,ke][Vt])}}),q.cfg.position!=="None")for(let Ct=0;Ct<(q.cfg.position==="RoPE"?2:1);Ct++)tt(ee=>Ft(-12+ee*1.8,.95+.52*Ri(ee*es*5+Ct*es),6*ee-3),96,.045,Ct?Zt:ke);q.layers.forEach(({rows:Ct,cache:Rt,store:ee},Vt)=>{let kt=-9.6+Vt*7;Ws(kt+2.9,6.62,ke),Y("0"+(Vt+1)+" / "+q.cfg.attention,ke,kt+1.4,-3.11,3.88,2.43,.34),Y(q.cfg.norm,Zt,kt-.24,2.92,0,2.2,.24,"left"),Y(q.cfg.precision,ke,kt+1.74,-1.82,4.49,1.3,.26),Y("MASK",Zt,kt+1.84,2.99,3.57,1.5,.3),Y(q.cfg.mlp,Qe,kt+4.88,-3.11,3.88,2.4,.34);for(let Gt=0;Gt<3;Gt++)Y(["GATE","UP","DOWN"][Gt],Qe,kt+4.1+Gt*.87,-2.56,3.36,.82,.24);ls(kt,q.cfg.norm==="RMSNorm"?ke:Zt),zt("Normalization",Vt,kt,0,0,.4,6.2,7.1),zt("Normalization",Vt,kt+3.42,0,0,.4,6.2,7.1),zt("Feed-forward",Vt,kt+5,0,0,2.68,6.45,6.6,0,Ie-1,q.cfg.mlp==="MoE"?"Expert "+(Ct.at(-1).expert+1):"SwiGLU"),zt("Residual",Vt,kt+1.7,0,0,2.94,.82,6.3),zt("Residual",Vt,kt+2,.15,3.89,4,.84,.55),zt("Attention",Vt,kt+1.45,-2.36,3.98,2.7,1.9,.64,0,Ie-1,"KV cache"),zt("Attention",Vt,kt+1.7,-2.38,0,2.94,.88,6.3,0,Ie-1,"KV cache"),zt("Attention",Vt,kt+1.87,1.98,3.55,1.55,1.55,.14,0,Ie-1,"Mask");for(let Gt=0;Gt<4;Gt++){let $t=kt+.55+Gt*.72;zt("Attention",Vt,$t,3.43,0,.7,5.92,6.3,Gt,Ie-1,"Head "+(Gt+1))}ls(kt+3.42,Qe);for(let Gt=0;Gt<3;Gt++){let $t=[Rt.at(-1).Q,Rt.at(-1).K,Rt.at(-1).V][Gt],ye=-.57-Gt*.36;$t.forEach((he,P)=>{let X=kt+.8+P*.64;dt(X,ye,0,.55,.28,6.4,Bt),he.forEach((j,Z)=>it(X-.18+Z*.12,ye,3.22,.095,.2,.04,new xt(Dn[P]).multiplyScalar(.5+.4*Math.tanh(j))))})}let Ae=Rt[0].latent?1:q.groups;dt(kt+1.7,-2.3,3.57,2.88,1.58,.11,le);for(let Gt of[-1,1])it(kt+1.7+Gt*1.42,-2.32,4.12,.04,1.6,.05,ke);for(let Gt=0;Gt<3;Gt++)Y(["Q","K","V"][Gt],Dn[Gt],kt+.29,-.57-Gt*.36,3.36,.32,.28);Ct.forEach((Gt,$t)=>{Gt.heads.forEach(({weights:ye},he)=>{let P=kt+.55+he*.72,X=Dn[he];yt(P,.62,Me($t),.087,X),tt(j=>Ft(P,.62+.005*j,Me($t)),1,.032,new xt(X).multiplyScalar(.43),{l:Vt,head:he,stem:!0}),ut(P,.62,Me($t),6,0,.33,X,1+Vt*4+he,$t),ye.forEach((j,Z)=>{if(!j)return;let G=wt=>Ft(P+($t===Z?.14*Ri(2*es*wt):.08*Ri(es*wt)),.62+($t===Z?.46:1.5+Math.abs(Me($t)-Me(Z))*.75)*Ri(es*wt),Me(Z)+(Me($t)-Me(Z))*wt),pt=new xt(X).multiplyScalar(.13+1.37*j);$t!==Z&&ut(P,.62,Me(Z),1,Me($t),.4+j*.52,X,1+Vt*4+he,$t,Z);let _t=$t===Z?16:Ie>9?14:28;tt($t===Z?G:wt=>G(wt+.075*Ri(2*es*wt)),_t,.019+.074*j,pt,{section:"Attention",l:Vt,head:he,token:$t,key:Z,caption:"Head "+(he+1)+" \xB7 "+q.tokens[$t]+" \u2192 "+q.tokens[Z]+" \xB7 "+(j*100).toFixed(2)+"%"})})});for(let ye=0;ye<(q.cfg.attention==="MLA"?1:q.groups);ye++){let he=Rt[$t].latent||Rt[$t].K[ye],P=kt+1.7+.64*(ye-(Ae-1)/2),X=Math.floor($t/ee.pageSize),j={32:.54,8:.31,4:.16}[ee.bits],Z=3.67+j/2+X%2*.15,G=1.13/Math.max(6,ee.pageSize*ee.pages.length),pt=-2.97+$t*G,_t=Rt[$t].latent?Qe:[ke,Zt,Gs][[32,8,4].indexOf(ee.bits)];dt(P,pt,Z,.51,G*.82,j,Bt),it(P,pt,Z+j/2+.012,.42,G*.6,.023,new xt(_t).multiplyScalar(.46+.34*Math.tanh(he[0]))),q.cfg.layout==="Paged"&&$t%4===0&&it(P,pt-G*.51,Z,.56,.028,j+.04,Dn[X]),dt(P,-2.38,Me($t),.53,j,Math.min(.78,4.9/Ie),le),he.forEach((Nt,wt)=>it(P-.27,-2.38+(wt-1.5)*j*.22,Me($t),.03,.055,Math.min(.65,4.2/Ie),new xt(ke).multiplyScalar(.6+.35*Math.tanh(Nt))))}});for(let Gt=0;Gt<4;Gt++)et(kt+.55+Gt*.72,1,0,5,Dn[Gt]);let _e=Ct.at(-1);q.cfg.mlp==="MoE"&&_e.routing.forEach((Gt,$t)=>{let ye=kt+4+$t*.6,he=3.4+Gt*.9;dt(ye,he,2.5,.47,.34+Gt*1.8,.52,Bt),it(ye,he,2.78,.39,.34+Gt*1.8,.035,$t===_e.expert?Gs:"#413963"),$t===_e.expert&&ft(Ft(kt+3.6,.35,3),Ft(ye,he,2.8),.065,Gs)});for(let Gt=0;Gt<32;Gt++){let $t=(Gt%16-7.5)*.4,ye=Gt<16?1:-1;for(let he=0;he<3;he++){if(he===2&&Gt>=16)continue;let P=kt+4.1+he*.87,X=[_e.gate[Gt],_e.up[Gt],_e.down[Gt%16]][he],j=.44+Math.abs(Math.tanh(X))*(he===2?1.6:2.9),Z=ye*(.48+j/2),G=[Qe,"#985cff",Dn[3]][he];dt(P,Z,$t,.46,j,.29,Bt),it(P-.24,Z,$t,.035,j,.095,G),it(P,ye*(.48+j),$t,.46,.07,.29,G),he===0&&ut(P-.25,ye*.48,$t,2,j*ye,.42,G),Gt%4===0&&et(P,ye*1.5,$t,3,G)}}}),Hp(q,{V:Ft,box:dt,led:it,base:Ws,arch:ls,glow:et,path:tt,plaque:Y,seed:ut,zone:zt}),q.encoder&&Xp(q,{V:Ft,box:dt,led:it,glow:et,line:ft,path:tt,plaque:Y,zone:zt,seed:ut,colors:Dn});for(let{geo:Ct,mat:Rt,items:ee}of V.values()){if(s&&(Rt===x||Rt===E)){let kt=new ge,Ae=[],_e=[],Gt=[],$t=[],ye=[],he=[],P=Ft(),X=Ft(),j=new ne;for(let[Z,G]of ee){let pt=_e.length/3;if(j.getNormalMatrix(Z),Ct===w){let _t=Z.elements,Nt=new ze().setFromCenterAndSize(Ft(_t[12],_t[13],_t[14]),Ft(_t[0],_t[5],_t[10]));Ae.push({bounds:Nt,offset:he.length,plane:-1})}if(Rt===E&&Ct===w){let _t=[Z.elements[0],Z.elements[5],Z.elements[10]],Nt=Math.min(..._t);if(Nt<=.06){let wt=_t.indexOf(Nt)*8;Ae.at(-1).plane=wt/8;for(let Wt=wt;Wt<wt+8;Wt++)_e.push(...P.fromBufferAttribute(Ct.attributes.position,Wt).applyMatrix4(Z).toArray()),ye.push(G.r,G.g,G.b);for(let Wt=0;Wt<12;Wt++)he.push(Ct.index.array[wt*1.5+Wt]-wt+pt);continue}}for(let _t=0;_t<Ct.attributes.position.count;_t++){if(P.fromBufferAttribute(Ct.attributes.position,_t),Rt===x){let Nt=Z.elements,wt=Nt[0],Wt=Nt[5],Qt=Nt[10];_t<8?$t.push(P.z*Qt,P.y*Wt,Qt*.5,Wt*.5):_t<16?$t.push(P.x*wt,P.z*Qt,wt*.5,Qt*.5):$t.push(P.x*wt,P.y*Wt,wt*.5,Wt*.5)}_e.push(...P.applyMatrix4(Z).toArray()),ye.push(G.r,G.g,G.b),Rt===x&&Gt.push(...X.fromBufferAttribute(Ct.attributes.normal,_t).applyNormalMatrix(j).toArray())}if(Ct.index)for(let _t of Ct.index.array)he.push(_t+pt)}he.length&&kt.setIndex(he);for(let[Z,G,pt]of[["position",_e,3],["normal",Gt,3],["section",$t,4],["color",ye,3]])G.length&&kt.setAttribute(Z,new se(G,pt));Ae.length&&Ut.push(zp(kt,Ae)),St.add(new de(kt,Rt===E?I:x));continue}let Vt=new zi(Ct,Rt,ee.length);ee.forEach(([kt,Ae],_e)=>{Vt.setMatrixAt(_e,kt),Vt.setColorAt(_e,Ae)}),St.add(Vt)}St.add(mt.finish(),y.finish(),ht.finish(s?Ut:null),H.build(q)),Q.load(ct,q.tokens.length),at.load(q)}let re=new So,oe=new zi(new xr(.122),new Ss({emissive:528937,shininess:16,specular:1316642}),256),N=new de(new xr(.235),new yn({color:16777215,wireframe:!0}));N.visible=!1;let R,$=[];function nt(q,ct){R=Mp(q,ct,r,Q);let Pt=new Set;if(q.forEach(({point:Tt,stage:ut,bank:zt,rack:V},ot)=>{let[gt,dt,it]=Tt,et=ct[ut][2];oe.setMatrixAt(ot,new ue().makeTranslation(gt,dt,it)),oe.setColorAt(ot,new xt(et).multiplyScalar(.58));let yt=ut+"/"+zt;Pt.has(yt)||($.push({rack:V,stage:ut,color:et}),Pt.add(yt))}),s){let Tt=new ge,ut=[],zt=[],V=[],ot=new ue,gt=Ft(),dt=new xt,it=oe.geometry.attributes;for(let et=0;et<q.length;et++){oe.getMatrixAt(et,ot),oe.getColorAt(et,dt);for(let yt=0;yt<it.position.count;yt++)ut.push(...gt.fromBufferAttribute(it.position,yt).applyMatrix4(ot).toArray()),zt.push(...gt.fromBufferAttribute(it.normal,yt).toArray()),V.push(dt.r,dt.g,dt.b)}for(let[et,yt]of[["position",ut],["normal",zt],["color",V]])Tt.setAttribute(et,new se(yt,3));r.add(new de(Tt,D))}else r.add(oe);r.add(N)}function lt(q,ct){o.updateMatrixWorld(),re.setFromCamera({x:q/innerWidth*2-1,y:1-ct/innerHeight*2},o);let Pt=Q.pick(re.ray);if(Pt)return Pt;let Tt=at.pick(re.ray);if(Tt)return Tt;let ut=R.pick(re.ray);if(ut)return ut;let zt=re.intersectObject(oe,!1)[0];if(zt)return{entry:zt.instanceId};let V=1/0,ot=null,gt=Ft(),dt=[0,1,2].map(yt=>{let Bt=re.ray.clone();return Bt.origin.y-=L.getComponent(yt),Bt}),it=new Set;for(let yt of rt){let Bt=yt.caption.startsWith("Head "),le=Bt?dt[yt.l]:re.ray;if(!le.intersectBox(yt.box,gt))continue;let Zt=gt.distanceTo(le.origin);if(Bt){if(Math.floor((z.x-1)/4)===yt.l&&z.x!==yt.l*4+yt.head+1)continue;it.add(yt.l)}Zt<V&&(V=Zt,ot=yt.caption==="Mask"?H.cellAt(yt.l,gt):yt)}let et=ot?.caption.startsWith("Head ")?1/0:V;for(let yt of it){let Bt=ht.intersect(dt[yt],o.near,o.far,et,yt);Bt&&(ot=Bt,et=Bt.d)}return ot}let st;function Yt(q){q!==st&&Q.refresh(),st=q,R.mark(q),q&&N.position.set(...q.point)}let vt;function Xt(q=-1,ct=!1){let Pt=Ft();q>=0&&Pt.setComponent(q,innerWidth/innerHeight<.76?7.81:3.12),ct||matchMedia("(prefers-reduced-motion: reduce)").matches?(vt=null,L.copy(Pt),Q.refresh()):Pt.equals(vt?.destination||L)||(vt={start:performance.now(),from:L.clone(),destination:Pt})}function qt(q,ct,Pt,Tt){if(vt){let V=Oe.smoothstep(q-vt.start,0,1100);L.lerpVectors(vt.from,vt.destination,V),Q.refresh(),V>=1&&(vt=null)}if(p){let{start:V,a:ot,from:gt,target:dt,offset:it}=p,et=Math.min(1,Math.max(0,(q-V)/1200)),yt=et*et*(3-2*et);a.target.lerpVectors(gt,dt,yt);let Bt=new Fe().setFromUnitVectors(ot.clone().normalize(),it.clone().normalize());o.position.copy(ot).applyQuaternion(new Fe().slerp(Bt,yt)).setLength(ot.length()*(1-yt)+it.length()*yt).add(a.target),et===1&&(p=null)}a.update(),o.updateMatrixWorld();let ut=Math.hypot(o.position.y,o.position.z);F.opacity=.019+.054*Oe.smoothstep(ut,1,9),at.animate(q);let zt=R.tick(o,q);N.visible=!!st&&!zt,Q.render(q,ct,Pt,At,v(),s,Tt)}return{interrupt(){p=null},scope(q){W.value!==q&&(W.value=q,Q.refresh())},locate:Wf(r,Q),gates:at.set,selectSource:at.source,selectChannel:at.channel,expand:Xt,selectEdge(q=-1,ct=-1,Pt=-1,Tt=-1){let ut=q<0||ct<0?0:q*4+ct+1;z.x===ut&&z.y===Pt&&z.z===Tt||(z.set(ut,Pt,Tt),at.edge(),Q.refresh())},compose:b,outline:It,install:nt,dock(q,ct){R.show(q,ct)},pick:lt,highlight:Yt,frame:qt,build:Jt,fly:S,resize(){T(),Q.refresh()},camera:o,controls:a,renderer:t,recover(q){for(let ct of[p,vt,f])ct&&(ct.start+=q);at.delay(q),R.delay(q),Q.restore(),T()},quality(q){_=q,Q.quality(q==="Cinematic"?1:q==="Performance"?.54:s?.58:1,q==="Auto"),T()}}}function jp(n,t){let e=new Set,i=0,s=[],r=0,o=(g,m,f)=>Math.min(f,Math.max(m,g)),a=g=>g.target.matches("input,select,textarea");addEventListener("keydown",g=>{if(a(g)||g.metaKey||g.altKey||g.ctrlKey||g.defaultPrevented)return;let m=g.key.toLowerCase();if(m==="m"&&!g.repeat){g.preventDefault(),t.map();return}if(t.board()?.key(g.key)){g.preventDefault();return}(m.startsWith("arrow")||"wasdqe".split("").includes(m))&&(g.preventDefault(),e.add(m)),!g.repeat&&(m==="home"&&t.home(),m==="i"&&t.inspect(),m==="t"&&t.tour(),(m==="["||m==="]")&&t.step(m==="["?-1:1))}),addEventListener("keyup",g=>e.delete(g.key.toLowerCase())),addEventListener("blur",()=>e.clear());let l=document.querySelector("#mini"),c=document.querySelector("aside"),h=document.querySelector("#cursor");l.onclick=g=>{let m=l.getBoundingClientRect();t.jump((g.clientX-m.left)/m.width*32-16,(g.clientY-m.top)/m.height*10-5)};let{camera:u,controls:d}=n,p=new Xi;function _(g){let m=Math.min(.05,(g-i)/1e3);i=g;let f=navigator.getGamepads?.()?.find(Boolean),M=E=>Math.abs(f?.axes[E])>.18?f.axes[E]:0,b=E=>Number(e.has(E)),v=b("d")-b("a")+M(0),T=b("w")-b("s")-M(1),S=b("e")-b("q")+(f?.buttons[7]?.value||0)-(f?.buttons[6]?.value||0),w=b("arrowright")-b("arrowleft")+M(2),C=b("arrowdown")-b("arrowup")+M(3);if(f){let E=f.buttons.map(D=>D.pressed),I=D=>E[D]&&!s[D];if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!c.hidden&&c.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let D=Array.from(c.querySelectorAll(".result")),F=D.indexOf(document.activeElement),O=I(0)?Math.max(F,0):F<0?0:o(F+(I(12)?-1:1),0,D.length-1);I(0)?D[O]?.click():D[O]?.focus()}}else{if(c.hidden||(c.scrollTop+=((E[13]?1:0)-(E[12]?1:0))*m*415,c.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)),I(0)){let D=c.hidden?null:c.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!c.hidden&&c.querySelector("#resumeSignal")?c.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=E}else s=[];if(v||T||S||w||C){n.interrupt();let E=Ft(v,S,-T).applyQuaternion(u.quaternion).multiplyScalar(m*7);d.target.add(E),u.position.add(E),(w||C)&&(p.setFromVector3(u.position.clone().sub(d.target)),p.theta-=w*m*1.55,p.phi=o(p.phi+C*m*1.55,.025,Math.PI-.025),u.position.setFromSpherical(p).add(d.target)),d.update()}let x=!!(v||T||S||w||C);if(document.body.classList.contains("riding")||!c.hidden)return x;let y=d.target;r=Math.atan2(u.position.x-y.x,u.position.z-y.z)*180/Math.PI;let A="translate("+o(80+y.x*5,3,157)+" "+o(25+y.z*5,3,47)+") rotate("+-r+")";return h.getAttribute("transform")!==A&&h.setAttribute("transform",A),x}return _}function Wv(n){let{cfg:t,tokens:e,ranking:i,layers:s}=n,r=[];function o(a,l,c,h,u,d,p,_){r.push({stage:a,x:l,y:c,z:h,title:u,caption:d,offset:p,block:_})}n.encoder&&o(0,-1,3,-11,"Encode the source",n.encoder.tokens.length+" source tokens interact in both directions. Every encoder position can see every other position. The final states feed all three decoder blocks.",[-11,13,18]),o(1,-13,0,0,"From words to vectors",e.length+" tokens enter in parallel. Each luminous lane carries a 16-channel embedding. This small decoder uses fixed, untrained weights.",[-8,5,7]),o(2,-10.75,.54,0,t.position,t.position==="RoPE"?"Position rotates pairs of query and key channels inside every attention head. Their dot product depends on the relative position.":t.position==="None"?"There is no explicit positional signal. The causal mask still limits each query to its prefix.":"Sinusoids at different frequencies are added to each embedding before the first block.",[-6,3,9]);for(let a=0;a<3;a++){let l=-9.6+a*7,c=a+1,h=s[a].rows.at(-1),u=h.heads[0],d=s[a].cache.at(-1).pre;o(3,l,0,0,t.norm+" gate",t.norm==="LayerNorm"?"The last token has mean "+d.mean.toFixed(3)+" and variance "+d.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"Scale each token by 1 / \u221A(mean square + \u03B5). The last token has RMS "+d.rms.toFixed(3)+". The skip path keeps the original vector.",[-6,4,9],c),o(4,l+1.6,2.3,0,"Four attention heads","Queries meet keys. Divide the dot products by \u221A4, mask "+(t.mask==="Causal"?"future tokens":"future tokens and keys outside the last four positions")+" and apply softmax. Head 1\u2019s strongest final-query weight is "+(100*Math.max(...u.weights)).toFixed(1)+"%.",[-10,3.05,5.65],c),o(5,l+1.7,-1.94,3.6,"Inside the KV vault",t.attention==="MLA"?"Compress each normalized token to four latent channels and expand them into keys and values. This demo retains projections for inspection.":t.attention+" uses "+n.groups+" KV "+(n.groups===1?"group":"groups")+" per token. Reuse past keys and values when appending a token to the same prefix.",[-1.6,1,7],c),o(6,l+2,.14,3.45,"Add the attention update","Each head mixes its values using the softmax weights. Project the four concatenated results and add them to the original stream. Channel 1 becomes "+h.selfResidual[0].toFixed(3)+".",[-2,3,8],c),n.encoder&&o(4,l+1.7,3,-5.3,"Cross-attention","The decoder queries the encoder\u2019s keys. The strongest source weight in head 1 is "+(100*Math.max(...h.cross.heads[0].weights)).toFixed(1)+"%. Add the projected value mixture to the stream.",[-5,8,6],c),o(7,l+4.9,.42,0,t.mlp==="MoE"?"Route to expert "+(h.expert+1):"Expand and gate","Normalize again. Two projections expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(t.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",[-4,6,10],c)}return o(8,13.9,1.3,0,"Predict the next token","Normalize the last state, project to logits and apply softmax. \u201C"+i[0].token+"\u201D leads at "+(i[0].p*100).toFixed(2)+"%. Sampling can choose any token. Run with looping enabled to feed each sample back.",[13.75,6.2,10.5]),r}function Qp({model:n,fly:t,reset:e,complete:i}){let s=g=>document.getElementById(g),r=window.speechSynthesis,o=[],a=0,l=0,c=!1,h=!1;function u(){if(!h||!r)return;r.cancel();let g=new SpeechSynthesisUtterance(o[a].title+". "+o[a].caption);g.lang="en-US",r.speak(g)}function d(g){if(g>=o.length){p(),i();return}a=Math.max(0,g);let m=o[a];s("story").textContent=m.caption,s("storytitle").textContent=m.title,s("counter").textContent=a+1+" / "+o.length+(m.block?" \xB7 Block "+m.block:""),s("back").disabled=!a,s("next").textContent=a===o.length-1?"Finish":"Next \u2192",t(m),l=performance.now()+Math.max(6800,m.caption.split(" ").length*375),c||u()}function p(){o.length&&(h&&r?.cancel(),o=[],s("narrator").hidden=!0,s("tour").textContent="Start tour")}function _(){e(),o=Wv(n());let g=s("route").value;g==="Attention"&&(o=o.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1))),g==="Generation"&&(o=o.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3))),c=matchMedia("(prefers-reduced-motion: reduce)").matches,s("pause").textContent=c?"Play":"Pause",s("narrator").hidden=!1,s("tour").textContent="End tour",d(0)}return s("route").onchange=_,s("tour").hidden=!1,s("tour").onclick=()=>o.length?p():_(),s("back").onclick=()=>d(a-1),s("next").onclick=()=>d(a+1),s("pause").onclick=()=>{c=!c,c&&h&&r.cancel(),c||d(a),s("pause").textContent=c?"Play":"Pause"},s("voice").hidden=!r,s("voice").onclick=()=>{h=!h,s("voice").setAttribute("aria-pressed",h),h?u():r.cancel()},{end:p,active:()=>o.length>0,step:g=>d(a+g),refocus:()=>t(o[a]),delay(g){o.length&&(l+=g)},tick(g){return o.length?(g>l&&!c&&(!h||!r?.speaking)&&d(a+1),o.length?(o[a].x+14)/28:null):null}}}var Ee=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Ht(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+Ee(i)+"</span>").join("")+"</dd>"}function Dl(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+Ee(t.mean)+" \xB7 \u03C3\xB2 "+Ee(t.variance)+" \xB7 RMS "+Ee(t.rms)+"</dd>"+Ht("Normalized",t.output)}function tm(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},u=()=>{}){let d=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?["Encoder","Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>Seeded decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>');let p=(k,L,z)=>{let W=document.getElementById(k);return L.forEach(K=>W.add(new Option(K))),W.selectedIndex=z,W.onchange=()=>{o=-1,O()},W},_=p("layer",["Block 1","Block 2","Block 3"],e),g=p("token",n.tokens.map((k,L)=>L+1+" \xB7 "+k),i),m=p("head",["Head 1","Head 2","Head 3","Head 4"],s),f=p("section",d,Math.max(0,d.indexOf(r))),M=n.encoder?.tokens||[],b=M.length-1,v=k=>M[k]!==void 0?k:b,T=p("originKey",M.map((k,L)=>"Key "+(L+1)+" \xB7 "+k),v(o?.key)),S=p("sourceToken",(n.encoder?.tokens||[]).map((k,L)=>"Source "+(L+1)+" \xB7 "+k),v(r==="Encoder"?o?.query:o?.key));["Encoder","Cross-attention"].includes(r)&&(o=-1);let w=p("candidate",n.ranking.map(k=>k.token+" \xB7 "+(100*k.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o):0),C=n.layers[0].store.width,x=r==="Quantization"?o:null,y=p("scalar",["Largest absolute error",...Array.from({length:C},(k,L)=>n.cfg.attention==="MLA"?"Latent "+(L+1):(L<C/2?"Key ":"Value ")+(L%(C/2)+1))],Math.min(C,(x?.scalar??-1)+1)),A=x?.bit??-1;r==="Quantization"&&(o=-1);let E=r==="Feed-forward",I=E?o?.index??(o>=32?o-32:0):0,D=p("neuron",Array.from({length:32},(k,L)=>"Neuron "+(L+1)),E?o?.neuron??(o>=0&&o<32?o:ll(n.layers[e].rows[i],o>=32?I:-1)):0),F=p("channel",Array.from({length:16},(k,L)=>"Channel "+(L+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):I);(["Output","Input","Normalization","Residual"].includes(r)||E)&&(o=-1);function O(){w.hidden=f.value!=="Output",l(f.value==="Output"?w.selectedIndex:-1),_.disabled=["Output","Training"].includes(f.value),_.disabled&&(_.selectedIndex=2,g.selectedIndex=n.tokens.length-1),T.hidden=f.value!=="Encoder",S.setAttribute("aria-label",f.value==="Encoder"?"Encoder query":"Source key"),S.hidden=!["Encoder","Cross-attention"].includes(f.value),g.disabled=f.value==="Encoder"||_.disabled,m.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(f.value);let k=g.selectedIndex,L=m.selectedIndex,z=_.selectedIndex;y.hidden=f.value!=="Quantization",D.hidden=f.value!=="Feed-forward",F.hidden=D.hidden&&!["Input","Normalization","Residual"].includes(f.value),f.value==="Quantization"?(A>=n.layers[z].store.bits&&(A=-1),c(z,k,y.selectedIndex-1,A,f.value)):f.value==="KV cache"?c(z,k,L,-1,f.value):F.hidden?c():c(z,k,F.selectedIndex,D.hidden?-1:D.selectedIndex,f.value);let{cache:W,rows:K}=n.layers[z],Q=K[k],{pre:at,Q:St}=W[k],ht=Q.heads[L],H=z?n.layers[z-1].rows[k].output:n.input[k],tt=n.cfg.norm,ft="";switch(f.value){case"Encoder":case"Cross-attention":{let Y=f.value==="Cross-attention",rt=Y?k:S.selectedIndex,bt=Y?S.selectedIndex:T.selectedIndex,U=Ki(n,Y,z,rt,L,bt),Ot=U.weights[bt],Et=U.scores[bt],Ut=U.weights.reduce((At,ie)=>At+ie,0);if(u(Y,z,rt,L,bt),ft='<dt id="sourceRead">H'+(L+1)+" \xB7 Q"+(rt+1)+" \u2192 K"+(bt+1)+" \xB7 "+(100*Ot).toFixed(3)+"%</dt><dd>"+(Y?"A target query reads every source position. This projection uses four KV heads.":"Each source query can read earlier and later positions. KV group "+(U.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Ht(Y?"Decoder Q":"Source query",U.Q)+Ht("Encoder K",U.K)+Ht("Encoder V",U.V)+Ht("Products / \u221A4",U.scaled)+Ht("QK\u1D40 / \u221A4",U.scores,bt)+"<dt>Score = "+Ee(Et)+" \xB7 softmax sum = "+Ee(Ut)+"</dt>"+Ht(Y?"Weights over source":"Bidirectional weights",U.weights,bt)+Ht("Weighted V from K"+(bt+1),U.contribution)+Ht("Value mixture",U.value),Y)ft+=Dl(tt+" before cross-attention",Q.cross.pre)+Ht("Cross update",Q.cross.update)+Ht("Residual",Q.residual);else{let At=n.encoder.layers[z].rows[rt];ft+=Ht("After attention",At.residual)+Ht("Block output",At.output)+Ht("Final source memory",n.encoder.context[rt])}break}case"Position":{ft="<dt>"+n.cfg.position+" \xB7 position "+k+"</dt>",n.cfg.position==="RoPE"?ft+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians.</dd>"+Ht("Pair angles \xB7 radians",Zi(4,k))+Ht("Q before rotation",W[k].q0[L])+Ht("Q after rotation",St[L])+Ht("K before rotation",W[k].k0[ht.group])+Ht("K after storage",W[k].K[ht.group]):ft+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative.")+"</dd>"+Ht("Token embedding",n.embeddings[k])+Ht("Position offset",n.offsets[k])+Ht("Embedding + offset",n.input[k]);break}case"Input":{let Y=F.selectedIndex,rt=Math.max(0,n.tokenCount-n.tokens.length),bt=n.embeddings[k][Y],U=n.offsets[k][Y];ft="<dt>"+(n.tokenCount?"Token "+(rt+k+1)+" of "+n.tokenCount+(rt?" \xB7 "+rt+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+k+" \xB7 Channel "+(Y+1)+'</dd><dd id="lookup">E '+bt.toFixed(6)+" + P ("+U.toFixed(6)+") = "+n.input[k][Y].toFixed(6)+"</dd><dd>"+(n.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":n.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Ht("Token embedding E",n.embeddings[k],Y)+Ht("Position offset P",n.offsets[k],Y)+Ht("Embedding input \xB7 "+n.cfg.position,n.input[k],Y)+Ht("Block input",H,Y)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. A fixed seed maps each distinct spelling to a 16\u2011value vector, so repeated words share the same embedding.</dd>";break}case"Normalization":{let Y=F.selectedIndex,rt=tt==="LayerNorm"?at.mean:0,bt=Math.sqrt((tt==="LayerNorm"?at.variance:at.rms*at.rms)+1e-5);ft="<dt>"+tt+" \xB7 channel "+(Y+1)+"</dt><dd id='normEquation'>("+Ee(H[Y])+" \u2212 "+Ee(rt)+") / "+Ee(bt)+" = "+Ee(at.output[Y])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Ht("Pre-attention input",H)+Dl("Pre-attention \xB7 "+tt,at)+Dl("Pre-MLP \xB7 "+tt,Q.post);break}case"Training":ft=ap(n,Ht);break;case"Quantization":{let Y=n.layers[z],{store:rt}=Y,{d:bt,binary:U,raw:Ot,packet:Et,pageByte:Ut,name:At,maximum:ie,rmse:It,errors:Jt,reference:re}=al(Y,k,y.selectedIndex-1),oe=$=>$.toPrecision(7),N=A<0?"Choose a bit to trace it.":Nr(rt,A)+" \xB7 bit "+(rt.bits-1-A)+" = "+U[A],R=bt%2?"upper":"lower";ft="<dt>"+(rt.precision==="FP8"?"FP8 \xB7 E4M3FN":rt.precision)+" \xB7 "+At+'</dt><dd id="quantEquation">Before storage '+oe(re[bt])+"<br>"+(rt.header?(rt.precision==="FP8"?ol(Et.codes[bt]):Et.codes[bt])+" \xD7 "+oe(Et.scale)+" = ":"Stored ")+oe(Et.values[bt])+"<br>Signed error "+oe(Jt[bt])+'</dd><dd id="bits" data-bit="'+A+'">'+[...U].map(($,nt)=>'<button data-kind="'+Nr(rt,nt)+'" aria-pressed="'+(A===nt)+'" aria-label="'+Nr(rt,nt)+" bit "+(rt.bits-1-nt)+" equals "+$+'">'+$+"</button>").join("")+'</dd><dd id="bitDetail">'+N+"<br>Page "+(1+Math.floor(k/rt.pageSize))+" \xB7 byte offset "+Ut+(rt.bits===4?" \xB7 "+R+" half of 0x"+Ot.toString(16).padStart(2,"0"):rt.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+oe(ie)+" \xB7 RMS error "+oe(It)+" over "+re.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Ht("Before storage",re,bt)+Ht("After storage",Et.values,bt)+Ht("Signed errors",Jt,bt);break}case"KV cache":{let Y=n.layers[z].store,rt=Uo(Y,k);ft="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(k/Y.pageSize))+" of "+Y.pages.length+" \xB7 slot "+(k%Y.pageSize+1)+" of "+Y.pageSize+"<br>"+Y.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+Y.count+" / "+Y.pageSize*Y.pages.length+" slots \xB7 "+Y.count*Y.stride+" B used \xB7 "+(Y.bytes-Y.count*Y.stride)+" B padding</dd><dd>"+(W[k].latent?"All four heads reconstruct keys and values from one latent vector.":"Head "+(L+1)+" reads KV group "+(ht.group+1)+". Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",Y.header&&(ft+="<dt>Per-token scale</dt><dd>"+rt.scale+"</dd>"+Ht(Y.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",rt.codes)),ft+=Ht(W[k].latent?"Latent KV":"All keys, then values",rt.values)+Ht("Head key",W[k].K[ht.group])+Ht("Head value",W[k].V[ht.group]);break}case"Attention":{let Y=ht.group;ft="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+" \xB7 KV group "+(Y+1)+"</dt><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Ht("Q before RoPE",W[k].q0[L])+Ht("K before RoPE",W[k].k0[Y])+Ht("Rotation angles \xB7 radians",Zi(4,k)):"")+Ht("Q \xB7 query",St[L])+Ht("K \xB7 this token",W[k].K[Y])+Ht("V \xB7 this token",W[k].V[Y])+(W[k].latent?Ht("Latent KV",W[k].latent):"")+Ht("QK\u1D40 / \u221A4",W.map(rt=>mn(St[L],rt.K[Y])/2))+Ht("After mask",ht.scores)+Ht("Softmax weights",ht.weights)+Ht("\u03A3 weight \xD7 V",ht.value)+Ht("Concatenate heads \xB7 project",Q.attention);break}case"Residual":{let Y=F.selectedIndex,rt=(bt,U,Ot)=>Ee(bt[Y])+" + ("+Ee(U[Y])+") = "+Ee(Ot[Y]);ft="<dt>Channel "+(Y+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+rt(H,Q.attention,Q.selfResidual)+(Q.cross?"<br>Cross \xB7 "+rt(Q.selfResidual,Q.cross.update,Q.residual):"")+"<br>MLP \xB7 "+rt(Q.residual,Q.down,Q.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Ht("x",H,Y)+Ht("Attention",Q.attention,Y)+Ht("x + self-attention",Q.selfResidual,Y)+(Q.cross?Ht("Cross update",Q.cross.update,Y)+Ht("r after cross-attention",Q.residual,Y):"")+Ht("MLP",Q.down,Y)+Ht("y = r + MLP",Q.output,Y);break}case"Feed-forward":{let Y=D.selectedIndex,rt=F.selectedIndex,bt=Q.downWeights[rt],U=bt.map((Ut,At)=>Ut*Q.product[At]),Ot=Q.gate[Y],Et=Ot/(1+Math.exp(-Ot));ft="<dt>"+n.cfg.mlp+" \xB7 neuron "+(Y+1)+" \u2192 channel "+(rt+1)+'</dt><dd id="mlpEquation">SiLU('+Ee(Ot)+") = "+Ee(Et)+"<br>"+Ee(Et)+" \xD7 "+Ee(Q.up[Y])+" = "+Ee(Q.product[Y])+"<br>\xD7 W\u2193 = "+Ee(Q.product[Y])+" \xD7 "+Ee(bt[Y])+" = "+Ee(U[Y])+"<br>\u03A3\u2083\u2082 \xD7 route = "+Ee(mn(bt,Q.product))+" \xD7 "+Ee(Q.routing[Q.expert])+" = "+Ee(Q.down[rt])+"</dd><dd>Each bank scales height by its own peak magnitude. A rose base marks a negative value. Follow the bright path from one neuron into the selected channel.</dd>"+(Q.routing.length>1?Ht("Router \xB7 expert "+(Q.expert+1),Q.routing,Q.expert):"")+Ht("Gate",Q.gate,Y)+Ht("Up",Q.up,Y)+Ht("SiLU(gate) \u2299 up",Q.product,Y)+Ht("Down row \xB7 weights",bt,Y)+Ht("Terms before routing",U,Y)+Ht("Down \xB7 weighted output",Q.down,rt);break}case"Output":{let Y=n.ranking[w.selectedIndex],rt=n.vocab.indexOf(Y.token),bt=n.unembedding[rt].map((U,Ot)=>U*n.final.output[Ot]);ft="<dt>Unembedding \xB7 "+Y.token+"</dt><dd id='logit'>Logit "+Ee(Y.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*Y.p).toFixed(3)+"%</dd>"+Ht("W \xD7 final state \xB7 16 terms",bt)+"<dd>Sum the 16 terms to get this logit. Each column of the projection wall represents one token, ranked left to right from the input side.</dd>"+Dl("Final token \xB7 "+tt,n.final)+Ht("Unembedding row",n.unembedding[rt])+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((U,Ot)=>'<button class="prob" aria-pressed="'+(Ot===w.selectedIndex)+'" style="--p:'+U.p*100/n.ranking[0].p+'%"><b>'+U.token+"</b><span>"+Ee(U.logit)+"</span><span>"+(100*U.p).toFixed(3)+"%</span></button>").join("");break}}f.value==="Attention"?a(z,L,k,o):a();let mt=document.getElementById("data");if(mt.innerHTML=ft,f.value==="Training"&&hl(document.getElementById("trainingControls"),n,Y=>{let rt=document.activeElement?.id;h(Y),O(),rt&&document.getElementById(rt)?.focus({preventScroll:!0})},!0),f.value==="Quantization"&&mt.querySelectorAll("#bits button").forEach((Y,rt)=>Y.onclick=()=>{A=rt,O(),mt.querySelectorAll("#bits button")[rt].focus({preventScroll:!0})}),f.value==="Output"&&mt.querySelectorAll(".prob").forEach((Y,rt)=>Y.onclick=()=>{w.selectedIndex=rt,O(),w.closest("aside").scrollTop=0}),f.value==="Attention"){let Y=document.createElement("div");if(Y.className="heat",Y.style.setProperty("--n",K.length),K.forEach((rt,bt)=>rt.heads[L].weights.forEach((U,Ot)=>{let Et=document.createElement("button");Et.style.background=U?"rgba(83,242,216,"+(.12+U*.88)+")":"#472838",Et.title="Query "+(bt+1)+" \u2192 key "+(Ot+1)+" \xB7 "+U,Et.setAttribute("aria-label",Et.title),Et.onclick=()=>{g.selectedIndex=bt,o=Ot,O()},bt===k&&(Et.style.outline="1px solid white"),bt===k&&Ot===o&&Et.classList.add("chosen"),Y.append(Et)})),mt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),mt.firstChild.after(Y),o>=0){let rt=document.getElementById("edge"),bt=W[o],U=mn(St[L],bt.K[ht.group])/2;rt.textContent="Q"+(k+1)+" \u201C"+n.tokens[k]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+Ee(U)+(ht.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*ht.weights[o]).toFixed(3)+"%",rt.insertAdjacentHTML("afterend",Ht("Selected key",bt.K[ht.group])+Ht("V \xD7 attention weight",bt.V[ht.group].map(Ot=>Ot*ht.weights[o])))}}}O()}var J=n=>document.querySelector(n),Xv={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function cm(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+Xv[n.dataset.icon]+'"/></svg>')}cm();var Sn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],ii=await $f().catch(n=>{throw J("#boot").firstChild.textContent="Could not load the four data files. Reload or ",n});function qv(){try{return $p(J("#world"))}catch(n){throw J("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Be,lm=op(),Je={...bu},Lt=qv(),kr=J("#prompt"),fi=lp(Lt),rs=8e3,Ln=null,em="Auto",Vs="Auto";function Yn(){fi.end(),document.body.classList.remove("riding"),J("#ride").setAttribute("aria-pressed","false")}function hm(){if(J("#tip").hidden=!0,fi.active()){Yn(),je(0);return}Xe(),Lt.dock(null),Wl(),rs=16500,Ge=-1,J("#headbar").hidden=!0,Lt.gates(0),J("#gatebar").hidden=!0,Lt.expand(),Lt.selectEdge(),fi.begin(),document.body.classList.add("riding"),J("#ride").setAttribute("aria-pressed","true")}J("#ride").onclick=hm;J("#rowScope").onchange=gm;for(let n of["mask","attention"]){let t=J("#deck-"+n);t.onchange=()=>{Je[n]=t.value,bn(),J("#phase").textContent=t.value+" active"}}var Mt,Pe=null,me=0,Nu=!1,zr="",qn,nm,im,Pi,Un;function Yv(){Mt===nm&&im===Mt.ranking&&qn.duration===rs||(nm=Mt,im=Mt.ranking,qn=Zf(Mt,rs))}function um(n,t=Pi){Pe===null||!t||!qn.steps.includes(t.step)||(Ln===null&&ea(),ql(t.elapsed),Be&&Xe(),Un=qf(pi,dm,ea,n),Un(t,qn.steps,Mt))}function dm(n){let t=qn.steps.indexOf(Pi.step);ql(qn.seek(t+n)),Pi=qn.trace(Ln-Pe),Un(Pi,qn.steps,Mt)}J("#readout").onclick=()=>um();function fm(){let n=sp(Mt);kr.value=(zr?zr+" ":"")+n,kr.scrollLeft=kr.scrollWidth;let t=Mt.ranking.find(e=>e.token===n).p;J("#phase").textContent="Sampled \u201C"+n+"\u201D \xB7 "+(100*t).toFixed(2)+"%",J("#readout").textContent=Mt.ranking.slice(0,3).map(e=>e.token+" "+(100*e.p).toFixed(1)+"%").join("   \xB7   "),J("#readout").hidden=!1}var Fu;kr.addEventListener("input",()=>{Pe!==null&&Gr(),an.active()&&an.end(),clearTimeout(Fu),Fu=setTimeout(()=>bn(Mt),220),J("#readout").hidden=!0,J("#phase").textContent="\u25CF  Ready for input"});Lt.install(ii,Sn);function pm(){if(!J("#bytes"))return;let n=Mt.layers[0].store;J("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function Hu(){let n=J("#leaders");n.replaceChildren(),Mt.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>Lt.outline(i),s.onmouseleave=()=>{J("aside").hidden&&Lt.outline()},s.onclick=()=>Qo(Mt,pi,2,Mt.tokens.length-1,0,"Output",i),n.append(s)}),J("#degree").textContent=Je.temperature.toFixed(2)}var $o=0;J("#temperature").oninput=n=>{Je.temperature=Number(n.target.value),Mt.cfg.temperature=Je.temperature,Object.assign(Mt,Fo(Mt,Je.temperature)),Hu(),cancelAnimationFrame($o),$o=requestAnimationFrame(()=>{$o=0,Lt.build(Mt)})};function bn(n){clearTimeout(Fu);let t=kr.value.trim();if(!Mt||t!==zr||JSON.stringify(Je)!==JSON.stringify(Mt.cfg)){zr=t,cancelAnimationFrame($o),$o=0;let e=Mt?.tokens.length;if(Mt=lm.attach(Su(zr,Je,n)),Lt.build(Mt),Ge>=0&&e!==Mt.tokens.length&&!na){let i=as;je(4,!1,Ft(-8+Ge*7,0,0)),Vl(i)}}mm(),Hu(),J("#sourceNav").hidden=!Mt.encoder,pm(),Gu(),!J("aside").hidden&&J("#layer")&&Qo(Mt,pi,J("#layer").selectedIndex,Math.min(Mt.tokens.length-1,J("#token").selectedIndex),J("#head").selectedIndex,J("#section").value,["Encoder","Cross-attention"].includes(J("#section").value)&&ni?{query:ni.q,key:ni.k}:J("#section").value==="Output"?J("#candidate").selectedIndex:J("#section").value==="Feed-forward"?{index:J("#channel").selectedIndex,neuron:J("#neuron").selectedIndex}:J("#section").value==="Quantization"?{scalar:J("#scalar").selectedIndex-1,bit:Number(J("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(J("#section").value)?J("#channel").selectedIndex:-1),zl()}function Ou(){return Vs==="Last query"||Vs==="Auto"&&Mt.tokens.length>8}function mm(){for(let n of["mask","attention"])J("#deck-"+n).value=Mt.cfg[n];Lt.scope(Ou()?Mt.tokens.length-1:-1),J("#rowScope").value=Ou()?"Last query":"All queries",J("#rowScope").title=Vs==="Auto"?"Auto shows the last query above eight tokens":Vs,J("#beamScope")&&(J("#beamScope").value=Vs),zl()}function gm(n){Vs=n.target.value,mm()}function zl(){if(We&&Mt.encoder){J("#meta").textContent="Block "+(wn+1)+" / "+Mt.encoder.tokens.length+" source \xB7 "+Mt.tokens.length+" target";return}let n=Mt.tokens.length,t=Sn[me][0],e=n===1?" token":" tokens";J("#meta").textContent=Ge>=0?"Block "+(Ge+1)+" / "+Mt.cfg.attention+" \xB7 "+n+e:me?([3,5,6,7,10].includes(me)?"Block "+(wn+1):"Decoder")+" / "+t+" \xB7 "+n+e:Mt.encoder?"3 + 3 blocks \xB7 "+Mt.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+ii.length+" entries",Ou()&&(Ge>=0||!me)&&(J("#meta").textContent+=" \xB7 Q"+n),Mt.lesson.steps>0&&(J("#meta").textContent+=" \xB7 "+Mt.lesson.steps+" SGD")}var na=!1;Lt.controls.addEventListener("start",()=>{na=!0});var Ge=-1,as=-1;function Vl(n){as=n,Lt.selectEdge(Ge,n),J("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Dn[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>Vl(n===as?-1:n),J("#headbar").append(t)}function Qo(n,t,e,i,s,r,o=-1){tm(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?Lt.selectEdge(Ge,as):(Ge>=0&&Ge!==a&&(je(4,!1,Ft(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),Lt.selectEdge(a,l,c,h))},Lt.outline,(a,l,c,h,u)=>{if(u&&u!==(me===1?"Input":Sn[me][0])){Lt.selectChannel();return}a!=null&&[3,5,6,7,10].includes(me)&&wn!==a&&(je(me,!1,Ft(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+me+"/"+(a+1))),me===1&&u==="Input"?kl(l,c):Lt.selectChannel(l,c,h)},Hl,(a,l,c,h,u)=>{if(!n.encoder||!We)return;let d=a?"cross":"encoder";(We!==d||l!==wn)&&Ii(d,!1,l,!0),Bl(c,h,u)})}var wn=0,We=null,ni=null,Hs=-1,Hr=0;function _m(){return Mt.tokens[Hs]?Hs:Mt.tokens.length-1}function kl(n,t){Hs=n<Mt.tokens.length?n:-1,Hr=t;let e=_m();if(Lt.selectChannel(e,t),J("#lane")){J("#lane").selectedIndex=e,J("#component").selectedIndex=t;let i=s=>s.toFixed(4);J("#sum").textContent="E "+i(Mt.embeddings[e][t])+" + P ("+i(Mt.offsets[e][t])+") = "+i(Mt.input[e][t])}}function Kv(n){function t(o,a,l){let c=document.createElement("select");return c.id=o,c.setAttribute("aria-label",a),l.forEach(h=>c.add(new Option(h))),n.append(c),c}let e=t("lane","Input token",Mt.tokens.map((o,a)=>a+1+" \xB7 "+o)),i=t("component","Embedding channel",Array.from({length:16},(o,a)=>"Ch "+(a+1))),s=document.createElement("output");s.id="sum",n.append(s),e.onchange=i.onchange=()=>kl(e.selectedIndex,i.selectedIndex),kl(Hs,Hr);let r=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);r.value=Mt.cfg.position,r.onchange=()=>{Je.position=r.value,bn(),J("#phase").textContent="Embedding \xB7 "+Je.position}}function Hl(n){Pe!==null&&Gr(),kr.value.trim()!==zr&&bn();let t=Mt.lesson;lm.change(Mt,n),Lt.build(Mt),Hu(),zl(),Gu(),J("#readout").hidden=!0,J("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+Mt.lesson.before.toFixed(3):n==="reset"?"Seeded weights restored":"Target \u201C"+Mt.vocab[Mt.lesson.target]+"\u201D \xB7 "+Mt.lesson.method}function Gu(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=J("#gatebar");if(We&&Mt.encoder&&!Be){t.hidden=!1,n1(t);return}let e=n[me];if(me===9&&!Be){t.hidden=!1,hl(t,Mt,Hl);return}if(t.hidden=!e||!!Be,t.hidden)return;t.replaceChildren(),me===1&&Kv(t);let[i,...s]=e;if(me===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=Mt.cfg[r],l.onchange=()=>{Je[r]=l.value,bn(),J("#phase").textContent=Je[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(Mt.cfg[i]===r)),o.onclick=()=>{Je[i]=r,bn(),J("#readout").hidden=!0,J("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}}var Zv=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]];function je(n,t=!1,e=null,i=null,s=null){We=s,s||(ni=null),Yn(),me=n,Be||Lt.dock(null,t),n!==1&&(Hs>=0||Hr!==0)&&(Hs=-1,Hr=0,Lt.selectChannel()),na=!1,Lt.outline(),J("#prediction").hidden=n!==8||!!Be;let r=n===4&&!Be&&(e?.z??0)>-4,o=Math.max(0,Math.min(2,Math.floor(((e?.x??Sn[n][1])+10)/7)));Ge=r?o:-1,J("#headbar").hidden=Ge<0,Vl(-1),Lt.expand(Ge,t),wn=o;let a=!Be&&[1,2,3,5,6,7,9,10].includes(n);if(Lt.gates(We?We==="cross"?12:11:a||r?n:0,o,t),a&&n===1){let h=innerWidth/innerHeight;e=Ft(-13.48,2.82,0),i=(h<.76?Ft(-11.8,1.64,.92):Ft(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/h,Math.min(1.41,720/innerHeight)))}else if(a&&n===6)e=Ft(-7.9+7*o,-1.35,7.63),i=Ft(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(a&&n===9)e=Ft(2.65,-2.15,7.45),i=Ft(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(a&&n===10)e=Ft(-3.5+o*7,-1.34,7.94),i=Ft(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(a&&n===5)e=Ft(-8+o*7,-1.33,7.54),i=Ft(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(a&&n===7)e=Ft(-4.7+o*7,4.36,0),i=Ft(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(a){let h=n===2?-10.75:-9.6+o*7,u=innerWidth/innerHeight;e=Ft(h,n===3?4.78:Mt.tokens.length>6?4.74:4.02,0),i=u<.8?Ft(-10,1.5,.9).multiplyScalar(1.15/u):Ft(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/u))}if(Gu(),r){let h=Mt.tokens.length,u=(h-1)*Math.min(.94,6/h),d=Math.max(0,u-3.76),p=Math.min(1,.802+.072*u)+d*.068;e=Ft(-7.97+7*o,4.92+.37*d-.18*Math.max(0,3.76-u),1.12),i=Ft(-11.9,3.75,5.9).multiplyScalar(p*Math.max(1,(1.016+.046*d)*innerHeight/(innerWidth-56),Math.min(1.31,742/innerHeight))),innerWidth/innerHeight<.76&&(e=Ft(-7.97+7*o,8.18+.28*d-(h===1?1.42:0),.06),i=Ft(-14.22,3.84,4.18).multiplyScalar(Math.max(1.48,1.612*Math.pow(790/innerHeight,.69),.717*innerHeight/innerWidth)*((h===1?.81:.97)+d*.069))),Pe===null&&(J("#readout").hidden=!0)}!n&&Mt.encoder&&!e&&(e=Ft(-1,innerWidth<700?1.3:-.65,-5.2),i=innerWidth<700?Ft(-69,41,4):Ft(-21,27,39).multiplyScalar(Math.max(.9,1.5*innerHeight/innerWidth))),!n&&!e&&(e=Ft(...Do(innerWidth,innerHeight).target)),J("#browse").textContent=Gn[n]+" \xB7 "+ii.filter(h=>h.stage===n).length+" \u2197";let[l,c]=Sn[n];document.body.classList.toggle("detail-view",!!n),J("#crumb").textContent=n?l:Mt.encoder?"Encoder\u2013decoder":"Decoder stack",zl(),J("#map").querySelectorAll("button").forEach((h,u)=>h.classList.toggle("active",n===u)),Lt.fly(e??Ft(c,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??(n?Ft(...Zv[n]).multiplyScalar(innerWidth<700?1.5:1):null),t)}Sn.forEach(([n,t,e],i)=>{let s=document.createElement("button");s.style.setProperty("--c",e),s.innerHTML="<span>"+n+"</span>",s.title=n,s.setAttribute("aria-label",n),s.onclick=()=>cs(i),J("#map").append(s)});function xm(n){na=!0,Yn(),Lt.interrupt();let t=Lt.controls.target;Lt.camera.position.sub(t).multiplyScalar(n).add(t),Lt.controls.update()}var ss=null,Bu;function Gl(n=!0){if(ss&&(ss.end(),ss=null,document.body.classList.remove("mapping"),J("#crumb").setAttribute("aria-expanded","false"),n)){let t=We?We==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(me)?me:0;Lt.gates(t,wn),Lt.expand(Ge),Lt.fly(Bu.target,Bu.offset),J("#crumb").focus({preventScroll:!0})}}function ym(){if(ss){Xe();return}Be&&(Xe(),je(me,!0)),pi("Flight map","");let n=Lt.controls.target.clone();Bu={target:n,offset:Lt.camera.position.clone().sub(n)},document.body.classList.add("mapping"),J("#crumb").setAttribute("aria-expanded","true"),Lt.gates(0),Lt.expand(-1),Lt.selectEdge(),ss=Xf({stages:Sn,entries:ii,world:Lt,block:wn,current:We??me,dual:!!Mt.encoder,leave:Xe,library:Xl,visit(t){Gl(!1),location.hash!==t&&history.pushState(null,"",t),ia()}})}J("#crumb").onclick=ym;function pi(n,t,e=!1){Gl(),Un=null,Lt.selectChannel(),Lt.outline(),Lt.selectEdge(Ge,as),e||Yn(),an.end(),J("aside").hidden=!1,J("#heading").textContent=n,J("#content").innerHTML=t,J("aside").scrollTop=0}function Xe(){Gl(),Un=null,Lt.highlight(null),me===1&&!Be?kl(Hs,Hr):Lt.selectChannel(),Lt.outline(),Lt.selectEdge(Ge,as),an.end(),J("aside").hidden=!0,Be&&(Be=null,Lt.highlight(null),history.replaceState(null,"","#flight/"+me))}J("#close").onclick=Xe;J("#home").onclick=()=>cs(0);J("#sourceNav").onclick=()=>Ii(We==="encoder"?"cross":"encoder",!1,We?wn:1);J("#plus").onclick=()=>xm(.77);J("#minus").onclick=()=>xm(1.3);J("#help").onclick=()=>pi("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the timeline to inspect a stage. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Seeded demo weights \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");J("#settings").onclick=()=>{pi("Model settings",Object.entries({architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]}).map(([t,e])=>"<label>"+(t==="layout"?"KV LAYOUT":t==="precision"?"KV PRECISION":t.toUpperCase())+'<select id="'+t+'">'+e.map(i=>"<option "+(i===Je[t]?"selected":"")+">"+i+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Seeded weights. Training updates only the output matrix until reset or reload. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),J("#beamScope").value=Vs,J("#beamScope").onchange=gm,J("#quality").value=em,J("#quality").onchange=t=>Lt.quality(em=t.target.value),J("#sourceForm").hidden=!Mt.encoder,J("#sourceText").value=Je.source,J("#applySource").onclick=()=>{Je.source=J("#sourceText").value,bn(),Ii("encoder")},J("#bridge").onclick=()=>Ii("cross"),J("#vault").onclick=()=>cs(5),pm(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(t=>t.onchange=()=>{if(Je[t.id]=t.value,t.id==="architecture"){J("#sourceForm").hidden=Je.architecture==="Decoder",Gr(),bn(),je(0),history.replaceState(null,"",Mt.encoder?"#flight/dual":"#flight/0");return}Pe!==null?Wl():(bn(),J("#readout").hidden=!0,J("#phase").textContent="\u25CF  Ready for input")})};J("#loop").onclick=()=>{J("#loop").setAttribute("aria-pressed",String(Nu=!Nu))};function Wl(n){Un&&Xe(),Pi=null,J("#readout").disabled=!1,J("#readout").title="Pause and inspect the active tensor",an.end(),rs=8e3,Ln=null,bn(n||Mt),J("#readout").hidden=!1,J("#readout").textContent=Mt.tokens.join("  \xB7  "),Pe=performance.now(),J("#scrub").hidden=!1,J("#hold").hidden=!1,J("#hold").textContent="\u2161",J("#run").textContent="Stop"}function Gr(){Un&&Xe(),Pi=null,J("#readout").disabled=!0,J("#readout").title="",Yn(),Ln=null,Pe=null,J("#scrub").hidden=!0,J("#hold").hidden=!0,J("#run").innerHTML='<i data-icon="play"></i>Run',cm()}J("form").onsubmit=n=>{n.preventDefault(),Pe===null?Wl():(Gr(),J("#phase").textContent="Stopped")};var an=Qp({model:()=>Mt,reset(){Xe(),Gr(),bn(),J("#phase").textContent="\u25CF  Ready for input"},fly(n){let t=Ft(n.x,n.y,n.z),e=Ft(...n.offset).multiplyScalar(innerWidth<700?1.55:1);je(n.stage,!1,t,e),J("#meta").textContent=(n.z<-8?"Encoder / ":"Decoder / ")+(n.block?"Block "+n.block+" / ":"")+Sn[n.stage][0],history.replaceState(null,"","#flight/"+n.stage+(n.block?"/"+n.block:""))},complete(){fm()}});function Jv(n){if(Un){dm(n);return}if(Be&&J(".neighbors")){let t=J(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),ia();return}an.active()?an.step(n):cs((me+n+Sn.length)%Sn.length)}function $v(n,t){Xe();let e=Math.min(2,Math.max(0,Math.floor((n+10)/7))),i=n<-11?1:n<-10?2:n>11?8:n+9.6-7*e<3.4?t>3?5:4:7;je(i,!1,Ft(n,i===5?-1.8:.3,t),Ft(-4,5,11)),history.pushState(null,"","#flight/"+i+"/"+(e+1))}var jv=jp(Lt,{home:()=>cs(0),inspect:()=>J("#inspect").click(),close:Xe,tour:()=>J("#tour").click(),step:Jv,map:ym,board:()=>ss,jump:$v});J("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(Lt.resize(),ss)ss.view();else if(an.active())an.refocus();else if(Be)Mm(Be);else if(Mt.encoder&&We)Ii(We,!1,wn,!0);else if(Ge>=0){let n=as;je(4,!1,Ft(-8+Ge*7,5.43,0)),Vl(n)}else[3,5,6,7,10].includes(me)?je(me,!1,Ft(-9.6+wn*7,0,0)):je(me)};var Nl=!1,Fl=!1,sm=0,Ll=performance.now(),Ul=0,Qv=J("#progress div"),Ol=J("#scrub"),rm=J("#labels"),Vr=null,ku=!1,vm=J("#world");vm.addEventListener("webglcontextlost",n=>{n.preventDefault(),Vr===null&&(Vr=performance.now(),J("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",J("#boot").hidden=!1,J("#fps").textContent="")});vm.addEventListener("webglcontextrestored",()=>{if(Vr===null)return;let n=performance.now(),t=n-Vr;Pe!==null&&Ln===null&&(Pe+=Math.min(t,n-Pe)),an.delay(t),Lt.recover(t),ku=!0,Vr=null,Nl=Fl=!1});var om=-1;function zu(n){if(Vr!==null){requestAnimationFrame(zu);return}jv(n)&&(na=!0,Yn());let t=an.tick(n),e=Mt.encoder&&an.active()&&Lt.controls.target.z<-8;Pe!==null&&Yv();let i=Pe===null?0:qn.prefill,s=Math.max(0,(Ln??n)-Pe);fi.active()?fi.update((s-i)/rs):document.body.classList.contains("riding")&&Yn();let r=null;Pe!==null&&(r=qn.trace(s),e=r.step.source,t=(r.x+14)/28,(Pi?.step!==r.step||J("#phase").textContent!==r.step.label)&&(J("#phase").textContent=r.step.label,J("#readout").textContent=r.step.readout),Pi=r,Un&&Un(r,qn.steps,Mt),r.done&&(r=null,fm(),fi.active()&&(Yn(),cs(8)),Nu?Wl(Mt):Gr()));let o=Pe!==null?Math.max(0,s/(rs+i)):t,a=Math.min(1,Math.max(0,o??0));if(a!==om&&(om=a,Qv.style.transform="scaleX("+a+")",Pe!==null)){let c=Math.min(999,Math.round(a*1e3));(Ln!==null||Ol.matches(":hover,:focus")||Math.abs(c-Ol.valueAsNumber)>=10)&&(Ol.value=c)}Lt.compose(!J("aside").hidden&&!Be,n),Lt.frame(n,t,e?-11:0,r);let l=!Be&&!an.active()&&Pe===null&&J("aside").hidden&&me===0&&!Mt.encoder;if(rm.hidden===l&&(rm.hidden=!l),l&&s1(),!Be&&Pe===null&&J("aside").hidden&&!an.active()&&n-sm>125){sm=n;let{x:c,y:h,z:u}=Lt.camera.position,d=ii.find(({point:[p,_,g]})=>(c-p)**2+(h-_)**2+(u-g)**2<.055);d&&(location.hash="node/"+d.id)}!Nl&&Fl?(J("#boot").hidden=!0,ku||(J("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),ku=!1,Nl=!0,Ll=n,Ul=0):Fl?Ul++:Fl=!0,Nl&&n-Ll>1200&&(J("#fps").textContent=Math.round(Ul*1e3/(n-Ll))+" FPS",Ll=n,Ul=0),requestAnimationFrame(zu)}var{open:t1,search:Xl}=Qf(ii,Sn,{close:Xe,panel:pi,highlight:Lt.highlight});function Mm(n,t=!1){let e=tp(n,innerWidth,innerHeight);Lt.dock(n,t),Lt.fly(Ft(...e.target),Ft(...e.offset),t),Lt.highlight(n)}var e1={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function bm(n,t=!1){Lt.compose(!1,performance.now(),t),Be=n,je(n.stage,t),Mm(n,t);let{raw:e}=n;t1(n);let i=e1[e.slug||e.id];if(i){let[s,r]=i,o=document.createElement("button");o.className="primary try",o.textContent="Try "+r,o.onclick=()=>{if(s==="training"){cs(9),Hl({method:r});return}Je[s]=r,bn(),s==="architecture"&&e.id==="cross-attention"?Ii("cross"):(history.pushState(null,"",xu(n)),ia()),J("#phase").textContent=r+" active"},J("#nodeActions").append(o)}}function cs(n){Xe(),je(n);let t="#flight/"+(!n&&Mt.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function Bl(n,t,e){let s=Ki(Mt,We==="cross",wn,n,t,e);ni=s,Lt.selectSource(s.q,s.h,s.k),J("#sourceLane")&&(J("#sourceLane").selectedIndex=s.q,J("#sourceHead").selectedIndex=s.h,J("#sourceLayer").selectedIndex=wn,J("#sourceKey").selectedIndex=s.k)}function n1(n){n.replaceChildren();let t=We==="cross";function e(l,c,h){let u=document.createElement("select");return u.id=l,u.setAttribute("aria-label",c),h.forEach(d=>u.add(new Option(d))),n.append(u),u}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?Mt:Mt.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",Mt.encoder.tokens.map(r("K")));i.onchange=()=>Ii(We,!1,i.selectedIndex),s.onchange=o.onchange=()=>Bl(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>Bl(o.selectedIndex,s.selectedIndex,a.selectedIndex),Bl(ni?.q??-1,ni?.h??0,ni?.k??-1)}function Ii(n,t=!1,e=1,i=!1){i||Xe(),We!==n&&(ni=null);let s=n==="encoder",r=innerWidth/innerHeight<.76,o=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));je(s?0:4,t,Ft(-7.94+7*e,r?11.97:10.05,s?-11:-5.77),(r?Ft(-11.7,1.68,1.48):Ft(-12.99,2.5,3.28)).multiplyScalar(o),n),document.body.classList.add("detail-view"),J("#crumb").textContent=s?"Encoder":"Cross-attention",history.replaceState(null,"","#flight/"+n+"/"+(e+1))}function ia(n=!1){Gl(!1),Un&&Xe(),an.end();let[t,e,i]=location.hash.slice(1).split("/");if(Be=null,Lt.highlight(null),J("aside").hidden=!0,t==="flight"&&["encoder","cross","dual"].includes(e)){Mt.encoder||(Je.architecture="Encoder\u2013decoder",bn()),e==="dual"?je(0,n):Ii(e,n,[1,2,3].includes(+i)?+i-1:1);return}let s=t==="node"&&ii.find(r=>r.id===e);if(s)bm(s,n);else if(t==="flight"&&[3,4,5,6,7,10].includes(+e)&&[1,2,3].includes(+i)){let r={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+e]+7*(i-1);je(+e,n,Ft(r,+e==5?-2:.5,+e==5?3.6:0))}else je(t==="flight"&&Sn[+e]?+e:0,n)}window.onhashchange=()=>ia();J("#search").hidden=!1;J("#search").onclick=()=>Xl();J("#browse").onclick=()=>Xl(me);var ns,jo,is,Vu=!1,ta=new Set,os=J("#world");os.addEventListener("pointerdown",n=>{if(jo=null,ta.add(n.pointerId),Vu=ta.size>1,ns=[n.clientX,n.clientY],Vu||n.button!==0){fi.active()&&Yn(),is=null;return}let t=Pe!==null&&Lt.pick(n.clientX,n.clientY);is=t?.packet?t:null});os.addEventListener("wheel",()=>{fi.active()&&Yn()},{passive:!0});os.addEventListener("pointercancel",n=>{ta.delete(n.pointerId),is=null});os.addEventListener("pointerup",n=>{ta.delete(n.pointerId),!(Vu||n.button!==0)&&(!ns||Math.hypot(n.clientX-ns[0],n.clientY-ns[1])>6||(jo={x:n.clientX,y:n.clientY}))});os.addEventListener("click",()=>{if(!jo)return;let{x:n,y:t}=jo;jo=null;let e=is&&qn?.steps.includes(is.packet.step)?is:Lt.pick(n,t),i=ii[e?.entry];if(J("#tip").hidden=!0,is=null,e?.packet){um(e.token,e.packet);return}if(e&&!i){Xe(),e.section==="Training"&&Hl({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!We&&Ii(e.section==="Encoder"?"encoder":"cross",!1,e.l),Qo(Mt,pi,e.l,Math.min(Mt.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?bm(i):location.hash="node/"+i.id)});os.addEventListener("pointermove",n=>{ta.has(n.pointerId)&&ns&&Math.hypot(n.clientX-ns[0],n.clientY-ns[1])>6&&(ns=null,is=null,fi.active()&&Yn());let t=!n.buttons&&Lt.pick(n.clientX,n.clientY),e=ii[t?.entry];Lt.highlight(e||Be),J("aside").hidden&&Lt.outline(t?.rank),os.style.cursor=t?"pointer":"",J("#tip").hidden=!t,t&&(J("#tip").textContent=t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"?"token "+(t.token+1):"block "+(t.l+1)),J("#tip").style.left=Math.max(4,Math.min(n.clientX+12,innerWidth-252))+"px",J("#tip").style.top=Math.max(10,n.clientY-60)+"px")});os.onpointerleave=()=>{J("aside").hidden&&Lt.outline(),J("#tip").hidden=!0,Lt.highlight(Be)};window.addEventListener("keydown",n=>{if(n.key==="Escape"){if(Un){Xe();return}fi.active()&&(Yn(),je(0)),Xe();return}n.target.matches("input,select")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&hm(),n.key===" "&&Pe!==null&&!n.target.matches("button,a")&&(n.preventDefault(),ea()),n.key==="/"&&(n.preventDefault(),Xl()))});J("#inspect").onclick=()=>{if(Xe(),We&&ni){let{cross:n,q:t,k:e,h:i}=ni;Qo(Mt,pi,wn,n?t:Mt.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}Qo(Mt,pi,[3,5,6,7,10].includes(me)?wn:Ge>=0?Ge:Math.max(0,Math.min(2,Math.floor((Lt.controls.target.x+10)/7))),me===1?_m():Mt.tokens.length-1,Math.max(0,as),me===1?"Input":me===5?"KV cache":me?Sn[me][0]:"Attention",me===1?Hr:-1)};var i1=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Sn[n][2]),r.onclick=()=>cs(n),J("#labels").append(r),{b:r,anchor:Ft(e,i,s)}}),Wu=ii.filter(n=>n.point[1]>1).map(n=>Ft(...n.point));for(let n=-10.75;n<12;n+=.6)Wu.push(Ft(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)Wu.push(Ft(n,4.98,-2.46));var am="";function s1(){if(innerWidth<940||innerHeight<660||me||an.active())return;let n=Lt.camera.position,t=n.toArray().concat(Lt.controls.target.toArray(),innerWidth,innerHeight).join("/");if(am===t)return;am=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>J(r).getBoundingClientRect()),s=Wu.map(r=>r.clone().project(Lt.camera));for(let{b:r,anchor:o}of i1){let a=o.clone().project(Lt.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let u of s){let d=Math.abs(l-(1+u.x)*innerWidth*.5),p=Math.max(0,d-72);c=Math.min(c,(1-u.y)*innerHeight*.5+4+.043*p*p)}let h=l;for(let u of i)u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63&&u.right+76-h<64&&(h=u.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(u=>u.right>h-76&&u.left<h+76&&u.top<c-22&&u.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||Lt.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}bn();ia(!0);J("#boot").firstChild.textContent="Rendering "+ii.length+" stations\u2026 ";requestAnimationFrame(zu);function ql(n){Pe=Ln-n;let t=Mt.encoder&&!Mt.reuse?3200:0;Ol.value=Math.min(999,Math.round(1e3*n/(rs+t)))}function ea(){let n=performance.now();Ln===null?(Ln=n,ql(Pi?.elapsed??0),J("#hold").textContent="\u25B6"):(Un&&Xe(),Pe+=n-Ln,Ln=null,J("#hold").textContent="\u2161")}J("#hold").onclick=ea;J("#scrub").oninput=n=>{if(Pe===null)return;let t=n.target.valueAsNumber;Ln===null&&ea();let e=Mt.encoder&&!Mt.reuse?3200:0;ql((rs+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
