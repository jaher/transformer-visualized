var Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qf=0,Su=1,Yf=2;var wu=1,Kf=2,Bi=3,ls=0,Fn=1,Hn=2,fs=0,hr=1,$n=2,Tu=3,Eu=4,Zf=5,Fs=100,jf=101,Jf=102,$f=103,Qf=104,tp=200,ep=201,np=202,ip=203,$0=204,Q0=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,hp=212,up=213,dp=214,Ic=0,Lc=1,Dc=2,ur=3,Fc=4,Uc=5,kc=6,Nc=7,Oc=0,fp=1,pp=2,ps=0,mp=1,gp=2,xp=3,yp=4,vp=5,_p=6,bp=7;var Au=300,br=301,Mr=302,zc=303,Bc=304,Pa=306,tc=1e3,Ds=1001,ec=1002,Vn=1003,Mp=1004;var Ia=1005;var jn=1006,Vc=1007;var Vi=1008;var Ei=1009,Cu=1010,Ru=1011,xo=1012,Hc=1013,Hi=1014,Ai=1015,yo=1016,Gc=1017,Wc=1018,vo=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,hi=1023,oo=1026,_o=1027,bo=1028,Xc=1029,Fu=1030,qc=1031;var Yc=1033,La=33776,Da=33777,Fa=33778,Ua=33779,Kc=35840,Zc=35841,jc=35842,Jc=35843,$c=36196,Qc=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,xl=36495,yl=36283,vl=36284,_l=36285,bl=36286;var sa=2300,nc=2301,J0=2302,pu=2400,mu=2401,gu=2402;var Sp=3200,wp=3201;var Ml=0,Tp=1,ms="",Ln="srgb",dr="srgb-linear",ra="linear",Oe="srgb";var lr=7680;var xu=519,Ep=512,Ap=513,Cp=514,Uu=515,Rp=516,Pp=517,Ip=518,Lp=519,ic=35044,Gi=35048,ku=35040;var Nu="300 es",Mi=2e3,oa=2001;var Oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mf=1234567,so=Math.PI/180,ao=180/Math.PI;function as(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function ye(n,t,e){return Math.max(t,Math.min(e,n))}function Ou(n,t){return(n%t+t)%t}function L3(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function D3(n,t,e){return n!==t?(e-n)/(t-n):0}function ea(n,t,e){return(1-e)*n+e*t}function F3(n,t,e,i){return ea(n,t,1-Math.exp(-e*i))}function U3(n,t=1){return t-Math.abs(Ou(n,t*2)-t)}function k3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function N3(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function O3(n,t){return n+Math.floor(Math.random()*(t-n+1))}function z3(n,t){return n+Math.random()*(t-n)}function B3(n){return n*(.5-Math.random())}function V3(n){n!==void 0&&(mf=n);let t=mf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function H3(n){return n*so}function G3(n){return n*ao}function W3(n){return(n&n-1)===0&&n!==0}function X3(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function q3(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Y3(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ne(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve={DEG2RAD:so,RAD2DEG:ao,generateUUID:as,clamp:ye,euclideanModulo:Ou,mapLinear:L3,inverseLerp:D3,lerp:ea,damp:F3,pingpong:U3,smoothstep:k3,smootherstep:N3,randInt:O3,randFloat:z3,randFloatSpread:B3,seededRandom:V3,degToRad:H3,radToDeg:G3,isPowerOfTwo:W3,ceilPowerOfTwo:X3,floorPowerOfTwo:q3,setQuaternionFromProperEuler:Y3,normalize:Ne,denormalize:bi},Ft=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==g){let m=1-a,p=l*d+c*u+h*g+f*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),M=Math.atan2(S,p*b);m=Math.sin(m*M)/S,a=Math.sin(a*M)/S}let _=a*b;if(l=l*m+d*_,c=c*m+u*_,h=h*m+g*_,f=f*m+x*_,m===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new F,gf=new an,ce=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=s[0],m=s[3],p=s[6],b=s[1],y=s[4],_=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*x+a*b+l*S,r[3]=o*m+a*y+l*M,r[6]=o*p+a*_+l*T,r[1]=c*x+h*b+f*S,r[4]=c*m+h*y+f*M,r[7]=c*p+h*_+f*T,r[2]=d*x+u*b+g*S,r[5]=d*m+u*y+g*M,r[8]=d*p+u*_+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Hh.makeScale(t,e)),this}rotate(t){return this.premultiply(Hh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hh=new ce;function zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=aa("canvas");return n.style.display="block",n}var xf={};function co(n){n in xf||(xf[n]=!0,console.warn(n))}function Fp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yf=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vf=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K3(){let n={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Oe&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Oe&&(s.r=ro(s.r),s.g=ro(s.g),s.b=ro(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ms?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dr]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:yf,fromXYZ:vf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Ce=K3();function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Xr,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Xr===void 0&&(Xr=aa("canvas")),Xr.width=t.width,Xr.height=t.height;let s=Xr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Xr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cs(e[i]/255)*255):e[i]=cs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z3=0,lo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z3++}),this.uuid=as(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var j3=0,Wh=new F,Dn=class n extends Oi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=jn,o=Vi,a=hi,l=Ei,c=n.DEFAULT_ANISOTROPY,h=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j3++}),this.uuid=as(),this.name="",this.source=new lo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Au)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tc:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tc:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Au;Dn.DEFAULT_ANISOTROPY=1;var Xe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(u+1)/2,S=(p+1)/2,M=(h+d)/4,T=(f+x)/4,E=(g+m)/4;return y>_&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=T/i):_>S?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=E/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(f-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ye(this.x,t.x,e.x),this.y=ye(this.y,t.y,e.y),this.z=ye(this.z,t.z,e.z),this.w=ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ye(this.x,t,e),this.y=ye(this.y,t,e),this.z=ye(this.z,t,e),this.w=ye(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends Oi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Dn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends rc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ca=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),w0.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),w0.copy(i.boundingBox)),w0.applyMatrix4(t.matrixWorld),this.union(w0)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ko),T0.subVectors(this.max,Ko),qr.subVectors(t.a,Ko),Yr.subVectors(t.b,Ko),Kr.subVectors(t.c,Ko),As.subVectors(Yr,qr),Cs.subVectors(Kr,Yr),rr.subVectors(qr,Kr);let e=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-rr.z,rr.y,As.z,0,-As.x,Cs.z,0,-Cs.x,rr.z,0,-rr.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-rr.y,rr.x,0];return!Xh(e,qr,Yr,Kr,T0)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,qr,Yr,Kr,T0))?!1:(E0.crossVectors(As,Cs),e=[E0.x,E0.y,E0.z],Xh(e,qr,Yr,Kr,T0))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new F,new F,new F,new F,new F,new F,new F,new F],yi=new F,w0=new Me,qr=new F,Yr=new F,Kr=new F,As=new F,Cs=new F,rr=new F,Ko=new F,T0=new F,E0=new F,or=new F;function Xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);let a=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=t.dot(or),c=e.dot(or),h=i.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var J3=new Me,Zo=new F,qh=new F,ri=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):J3.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(qh)),this.expandByPoint(Zo.copy(t.center).sub(qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ns=new F,Yh=new F,A0=new F,Rs=new F,Kh=new F,C0=new F,Zh=new F,hs=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yh.copy(t).add(e).multiplyScalar(.5),A0.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(Yh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(A0),a=Rs.dot(this.direction),l=-Rs.dot(A0),c=Rs.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Yh).addScaledVector(A0,d),u}intersectSphere(t,e){ns.subVectors(t.center,this.origin);let i=ns.dot(this.direction),s=ns.dot(ns)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,i,s,r){Kh.subVectors(e,t),C0.subVectors(i,t),Zh.crossVectors(Kh,C0);let o=this.direction.dot(Zh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Rs.subVectors(this.origin,t);let l=a*this.direction.dot(C0.crossVectors(Rs,C0));if(l<0)return null;let c=a*this.direction.dot(Kh.cross(Rs));if(c<0||l+c>o)return null;let h=-a*Rs.dot(Zh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Zr.setFromMatrixColumn(t,0).length(),r=1/Zr.setFromMatrixColumn(t,1).length(),o=1/Zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d+x*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,x=c*f;e[0]=d-x*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,x=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($3,t,Q3)}lookAt(t,e,i){let s=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Ps.crossVectors(i,Kn),Ps.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Ps.crossVectors(i,Kn)),Ps.normalize(),R0.crossVectors(Kn,Ps),s[0]=Ps.x,s[4]=R0.x,s[8]=Kn.x,s[1]=Ps.y,s[5]=R0.y,s[9]=Kn.y,s[2]=Ps.z,s[6]=R0.z,s[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],y=i[7],_=i[11],S=i[15],M=s[0],T=s[4],E=s[8],v=s[12],w=s[1],A=s[5],C=s[9],R=s[13],P=s[2],I=s[6],D=s[10],z=s[14],N=s[3],O=s[7],k=s[11],H=s[15];return r[0]=o*M+a*w+l*P+c*N,r[4]=o*T+a*A+l*I+c*O,r[8]=o*E+a*C+l*D+c*k,r[12]=o*v+a*R+l*z+c*H,r[1]=h*M+f*w+d*P+u*N,r[5]=h*T+f*A+d*I+u*O,r[9]=h*E+f*C+d*D+u*k,r[13]=h*v+f*R+d*z+u*H,r[2]=g*M+x*w+m*P+p*N,r[6]=g*T+x*A+m*I+p*O,r[10]=g*E+x*C+m*D+p*k,r[14]=g*v+x*R+m*z+p*H,r[3]=b*M+y*w+_*P+S*N,r[7]=b*T+y*A+_*I+S*O,r[11]=b*E+y*C+_*D+S*k,r[15]=b*v+y*R+_*z+S*H,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*d+i*c*d+s*a*u-i*l*u)+x*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+m*(+e*c*f-e*a*u-r*o*f+i*o*u+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-i*o*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,y=g*d*c-h*m*c-g*l*u+o*m*u+h*l*p-o*d*p,_=h*x*c-g*f*c+g*a*u-o*x*u-h*a*p+o*f*p,S=g*f*l-h*x*l-g*a*d+o*x*d+h*a*m-o*f*m,M=e*b+i*y+s*_+r*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return t[0]=b*T,t[1]=(x*d*r-f*m*r-x*s*u+i*m*u+f*s*p-i*d*p)*T,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*p+i*l*p)*T,t[3]=(f*l*r-a*d*r-f*s*c+i*d*c+a*s*u-i*l*u)*T,t[4]=y*T,t[5]=(h*m*r-g*d*r+g*s*u-e*m*u-h*s*p+e*d*p)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*T,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*T,t[8]=_*T,t[9]=(g*f*r-h*x*r-g*i*u+e*x*u+h*i*p-e*f*p)*T,t[10]=(o*x*r-g*a*r+g*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*u-e*a*u)*T,t[12]=S*T,t[13]=(h*x*s-g*f*s+g*i*d-e*x*d-h*i*m+e*f*m)*T,t[14]=(g*a*s-o*x*s-g*i*l+e*x*l+o*i*m-e*a*m)*T,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*d+e*a*d)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,x=o*h,m=o*f,p=a*f,b=l*c,y=l*h,_=l*f,S=i.x,M=i.y,T=i.z;return s[0]=(1-(x+p))*S,s[1]=(u+_)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(u-_)*M,s[5]=(1-(d+p))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(g+y)*T,s[9]=(m-b)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Zr.set(s[0],s[1],s[2]).length(),o=Zr.set(s[4],s[5],s[6]).length(),a=Zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],vi.copy(this);let c=1/r,h=1/o,f=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,e.setFromRotationMatrix(vi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Mi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Mi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===oa)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Mi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===oa)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Zr=new F,vi=new fe,$3=new F(0,0,0),Q3=new F(1,1,1),Ps=new F,R0=new F,Kn=new F,_f=new fe,bf=new an,oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return _f.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_f,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bf.setFromEuler(this),this.setFromQuaternion(bf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tg=0,Mf=new F,jr=new an,is=new fe,P0=new F,jo=new F,eg=new F,ng=new an,Sf=new F(1,0,0),wf=new F(0,1,0),Tf=new F(0,0,1),Ef={type:"added"},ig={type:"removed"},Jr={type:"childadded",child:null},jh={type:"childremoved",child:null},sn=class n extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new oi,i=new an,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ce}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Sf,t)}rotateY(t){return this.rotateOnAxis(wf,t)}rotateZ(t){return this.rotateOnAxis(Tf,t)}translateOnAxis(t,e){return Mf.copy(t).applyQuaternion(this.quaternion),this.position.add(Mf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sf,t)}translateY(t){return this.translateOnAxis(wf,t)}translateZ(t){return this.translateOnAxis(Tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?P0.copy(t):P0.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(jo,P0,this.up):is.lookAt(P0,jo,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(is),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ef),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ig),jh.child=t,this.dispatchEvent(jh),jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ef),Jr.child=t,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,t,eg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jo,ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};sn.DEFAULT_UP=new F(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new F,ss=new F,Jh=new F,rs=new F,$r=new F,Qr=new F,Af=new F,$h=new F,Qh=new F,tu=new F,eu=new Xe,nu=new Xe,iu=new Xe,os=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),_i.subVectors(t,e),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){_i.subVectors(s,e),ss.subVectors(i,e),Jh.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(ss),l=_i.dot(Jh),c=ss.dot(ss),h=ss.dot(Jh),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return eu.setScalar(0),nu.setScalar(0),iu.setScalar(0),eu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,i),iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(eu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(iu,r.z),o}static isFrontFacing(t,e,i,s){return _i.subVectors(i,e),ss.subVectors(t,e),_i.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),_i.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,i),Qr.subVectors(r,i),$h.subVectors(t,i);let l=$r.dot($h),c=Qr.dot($h);if(l<=0&&c<=0)return e.copy(i);Qh.subVectors(t,s);let h=$r.dot(Qh),f=Qr.dot(Qh);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector($r,o);tu.subVectors(t,r);let u=$r.dot(tu),g=Qr.dot(tu);if(g>=0&&u<=g)return e.copy(r);let x=u*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Qr,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return Af.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(Af,a);let p=1/(m+x+d);return o=x*p,a=d*p,e.copy(i).addScaledVector($r,o).addScaledVector(Qr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},I0={h:0,s:0,l:0};function su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ot=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=Ou(t,1),e=ye(e,0,1),i=ye(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=su(o,r,t+1/3),this.g=su(o,r,t),this.b=su(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cs(t.r),this.g=cs(t.g),this.b=cs(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Ce.workingToColorSpace(Tn.copy(this),t),Math.round(ye(Tn.r*255,0,255))*65536+Math.round(ye(Tn.g*255,0,255))*256+Math.round(ye(Tn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Ln){Ce.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(I0);let i=ea(Is.h,I0.h,e),s=ea(Is.s,I0.s,e),r=ea(Is.l,I0.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new ot;ot.NAMES=Up;var sg=0,wi=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=as(),this.name="",this.type="Material",this.blending=hr,this.side=ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$0,this.blendDst=Q0,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(i.blending=this.blending),this.side!==ls&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$0&&(i.blendSrc=this.blendSrc),this.blendDst!==Q0&&(i.blendDst=this.blendDst),this.blendEquation!==Fs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zi=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var nn=new F,L0=new Ft,rg=0,vn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ic,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)L0.fromBufferAttribute(this,e),L0.applyMatrix3(t),this.setXY(e,L0.x,L0.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ic&&(t.usage=this.usage),t}};var la=class extends vn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ha=class extends vn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends vn{constructor(t,e,i){super(new Float32Array(t),e,i)}},og=0,ii=new fe,ru=new sn,to=new F,Zn=new Me,Jo=new Me,fn=new F,pe=class n extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?ha:la)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return ru.lookAt(t),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Me);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Zn.min,Jo.min),Zn.expandByPoint(fn),fn.addVectors(Zn.max,Jo.max),Zn.expandByPoint(fn)):(Zn.expandByPoint(Jo.min),Zn.expandByPoint(Jo.max))}Zn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)fn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)fn.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(t,c),fn.add(to)),s=Math.max(s,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new F,l[E]=new F;let c=new F,h=new F,f=new F,d=new Ft,u=new Ft,g=new Ft,x=new F,m=new F;function p(E,v,w){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,v),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,E),u.fromBufferAttribute(r,v),g.fromBufferAttribute(r,w),h.sub(c),f.sub(c),u.sub(d),g.sub(d);let A=1/(u.x*g.y-g.x*u.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(A),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(A),a[E].add(x),a[v].add(x),a[w].add(x),l[E].add(m),l[v].add(m),l[w].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,v=b.length;E<v;++E){let w=b[E],A=w.start,C=w.count;for(let R=A,P=A+C;R<P;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new F,_=new F,S=new F,M=new F;function T(E){S.fromBufferAttribute(s,E),M.copy(S);let v=a[E];y.copy(v),y.sub(S.multiplyScalar(S.dot(v))).normalize(),_.crossVectors(M,v);let A=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,v=b.length;E<v;++E){let w=b[E],A=w.start,C=w.count;for(let R=A,P=A+C;R<P;R+=3)T(t.getX(R+0)),T(t.getX(R+1)),T(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,f=new F;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)fn.fromBufferAttribute(t,e),fn.normalize(),t.setXYZ(e,fn.x,fn.y,fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new vn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cf=new fe,ar=new hs,D0=new ri,Rf=new F,F0=new F,U0=new F,k0=new F,ou=new F,N0=new F,Pf=new F,O0=new F,me=class extends sn{constructor(t=new pe,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){N0.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(ou.fromBufferAttribute(f,t),o?N0.addScaledVector(ou,h):N0.addScaledVector(ou.sub(e),h))}e.add(N0)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),D0.copy(i.boundingSphere),D0.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(D0.containsPoint(ar.origin)===!1&&(ar.intersectSphere(D0,Rf)===null||ar.origin.distanceToSquared(Rf)>(t.far-t.near)**2))&&(Cf.copy(r).invert(),ar.copy(t.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,u.start),y=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=b,S=y;_<S;_+=3){let M=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=z0(this,p,t,i,c,h,f,M,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=z0(this,o,t,i,c,h,f,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],b=Math.max(m.start,u.start),y=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=b,S=y;_<S;_+=3){let M=_,T=_+1,E=_+2;s=z0(this,p,t,i,c,h,f,M,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let b=m,y=m+1,_=m+2;s=z0(this,o,t,i,c,h,f,b,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ag(n,t,e,i,s,r,o,a){let l;if(t.side===Fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ls,a),l===null)return null;O0.copy(a),O0.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(O0);return c<e.near||c>e.far?null:{distance:c,point:O0.clone(),object:n}}function z0(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,F0),n.getVertexPosition(l,U0),n.getVertexPosition(c,k0);let h=ag(n,t,e,i,F0,U0,k0,Pf);if(h){let f=new F;os.getBarycoord(Pf,F0,U0,k0,f),s&&(h.uv=os.getInterpolatedAttribute(s,a,l,c,f,new Ft)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,f,new Ft)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,f,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};os.getNormal(F0,U0,k0,d.normal),h.face=d,h.barycoord=f}return h}var _n=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function g(x,m,p,b,y,_,S,M,T,E,v){let w=_/T,A=S/E,C=_/2,R=S/2,P=M/2,I=T+1,D=E+1,z=0,N=0,O=new F;for(let k=0;k<D;k++){let H=k*A-R;for(let j=0;j<I;j++){let J=j*w-C;O[x]=J*b,O[m]=H*y,O[p]=P,c.push(O.x,O.y,O.z),O[x]=0,O[m]=0,O[p]=M>0?1:-1,h.push(O.x,O.y,O.z),f.push(j/T),f.push(1-k/E),z+=1}}for(let k=0;k<E;k++)for(let H=0;H<T;H++){let j=d+H+I*k,J=d+H+I*(k+1),ft=d+(H+1)+I*(k+1),et=d+(H+1)+I*k;l.push(j,J,et),l.push(J,ft,et),N+=6}a.addGroup(u,N,v),u+=N,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=Sr(n[e]);for(let s in i)t[s]=i[s]}return t}function cg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Bu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var kp={clone:Sr,merge:En},lg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,he=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=cg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ua=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new F,If=new Ft,Lf=new Ft,pn=class extends ua{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(so*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(so*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,If,Lf),e.subVectors(Lf,If)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(so*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},eo=-90,no=1,ac=class extends sn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(eo,no,t,e);s.layers=this.layers,this.add(s);let r=new pn(eo,no,t,e);r.layers=this.layers,this.add(r);let o=new pn(eo,no,t,e);o.layers=this.layers,this.add(o);let a=new pn(eo,no,t,e);a.layers=this.layers,this.add(a);let l=new pn(eo,no,t,e);l.layers=this.layers,this.add(l);let c=new pn(eo,no,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},da=class extends Dn{constructor(t=[],e=br,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cc=class extends mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _n(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:fs});r.uniforms.tEquirect.value=e;let o=new me(s,r),a=e.minFilter;return e.minFilter===Vi&&(e.minFilter=jn),new ac(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Si=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},pa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=as()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=as()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new F,ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=bi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),i=Ne(i,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var fo=class extends Dn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Vn,h=Vn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pr=class extends vn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},io=new fe,Df=new fe,B0=[],Ff=new Me,dg=new fe,$o=new me,Qo=new ri,Us=class extends me{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Me),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),Ff.copy(t.boundingBox).applyMatrix4(io),this.boundingBox.union(Ff)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,io),Qo.copy(t.boundingSphere).applyMatrix4(io),this.boundingSphere.union(Qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if($o.geometry=this.geometry,$o.material=this.material,$o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qo.copy(this.boundingSphere),Qo.applyMatrix4(i),t.ray.intersectsSphere(Qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),Df.multiplyMatrices(i,io),$o.matrixWorld=Df,$o.raycast(t,B0);for(let o=0,a=B0.length;o<a;o++){let l=B0[o];l.instanceId=r,l.object=this,e.push(l)}B0.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new fo(new Float32Array(s*this.count),s,this.count,bo,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},au=new F,fg=new F,pg=new ce,si=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=au.subVectors(i,e).cross(fg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(au),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pg.getNormalMatrix(t),s=this.coplanarPoint(au).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},cr=new ri,mg=new Ft(.5,.5),V0=new F,ks=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,o=new si){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],y=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,p-g,S-b).normalize(),s[1].setComponents(c+o,u+h,p+g,S+b).normalize(),s[2].setComponents(c+a,u+f,p+x,S+y).normalize(),s[3].setComponents(c-a,u-f,p-x,S-y).normalize(),i)s[4].setComponents(l,d,m,_).normalize(),s[5].setComponents(c-l,u-d,p-m,S-_).normalize();else if(s[4].setComponents(c-l,u-d,p-m,S-_).normalize(),e===Mi)s[5].setComponents(c+l,u+d,p+m,S+_).normalize();else if(e===oa)s[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(t){cr.center.set(0,0,0);let e=mg.distanceTo(t.center);return cr.radius=.7071067811865476+e,cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(V0.x=s.normal.x>0?t.max.x:t.min.x,V0.y=s.normal.y>0?t.max.y:t.min.y,V0.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(V0)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var us=class extends wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},lc=new F,hc=new F,Uf=new fe,ta=new hs,H0=new ri,cu=new F,kf=new F,po=class extends sn{constructor(t=new pe,e=new us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)lc.fromBufferAttribute(e,s-1),hc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=lc.distanceTo(hc);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),H0.copy(i.boundingSphere),H0.applyMatrix4(s),H0.radius+=r,t.ray.intersectsSphere(H0)===!1)return;Uf.copy(s).invert(),ta.copy(t.ray).applyMatrix4(Uf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=h.getX(x),b=h.getX(x+1),y=G0(this,t,ta,l,p,b,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=G0(this,t,ta,l,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=u,m=g-1;x<m;x+=c){let p=G0(this,t,ta,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=G0(this,t,ta,l,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function G0(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),hc.fromBufferAttribute(a,r),e.distanceSqToSegment(lc,hc,cu,kf)>i)return;cu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(cu);if(!(c<t.near||c>t.far))return{distance:c,point:kf.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Nf=new F,Of=new F,mr=class extends po{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nf.fromBufferAttribute(e,s),Of.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nf.distanceTo(Of);t.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uc=class extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zf=new fe,yu=new hs,W0=new ri,X0=new F,ai=class extends sn{constructor(t=new pe,e=new uc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),W0.copy(i.boundingSphere),W0.applyMatrix4(s),W0.radius+=r,t.ray.intersectsSphere(W0)===!1)return;zf.copy(s).invert(),yu.copy(t.ray).applyMatrix4(zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=d,x=u;g<x;g++){let m=c.getX(g);X0.fromBufferAttribute(f,m),Bf(X0,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,x=u;g<x;g++)X0.fromBufferAttribute(f,g),Bf(X0,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bf(n,t,e,i,s,r,o){let a=yu.distanceSqToPoint(n);if(a<e){let l=new F;yu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gr=class extends Dn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xr=class extends Dn{constructor(t,e,i=Hi,s,r,o,a=Vn,l=Vn,c,h=oo,f=1){if(h!==oo&&h!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ga=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var xa=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function b(){let _=new F,S=new F,M=0,T=(e-t)/i;for(let E=0;E<=r;E++){let v=[],w=E/r,A=w*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,P=R*l+a,I=Math.sin(P),D=Math.cos(P);S.x=A*I,S.y=-w*i+m,S.z=A*D,f.push(S.x,S.y,S.z),_.set(I,T,D).normalize(),d.push(_.x,_.y,_.z),u.push(R,1-w),v.push(g++)}x.push(v)}for(let E=0;E<s;E++)for(let v=0;v<r;v++){let w=x[v][E],A=x[v+1][E],C=x[v+1][E+1],R=x[v][E+1];(t>0||v!==0)&&(h.push(w,A,R),M+=3),(e>0||v!==r-1)&&(h.push(A,C,R),M+=3)}c.addGroup(p,M,0),p+=M}function y(_){let S=g,M=new Ft,T=new F,E=0,v=_===!0?t:e,w=_===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,m*w,0),d.push(0,w,0),u.push(.5,.5),g++;let A=g;for(let C=0;C<=s;C++){let P=C/s*l+a,I=Math.cos(P),D=Math.sin(P);T.x=v*D,T.y=m*w,T.z=v*I,f.push(T.x,T.y,T.z),d.push(0,w,0),M.x=I*.5+.5,M.y=D*.5*w+.5,u.push(M.x,M.y),g++}for(let C=0;C<s;C++){let R=S+C,P=A+C;_===!0?h.push(P,P+1,R):h.push(P+1,P,R),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dc=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let y=new F,_=new F,S=new F;for(let M=0;M<e.length;M+=3)u(e[M+0],y),u(e[M+1],_),u(e[M+2],S),l(y,_,S,b)}function l(b,y,_,S){let M=S+1,T=[];for(let E=0;E<=M;E++){T[E]=[];let v=b.clone().lerp(_,E/M),w=y.clone().lerp(_,E/M),A=M-E;for(let C=0;C<=A;C++)C===0&&E===M?T[E][C]=v:T[E][C]=v.clone().lerp(w,C/A)}for(let E=0;E<M;E++)for(let v=0;v<2*(M-E)-1;v++){let w=Math.floor(v/2);v%2===0?(d(T[E][w+1]),d(T[E+1][w]),d(T[E][w])):(d(T[E][w+1]),d(T[E+1][w+1]),d(T[E+1][w]))}}function c(b){let y=new F;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(b),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let b=new F;for(let y=0;y<r.length;y+=3){b.x=r[y+0],b.y=r[y+1],b.z=r[y+2];let _=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(_,1-S)}g(),f()}function f(){for(let b=0;b<o.length;b+=6){let y=o[b+0],_=o[b+2],S=o[b+4],M=Math.max(y,_,S),T=Math.min(y,_,S);M>.9&&T<.1&&(y<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function u(b,y){let _=b*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let b=new F,y=new F,_=new F,S=new F,M=new Ft,T=new Ft,E=new Ft;for(let v=0,w=0;v<r.length;v+=9,w+=6){b.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),E.set(o[w+4],o[w+5]),S.copy(b).add(y).add(_).divideScalar(3);let A=m(S);x(M,w+0,b,A),x(T,w+2,y,A),x(E,w+4,_,A)}}function x(b,y,_,S){S<0&&b.x===1&&(o[y]=b.x-1),_.x===0&&_.z===0&&(o[y]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var q0=new F,Y0=new F,lu=new F,K0=new os,ya=class extends pe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(so*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},u=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:p}=K0;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),K0.getNormal(lu),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let b=0;b<3;b++){let y=(b+1)%3,_=f[b],S=f[y],M=K0[h[b]],T=K0[h[y]],E=`${_}_${S}`,v=`${S}_${_}`;v in d&&d[v]?(lu.dot(d[v].normal)<=r&&(u.push(M.x,M.y,M.z),u.push(T.x,T.y,T.z)),d[v]=null):E in d||(d[E]={index0:c[b],index1:c[y],normal:lu.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];q0.fromBufferAttribute(a,x),Y0.fromBufferAttribute(a,m),u.push(q0.x,q0.y,q0.z),u.push(Y0.x,Y0.y,Y0.z)}this.setAttribute("position",new $t(u,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ft:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new fe;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ye(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ye(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},va=class extends ci{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ft){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fc=class extends va{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Z0=new F,hu=new Vu,uu=new Vu,du=new Vu,Ns=class extends ci{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new F){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Z0.subVectors(s[0],s[1]).add(s[0]),c=Z0);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Z0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Z0),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),hu.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,x,m),uu.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,x,m),du.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),uu.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),du.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(hu.calc(l),uu.calc(l),du.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function gg(n,t){let e=1-n;return e*e*t}function xg(n,t){return 2*(1-n)*n*t}function yg(n,t){return n*n*t}function na(n,t,e,i){return gg(n,t)+xg(n,e)+yg(n,i)}function vg(n,t){let e=1-n;return e*e*e*t}function _g(n,t){let e=1-n;return 3*e*e*n*t}function bg(n,t){return 3*(1-n)*n*n*t}function Mg(n,t){return n*n*n*t}function ia(n,t,e,i,s){return vg(n,t)+_g(n,e)+bg(n,i)+Mg(n,s)}var pc=class extends ci{constructor(t=new Ft,e=new Ft,i=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ds=class extends ci{constructor(t=new F,e=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ia(t,s.x,r.x,o.x,a.x),ia(t,s.y,r.y,o.y,a.y),ia(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mc=class extends ci{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends ci{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xc=class extends ci{constructor(t=new Ft,e=new Ft,i=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ft){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends ci{constructor(t=new F,e=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new F){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Vf(a,l.x,c.x,h.x,f.x),Vf(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Sg=Object.freeze({__proto__:null,ArcCurve:fc,CatmullRomCurve3:Ns,CubicBezierCurve:pc,CubicBezierCurve3:ds,EllipseCurve:va,LineCurve:mc,LineCurve3:gc,QuadraticBezierCurve:xc,QuadraticBezierCurve3:yr,SplineCurve:yc});var mo=class n extends dc{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},li=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*d-o;for(let y=0;y<c;y++){let _=y*f-r;g.push(_,-b,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let y=b+c*p,_=b+c*(p+1),S=b+1+c*(p+1),M=b+1+c*p;u.push(y,_,M),u.push(_,S,M)}this.setIndex(u),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},_a=class n extends pe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new F,g=new Ft;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*o;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let b=p+m,y=b,_=b+i+1,S=b+i+2,M=b+1;a.push(y,_,M),a.push(_,S,M)}}this.setIndex(a),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ba=class n extends pe{constructor(t=new yr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ft,h=new F,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(u,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),b(),p()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],S=o.binormals[y];for(let M=0;M<=s;M++){let T=M/s*Math.PI*2,E=Math.sin(T),v=-Math.cos(T);l.x=v*_.x+E*S.x,l.y=v*_.y+E*S.y,l.z=v*_.z+E*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let S=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),T=(s+1)*y+_,E=(s+1)*(y-1)+_;g.push(S,M,E),g.push(M,T,E)}}function b(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Sg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ma=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vr=class extends wi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ot(16777215),this.specular=new ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var vc=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_c=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function j0(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var _r=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends _r{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:r=t,a=2*e-i;break;case gu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mu:o=t,l=2*i-e;break;case gu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+b*o[c+S]+y*o[l+S]+_*o[f+S];return r}},Mc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Sc=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=j0(e,this.TimeBufferType),this.values=j0(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:j0(t.times,Array),values:j0(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case J0:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return J0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&wg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===J0,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=nc;var Os=class extends Jn{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=sa;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};wc.prototype.ValueTypeName="color";var Tc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Tc.prototype.ValueTypeName="number";var Ec=class extends _r{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},Sa=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends Jn{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=sa;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Ac.prototype.ValueTypeName="vector";var Cc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Np=new Cc,Rc=class{constructor(t){this.manager=t!==void 0?t:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ta=class extends wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},fu=new fe,Hf=new F,Gf=new F,vu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Gf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gf),e.updateMatrixWorld(),fu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ea=class extends ua{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_u=class extends vu{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new _u}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Aa=class extends pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pc=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Hu="\\[\\]\\.:\\/",Tg=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",Eg="[^"+Hu.replace("\\.","")+"]",Ag=/((?:WC+[\/:])*)/.source.replace("WC",Gu),Cg=/(WCOD+)?/.source.replace("WCOD",Eg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),Ig=new RegExp("^"+Ag+Cg+Rg+Pg+"$"),Lg=["material","materials","bones","map"],bu=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tg,"")}static parseTrackName(t){let e=Ig.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Lg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=bu;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var Wf=new fe,Ca=class{constructor(t,e,i=0,s=1/0){this.ray=new hs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wf),this}intersectObject(t,e=!0,i=[]){return Mu(t,this,i,e),i.sort(Xf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Mu(t[s],this,i,e);return i.sort(Xf),i}};function Xf(n,t){return n.distance-t.distance}function Mu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Mu(r[o],t,e,!0)}}var Ti=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ye(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ra=class extends Oi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Wu(n,t,e,i){let s=Dg(i);switch(e){case Lu:return n*t;case bo:return n*t/s.components*s.byteLength;case Xc:return n*t/s.components*s.byteLength;case Fu:return n*t*2/s.components*s.byteLength;case qc:return n*t*2/s.components*s.byteLength;case Du:return n*t*3/s.components*s.byteLength;case hi:return n*t*4/s.components*s.byteLength;case Yc:return n*t*4/s.components*s.byteLength;case La:case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Jc:return Math.max(n,16)*Math.max(t,8)/4;case Kc:case jc:return Math.max(n,8)*Math.max(t,8)/2;case $c:case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case xl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yl:case vl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _l:case bl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dg(n){switch(n){case Ei:case Cu:return{byteLength:1,components:1};case xo:case Ru:case yo:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case Hi:case Hc:case Ai:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function a1(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ug(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ng=`#ifdef USE_ALPHAHASH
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
#endif`,Og=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wg=`#ifdef USE_BATCHING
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
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,jg=`#ifdef USE_BUMPMAP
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
#endif`,Jg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t4=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e4=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,n4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,i4=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s4=`#if defined( USE_COLOR_ALPHA )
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
#endif`,r4=`#define PI 3.141592653589793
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
} // validated`,o4=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a4=`vec3 transformedNormal = objectNormal;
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
#endif`,c4=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l4=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,h4=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u4=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d4="gl_FragColor = linearToOutputTexel( gl_FragColor );",f4=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p4=`#ifdef USE_ENVMAP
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
#endif`,m4=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,g4=`#ifdef USE_ENVMAP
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
#endif`,x4=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y4=`#ifdef USE_ENVMAP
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
#endif`,v4=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_4=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,b4=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M4=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,S4=`#ifdef USE_GRADIENTMAP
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
}`,w4=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T4=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A4=`uniform bool receiveShadow;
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
#endif`,C4=`#ifdef USE_ENVMAP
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
#endif`,R4=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I4=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L4=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,D4=`PhysicalMaterial material;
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
#endif`,F4=`struct PhysicalMaterial {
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
}`,U4=`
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
#endif`,k4=`#if defined( RE_IndirectDiffuse )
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
#endif`,N4=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O4=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z4=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B4=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V4=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H4=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G4=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W4=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,X4=`#if defined( USE_POINTS_UV )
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
#endif`,q4=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y4=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K4=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z4=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,j4=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J4=`#ifdef USE_MORPHTARGETS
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
#endif`,$4=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q4=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n5=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i5=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s5=`#ifdef USE_NORMALMAP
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
#endif`,r5=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o5=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a5=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c5=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l5=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h5=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u5=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d5=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f5=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p5=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m5=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g5=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y5=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v5=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_5=`float getShadowMask() {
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
}`,b5=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M5=`#ifdef USE_SKINNING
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
#endif`,S5=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w5=`#ifdef USE_SKINNING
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
#endif`,T5=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E5=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A5=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C5=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R5=`#ifdef USE_TRANSMISSION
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
#endif`,P5=`#ifdef USE_TRANSMISSION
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
#endif`,I5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D5=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F5=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U5=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k5=`uniform sampler2D t2D;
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
}`,N5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O5=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V5=`#include <common>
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
}`,H5=`#if DEPTH_PACKING == 3200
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
}`,G5=`#define DISTANCE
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
}`,W5=`#define DISTANCE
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
}`,X5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y5=`uniform float scale;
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
}`,K5=`uniform vec3 diffuse;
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
}`,Z5=`#include <common>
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
}`,j5=`uniform vec3 diffuse;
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
}`,J5=`#define LAMBERT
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
}`,$5=`#define LAMBERT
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
}`,Q5=`#define MATCAP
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
}`,tx=`#define MATCAP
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
}`,ex=`#define NORMAL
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
}`,nx=`#define NORMAL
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
}`,ix=`#define PHONG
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
}`,sx=`#define PHONG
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
}`,rx=`#define STANDARD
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
}`,ox=`#define STANDARD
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
}`,ax=`#define TOON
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
}`,cx=`#define TOON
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
}`,lx=`uniform float size;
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
}`,hx=`uniform vec3 diffuse;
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
}`,ux=`#include <common>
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
}`,dx=`uniform vec3 color;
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
}`,fx=`uniform float rotation;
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
}`,px=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:kg,alphahash_pars_fragment:Ng,alphamap_fragment:Og,alphamap_pars_fragment:zg,alphatest_fragment:Bg,alphatest_pars_fragment:Vg,aomap_fragment:Hg,aomap_pars_fragment:Gg,batching_pars_vertex:Wg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Yg,bsdfs:Kg,iridescence_fragment:Zg,bumpmap_pars_fragment:jg,clipping_planes_fragment:Jg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:Qg,clipping_planes_vertex:t4,color_fragment:e4,color_pars_fragment:n4,color_pars_vertex:i4,color_vertex:s4,common:r4,cube_uv_reflection_fragment:o4,defaultnormal_vertex:a4,displacementmap_pars_vertex:c4,displacementmap_vertex:l4,emissivemap_fragment:h4,emissivemap_pars_fragment:u4,colorspace_fragment:d4,colorspace_pars_fragment:f4,envmap_fragment:p4,envmap_common_pars_fragment:m4,envmap_pars_fragment:g4,envmap_pars_vertex:x4,envmap_physical_pars_fragment:C4,envmap_vertex:y4,fog_vertex:v4,fog_pars_vertex:_4,fog_fragment:b4,fog_pars_fragment:M4,gradientmap_pars_fragment:S4,lightmap_pars_fragment:w4,lights_lambert_fragment:T4,lights_lambert_pars_fragment:E4,lights_pars_begin:A4,lights_toon_fragment:R4,lights_toon_pars_fragment:P4,lights_phong_fragment:I4,lights_phong_pars_fragment:L4,lights_physical_fragment:D4,lights_physical_pars_fragment:F4,lights_fragment_begin:U4,lights_fragment_maps:k4,lights_fragment_end:N4,logdepthbuf_fragment:O4,logdepthbuf_pars_fragment:z4,logdepthbuf_pars_vertex:B4,logdepthbuf_vertex:V4,map_fragment:H4,map_pars_fragment:G4,map_particle_fragment:W4,map_particle_pars_fragment:X4,metalnessmap_fragment:q4,metalnessmap_pars_fragment:Y4,morphinstance_vertex:K4,morphcolor_vertex:Z4,morphnormal_vertex:j4,morphtarget_pars_vertex:J4,morphtarget_vertex:$4,normal_fragment_begin:Q4,normal_fragment_maps:t5,normal_pars_fragment:e5,normal_pars_vertex:n5,normal_vertex:i5,normalmap_pars_fragment:s5,clearcoat_normal_fragment_begin:r5,clearcoat_normal_fragment_maps:o5,clearcoat_pars_fragment:a5,iridescence_pars_fragment:c5,opaque_fragment:l5,packing:h5,premultiplied_alpha_fragment:u5,project_vertex:d5,dithering_fragment:f5,dithering_pars_fragment:p5,roughnessmap_fragment:m5,roughnessmap_pars_fragment:g5,shadowmap_pars_fragment:x5,shadowmap_pars_vertex:y5,shadowmap_vertex:v5,shadowmask_pars_fragment:_5,skinbase_vertex:b5,skinning_pars_vertex:M5,skinning_vertex:S5,skinnormal_vertex:w5,specularmap_fragment:T5,specularmap_pars_fragment:E5,tonemapping_fragment:A5,tonemapping_pars_fragment:C5,transmission_fragment:R5,transmission_pars_fragment:P5,uv_pars_fragment:I5,uv_pars_vertex:L5,uv_vertex:D5,worldpos_vertex:F5,background_vert:U5,background_frag:k5,backgroundCube_vert:N5,backgroundCube_frag:O5,cube_vert:z5,cube_frag:B5,depth_vert:V5,depth_frag:H5,distanceRGBA_vert:G5,distanceRGBA_frag:W5,equirect_vert:X5,equirect_frag:q5,linedashed_vert:Y5,linedashed_frag:K5,meshbasic_vert:Z5,meshbasic_frag:j5,meshlambert_vert:J5,meshlambert_frag:$5,meshmatcap_vert:Q5,meshmatcap_frag:tx,meshnormal_vert:ex,meshnormal_frag:nx,meshphong_vert:ix,meshphong_frag:sx,meshphysical_vert:rx,meshphysical_frag:ox,meshtoon_vert:ax,meshtoon_frag:cx,points_vert:lx,points_frag:hx,shadow_vert:ux,shadow_frag:dx,sprite_vert:fx,sprite_frag:px},Nt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Wi={basic:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ot(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:En([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:En([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:En([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ot(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:En([Nt.points,Nt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:En([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:En([Nt.common,Nt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:En([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:En([Nt.sprite,Nt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:En([Nt.common,Nt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:En([Nt.lights,Nt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Wi.physical={uniforms:En([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Sl={r:0,b:0,g:0},wr=new oi,mx=new fe;function gx(n,t,e,i,s,r,o){let a=new ot(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,S=g(y);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===Pa)?(h===void 0&&(h=new me(new _n(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Sr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),wr.copy(_.backgroundRotation),wr.x*=-1,wr.y*=-1,wr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(wr.y*=-1,wr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(wr)),h.material.toneMapped=Ce.getTransfer(S.colorSpace)!==Oe,(f!==S||d!==S.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new me(new li(2,2),new he({name:"BackgroundMaterial",uniforms:Sr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(S.colorSpace)!==Oe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(f!==S||d!==S.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=S,d=S.version,u=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Sl,Bu(n)),i.buffers.color.setClear(Sl.r,Sl.g,Sl.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:b}}function xx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(w,A,C,R,P){let I=!1,D=f(R,C,A);r!==D&&(r=D,c(r.object)),I=u(w,R,C,P),I&&g(w,R,C,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,_(w,A,C,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,A,C){let R=C.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let I=P[A.id];I===void 0&&(I={},P[A.id]=I);let D=I[R];return D===void 0&&(D=d(l()),I[R]=D),D}function d(w){let A=[],C=[],R=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:w,attributes:{},index:null}}function u(w,A,C,R){let P=r.attributes,I=A.attributes,D=0,z=C.getAttributes();for(let N in z)if(z[N].location>=0){let k=P[N],H=I[N];if(H===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(H=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(H=w.instanceColor)),k===void 0||k.attribute!==H||H&&k.data!==H.data)return!0;D++}return r.attributesNum!==D||r.index!==R}function g(w,A,C,R){let P={},I=A.attributes,D=0,z=C.getAttributes();for(let N in z)if(z[N].location>=0){let k=I[N];k===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(k=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(k=w.instanceColor));let H={};H.attribute=k,k&&k.data&&(H.data=k.data),P[N]=H,D++}r.attributes=P,r.attributesNum=D,r.index=R}function x(){let w=r.newAttributes;for(let A=0,C=w.length;A<C;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[w]=1,R[w]===0&&(n.enableVertexAttribArray(w),R[w]=1),P[w]!==A&&(n.vertexAttribDivisor(w,A),P[w]=A)}function b(){let w=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==w[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function y(w,A,C,R,P,I,D){D===!0?n.vertexAttribIPointer(w,A,C,P,I):n.vertexAttribPointer(w,A,C,R,P,I)}function _(w,A,C,R){x();let P=R.attributes,I=C.getAttributes(),D=A.defaultAttributeValues;for(let z in I){let N=I[z];if(N.location>=0){let O=P[z];if(O===void 0&&(z==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),z==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let k=O.normalized,H=O.itemSize,j=t.get(O);if(j===void 0)continue;let J=j.buffer,ft=j.type,et=j.bytesPerElement,q=ft===n.INT||ft===n.UNSIGNED_INT||O.gpuType===Hc;if(O.isInterleavedBufferAttribute){let nt=O.data,ht=nt.stride,At=O.offset;if(nt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<N.locationSize;Mt++)p(N.location+Mt,nt.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<N.locationSize;Mt++)m(N.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Mt=0;Mt<N.locationSize;Mt++)y(N.location+Mt,H/N.locationSize,ft,k,ht*et,(At+H/N.locationSize*Mt)*et,q)}else{if(O.isInstancedBufferAttribute){for(let nt=0;nt<N.locationSize;nt++)p(N.location+nt,O.meshPerAttribute);w.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let nt=0;nt<N.locationSize;nt++)m(N.location+nt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let nt=0;nt<N.locationSize;nt++)y(N.location+nt,H/N.locationSize,ft,k,H*et,H/N.locationSize*nt*et,q)}}else if(D!==void 0){let k=D[z];if(k!==void 0)switch(k.length){case 2:n.vertexAttrib2fv(N.location,k);break;case 3:n.vertexAttrib3fv(N.location,k);break;case 4:n.vertexAttrib4fv(N.location,k);break;default:n.vertexAttrib1fv(N.location,k)}}}}b()}function S(){E();for(let w in i){let A=i[w];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[w.id]}function T(w){for(let A in i){let C=i[A];if(C[w.id]===void 0)continue;let R=C[w.id];for(let P in R)h(R[P].object),delete R[P];delete C[w.id]}}function E(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function yx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==hi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===yo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ei&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ai&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:M}}function _x(n){let t=this,e=null,i=0,s=!1,r=!1,o=new si,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,y=b*4,_=p.clippingState||null;l.value=_,_=h(g,d,y,u);for(let S=0;S!==y;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=u+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=u;y!==x;++y,_+=4)o.copy(f[y]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function bx(n){let t=new WeakMap;function e(o,a){return a===zc?o.mapping=br:a===Bc&&(o.mapping=Mr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zc||a===Bc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new cc(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var So=4,Op=[.125,.215,.35,.446,.526,.582],Ar=20,Xu=new Ea,zp=new ot,qu=null,Yu=0,Ku=0,Zu=!1,Er=(1+Math.sqrt(5))/2,Mo=1/Er,Bp=[new F(-Er,Mo,0),new F(Er,Mo,0),new F(-Mo,0,Er),new F(Mo,0,Er),new F(0,Er,-Mo),new F(0,Er,Mo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Mx=new F,El=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Mx}=r;qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qu,Yu,Ku),this._renderer.xr.enabled=Zu,t.scissorTest=!1,wl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===br||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:jn,minFilter:jn,generateMipmaps:!1,type:yo,format:hi,colorSpace:dr,depthBuffer:!1},s=Vp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=wx(r,t,e)}return s}_compileMaterial(t){let e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Xu)}_sceneToCubeUV(t,e,i,s,r){let l=new pn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(zp),f.toneMapping=ps,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new zi({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),m=new me(new _n,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(zp),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let S=this._cubeSize;wl(s,_*S,y>2?S:0,S,S),f.setRenderTarget(s),p&&f.render(m,l),f.render(t,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===br||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;wl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Bp[(s-r-1)%Bp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new me(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ar-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ar;m>Ar&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ar}`);let p=[],b=0;for(let T=0;T<Ar;++T){let E=T/x,v=Math.exp(-E*E/2);p.push(v),T===0?b+=v:T<m&&(b+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let _=this._sizeLods[s],S=3*_*(s>y-So?s-y+So:0),M=4*(this._cubeSize-_);wl(e,S,M,3*_,2*_),l.setRenderTarget(e),l.render(f,Xu)}};function Sx(n){let t=[],e=[],i=[],s=n,r=n-So+1+Op.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-So?l=Op[o-n+So-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*u),y=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let M=0;M<u;M++){let T=M%3*2/3-1,E=M>2?0:-1,v=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];b.set(v,x*g*M),y.set(d,m*g*M);let w=[M,M,M,M,M,M];_.set(w,p*g*M)}let S=new pe;S.setAttribute("position",new vn(b,x)),S.setAttribute("uv",new vn(y,m)),S.setAttribute("faceIndex",new vn(_,p)),t.push(S),s>So&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vp(n,t,e){let i=new mn(n,t,e);return i.texture.mapping=Pa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wx(n,t,e){let i=new Float32Array(Ar),s=new F(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:Ar,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rd(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Hp(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function Gp(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function Tx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===zc||l===Bc,h=l===br||l===Mr;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new El(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new El(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ex(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&co("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ax(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let b=u.array;x=u.version;for(let y=0,_=b.length;y<_;y+=3){let S=b[y+0],M=b[y+1],T=b[y+2];d.push(S,M,M,T,T,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let S=y+0,M=y+1,T=y+2;d.push(S,M,M,T,T,S)}}else return;let m=new(zu(d)?ha:la)(d,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Cx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*o),e.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*o,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=u[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Rx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Px(n,t,e){let i=new WeakMap,s=new Xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;u===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*S*4*f),T=new ca(M,_,S,f);T.type=Ai,T.needsUpdate=!0;let E=y*4;for(let w=0;w<f;w++){let A=m[w],C=p[w],R=b[w],P=_*S*4*w;for(let I=0;I<A.count;I++){let D=I*E;u===!0&&(s.fromBufferAttribute(A,I),M[P+D+0]=s.x,M[P+D+1]=s.y,M[P+D+2]=s.z,M[P+D+3]=0),g===!0&&(s.fromBufferAttribute(C,I),M[P+D+4]=s.x,M[P+D+5]=s.y,M[P+D+6]=s.z,M[P+D+7]=0),x===!0&&(s.fromBufferAttribute(R,I),M[P+D+8]=s.x,M[P+D+9]=s.y,M[P+D+10]=s.z,M[P+D+11]=R.itemSize===4?s.w:1)}}d={count:f,texture:T,size:new Ft(_,S)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ix(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var c1=new Dn,Wp=new xr(1,1),l1=new ca,h1=new oc,u1=new da,Xp=[],qp=[],Yp=new Float32Array(16),Kp=new Float32Array(9),Zp=new Float32Array(4);function To(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xp[s];if(r===void 0&&(r=new Float32Array(s),Xp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cl(n,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function Fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function kx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),ln(e,i)}}function Nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;Kp.set(i),n.uniformMatrix3fv(this.addr,!1,Kp),ln(e,i)}}function Ox(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;Yp.set(i),n.uniformMatrix4fv(this.addr,!1,Yp),ln(e,i)}}function zx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function Hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function Gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function Xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function Yx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wp.compareFunction=Uu,r=Wp):r=c1,e.setTexture2D(t||r,s)}function Kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||h1,s)}function Zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||u1,s)}function jx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||l1,s)}function Jx(n){switch(n){case 5126:return Lx;case 35664:return Dx;case 35665:return Fx;case 35666:return Ux;case 35674:return kx;case 35675:return Nx;case 35676:return Ox;case 5124:case 35670:return zx;case 35667:case 35671:return Bx;case 35668:case 35672:return Vx;case 35669:case 35673:return Hx;case 5125:return Gx;case 36294:return Wx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Zx;case 36289:case 36303:case 36311:case 36292:return jx}}function $x(n,t){n.uniform1fv(this.addr,t)}function Qx(n,t){let e=To(t,this.size,2);n.uniform2fv(this.addr,e)}function t6(n,t){let e=To(t,this.size,3);n.uniform3fv(this.addr,e)}function e6(n,t){let e=To(t,this.size,4);n.uniform4fv(this.addr,e)}function n6(n,t){let e=To(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function i6(n,t){let e=To(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function s6(n,t){let e=To(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function r6(n,t){n.uniform1iv(this.addr,t)}function o6(n,t){n.uniform2iv(this.addr,t)}function a6(n,t){n.uniform3iv(this.addr,t)}function c6(n,t){n.uniform4iv(this.addr,t)}function l6(n,t){n.uniform1uiv(this.addr,t)}function h6(n,t){n.uniform2uiv(this.addr,t)}function u6(n,t){n.uniform3uiv(this.addr,t)}function d6(n,t){n.uniform4uiv(this.addr,t)}function f6(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||c1,r[o])}function p6(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||h1,r[o])}function m6(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||u1,r[o])}function g6(n,t,e){let i=this.cache,s=t.length,r=Cl(e,s);cn(i,r)||(n.uniform1iv(this.addr,r),ln(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||l1,r[o])}function x6(n){switch(n){case 5126:return $x;case 35664:return Qx;case 35665:return t6;case 35666:return e6;case 35674:return n6;case 35675:return i6;case 35676:return s6;case 5124:case 35670:return r6;case 35667:case 35671:return o6;case 35668:case 35672:return a6;case 35669:case 35673:return c6;case 5125:return l6;case 36294:return h6;case 36295:return u6;case 36296:return d6;case 35678:case 36198:case 36298:case 36306:case 35682:return f6;case 35679:case 36299:case 36307:return p6;case 35680:case 36300:case 36308:case 36293:return m6;case 36289:case 36303:case 36311:case 36292:return g6}}var Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jx(e.type)}},$u=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x6(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function y6(n,t,e){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),o=ju.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jp(e,c===void 0?new Ju(a,n,t):new $u(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Qu(a),jp(e,f)),e=f}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);y6(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v6=37297,_6=0;function b6(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var $p=new ce;function M6(n){Ce._getMatrix($p,Ce.workingColorSpace,n);let t=`mat3( ${$p.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case ra:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+b6(n.getShaderSource(t),a)}else return r}function S6(n,t){let e=M6(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function w6(n,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case xp:e="Cineon";break;case yp:e="ACESFilmic";break;case _p:e="AgX";break;case bp:e="Neutral";break;case vp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tl=new F;function T6(){Ce.getLuminanceCoefficients(Tl);let n=Tl.x.toFixed(4),t=Tl.y.toFixed(4),e=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E6(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function A6(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function C6(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ka(n){return n!==""}function t1(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function e1(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R6=/^[ \t]*#include +<([\w\d./]+)>/gm;function td(n){return n.replace(R6,I6)}var P6=new Map;function I6(n,t){let e=_e[t];if(e===void 0){let i=P6.get(t);if(i!==void 0)e=_e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return td(e)}var L6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n1(n){return n.replace(L6,D6)}function D6(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i1(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function F6(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Kf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function U6(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case br:case Mr:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function k6(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Mr&&(t="ENVMAP_MODE_REFRACTION"),t}function N6(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function O6(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function z6(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=F6(e),c=U6(e),h=k6(e),f=N6(e),d=O6(e),u=E6(e),g=A6(r),x=s.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(m=[i1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[i1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ps?"#define TONE_MAPPING":"",e.toneMapping!==ps?_e.tonemapping_pars_fragment:"",e.toneMapping!==ps?w6("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,S6("linearToOutputTexel",e.outputColorSpace),T6(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ka).join(`
`)),o=td(o),o=t1(o,e),o=e1(o,e),a=td(a),a=t1(a,e),a=e1(a,e),o=n1(o),a=n1(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+m+o,_=b+p+a,S=Jp(s,s.VERTEX_SHADER,y),M=Jp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(S)||"",P=s.getShaderInfoLog(M)||"",I=C.trim(),D=R.trim(),z=P.trim(),N=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,M);else{let k=Qp(s,S,"vertex"),H=Qp(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+k+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||z==="")&&(O=!1);O&&(A.diagnostics={runnable:N,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(S),s.deleteShader(M),E=new wo(s,x),v=C6(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,v6)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_6++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=M,this}var B6=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nd(t),e.set(t,i)),i}},nd=class{constructor(t){this.id=B6++,this.code=t,this.usedTimes=0}};function V6(n,t,e,i,s,r,o){let a=new ho,l=new ed,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,w,A,C,R){let P=C.fog,I=R.geometry,D=v.isMeshStandardMaterial?C.environment:null,z=(v.isMeshStandardMaterial?e:t).get(v.envMap||D),N=z&&z.mapping===Pa?z.image.height:null,O=g[v.type];v.precision!==null&&(u=s.getMaxPrecision(v.precision),u!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));let k=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,H=k!==void 0?k.length:0,j=0;I.morphAttributes.position!==void 0&&(j=1),I.morphAttributes.normal!==void 0&&(j=2),I.morphAttributes.color!==void 0&&(j=3);let J,ft,et,q;if(O){let tt=Wi[O];J=tt.vertexShader,ft=tt.fragmentShader}else J=v.vertexShader,ft=v.fragmentShader,l.update(v),et=l.getVertexShaderID(v),q=l.getFragmentShaderID(v);let nt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),At=R.isInstancedMesh===!0,Mt=R.isBatchedMesh===!0,Rt=!!v.map,Yt=!!v.matcap,V=!!z,te=!!v.aoMap,Y=!!v.lightMap,Q=!!v.bumpMap,at=!!v.normalMap,pt=!!v.displacementMap,mt=!!v.emissiveMap,Ct=!!v.metalnessMap,ue=!!v.roughnessMap,oe=v.anisotropy>0,B=v.clearcoat>0,L=v.dispersion>0,Z=v.iridescence>0,rt=v.sheen>0,dt=v.transmission>0,ct=oe&&!!v.anisotropyMap,Wt=B&&!!v.clearcoatMap,yt=B&&!!v.clearcoatNormalMap,Ut=B&&!!v.clearcoatRoughnessMap,Zt=Z&&!!v.iridescenceMap,vt=Z&&!!v.iridescenceThicknessMap,kt=rt&&!!v.sheenColorMap,Ot=rt&&!!v.sheenRoughnessMap,Xt=!!v.specularMap,Pt=!!v.specularColorMap,ie=!!v.specularIntensityMap,W=dt&&!!v.transmissionMap,Et=dt&&!!v.thicknessMap,It=!!v.gradientMap,Kt=!!v.alphaMap,St=v.alphaTest>0,gt=!!v.alphaHash,Ht=!!v.extensions,le=ps;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(le=n.toneMapping);let Be={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:J,fragmentShader:ft,defines:v.defines,customVertexShaderID:et,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&R._colorsTexture!==null,instancing:At,instancingColor:At&&R.instanceColor!==null,instancingMorph:At&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:dr,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:Yt,envMap:V,envMapMode:V&&z.mapping,envMapCubeUVHeight:N,aoMap:te,lightMap:Y,bumpMap:Q,normalMap:at,displacementMap:d&&pt,emissiveMap:mt,normalMapObjectSpace:at&&v.normalMapType===Tp,normalMapTangentSpace:at&&v.normalMapType===Ml,metalnessMap:Ct,roughnessMap:ue,anisotropy:oe,anisotropyMap:ct,clearcoat:B,clearcoatMap:Wt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ut,dispersion:L,iridescence:Z,iridescenceMap:Zt,iridescenceThicknessMap:vt,sheen:rt,sheenColorMap:kt,sheenRoughnessMap:Ot,specularMap:Xt,specularColorMap:Pt,specularIntensityMap:ie,transmission:dt,transmissionMap:W,thicknessMap:Et,gradientMap:It,opaque:v.transparent===!1&&v.blending===hr&&v.alphaToCoverage===!1,alphaMap:Kt,alphaTest:St,alphaHash:gt,combine:v.combine,mapUv:Rt&&x(v.map.channel),aoMapUv:te&&x(v.aoMap.channel),lightMapUv:Y&&x(v.lightMap.channel),bumpMapUv:Q&&x(v.bumpMap.channel),normalMapUv:at&&x(v.normalMap.channel),displacementMapUv:pt&&x(v.displacementMap.channel),emissiveMapUv:mt&&x(v.emissiveMap.channel),metalnessMapUv:Ct&&x(v.metalnessMap.channel),roughnessMapUv:ue&&x(v.roughnessMap.channel),anisotropyMapUv:ct&&x(v.anisotropyMap.channel),clearcoatMapUv:Wt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&x(v.sheenRoughnessMap.channel),specularMapUv:Xt&&x(v.specularMap.channel),specularColorMapUv:Pt&&x(v.specularColorMap.channel),specularIntensityMapUv:ie&&x(v.specularIntensityMap.channel),transmissionMapUv:W&&x(v.transmissionMap.channel),thicknessMapUv:Et&&x(v.thicknessMap.channel),alphaMapUv:Kt&&x(v.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(at||oe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(Rt||Kt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:j,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&Ce.getTransfer(v.map.colorSpace)===Oe,decodeVideoTextureEmissive:mt&&v.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(v.emissiveMap.colorSpace)===Oe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Hn,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ht&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&v.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)w.push(A),w.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(b(w,v),y(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function b(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function y(v,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let w=g[v.type],A;if(w){let C=Wi[w];A=kp.clone(C.uniforms)}else A=v.uniforms;return A}function S(v,w){let A;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===w){A=P,++A.usedTimes;break}}return A===void 0&&(A=new z6(n,w,v,r),h.push(A)),A}function M(v){if(--v.usedTimes===0){let w=h.indexOf(v);h[w]=h[h.length-1],h.pop(),v.destroy()}}function T(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function H6(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function G6(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function s1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function r1(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,g,x,m){let p=o(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||G6),i.length>1&&i.sort(d||s1),s.length>1&&s.sort(d||s1)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function W6(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new r1,n.set(i,[o])):s>=r.length?(o=new r1,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function X6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ot};break;case"SpotLight":e={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function q6(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Y6=0;function K6(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Z6(n){let t=new X6,e=q6(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new fe,o=new fe;function a(c){let h=0,f=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,b=0,y=0,_=0,S=0,M=0,T=0;c.sort(K6);for(let v=0,w=c.length;v<w;v++){let A=c[v],C=A.color,R=A.intensity,P=A.distance,I=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,f+=C.g*R,d+=C.b*R;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],R);T++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,N=e.get(A);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=I,i.directionalShadowMatrix[u]=A.shadow.matrix,b++}i.directional[u]=D,u++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(C).multiplyScalar(R),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[x]=D;let z=A.shadow;if(A.map&&(i.spotLightMap[S]=A.map,S++,z.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[x]=z.matrix,A.castShadow){let N=e.get(A);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=I,_++}x++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(C).multiplyScalar(R),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=D,m++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let z=A.shadow,N=e.get(A);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=D,g++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(R),D.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Nt.LTC_FLOAT_1,i.rectAreaLTC2=Nt.LTC_FLOAT_2):(i.rectAreaLTC1=Nt.LTC_HALF_1,i.rectAreaLTC2=Nt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let E=i.hash;(E.directionalLength!==u||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+S-M,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,E.directionalLength=u,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=T,i.version=Y6++)}function l(c,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=i.spot[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function o1(n){let t=new Z6(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function j6(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new o1(n),t.set(s,[a])):r>=o.length?(a=new o1(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var J6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$6=`uniform sampler2D shadow_pass;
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
}`;function Q6(n,t,e){let i=new ks,s=new Ft,r=new Ft,o=new Xe,a=new vc({depthPacking:wp}),l=new _c,c={},h=e.maxTextureSize,f={[ls]:Fn,[Fn]:ls,[Hn]:Hn},d=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:J6,fragmentShader:$6}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new pe;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let p=this.type;this.render=function(M,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let v=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(fs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==Bi&&this.type===Bi,P=p===Bi&&this.type!==Bi;for(let I=0,D=M.length;I<D;I++){let z=M[I],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();if(s.multiply(O),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,N.mapSize.y=r.y)),N.map===null||R===!0||P===!0){let H=this.type!==Bi?{minFilter:Vn,magFilter:Vn}:{};N.map!==null&&N.map.dispose(),N.map=new mn(s.x,s.y,H),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let k=N.getViewportCount();for(let H=0;H<k;H++){let j=N.getViewport(H);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),C.viewport(o),N.updateMatrices(z,H),i=N.getFrustum(),_(T,E,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===Bi&&b(N,E),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,w,A)};function b(M,T){let E=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new mn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,E,u,x,null)}function y(M,T,E,v){let w=null,A=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=E.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=w.uuid,R=T.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let I=P[R];I===void 0&&(I=w.clone(),P[R]=I,T.addEventListener("dispose",S)),w=I}if(w.visible=T.visible,w.wireframe=T.wireframe,v===Bi?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:f[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=E}return w}function _(M,T,E,v,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===Bi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let R=t.update(M),P=M.material;if(Array.isArray(P)){let I=R.groups;for(let D=0,z=I.length;D<z;D++){let N=I[D],O=P[N.materialIndex];if(O&&O.visible){let k=y(M,O,v,w);M.onBeforeShadow(n,M,T,E,R,k,N),n.renderBufferDirect(E,null,R,k,M,N),M.onAfterShadow(n,M,T,E,R,k,N)}}}else if(P.visible){let I=y(M,P,v,w);M.onBeforeShadow(n,M,T,E,R,I,null),n.renderBufferDirect(E,null,R,I,M,null),M.onAfterShadow(n,M,T,E,R,I,null)}}let C=M.children;for(let R=0,P=C.length;R<P;R++)_(C[R],T,E,v,w)}function S(M){M.target.removeEventListener("dispose",S);for(let E in c){let v=c[E],w=M.target.uuid;w in v&&(v[w].dispose(),delete v[w])}}}var ty={[Ic]:Lc,[Dc]:kc,[Fc]:Nc,[ur]:Uc,[Lc]:Ic,[kc]:Dc,[Nc]:Fc,[Uc]:ur};function ey(n,t){function e(){let W=!1,Et=new Xe,It=null,Kt=new Xe(0,0,0,0);return{setMask:function(St){It!==St&&!W&&(n.colorMask(St,St,St,St),It=St)},setLocked:function(St){W=St},setClear:function(St,gt,Ht,le,Be){Be===!0&&(St*=le,gt*=le,Ht*=le),Et.set(St,gt,Ht,le),Kt.equals(Et)===!1&&(n.clearColor(St,gt,Ht,le),Kt.copy(Et))},reset:function(){W=!1,It=null,Kt.set(-1,0,0,0)}}}function i(){let W=!1,Et=!1,It=null,Kt=null,St=null;return{setReversed:function(gt){if(Et!==gt){let Ht=t.get("EXT_clip_control");gt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Et=gt;let le=St;St=null,this.setClear(le)}},getReversed:function(){return Et},setTest:function(gt){gt?nt(n.DEPTH_TEST):ht(n.DEPTH_TEST)},setMask:function(gt){It!==gt&&!W&&(n.depthMask(gt),It=gt)},setFunc:function(gt){if(Et&&(gt=ty[gt]),Kt!==gt){switch(gt){case Ic:n.depthFunc(n.NEVER);break;case Lc:n.depthFunc(n.ALWAYS);break;case Dc:n.depthFunc(n.LESS);break;case ur:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Uc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Nc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Kt=gt}},setLocked:function(gt){W=gt},setClear:function(gt){St!==gt&&(Et&&(gt=1-gt),n.clearDepth(gt),St=gt)},reset:function(){W=!1,It=null,Kt=null,St=null,Et=!1}}}function s(){let W=!1,Et=null,It=null,Kt=null,St=null,gt=null,Ht=null,le=null,Be=null;return{setTest:function(tt){W||(tt?nt(n.STENCIL_TEST):ht(n.STENCIL_TEST))},setMask:function(tt){Et!==tt&&!W&&(n.stencilMask(tt),Et=tt)},setFunc:function(tt,jt,Jt){(It!==tt||Kt!==jt||St!==Jt)&&(n.stencilFunc(tt,jt,Jt),It=tt,Kt=jt,St=Jt)},setOp:function(tt,jt,Jt){(gt!==tt||Ht!==jt||le!==Jt)&&(n.stencilOp(tt,jt,Jt),gt=tt,Ht=jt,le=Jt)},setLocked:function(tt){W=tt},setClear:function(tt){Be!==tt&&(n.clearStencil(tt),Be=tt)},reset:function(){W=!1,Et=null,It=null,Kt=null,St=null,gt=null,Ht=null,le=null,Be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,b=null,y=null,_=null,S=null,M=null,T=new ot(0,0,0),E=0,v=!1,w=null,A=null,C=null,R=null,P=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=z>=2);let O=null,k={},H=n.getParameter(n.SCISSOR_BOX),j=n.getParameter(n.VIEWPORT),J=new Xe().fromArray(H),ft=new Xe().fromArray(j);function et(W,Et,It,Kt){let St=new Uint8Array(4),gt=n.createTexture();n.bindTexture(W,gt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<It;Ht++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Et,0,n.RGBA,1,1,Kt,0,n.RGBA,n.UNSIGNED_BYTE,St):n.texImage2D(Et+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,St);return gt}let q={};q[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(ur),Q(!1),at(Su),nt(n.CULL_FACE),te(fs);function nt(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function ht(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function At(W,Et){return f[W]!==Et?(n.bindFramebuffer(W,Et),f[W]=Et,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Et),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Et),!0):!1}function Mt(W,Et){let It=u,Kt=!1;if(W){It=d.get(Et),It===void 0&&(It=[],d.set(Et,It));let St=W.textures;if(It.length!==St.length||It[0]!==n.COLOR_ATTACHMENT0){for(let gt=0,Ht=St.length;gt<Ht;gt++)It[gt]=n.COLOR_ATTACHMENT0+gt;It.length=St.length,Kt=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,Kt=!0);Kt&&n.drawBuffers(It)}function Rt(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let Yt={[Fs]:n.FUNC_ADD,[jf]:n.FUNC_SUBTRACT,[Jf]:n.FUNC_REVERSE_SUBTRACT};Yt[$f]=n.MIN,Yt[Qf]=n.MAX;let V={[tp]:n.ZERO,[ep]:n.ONE,[np]:n.SRC_COLOR,[$0]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[sp]:n.DST_ALPHA,[ip]:n.ONE_MINUS_SRC_COLOR,[Q0]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[dp]:n.ONE_MINUS_CONSTANT_ALPHA};function te(W,Et,It,Kt,St,gt,Ht,le,Be,tt){if(W===fs){x===!0&&(ht(n.BLEND),x=!1);return}if(x===!1&&(nt(n.BLEND),x=!0),W!==Zf){if(W!==m||tt!==v){if((p!==Fs||_!==Fs)&&(n.blendEquation(n.FUNC_ADD),p=Fs,_=Fs),tt)switch(W){case hr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFunc(n.ONE,n.ONE);break;case Tu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case hr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $n:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}b=null,y=null,S=null,M=null,T.set(0,0,0),E=0,m=W,v=tt}return}St=St||Et,gt=gt||It,Ht=Ht||Kt,(Et!==p||St!==_)&&(n.blendEquationSeparate(Yt[Et],Yt[St]),p=Et,_=St),(It!==b||Kt!==y||gt!==S||Ht!==M)&&(n.blendFuncSeparate(V[It],V[Kt],V[gt],V[Ht]),b=It,y=Kt,S=gt,M=Ht),(le.equals(T)===!1||Be!==E)&&(n.blendColor(le.r,le.g,le.b,Be),T.copy(le),E=Be),m=W,v=!1}function Y(W,Et){W.side===Hn?ht(n.CULL_FACE):nt(n.CULL_FACE);let It=W.side===Fn;Et&&(It=!It),Q(It),W.blending===hr&&W.transparent===!1?te(fs):te(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let Kt=W.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),mt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(W){w!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),w=W)}function at(W){W!==qf?(nt(n.CULL_FACE),W!==A&&(W===Su?n.cullFace(n.BACK):W===Yf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ht(n.CULL_FACE),A=W}function pt(W){W!==C&&(D&&n.lineWidth(W),C=W)}function mt(W,Et,It){W?(nt(n.POLYGON_OFFSET_FILL),(R!==Et||P!==It)&&(n.polygonOffset(Et,It),R=Et,P=It)):ht(n.POLYGON_OFFSET_FILL)}function Ct(W){W?nt(n.SCISSOR_TEST):ht(n.SCISSOR_TEST)}function ue(W){W===void 0&&(W=n.TEXTURE0+I-1),O!==W&&(n.activeTexture(W),O=W)}function oe(W,Et,It){It===void 0&&(O===null?It=n.TEXTURE0+I-1:It=O);let Kt=k[It];Kt===void 0&&(Kt={type:void 0,texture:void 0},k[It]=Kt),(Kt.type!==W||Kt.texture!==Et)&&(O!==It&&(n.activeTexture(It),O=It),n.bindTexture(W,Et||q[W]),Kt.type=W,Kt.texture=Et)}function B(){let W=k[O];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function L(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Z(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Wt(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ut(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Zt(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function vt(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function kt(W){J.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),J.copy(W))}function Ot(W){ft.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),ft.copy(W))}function Xt(W,Et){let It=c.get(Et);It===void 0&&(It=new WeakMap,c.set(Et,It));let Kt=It.get(W);Kt===void 0&&(Kt=n.getUniformBlockIndex(Et,W.name),It.set(W,Kt))}function Pt(W,Et){let Kt=c.get(Et).get(W);l.get(Et)!==Kt&&(n.uniformBlockBinding(Et,Kt,W.__bindingPointIndex),l.set(Et,Kt))}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,k={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,b=null,y=null,_=null,S=null,M=null,T=new ot(0,0,0),E=0,v=!1,w=null,A=null,C=null,R=null,P=null,J.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:ht,bindFramebuffer:At,drawBuffers:Mt,useProgram:Rt,setBlending:te,setMaterial:Y,setFlipSided:Q,setCullFace:at,setLineWidth:pt,setPolygonOffset:mt,setScissorTest:Ct,activeTexture:ue,bindTexture:oe,unbindTexture:B,compressedTexImage2D:L,compressedTexImage3D:Z,texImage2D:Zt,texImage3D:vt,updateUBOMapping:Xt,uniformBlockBinding:Pt,texStorage2D:yt,texStorage3D:Ut,texSubImage2D:rt,texSubImage3D:dt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Wt,scissor:kt,viewport:Ot,reset:ie}}function ny(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,L){return u?new OffscreenCanvas(B,L):aa("canvas")}function x(B,L,Z){let rt=1,dt=oe(B);if((dt.width>Z||dt.height>Z)&&(rt=Z/Math.max(dt.width,dt.height)),rt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ct=Math.floor(rt*dt.width),Wt=Math.floor(rt*dt.height);f===void 0&&(f=g(ct,Wt));let yt=L?g(ct,Wt):f;return yt.width=ct,yt.height=Wt,yt.getContext("2d").drawImage(B,0,0,ct,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ct+"x"+Wt+")."),yt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){n.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(B,L,Z,rt,dt=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ct=L;if(L===n.RED&&(Z===n.FLOAT&&(ct=n.R32F),Z===n.HALF_FLOAT&&(ct=n.R16F),Z===n.UNSIGNED_BYTE&&(ct=n.R8)),L===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.R8UI),Z===n.UNSIGNED_SHORT&&(ct=n.R16UI),Z===n.UNSIGNED_INT&&(ct=n.R32UI),Z===n.BYTE&&(ct=n.R8I),Z===n.SHORT&&(ct=n.R16I),Z===n.INT&&(ct=n.R32I)),L===n.RG&&(Z===n.FLOAT&&(ct=n.RG32F),Z===n.HALF_FLOAT&&(ct=n.RG16F),Z===n.UNSIGNED_BYTE&&(ct=n.RG8)),L===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RG16UI),Z===n.UNSIGNED_INT&&(ct=n.RG32UI),Z===n.BYTE&&(ct=n.RG8I),Z===n.SHORT&&(ct=n.RG16I),Z===n.INT&&(ct=n.RG32I)),L===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RGB16UI),Z===n.UNSIGNED_INT&&(ct=n.RGB32UI),Z===n.BYTE&&(ct=n.RGB8I),Z===n.SHORT&&(ct=n.RGB16I),Z===n.INT&&(ct=n.RGB32I)),L===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ct=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ct=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ct=n.RGBA32UI),Z===n.BYTE&&(ct=n.RGBA8I),Z===n.SHORT&&(ct=n.RGBA16I),Z===n.INT&&(ct=n.RGBA32I)),L===n.RGB&&(Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ct=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ct=n.R11F_G11F_B10F)),L===n.RGBA){let Wt=dt?ra:Ce.getTransfer(rt);Z===n.FLOAT&&(ct=n.RGBA32F),Z===n.HALF_FLOAT&&(ct=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ct=Wt===Oe?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ct=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ct=n.RGB5_A1)}return(ct===n.R16F||ct===n.R32F||ct===n.RG16F||ct===n.RG32F||ct===n.RGBA16F||ct===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(B,L){let Z;return B?L===null||L===Hi||L===vo?Z=n.DEPTH24_STENCIL8:L===Ai?Z=n.DEPTH32F_STENCIL8:L===xo&&(Z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Hi||L===vo?Z=n.DEPTH_COMPONENT24:L===Ai?Z=n.DEPTH_COMPONENT32F:L===xo&&(Z=n.DEPTH_COMPONENT16),Z}function S(B,L){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Vn&&B.minFilter!==jn?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function M(B){let L=B.target;L.removeEventListener("dispose",M),E(L),L.isVideoTexture&&h.delete(L)}function T(B){let L=B.target;L.removeEventListener("dispose",T),w(L)}function E(B){let L=i.get(B);if(L.__webglInit===void 0)return;let Z=B.source,rt=d.get(Z);if(rt){let dt=rt[L.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&v(B),Object.keys(rt).length===0&&d.delete(Z)}i.remove(B)}function v(B){let L=i.get(B);n.deleteTexture(L.__webglTexture);let Z=B.source,rt=d.get(Z);delete rt[L.__cacheKey],o.memory.textures--}function w(B){let L=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(L.__webglFramebuffer[rt]))for(let dt=0;dt<L.__webglFramebuffer[rt].length;dt++)n.deleteFramebuffer(L.__webglFramebuffer[rt][dt]);else n.deleteFramebuffer(L.__webglFramebuffer[rt]);L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer[rt])}else{if(Array.isArray(L.__webglFramebuffer))for(let rt=0;rt<L.__webglFramebuffer.length;rt++)n.deleteFramebuffer(L.__webglFramebuffer[rt]);else n.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&n.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&n.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let rt=0;rt<L.__webglColorRenderbuffer.length;rt++)L.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(L.__webglColorRenderbuffer[rt]);L.__webglDepthRenderbuffer&&n.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let Z=B.textures;for(let rt=0,dt=Z.length;rt<dt;rt++){let ct=i.get(Z[rt]);ct.__webglTexture&&(n.deleteTexture(ct.__webglTexture),o.memory.textures--),i.remove(Z[rt])}i.remove(B)}let A=0;function C(){A=0}function R(){let B=A;return B>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+s.maxTextures),A+=1,B}function P(B){let L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function I(B,L){let Z=i.get(B);if(B.isVideoTexture&&Ct(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){let rt=B.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,B,L);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+L)}function D(B,L){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){q(Z,B,L);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+L)}function z(B,L){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){q(Z,B,L);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+L)}function N(B,L){let Z=i.get(B);if(B.version>0&&Z.__version!==B.version){nt(Z,B,L);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+L)}let O={[tc]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},k={[Vn]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[jn]:n.LINEAR,[Vc]:n.LINEAR_MIPMAP_NEAREST,[Vi]:n.LINEAR_MIPMAP_LINEAR},H={[Ep]:n.NEVER,[Lp]:n.ALWAYS,[Ap]:n.LESS,[Uu]:n.LEQUAL,[Cp]:n.EQUAL,[Ip]:n.GEQUAL,[Rp]:n.GREATER,[Pp]:n.NOTEQUAL};function j(B,L){if(L.type===Ai&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===jn||L.magFilter===Vc||L.magFilter===Ia||L.magFilter===Vi||L.minFilter===jn||L.minFilter===Vc||L.minFilter===Ia||L.minFilter===Vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,O[L.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,O[L.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,O[L.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,k[L.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,k[L.minFilter]),L.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,H[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Vn||L.minFilter!==Ia&&L.minFilter!==Vi||L.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||i.get(L).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(B,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),i.get(L).__currentAnisotropy=L.anisotropy}}}function J(B,L){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",M));let rt=L.source,dt=d.get(rt);dt===void 0&&(dt={},d.set(rt,dt));let ct=P(L);if(ct!==B.__cacheKey){dt[ct]===void 0&&(dt[ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),dt[ct].usedTimes++;let Wt=dt[B.__cacheKey];Wt!==void 0&&(dt[B.__cacheKey].usedTimes--,Wt.usedTimes===0&&v(L)),B.__cacheKey=ct,B.__webglTexture=dt[ct].texture}return Z}function ft(B,L,Z){return Math.floor(Math.floor(B/Z)/L)}function et(B,L,Z,rt){let ct=B.updateRanges;if(ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,L.width,L.height,Z,rt,L.data);else{ct.sort((vt,kt)=>vt.start-kt.start);let Wt=0;for(let vt=1;vt<ct.length;vt++){let kt=ct[Wt],Ot=ct[vt],Xt=kt.start+kt.count,Pt=ft(Ot.start,L.width,4),ie=ft(kt.start,L.width,4);Ot.start<=Xt+1&&Pt===ie&&ft(Ot.start+Ot.count-1,L.width,4)===Pt?kt.count=Math.max(kt.count,Ot.start+Ot.count-kt.start):(++Wt,ct[Wt]=Ot)}ct.length=Wt+1;let yt=n.getParameter(n.UNPACK_ROW_LENGTH),Ut=n.getParameter(n.UNPACK_SKIP_PIXELS),Zt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,L.width);for(let vt=0,kt=ct.length;vt<kt;vt++){let Ot=ct[vt],Xt=Math.floor(Ot.start/4),Pt=Math.ceil(Ot.count/4),ie=Xt%L.width,W=Math.floor(Xt/L.width),Et=Pt,It=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,ie,W,Et,It,Z,rt,L.data)}B.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,yt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),n.pixelStorei(n.UNPACK_SKIP_ROWS,Zt)}}function q(B,L,Z){let rt=n.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),L.isData3DTexture&&(rt=n.TEXTURE_3D);let dt=J(B,L),ct=L.source;e.bindTexture(rt,B.__webglTexture,n.TEXTURE0+Z);let Wt=i.get(ct);if(ct.version!==Wt.__version||dt===!0){e.activeTexture(n.TEXTURE0+Z);let yt=Ce.getPrimaries(Ce.workingColorSpace),Ut=L.colorSpace===ms?null:Ce.getPrimaries(L.colorSpace),Zt=L.colorSpace===ms||yt===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let vt=x(L.image,!1,s.maxTextureSize);vt=ue(L,vt);let kt=r.convert(L.format,L.colorSpace),Ot=r.convert(L.type),Xt=y(L.internalFormat,kt,Ot,L.colorSpace,L.isVideoTexture);j(rt,L);let Pt,ie=L.mipmaps,W=L.isVideoTexture!==!0,Et=Wt.__version===void 0||dt===!0,It=ct.dataReady,Kt=S(L,vt);if(L.isDepthTexture)Xt=_(L.format===_o,L.type),Et&&(W?e.texStorage2D(n.TEXTURE_2D,1,Xt,vt.width,vt.height):e.texImage2D(n.TEXTURE_2D,0,Xt,vt.width,vt.height,0,kt,Ot,null));else if(L.isDataTexture)if(ie.length>0){W&&Et&&e.texStorage2D(n.TEXTURE_2D,Kt,Xt,ie[0].width,ie[0].height);for(let St=0,gt=ie.length;St<gt;St++)Pt=ie[St],W?It&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,Pt.width,Pt.height,kt,Ot,Pt.data):e.texImage2D(n.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,kt,Ot,Pt.data);L.generateMipmaps=!1}else W?(Et&&e.texStorage2D(n.TEXTURE_2D,Kt,Xt,vt.width,vt.height),It&&et(L,vt,kt,Ot)):e.texImage2D(n.TEXTURE_2D,0,Xt,vt.width,vt.height,0,kt,Ot,vt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){W&&Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Xt,ie[0].width,ie[0].height,vt.depth);for(let St=0,gt=ie.length;St<gt;St++)if(Pt=ie[St],L.format!==hi)if(kt!==null)if(W){if(It)if(L.layerUpdates.size>0){let Ht=Wu(Pt.width,Pt.height,L.format,L.type);for(let le of L.layerUpdates){let Be=Pt.data.subarray(le*Ht/Pt.data.BYTES_PER_ELEMENT,(le+1)*Ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,le,Pt.width,Pt.height,1,kt,Be)}L.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,Pt.width,Pt.height,vt.depth,kt,Pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,St,Xt,Pt.width,Pt.height,vt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?It&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,St,0,0,0,Pt.width,Pt.height,vt.depth,kt,Ot,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,St,Xt,Pt.width,Pt.height,vt.depth,0,kt,Ot,Pt.data)}else{W&&Et&&e.texStorage2D(n.TEXTURE_2D,Kt,Xt,ie[0].width,ie[0].height);for(let St=0,gt=ie.length;St<gt;St++)Pt=ie[St],L.format!==hi?kt!==null?W?It&&e.compressedTexSubImage2D(n.TEXTURE_2D,St,0,0,Pt.width,Pt.height,kt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?It&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,Pt.width,Pt.height,kt,Ot,Pt.data):e.texImage2D(n.TEXTURE_2D,St,Xt,Pt.width,Pt.height,0,kt,Ot,Pt.data)}else if(L.isDataArrayTexture)if(W){if(Et&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,Xt,vt.width,vt.height,vt.depth),It)if(L.layerUpdates.size>0){let St=Wu(vt.width,vt.height,L.format,L.type);for(let gt of L.layerUpdates){let Ht=vt.data.subarray(gt*St/vt.data.BYTES_PER_ELEMENT,(gt+1)*St/vt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,vt.width,vt.height,1,kt,Ot,Ht)}L.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,vt.width,vt.height,vt.depth,kt,Ot,vt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Xt,vt.width,vt.height,vt.depth,0,kt,Ot,vt.data);else if(L.isData3DTexture)W?(Et&&e.texStorage3D(n.TEXTURE_3D,Kt,Xt,vt.width,vt.height,vt.depth),It&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,vt.width,vt.height,vt.depth,kt,Ot,vt.data)):e.texImage3D(n.TEXTURE_3D,0,Xt,vt.width,vt.height,vt.depth,0,kt,Ot,vt.data);else if(L.isFramebufferTexture){if(Et)if(W)e.texStorage2D(n.TEXTURE_2D,Kt,Xt,vt.width,vt.height);else{let St=vt.width,gt=vt.height;for(let Ht=0;Ht<Kt;Ht++)e.texImage2D(n.TEXTURE_2D,Ht,Xt,St,gt,0,kt,Ot,null),St>>=1,gt>>=1}}else if(ie.length>0){if(W&&Et){let St=oe(ie[0]);e.texStorage2D(n.TEXTURE_2D,Kt,Xt,St.width,St.height)}for(let St=0,gt=ie.length;St<gt;St++)Pt=ie[St],W?It&&e.texSubImage2D(n.TEXTURE_2D,St,0,0,kt,Ot,Pt):e.texImage2D(n.TEXTURE_2D,St,Xt,kt,Ot,Pt);L.generateMipmaps=!1}else if(W){if(Et){let St=oe(vt);e.texStorage2D(n.TEXTURE_2D,Kt,Xt,St.width,St.height)}It&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,kt,Ot,vt)}else e.texImage2D(n.TEXTURE_2D,0,Xt,kt,Ot,vt);m(L)&&p(rt),Wt.__version=ct.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function nt(B,L,Z){if(L.image.length!==6)return;let rt=J(B,L),dt=L.source;e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+Z);let ct=i.get(dt);if(dt.version!==ct.__version||rt===!0){e.activeTexture(n.TEXTURE0+Z);let Wt=Ce.getPrimaries(Ce.workingColorSpace),yt=L.colorSpace===ms?null:Ce.getPrimaries(L.colorSpace),Ut=L.colorSpace===ms||Wt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,L.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,L.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let Zt=L.isCompressedTexture||L.image[0].isCompressedTexture,vt=L.image[0]&&L.image[0].isDataTexture,kt=[];for(let gt=0;gt<6;gt++)!Zt&&!vt?kt[gt]=x(L.image[gt],!0,s.maxCubemapSize):kt[gt]=vt?L.image[gt].image:L.image[gt],kt[gt]=ue(L,kt[gt]);let Ot=kt[0],Xt=r.convert(L.format,L.colorSpace),Pt=r.convert(L.type),ie=y(L.internalFormat,Xt,Pt,L.colorSpace),W=L.isVideoTexture!==!0,Et=ct.__version===void 0||rt===!0,It=dt.dataReady,Kt=S(L,Ot);j(n.TEXTURE_CUBE_MAP,L);let St;if(Zt){W&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,ie,Ot.width,Ot.height);for(let gt=0;gt<6;gt++){St=kt[gt].mipmaps;for(let Ht=0;Ht<St.length;Ht++){let le=St[Ht];L.format!==hi?Xt!==null?W?It&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,le.width,le.height,Xt,le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ie,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,0,0,le.width,le.height,Xt,Pt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht,ie,le.width,le.height,0,Xt,Pt,le.data)}}}else{if(St=L.mipmaps,W&&Et){St.length>0&&Kt++;let gt=oe(kt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Kt,ie,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(vt){W?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,kt[gt].width,kt[gt].height,Xt,Pt,kt[gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ie,kt[gt].width,kt[gt].height,0,Xt,Pt,kt[gt].data);for(let Ht=0;Ht<St.length;Ht++){let Be=St[Ht].image[gt].image;W?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,Be.width,Be.height,Xt,Pt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ie,Be.width,Be.height,0,Xt,Pt,Be.data)}}else{W?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Xt,Pt,kt[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ie,Xt,Pt,kt[gt]);for(let Ht=0;Ht<St.length;Ht++){let le=St[Ht];W?It&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,0,0,Xt,Pt,le.image[gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ht+1,ie,Xt,Pt,le.image[gt])}}}m(L)&&p(n.TEXTURE_CUBE_MAP),ct.__version=dt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function ht(B,L,Z,rt,dt,ct){let Wt=r.convert(Z.format,Z.colorSpace),yt=r.convert(Z.type),Ut=y(Z.internalFormat,Wt,yt,Z.colorSpace),Zt=i.get(L),vt=i.get(Z);if(vt.__renderTarget=L,!Zt.__hasExternalTextures){let kt=Math.max(1,L.width>>ct),Ot=Math.max(1,L.height>>ct);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,ct,Ut,kt,Ot,L.depth,0,Wt,yt,null):e.texImage2D(dt,ct,Ut,kt,Ot,0,Wt,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,B),mt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,dt,vt.__webglTexture,0,pt(L)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,dt,vt.__webglTexture,ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(B,L,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,B),L.depthBuffer){let rt=L.depthTexture,dt=rt&&rt.isDepthTexture?rt.type:null,ct=_(L.stencilBuffer,dt),Wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=pt(L);mt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ct,L.width,L.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ct,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,ct,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Wt,n.RENDERBUFFER,B)}else{let rt=L.textures;for(let dt=0;dt<rt.length;dt++){let ct=rt[dt],Wt=r.convert(ct.format,ct.colorSpace),yt=r.convert(ct.type),Ut=y(ct.internalFormat,Wt,yt,ct.colorSpace),Zt=pt(L);Z&&mt(L)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Ut,L.width,L.height):mt(L)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt,Ut,L.width,L.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,L.width,L.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(B,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=i.get(L.depthTexture);rt.__renderTarget=L,(!rt.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),I(L.depthTexture,0);let dt=rt.__webglTexture,ct=pt(L);if(L.depthTexture.format===oo)mt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,dt,0);else if(L.depthTexture.format===_o)mt(L)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Rt(B){let L=i.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){let rt=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),rt){let dt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,rt.removeEventListener("dispose",dt)};rt.addEventListener("dispose",dt),L.__depthDisposeCallback=dt}L.__boundDepthTexture=rt}if(B.depthTexture&&!L.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let rt=B.texture.mipmaps;rt&&rt.length>0?Mt(L.__webglFramebuffer[0],B):Mt(L.__webglFramebuffer,B)}else if(Z){L.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[rt]),L.__webglDepthbuffer[rt]===void 0)L.__webglDepthbuffer[rt]=n.createRenderbuffer(),At(L.__webglDepthbuffer[rt],B,!1);else{let dt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=L.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ct)}}else{let rt=B.texture.mipmaps;if(rt&&rt.length>0?e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=n.createRenderbuffer(),At(L.__webglDepthbuffer,B,!1);else{let dt=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=L.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,ct)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Yt(B,L,Z){let rt=i.get(B);L!==void 0&&ht(rt.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Rt(B)}function V(B){let L=B.texture,Z=i.get(B),rt=i.get(L);B.addEventListener("dispose",T);let dt=B.textures,ct=B.isWebGLCubeRenderTarget===!0,Wt=dt.length>1;if(Wt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=L.version,o.memory.textures++),ct){Z.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(L.mipmaps&&L.mipmaps.length>0){Z.__webglFramebuffer[yt]=[];for(let Ut=0;Ut<L.mipmaps.length;Ut++)Z.__webglFramebuffer[yt][Ut]=n.createFramebuffer()}else Z.__webglFramebuffer[yt]=n.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){Z.__webglFramebuffer=[];for(let yt=0;yt<L.mipmaps.length;yt++)Z.__webglFramebuffer[yt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Wt)for(let yt=0,Ut=dt.length;yt<Ut;yt++){let Zt=i.get(dt[yt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&mt(B)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let yt=0;yt<dt.length;yt++){let Ut=dt[yt];Z.__webglColorRenderbuffer[yt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[yt]);let Zt=r.convert(Ut.format,Ut.colorSpace),vt=r.convert(Ut.type),kt=y(Ut.internalFormat,Zt,vt,Ut.colorSpace,B.isXRRenderTarget===!0),Ot=pt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ot,kt,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[yt])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),At(Z.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ct){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),j(n.TEXTURE_CUBE_MAP,L);for(let yt=0;yt<6;yt++)if(L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)ht(Z.__webglFramebuffer[yt][Ut],B,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ut);else ht(Z.__webglFramebuffer[yt],B,L,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(L)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let yt=0,Ut=dt.length;yt<Ut;yt++){let Zt=dt[yt],vt=i.get(Zt),kt=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(kt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(kt,vt.__webglTexture),j(kt,Zt),ht(Z.__webglFramebuffer,B,Zt,n.COLOR_ATTACHMENT0+yt,kt,0),m(Zt)&&p(kt)}e.unbindTexture()}else{let yt=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(yt=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(yt,rt.__webglTexture),j(yt,L),L.mipmaps&&L.mipmaps.length>0)for(let Ut=0;Ut<L.mipmaps.length;Ut++)ht(Z.__webglFramebuffer[Ut],B,L,n.COLOR_ATTACHMENT0,yt,Ut);else ht(Z.__webglFramebuffer,B,L,n.COLOR_ATTACHMENT0,yt,0);m(L)&&p(yt),e.unbindTexture()}B.depthBuffer&&Rt(B)}function te(B){let L=B.textures;for(let Z=0,rt=L.length;Z<rt;Z++){let dt=L[Z];if(m(dt)){let ct=b(B),Wt=i.get(dt).__webglTexture;e.bindTexture(ct,Wt),p(ct),e.unbindTexture()}}}let Y=[],Q=[];function at(B){if(B.samples>0){if(mt(B)===!1){let L=B.textures,Z=B.width,rt=B.height,dt=n.COLOR_BUFFER_BIT,ct=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Wt=i.get(B),yt=L.length>1;if(yt)for(let Zt=0;Zt<L.length;Zt++)e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Ut=B.texture.mipmaps;Ut&&Ut.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Zt=0;Zt<L.length;Zt++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),yt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Zt]);let vt=i.get(L[Zt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,vt,0)}n.blitFramebuffer(0,0,Z,rt,0,0,Z,rt,dt,n.NEAREST),l===!0&&(Y.length=0,Q.length=0,Y.push(n.COLOR_ATTACHMENT0+Zt),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Y.push(ct),Q.push(ct),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Y))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),yt)for(let Zt=0;Zt<L.length;Zt++){e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.RENDERBUFFER,Wt.__webglColorRenderbuffer[Zt]);let vt=i.get(L[Zt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Zt,n.TEXTURE_2D,vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let L=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[L])}}}function pt(B){return Math.min(s.maxSamples,B.samples)}function mt(B){let L=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ct(B){let L=o.render.frame;h.get(B)!==L&&(h.set(B,L),B.update())}function ue(B,L){let Z=B.colorSpace,rt=B.format,dt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==dr&&Z!==ms&&(Ce.getTransfer(Z)===Oe?(rt!==hi||dt!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),L}function oe(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=Yt,this.setupRenderTarget=V,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=mt}function iy(n,t){function e(i,s=ms){let r,o=Ce.getTransfer(s);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Gc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cu)return n.BYTE;if(i===Ru)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Hc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===yo)return n.HALF_FLOAT;if(i===Lu)return n.ALPHA;if(i===Du)return n.RGB;if(i===hi)return n.RGBA;if(i===oo)return n.DEPTH_COMPONENT;if(i===_o)return n.DEPTH_STENCIL;if(i===bo)return n.RED;if(i===Xc)return n.RED_INTEGER;if(i===Fu)return n.RG;if(i===qc)return n.RG_INTEGER;if(i===Yc)return n.RGBA_INTEGER;if(i===La||i===Da||i===Fa||i===Ua)if(o===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===Zc||i===jc||i===Jc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$c||i===Qc||i===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$c||i===Qc)return o===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===dl||i===fl||i===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ml)return o===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yl||i===vl||i===_l||i===bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===vo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new he({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Oi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new id,p={},b=e.getContextAttributes(),y=null,_=null,S=[],M=[],T=new Ft,E=null,v=new pn;v.viewport=new Xe;let w=new pn;w.viewport=new Xe;let A=[v,w],C=new Pc,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let nt=S[q];return nt===void 0&&(nt=new uo,S[q]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(q){let nt=S[q];return nt===void 0&&(nt=new uo,S[q]=nt),nt.getGripSpace()},this.getHand=function(q){let nt=S[q];return nt===void 0&&(nt=new uo,S[q]=nt),nt.getHandSpace()};function I(q){let nt=M.indexOf(q.inputSource);if(nt===-1)return;let ht=S[nt];ht!==void 0&&(ht.update(q.inputSource,q.frame,c||o),ht.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let q=0;q<S.length;q++){let nt=M[q];nt!==null&&(M[q]=null,S[q].disconnect(nt))}R=null,P=null,m.reset();for(let q in p)delete p[q];t.setRenderTarget(y),u=null,d=null,f=null,s=null,_=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,At=null,Mt=null;b.depth&&(Mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=b.stencil?_o:oo,At=b.stencil?vo:Hi);let Rt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new mn(d.textureWidth,d.textureHeight,{format:hi,type:Ei,depthTexture:new xr(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new mn(u.framebufferWidth,u.framebufferHeight,{format:hi,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(q){for(let nt=0;nt<q.removed.length;nt++){let ht=q.removed[nt],At=M.indexOf(ht);At>=0&&(M[At]=null,S[At].disconnect(ht))}for(let nt=0;nt<q.added.length;nt++){let ht=q.added[nt],At=M.indexOf(ht);if(At===-1){for(let Rt=0;Rt<S.length;Rt++)if(Rt>=M.length){M.push(ht),At=Rt;break}else if(M[Rt]===null){M[Rt]=ht,At=Rt;break}if(At===-1)break}let Mt=S[At];Mt&&Mt.connect(ht)}}let N=new F,O=new F;function k(q,nt,ht){N.setFromMatrixPosition(nt.matrixWorld),O.setFromMatrixPosition(ht.matrixWorld);let At=N.distanceTo(O),Mt=nt.projectionMatrix.elements,Rt=ht.projectionMatrix.elements,Yt=Mt[14]/(Mt[10]-1),V=Mt[14]/(Mt[10]+1),te=(Mt[9]+1)/Mt[5],Y=(Mt[9]-1)/Mt[5],Q=(Mt[8]-1)/Mt[0],at=(Rt[8]+1)/Rt[0],pt=Yt*Q,mt=Yt*at,Ct=At/(-Q+at),ue=Ct*-Q;if(nt.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ue),q.translateZ(Ct),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Mt[10]===-1)q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let oe=Yt+Ct,B=V+Ct,L=pt-ue,Z=mt+(At-ue),rt=te*V/B*oe,dt=Y*V/B*oe;q.projectionMatrix.makePerspective(L,Z,rt,dt,oe,B),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function H(q,nt){nt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(nt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let nt=q.near,ht=q.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),C.near=w.near=v.near=nt,C.far=w.far=v.far=ht,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=q.layers.mask|6,v.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let At=q.parent,Mt=C.cameras;H(C,At);for(let Rt=0;Rt<Mt.length;Rt++)H(Mt[Rt],At);Mt.length===2?k(C,v,w):C.projectionMatrix.copy(v.projectionMatrix),j(q,C,At)};function j(q,nt,ht){ht===null?q.matrix.copy(nt.matrixWorld):(q.matrix.copy(ht.matrixWorld),q.matrix.invert(),q.matrix.multiply(nt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(nt.projectionMatrix),q.projectionMatrixInverse.copy(nt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ao*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(q){return p[q]};let J=null;function ft(q,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let At=!1;ht.length!==C.cameras.length&&(C.cameras.length=0,At=!0);for(let V=0;V<ht.length;V++){let te=ht[V],Y=null;if(u!==null)Y=u.getViewport(te);else{let at=f.getViewSubImage(d,te);Y=at.viewport,V===0&&(t.setRenderTargetTextures(_,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(_))}let Q=A[V];Q===void 0&&(Q=new pn,Q.layers.enable(V),Q.viewport=new Xe,A[V]=Q),Q.matrix.fromArray(te.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(te.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Y.x,Y.y,Y.width,Y.height),V===0&&(C.matrix.copy(Q.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),At===!0&&C.cameras.push(Q)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let V=f.getDepthInformation(ht[0]);V&&V.isValid&&V.texture&&m.init(V,s.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let V=0;V<ht.length;V++){let te=ht[V].camera;if(te){let Y=p[te];Y||(Y=new ga,p[te]=Y);let Q=f.getCameraImage(te);Y.sourceTexture=Q}}}}for(let ht=0;ht<S.length;ht++){let At=M[ht],Mt=S[ht];At!==null&&Mt!==void 0&&Mt.update(At,nt,c||o)}J&&J(q,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),g=null}let et=new a1;et.setAnimationLoop(ft),this.setAnimationLoop=function(q){J=q},this.dispose=function(){}}},Tr=new oi,oy=new fe;function ay(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),y=b.envMap,_=b.envMapRotation;y&&(m.envMap.value=y,Tr.copy(_),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),m.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Tr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function cy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;i.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(b,S);let M=t.render.frame;r[b.id]!==M&&(d(b),r[b.id]=M)}function h(b){let y=f();b.__bindingPointIndex=y;let _=n.createBuffer(),S=b.__size,M=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,S,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],_=b.uniforms,S=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=_.length;M<T;M++){let E=Array.isArray(_[M])?_[M]:[_[M]];for(let v=0,w=E.length;v<w;v++){let A=E[v];if(u(A,M,v,S)===!0){let C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],P=0;for(let I=0;I<R.length;I++){let D=R[I],z=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,y,_,S){let M=b.value,T=y+"_"+_;if(S[T]===void 0)return typeof M=="number"||typeof M=="boolean"?S[T]=M:S[T]=M.clone(),!0;{let E=S[T];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[T]=M,!0}else if(E.equals(M)===!1)return E.copy(M),!0}return!1}function g(b){let y=b.uniforms,_=0,S=16;for(let T=0,E=y.length;T<E;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,A=v.length;w<A;w++){let C=v[w],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,I=R.length;P<I;P++){let D=R[P],z=x(D),N=_%S,O=N%z.boundary,k=N+O;_+=O,k!==0&&S-k<z.storage&&(_+=S-k),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=z.storage}}}let M=_%S;return M>0&&(_+=S-M),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){let y=b.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Al=class{constructor(t={}){let{canvas:e=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ps,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=Ln;let M=0,T=0,E=null,v=-1,w=null,A=new Xe,C=new Xe,R=null,P=new ot(0),I=0,D=e.width,z=e.height,N=1,O=null,k=null,H=new Xe(0,0,D,z),j=new Xe(0,0,D,z),J=!1,ft=new ks,et=!1,q=!1,nt=new fe,ht=new F,At=new Xe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Yt(){return E===null?N:1}let V=i;function te(U,X){return e.getContext(U,X)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",St,!1),V===null){let X="webgl2";if(V=te(X,U),V===null)throw te(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Y,Q,at,pt,mt,Ct,ue,oe,B,L,Z,rt,dt,ct,Wt,yt,Ut,Zt,vt,kt,Ot,Xt,Pt,ie;function W(){Y=new Ex(V),Y.init(),Xt=new iy(V,Y),Q=new vx(V,Y,t,Xt),at=new ey(V,Y),Q.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),pt=new Rx(V),mt=new H6,Ct=new ny(V,Y,at,mt,Q,Xt,pt),ue=new bx(_),oe=new Tx(_),B=new Ug(V),Pt=new xx(V,B),L=new Ax(V,B,pt,Pt),Z=new Ix(V,L,B,pt),vt=new Px(V,Q,Ct),yt=new _x(mt),rt=new V6(_,ue,oe,Y,Q,Pt,yt),dt=new ay(_,mt),ct=new W6,Wt=new j6(Y),Zt=new gx(_,ue,oe,at,Z,u,l),Ut=new Q6(_,Z,Q),ie=new cy(V,pt,Q,at),kt=new yx(V,Y,pt),Ot=new Cx(V,Y,pt),pt.programs=rt.programs,_.capabilities=Q,_.extensions=Y,_.properties=mt,_.renderLists=ct,_.shadowMap=Ut,_.state=at,_.info=pt}W();let Et=new sd(_,V);this.xr=Et,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let U=Y.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Y.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(D,z,!1))},this.getSize=function(U){return U.set(D,z)},this.setSize=function(U,X,$=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,z=X,e.width=Math.floor(U*N),e.height=Math.floor(X*N),$===!0&&(e.style.width=U+"px",e.style.height=X+"px"),this.setViewport(0,0,U,X)},this.getDrawingBufferSize=function(U){return U.set(D*N,z*N).floor()},this.setDrawingBufferSize=function(U,X,$){D=U,z=X,N=$,e.width=Math.floor(U*$),e.height=Math.floor(X*$),this.setViewport(0,0,U,X)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(H)},this.setViewport=function(U,X,$,it){U.isVector4?H.set(U.x,U.y,U.z,U.w):H.set(U,X,$,it),at.viewport(A.copy(H).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(j)},this.setScissor=function(U,X,$,it){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,X,$,it),at.scissor(C.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(U){at.setScissorTest(J=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){k=U},this.getClearColor=function(U){return U.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(U=!0,X=!0,$=!0){let it=0;if(U){let K=!1;if(E!==null){let Tt=E.texture.format;K=Tt===Yc||Tt===qc||Tt===Xc}if(K){let Tt=E.texture.type,st=Tt===Ei||Tt===Hi||Tt===xo||Tt===vo||Tt===Gc||Tt===Wc,lt=Zt.getClearColor(),wt=Zt.getClearAlpha(),bt=lt.r,xt=lt.g,Dt=lt.b;st?(g[0]=bt,g[1]=xt,g[2]=Dt,g[3]=wt,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=bt,x[1]=xt,x[2]=Dt,x[3]=wt,V.clearBufferiv(V.COLOR,0,x))}else it|=V.COLOR_BUFFER_BIT}X&&(it|=V.DEPTH_BUFFER_BIT),$&&(it|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt.dispose(),ct.dispose(),Wt.dispose(),mt.dispose(),ue.dispose(),oe.dispose(),Z.dispose(),Pt.dispose(),ie.dispose(),rt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Jt),Et.removeEventListener("sessionend",Pe),Ee.stop()};function It(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let U=pt.autoReset,X=Ut.enabled,$=Ut.autoUpdate,it=Ut.needsUpdate,K=Ut.type;W(),pt.autoReset=U,Ut.enabled=X,Ut.autoUpdate=$,Ut.needsUpdate=it,Ut.type=K}function St(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function gt(U){let X=U.target;X.removeEventListener("dispose",gt),Ht(X)}function Ht(U){le(U),mt.remove(U)}function le(U){let X=mt.get(U).programs;X!==void 0&&(X.forEach(function($){rt.releaseProgram($)}),U.isShaderMaterial&&rt.releaseShaderCache(U))}this.renderBufferDirect=function(U,X,$,it,K,Tt){X===null&&(X=Mt);let st=K.isMesh&&K.matrixWorld.determinant()<0,lt=Se(U,X,$,it,K);at.setMaterial(it,st);let wt=$.index,bt=1;if(it.wireframe===!0){if(wt=L.getWireframeAttribute($),wt===void 0)return;bt=2}let xt=$.drawRange,Dt=$.attributes.position,Bt=xt.start*bt,ee=(xt.start+xt.count)*bt;Tt!==null&&(Bt=Math.max(Bt,Tt.start*bt),ee=Math.min(ee,(Tt.start+Tt.count)*bt)),wt!==null?(Bt=Math.max(Bt,0),ee=Math.min(ee,wt.count)):Dt!=null&&(Bt=Math.max(Bt,0),ee=Math.min(ee,Dt.count));let qt=ee-Bt;if(qt<0||qt===1/0)return;Pt.setup(K,it,lt,$,wt);let zt,Qt=kt;if(wt!==null&&(zt=B.get(wt),Qt=Ot,Qt.setIndex(zt)),K.isMesh)it.wireframe===!0?(at.setLineWidth(it.wireframeLinewidth*Yt()),Qt.setMode(V.LINES)):Qt.setMode(V.TRIANGLES);else if(K.isLine){let Lt=it.linewidth;Lt===void 0&&(Lt=1),at.setLineWidth(Lt*Yt()),K.isLineSegments?Qt.setMode(V.LINES):K.isLineLoop?Qt.setMode(V.LINE_LOOP):Qt.setMode(V.LINE_STRIP)}else K.isPoints?Qt.setMode(V.POINTS):K.isSprite&&Qt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Qt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))Qt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Lt=K._multiDrawStarts,de=K._multiDrawCounts,ne=K._multiDrawCount,De=wt?B.get(wt).bytesPerElement:1,we=mt.get(it).currentProgram.getUniforms();for(let Fe=0;Fe<ne;Fe++)we.setValue(V,"_gl_DrawID",Fe),Qt.render(Lt[Fe]/De,de[Fe])}else if(K.isInstancedMesh)Qt.renderInstances(Bt,qt,K.count);else if($.isInstancedBufferGeometry){let Lt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,de=Math.min($.instanceCount,Lt);Qt.renderInstances(Bt,qt,de)}else Qt.render(Bt,qt)};function Be(U,X,$){U.transparent===!0&&U.side===Hn&&U.forceSinglePass===!1?(U.side=Fn,U.needsUpdate=!0,ae(U,X,$),U.side=ls,U.needsUpdate=!0,ae(U,X,$),U.side=Hn):ae(U,X,$)}this.compile=function(U,X,$=null){$===null&&($=U),p=Wt.get($),p.init(X),y.push(p),$.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),U!==$&&U.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let it=new Set;return U.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Tt=K.material;if(Tt)if(Array.isArray(Tt))for(let st=0;st<Tt.length;st++){let lt=Tt[st];Be(lt,$,K),it.add(lt)}else Be(Tt,$,K),it.add(Tt)}),p=y.pop(),it},this.compileAsync=function(U,X,$=null){let it=this.compile(U,X,$);return new Promise(K=>{function Tt(){if(it.forEach(function(st){mt.get(st).currentProgram.isReady()&&it.delete(st)}),it.size===0){K(U);return}setTimeout(Tt,10)}Y.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let tt=null;function jt(U){tt&&tt(U)}function Jt(){Ee.stop()}function Pe(){Ee.start()}let Ee=new a1;Ee.setAnimationLoop(jt),typeof self<"u"&&Ee.setContext(self),this.setAnimationLoop=function(U){tt=U,Et.setAnimationLoop(U),U===null?Ee.stop():Ee.start()},Et.addEventListener("sessionstart",Jt),Et.addEventListener("sessionend",Pe),this.render=function(U,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(X),X=Et.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,X,E),p=Wt.get(U,y.length),p.init(X),y.push(p),nt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ft.setFromProjectionMatrix(nt,Mi,X.reversedDepth),q=this.localClippingEnabled,et=yt.init(this.clippingPlanes,q),m=ct.get(U,b.length),m.init(),b.push(m),Et.enabled===!0&&Et.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&Ue(Tt,X,-1/0,_.sortObjects)}Ue(U,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(O,k),Rt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Rt&&Zt.addToRenderList(m,U),this.info.render.frame++,et===!0&&yt.beginShadows();let $=p.state.shadowsArray;Ut.render($,U,X),et===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let it=m.opaque,K=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Tt=X.cameras;if(K.length>0)for(let st=0,lt=Tt.length;st<lt;st++){let wt=Tt[st];Ie(it,K,U,wt)}Rt&&Zt.render(U);for(let st=0,lt=Tt.length;st<lt;st++){let wt=Tt[st];Ae(m,U,wt,wt.viewport)}}else K.length>0&&Ie(it,K,U,X),Rt&&Zt.render(U),Ae(m,U,X);E!==null&&T===0&&(Ct.updateMultisampleRenderTarget(E),Ct.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(_,U,X),Pt.resetDefaultState(),v=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],et===!0&&yt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ue(U,X,$,it){if(U.visible===!1)return;if(U.layers.test(X.layers)){if(U.isGroup)$=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(X);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ft.intersectsSprite(U)){it&&At.setFromMatrixPosition(U.matrixWorld).applyMatrix4(nt);let st=Z.update(U),lt=U.material;lt.visible&&m.push(U,st,lt,$,At.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ft.intersectsObject(U))){let st=Z.update(U),lt=U.material;if(it&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),At.copy(U.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),At.copy(st.boundingSphere.center)),At.applyMatrix4(U.matrixWorld).applyMatrix4(nt)),Array.isArray(lt)){let wt=st.groups;for(let bt=0,xt=wt.length;bt<xt;bt++){let Dt=wt[bt],Bt=lt[Dt.materialIndex];Bt&&Bt.visible&&m.push(U,st,Bt,$,At.z,Dt)}}else lt.visible&&m.push(U,st,lt,$,At.z,null)}}let Tt=U.children;for(let st=0,lt=Tt.length;st<lt;st++)Ue(Tt[st],X,$,it)}function Ae(U,X,$,it){let K=U.opaque,Tt=U.transmissive,st=U.transparent;p.setupLightsView($),et===!0&&yt.setGlobalState(_.clippingPlanes,$),it&&at.viewport(A.copy(it)),K.length>0&&Le(K,X,$),Tt.length>0&&Le(Tt,X,$),st.length>0&&Le(st,X,$),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ie(U,X,$,it){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[it.id]===void 0&&(p.state.transmissionRenderTarget[it.id]=new mn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?yo:Ei,minFilter:Vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[it.id],st=it.viewport||A;Tt.setSize(st.z*_.transmissionResolutionScale,st.w*_.transmissionResolutionScale);let lt=_.getRenderTarget(),wt=_.getActiveCubeFace(),bt=_.getActiveMipmapLevel();_.setRenderTarget(Tt),_.getClearColor(P),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear(),Rt&&Zt.render($);let xt=_.toneMapping;_.toneMapping=ps;let Dt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),p.setupLightsView(it),et===!0&&yt.setGlobalState(_.clippingPlanes,it),Le(U,$,it),Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ee=0,qt=X.length;ee<qt;ee++){let zt=X[ee],Qt=zt.object,Lt=zt.geometry,de=zt.material,ne=zt.group;if(de.side===Hn&&Qt.layers.test(it.layers)){let De=de.side;de.side=Fn,de.needsUpdate=!0,en(Qt,$,it,Lt,de,ne),de.side=De,de.needsUpdate=!0,Bt=!0}}Bt===!0&&(Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt))}_.setRenderTarget(lt,wt,bt),_.setClearColor(P,I),Dt!==void 0&&(it.viewport=Dt),_.toneMapping=xt}function Le(U,X,$){let it=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Tt=U.length;K<Tt;K++){let st=U[K],lt=st.object,wt=st.geometry,bt=st.group,xt=st.material;xt.allowOverride===!0&&it!==null&&(xt=it),lt.layers.test($.layers)&&en(lt,X,$,wt,xt,bt)}}function en(U,X,$,it,K,Tt){U.onBeforeRender(_,X,$,it,K,Tt),U.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),K.onBeforeRender(_,X,$,it,U,Tt),K.transparent===!0&&K.side===Hn&&K.forceSinglePass===!1?(K.side=Fn,K.needsUpdate=!0,_.renderBufferDirect($,X,it,K,U,Tt),K.side=ls,K.needsUpdate=!0,_.renderBufferDirect($,X,it,K,U,Tt),K.side=Hn):_.renderBufferDirect($,X,it,K,U,Tt),U.onAfterRender(_,X,$,it,K,Tt)}function ae(U,X,$){X.isScene!==!0&&(X=Mt);let it=mt.get(U),K=p.state.lights,Tt=p.state.shadowsArray,st=K.state.version,lt=rt.getParameters(U,K.state,Tt,X,$),wt=rt.getProgramCacheKey(lt),bt=it.programs;it.environment=U.isMeshStandardMaterial?X.environment:null,it.fog=X.fog,it.envMap=(U.isMeshStandardMaterial?oe:ue).get(U.envMap||it.environment),it.envMapRotation=it.environment!==null&&U.envMap===null?X.environmentRotation:U.envMapRotation,bt===void 0&&(U.addEventListener("dispose",gt),bt=new Map,it.programs=bt);let xt=bt.get(wt);if(xt!==void 0){if(it.currentProgram===xt&&it.lightsStateVersion===st)return Ye(U,lt),xt}else lt.uniforms=rt.getUniforms(U),U.onBeforeCompile(lt,_),xt=rt.acquireProgram(lt,wt),bt.set(wt,xt),it.uniforms=lt.uniforms;let Dt=it.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Dt.clippingPlanes=yt.uniform),Ye(U,lt),it.needsLights=zn(U),it.lightsStateVersion=st,it.needsLights&&(Dt.ambientLightColor.value=K.state.ambient,Dt.lightProbe.value=K.state.probe,Dt.directionalLights.value=K.state.directional,Dt.directionalLightShadows.value=K.state.directionalShadow,Dt.spotLights.value=K.state.spot,Dt.spotLightShadows.value=K.state.spotShadow,Dt.rectAreaLights.value=K.state.rectArea,Dt.ltc_1.value=K.state.rectAreaLTC1,Dt.ltc_2.value=K.state.rectAreaLTC2,Dt.pointLights.value=K.state.point,Dt.pointLightShadows.value=K.state.pointShadow,Dt.hemisphereLights.value=K.state.hemi,Dt.directionalShadowMap.value=K.state.directionalShadowMap,Dt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Dt.spotShadowMap.value=K.state.spotShadowMap,Dt.spotLightMatrix.value=K.state.spotLightMatrix,Dt.spotLightMap.value=K.state.spotLightMap,Dt.pointShadowMap.value=K.state.pointShadowMap,Dt.pointShadowMatrix.value=K.state.pointShadowMatrix),it.currentProgram=xt,it.uniformsList=null,xt}function xe(U){if(U.uniformsList===null){let X=U.currentProgram.getUniforms();U.uniformsList=wo.seqWithValue(X.seq,U.uniforms)}return U.uniformsList}function Ye(U,X){let $=mt.get(U);$.outputColorSpace=X.outputColorSpace,$.batching=X.batching,$.batchingColor=X.batchingColor,$.instancing=X.instancing,$.instancingColor=X.instancingColor,$.instancingMorph=X.instancingMorph,$.skinning=X.skinning,$.morphTargets=X.morphTargets,$.morphNormals=X.morphNormals,$.morphColors=X.morphColors,$.morphTargetsCount=X.morphTargetsCount,$.numClippingPlanes=X.numClippingPlanes,$.numIntersection=X.numClipIntersection,$.vertexAlphas=X.vertexAlphas,$.vertexTangents=X.vertexTangents,$.toneMapping=X.toneMapping}function Se(U,X,$,it,K){X.isScene!==!0&&(X=Mt),Ct.resetTextureUnits();let Tt=X.fog,st=it.isMeshStandardMaterial?X.environment:null,lt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:dr,wt=(it.isMeshStandardMaterial?oe:ue).get(it.envMap||st),bt=it.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xt=!!$.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Dt=!!$.morphAttributes.position,Bt=!!$.morphAttributes.normal,ee=!!$.morphAttributes.color,qt=ps;it.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(qt=_.toneMapping);let zt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Qt=zt!==void 0?zt.length:0,Lt=mt.get(it),de=p.state.lights;if(et===!0&&(q===!0||U!==w)){let ke=U===w&&it.id===v;yt.setState(it,U,ke)}let ne=!1;it.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==de.state.version||Lt.outputColorSpace!==lt||K.isBatchedMesh&&Lt.batching===!1||!K.isBatchedMesh&&Lt.batching===!0||K.isBatchedMesh&&Lt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Lt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Lt.instancing===!1||!K.isInstancedMesh&&Lt.instancing===!0||K.isSkinnedMesh&&Lt.skinning===!1||!K.isSkinnedMesh&&Lt.skinning===!0||K.isInstancedMesh&&Lt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Lt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Lt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Lt.instancingMorph===!1&&K.morphTexture!==null||Lt.envMap!==wt||it.fog===!0&&Lt.fog!==Tt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==yt.numPlanes||Lt.numIntersection!==yt.numIntersection)||Lt.vertexAlphas!==bt||Lt.vertexTangents!==xt||Lt.morphTargets!==Dt||Lt.morphNormals!==Bt||Lt.morphColors!==ee||Lt.toneMapping!==qt||Lt.morphTargetsCount!==Qt)&&(ne=!0):(ne=!0,Lt.__version=it.version);let De=Lt.currentProgram;ne===!0&&(De=ae(it,X,K));let we=!1,Fe=!1,Sn=!1,re=De.getUniforms(),Ke=Lt.uniforms;if(at.useProgram(De.program)&&(we=!0,Fe=!0,Sn=!0),it.id!==v&&(v=it.id,Fe=!0),we||w!==U){at.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),re.setValue(V,"projectionMatrix",U.projectionMatrix),re.setValue(V,"viewMatrix",U.matrixWorldInverse);let on=re.map.cameraPosition;on!==void 0&&on.setValue(V,ht.setFromMatrixPosition(U.matrixWorld)),Q.logarithmicDepthBuffer&&re.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&re.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Fe=!0,Sn=!0)}if(K.isSkinnedMesh){re.setOptional(V,K,"bindMatrix"),re.setOptional(V,K,"bindMatrixInverse");let ke=K.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),re.setValue(V,"boneTexture",ke.boneTexture,Ct))}K.isBatchedMesh&&(re.setOptional(V,K,"batchingTexture"),re.setValue(V,"batchingTexture",K._matricesTexture,Ct),re.setOptional(V,K,"batchingIdTexture"),re.setValue(V,"batchingIdTexture",K._indirectTexture,Ct),re.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&re.setValue(V,"batchingColorTexture",K._colorsTexture,Ct));let He=$.morphAttributes;if((He.position!==void 0||He.normal!==void 0||He.color!==void 0)&&vt.update(K,$,De),(Fe||Lt.receiveShadow!==K.receiveShadow)&&(Lt.receiveShadow=K.receiveShadow,re.setValue(V,"receiveShadow",K.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Ke.envMap.value=wt,Ke.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&X.environment!==null&&(Ke.envMapIntensity.value=X.environmentIntensity),Fe&&(re.setValue(V,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Ve(Ke,Sn),Tt&&it.fog===!0&&dt.refreshFogUniforms(Ke,Tt),dt.refreshMaterialUniforms(Ke,it,N,z,p.state.transmissionRenderTarget[U.id]),wo.upload(V,xe(Lt),Ke,Ct)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(wo.upload(V,xe(Lt),Ke,Ct),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&re.setValue(V,"center",K.center),re.setValue(V,"modelViewMatrix",K.modelViewMatrix),re.setValue(V,"normalMatrix",K.normalMatrix),re.setValue(V,"modelMatrix",K.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){let ke=it.uniformsGroups;for(let on=0,Bh=ke.length;on<Bh;on++){let sr=ke[on];ie.update(sr,De),ie.bind(sr,De)}}return De}function Ve(U,X){U.ambientLightColor.needsUpdate=X,U.lightProbe.needsUpdate=X,U.directionalLights.needsUpdate=X,U.directionalLightShadows.needsUpdate=X,U.pointLights.needsUpdate=X,U.pointLightShadows.needsUpdate=X,U.spotLights.needsUpdate=X,U.spotLightShadows.needsUpdate=X,U.rectAreaLights.needsUpdate=X,U.hemisphereLights.needsUpdate=X}function zn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,X,$){let it=mt.get(U);it.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),mt.get(U.texture).__webglTexture=X,mt.get(U.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:$,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,X){let $=mt.get(U);$.__webglFramebuffer=X,$.__useDefaultFramebuffer=X===void 0};let $e=V.createFramebuffer();this.setRenderTarget=function(U,X=0,$=0){E=U,M=X,T=$;let it=!0,K=null,Tt=!1,st=!1;if(U){let wt=mt.get(U);if(wt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(V.FRAMEBUFFER,null),it=!1;else if(wt.__webglFramebuffer===void 0)Ct.setupRenderTarget(U);else if(wt.__hasExternalTextures)Ct.rebindTextures(U,mt.get(U.texture).__webglTexture,mt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Dt=U.depthTexture;if(wt.__boundDepthTexture!==Dt){if(Dt!==null&&mt.has(Dt)&&(U.width!==Dt.image.width||U.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(U)}}let bt=U.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(st=!0);let xt=mt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(xt[X])?K=xt[X][$]:K=xt[X],Tt=!0):U.samples>0&&Ct.useMultisampledRTT(U)===!1?K=mt.get(U).__webglMultisampledFramebuffer:Array.isArray(xt)?K=xt[$]:K=xt,A.copy(U.viewport),C.copy(U.scissor),R=U.scissorTest}else A.copy(H).multiplyScalar(N).floor(),C.copy(j).multiplyScalar(N).floor(),R=J;if($!==0&&(K=$e),at.bindFramebuffer(V.FRAMEBUFFER,K)&&it&&at.drawBuffers(U,K),at.viewport(A),at.scissor(C),at.setScissorTest(R),Tt){let wt=mt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,wt.__webglTexture,$)}else if(st){let wt=X;for(let bt=0;bt<U.textures.length;bt++){let xt=mt.get(U.textures[bt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+bt,xt.__webglTexture,$,wt)}}else if(U!==null&&$!==0){let wt=mt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wt.__webglTexture,$)}v=-1},this.readRenderTargetPixels=function(U,X,$,it,K,Tt,st,lt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=mt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&st!==void 0&&(wt=wt[st]),wt){at.bindFramebuffer(V.FRAMEBUFFER,wt);try{let bt=U.textures[lt],xt=bt.format,Dt=bt.type;if(!Q.textureFormatReadable(xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=U.width-it&&$>=0&&$<=U.height-K&&(U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+lt),V.readPixels(X,$,it,K,Xt.convert(xt),Xt.convert(Dt),Tt))}finally{let bt=E!==null?mt.get(E).__webglFramebuffer:null;at.bindFramebuffer(V.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(U,X,$,it,K,Tt,st,lt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=mt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&st!==void 0&&(wt=wt[st]),wt)if(X>=0&&X<=U.width-it&&$>=0&&$<=U.height-K){at.bindFramebuffer(V.FRAMEBUFFER,wt);let bt=U.textures[lt],xt=bt.format,Dt=bt.type;if(!Q.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Bt),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+lt),V.readPixels(X,$,it,K,Xt.convert(xt),Xt.convert(Dt),0);let ee=E!==null?mt.get(E).__webglFramebuffer:null;at.bindFramebuffer(V.FRAMEBUFFER,ee);let qt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Fp(V,qt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Bt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.deleteBuffer(Bt),V.deleteSync(qt),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,X=null,$=0){let it=Math.pow(2,-$),K=Math.floor(U.image.width*it),Tt=Math.floor(U.image.height*it),st=X!==null?X.x:0,lt=X!==null?X.y:0;Ct.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,st,lt,K,Tt),at.unbindTexture()};let Bn=V.createFramebuffer(),Yo=V.createFramebuffer();this.copyTextureToTexture=function(U,X,$=null,it=null,K=0,Tt=null){Tt===null&&(K!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=K,K=0):Tt=0);let st,lt,wt,bt,xt,Dt,Bt,ee,qt,zt=U.isCompressedTexture?U.mipmaps[Tt]:U.image;if($!==null)st=$.max.x-$.min.x,lt=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,bt=$.min.x,xt=$.min.y,Dt=$.isBox3?$.min.z:0;else{let He=Math.pow(2,-K);st=Math.floor(zt.width*He),lt=Math.floor(zt.height*He),U.isDataArrayTexture?wt=zt.depth:U.isData3DTexture?wt=Math.floor(zt.depth*He):wt=1,bt=0,xt=0,Dt=0}it!==null?(Bt=it.x,ee=it.y,qt=it.z):(Bt=0,ee=0,qt=0);let Qt=Xt.convert(X.format),Lt=Xt.convert(X.type),de;X.isData3DTexture?(Ct.setTexture3D(X,0),de=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ct.setTexture2DArray(X,0),de=V.TEXTURE_2D_ARRAY):(Ct.setTexture2D(X,0),de=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);let ne=V.getParameter(V.UNPACK_ROW_LENGTH),De=V.getParameter(V.UNPACK_IMAGE_HEIGHT),we=V.getParameter(V.UNPACK_SKIP_PIXELS),Fe=V.getParameter(V.UNPACK_SKIP_ROWS),Sn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,zt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,zt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,bt),V.pixelStorei(V.UNPACK_SKIP_ROWS,xt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Dt);let re=U.isDataArrayTexture||U.isData3DTexture,Ke=X.isDataArrayTexture||X.isData3DTexture;if(U.isDepthTexture){let He=mt.get(U),ke=mt.get(X),on=mt.get(He.__renderTarget),Bh=mt.get(ke.__renderTarget);at.bindFramebuffer(V.READ_FRAMEBUFFER,on.__webglFramebuffer),at.bindFramebuffer(V.DRAW_FRAMEBUFFER,Bh.__webglFramebuffer);for(let sr=0;sr<wt;sr++)re&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(U).__webglTexture,K,Dt+sr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mt.get(X).__webglTexture,Tt,qt+sr)),V.blitFramebuffer(bt,xt,st,lt,Bt,ee,st,lt,V.DEPTH_BUFFER_BIT,V.NEAREST);at.bindFramebuffer(V.READ_FRAMEBUFFER,null),at.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||U.isRenderTargetTexture||mt.has(U)){let He=mt.get(U),ke=mt.get(X);at.bindFramebuffer(V.READ_FRAMEBUFFER,Bn),at.bindFramebuffer(V.DRAW_FRAMEBUFFER,Yo);for(let on=0;on<wt;on++)re?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.__webglTexture,K,Dt+on):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,He.__webglTexture,K),Ke?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.__webglTexture,Tt,qt+on):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ke.__webglTexture,Tt),K!==0?V.blitFramebuffer(bt,xt,st,lt,Bt,ee,st,lt,V.COLOR_BUFFER_BIT,V.NEAREST):Ke?V.copyTexSubImage3D(de,Tt,Bt,ee,qt+on,bt,xt,st,lt):V.copyTexSubImage2D(de,Tt,Bt,ee,bt,xt,st,lt);at.bindFramebuffer(V.READ_FRAMEBUFFER,null),at.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ke?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(de,Tt,Bt,ee,qt,st,lt,wt,Qt,Lt,zt.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(de,Tt,Bt,ee,qt,st,lt,wt,Qt,zt.data):V.texSubImage3D(de,Tt,Bt,ee,qt,st,lt,wt,Qt,Lt,zt):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,Bt,ee,st,lt,Qt,Lt,zt.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,Bt,ee,zt.width,zt.height,Qt,zt.data):V.texSubImage2D(V.TEXTURE_2D,Tt,Bt,ee,st,lt,Qt,Lt,zt);V.pixelStorei(V.UNPACK_ROW_LENGTH,ne),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,De),V.pixelStorei(V.UNPACK_SKIP_PIXELS,we),V.pixelStorei(V.UNPACK_SKIP_ROWS,Fe),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Sn),Tt===0&&X.generateMipmaps&&V.generateMipmap(de),at.unbindTexture()},this.initRenderTarget=function(U){mt.get(U).__webglFramebuffer===void 0&&Ct.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Ct.setTextureCube(U,0):U.isData3DTexture?Ct.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Ct.setTexture2DArray(U,0):Ct.setTexture2D(U,0),at.unbindTexture()},this.resetState=function(){M=0,T=0,E=null,at.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};function Pl(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Rl=Array.from({length:127},(n,t)=>Pl(t));function ly(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Rl[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Rl[o]?s=o:i=o}let r=(Rl[s]+Rl[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function d1(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let d=i?.pages[f];if(d&&l===i.pageSize&&(f+1)*l<=i.count)return d;let u=new Uint8Array(l*a);return d&&u.set(d.subarray(0,u.length)),u});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function od(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function f1(n,t,e){let i=od(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,ly(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function Na(n,t){let e=od(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>Pl(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Il(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=Na(i,t),l=s[t].payload,c=l.map((S,M)=>a.values[M]-S),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((S,M)=>S+M*M,0)/l.length),d=e>=0&&e<l.length?e:c.findIndex(S=>Math.abs(S)===h),u=r+Math.floor(d*o/8),g=od(i,t),x=o===32?g.getUint32(u,!0):g.getUint8(u),p=(o===4?x>>4*(d%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":d<l.length/2?"K":"V")+" "+(1+d%(s[t].latent?l.length:l.length/2)),_=t%i.pageSize*i.stride+u;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d,binary:p,raw:x,pageByte:_,name:y}}var p1=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],Oa=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],za={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},ad={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var ld=new Map;for(let[n,t]of Object.entries(ad))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){ld.set(n,t);continue}for(let e=0;e<4;e++)ld.set(n+e,t.slice(4*e,4*e+4))}var hy=n=>Oa.indexOf(n.toLowerCase()),Un=(n,t)=>Array.from({length:n},(e,i)=>t(i)),An=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),Ll=(n,t)=>n.map((e,i)=>e+t[i]);function Cr(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function uy(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var cd=new Map;function Dl(n,t,e,i){if(i?.checkpoint==="Trained"){let r=ld.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!cd.has(s)){let r=uy([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));cd.set(s,Un(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return cd.get(s)}function m1(n,t,e,i){return Dl(n,t,e,i).map(s=>An(s,n))}function Ba(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=An(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function Qn(n,t){return Un(n/2,e=>t/1e4**(2*e/n))}function dy(n,t){let e=Qn(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var Fl={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function hd(n,t=Fl){let e=hy(n);return e>=0&&t.checkpoint==="Trained"?ad.embed[e].slice():m1([1],16,"token/"+(Oa[e]??n))}function Ul(n,t={},e=null){let i={...Fl,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=p1.slice(),l=r.map(T=>hd(T,i)),c=r.map((T,E)=>{let v=Qn(16,E);return Un(16,w=>i.position==="Sinusoidal"?Math.sin(v[Math.floor(w/2)]+w%2*Math.PI/2):0)}),h=l.map((T,E)=>Ll(T,c[E])),f=h,d=i.attention==="MLA",u={GQA:2,MQA:1}[i.attention]||4,g=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((T,E)=>r[E]===T)?e.tokens.length:0,x=i.architecture==="Encoder",m=i.architecture==="Encoder\u2013decoder"?g?e.encoder:Ul(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=Un(3,T=>{let E=(x?"source/":"")+T+"/",v=(D,z,N)=>m1(D,z,E+N,i),w=(D,z)=>i.position==="RoPE"?dy(D,z):D,A=e?.layers[T],C=d1(r.length,d?4:u*8,i,g?A.store:null),R=f.map((D,z)=>{let N=z<g?A.cache[z].pre:Ba(D,i.norm),O=z<g?A.cache[z].q0:Un(4,et=>v(N.output,4,"Q"+et)),k=z<g&&!d?A.cache[z].k0:d?null:Un(u,et=>v(N.output,4,"K"+et)),H=A?.cache[z]?.payload;z>=g&&(H=d?v(N.output,4,"latent"):[...k.flatMap(et=>w(et,z)),...Un(u,et=>v(N.output,4,"V"+et)).flat()],f1(C,z,H));let{values:j}=Na(C,z),J=d?j:null,ft=d?Un(u,et=>v(J,4,"K"+et)):k;return{pre:N,payload:H,latent:J,q0:O,k0:ft,Q:O.map(et=>w(et,z)),K:Un(u,et=>d?w(ft[et],z):j.slice(et*4,et*4+4)),V:Un(u,et=>d?v(J,4,"V"+et):j.slice((u+et)*4,(u+et+1)*4))}}),P=m?g?A.memory:m.context.map(D=>({K:Un(4,z=>v(D,4,"crossK"+z)),V:Un(4,z=>v(D,4,"crossV"+z))})):null,I=R.map(({Q:D},z)=>{if(z<g){let Rt=A.rows[z];return{...Rt,heads:Rt.heads.map(Yt=>({...Yt,scores:[...Yt.scores,-1/0],weights:[...Yt.weights,0]}))}}let N=D.map((Rt,Yt)=>{let V=Math.floor(Yt*u/4),te=R.map(({K:at},pt)=>!x&&(pt>z||i.mask==="Window 4"&&z-pt>=4)?-1/0:An(Rt,at[V])/2),Y=Cr(te),Q=Un(4,at=>Y.reduce((pt,mt,Ct)=>pt+mt*R[Ct].V[V][at],0));return{group:V,scores:te,weights:Y,value:Q}}),O=v(N.flatMap(Rt=>Rt.value),16,"O"),k=Ll(f[z],O),H=k,j=null;if(P){let Rt=Ba(k,i.norm),Yt=Un(4,te=>{let Y=v(Rt.output,4,"crossQ"+te),Q=P.map(mt=>An(Y,mt.K[te])/2),at=Cr(Q),pt=Un(4,mt=>at.reduce((Ct,ue,oe)=>Ct+ue*P[oe].V[te][mt],0));return{q:Y,scores:Q,weights:at,value:pt}}),V=v(Yt.flatMap(te=>te.value),16,"crossO");j={pre:Rt,heads:Yt,update:V},H=Ll(k,V)}let J=Ba(H,i.norm),ft=i.mlp==="MoE"?Cr(v(J.output,4,"router")):[1],et=ft.indexOf(Math.max(...ft)),q=v(J.output,32,"gate"+et),nt=v(J.output,32,"up"+et),ht=q.map((Rt,Yt)=>Rt/(1+Math.exp(-Rt))*nt[Yt]),At=Dl(ht,16,E+"down"+et,i),Mt=At.map(Rt=>An(Rt,ht)*ft[et]);return{heads:N,attention:O,selfResidual:k,cross:j,residual:H,post:J,routing:ft,expert:et,gate:q,up:nt,product:ht,downWeights:At,down:Mt,output:Ll(H,Mt)}});return f=I.map(D=>D.output),{cache:R,rows:I,store:C,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:u,reuse:g,context:f.map(T=>Ba(T,i.norm).output)};let b=Ba(f.at(-1),i.norm),y=Dl(b.output,a.length,"unembed",i),_=y.map(T=>An(T,b.output)),{ranking:S,probabilities:M}=Va({vocab:a,logits:_},i.temperature);return{tokens:r,tokenCount:o,encoder:m,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:b,unembedding:y,logits:_,probabilities:M,ranking:S,groups:u,reuse:g}}function Va({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=Cr(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function kl(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function Nl(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function g1(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",d=Dl(l,4,f+(o?"latent":i+c),n.cfg),u=d[h].map((S,M)=>l[M]*S),g=u.reduce((S,M)=>S+M,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",m=x?Qn(4,e)[Math.floor(h/2)]:null,p=x?An(l,d[h^1]):null,b=x?g*Math.cos(m)+(h%2?1:-1)*p*Math.sin(m):g,y=o||!a&&i!=="Q",_=o?r.latent[h]:r[i][c][h];return{input:l,weights:d[h],terms:u,direct:g,angle:m,mate:p,before:b,value:_,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var fy=new ot("#3effdd"),py=new ot("#ff547f"),Ci=-14.37,Ol=.136,zl=n=>Math.min(.65,4.8/n);function x1(n,t){let e=zl(n.tokens.length),i=e*.384,s=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((r,o)=>{let a=t(o),l=(d,u)=>new F(Ci-.003,d,a+u),c=r.map((d,u)=>{let g=(3.5-u%8)*Ol,x=u<8?-1:1,m=l(g,x*.5*i);return{value:d,d:u,token:o,p:m,energy:Math.abs(d)/s,paint:d<0?py:fy,box:new Me().setFromCenterAndSize(m,new F(.006,.13,i*.96)),caption:n.tokens[o]+" \xB7 E"+(u+1)+" \xB7 "+d.toFixed(5),section:"Input",l:0,head:0,key:u}}),h=new Me().setFromCenterAndSize(l(0,0),new F(.006,8*Ol,2*i));function f(d){let u=Math.floor((4*Ol-d.y)/Ol),g=d.z<a?0:8;return u<0||u>=8?null:c[u+g]}return{center:a,span:e,pitch:i,cells:c,box:h,caption:"",resolve:f}})}function y1(n,t){let{center:e,span:i,pitch:s,cells:r}=n,o=i*.5,a=Math.min(o*.38,.094),l=new ot("#56e8d7"),c=(x,m,p)=>new F(x,m,p+e);function h(x,m){let p=.722-m,b=o-m,y=a-m*(2-Math.SQRT2);return[[p,b-y],[p-y,b],[-p+y,b],[-p,b-y],[-p,-b+y],[-p+y,-b],[p-y,-b],[p,-b+y]].map(([_,S])=>c(x,_,S))}let f=Math.min(.045,o*.16),u=[Ci,Ci+.073,-11.704,-11.63].map((x,m)=>h(x,m===0||m===3?f:0)),g=x=>[x.z-e,x.y];for(let x=0;x<3;x++){let m=u[x],p=u[x+1];for(let b=0;b<8;b++){let y=(b+1)%8,_=b%2===0||x!==1?8:b===1||b===5?5:4,S=[m[b],m[y],p[y],p[b]],M=S.map(T=>[T.x+13,_===4?T.z-e:T.y,o,_]);t(S,M,l)}}for(let x of[0,3]){let m=x===0?u[x].slice().reverse():u[x];t(m,m.map(p=>[...g(p),o,6]),l)}for(let{p:x,energy:m,paint:p}of r){let b=[[-1,-1],[-1,1],[1,1],[1,-1]];t(b.map(([y,_])=>new F(x.x,x.y+y*.061,x.z+_*s*.49)),b.map(([y,_])=>[_,y,m,7]),p)}}var Ha=(...n)=>new F(...n);function Eo(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function ud(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function v1(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=ud(n,t),c=s?Eo(i,e):0,h=s?zl(e)*.62:Eo(e-1,e)+zl(e)*.5,f=s?Ha(-1,.079,.081):Ha(-1,.728,.277);f.normalize();let d=Ha(0,1,0).cross(f).normalize(),u=f.clone().cross(d),g=Ha(s?Ci:-13,0,c),x=-1/0,m=[];for(let M of[Ci-.009,s?Ci+.09:-11.63])for(let T of[-.725,.725])for(let E of[-h,h]){let v=Ha(M,T,E+c).sub(g),w=v.dot(f);x=Math.max(x,w),m.push([v.dot(d),v.dot(u),w])}let p=.5*t/Math.tan(21*Math.PI/180);function b(M,T,E){let v=Math.max(...m.map(A=>A[M]+A[2]*(E/p))),w=Math.min(...m.map(A=>A[M]+A[2]*(T/p)));return{min:(v-w)*p/Math.max(E-T,32),center:A=>(v+w-(T+E)*A/p)*.5}}let y=b(0,r-n/2,o-n/2),_=b(1,t/2-l,t/2-a),S=Math.max(x+.7,y.min,_.min)*(s?1.026:1.041);return{position:g.addScaledVector(d,y.center(S)).addScaledVector(u,_.center(S)),offset:f.multiplyScalar(S)}}var Hs={x:-10.904,y:1.812},dd="#54ffd8",_1="#d09bff",b1=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],Ga=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,pd=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function md(n,t,e){let i=Qn(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function fd(n,t,e,i,s=1,r=new F){let o=pd(e,n),{cos:a,sin:l}=md(2*n,t*s,e);return r.set(Hs.x+o*a,Hs.y+o*l,i)}function M1(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=Ga(a),{x:h,y:f}=Hs,d=y=>Eo(y,l),u=y=>new F(h,f,y),g="#19283f",x="#3b5b7e",m="#6f9abf",p=(y,_,S,M)=>{t(T=>new F(h+_*Math.cos(2*Math.PI*T),f+_*Math.sin(2*Math.PI*T),y),48,S,M)};e(h,f,0,.076,.076,6.78,g);for(let y of[-1,1])e(h,f,3.34*y,.56,.574,.354,g),e(h,f,3.163*y,.435,.436,.095,x),i(h,f,3.103*y,.312,.316,.045,c?dd:m),p(y*3.134,.332,.029,m),p(y*3.191,.383,.016,x);let b=c===2?.08:.032;for(let y=0;y<l;y++){let _=u(d(y));if(s(h,f,d(y),c?.061:.087,c?m:x),c===2&&(p(d(y),.685,.013,x),p(d(y),.33,.01,g)),!c){r("Position",0,h,f,d(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let S=0;S<c;S++){let M=fd(c,y,S,d(y)),T=c===2?S===0?dd:_1:b1[S],E=new ot(T);if(s(M.x,M.y,M.z,b,T),c===2)t(P=>_.clone().lerp(M,P),1,.024,E.clone().multiplyScalar(.64)),o(M.x,M.y,M.z,.54,E);else{let P=fd(c,y,S,d(y)).lerp(_,.105);t(I=>P.clone().lerp(M,I),1,.015,E.clone().multiplyScalar(.39))}let v=Qn(2*c,y)[S],w=n.tokens[y]+" \xB7 Pair "+(S+1)+" \xB7 "+v.toFixed(5)+" rad",A=c===2?.103:.039,C=new ri(M,A),R=new F;r("Position",0,M.x,M.y,M.z,2*A,2*A,2*A,0,y,w,-1,{rotor:S},P=>P.intersectSphere(C,R)?R.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let _=c===2?y===0?dd:_1:b1[y],S=c===2?.95:y<2?.74:.48,M=Math.max(3,Math.ceil(Qn(2*c,l-1)[y]*11/(l-1)))*(l-1);t(T=>fd(c,(l-1)*T,y,d((l-1)*T)),M,c===2?.04:.019,new ot(_).multiplyScalar(S))}}function S1(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new F)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function w1(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new F)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function T1(n,t,e){let i=5.04+.61*e;return(s,r=new F)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var gn=7,Gn=13,E1=1088/2;function A1(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new F,r=new Map;function o(l,c,h,f,d,u,g,x){r.has(g)||r.set(g,new ot(g)),i[l][c].push({l:c,head:h,token:f,key:d,weight:u,tint:r.get(g),point:x})}function a(l,c){let{step:h,phase:f}=l,d=h.transfer;if(!d)return 0;let u=d==="self",g=u?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),m=0;for(let p of i[d][h.layer]){let{l:b,head:y,token:_,key:S,weight:M,tint:T,point:E}=p;if(_<h.skip||M<=0||u&&(!n(p)||t.x===b*4+y+1&&t.z>=0&&t.z!==S))continue;let v=1.2*f-.11*_/x-.03*y,w=Math.sqrt(M);for(let A=0;A<gn;A++){let C=A/(gn-1),R=v-C*.105;if(R<0||R>=1.042)continue;E(Math.min(1,R),s);let P=ve.smoothstep(R,0,.036)*(1-ve.smoothstep(R,1,1.042)),I=(.11+1.56*w)*P*(1-.9*C)**2,D=(.53+.56*w)*(1-.45*C);c[m++]=s.x,c[m++]=s.y+g,c[m++]=s.z,c[m++]=-8,c[m++]=D,c[m++]=R,c[m++]=M,c[m++]=T.r*I,c[m++]=T.g*I,c[m++]=T.b*I,c[m++]=y,c[m++]=_,c[m++]=S}}if(m>c.length)throw new Error("Attention pulse capacity exceeded");return m/Gn}return{register:o,write:a,pipes:[]}}var Wa=-10.75,Xa=2.99,C1=new ot("#54ffd8"),my=new ot("#d09bff"),gy=new ot("#ff699a"),xy=new ot("#8cdfff");function qa(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var gd=(n,t)=>n*(t?.39:.71),xd=(n,t)=>n*(.43+.25*t);function R1({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=Ga(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let f=o.length,d=s*Gn,u=r>0;for(let g=n.skip;g<f;g++){let x=h?(g+1-n.skip)/(f-n.skip):1,m=Math.min(1,t/x),p=Math.max(0,Math.min(1,m*10,(1-t)*10,1-(t-x)*10));if(!p)continue;let b=u?qa(f,g):null,y=!h&&u;for(let _=0;_<(y?16:c);_++){let S=y?a[g][_]:g/1e4**(_/c),M=y?_*Math.PI/8:S,T=y?S<0?gy:C1:h?_?my:C1:xy,E=y?.38:Math.min(.31,1.32/(.2+M));for(let v=0;v<gn;v++){let w=v/(gn-1),A=m-w*E;if(A<0)break;let C=y?M:A*M,R=u?h?gd(b.r,_):xd(b.r,S)*A:pd(_,c),P=R*Math.cos(C),I=R*Math.sin(C);u?(i[d++]=Wa-(h?.193+_*.04:.182)*r,i[d++]=Xa+(b.y+I)*r,i[d++]=(b.x+P)*r):(i[d++]=Hs.x+P,i[d++]=Hs.y+I,i[d++]=o[g].center);let D=h?.56:y?.29:.25,z=p*(1-.91*w)**2*(h?1.24:.57)*(u?r:1);i[d++]=-8,i[d++]=D*(1-.42*w),i[d++]=A,i[d++]=S,i[d++]=T.r*z,i[d++]=T.g*z,i[d++]=T.b*z,i[d++]=g,i[d++]=_,i[d++]=h?13:y?15:14}}}if(d>i.length)throw new Error("Position pulse capacity exceeded");return d/Gn}function P1(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=qa(e,i),{top:l,bottom:c,left:h,right:f}=ud(n,t),d=t*.5/Math.tan(21*Math.PI/180),u=Math.max(.53,d*Math.max(a*.99/Math.max(32,f-h),(2*o+.29)/Math.max(32,c-l))*1.055),g=(f+h-n)*u/(2*d),x=(c+l-t)*u/(2*d);return{position:new F(Wa,Xa+r-.112+x,s-g),offset:new F(-u-.26,0,0)}}var yd=.29,ti=12.02,Bl=6.14,Xi=n=>yd*(n-7.5),Ri=(n,t)=>(n-(t-1)/2)*Bl/t;function gs(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,f)=>h*s[f]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,f)=>h+Math.exp(f-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function I1(n){let t=n.ranking.length,e=Bl/t,i=16*yd,s=new Me().setFromCenterAndSize(new F(ti,0,0),new F(.028,i,Bl)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=gs(n,a);return c.map((h,f)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:f},box:new Me().setFromCenterAndSize(new F(ti,Xi(f),Ri(a,t)),new F(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(f+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+Bl*.5)/e,l=(o.y+i*.5)/yd,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function Vl(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>gs(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:Xi(a),z:Ri(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var Ao=8.56,Gs=2.765,vd=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function L1(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let f=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),d=t/(2*Math.tan(21*Math.PI/180)*f);return{target:[ti-.061,Ao+Xi(e.channel)+(a+l-t)/2/f,Ri(e.rank,19)+(n-o-r)*.5/f],offset:[-d,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ti,Ao+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function D1(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",f="#fdab4e",d="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let m of[-1,1]){i(m*3.63,.13,-.078,.137,6.18,.298,o),i(m*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+m*3.07,-.053,7.43,.086,.288,o),i(0,.13+m*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(m*3.55,p,.067,.16,.42,.125,o),i(m*3.55,p,.138,.086,.177,.016,f,!0)}let u=(m,p,b)=>({section:"Output",rank:m,key:{rank:m,channel:p},head:0,l:2,token:n.tokens.length-1,caption:b}),g=vd(n);n.ranking.forEach((m,p)=>{let{products:b}=gs(n,p),y=Ri(p,n.ranking.length);for(let[v,w]of b.entries())s(y,Xi(v),.305,.277,u(p,v,m.token+" \xB7 C"+(v+1)+" \xB7 "+w.toFixed(5)),.061,.048);let _=g*Math.abs(m.logit),S=m.logit>=0?f:d,M=Gs+Math.sign(m.logit)*_*.5;i(y,Gs,0,.296,.018,.09,a,!0),_>1e-4&&(i(y,M,.05,.177,_,.094,new ot(S).multiplyScalar(.67),!0),i(y,2*M-Gs,.061,.215,.034,.138,S,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let T=b.map(Math.abs),E=u(p,T.indexOf(Math.max(...T)),m.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,E,.033,.23),s(y,-2.526,.305,.278,E,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((m,p)=>{let b=Xi(p);e(String(p+1),l,-3.334,b,.023,.258,.213);let y=Math.abs(m)*.282/x;y>1e-4&&i(3.17+y*.5,b,.044,y,.12,.051,m<0?c:h,!0),s(-3.335,b,.306,.278,u(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,b,.361,.278,u(0,p,"C"+(p+1)+" \xB7 state "+m.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function F1({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function f(){return L1(innerWidth,innerHeight,c?h():null)}function d(p=!1,b=!1){if(!l)return;let{rank:y,channel:_}=h(),{item:S,weights:M,state:T,products:E}=gs(l,y),v=M[_].toPrecision(4)+" \xD7 "+T[_].toPrecision(4)+" = "+E[_].toPrecision(4);a.textContent=E[_].toFixed(4)+" \u2197",a.title=v,a.setAttribute("aria-label","Inspect "+S.token+", channel "+(_+1)+", "+v),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,_),p&&n(f(),b)}function u(p,b,y=c,_=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,b)),d(y,_))}function g(p){if(!p){c=!1,l=null;return}let b=!l,y=h();if((p!==l||s.options[0]?.label!==x(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((_,S)=>new Option(x(S,_),_.token))),l=p,b){let _=gs(p,y.rank).products.map(Math.abs);y.channel=_.indexOf(Math.max(..._))}u(y.rank,y.channel,!1)}function x(p,b){return p+1+" \xB7 "+b.token}r.replaceChildren(...Array.from({length:16},(p,b)=>new Option("C"+(b+1),String(b))));let m=()=>d(c);return s.onchange=r.onchange=m,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,d(!0)},{load:g,pose:f,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:d,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,u(p.rank,p.component,!0,!0))},match(p,b){let y=h();p>=0&&b>=0&&(p!==y.rank||b!==y.channel)?u(p,b):d()},step(p,b){let y=h();u(y.rank+p,y.channel+b)}}}var xs=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],Ws=(n,t)=>-9.6+7*n+3.87+.676*t;function U1(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function k1(n,t,e){let i=[],s=[U1(n,0),U1(n,1)];return xs.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,f=Math.max(...c.map(Math.abs),1e-10);c.forEach((d,u)=>{let g=u<h?0:1,x=1-2*g,m=Math.abs(d)/f,p=.37+m*1.79,b=Ws(t,l),y=(u%h-(h-1)/2)*(6.4/h),_=x>0?.935:-.56,S=_+x*p,M=l===3?.251:.233,{index:T,out:E}=s[g],v=l===3?u===E:u===T;i.push({l:t,b:l,d:u,x:b,y:(_+S)*.5,z:y,h:p,base:_,tip:S,side:x,w:M,depth:l===3?.304:.17,strength:m,value:d,token:e,tint:a,active:v,caption:o+" "+(u+1)+" \xB7 "+d.toFixed(4),key:v?{neuron:T,index:E}:l===3?32+u:u})})}),i}var Pi=8,Hl=Array.from({length:Pi},(n,t)=>{let e=t*2*Math.PI/Pi;return[Math.cos(e),Math.sin(e)]}),_d=Math.cos(Math.PI/Pi);function Co(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,f=.5*n.h/Math.abs(e.y);l=Math.max(0,h-f),c=h+f}for(let[h,f]of Hl){let d=_d-h*i-f*r,u=h*o+f*a;if(Math.abs(u)<1e-12){if(d<0)return 1/0}else u>0?c=Math.min(c,d/u):l=Math.max(l,d/u);if(l>c)return 1/0}return l>0?l:1/0}function N1(n,t,e){let[i,s,r]=xs[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let f=Math.abs(c)/a,d=.34+2.42*f,u=.52;return{b:t,d:h,value:c,tint:r,strength:f,h:d,base:u,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:u+d*.5,tip:u+d,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function O1({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function f(x,m){x.title=m,x.setAttribute("aria-label",m)}function d(x=!h(),m=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,m?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function u(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),f(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=u,i.onclick=x=>d(!0,!x.detail),r.onclick=x=>d(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function g(x,m,p){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==m&&(a.classList.toggle("resume",m),f(a,m?"Resume playback":"Pause playback"));let b=e("flyView");b.classList.contains("on")!==p&&(b.classList.toggle("on",p),f(b,p?"Leave flight":"Fly through"))}return{active:h,toggle:d,status:g,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let m=x.key.toLowerCase();return m==="h"||h()&&m==="escape"?(x.repeat||d(!h(),!0),x.preventDefault(),!0):m==="f"&&h()&&l?(x.repeat||u(),x.preventDefault(),!0):!1}}}var yy={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function z1(n,t){let e=d=>document.getElementById(d),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let d of[r,o])d.addEventListener("keydown",u=>{u.altKey||u.metaKey||u.ctrlKey||!["[","]"].includes(u.key)||(u.preventDefault(),t(u.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function f(d){c=d,h=null;let{steps:u,startAt:g,duration:x,prefill:m}=c,p=1e3/(x+m);a.replaceChildren();for(let[b,y]of u.entries()){let _=g(b)*p,S=g(b+1)*p-_,M=document.createElementNS(l,"rect");M.setAttribute("x",_),M.setAttribute("width",Math.max(1,S-Math.min(3,.14*S))),M.setAttribute("height",7),M.setAttribute("rx",1.8),M.setAttribute("fill",yy[y.section]||"#9bfafa"),a.append(M)}}return function(d,u){if(d!==c&&f(d),h===u)return;let g=c.steps.indexOf(u);if(g<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[g].classList.add("selected"),h=u;let x=g+1+" of "+c.steps.length+" \xB7 "+u.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=g===0,i.title=i.disabled?"Start of pass":c.steps[g-1].label+" \xB7 [",s.disabled=g===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[g+1].label+" \xB7 ]"}}function Ya(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function Gl(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function B1(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(Ya(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function V1(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),d=new Set([6,Math.floor(h)]),u=m=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(m)))),g=m=>d.add(Math.min(Math.floor(h),Math.max(6,Math.round(m))));for(let m of[0,.5,1])u(n-m*e),g(t-m*i);for(let m of o)u(Math.ceil(m.right+6)),u(Math.floor(m.left-e-6)),g(Math.ceil(m.bottom+6)),g(Math.floor(m.top-i-6));let x=(m,p,b)=>Math.max(0,p-m,m-p-b);for(let m of[40,19,8]){u(n+m),u(n-e-m),g(t+m),g(t-i-m);let p=null,b=1/0;for(let y of d){let _=o.filter(M=>y+i+6>M.top&&M.bottom+6>y),S=x(t,y,i);for(let M of f){if(_.some(C=>M+e+6>C.left&&C.right+6>M))continue;let T=x(n,M,e),E=T*T+S*S;if(E<m*m)continue;let v=M+e*.5-n,w=y+i*.5-t,A=E+.085*v*v+.035*w*w+Math.max(0,w)*1.5;A<b&&(p={left:M,top:y},b=A)}}if(p)return p}return null}function vy(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function H1(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let u of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#readout,#labels button,#twins button")){let g=u.getBoundingClientRect();g.width&&g.height&&getComputedStyle(u).visibility!=="hidden"&&l.push(g)}let c=n.getBoundingClientRect(),h=u=>V1(i,s,c.width,c.height,innerWidth,innerHeight,u),f=vy(r,t),d=f?h([...l,f])||!o&&h(l):h(l);n.style.visibility=d?"visible":"hidden",d&&(n.style.transform="translate3d("+d.left+"px,"+d.top+"px,0)")}return function(c,h,f,d,u=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",f),r=d,o=u,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Rr={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},_y=[3,4,5,6,7,10],G1=["Auto","All queries","Last query"];function by({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,entrance:o,query:a}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(o)?"flight/1/"+o:t===2&&a>=0?"flight/2/dial":r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Rr.architecture[1]?"flight/dual":"flight/"+t+(_y.includes(t)?"/"+(e+1):"")}function W1(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:d}=n,u=new URLSearchParams([["view","1"]]);for(let[g,x]of Object.entries(Rr))r[g]!==x[0]&&x.includes(r[g])&&u.set(g,r[g]);return r.temperature!==1&&u.set("temperature",r.temperature),d==="Linear"&&u.set("height","Linear"),f!=="Auto"&&G1.includes(f)&&u.set("beams",f),o||(n.projected&&n.wall&&(u.set("rank",n.wall.rank+1),u.set("c",n.wall.channel+1),n.zoom&&u.set("zoom","1")),(s||i===4)&&a>=0&&u.set("h",a+1),(s||i===1||i===2)&&l>=0&&u.set("q",l+1),s&&c>=0&&u.set("k",c+1),i===1&&h>=0&&u.set("c",h+1)),t&&(u.set("prompt",n.text),r.architecture===Rr.architecture[1]&&u.set("source",r.source)),e&&n.angle&&u.set("pose",n.angle.map(g=>Number(g.toFixed(5))).join(",")),"#"+by(n)+"?"+u.toString()}function My(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function X1(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Rr)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Rr.architecture[1]&&(i.source=a),{cfg:i,head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:G1.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:My(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function q1(n){let t=d=>document.getElementById(d),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let d=new URL(location.href);d.search="",d.hash=W1(l,r.checked,o.checked),i.value=d.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",d=>{if(d.target!==e)return;let u=e.getBoundingClientRect();(d.clientX<u.left||d.clientX>u.right||d.clientY<u.top||d.clientY>u.bottom)&&h()}),s.onclick=async()=>{let d=i.value;try{await navigator.clipboard.writeText(d),d===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function Y1(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let u=n.scrollHeight;u>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),u)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",u=>{a()&&u.button===0&&u.target.closest("button")&&u.preventDefault()}),s.addEventListener("click",u=>{a()&&u.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",u=>{u.isComposing||u.keyCode===229||(u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),n.blur()),u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let u=window.visualViewport,g=u&&a()?Math.max(0,innerHeight-u.height-u.offsetTop):0;g>1?s.style.bottom=g+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let d=0;return new ResizeObserver(([u])=>{d!==u.contentRect.width&&(d=u.contentRect.width,a()?l():h())}).observe(t),{settle:h}}var Xs=(...n)=>new F(...n),Ka=n=>n?9.43:5.64;function Wl(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=Ka(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function bd(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=Wl(n,t),c=[];function h(d,u,g,x,m,p){for(let b of[d,u])for(let y of[g,x])for(let _ of[m,p])c.push(Xs(b,y,_))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let d=0;d<=16;d++){let u=d/16,g=(n===1?.46:1.5+.75*f)*Math.sin(u*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(Xs(x,g,f*(u-.5)))}return c}function K1(n,t,e,i){let s=e/i<.76,{rise:r}=Wl(n,s),o=Xs(-7.97+7*t,.62+r,0),a=(s?Xs(-14.22,3.84,4.18):Xs(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return Za(o,bd(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function Za(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=Xs().crossVectors(Xs(0,1,0),e).normalize(),f=Xs().crossVectors(e,h),d=.5*s/Math.tan(21*Math.PI/180);function u(p,b,y){let _=b/d,S=y/d,M=-1/0,T=1/0;for(let E of t){let v=E.dot(p),w=E.dot(e);M=Math.max(M,v+S*w),T=Math.min(T,v+_*w)}return{d:(M-T)/(S-_),shift:E=>(M+T-(S+_)*E)*.5}}let g=u(h,r-i*.5,o-i*.5),x=u(f,s*.5-l,s*.5-a),m=Math.max(c,g.d,x.d);return n.addScaledVector(h,g.shift(m)).addScaledVector(f,x.shift(m)),{position:n,offset:e.multiplyScalar(m)}}function Xl(n,t){let e=n/t<.94,i=(e?new F(-44,65,1.2):new F(-16.92,30,36)).normalize(),s=new F(-1,0,-5.2),r=[];function o(g,x,m,p,b,y){for(let _ of[g,x])for(let S of[m,p])for(let M of[b,y])r.push(new F(_,S,M).sub(s))}o(-14.72,12.53,.34,7.05,-14.43,-7.51),o(-14.45,12.3,-4.41,.4,-14.03,-7.86),o(-9.41,7.75,1.1,8.35,-6.6,-4.13),o(-14.81,16.32,-4.41,3.25,-4.29,4.53),o(-11.85,10,3,6.4,-4.29,3.72),o(12.18,16.22,1.6,5.09,-3.16,3.16);let a=t<465,l=a?67:t<=600&&n<=560?164:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:103,c=n<761?.02*t+104:.04*t+115,h=t-(a?96:c+(e&&t>620?54:0)),f=n>=1170?171:n>850?156:n<=600?32:58,d=n-(n<=760?43:77);return{envelope:r.map(g=>g.clone().add(s)),...Za(s,r,i,n,t,{left:f,rightEdge:d,top:l,bottom:h},32)}}function Z1(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let c of i)c.onclick=()=>t(c.dataset.route);let s,r,o,a;function l(){let c=innerWidth,h=innerHeight,f=o,d=T=>{let E=T.project(n);return{x:(.5+E.x*.5)*c,y:(.5-E.y*.5)*h}};function u(T,E,v,w){let A=T.offsetWidth,C=T.offsetHeight;if(E=Math.round(E-A*.5),v=Math.round(v-C*.5),E<3||E+A>c-3||v<3||v+C>h-3||g.some(R=>E+A+4>R.left&&E-4<R.right&&v+C+4>R.top&&v-4<R.bottom)){T.hidden=!0;return}T.style.transform="translate3d("+E+"px,"+v+"px,0)",T.dataset.dir=w,g.push({left:E,right:E+A,top:v,bottom:v+C})}let g=["header","#hud","#map","#camera","#mini","footer"].map(T=>document.querySelector(T).getBoundingClientRect()),x=g.length,[m,p,b]=i;for(let T of i)T.hidden=!1;let y=f.map(T=>d(T.clone())),_=Math.min(...y.map(T=>T.y)),S=Math.max(...y.map(T=>T.y));function M(T){let E=1/0,v=b.offsetWidth*.5+7;for(let w of y){Math.abs(w.x-T)<=v&&(E=Math.min(E,w.y));for(let A of y)if(!(w.x>=A.x))for(let C of[T-v,T+v])C>w.x&&C<A.x&&(E=Math.min(E,w.y+(A.y-w.y)*(C-w.x)/(A.x-w.x)))}return E}if(h<=600&&c<=560&&h>=510){let T=_-21;u(m,c*.5-99,T,"none"),u(b,c*.5,T,"none"),u(p,c*.5+99,T,"none")}else if(c/h<.94){let T=d(new F(-1,3.2,-11)).x,E=d(new F(-1,0,0)).x;u(m,T,_-25,"down"),u(p,E,_-25,"down"),u(b,(T+E)*.5,S+28,"up")}else{let T=d(new F(-14.3,2.67,-11)),E=d(new F(-14.4,.2,0)),v=Math.min(...y.map(C=>C.x)),w=d(new F(-1,7,-5));u(m,v-62,T.y,"right"),u(p,v-62,E.y,"right");let A=w.x-.072*c;if(u(b,A,M(A)-25,"down"),m.hidden&&p.hidden&&h>=650){m.hidden=p.hidden=!1;let C=Math.max(...y.map(R=>R.x));u(m,C+62,T.y,"left"),u(p,C+62,E.y,"left")}}if(b.hidden&&h<465){b.hidden=!1;let T=Math.max(...y.map(E=>E.x));u(b,T+73,.331*h,"left")}if(i.some(T=>T.hidden)&&h>620){let T=_-24,E=g[1].right+7,v=g[4].bottom>T-17?g[4].left-5:c-12,w=(E+v)/2;if(v-E>320){g.length=x;for(let A of i)A.hidden=!1;u(m,w-115,T,"none"),u(b,w,T,"none"),u(p,w+115,T,"none")}}}return c=>{if(!c){e.hidden||(e.hidden=!0);return}let h=innerWidth+"x"+innerHeight;if(h!==s){s=h,a=!0;let{position:d,offset:u,envelope:g}=Xl(innerWidth,innerHeight);r=d.add(u),o=g}let f=n.position.distanceToSquared(r)<1e-5;e.hidden===f&&(e.hidden=!f),f&&a&&(a=!1,l())}}function qi(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function j1(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var ql=-2.37;function Yl({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var Md=(...n)=>new F(...n);function J1(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function d(T,E,v,w,A,C){for(let R of[T,E])for(let P of[v,w])for(let I of[A,C])f.push(Md(R,P,I))}if(r===4&&!o){let T=Md(-7.97+7*(a-1),.62+Ka(h),0);f=bd(t.tokens.length,h).map(E=>E.add(T))}else o==="source"?d(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((T,E)=>{let{x:v,z:w,height:A}=qi(E,t.ranking,t.heightScale);d(v-.46,v+.46,-2.88,A-2,w-.57,w+.57)}):f=n.subject();if(!f?.length)return;let u=new Me().setFromPoints(f).getCenter(Md());f.forEach(T=>T.sub(u));let g=document.getElementById("narrator").getBoundingClientRect(),x=g.left>l*.5,m=l>1100&&c>630,p=x?58:m?88:l>760?139:c<=630?69:150,b=x?c-14:g.top-14,y=x?14:m?180:l>760?57:20,_=x?g.left-16:l>760?l-74:l-20,S={left:y,rightEdge:_,top:Math.min(p,b-120),bottom:b};if(s){let T=l>600&&c<=630;l>760||T?(S.left=m?174:22,S.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,S.top=T?60:m?86:142,S.bottom=c-17):(S.left=15,S.rightEdge=l-15,S.top=60,S.bottom=c*.42-12)}let M=i.clone().normalize();return Za(u,f,M,l,c,S,r===8?13:6.8)}var qs=n=>document.getElementById(n),Sy=n=>(100*n).toFixed(2)+"%",Ro=za.heldout,wy=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${Ro.initial.nll.toFixed(3)} \u2192 ${Ro.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${Ro.initial.correct} \u2192 ${Ro.trained.correct} of ${Ro.targets}</b></div></div>
<p>The full decoder learned on ${za.train.sentences} short sentences about machines, light, time and space. These results use ${Ro.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${za.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*za.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function $1(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",wy);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let d of qs("bases").children){let u=d.textContent;d.setAttribute("aria-pressed",String(t.cfg.checkpoint===u)),d.onclick=()=>i(u)}qs("modelPrompt").textContent=t.tokens.join(" ");for(let d of qs("examples").children)d.onclick=()=>s(d.textContent);let l=t.tokens.filter(d=>!Oa.includes(d.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(d=>d.lesson.steps);qs("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((d,u)=>({token:d,p:a.map(g=>g.probabilities[u]),peak:Math.max(...a.map(g=>g.probabilities[u]))})).sort((d,u)=>u.peak-d.peak);for(let{token:d,p:u}of f){let g=document.createElement("button");g.className="compareRow";let x=t.ranking.findIndex(m=>m.token===d);g.innerHTML="<span></span><span></span><span></span>",g.children[0].textContent=d,u.forEach((m,p)=>{let b=g.children[p+1];b.style.setProperty("--pct",100*m+"%"),b.textContent=Sy(m),b.title=String(m)}),g.onmouseenter=()=>o(x),g.onmouseleave=()=>o(),g.onclick=()=>r(x),qs("odds").append(g)}qs("moreWords").onclick=()=>{let d=qs("odds").classList.toggle("expanded");qs("moreWords").textContent=d?"Top five \u2191":"All 19 words \u2193"}}var Yi=(...n)=>new F(...n),{smoothstep:Sd}=ve,Pr=2450,Q1=3700;function Ty({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=qi(t,n,s),l=Yi(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new Ns(i?[l,Yi(r,a-1.02,o),Yi(13.48,5.38,3.61),Yi(6.88,6.77,4.4),Yi(-1.1,6.68,4.15),Yi(-8.2,5.65,4.08),Yi(-12.52,3.68,h+.48),Yi(-13,1.134,h)]:[l,Yi(r,a-1.17,o),Yi(r,a-.54,o)])}function tm(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(u,g)=>new he({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:$n,vertexShader:u,fragmentShader:g}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function d(u){f(),o=u,a=Ty(u),l=new me(new ba(a,u.loop?112:8,.037,6),s);let g=new pe,x=[],m=[],p=u.loop?608:54;for(let b=0;b<p;b++)x.push(...a.getPointAt(b/p).toArray()),m.push(b/p,b*.61803399%1,b*.821955%1);g.setAttribute("position",new $t(x,3)),g.setAttribute("seed",new $t(m,3)),c=new ai(g,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[u.token],values:[hd(u.token,u.cfg)]}}return u=>{if(!u||u.elapsed>(u.loop?Pr:Q1))return f(),null;u!==o&&d(u);let g=u.elapsed/(u.loop?Pr:Q1),x=Sd(g,0,u.loop?1:.28),m=Sd(g,0,.075)*(u.loop?1:1-Sd(g,.77,1));return e.head.value=x,e.alpha.value=m,{step:h,sample:!0,pose:a.getPointAt(x),phase:g,fade:m}}}var Ii=n=>document.getElementById(n),wd=n=>(100*n).toFixed(3)+"%";function em(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Ii("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+wd(n.p),Ii("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Ii("usedTemperature").textContent=String(c),Ii("resumeLoop").hidden=!e,e&&(Ii("resumeLoop").onclick=e);let h=Ii("cdf"),f=Ii("probe"),d=Ii("bands"),u=0;for(let[x,m]of s.entries()){let p=x===s.length-1?1:Math.min(1,u+m.p),b=u+(p-u)/2,y=document.createElement("span");y.style.width=m.p*100+"%",y.title=m.token+" \xB7 "+wd(m.p),h.append(y);let _=document.createElement("button");_.title="["+u+", "+p+")",_.disabled=!(u<p),_.innerHTML="<span></span><span></span><span></span>",_.children[0].textContent=x+1+"  "+m.token,_.children[1].textContent=wd(m.p),_.children[2].textContent="\u03A3 "+p.toFixed(6),_.onclick=()=>g(b),x===r&&_.classList.add("actual"),d.append(_),u=p}function g(x){f.value=x;let m=kl(n,x);Ii("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+m.token+`
[`+m.low.toFixed(7)+", "+m.high.toFixed(7)+")",Ii("probeWord").title=x+" in ["+m.low+", "+m.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,b)=>{p.classList.toggle("chosen",b===m.rank),d.children[b].setAttribute("aria-pressed",String(b===m.rank))})}f.oninput=()=>g(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),Ii("originalDraw").onclick=()=>g(o),g(o)}var Td=[3,4,5,6,7,10,"encoder","cross"],nm={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function Ey(n,t){if(!nm[n])return null;let[e,i,s,...r]=nm[n];return{x:e+(Td.includes(n)?7*t:0),y:i,z:s,size:r}}function sm(n,t){let e={tone:{value:new ot},dimensions:{value:new F}},i=new he({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:$n,vertexShader:`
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
    }`}),s=new me(new _n,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var im=n=>document.querySelector(n);function rm({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=im("#content"),h=n.map(([S,M,T],E)=>({stage:E,name:S,tone:T,count:e.filter(v=>v.stage===E).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let d=Math.max(0,h.findIndex(S=>S.stage===i)),u=0,g=[],x=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let m=f.querySelector(".blockSwitch div");for(let S=0;S<3;S++){let M=document.createElement("button");M.textContent=String(S+1),M.setAttribute("aria-label","Block "+(S+1)),M.onclick=()=>p(S),x.push(M),m.append(M)}function p(S){s=(S+3)%3,x.forEach((M,T)=>M.setAttribute("aria-pressed",String(T===s))),g.forEach(([M],T)=>{let{stage:E}=h[T];M.href="#flight/"+(r&&E===0?"dual":E)+(Td.includes(E)?"/"+(s+1):"")}),b(d,u)}function b(S,M,T=!1){d=S,u=Math.max(0,Math.min(M,g[S].length-1));let E=g[d][u],{stage:v,tone:w}=h[d];im("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=Td.includes(v)?"Block "+(s+1):"Block";for(let A of g)A[0].parentNode.classList.toggle("highlighted",A.includes(E));if(t.locate(Ey(v,s),w),T){E.focus({preventScroll:!0});let A=c.closest("aside"),C=E.getBoundingClientRect(),R=A.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;C.top<P?A.scrollTop+=C.top-P-4:C.bottom>R.bottom-4&&(A.scrollTop+=C.bottom-R.bottom+8)}}function y(S,M){let T=(d+M+h.length)%h.length;b(T,Math.max(0,u+S),!0)}for(let[S,{name:M,stage:T,count:E,tone:v}]of h.entries()){if(T==="encoder"){let R=document.createElement("small");R.textContent="Encoder\u2013decoder",f.append(R)}let w=document.createElement("div");w.className="destination",w.style.setProperty("--tone",v);let A=document.createElement("a");A.textContent=M,A.setAttribute("aria-label","Fly to "+M),T===i&&A.setAttribute("aria-current","location"),A.dataset.place=T,A.onclick=R=>{R.ctrlKey||R.shiftKey||R.altKey||R.metaKey||(R.preventDefault(),a(A.hash))};let C=[A];if(E){let R=document.createElement("button");R.textContent=E,R.title="Browse "+E+" entries",R.setAttribute("aria-label","Browse "+E+" "+M+" entries"),R.onclick=()=>l(T),C.push(R)}C.forEach((R,P)=>{R.onfocus=()=>b(S,P),R.onpointerenter=I=>{I.pointerType!=="touch"&&b(S,P)},w.append(R)}),g.push(C),f.append(w)}c.replaceChildren(f),p(s);let _=()=>{let S=innerWidth/innerHeight,M=innerWidth<=760,T=(M?new F(-10,49,17):new F(-11,32,23)).multiplyScalar(M?Math.max(1,.66/S):Math.max(.91,1.67/S));r&&T.multiplyScalar(M?1.05:1.16),t.fly(new F(0,.22,r?-4.9:.61),T)};return _(),b(d,0,!0),{view:_,end(){t.locate(null),f.remove()},key(S){let M={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(M[S])return y(...M[S]),!0;if(S==="[")p(s-1);else if(S==="]")p(s+1);else return!1;return!0},pad(S){if(S(1)){o();return}(S(4)||S(5))&&p(s+(S(4)?-1:1)),(S(12)||S(13))&&y(0,S(12)?-1:1),(S(14)||S(15))&&y(S(14)?-1:1,0),S(0)&&g[d][u].click()}}}function Li(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],d=(t?f.cross:f).heads[s],u=t?h.memory:h.cache,g=t?s:d.group,x=t?d.q:h.cache[c].Q[s],{weights:m,scores:p,value:b}=d,y=m.indexOf(Math.max(...m)),_=l[r]===void 0?y:r,S=u[_].K[g],M=u[_].V[g],T=x.map((v,w)=>v*S[w]/Math.sqrt(x.length)),E=M.map(v=>v*m[_]);return{queries:a,keys:l,q:c,h:s,k:_,group:g,Q:x,K:S,V:M,weights:m,scores:p,value:b,scaled:T,contribution:E,layer:e,cross:t,best:y}}var ys=n=>Number(n.toPrecision(6)).toString(),om=n=>document.getElementById(n),am=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function cm(n,t,e,i,s){let r=n.source?t.encoder:t,o=g1(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:d,storage:u,value:g,input:x,weights:m,terms:p,reconstructed:b}=o,y=i==="Q"||b?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),_=om("dotTerms"),S=i==="Latent"?y:y+" \xB7 "+i;_.querySelector("summary").textContent=S+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let M=_.querySelector(".dotMath");M.replaceChildren();let T=A=>{let C=document.createElement("p");C.textContent=A,M.append(C)};T("Dot product of "+(b?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+ys(f)),c!==null&&(T("RoPE \xB7 \u03B8 = "+ys(c)+" rad at position "+e),T(ys(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+ys(h)+") \xD7 sin \u03B8 = "+ys(d))),u&&T(u+" write and read \xB7 "+ys(d)+" \u2192 "+ys(g)+" \xB7 \u0394 "+ys(g-d));let E=om("factor");E.hidden=!0;let v=Math.max(1e-12,...p.map(Math.abs)),w=_.querySelector("tbody");w.replaceChildren();for(let[A,C]of p.entries()){let R=w.insertRow();for(let D of[A+1,x[A],m[A],C]){let z=R.insertCell();z.textContent=ys(D),z.title=D,z.dataset.exact=D}let P=R.lastElementChild,I=document.createElement("button");I.textContent=P.textContent,I.style.setProperty("--bar",100*Math.abs(C)/v+"%"),I.style.setProperty("--ink",C<0?"#ff529443":"#32ffee32"),I.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+C),I.setAttribute("aria-pressed","false"),I.setAttribute("aria-controls","factor"),I.onclick=()=>{let D=I.getAttribute("aria-pressed")==="true";for(let N of w.querySelectorAll('[aria-pressed="true"]'))N.setAttribute("aria-pressed","false");if(E.hidden=D,D)return;I.setAttribute("aria-pressed","true"),E.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+m[A]+" = "+C;let z=I.getBoundingClientRect().bottom+8-E.getBoundingClientRect().top;z>0&&(_.closest("aside").scrollTop+=z)},P.replaceChildren(I)}return i!=="Q"&&!b&&i!=="Latent"?l*4/r.groups:l}var ei=n=>document.getElementById(n),Ay=`<section id="signal">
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
${am}
<p id="stepDescription"></p>
</section>`;function Cy(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Ed(n,t,e,i,s=()=>{}){n("Live tensor",Ay,!0);let r=ei("packetLane"),o=0,a;ei("priorStep").onclick=()=>t(-1),ei("nextStep").onclick=()=>t(1),ei("resumeSignal").onclick=e;function l({step:c},h,f){if(c===a)return;let d=h.indexOf(c);a=c,ei("stepName").textContent=d+1+" / "+h.length+" \xB7 "+c.label,ei("priorStep").disabled=d===0,ei("nextStep").disabled=d===h.length-1;let u=Math.max(c.focus,c.skip);i=i>=u&&i<c.tokens.length?i:c.tokens.length-1,r.replaceChildren();for(let M=u;M<c.tokens.length;M++)r.add(new Option(M+1+" \xB7 "+c.tokens[M],M));r.value=i,r.disabled=r.length<2;let g=!!c.values.length,x=ei("flowCells");x.classList.toggle("vocabulary",!g);let m=c.source?f.encoder:f,p=c.label.includes("Q \xB7 "),b="Q",y=ei("roles");y.hidden=ei("dotTerms").hidden=!p,ei("dotTerms").open=!1,y.replaceChildren();let _=(g?" Mint is nonnegative. Pink is negative.":"")+(c.skip&&c.values.length>1?" "+c.skip+" cached tokens skipped.":"");if(p)for(let M of["Q","K","V",...m.cfg.attention==="MLA"?["Latent"]:[]]){let T=document.createElement("button");T.textContent=M,T.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[M],T.onclick=()=>{b=M,S()},y.append(T)}function S(){for(let w of y.children)w.setAttribute("aria-pressed",String(b===w.textContent));let M=p&&m.layers[c.layer].cache[i],T=b==="Q"?Cy(c,f.cfg):b==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[b]+" as read by attention. "+(M.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");ei("stepDescription").textContent=T+_+(p?" Expand the products and select a bar for full precision.":"");let E=b==="Latent"?M.latent:b!=="Q"?M[b].flat():g?c.values[i-c.focus]:c.label==="Logits"?f.logits:f.probabilities;o>=E.length&&(o=0),x.replaceChildren();let v=w=>{o=w;for(let[R,P]of Array.from(x.children).entries())P.setAttribute("aria-pressed",String(R===w));ei("datum").textContent=(g?"C"+(w+1):f.vocab[w])+" = "+E[w];let A=p?cm(c,f,i,b,w):null,C=A===null?w:4*A+w%4;l.highlight=()=>s(c,i,C),l.highlight()};for(let[w,A]of E.entries()){let C=document.createElement("button"),R=g?"C"+(w+1):f.vocab[w];C.title=R+" = "+A,C.setAttribute("aria-label",C.title),C.dataset.value=A,C.textContent=g?A.toFixed(3):R+" "+A.toFixed(3),C.style.setProperty("--fill",A<0?"255 64 138":"31 255 209"),C.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(A))),C.onclick=()=>v(w),x.append(C)}v(o)}r.onchange=()=>{i=+r.value,S()},S()}return l}var ja={self:2.69,cross:3.15,mlp:6.22};function lm(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,d){let u=0;for(let x=1;x<f.length;x++)Math.abs(f[x])>Math.abs(f[u])&&(u=x);let g=Math.sqrt(f.reduce((x,m)=>x+m*m,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:u,rms:g,at:-9.6+s*7+ja[l],before:e[u],update:f[u],after:d[u]}),e=d},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function Ad(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var hm=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var um=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),Kl=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function Ja(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,d,u,g,x=0,m=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:d,values:u,readout:g,layer:x,focus:m,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:d,store:u}]of r.entries()){let g=-9.6+7*h,x=(y,_,...S)=>l(g+y,"Block "+(h+1)+" \xB7 "+_,...S,h),m=d.at(-1),p=o.norm,b=y=>d.map(_=>_[y]);x(0,p,"Normalization",f.map(y=>y.pre.output),Kl(p,f.at(-1).pre)),x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+u.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",d.map(y=>y.heads.flatMap(_=>_.value)),"Head 1 \xB7 "+um(m.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",b("attention"),"Output projection \xB7 C1 "+m.attention[0].toFixed(4)),x(ja.self,"Residual","Residual",b("selfResidual"),"After attention \xB7 C1 "+m.selfResidual[0].toFixed(4)),m.cross&&(x(2.805,p,"Normalization",d.map(y=>y.cross.pre.output),Kl(p,m.cross.pre)),x(2.92,"Cross-attention","Cross-attention",d.map(y=>y.cross.update),"Source \xB7 "+um(m.cross.heads[0].weights)),a.at(-1).transfer="cross",x(ja.cross,"Residual","Residual",b("residual"),"After cross-attention \xB7 C1 "+m.residual[0].toFixed(4))),x(3.42,p,"Normalization",d.map(y=>y.post.output),Kl(p,m.post)),x(4.88,"Feed-forward","Feed-forward",b("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(m.routing.length>1?" \xB7 Expert "+(m.expert+1):"")),x(ja.mlp,"Residual","Residual",b("output"),"After MLP \xB7 C1 "+m.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2);else{let h=e.ranking.slice(0,3).map(d=>d.token+" "+(100*d.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+Kl(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function Py(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function dm(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=Ja(n),l=i?Ja(n,!0):[],c=[...l,...a];function h(g){let x=g<i,m=x?(g/i-r)/o:((g-i)/t-s)/(1-s);return{...Py(x?l:a,m),elapsed:g,done:g>=i+t}}function f(g){return g<l.length?(r+g/l.length*o)*i:i+t*(s+(1-s)*(g-l.length)/a.length)}function d(g){return f(Math.min(c.length-1,Math.max(0,g))+.33)}function u(g){return g<=0?0:g>=c.length?t+i:g===l.length?i:f(g)}return{steps:c,trace:h,seek:d,startAt:u,prefill:i,duration:t}}function $a(n,t){let e=n/t,i=e<.9,s=i?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t);return{target:[-1.6,.02,0],offset:(i?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(r=>s*r)}}var ui=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function fm(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var Iy=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],Ly={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function Dy(n){let t=ui.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[fm(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=fm(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,d=1]=Iy[o],u=t[o]++,g=Math.ceil(e[o]/d),x=Math.floor(u/g),m=u%g,p=h<0?-1:1,b=Math.min(g,e[o]-g*x),y=Math.ceil(b/f),_=[l+7*x+p*(m%f-(f-1)/2)*.38,c+.36*(y-1-Math.floor(m/f)),h];return{id:a,stage:o,bank:x,point:_,index:u,total:e[o],banks:d,side:p,rack:{center:[l+7*x,c+.18*(y-1),h],cols:f,rows:y},raw:r,search:(ui[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}async function pm(){let n=Dy(Object.fromEntries(await Promise.all(Object.entries(Ly).map(async([t,e])=>{let i=await fetch("./data/"+e+".json");if(!i.ok)throw Error(e);return[t,await i.json()]}))));if(n.length!==256||new Set(n.map(t=>t.id)).size!==256)throw Error("Incomplete atlas");return n}var Po=n=>document.querySelector(n),kn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Qa=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Rd=n=>n.raw.slug||n.raw.id,Cd=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],mm={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},Zl=["#66e6db","#9daeff","#ffbd80","#f599be"];function Fy(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+Zl[i%Zl.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+Zl[i%Zl.length]+'"><span>'+kn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function Uy(n,t){return n==="composition"?Fy(t):n==="formula"?'<code class="formula" role="math">'+kn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+kn(e)+'">'+kn(e)+"</button>").join(""):n==="claimX"?kn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":kn(t)}function ky(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function Ny(n,t){let e=n.raw,i=t.raw;return Rd(n)===Rd(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Pd(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function gm(n,t,{panel:e,close:i,highlight:s}){let r=ui.map((f,d)=>n.filter(u=>u.stage===d)),o=n.map(f=>{let d=f.raw,u=Qa(d.name);return{entry:f,name:u,compact:u.replaceAll(" ",""),slug:Qa(Rd(f)),aliases:(d.aliases||[]).map(Qa),terms:Qa(f.search+" "+JSON.stringify(d.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let d=ui[f.stage]+(Cd(f)===ui[f.stage]?"":" / "+Cd(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+kn(f.raw.name)+"<small>"+kn(d)+" \xB7 "+kn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,d=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+ui.map((p,b)=>'<option value="'+b+'">'+p+" \xB7 "+r[b].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let u=Po("#query"),g=Po("#district"),x=Po("#matches");u.value=d,g.value=f;function m(){s(null);let p=Qa(u.value),b=p.split(" "),y=o.filter(({entry:_})=>g.value==="-1"||_.stage===+g.value).map(_=>({e:_.entry,score:ky(_,p,b)})).filter(_=>_.score>=0).sort((_,S)=>S.score-_.score);x.innerHTML=y.map(({e:_})=>l(_)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(Po("#resetFilter").onclick=()=>c()),Po("#total").textContent=y.length+" of "+n.length+" entries"}u.oninput=g.onchange=m,m(),u.focus(),d&&u.select(),u.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let b=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;b?b.focus():p.key==="ArrowUp"&&u.focus()},x.onfocusin=x.onpointerover=p=>{let b=p.target.closest("a");b&&s(a.get(b.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(f){let{raw:d,stage:u,bank:g,banks:x}=f,m=r[u],p=t[u][2],b=ui[u]+(x>1?" / Block "+(g+1):""),y=v=>"#node/"+m[(f.index+v+m.length)%m.length].id,_=Cd(f),S=(_===ui[u]?"":_+" \xB7 ")+d.family+" \xB7 "+d.year,M='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+m.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+ui[u]+"</button></div>",T=Object.keys(mm).filter(v=>d[v]!=null&&String(d[v])!=="").map(v=>"<dt>"+mm[v]+'</dt><dd data-field="'+v+'">'+Uy(v,d[v])+"</dd>").join(""),E=n.filter(v=>v!==f).map(v=>({other:v,score:Ny(f,v)})).filter(v=>v.score>0).sort((v,w)=>w.score-v.score).slice(0,3);e(b,'<article class="entry" style="--tone:'+p+'">'+M+'<div class="stamp">'+kn(S)+"</div><h2>"+kn(d.name)+'</h2><p class="intro">'+kn(d.mechanism||d.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Pd(f)+'">Fly to '+(u?t[u][0]:"stack")+" \u2197</a></div><dl>"+T+'</dl><a class="source" target="_blank" rel="noopener" href="'+kn(d.sourceUrl)+'">'+kn(d.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+E.map(({other:v})=>l(v)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+kn(JSON.stringify(d))+"</pre></details></article>"),Po("#nearby").onclick=()=>c(u);for(let v of document.querySelectorAll("[data-tag]"))v.onclick=()=>c(-1,v.dataset.tag)}return{open:h,search:c}}function xm(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),f=e/(2*Math.tan(21*Math.PI/180)),d=i[2]+s*.19,u=o||l-a<468||h-c<290,g=u?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),m=u?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=f/m,b=-.136+s*(i[0]-g[0])*.075,y=.102+(i[1]-g[1])*.06,[_,S,M,T]=[Math.sin(b),Math.cos(b),Math.sin(y),Math.cos(y)],E=(t-a-l)*.5/m,v=(c+h-e)*.5/m;return{target:[g[0]+s*(S*E-M*_*v),g[1]+T*v,d-s*(_*E+M*S*v)],offset:[s*_*T*p,M*p,s*S*T*p]}}function ym(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-An(n,t)}function Oy(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,m)=>r/n.vocab.length+(m===t?1-r:0)),a=Cr(n.logits),l=a.map((x,m)=>x-o[m]),c=l.map(x=>s.map(m=>x*m)),h=Math.sqrt(c.reduce((x,m)=>x+An(m,m),0)),f=i==="Clip 1.0"&&h>1?1/h:1,d=n.unembedding.map((x,m)=>x.map((p,b)=>p-e*f*c[m][b])),u=d.map(x=>An(x,s)),g=Cr(u);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:d,logits:u,next:g,before:ym(n.logits,o),after:ym(u,o)}}function vm(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>An(l,r.final.output)),Object.assign(r,Va(r,r.cfg.temperature)),r.lesson={...Oy(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function jl(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=d=>d)=>{let d=document.createElement("select");d.setAttribute("aria-label",a),d.id=(i?"learn-":"train-")+l,c.forEach((u,g)=>d.add(new Option(f(u),g))),d.selectedIndex=h,d.onchange=()=>e({[l]:l==="target"?d.selectedIndex:c[d.selectedIndex]}),n.append(d)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function _m(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:d,magnitude:u,rate:g,weights:x}=n.lesson,m=b=>b.toFixed(5),p=b=>(100*b).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+m(h)+" \u2192 "+m(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+m(s[e])+" \u2212 "+m(i[e])+" = "+m(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+m(u)+(l==="Clip 1.0"?" \xB7 clip factor "+m(d):"")+"<br>W\u2032 = W \u2212 "+g+" \xD7 "+m(d)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var Jl=n=>new Ns(n.map(t=>new F(...t)),!1,"catmullrom",.5),bm=Jl([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),Mm=Jl([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),zy=Jl([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...bm.points.map(n=>n.toArray())]),By=Jl([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...Mm.points.map(n=>n.toArray())]),Vy=n=>n*n*(3-2*n);function Sm(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=Vy(Math.min(1,t*6/e)),c=(i?By:Mm).getPoint(a),h=(i?zy:bm).getPoint(a);if(i){let f=30*t/i,d=ve.smoothstep(f,0,3.65)*(1-ve.smoothstep(f,22,26)),u=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),g=ve.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),m=Math.max((u+.61)/(x*r)+1.17,(u+.18)/(x*g)+.64),p=h.distanceTo(c),b=m-p,y=.5*(b+Math.hypot(b,.84));h.sub(c).setLength(p+y*d).add(c)}if(l<1){let f=new Ti().setFromVector3(n.eye.clone().sub(n.center)),d=new Ti().setFromVector3(h.clone().sub(c)),u=-Math.PI/4,g=2*Math.PI;f.theta+=g*Math.round((u-f.theta)/g),c.lerp(n.center,1-l),h.setFromSphericalCoords(ve.lerp(f.radius,d.radius,l),ve.lerp(f.phi,d.phi,l),ve.lerp(f.theta,d.theta,l)).add(c)}return{to:c,eye:h}}function wm(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:d}=Sm(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(d)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}function Tm(n){return new he({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function Em(n,t){n(-10.144,Hs.y,0,.002,1.938,6.65,new ot(-1,0,0),t)}var Hy=new ot("#76ffd8"),Id=new ot("#ae7aff"),Am=new ot("#ffac44"),Gy=new ot("#ffd171");function Cm(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=vd(n);return{state:t.map((s,r)=>({d:r,y:Xi(r),value:s,energy:Math.abs(s)/e})),tiles:Vl(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:qi(o,n.ranking,n.heightScale),port:Ri(o,n.ranking.length),top:Gs+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var Ki=new F;function Rm({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ti-(r?.148*s:0),a=0;function l(y,_,S,M,T,E,v,w,A,C,R,P,I){if(!C)return;let D=Math.sqrt(C),z=P*D*(1-.79*M)**2;i[a++]=y,i[a++]=_,i[a++]=S,i[a++]=-8,i[a++]=I*(1-.39*M)*(.57+.43*D),i[a++]=T,i[a++]=A,i[a++]=R.r*z,i[a++]=R.g*z,i[a++]=R.b*z,i[a++]=E,i[a++]=v,i[a++]=w}let{state:c,tiles:h,ports:f}=e,d=n.label==="Final norm",u=n.label==="Logits",g=u&&t<.66,x=g?t/.66:u?(t-.66)/.34:t,m=Math.max(0,Math.min(1,12*x,12*(1-x))),p=r?Ao:0,b=r?s:1;for(let y=0;y<gn;y++){let _=y/(gn-1),S=x-_*(g?.076:.146);if(S<0)break;if(d)for(let{d:M,y:T,value:E,energy:v}of c)l(o,p+T*b,(3.17+.282*v)*(1-2*S)*b,_,S,-1,M,4,E,v,E<0?Id:Hy,1.28*m,.589);else if(g)for(let{rank:M,d:T,y:E,z:v,fraction:w,value:A}of h){let C=r?Gs:-2.47,R=.73*m*(1-.91*S*S);l(o,p+(E+(C-E)*S)*b,v*b,_,S,M,T,5,A,w,A<0?Id:Am,R,.344)}else if(u||n.label==="Sampling")for(let M=0;M<f.length;M++){let{xz:T,port:E,top:v,logit:w,weight:A,p:C,fraction:R}=f[M];u?(r?Ki.set(o,p+b*(Gs+(v-Gs)*S),E*b):Yl(T,E,S,Ki),l(Ki.x,Ki.y,Ki.z,_,S,M,-1,6,w,A,w<0?Id:Am,1.61*m,.643)):(r?Ki.set(o,p-2.52*b,(E+.136*(2*S-1))*b):Ki.set(T.x+.375,ql+T.height*S,T.z),l(Ki.x,Ki.y,Ki.z,_,S,M,-1,7,C,R,Gy,1.57*m,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/Gn}function Pm(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function Im(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return Pm(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?Pm(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function Lm(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>240)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var Ir=(...n)=>new F(...n);function Io(n,t,e=0,i=0){return(s,r=Ir())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var Dm=n=>n/(1+Math.exp(-n));function Lo(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new ot(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function Fm(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=Io(Ir(Ws(t,r),3.59,3.322),Ir(Ws(t,a),.984,3.322),0,.19);s.push(Lo({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:f}=r,d=(x,m=Ir())=>{let p=(f<2?x:1-x)*1.1;return m.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[u,g]=f<2?[i?.167:0,.332]:f===2?[.519,.7]:[.822,1];s.push(Lo(r,r.value,d,u,g))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>Ir(x.x,a,x.z));o.forEach((x,m)=>{let p=Ir(x.x,x.tip,x.z);s.push(Lo(x,x.value,m<2?Io(p,l[m]):Io(l[m],p),m<2?.332:m===2?.493:.786,m<2?.389:m===2?.519:.822,1))});let[c,h,f,d]=o,u=f.value*n.downWeights[d.d][f.d]*n.routing[n.expert],g="N"+(f.d+1)+" \u2192 C"+(d.d+1)+" \xB7 ";s.push(Lo(c,Dm(c.value),Io(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+Dm(c.value).toFixed(4))),s.push(Lo(h,h.value,Io(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(Lo(f,u,Io(l[2],l[3],r>0?.35:-.11),.57,.786,2,g+u.toFixed(4)))}return s}var $l=Ir();function Um(n,t,e){let{step:i,phase:s}=n;if(i.source||i.section!=="Feed-forward"||i.skip>=i.tokens.length)return 0;let r=0;for(let{start:o,end:a,b:l,d:c,kind:h,value:f,point:d,tint:u,energy:g,active:x}of t[i.layer]){let m=(s-o)/(a-o);if(m<0||m>=1||g===0)continue;let p=h!==0||x,b=p?.196:.145;for(let y=0;y<gn;y++){let _=y/(gn-1),S=m-_*b;if(S<0)break;d(S,$l);let M=Math.min(1,m*10,(1-m)*10),T=(p?1.37:.638)*g*M*(1-.81*_)**2;e[r++]=$l.x,e[r++]=$l.y,e[r++]=$l.z,e[r++]=-8,e[r++]=(p?.78:.425)*(1-.345*_)*(.63+.37*g),e[r++]=S,e[r++]=f,e[r++]=u.r*T,e[r++]=u.g*T,e[r++]=u.b*T,e[r++]=l,e[r++]=c,e[r++]=h}}if(r>e.length)throw new Error("Feed-forward pulse capacity exceeded");return r/Gn}function Nm(){return new he({vertexShader:`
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
 }`})}var km=Array.from({length:Pi},(n,t)=>{let e=(t-.5)*Math.PI*2/Pi;return[Math.cos(e),Math.sin(e)]});function Ql(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:f,y:d,z:u,h:g,w:x,depth:m,side:p,strength:b,tint:y,value:_,active:S}of n){let M=new ot(y),T=[],E=i.length/3,v=d-.5*g,w=d+.5*g,A=(R,P,I,D,z,N)=>{i.push(f+x*R,d+g*I*.5,u+P*m),a.push(M.r,M.g,M.b),o.push(b,_<0?1:0,+S,N),r.push(...D),s.push(...z)},C=l.length;for(let R=0;R<=Pi;R++){let[P,I]=km[R%Pi],D=new F(P/x,0,I/m).normalize().toArray();for(let N of[-1,1])A(P,I,N,D,[R,N===p?g:0],g);if(R===Pi)break;let z=E+2*R;if(l.push(z,z+1,z+2,z+2,z+1,z+3),e){let N=Hl[R][0]/x,O=Hl[R][1]/m;T.push([N,O,_d-.063*Math.hypot(N,O)])}}for(let R of[-1,1]){let P=i.length/3;for(let[I,D]of km)A(I,D,R,[0,R,0],[I,D],-1);for(let I=1;I<Pi-1;I++)R>0?l.push(P,P+I+1,P+I):l.push(P,P+I,P+I+1)}e&&c.push({x:f,z:u,bottom:v,top:w,end:T,start:C,bounds:new Me(new F(f-x,v,u-m),new F(f+x,w,u+m))})}let h=new pe;for(let[f,d,u]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(f,new $t(d,u));if(h.setIndex(l),e){let f=h.index.setUsage(Gi),d=f.array;e.push((u,g)=>{let x=0;for(let{start:m,end:p,x:b,z:y,top:_,bottom:S,bounds:M}of c){if(!u.intersectsBox(M))continue;let T=m;for(let[v,w,A]of p){if((g.x-b)*v+(g.z-y)*w>=A)for(let C=0;C<6;C++)d[x++]=l[T+C];T+=6}let E=(Pi-2)*3;if(g.y<S+.064)for(let v=0;v<E;v++)d[x++]=l[T+v];if(g.y>_-.064)for(let v=0;v<E;v++)d[x++]=l[T+E+v]}h.setDrawRange(0,x),x&&(f.clearUpdateRanges(),f.addUpdateRange(0,x),f.needsUpdate=!0)})}return new me(h,t)}function Om(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:f}){for(let[d,{rows:u}]of n.layers.entries()){let g=u.length-1,x=u[g],m=k1(x,d,g);i.push(...m);let p="#14243e",b="#2e4063";xs.forEach(([,y,_],S)=>{let M=Ws(d,S);for(let E of[-1,1])r(M,E>0?.764:-.488,0,.563,E>0?.342:.136,6.45,b),o(M,E>0?.637:-.456,0,.584,.032,6.51,_);let T=S===2?"SiLU\xD7U":y.toUpperCase();r(M,.832,3.28,.634,.303,.145,p),a(T,_,M,.832,3.354,.619,.202),c(M,1.36,1.69,2.77,_),c(M,-1.26,-1.63,2.31,_),l("Feed-forward",d,M,.832,3.3,.634,.3,.16,0,g,y)});for(let y of m){let{x:_,y:S,z:M,h:T,side:E,depth:v,w,base:A,strength:C,tint:R,key:P,caption:I,active:D}=y;l("Feed-forward",d,_,S,M,2*w,T,2*v,0,g,I,-1,P,z=>Co(y,z)),(D||C>.34)&&f(_-w,A,M,-9,T*E,.29+.17*C,R)}s[d]=Fm(x,d,m);for(let{kind:y,point:_,tint:S,key:M,caption:T,b:E}of s[d]){if(!y)continue;let v={section:"Feed-forward",l:d,head:0,token:g,key:M,caption:T},w=[0,1,16,18][y];if(h(_,w,[0,.032,.027,.024][y],S,null,v),y===1){let A=_(E<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,S)}}x.routing.length>1&&x.routing.forEach((y,_)=>{let S=Ws(d,_),M=3.39,T=_===x.expert,E=T?"#ffc15f":"#667196",v=.21+1.55*y,w=3.62+v*.5;r(S,w,M,.57,v,.47,b),o(S,w,M+.245,.43,v,.016,E),o(S,w+v*.5,M,.5,.068,.43,E),a("E"+(_+1),E,S,3.492,3.63,.51,.23),r(S,3.49,M,.57,.245,.469,p),l("Feed-forward",d,S,w,M,.587,v+.078,.49,0,g,"Expert "+(_+1)+(T?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",d,Ws(d,1.5),0,0,2.672,1.1,6.51,0,g,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return Ql(i,t,e)}function zm(n,t){let e=[],i=[],s=[],r=[],o=new fe,a=new F,l=new ot,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new F().fromBufferAttribute(c.normal,x));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let m=new Me;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),m.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:m,center:new F().setFromMatrixPosition(o)})}function d(x,m,p){let b=x.length/3;x.push(...e),m.push(...i);let y=new Float32Array(x.length);y.set(s,3*b);for(let _=0;_<e.length/3;_++)p.push(b+_);return{normalData:y,clip:(_,S,M,T)=>g(_,S,M,T,b)}}let u=new F;function g(x,m,p,b,y){for(let{center:_,bounds:S}of r){if(x.intersectsBox(S)){u.subVectors(m,_);for(let M=0;M<h.length;M++){if(u.dot(h[M])<f-.085)continue;let T=y+3*M;p[b++]=T,p[b++]=T+1,p[b++]=T+2}}y+=c.position.count}return b}return{append:d}}var Ld="#101d36",Dd="#3a5478";function Bm(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=lm(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let d=-12+24*f/168,u=a.find(g=>g.at>=d)??a.at(-1);return{...u,caption:"Skip to "+u.name+" \xB7 C"+(u.channel+1)}})};for(let h of[-1,1]){for(let[f,d]of o.entries()){i(g=>new F(...Ad(g,f,h)),168,f===2?.051:.034,new ot(d).multiplyScalar(f===2?.85:.73),null,c);for(let g=0;g<6;g++){let x=(g+.05*f+.3*h)/6;for(let m=0;m<=7;m++)s(x,f,h,4,m/7,.126,d)}}for(let{l:f,token:d,kind:u,at:g,channel:x,caption:m,rms:p,color:b}of a){let _=Ad((g+12)/24,1.5,h)[2],S=_+h*.2,M=n.encoder&&u!=="mlp"?.344:.448,T=h*3.32,E=u==="cross"?1:-1,v=.237+E*.554;t(g-.56,v,h*2.98,.25,.174,.865,Ld),t(g-.56,v,T,.287,.226,.217,Dd),e(g-.56,v,T+h*.115,.162,.059,.024,b),i(w=>{let A=w*w*(3-2*w);return new F(g-.56*(1-A),v-E*.18*w*w*w,T+(_-T)*(2*w-w*w))},12,.064,b,null,{section:"Residual",l:f,token:d,caption:m,head:0,key:x}),s(g,h,_,-6,E,.86,b),t(g,.237,_,M,.798,.358,Ld);for(let w of[-1,1])t(g,.237+w*.351,_,M+.052,.118,.457,Dd),e(g,.237+w*.351,S+h*.033,M*.81,.036,.018,b);t(g,.237,S,M-.01,.47,.052,Dd),t(g,.237,S+h*.036,M-.05,.398,.035,Ld);for(let[w,A]of[[.235,.05],[.05,.264]])e(g,.237,S+h*.062,w,A,.011,b);s(g,.237,S+h*.076,-5,p,0,b),r("Residual",f,g,.237,S,M+.04,.8,.39,0,d,m,-1,x)}}}function Vm(){return new he({vertexShader:`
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
 }`})}function Hm(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function Gm(){let n=0,t=0,e=0,i=1,s=1;function r(){n=t=0}function o(l){return r(),e=0,s=i=l,s}function a(l,c,h){return!c||l<3||l>100?(e>=105&&(s=Math.min(i,s+(h?.045:.095)),e=0),r(),s):(n++,l>22?(t+=l>40?2:1,e=Math.max(0,e-20)):e++,n>=21&&(t>=4&&(s=Math.max(h?.435:.57,s*(t>=9?.82:.9)),e=0),r()),s)}return{observe:a,reset:o}}function Wm(n){let t=n.index.setUsage(Gi),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new F,o=new F,a=new F,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let f=new Me;for(let g=c;g<h;g++)f.expandByPoint(a.fromBufferAttribute(s,i[g]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let d=o.clone().cross(a).normalize(),u=d.dot(r)-.16;l.push({bounds:f,center:f.getCenter(new F),normal:d,offset:u,i:c,j:h}),c=h}return(c,h)=>{let f=0;for(let d of l)if(!(d.normal.dot(h)<d.offset-87e-5*h.distanceToSquared(d.center)||!c.intersectsBox(d.bounds)))for(let u=d.i;u<d.j;u++)e[f++]=i[u];n.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}function Xm(){let n=new he({vertexShader:`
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
    if(kind>7.5) {
      // Burnish the angled shoulders on the token case.
      c=face*(.69+.25*cos(3.54*u))+.047*signal;
      c+=vec3(.165,.249,.33)*stripe(abs(u)-1.146,.104,dx);
      float thread=abs(u)-1.273;
      c*=1.-stripe(thread,.011,dx)*.72;
      c+=vec3(.127,.216,.266)*stripe(thread+.03,.004,dx);
    }else if(kind>6.5) {
      // Each well carries one pre-position embedding component.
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,f,d=0,u=0,g=1){let x=new ot(f).toArray(),m=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function p(b,y){let _=2.92+b,S=3.45+b,M=.627+b*(2-Math.SQRT2);return[[_,S-M],[_-M,S],[-_+M,S],[-_,S-M],[-_,-S+M],[-_+M,-S],[_-M,-S],[_,-S+M]][y%8]}for(let b=0;b<8;b++){let[y,_]=p(0,b),[S,M]=p(0,b+1),T=Math.hypot(S-y,M-_),E=(M-_)/T,v=-(S-y)/T;for(let w=0;w<m.length;w++){let A=m[w],C=m[(w+1)%m.length],R=C[0]-A[0],P=C[1]-A[1],I=Math.hypot(R,P),D=w%2?3:w===2?1:w===6?2:0,z=t.length/3;for(let[N,[O,k]]of[[0,A],[1,A],[1,C],[0,C]]){let[H,j]=p(k,b+N);t.push(h+O*g,d+H*g,u+j*g),e.push(-P/I,E*R/I,v*R/I),i.push(...x),s.push(T*g*N,(D===0?k:O)*g,T*g,D)}r.push(z,z+1,z+2,z,z+2,z+3)}}}function l(h,f,d){let u=new F().subVectors(h[1],h[0]).cross(new F().subVectors(h[2],h[0])).normalize(),g=t.length/3;for(let x=0;x<h.length;x++){let m=h[x];t.push(m.x,m.y,m.z),e.push(u.x,u.y,u.z),i.push(d.r,d.g,d.b),s.push(...f[x]),x>=2&&r.push(g,g+x-1,g+x)}}function c(h){let f=new pe;f.setIndex(r);for(let[d,u]of[["position",t],["normal",e],["paint",i],["engraving",s]])f.setAttribute(d,new $t(u,d==="engraving"?4:3));return h&&h.push(Wm(f)),new me(f,n)}return{begin:o,add:a,finish:c,facet:l}}function qm(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,d=.36*c,u=Math.sign(l),g=a-d/2,x=a+d/2,m="#102036",p="#293f61",b=new ot(r).multiplyScalar(.45);for(let _=0;_<=c;_++)t(o,g+_*.36,l,f,.032,.284,m);for(let _ of[-1,1]){let S=o+_*(f*.5+.027);t(S,a,l,.058,d+.11,.225,p),e(S,a,l-u*.123,.018,d,.025,b),e(S,a,l+u*.123,.018,d,.025,b)}if(t(o,g-.075,l,f+.16,.115,.29,p),t(o,x+.05,l,f+.12,.062,.26,m),e(o,x+.085,l,f*.67,.016,.083,b),s===4||s===7||s===2)for(let _ of[-1,1]){let S=o+_*f*.34;t(S,(g-3.1)*.5,l,.118,g+3.1,.14,m),e(S,(g-3.1)*.5,l+.079,.034,g+3.1,.018,b),t(S,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let _=s===3?2.23:-1.74;t(o,(g+_)/2,l,.21,g-_,.22,m),t(o,_,l-.234,.24,.261,.646,p)}else if(s===1)for(let _ of[-1,1])t(o+.29*_,g-.137,l,.08,.164,.09,p);else g>-2.92?(t(o,(g-3.02)/2,l,.24,g+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,m)):t(o,x+.09,l-.28,f*.8,.18,.87,p)}}function Ym(){return new he({vertexColors:!0,vertexShader:`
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
    }`})}function Km(){return new he({vertexShader:`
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
  }`})}function Zm(){return new he({transparent:!0,depthWrite:!1,blending:$n,vertexShader:`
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
  `})}function jm(n){let t=new he({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new me(new li(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var Jm=(...n)=>new F(...n),$m=6,th=168,Qm={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function Wy(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(Qm[t])return Qm[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function Xy(n,t,e,i,s){let r=t%$m*th,o=Math.floor(t/$m)*th;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,th,th),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=Wy(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,d)=>n.fillText(f,84,104+(d-(l.length-1)/2)*31,134)),n.restore()}function t2(n,t,e,i){let s,r,o,a,l,c=!1,h,f,d,u=1,g=new Map,x=new Map;for(let[v,w]of n.entries()){let A=w.stage+"/"+w.bank;g.has(A)||g.set(A,[]);let C={entry:w,index:v,slot:g.get(A).length,number:w.index+1,key:A};g.get(A).push(C),x.set(w,C)}function m(){let v=document.createElement("canvas");v.width=v.height=1024,a=v.getContext("2d"),l=new gr(v),l.anisotropy=4,l.colorSpace=Ln,s=new Us(new _n,new vr({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new he({uniforms:{map:{value:l},tone:{value:new ot},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:v,rows:w,cols:A}},C){let R=.38*A,P=.36*w;s.count=0;function I(O,k,H,j,J,ft,et){let q=s.count++;s.setMatrixAt(q,new fe().makeScale(j,J,ft).setPosition(v[0]+O*u,v[1]+k,v[2]+H*u)),s.setColorAt(q,new ot(et))}let D="#253853",z="#0c1a2e",N="#546d87";I(0,0,.07,R+.086,P+.086,.21,z);for(let O of[-1,1]){I(.5*O*(R+.052),0,.09,.047,P+.091,.19,D),I(.5*O*(R+.066),0,.191,.011,P+.009,.009,C),I(0,.5*O*(P+.056),.07,R+.045,.038,.22,D);for(let k of[-1,1])I(k*(.5*R-.061),O*(.5*P+.027),.11,.146,.063,.162,N),I(k*(.5*R-.061),O*(.5*P+.027),.198,.09,.021,.01,z),I(k*(.5*R-.061),O*(.5*P+.027),.206,.044,.01,.01,C);for(let k=0;k<w;k++){let H=(k-(w-1)*.5)*.36;I(O*(R*.5+.045),H,.16,.062,.224,.098,D);for(let j=-2;j<=2;j++)I(O*(R*.5+.046),H+j*.038,.21,.049,.017,.006,z)}for(let k=0;k<A;k++)I(.38*(k-(A-1)*.5),O*(P*.5+.031),.19,.088,.012,.014,k%2===0?C:N)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let b=null,y=0;function _(v){r||m(),h=v;let w=g.get(x.get(v).key);if(w!==d){d=w,r&&(e.remove(r),r.geometry.dispose());let A=t[v.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),u=v.point[2]<0?-1:1,p(v,A);let C=[],R=[],P=[],I=[];for(let z of d){let{entry:N,slot:O,number:k}=z;Xy(a,O,N,A,k);let[H,j,J]=N.point;for(let[ft,et]of[[0,0],[1,0],[1,1],[0,1]])C.push(H+u*(ft-.5)*.366,j+(et-.5)*.348,J+u*.19),R.push(O),P.push(ft,et);for(let ft of[0,1,2,0,2,3])I.push(O*4+ft)}let D=new pe;D.setAttribute("position",new $t(C,3)),D.setAttribute("uv",new $t(P,2)),D.setAttribute("slot",new $t(R,1)),D.setIndex(I),l.needsUpdate=!0,r=new me(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(v).slot,S(f),i.refresh()}function S(v){if(f=v,!d)return;let w=x.get(v),A=w&&d[w.slot]===w?w.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function M(v,w=!1){let A=w||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!v&&y===0&&!b)return;let C=v&&d===g.get(x.get(v).key);if(v&&(A||C||!c)){if(_(v),b=null,A||C&&y===1){y=1;return}b={from:0,to:1,start:performance.now()}}else r&&(b={from:y,to:0,start:performance.now(),next:v,duration:A?1:230})}function T(v,w){if(!r)return;if(b){let P=ve.smoothstep(w-b.start,0,b.duration||310);if(y=ve.lerp(b.from,b.to,P),P>=1){let I=b.next;b=null,I&&(_(I),b={from:0,to:1,start:w})}i.refresh()}let A=v.position.distanceTo(Jm(...h.point))/Math.max(1,innerHeight/1480),C=(v.position.z-h.point[2])*u,R=y*(1-ve.smoothstep(A,8.5,11.6))*ve.smoothstep(C,.18,1);return o.uniforms.weight.value=R,c=R>.2,r.visible=s.visible=R>.001,s.material.opacity=R,i.reading(h.point[2],R),c&&f&&x.get(f).key===x.get(h).key}function E(v){if(!c||Math.abs(v.direction.z)<1e-5)return;let w=(h.point[2]+.19*u-v.origin.z)/v.direction.z;if(w<0)return;let A=v.at(w,Jm());for(let C of d){let[R,P]=C.entry.point;if(Math.abs(A.x-R)<.191&&Math.abs(A.y-P)<.181)return{entry:C.index}}}return{pick:E,tick:T,show:M,mark:S,delay(v){b&&(b.start+=v)}}}var Fd=n=>4.79-n*.218,Ud=(n,t)=>.08+(n?.36*t:0),kd=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,eh=.862,Lr=new F,qy=new ot("#ffda8d"),e2=new ot("#77cdf8"),n2=new ot("#ff699a"),i2=({d:n})=>n<8?-1:1;function s2(n,t,e,i=new F){let{p:s,energy:r}=t,o=n.center+i2(t)*(n.span*.5-.031),a=l=>s.z+n.pitch*.49*(1.54*r*l-.77);if(e<.25)return i.set(Ci-.012,s.y,a(e*4));if(e<.52){let l=(e-.25)/.27;return i.set(Ci-.012,s.y+(.756-s.y)*l,a(1)+(o-a(1))*l)}return i.set(Ci-.012+2.752*(e-.52)/.48,.756,o)}function Yy(n,t,e,i=new F){s2(n,t,1,i);let s=(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+i2(t)*.047-i.z)*e,i}function r2({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(n.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),f=o[a.t]?a.t:c-1,d=Math.max(0,a.d),u=0;function g(m,p,b,y,_,S,M,T,E,v){i[u++]=Lr.x,i[u++]=Lr.y,i[u++]=Lr.z,i[u++]=-8,i[u++]=v*(.62+.38*T)*(1-.39*M),i[u++]=S,i[u++]=y;let w=E*T*(1-.83*M)**2;i[u++]=w*_.r,i[u++]=w*_.g,i[u++]=w*_.b,i[u++]=m,i[u++]=p,i[u++]=b}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(f<n.skip)return 0;let m=[o[f].cells[d].value,l[f][d],n.values[f][d]];for(let p=0;p<3;p++){let b=m[p],y=b<0?n2:p===0?o[f].cells[d].paint:p===1?e2:qy,_=p===2?(t-.5)*2:t*2;if(!(_<0||_>=1||b===0))for(let S=0;S<gn;S++){let M=S/(gn-1),T=_-M*.38;if(T<0)break;Lr.set(-13-1.812*s,eh+.219*s,((p-1)*2.064+b*.288*T)*s),g(f,d,10+p,b,y,T,M,Math.sqrt(Math.tanh(Math.abs(b))),Math.min(1,_*10,(1-_)*10)*1.37,.58)}}}else for(let m=n.skip;m<c;m++){let p=o[m];for(let b of p.cells){let y=n.values[m][b.d];if(!y)continue;let _=Math.sqrt(Math.tanh(Math.abs(y))),S=r?b.paint:y<0?n2:e2,M=b.d%8*.011,T=1.077*t-M;if(T<0||T>=1)continue;let E=s&&f===m&&d===b.d,v=Math.min(x,T*17,(1-T)*17)*(E?2.18:s?.8:r?.636:.443);for(let w=0;w<gn;w++){let A=w/(gn-1),C=T-.094*A;if(C<0)break;if(s){let R=Ud(m===f,h)+.029+kd(y,h)+.038,P=y<0?-1:1;Lr.set(-13-s*R,eh+Fd(b.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*C*P))}else r?s2(p,b,C,Lr):Yy(p,b,C,Lr);g(m,b.d,r?8:9,y,S,C,A,_,v,E?.571:.388)}}}if(u>i.length)throw new Error("Embedding pulse capacity exceeded");return u/Gn}var t0=(...n)=>new F(...n),di="#233853",Dr="#112138",Nd="#6283a7",e0="#ffcb76",Fr="#5debe3",Ky="#ff84a9",nh=["#54ffe2","#62bdff","#bc8aff","#ff75af"],Od=(n,t)=>new ot(n).multiplyScalar(t),o2=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,ih=n=>(100*n).toFixed(1)+"%";function a2(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:d,strand:u}=e,g=Li(n,a,t,s,r,o),{h:x,q:m,k:p,queries:b,keys:y,weights:_}=g,S=y.length,M=nh[x],E=innerWidth/innerHeight<.76?2.78:0,v=N=>3.94+E-(1.13+E/3)*N,w=(N,O,k)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?m:n.tokens.length-1,head:O,key:{query:m,key:N},caption:k}),A=-3,C=3.05,R=Math.min(1.12+E/5,(4.55+E)/S),P=N=>2.245+E*.5+R*((S-1)/2-N);for(let N of[-1,1]){let O=N*3.03;c(O,-.26,0,2.39,.42,1.63,di),c(O,-.48,0,2.06,.12,1.44,Dr);for(let k of[-.83,.83])c(O+k,-2.92,.05,.26,4.92+E,.54,Dr),c(O+k,-2.92,.33,.083,4.8,.036,N<0?Fr:M,!0);c(O,2.36+E*.5,-.726,1.98,4.75+E,.167,Dr);for(let k=0;k<7;k++){let H=(k-3)*.222;c(O+H,2.36+E*.5,-.627,.051,4.72+E,.034,di),k%2===0&&c(O+H,2.36+E*.5,-.603,.018,4.71+E,.021,Od(N<0?Fr:M,.136),!0)}for(let k of[-1,1]){c(O+k,2.38+E*.5,-.4,.16,5.07+E,.52,Nd),c(O+k,2.36+E*.5,-.13,.035,5.05+E,.018,N<0?Fr:M,!0);for(let H=0;H<9;H++)c(O+k,.03+H*(.597+E/8),-.099,.185,.061,.121,di)}c(O,4.92+E,-.12,2.2,.44,.98,Dr),c(O,5.16+E,-.12,2.26,.038,1.02,N<0?Fr:M,!0)}i(a?"MEMORY":"SOURCE",Fr,A,4.92+E,.39,1.97,.38),i("Q"+(m+1)+" "+o2(b[m]),M,C,4.92+E,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,di);for(let N of[-1,1])d(t0(0,-.27,-.39),t0(1.91*N,.42,-.39),.12,Nd,!1);c(0,-.21,.258,3.63,.555,.413,Dr),i("Q"+(m+1)+" \xB7 K"+(p+1)+"    "+ih(_[p]),e0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,di),c(-1.72*(1-_[p]),.119,.291,3.44*_[p],.061,.17,e0,!0);let I=(N,O=x)=>w(N,O,"H"+(O+1)+" \xB7 Q"+(m+1)+" \u2192 K"+(N+1)+" \xB7 "+y[N]+" \xB7 "+ih(_[N])),D=N=>t0(-1.86,P(N),.41),z=N=>t0(1.913,v(N),.34);for(let N=0;N<S;N++){let O=P(N),k=p===N,H=k?e0:Fr,j=_[N],J=k?.44:.307;c(A,O,-.035,2.053,R*.882,.63,di),c(A,O,J-.11,2,R*.82,.225,Dr);let ft=S>9?"K"+(N+1)+" "+ih(j):o2(y[N],12);i(ft,k?e0:"#dcefff",A,S>9?O:O+R*.14,J+.018,1.908,Math.min(S>9?.353:.389,R*(S>9?.78:.418))),S<=9&&(i(ih(j),H,A-.5,O-R*.206,J+.018,.86,Math.min(.253,R*.258)),c(A+.445,O-R*.21,J,.868,.054,.034,di),c(A+.011+j*.434,O-R*.21,J+.027,Math.max(.012,j*.868),.059,.037,H,!0)),c(-1.899,O,.26,.29,Math.min(.32,R*.48),.31,di),c(-1.855,O,.425,.18,Math.min(.16,R*.305),.04,H,!0),l(-3.01,O,2.34,R*.94,I(N),J,.54)}for(let N=0;N<4;N++){let O=Li(n,a,t,m,N),k=N===x,H=v(N),j=nh[N],J=k?.586:.362;c(C,H,-.06,2.06,1.042,.703,di),c(C,H,J-.117,2.048,.973,.25,Dr),c(4.039,H,J,.039,.958,.045,j,!0),f(2.475,H,J,.371,.093,di),h(2.475,H,J+.056,.338,k?.068:.032,j,!0),h(2.475,H,J+.057,.404,.014,Nd,!0),i("H"+(N+1),j,2.475,H,J+.063,.448,.263),c(1.933,H,.222,.329,.382,.335,di),c(1.893,H,.402,.19,.237,.09,j,!0);for(let[ft,et]of O.value.entries()){let q=3.039+ft*.234,nt=.393*Math.tanh(et);c(q,H,J+.02,.183,.848,.051,di),c(q,H+nt/2,J+.051,.149,Math.max(.02,Math.abs(nt)),.039,et<0?Ky:Fr,!0),c(q,H,J+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,H,2.25,1.083,w(N===x?p:O.best,N,"Head "+(N+1)+" \xB7 "+b[m]),J,.59)}for(let N of[0,1,2,3]){let{weights:O,best:k}=Li(n,a,t,m,N),H=N===x;for(let[j,J]of O.entries()){if(!H&&j!==k)continue;let ft=H&&j===p,et=D(j),q=z(N),nt=[],ht=H?ft?e0:Od(nh[N],.38+.62*Math.sqrt(J)):Od(nh[N],.157),At=H?.023+.115*Math.sqrt(J):.026;for(let Mt=0;Mt<=26;Mt++){let Rt=Mt/26,Yt=Rt*Rt*(3-2*Rt),V=Math.sin(Math.PI*Rt),te=t0(et.x+(q.x-et.x)*Rt,(1-Yt)*et.y+Yt*q.y+V*(.68+.46*J),(1-Rt)*et.z+Rt*q.z+V*(H?.59+.96*J:-1.51));if(H&&Mt&&Mt<26){let Y=Math.max(.082,At*1.07);l(te.x,te.y,Y+.16,Y+.2,I(j),te.z,Y+.145)}nt.push(te)}if(u(nt,At,ht,H?.37+.34*J:.27,j*.641+N*.273),ft)for(let Mt of[6,12,18]){let Rt=nt[Mt];c(Rt.x,Rt.y,Rt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var Ur=(...n)=>new F(...n),zd="#71beff",sh="#56f5d6",c2="#ff87b2",rh="#ffd591",n0="#0a1931",kr="#263d5a",oh="#577399",Nr="#ecffff",ah=(n,t)=>new ot(n).multiplyScalar(t);function l2(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:d}=n,u=c.length,g=Math.min(.94,6/u),x=g*.89,m=Math.min(1,g/.9),p=u*g,b=A=>(A-(u-1)/2)*g,y=Fd,_=l>=0?l:0,S=h[a][_],M=f[a][_],T=d[a][_],E=A=>Array.from(c[A]).slice(0,13).join(""),v=(A,C)=>({l:0,head:0,section:"Input",token:A,key:C,caption:"E"+(A+1)+" \xB7 C"+(C+1)+" \xB7 "+c[A]+" \xB7 "+h[A][C].toFixed(5)}),w=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,n0);for(let A=0;A<u;A++){let C=b(A),R=a===A,P=R?sh:zd,I=Ud(R,m),D=R?1:.59;e(C,2.61,I-.24,x,5.07,.41,kr),e(C,3.1,I-.012,x*.94,3.71,.083,n0),e(C,1.05,I-.125,x+.02,.325,.66,kr),e(C,.35,I-.19,x+.02,.33,.51,kr),e(C,1.04,I+.212,x*.77,.047,.043,P,!0),s(Ur(C,.05,I+.098),Ur(C,1.04,I+.098),P,.58,.22*A,.51);for(let N of[-1,1])e(C+N*x*.464,3.08,I+.024,.026,3.76,.092,oh),e(C+N*x*.464,3.08,I+.084,.015,3.72,.028,ah(P,D*.37),!0);e(C,5.183,I-.02,x+.043,.404,.68,R?oh:kr),e(C,5.395,I-.018,x*.87,.02,.55,ah(P,D),!0);let z=g<.61?String(A+1).padStart(2,"0"):E(A);o(z,R?sh:Nr,C,5.181,I+.327,x*.99,.267),i(C,5.182,x,.42,v(A,_),I,.674);for(let N=0;N<16;N++){let O=h[A][N],k=Math.abs(O)/Math.sqrt(3),H=_===N&&R,j=O<0?c2:sh,J=kd(O,m),ft=H?.168:.133,et=I+.029+J,q=y(N);if(e(C,q,I+.029+J*.5,x*.786,ft,J,H?oh:kr),e(C,q,et+.007,x*.783,ft*.85,.028,ah(j,D*(.058+.42*k)),!0),e(C+x*.185*Math.sign(O),q,et+.023,x*.312,ft*.4,.012,H?Nr:ah(j,D*(.38+.58*k)),!0),i(C,q,x*.96,.218,v(A,N),I+.029+J*.5,J+.03),H){for(let At of[-1,1])e(C,q+At*.098,et,x*.89,.021,.054,rh,!0);let nt=Ur(C,q,et+.03),ht=Ur(C+x*.483,q,1.37);r([nt,ht,Ur(C+x*.483,1.061,1.37),Ur(-2.04,.91,1.37),Ur(-2.04,.66,1.39)],.02,rh,.68)}}}for(let A=0;A<16;A++){let C=w-.201;e(C,y(A),.134,.333,.196,.447,n0),o(String(A+1).padStart(2,"0"),A===_?rh:zd,C,y(A),.362,.286,.183),i(C,y(A),.324,.216,v(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,n0),e(0,.07,1.45,6.35,.039,.416,oh);for(let[A,[C,R,P]]of[["E",S,sh],["P",M,zd],["IN",T,rh]].entries()){let I=(A-1)*2.064;e(I,.434,1.65,1.82,.56,.18,kr),o(C+" "+R.toFixed(4),P,I,.458,1.746,1.71,.339),e(I,.219,1.75,1.76,.048,.03,n0);let D=R*.288;Math.abs(D)>1e-5&&e(I+D*.5,.219,1.782,Math.abs(D),.037,.021,R<0?c2:P,!0),e(I,.219,1.798,.018,.081,.016,Nr,!0),i(I,.43,1.85,.53,v(a,_),1.662,.237)}for(let A of[-1,1]){let C=A*1.036;e(C,.435,1.716,.151,.031,.031,Nr,!0),A===-1?e(C,.435,1.716,.029,.146,.031,Nr,!0):e(C,.357,1.716,.151,.031,.031,Nr,!0)}e(0,.91,1.57,2,.26,.169,kr),o("C"+(_+1)+" / "+E(a),Nr,0,.909,1.667,1.92,.217)}var ch=(...n)=>new F(...n),Bd="#233b61",h2="#0a162c",Zy="#69b7ff",jy="#bf90ff",u2="#ffbb61";function d2(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:d}=n.layers[t],u=f[i],g=!!u.latent,x=g?1:n.groups,m=S=>g?0:d[i].heads[S].group,p=S=>h*((S+.5)/4-.5),b=S=>h*((S+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,h2);for(let S of[-1,1])r(y+.08,-1.536,S*(h/2+.021),.146,1.51,.052,Bd),r(y,-1.54,S*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let S=0;S<4;S++){let M=p(S),T=m(S),E=!s||S===e,v=E?c[S]:"#435472",w=b(T);r(y,-1.035,M,.15,.286,.64,Bd),l("H"+(S+1),v,y-.077,-1.035,M,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:S,caption:"H"+(S+1)+" \xB7 "+(g?"Latent KV":"KV "+(T+1))},M,.68);let A=w+(M-w)*.225;a([ch(y-.044,-1.739,A),ch(y-.044,-1.606,A),ch(y-.044,-1.321,M),ch(y-.044,-1.156,M)],.02,v,E?.71:0,S*.14),r(y-.045,-1.184,M,.04,.064,.145,v,!0)}let _=h/x;for(let S=0;S<x;S++){let M=b(S),T=_-.083,E=!s||m(e)===S,v=m(e)===S?e:d[i].heads.findIndex(P=>P.group===S),w=g?"LATENT":x===1?"SHARED KV":"KV "+(S+1),A=g?"Latent KV":w;r(y,-1.997,M,.174,.618,T,Bd),r(y-.088,-2.084,M,.016,.336,T-.061,h2),l(w,E?g?u2:"#ceeffe":"#778ca8",y-.091,-1.843,M,Math.min(T-.038,2.48),.228,"left"),(g?[u.latent]:[u.K[S],u.V[S]]).forEach((P,I)=>P.forEach((D,z)=>{let N=g?u2:I===0?Zy:jy,O=new ot(N).multiplyScalar((E?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),k=M+(z-1.5)*.218*T,H=g?-2.102:-2.018-.133*I;r(y-.101,H,k,.024,g?.21:.094,.187*T,O,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:v,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(g?4:8)+" channels"},M,T)}}var Ys=(...n)=>new F(...n),lh="#0c1932",Do="#233b61",Jy="#4d628b",i0="#ffd18b",s0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],f2=n=>-1.08+.72*n;function p2(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],f=c.length,d=innerWidth/innerHeight<.76,{pitch:u,len:g,span:x,size:m,center:p,panelX:b,mid:y}=Wl(f,d),_=Math.floor((s.x-1)/4)===t,S=_?(s.x-1)%4:0,M=_&&s.y>=0&&s.y<f?s.y:f-1,T=_&&s.z>=0?s.z:-1,E=s0[S],v=c[M].heads[S].group;for(let R=0;R<4;R++){let P=f2(R),I=!_||R===S,D=I?s0[R]:Jy;r(P,-.29,0,.645,.31,g,Do),r(P,-.135,0,.612,.063,g,lh),r(P-.302,-.118,0,.024,.019,g,D,!0),I&&l(Ys(P-.302,-.089,-g/2),Ys(P-.302,-.089,g/2),D,.43,.21*R,.42),r(P,-.309,g*.5+.017,.691,.44,.115,lh),r(P,-.31,g*.5+.08,.432,.092,.027,D,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:M,head:R,caption:"Inspect H"+(R+1)},g*.5,.28);for(let z=0;z<f;z++){let N=(z-(f-1)/2)*u,O=R===S&&(M===z||T===z),k=Math.min(.355,u*.779);r(P,-.079,N,.426,.079,k,Do),r(P,-.027,N,.312,.036,.67*k,O?i0:D,!0),r(P,0,N,.193,.093,.19,O?"#e4ffff":D,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:z,head:R,caption:"H"+(R+1)+" \xB7 "+n.tokens[z]},N,k)}}let w=-1.536;r(w+.049,-.432,0,.168,.862,g+.12,lh);for(let R=0;R<f;R++){let P=(R-(f-1)/2)*u,I=f===1?1.76:u*.969,D=M===R||T===R,z=Array.from(n.tokens[R]),N=f>10?String(R+1):z.length>12?z.slice(0,11).join("")+"\u2026":n.tokens[R];i(N,D?i0:"#d9eaff",w-.044,-.116,P,I,Math.min(.245,I*.55),"left"),[h[R].Q[S],h[R].K[v],h[R].V[v]].forEach((k,H)=>{k.forEach((j,J)=>{let ft=-.327-H*.193,et=P+I*(J-1.5)*.213,q=.24+.74*Math.abs(Math.tanh(j)),nt=new ot(s0[H]).multiplyScalar(q);r(w-.052,ft,et,.043,.117,.164*I,nt,!0)})}),o(w,-.412,.176,.886,{section:"Attention",l:t,token:R,head:S,caption:"Q"+(R+1)+" \xB7 "+n.tokens[R]+(h[R].latent?" \xB7 Latent \u2192 H"+(S+1):" \xB7 KV "+(v+1))},P,I)}for(let R=0;R<3;R++)i(["Q","K","V"][R],s0[R],w-.066,-.327-R*.193,-g*.5-.188,.261,.191,"left");d2(n,t,S,T>=0?T:M,_,e,i,s0,x);let A=m/f;for(let R of[-1,1]){let P=p+R*(m*.5+.046);r(b+.09,y,P,.316,m+.176,.075,Do),r(b-.071,y,P,.022,m+.112,.019,E,!0)}r(b+.161,y,p,.214,m+.105,m+.095,lh),r(b,y+m*.5+.214,p,.201,.421,m+.246,Do),o(b,y+m*.5+.214,.21,.45,{section:"Attention",l:t,token:M,head:S,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,m+.246);let C="H"+(S+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(C,E,b-.111,y+m*.5+.208,p,m+.112,.283,"left"),i(f<=5?"SOFTMAX  %":"P = SOFTMAX",i0,b-.085,y-m*.5-.193,p,m,.25,"left"),d)for(let R of[-1,1]){let P=p+R*m*.395;a(Ys(b+.018,y+m*.5,P),Ys(-1.4,-2.26,P),.091,Do,!1)}else a(Ys(b,y-.77,p-m*.5),Ys(f2(1),-.296,g*.5),.047,Do,!1);c.forEach(({heads:R},P)=>R[S].weights.forEach((I,D)=>{let z=y+((f-1)*.5-P)*A,N=p+(D-(f-1)*.5)*A,O=P===M&&D===T,k=.078+.81*I,H=O?i0:I?new ot(E).multiplyScalar(k):"#71304e",j=.04+Math.min(.234,A)*I;if(r(b-j*.5,z,N,j,.84*A,.84*A,H,!0),I&&f<=5){let ft=I<5e-4?"<.1":(100*I).toFixed(I>.9995?0:1);i(ft,O?i0:"#ebffff",b-j-.006,z,N,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!I&&f<=9){let ft=A*.21;a(Ys(b-j-.009,z-ft,N-ft),Ys(b-j-.009,z+ft,N+ft),A*.049,"#d57c99")}let J="Q"+(P+1)+" \u2192 K"+(D+1)+" \xB7 "+(I?(I*100).toFixed(2)+"%":"Masked");o(b-j/2,z,j+.058,A,{section:"Attention",l:t,token:P,key:D,head:S,caption:J},N,A)}))}var ni=(...n)=>new F(...n),r0="#5cf5ce",hh="#6bd8ff",$y="#ffbb67",Qy="#ff7eaf",tv="#bc8aff",o0="#0f213c",Or="#344c70";function m2(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],d=Math.max(0,c),u=[[-3.95,"INPUT",f,hh],[h.cross?-1.73:-.93,"SELF",h.selfResidual,$y,h.attention],...h.cross?[[.69,"CROSS",h.residual,Qy,h.cross.update]]:[],[3.21,"MLP",h.output,tv,h.down]],g=1.33/Math.max(...u.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,m=p=>x+g*p;e(0,.25,0,9.09,.39,4.51,o0),e(0,.457,-.032,9.01,.036,4.36,Or);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,o0),e(0,.632,p*2.163,9.12,.019,.044,hh,!0),i(ni(p*4,.23,-1.9),ni(p*2,1.15,-2.97),.157,Or,!1);for(let p=0;p<16;p++){let b=p===d,y=(p-7.5)*.546,_=1.97-p*.262,S=b?r0:hh,M="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),T={l:t,token:l,head:0,section:"Residual",key:p,caption:M};e(y,.421,2.394,.504,.562,.42,b?r0:Or,b),a(String(p+1).padStart(2,"0"),S,y,.42,2.612,.475,.32),o(y,.421,.537,.69,T,2.39,.54),e(0,.487,_,8.77,.021,.024,o0);for(let w of[-1,1]){let A=w===1?h.output[p]:f[p],C=w*4.48,R=m(A);e(C,(R+.49)/2,_,.134,R-.45,.219,o0),e(C,R,_,.196,.099,.211,S,!0),e(C-.08,(R+.58)/2,_,.022,R-.58,.035,b?r0:Or,!0),o(C,R-.062,.239,.351,T,_,.237)}for(let w of[-1,1]){let A=w*4.472;e(A,x,_,.138,.022,.19,Or,!0)}let E=[ni(-4.47,m(f[p]),_)];u.forEach(([w,A,C,R,P],I)=>{let D=m(C[p]),z=ni(w,D,_),N=E.at(-1),O=w-N.x,k=new ds(N,N.clone().add(ni(O*.43,0,0)),z.clone().sub(ni(O*.43,0,0)),z);if(E.push(...k.getPoints(Math.max(2,Math.round(O*3.5))).slice(1)),e(w,D,_,b?.159:.094,b?.159:.094,b?.166:.101,b?"#ffffff":new ot(R).multiplyScalar(.44),!0),o(w,D,.216,.205,T,_,.19),b&&P){let H=ni(w-1.47,m(u[I-1][2][p]),_-.84);i(H,ni(H.x,.54,H.z),.057,Or,!1),e(H.x,.62,H.z,.18,.083,.19,R,!0);let j=new ds(H,H.clone().add(ni(.55,0,.11)),z.clone().sub(ni(.45,0,.14)),z);r(j.getPoints(15),.062,R,.81,p*.371),e(H.x,H.y,H.z,.167,.219,.148,R,!0)}});for(let w=1;w<=4;w++)E.push(ni(3.21+w*1.25/4,m(h.output[p]),_));let v=new ot(r0).lerp(new ot(hh),p/15);r(E,b?.072:.029,b?r0:v.multiplyScalar(.39),.19+p%4*.017,p*.439),b&&E.forEach((w,A)=>{A%2===0&&o(w.x,w.y,.24,.188,T,w.z,.19)})}u.forEach(([p,b,y,_,S],M)=>{let T=u.length===4?(M-1.5)*2.24:(M-1)*2.94,E=m(y[d]),v=1.97-d*.262,w=ni(T,4.12,-1.98);e(T,4.461,-2.034,2.149,1.044,.203,o0),e(T,4.968,-1.911,2.1,.035,.088,_,!0),e(T,2.22,-2.227,.091,3.99,.125,Or);let A=S?(S[d]>=0?"+":"")+S[d].toFixed(4):"CH "+(d+1);a(b+" "+A,_,T,4.672,-1.922,2.014,.272),a(y[d].toFixed(4),"#effdff",T,4.262,-1.922,1.86,.382);let C=ni(p,E,v);i(w,C,.013,_),s(w,C,_,.42,M*.21,.387)})}var Ks=(...n)=>new F(...n),uh="#6ec7ff",dh="#ff86ae",Fo="#ffbb6a",fh="#49ffd0",ph="#152343",zr="#283a5f";function g2(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,d=Math.max(...l,...c),u=4.31,g={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,ph);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,dh,!0),e(p*u,.18,-.12,.37,.28,4.29,zr),e(p*u,2.31,-1.908,.224,4.47,.41,ph),e(p*u,2.31,-1.678,.062,4.38,.037,dh,!0),s(Ks(p*u,4.53,-1.89),Ks(p*u,.29,1.71),.106,zr,!1),s(Ks(p*u,4.58,-1.795),Ks(p*u,.28,1.81),.03,uh);e(0,4.56,-1.89,8.94,1.1,.43,ph),e(0,4.09,-1.642,8.86,.03,.021,zr),e(0,4.97,-1.648,8.86,.024,.028,dh,!0),o("STEP "+f+" / "+a.method,dh,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",Fo,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let m=n.vocab[h];o(m+"   "+x(l[h])+" \u2192 "+x(c[h]),fh,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let b=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,b?"#364973":zr),e(y,.379,1.66,.398,.092,1.78,b?Fo:zr,b,new an().setFromAxisAngle(Ks(1,0,0),Math.PI/6)),o(n.vocab[p],b?Fo:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let _=[];for(let[v,w]of[l[p],c[p]].entries()){let A=v?-1.24:.628,C=2.788*w/d,R=new ot(v?fh:uh).multiplyScalar(b?1.2:.615),P=b?.361:.311;e(y,.904+C/2,A,P,.105+C,.41,ph),e(y,.904+C/2,A+.215,P*.48,C+.021,.018,R,!0),e(y-P*.5-.01,.904+C/2,A,.018,C+.028,.09,R,!0),e(y,.958+C,A,P+.046,.054,.461,b?"#ffffff":R,!0),(b||w>.6*d)&&r(Ks(y,.887,A+.23),Ks(y,.992+C,A+.23),R,.69,p*.75,.337),_.push(Ks(y,1.007+C,A)),i(y,.904+C/2,.389,C+.323,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[S,M]=_,T=b?Fo:c[p]>=l[p]?fh:uh,E=new ot(T).multiplyScalar(b?.86:.16);s(S,M,b?.043:.016,E),(b||p%2===0)&&r(S,M,T,.423,p*.231,b?.638:.259),e(y,.035,2.436,.38,.065,.125,b?Fo:zr,b),i(y,.44,.407,.622,{...g,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,zr),o("NOW",uh,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+m,Fo,-.121,-.087,2.619,3.69,.296),o("STEP +1",fh,2.453,-.087,2.619,1.648,.282)}var Zi=(...n)=>new F(...n),Vd="#0f1d38",Zs="#243653",a0="#435878",ji="#60d5ff",Uo="#70f4ca",l0="#ffbc65",Hd="#ff7395",ev={Sign:Hd,Exponent:l0,Fraction:ji,Integer:Uo},c0=Math.PI*2;function ko(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function x2(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let d=n.layers[t],{store:u}=d,{reference:g,packet:x,errors:m,d:p,binary:b,raw:y,name:_}=Il(d,c,h),S={section:"Quantization",l:t,token:c,head:0},M=-1.95,T=2.68;e(-.04,.1,-.12,8.96,.27,1.94,Zs),e(-.04,.173,.864,8.87,.032,.018,ji,!0);for(let D of[-3.78,-.1,1.7,3.86])i(Zi(D,.08,-.54),Zi(D*.4,1,-2.58),.21,Zs,!1),i(Zi(D,.08,-.39),Zi(D*.4,1.13,-2.58),.04,ji);r(M,T,-.54,2.57,.68,Zs),r(M,T,-.13,2.47,.31,Vd),o(M,T,.039,2.416,.022,ji,!0),o(M,T,.049,2.33,.067,Zs),o(M,T,.05,1.63,.064,a0),o(M,T,.055,1.108,.015,ji,!0);let E=u.bits===4?b:"0x"+y.toString(16).toUpperCase().padStart(u.bits/4,"0");l(_+" / "+u.precision,Uo,M,T+.543,.084,1.74,.273),l(E,"#f0feff",M,T+.195,.091,1.978,.379),l(g[p].toFixed(5),ji,M,T-.181,.091,1.82,.242),l(x.values[p].toFixed(5),l0,M,T-.47,.091,1.72,.242),l("\u0394 "+m[p].toExponential(1),Hd,M,T-.751,.091,1.451,.204);for(let D=0;D<64;D++){let z=c0*D/64;e(M+2.324*Math.sin(z),T+2.324*Math.cos(z),.065,.017,D%8?.048:.12,.015,D%8?a0:ji,!0,-z)}for(let D=0;D<u.bits;D++){let z=c0*D/u.bits,N=Math.sin(z),O=Math.cos(z),k=Math.min(.61,10.41/u.bits),H=M+1.93*N,j=T+1.93*O,J=Number(b[D]),ft=ev[ko(u,D)],et=f===D,q=(J?.447:.133)+(et?.29:0);e(H,j,.051+q*.5,k,.624,q,et?a0:Zs,!1,-z),e(H,j,.054+q,k*.81,.486,.034,J?ft:new ot(ft).multiplyScalar(.075),!0,-z),e(M+2.21*N,T+2.21*O,q+.08,k*.94,.051,.028,et?"#ffffff":ft,!0,-z),(et||J)&&a(Zi(H,j,.041),Zi(H,j,q+.16),ft,.68,D*.646,.34);let nt=c0*(.25-(D+.5)/u.bits);o(M,T,.073,1.55,.104,ft,!0,nt+.021,nt+c0/u.bits-.021),et&&(o(M,T,.092,1.413,.05,"#ffffff",!0,nt+.015,nt+c0/u.bits-.015),i(Zi(M+N*1.06,T+O*1.06,.11),Zi(H,j,q+.197),.033,"#ffffff"));let ht=Math.min(.66,11.3/u.bits);s(H,j,ht,ht,{...S,key:{scalar:p,bit:D},caption:ko(u,D)+" bit "+(u.bits-1-D)+" \xB7 "+J},.05+q/2,q+.176)}let v=Math.max(.001,...g.map(Math.abs),...x.values.map(Math.abs)),w=n.cfg.attention==="MLA",A=w?1:2,C=u.width/A,R=Math.min(.91,4.21/C),P=D=>1.72+D*1.85+(w?.944:0),I=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,Vd);for(let D=0;D<A;D++){let z=P(D);e(z,I,.096,1.78,4.52,.17,Zs),e(z,I,.209,1.66,4.38,.11,Vd),l(w?"LATENT":D?"VALUE":"KEY",D?l0:ji,z,4.926,.22,1.73,.31);for(let N=0;N<C;N++){let O=D*C+N,k=O===p,H=I+((C-1)/2-N)*R,j=k?.735:.422;if(e(z,H,(j+.2)/2,1.65,R*.95,j-.2,k?a0:Zs),k){e(z,H+R*.432,j+.034,1.64,.026,.044,Uo,!0),e(z,H-R*.432,j+.034,1.64,.026,.044,Uo,!0);let et=Zi(z-.82,H,j+.13),q=Zi(.73,H,j+.13);i(et,q,.03,Uo),a(et,q,Uo,.64,0,.37)}[g[O],x.values[O]].forEach((et,q)=>{let nt=.036+1.33*Math.abs(et)/v,ht=H+(q?-.185:.185)*R;e(z-.749,ht,j+.057,.077,R*.249,.066,et<0?Hd:a0,et<0),e(z-.642+nt/2,ht,j+.056,nt,R*.28,.091,q?l0:ji,!0)});let ft=(w?"Latent":D?"Value":"Key")+" "+(N+1);s(z,H,1.66,R,{...S,key:{scalar:O,bit:-1},caption:ft+" \xB7 "+g[O].toFixed(4)+" \u2192 "+x.values[O].toFixed(4)},(j+.2)/2,j+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,Zs),e(D,2.72,.55,.03,4.89,.026,ji,!0);l(u.stride+" B / TOKEN",l0,2.645,.216,.926,2.93,.231)}var vs=(...n)=>new F(...n),mh="#0d1c39",Br="#243b61",Gd="#060e22",gh="#547597",h0="#5ed9ff",nv="#ce8aff",u0="#6cffd6",y2="#ffbe7a",v2=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function _2(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,d=f?1:n.groups,u=P=>Math.floor(P*d/4),g=P=>.65+(P-(d-1)*.5)*x,x=d===4?1.56:d===2?2.39:3.07,m=g(0)-x/2,p=g(d-1)+x/2,b=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",_=.101,S=Math.min(.648,(3.88-_*(h.pages.length-1))/b),M=S*b+(h.pages.length-1)*_,T=.47+(3.88-M)*.5,E=T+M,v=p-m+1.67,w=.65-.72,A=E+.33;e(w,(E+T)/2,-.71,v,M+.44,.35,mh);for(let P of[-1,1]){let I=w+P*v*.5;e(I,E*.5,-.05,.156,E+.35,1.78,Br),e(I,E*.5,.848,.041,E+.33,.027,h0,!0),e(I,.05,-.084,.47,.125,2.06,Br),e(I,.08,.95,.36,.04,.028,h0,!0),i(vs(I,1,-1),vs(I*.31,1,-2.42),.105,Br,!1),s(vs(I,1,-1),vs(I*.31,1,-2.42),h0)}for(let P of[T-.106,E+.14])e(w,P,-.02,v,.22,1.65,Br),e(w,P,.812,v-.14,.024,.026,gh,!0);for(let P=0;P<4;P++){let I=(P-1.5)*1.74+.38,D=v2[P],z=u(P),N=g(z),O=vs(N,A-.04,.23),k=vs(I,5.5,-.26);e(k.x,k.y,k.z,1.25,.55,.57,Br),e(k.x,k.y-.223,k.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,k.x,k.y,k.z+.29,1.17,.32);let H=l<0||P===l,j=new ot(D).multiplyScalar(H?.86:.29);O.x+=((P+.5)%(4/d)-2/d)*.14,i(O,k,.073,Gd,!1);let J=vs(0,0,.046);O.add(J),k.add(J),i(O,k,.037,j),H&&s(O,k,D,.52,.13*P),r(k.x,k.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(z+1))},k.z,.57)}let C=l<0?-1:u(l);for(let P=0;P<d;P++){let I=g(P),D=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(I,A,.24,x-.03,.53,.89,mh),o(D,P===C?u0:h0,I,A,.699,x-.08,.28),e(I,A+.23,.695,x-.16,.035,.02,P===C?u0:gh,!0)}for(let P=0;P<h.pages.length;P++){let I=h.pageSize*S,D=E-P*(I+_)-I*.5,z=v2[P];e(w,D,-.458,v-.06,I,.077,Gd),y&&(e(w,D+I*.5+.022,.824,v-.14,.035,.032,z,!0),o("P"+(P+1),z,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,Br));for(let N=0;N<h.pageSize;N++){let O=P*h.pageSize+N,k=D+((h.pageSize-1)/2-N)*S,H=O<h.count,j=(O+1).toString().padStart(2,"0")+"  "+(H?Array.from(n.tokens[O]).slice(0,12).join("")+(Array.from(n.tokens[O]).length>12?"\u2026":""):"FREE");o(j,H?O===a?u0:"#bccfed":gh,m-.72,k,.86,1.33,Math.min(.31,S*.93));for(let J=0;J<d;J++){let ft=g(J),et=O===a&&(C<0||C===J),q=h.bits===32?1:h.bits===8?.72:.54,nt=H?.62+(et?.26:0)+q*.076:.12;if(e(ft,k,nt-q*.5,x-.052,S*.9,q,H?Br:mh),e(ft,k,nt+.022,x-.133,S*.767,.041,Gd),!H){e(ft,k,nt+.055,x-.32,.026,.022,gh);continue}let ht=f?c[O].latent:[...c[O].K[J],...c[O].V[J]],At=(x-.27)/(ht.length+(f?0:.53));if(ht.forEach((Rt,Yt)=>{let V=Yt-(ht.length-1)*.5,te=ft+(V+(f?0:Math.sign(V)*.265))*At,Y=Math.abs(Math.tanh(Rt)),Q=new ot(f?y2:Yt<4?h0:nv).multiplyScalar((et?1:.73)*(.133+Y));e(te,k,nt+.069,At*.755,S*.535,.079,Q,!0)}),et){for(let Rt of[-1,1])e(ft,k+S*Rt*.417,nt+.092,x-.108,.023,.031,u0,!0);s(vs(ft-x/2+.09,k-S*.417,nt+.12),vs(ft+x/2-.09,k-S*.417,nt+.12),u0,.45,0,.44)}let Mt="Token "+(O+1)+" \xB7 "+(f?"latent":"KV "+(J+1))+" \xB7 "+h.stride+" B / token";r(ft,k,x-.026,S,{section:"KV cache",l:t,head:J*(4/d),token:O,caption:Mt+" \xB7 "+n.tokens[O]},nt-q*.5,q+.23)}}}let R=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+b+"   "+h.bytes+" B";e(w,T-.31,.733,v-.19,.44,.294,mh),o(R,y2,w,T-.306,.887,Math.min(4.4,v-.36),.334)}function b2(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),f=Math.floor(e/Math.ceil(i/c)),d=Math.max(5,Math.floor(.081*Math.min(h,f))),u=h-2*d,g=f-2*d;if(u<22||g<22)continue;let x=0;for(let m of n)x+=Math.log(Math.min(g/m.height,u/m.width));x>s&&(s=x,r=c,o=h,a=f,l=d)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},f)=>{let d=Math.floor(f/3),u=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(d%r+.5)),y:Math.floor(a*(Math.floor(d/r)+.5)),width:c*u,height:h*u,channel:f%3,pad:l}})}function xh(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new gr(t);r.anisotropy=4;let o=new he({uniforms:{letters:{value:r},pixelRatio:{value:new Ft},base:{value:new ot("#081422")}},vertexShader:`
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
    `}),a=[],l=[],c=[],h=[],f=null,d,u=new Map;function g(){c=[],a=[],l=[],h=[],u.clear()}function x(b,y,_,S,M,T,E,v="front"){b=String(b);let w=JSON.stringify([b,T,E]),A=u.get(w);A===void 0&&(u.set(w,A=c.length),c.push({text:b,width:T,height:E}));let C=new ot(y);for(let[R,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let I=T*R/2,D=E*P/2;if(v==="up")a.push(_+I,S,M-D);else if(v==="summit"){let z=.515*I-.636*D,N=-.857*I-.382*D;a.push(_+z,S+.671*D,M+N)}else v==="ramp"?a.push(_-D,S+I*.5,M-I*Math.sqrt(.75)):v==="left"?a.push(_,S+D,M+I):a.push(_+I,S+D,M);l.push(C.r,C.g,C.b),h.push(A,R,P)}}function m(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let b=S=>2*Math.ceil(S/2),y=Math.max(1,...d.map(S=>b(S.width))),_=Math.max(1,...d.map(S=>b(S.height)));i.width<y&&(i.width=y),i.height<_&&(i.height=_),s.textAlign="center",s.textBaseline="middle";for(let[S,{x:M,y:T,width:E,height:v,channel:w}]of d.entries()){let A=b(E),C=b(v),{text:R}=c[S],P=Math.max(1,Math.floor(v*.76)),I=N=>{s.font="600 "+N+"px monospace";let O=s.measureText(R);return{w:Math.max(O.width,O.actualBoundingBoxLeft+O.actualBoundingBoxRight,1),h:Math.max(O.actualBoundingBoxAscent+O.actualBoundingBoxDescent,1),x:.5*(O.actualBoundingBoxLeft-O.actualBoundingBoxRight),y:.5*(O.actualBoundingBoxAscent-O.actualBoundingBoxDescent)}},D=P,z=I(D);for(;D>1&&(z.w>E*.95||z.h>v*.92);)D=Math.max(1,Math.min(D-1,Math.floor(D*Math.min(E*.95/z.w,v*.92/z.h)))),z=I(D);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,C),s.fillStyle="#fff",s.fillText(R,A*.5+z.x,C*.5+z.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][w],s.fillRect(0,0,A,C),e.drawImage(i,0,0,A,C,M-A*.5,T-C*.5,A,C)}r.needsUpdate=!0}function p(){let b=JSON.stringify(c);b!==f&&(d=b2(c,t.width,t.height),m(),f=b);let y=[],_=[],S=[];for(let v=0;v<h.length;v+=3){let{x:w,y:A,width:C,height:R,channel:P,pad:I}=d[h[v]];y.push((w+h[v+1]*C*.5)/t.width,1-(A-h[v+2]*R*.5)/t.height),_.push(h[v+1]*.5,h[v+2]*.5),S.push(+(P===0),+(P===1),+(P===2),I)}let M=new pe;M.setAttribute("position",new $t(a,3)),M.setAttribute("uv",new $t(y,2)),M.setAttribute("tile",new $t(S,4)),M.setAttribute("localFace",new $t(_,2)),M.setAttribute("ink",new $t(l,3));let T=new me(M,o),E=new Xe;return T.onBeforeRender=v=>{v.getCurrentViewport(E),o.uniforms.pixelRatio.value.set(E.z/innerWidth,E.w/innerHeight)},T}return{begin:g,plaque:x,finish:p}}function Wd(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function M2(n,t){let e=n.down.map((r,o)=>Wd(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let f=c>0?Math.max(...o):Math.min(...o),d=o.indexOf(f),u=Math.abs(h)*2.54/i;s.push({channel:r,neuron:d,x:t+c*.527,y:.564+u*.5,z:(r-7.5)*.35,h:u,side:c,sum:h})}return s}var No=(...n)=>new F(...n),Ji="#25345c",Xd="#101e36",S2="#a4bfe3",d0="#46f7d4",_s=xs.map(([,,n])=>n);function w2(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let f=n.layers[t].rows[l],d=Math.max(0,c),u=h<0?Nl(f,c):h,g=[];xs.forEach(([,b],y)=>{let _=(y-1.5)*1.71,S=_s[y],M=y===3?d:u;e(_,.21,0,1.57,.44,6.25,Ji),e(_,.38,0,1.47,.22,6.15,Xd),e(_,.052,0,1.5,.04,6.3,S,!0);for(let T of[-1,1]){let E=_+T*.713;e(E,.45,0,.09,.22,6.08,Ji),e(E,.564,0,.024,.014,6.06,S,!0);for(let v=0;v<16;v++)e(E,.565,(v-7.5)*.35,.084,.02,.024,v%4?S:S2,!0)}e(_,.39,3.109,1.62,.63,.144,Ji),a(b.toUpperCase(),S,_,.41,3.184,1.58,.4);for(let T of N1(f,y,M)){let{x:E,z:v,w,d:A,tip:C,base:R,active:P,strength:I,caption:D}=T,z=y===3?32+A:{neuron:A,index:d},N={section:"Feed-forward",l:t,head:0,token:l,key:z,caption:D};if(o(T,N),P){g.push(No(E,C,v)),e(E,C+.07,v,.112,.135,.125,S,!0),i(E,C+.07,.112,.135,N,v,.125);for(let O of[-1,1]){let k=E+O*(w+.017);e(k,R+.035,v,.042,.096,.285,S,!0)}}(P||I>.46)&&r(No(E-w,R,v),No(E-w,C,v),S,.32+.19*I,A*.614,.27)}});for(let b of M2(f,1.5*1.71)){let{channel:y,neuron:_,x:S,y:M,z:T,h:E,sum:v,side:w}=b,A=w>0?d0:"#ff4777",C={neuron:_,index:y},R=(w>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+v.toFixed(4)+" \xB7 N"+(_+1);e(S,M,T,.116,E,.177,Ji),e(S,M,T,.075,E,.19,new ot(A).multiplyScalar(.66),!0),e(S,M+E*.5,T,.142,.045,.211,A,!0),i(S,M,.143,E+.05,{section:"Feed-forward",l:t,head:0,token:l,key:C,caption:R},T,.213)}let x=3.97;for(let b of[-1,1]){let y=2.56*b;for(let _=0;_<4;_++){let S=(_-1.5)*.676,M=_s[_];e(S,-1.16,y,.18,2.36,.2,Ji),e(S,-1.16,y+b*.102,.033,2.36,.01,M,!0),e(S,-.22,y,.31,.45,.34,Xd),e(S,-.439,y,.34,.046,.35,M,!0)}e(0,-.016,y,5.8,.14,.46,Ji)}let m=g.map((b,y)=>{let _=No(b.x,x,b.z);s(b,_,.029,_s[y]),y===0||y===1?r(b,_,_s[y],.65,0):r(_,b,_s[y],.65,-.65);let S={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:u,index:d},caption:xs[y][1]+" "+((y===3?d:u)+1)+" \xB7 "+f[xs[y][0]][y===3?d:u].toFixed(4)};return e(_.x,_.y-.055,_.z,.246,.165,.221,Ji),e(_.x,_.y-.027,_.z,.251,.067,.226,_s[y],!0),e(_.x,_.y+.062,_.z,.117,.11,.12,"#ecfaff",!0),i(_.x,_.y,.264,.274,S,_.z,.24),_}),p=(b,y,_,S)=>{r(b,y,_,.6,-.34,.5,S);let M=new yr(b,b.clone().lerp(y,.5).add(No(0,S,0)),y),T=b;for(let E=1;E<=20;E++){let v=M.getPoint(E/20);s(T,v,.028,_),T=v}};p(m[0],m[2],_s[0],1.55),p(m[1],m[2],_s[1],.47),p(m[2],m[3],_s[3],1.12),f.routing.length>1&&f.routing.forEach((y,_)=>{let S=(_-1.5)*1.72,M=-3.16,T=f.expert===_,E="E"+(_+1)+" "+(y*100).toFixed(1)+"%",v=T?d0:S2;if(e(S,2.36,M,.056,4.04,.07,Ji),e(S,4.48,M,1.61,1.25,.34,Xd),e(S,4.48-.42,M+.18,1.45,.123,.06,Ji),e(S-1.45*(1-y)/2,4.48-.42,M+.22,y*1.45,.12,.04,v,!0),e(S,4.48+.573,M,1.61,.044,.41,T?d0:Ji,T),a(E,v,S,4.48+.11,M+.178,1.52,.41),T){let w=No(S,4.0200000000000005,M+.17);for(let A of[m[0],m[1]])s(w,A,.021,d0),r(w,A,d0,.62)}i(S,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(_+1)+(T?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},M,.42)})}var Oo="#25395b",E2="#101d34",f0="#456180",zo="#57f5cf",qd="#ca9efe",T2="#5edaff",iv="#ff8cba",p0=Math.PI*2,$i=(...n)=>new F(...n);function sv(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new fe,c=new an,h=$i(),f=$i(),d=new ce,u=$i(0,0,1),g=new _n;function x(E,v,w,A,C,R,P,I,D=!1,z=0){let N=Number(D);l.compose($i(v,w,A),z?.isQuaternion?z:c.setFromAxisAngle(u,z),$i(C,R,P)),d.getNormalMatrix(l);let O=new ot(I),k=E.attributes,H=E.index?.array,j=e[N].length/3;for(let J=0;J<(H?.length??k.position.count);J++)i[N].push(j+(H?H[J]:J));for(let J=0;J<k.position.count;J++)h.fromBufferAttribute(k.position,J).applyMatrix4(l),D||f.fromBufferAttribute(k.normal,J).applyNormalMatrix(d),e[N].push(h.x,h.y,h.z),D||r[N].push(f.x,f.y,f.z),s[N].push(O.r,O.g,O.b)}let m=(...E)=>x(g,...E),p=(E,v,w,A,C,R,P=!1,I=0,D=p0)=>{let z=Math.max(4,Math.ceil(84*(D-I)/p0)),N=new _a(A-C,A,z,1,I,D-I);x(N,E,v,w,1,1,1,R,P),N.dispose()},b=(E,v,w,A,C,R)=>{let P=new xa(A*.96,A,C,64);P.rotateX(Math.PI*.5),x(P,E,v,w,1,1,1,R),P.dispose()},y=$i(0,1,0);function _(E,v,w,A,C=!0){let R=v.clone().sub(E),P=R.length();P<1e-5||m((E.x+v.x)/2,(E.y+v.y)/2,(E.z+v.z)/2,w,P,w,A,C,c.setFromUnitVectors(y,R.normalize()))}function S(E,v,w,A=.8,C=0,R=.48,P=0){a.push([...E.toArray(),P?8:7,P||R,A,C,...new ot(w).toArray(),...v.toArray()])}function M(E,v,w,A=.31,C=0){let R=E.length-1,P=new ot(w).toArray();for(let I=0;I<R;I++){let D=E[I],z=E[I+1];_(D,z,v,w),A&&a.push([...D.toArray(),9,R,A,C-I/R,...P,...z.toArray()])}}return{box:m,beam:_,strand:M,packet:S,packets:a,dial:b,ring:p,hit:(E,v,w,A,C,R=0,P=.7)=>o.push({box:new Me().setFromCenterAndSize($i(E,v,R),$i(w,A,P)),data:C}),zones:o,cylinder(E,v){t.push(E),o.push({cell:E,data:v})},finish(E,v){t.length&&E.add(Ql(t,n)),g.dispose(),e.forEach((w,A)=>{let C=new pe;C.setAttribute("position",new $t(w,3)),C.setAttribute("color",new $t(s[A],3)),C.setIndex(i[A]),r[A].length&&C.setAttribute("normal",new $t(r[A],3)),E.add(new me(C,v[A]))})}}}function rv(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:f,pitch:d}=qa(o,l),u=n.cfg.position==="RoPE"?zo:n.cfg.position==="None"?f0:T2;t(c,h*.5,-.07,.094,h,.13,Oo),t(c+.03,h*.5,.008,.025,h,.022,u,!0),e(c,h,.01,f,.18,E2),i(c,h,.105,f*.96,f*.095,Oo),i(c,h,.115,f*.932,.019,u,!0),i(c,h,.119,f*.825,.016,f0,!0);for(let p=0;p<24;p++){let b=p*p0/24,y=f*.777;t(c+y*Math.cos(b),h+y*Math.sin(b),.123,f*(p%6?.043:.128),.012,.012,p%6?f0:T2,!0,b)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";Qn(4,l).forEach((y,_)=>{let S=p?y:0,M=p?_?qd:zo:f0,T=gd(f,_);i(c,h,.133+_*.04,T,.016,f0),S!==0&&i(c,h,.14+_*.04,T,.025,M,!0,0,S%p0);let E=T*Math.cos(S),v=T*Math.sin(S);t(c+E/2,h+v/2,.157+_*.04,T,.021,.018,M,!0,S),i(c+E,h+v,.173+_*.04,.048,.047,M,!0)})}else n.offsets[l].forEach((p,b)=>{let y=b*p0/16,_=xd(f,p);t(c+Math.cos(y)*_/2,h+Math.sin(y)*_/2,.16,_,.032,.02,p<0?iv:zo,!0,y)});e(c,h,.22,.037,.07,Oo);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,u,c,h-f-.123,.129,d*.94,.21);let m=n.cfg.position==="RoPE"?" \xB7 "+Qn(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,d*.94,f*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+m})})}function ov(n,t,{box:e,hit:i},s,r,o){let a=t?n.layers[t-1].rows[r].output:n.input[r],{pre:l}=n.layers[t].cache[r],h=1.44/Math.max(1,...a.map(Math.abs),...l.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,E2);for(let d=0;d<9;d++)e(0,1.87+.36*(d-4),.04,6.57,.01,.012,d===4?"#929aba":"#26314d",!0);for(let d=0;d<16;d++){let u=(d-7.5)*.403;d===o&&(e(u,1.87,.061,.39,3.07,.018,"#283148",!0),e(u,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,x]of[a[d],l.output[d]].entries()){let m=h*x,p=u+(g?.077:-.077),b=g?zo:qd;e(p,1.87+m/2,.112,.127,Math.max(.016,Math.abs(m)),.127,Oo),e(p,1.87+m/2,.185,.092,Math.max(.015,Math.abs(m)),.013,new ot(b).multiplyScalar(.61),!0),e(p,1.87+m,.16,.14,.026,.135,b,!0)}i(u,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:d,caption:"Channel "+(d+1)+" \xB7 "+a[d].toFixed(3)+" \u2192 "+l.output[d].toFixed(3)})}for(let d of[-1,1])e(d*3.44,1.87,0,.12,3.88,.41,Oo),e(d*3.44,1.87,.211,.034,3.84,.022,zo,!0),e(0,1.87+d*1.86,0,6.88,.117,.44,Oo);let f=n.cfg.norm==="LayerNorm";f&&e(0,1.87+l.mean*h,.27,6.4,.023,.03,"#ffbd60",!0),s("IN",qd,-2.18,3.52,.17,.89,.23),s(n.cfg.norm,zo,-.75,3.52,.17,1.76,.23),s(f?"MEAN "+l.mean.toFixed(3):"RMS "+l.rms.toFixed(3),"#ffcc79",1.85,3.52,.17,2.34,.23)}function A2(n,t,e,i,s,r,o){let a=[new Ma({metalness:.56,roughness:.415,vertexColors:!0}),new zi({vertexColors:!0})],l={query:-1,h:0,key:-1},c,h,f=[],d,u=0,g=0,x=0,m,p=-1,b=-1,y=-1,_=2.99;function S(){h&&(n.remove(h),t.packets(),h.traverse(A=>A.geometry?.dispose()),h=null,f=[])}function M(A){x=A,h.userData.instrument===4?(h.position.y=.62+s.getComponent(g),h.scale.set(1,Math.max(1e-4,A),1),h.visible=A>.012):h.scale.setScalar(Math.max(1e-4,A)),e.set(h.position.x,A,h.userData.instrument),t.refresh()}function T(){if(S(),![1,2,3,4,5,6,7,9,10,11,12,13].includes(u))return;if((u===11||u===12)&&!d.encoder){u=0,m=null,e.set(0,0,0);return}h=new Si,h.userData.instrument=u,h.userData.narrow=innerWidth/innerHeight<.76,h.rotation.y=u>=4?0:-Math.PI/2,u===13?(h.rotation.y=-Math.PI/2,h.position.set(ti,Ao,0),h.add(o.build(d,!0))):u>=11?(h.position.set(-7.94+7*g,8.35,u===11?-11:-5.77),h.rotation.y=-Math.PI/2):u===1?h.position.set(-13,eh,0):u===4?h.position.set(-7.97+g*7,3.74,0):u===6?h.position.set(-7.9+7*g,-3.45,7.63):u===9?h.position.set(2.65,-3.75,7.45):u===10?h.position.set(-3.5+7*g,-3.75,7.45):u===5?h.position.set(-8+7*g,-3.75,7.45):h.position.set(u===2?Wa:(u===7?-4.7:-9.6)+g*7,u===7?5.86:u===2?Xa:_,0);let A=sv(r);if(c??=xh(512),c.begin(),u===13)D1(d,A,c.plaque);else if(u>=11)a2(d,g,A,c.plaque,l.query,l.h,l.key,u===12);else if(u===4)p2(d,g,A,c.plaque,i);else if(u===2)rv(d,A,c.plaque);else{let C={1:l2,3:ov,5:_2,6:m2,7:w2,9:g2,10:x2}[u];C(d,g,A,c.plaque,d.tokens[p]?p:d.tokens.length-1,b,y)}A.finish(h,a),A.packets.length&&t.packets(A.packets,h),h.add(c.finish()),n.add(h),f=A.zones,M(x)}function E(A,C=0,R=!1){[1,2,3,4,5,6,7,9,10,11,12,13].includes(A)||(A=0);let P=innerWidth/innerHeight<.76,I=u!==A||g!==C||(A===4||A>=11)&&h?.userData.narrow!==P;if(!A&&!h)return;u=A,A&&(g=C),A&&I&&(x=0,T());let D=A?1:0;R||matchMedia("(prefers-reduced-motion: reduce)").matches?(m=null,M(D),A||S()):m={from:x,to:D,start:performance.now()}}function v(A){if(!m)return;let C=ve.smoothstep(A-m.start,0,h.userData.instrument===4?1100:860);M(ve.lerp(m.from,m.to,C)),C>=1&&(m=null,u||S())}function w(A){if(!u||!h||x<.25)return;h.updateMatrixWorld();let C=A.clone().applyMatrix4(h.matrixWorld.clone().invert()),R=$i(),P=null,I=1/0;for(let D of f){let z=D.cell?Co(D.cell,C):C.intersectBox(D.box,R)?R.distanceTo(C.origin):1/0;z<I&&(P=u===2?{...D.data,dial:!0,box:D.box.clone().applyMatrix4(h.matrixWorld)}:D.data,I=z)}return P}return{set:E,animate:v,pick:w,subject(){if(!u||!h)return;let A=[];for(let{geometry:C}of h.children){if(!C?.attributes.position.count)continue;C.boundingBox||C.computeBoundingBox();let{min:R,max:P}=C.boundingBox;for(let I of[R.x,P.x])for(let D of[R.y,P.y])for(let z of[R.z,P.z])A.push($i(I,D,z).applyQuaternion(h.quaternion).add(h.position))}return A},delay(A){m&&(m.start+=A)},source(A,C,R){A===l.query&&C===l.h&&R===l.key||(l={query:A,h:C,key:R},u>=11&&T())},edge(){u===4&&T()},channel(A=-1,C=-1,R=-1){p===A&&b===C&&y===R||(y=R,p=A,b=C,(u===1||u>=3&&u!==4&&u<11)&&T())},load(A){d=A,u&&T()}}}function C2(n,t,e){let i=n.index.setUsage(Gi),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f,plane:d}=c;if(!o.intersectsBox(h))continue;let{min:u,max:g}=h;for(let x=0;x<3;x++){if(d>=0&&x!==d)continue;let m=x===0?"x":x===1?"y":"z",p=f+(d<0?x*12:0),b=a[m]>g[m]?p:a[m]<u[m]?p+6:-1;if(Math.min(Math.abs(a[m]-u[m]),Math.abs(a[m]-g[m]))<.085){for(let y=0;y<12;y++)r[l++]=s[p+y];continue}if(!(b<0))for(let y=0;y<6;y++)r[l++]=s[b+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function R2(n,t,e,i,s){let r=n.index.setUsage(Gi),o=r.array.slice();r.array=o;let a=new Me;return(l,c,h)=>{s.value=h;let f=l.planes[5],d=f.normal,u=0;for(let g of t){if(!i(g.data))continue;if(a.copy(g.bounds),g.bank>=0){let m=e.getComponent(g.bank);a.max.y+=m,g.data?.stem||(a.min.y+=m)}if(!l.intersectsBox(a))continue;let x=g.range;if(g.options.length){let{min:m,max:p}=a,b=f.constant+d.x*(d.x>0?m.x:p.x)+d.y*(d.y>0?m.y:p.y)+d.z*(d.z>0?m.z:p.z);for(let y of g.options){if(y.limit>b*h)break;x=y.indices}}o.set(x,u),u+=x.length}n.setDrawRange(0,u),u&&(r.clearUpdateRanges(),r.addUpdateRange(0,u),r.needsUpdate=!0)}}function P2(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let d="#ffb44a",u="#ffdb83",g="#191e34",{ranking:x}=n;s(14.04,4.45,d),r(11.98,d);let m=ql;x.forEach(({token:p,p:b},y)=>{let _=Ri(y,x.length),{height:S,x:M,z:T}=qi(y,x,n.heightScale),E=m+S,v=b/x[0].p,w=new ot(u).multiplyScalar(.55+.45*Math.sqrt(v));h("Output",2,M,(E-2.5)/2,T,.85,E+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(b>0&&b<5e-5?"<0.01":(b*100).toFixed(2))+"%",y);let A=new ot(d).multiplyScalar(.58);e(M,-2.645,T,.83,.43,1.075,g),i(M,-2.46,T,.89,.026,1.085,A),e(M,-2.405,T,.806,.07,.982,"#45516e"),S>1e-4&&e(M,m+S/2,T,.702,S,.89,new ot(v,y/19,0),f);for(let C of[-1,1])i(M+.425,-2.63,T+C*.36,.01,.125,.035,w),i(M+C*.35,E+.068,T,.023,.035,.884,w);e(M,E+.038,T,.79,.079,1.01,"#574857"),e(M,E+.092,T,.724,.067,.909,"#141c30"),i(M,E+.087,T,.748,.016,.967,w),l(p,"#fff0d1",M+.037,E+.249,T+.011,.98,.34,"summit"),o(M,E+.16,T,y<3?1.82:.58,d),c(M+.375,m,T,2,S,.28+.11*v,u),a(C=>Yl({x:M,z:T},_,C,t()),8,.013+.033*v,w)})}function I2(n){let t=new Ft(-1,-1),e=new he({side:Hn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],f=[];i=o.layers.map(u=>u.rows),a||i.forEach((u,g)=>{let x=1.47/u.length;u.forEach(({heads:m},p)=>m[0].weights.forEach((b,y)=>{let _=-9.6+7*g+1.84+x*(y-(u.length-1)/2),S=2.01-x*(p-(u.length-1)/2),M=l.length/3;for(let[T,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(_+T*.405*x,S+E*.405*x,3.55),c.push(p,y,g),h.push(...m.map(v=>v.weights[y]));f.push(M,M+1,M+2,M,M+2,M+3)}))});for(let{rank:u,d:g,value:x,y:m,z:p,fraction:b,threshold:y}of Vl(o)){let _=l.length/3;for(let[S,M]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(p+S*.132,m+M*.132,.061):l.push(ti,m+M*.132,p+S*.132),c.push(g,u,-1),h.push(Math.sign(x)*b,y,S,M);f.push(_,_+1,_+2,_,_+2,_+3)}let d=new pe;for(let[u,g,x]of[["position",l,3],["cell",c,3],["weights",h,4]])d.setAttribute(u,new $t(g,x));return d.setIndex(f),new me(d,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=g=>Math.max(0,Math.min(l.length-1,Math.floor((.5+g/1.47)*l.length))),f=h(a.x-(-9.6+7*o+1.84)),d=h(2.01-a.y),u=l[d].heads[c].weights[f];return{section:"Attention",l:o,head:c,token:d,key:f,caption:"Q"+(d+1)+" \u2192 K"+(f+1)+" \xB7 "+(u?(u*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var yh=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],av=yh.map(n=>n*n);function L2(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(d,u,g){a.subVectors(n[d],u);let x=g>0?Math.max(0,Math.min(1,a.dot(o)/g)):0;return a.addScaledVector(o,-x)}function h(d,u,g){if(u-d<=1)return;let x=n[d],m=o.subVectors(n[u],x).lengthSq(),p=-1,b;for(let _=d+1;_<u;_++){let S=c(_,x,m).lengthSq();S>p&&(p=S,b=_)}let y=0;for(;y<g&&p>av[y];)y++;r[b-t]=y,l|=1<<y,h(d,b,y),h(b,u,y)}h(t,e,yh.length);let f=[];for(let d=0;d<yh.length;d++){if(!(l&1<<d))continue;let u=yh[d],g=[],x=t;for(let m=t+1;m<=e;m++){if(m<e&&r[m-t]<=d)continue;let p=i+2*x,b=i+2*m;if(g.push(p,p+1,b,b,p+1,b+1),m>x+1){let y=n[x],_=o.subVectors(n[m],y).lengthSq();for(let S=x+1;S<m;S++)r[S-t]===d&&s(S,c(S,y,_),u)}x=m}f.push({limit:u,indices:new Uint32Array(g)})}return f}function D2(n,t,e,i){let s={value:0},r=new he({defines:i?{CURVE_DETAIL:1}:{},side:Hn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],d=[];function u(T){if(!T)return!0;let{l:E,head:v,token:w,stem:A}=T,C=Math.floor((n.x-1)/4)===E;if(C&&n.x!==E*4+v+1)return!1;if(A)return!0;let R=C&&n.y>=0?n.y:e.value;return R<0||w===R}let g=[],x=[],m=new F;function p(T,E,v,w,A=null,C=null){let R=Array.from({length:E+1},(k,H)=>T(H/E));if(C){let k=new Me().setFromPoints(R).expandByScalar(1.4);a.push({points:R,width:v,bounds:k,bridge:C})}let P=new ot(w),I=l.length/3,D=(k,H,j)=>{let J=(I+2*k)*4;for(let ft of[J,J+4])x[ft]=H.x,x[ft+1]=H.y,x[ft+2]=H.z,x[ft+3]=j};if(i)for(let k=0;k<R.length;k++)x.push(0,0,0,0,0,0,0,0);let z=E>=64?12:E>=20?10:E,N=d.length;for(let k=0;k<E;k+=z){let H=Math.min(E,k+z);g.push({options:i?L2(R,k,H,I,D):[],bounds:new Me().setFromPoints(R.slice(k,H+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:N+k*6,count:(H-k)*6})}let O=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:R,width:v,id:O});for(let k=0;k<=E;k++){let H=l.length/3,j=R[k];m.subVectors(R[Math.min(k+1,E)],R[Math.max(0,k-1)]).normalize();for(let J of[-1,1])l.push(j.x,j.y,j.z),c.push(m.x,m.y,m.z),f.push(v*J,A?.stem?-O:O,A?.token??-1,A?.stem?k/E:A?.key??-1),h.push(P.r,P.g,P.b);k&&d.push(H-2,H-1,H,H,H-1,H+1)}}function b(T){let E=new pe;for(let[v,w,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])E.setAttribute(v,new $t(w,A));if(E.setIndex(d),T){for(let v of g)v.range=E.index.array.subarray(v.offset,v.offset+v.count);E.setAttribute("chord",new $t(x,4)),T.push(R2(E,g,t,u,s))}return g=[],x=[],E.computeBoundingSphere(),E.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],d=[],new me(E,r)}let y=new F,_=new F;function S(T,E,v,w,A){let C=null;for(let{points:R,width:P,id:I,data:D}of o)if(!(D.l!==A||!u(D)))for(let z=1;z<R.length;z++){let N=T.distanceSqToSegment(R[z-1],R[z],y),O=_.subVectors(y,T.origin).dot(T.direction);O>E&&O<v&&O<w&&N<(P*.55+O*3.2/innerHeight)**2&&(C={...D,d:O},w=O)}return C}function M(T,E,v,w){let A=null,C=1/0,R=null;for(let{points:P,bounds:I,width:D,bridge:z}of a)if(T.intersectsBox(I)){if(z.peak){let N=.025281-T.distanceSqToPoint(z.peak);if(N>=0){let O=_.subVectors(z.peak,T.origin).dot(T.direction)-Math.sqrt(N);O>=E&&O<v&&O<w&&(R=z,w=O)}}if(!R)for(let N=1;N<P.length;N++){let O=T.distanceSqToSegment(P[N-1],P[N],y),k=_.subVectors(y,T.origin).dot(T.direction);if(k<E||k>v||k>w+.05)continue;let H=D*.5+k*2.1/innerHeight;if(O>H*H)continue;let j=O/(k*k);j>=C||(A=z.segments?z.segments[N]:z,C=j)}}return R??A}return{crossHit:M,visible:u,begin(){o=[],a=[]},path:p,finish:b,intersect:S,line(T,E,v,w){p(A=>A===0?T:E,1,v,w)}}}var Yd=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),Bo=(n,t)=>-9.6+n*7+3.655+t*.424;function F2(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,f)=>h*n.product[f]*n.routing[n.expert])),o=r.map(Yd),a=Yd(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,f=h?n.down:n.product,d=Math.max(...f.map(Math.abs),1e-10);f.forEach((u,g)=>{let x=Bo(t,h?4:g%4),m=-11+(h?g-7.5:Math.floor(g/4)-3.5)*(h?.326:.652),p=1.524,b=Math.abs(u)/d,y=.52+2.25*b,_={query:e,neuron:h?o[g]:g,index:h?g:Yd(r.map(S=>S[g]))};i.push({l:t,b:c,d:g,x,y:p+y*.5,z:m,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:b,value:u,key:_,tint:h?"#ffae66":"#46efc1",active:g===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(g+1)+" \xB7 "+u.toFixed(4)})})}return i}var Vo="#223958",g0="#294966",js="#0a172c",bn="#46f7dd",U2="#8ccaff",hn="#ffc066",fi=(n,t)=>new ot(n).multiplyScalar(t),Zd=(n,t)=>fi(t,.12+.78*Math.abs(Math.tanh(n))),jd=n=>n.indexOf(Math.max(...n));function k2(n,{V:t,chambers:e,frames:i,orb:s,glass:r,box:o,led:a,glow:l,line:c,path:h,plaque:f,zone:d,seed:u,register:g,colors:x}){let{encoder:m}=n,p=m.tokens.length,b=E=>-11+(E-(p-1)/2)*Math.min(.86,5/p),y=Math.min(.713,4.05/p),_=n.tokens.length-1,S=(E,v,w,A)=>c(t(...E),t(...v),w,A);function M(E,v,w){o(E,.58,-11,v,.51,6.85,js),o(E,.91,-11,v-.24,.175,6.656,Vo),o(E,.254,-11,v-.48,.168,6.285,g0);for(let A of[-1,1]){let C=-11+3.44*A;a(E,.423,C,v-.054,.044,.048,fi(w,.54)),a(E,.844,C-.107*A,v-.26,.028,.048,w);for(let R of[-1,1]){let P=E+v*.351*R,I=-11+2.663*A;o(P,-2.04,I,v*.19,4.5,.963,js),o(P,-.352,I,v*.233,.854,1.3,Vo),o(P,-4.089,I,v*.25,.634,1.4,g0),a(P,-.716,I,v*.241,.052,1.32,fi(w,.4)),a(P,-3.899,I,v*.253,.062,1.41,fi(w,.4));for(let D of[-1,1])a(P+D*v*.062,-2.372,I+A*.49,.033,2.28,.025,fi(w,.26))}for(let R=0;R<4;R++)a(E+(R-1.5)*v*.2,1.009,C-A*.35,v*.165,.019,.063,fi(w,.42))}}function T(E,v){i.add(E,v,3.602,-11,.891),o(E,3.602,-11,.032,4.96,5.9,v,r);for(let w of[-1,1])l(E,5.93,-11+w*2.78,1.63,v)}M(-12.847,3.64,bn),M(11.31,2.405,hn),T(-10.696,bn),T(10.18,hn);for(let E=0;E<p;E++){let v=b(E),w=m.tokens[E],A=m.input[E],C=Array.from(w).slice(0,14).join("");o(-12.845,2.383,v,2.89,1.294,y,js),a(-12.845,3.046,v,2.84,.042,.88*y,bn),o(-12.845,3.093,v,2.653,.038,.948*y,g0),f(C,bn,-12.845,3.124,v,2.55,.876*y,"up");let R=m.context[E];for(let I=0;I<16;I++){let D=I%4,z=Math.floor(I/4),N=(D-1.5)*y*.22;a(-14.299,2.746-z*.241,v+N,.051,.186,.166*y,Zd(A[I],A[I]<0?x[3]:bn)),a(10.75+z*.365,6.982,v+N,.297,.059,.176*y,Zd(R[I],R[I]<0?x[3]:hn))}o(-12.842,1.467,v,2.904,.27,y,Vo),a(-12.84,1.63,v,2.822,.035,.65*y,fi(bn,.62)),o(11.3,3.976,v,1.746,5.898,y,Vo),o(11.3,6.907,v,1.74,.087,y,js);for(let I of[-1,1])a(11.3+I*.886,5.388,v,.061,2.651,.193*y,hn),a(11.3+I*.908,6.894,v,.089,.11,y,hn);for(let I=0;I<5;I++)a(11.3,4.183+.559*I,v,1.776,.061,y,fi(hn,.52));l(11.3,7.022,v,1.091,hn),a(10.411,2.864,v,.052,3.143,.193*y,hn),a(11.3,1.734,v,1.78,.058,y*1.018,hn);let P=[t(-12.579,3.068,v)];for(let I=0;I<3;I++){let D=-9.6+7*I;P.push(t(D+3.3,3.068,v),t(D+3.397,1.278,v),t(D+5.609,1.278,v),t(D+5.73,3.068,v))}P.push(t(10.421,3.068,v));for(let I=1;I<P.length;I++)c(P[I-1],P[I],.034,bn);for(let I=0;I<9;I++)u(0,3.098,v,-4,0,.119+.006*I,I%2?bn:U2);d("Encoder",0,-12.845,2.437,v,2.92,1.437,y,0,_,"Source "+(E+1)+" \xB7 "+w,-1,{query:E,key:jd(m.layers[0].rows[E].heads[0].weights)}),d("Cross-attention",0,11.3,4.024,v,1.778,6.042,y,0,_,"Memory "+(E+1)+" \xB7 "+w,-1,{query:_,key:E})}f("SOURCE",bn,-12.844,.631,-7.56,2.92,.348),f("MEMORY",hn,11.31,.631,-7.56,2.116,.339);for(let E of[-1,1])for(let v=0;v<3;v++){let w=3.266+v*.126,A=v===1?"#d1fff4":bn;h(C=>t(-10.2+21*C,w+.11*Math.sin(12*Math.PI*C),-11+E*(2.67+.81*Math.sin(6*Math.PI*C)**2)),144,v===1?.052:.031,A);for(let C=0;C<11;C++)u(0,w,E,-3,0,.123+v*.011,A)}m.layers.forEach(({rows:E},v)=>{let w=-9.6+7*v;M(w+2.91,6.7,bn),T(w,bn),T(w+3.25,U2),f("ENCODER 0"+(v+1),bn,w+2.91,.63,-7.56,3.8,.358);let A=E.at(-1);o(w+1.58,2.495,-11,2.666,.639,5.92,js),o(w+1.58,2.164,-11,2.79,.136,6.026,Vo),a(w+1.58,2.064,-11,2.74,.052,5.92,bn);for(let O=0;O<4;O++){let k=w+.626+O*.645,H=x[O];o(k,2.935,-11,.61,.267,6,g0),a(k,3.074,-11,.526,.044,5.94,fi(H,.48));for(let J=0;J<p;J++){let ft=b(J);a(k,3.156,ft,.286,.118,y*.485,H),a(k,3.201,ft,.126,.103,y*.314,"#ceffff")}for(let J=0;J<4;J++)a(k,2.739-J*.136,-8.015,.542,.087,.053,Zd(A.heads[O].value[J],H));for(let J of p===1?[0]:[0,p-1])E[J].heads[O].weights.forEach((et,q)=>{let nt=b(q),ht=b(J),At=.38+Math.sqrt(et)*.7,Mt=fi(H,At),Rt=w1(k,nt,ht);g("encoder",v,O,J,q,et,H,Rt),h(Rt,20,.019+.115*et,Mt),u(k,3.226,nt,-1,ht,.42+.35*et,Mt)});l(k,3.55,-11,3.42,H);let j=O%2?p-1:0;d("Encoder",v,k,4.411,-11,.639,4.41,6.14,O,_,"Encoder "+(v+1)+" \xB7 H"+(O+1),-1,{query:j,key:jd(E[j].heads[O].weights)})}let C=F2(A,v,p-1);e.push(...C);let R=Bo(v,2);o(R,1.213,-11,2.117,.426,5.57,Vo),a(R,1.203,-8.206,2.03,.052,.039,bn);for(let O=0;O<5;O++){let k=Bo(v,O);o(k,1.475,-11,.399,.098,5.25,js),a(k,1.449,-11,.405,.024,5.28,O===4?hn:bn)}for(let O of C){let{x:k,y:H,z:j,h:J,w:ft,depth:et,base:q,active:nt,strength:ht,key:At,caption:Mt,tint:Rt}=O;d("Encoder MLP",v,k,H,j,2*ft,J,2*et,0,_,Mt,-1,At,Yt=>Co(O,Yt)),(nt||ht>.28)&&u(k-ft,q,j,-9,J,.29+ht*.16,Rt)}let[P,I]=C.filter(O=>O.active),D=A.product[P.d]*A.downWeights[I.d][P.d]*A.routing[A.expert],z={section:"Encoder MLP",l:v,head:0,token:_,key:P.key,caption:"N"+(P.d+1)+" \u2192 C"+(I.d+1)+" \xB7 "+D.toFixed(4)};for(let O of[P,I]){let k=4.58-O.tip;a(O.x,O.tip+.5*k,O.z,.048,k,.048,O.tint),a(O.x,4.58,O.z,.149,.125,.135,O.tint),l(O.x,O.tip,O.z,1.74,O.tint)}h(O=>t(P.x+(I.x-P.x)*O,4.58+.78*O*(1-O),P.z+(I.z-P.z)*O),18,.036,hn,null,z);for(let O=0;O<4;O++){let k=Bo(v,O),H=A.routing[O];if(A.routing.length===1){O===1&&f("SiLU \xD7 Up",bn,R-.212,1.332,-8.192,1.535,.183);continue}let j=.15+1.29*H,J=1.433+j*.5,ft=A.expert===O?hn:"#688aa4";o(k,J,-8.24,.36,j,.173,js),a(k,J,-8.143,.274,j,.027,ft),a(k,J+j*.5,-8.24,.365,.059,.176,ft),f("E"+(O+1),ft,k,1.333,-8.192,.394,.167),d("Encoder MLP",v,k,J,-8.222,.365,j+.061,.213,0,_,"Expert "+(O+1)+(A.expert===O?" \xB7 routed":"")+" \xB7 "+(100*H).toFixed(2)+"%",-1,P.key)}f("\u2193",hn,Bo(v,4),1.334,-8.192,.32,.17),n.layers[v].rows.at(-1).cross.heads.forEach(({weights:O},k)=>{let H=w+.52+k*.77,j=x[k];o(H,2.731,-7.1,.668,2.51,.62,js),o(H,2.92,-7.1,.611,1.684,.67,g0),a(H,3,-6.749,.316,1.58,.05,j),a(H,4.011,-7.1,.639,.064,.599,hn),u(11.29,4.069,-7.1,-2,H,.229+.018*k,hn);let J=jd(O),ft=et=>"Cross "+(v+1)+" \xB7 H"+(k+1)+" \u2192 K"+(et+1);d("Cross-attention",v,H,2.77,-7.1,.69,2.63,.67,k,_,ft(J),-1,{query:_,key:J}),O.forEach((et,q)=>{let nt=(q-(p-1)/2)*.61/p;u(H,4.09,-7.1,5,et,.28+.47*et,j,0,nt);let ht=T1(H,nt,et);g("cross",v,k,_,q,et,j,ht);let At=q===J?ht(15/24):null;At&&(s(At.x,At.y,At.z,.159,fi(j,1.64)),l(At.x,At.y,At.z,1.64,j)),h(ht,24,.021+.094*et,fi(j,.48+.69*Math.sqrt(et)),null,{section:"Cross-attention",peak:At,l:v,head:k,token:_,caption:ft(q)+" \xB7 "+(et*100).toFixed(2)+"%",key:{query:_,key:q}})})}),f("CROSS",hn,w+1.638,1.78,-6.706,2.582,.337)}),S([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,hn),S([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,hn)}function N2(n,t){let e=new Float32Array(Gn*E1*gn),i=new pa(e,Gn).setUsage(ku),s=new pe;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new ma(i,a,l));let r=new ai(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:f}=o.step;f?c=a.write(o,e):h==="Output"?c=Rm(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=r2(o,a.entry,e,l.z===1?l.y:0):c=Um(o,a.pipes,e),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=R1(o,a.entry,e,c,l.z===2?l.y:0))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*Gn),i.needsUpdate=!0)}}function O2(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function cv(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function z2(n,t){let e=new mn(1,1),i=new pn,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new fe,o=new F,a=new Ft;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,d,u,g,x,m,p,b){let y=t.position.y;s.strength.value=0;let _=m*ve.smoothstep(d.position.y-y,.12,1.5);if(!(_<=1e-4)){if(!p){cv(d,y,i),e.setSize(Math.ceil(g/5),Math.ceil(x/8)),u(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}b&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(d.position),a.set(1/g,1/x),s.reflected.value=e.texture}l&&(s.strength.value=_)}}return{uniforms:s,reset:c,render:h,target:e}}var B2=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,V2=`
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
}`,H2=`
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
}`;function Jd(n,t){return t?4.027+1.249*ve.smoothstep(n,-12.5,-8)+2.33*ve.smoothstep(n,7.5,9.15):.076+1.058*(1-ve.smoothstep(n,-10.93,-9.57))}var x0=new F;function pi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;x0.copy(t),x0[i]=0,x0.normalize();let c=.5*o/(o+a),h=1-x0.angleTo(n)/l;return Math.sign(x0[e])===1?h*c:a/(o+a)+c+c*(1-h)}var vh=class n extends _n{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,x=new F,m=.5/o;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),u[b+0]=pi(x,c,"z","y",r,i),u[b+1]=1-pi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),u[b+0]=1-pi(x,c,"z","y",r,i),u[b+1]=1-pi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),u[b+0]=1-pi(x,c,"x","z",r,t),u[b+1]=pi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),u[b+0]=1-pi(x,c,"x","z",r,t),u[b+1]=1-pi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),u[b+0]=1-pi(x,c,"x","y",r,t),u[b+1]=1-pi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),u[b+0]=pi(x,c,"x","y",r,t),u[b+1]=1-pi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function G2(n,t){let e=new vh(1.66,.46,.58,1,.045),i=new Aa;i.index=e.index;for(let M of["position","normal","uv"])i.setAttribute(M,e.getAttribute(M));let s=["lane","first","second","third","fourth"].map(M=>{let T=new pr(new Float32Array(64),4);return T.setUsage(Gi),i.setAttribute(M,T),T}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new fo(a,512,2048,bo);l.minFilter=Vi,l.magFilter=jn,l.generateMipmaps=!0,l.anisotropy=4;let c=new he({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Xe},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new me(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,d,u,g=new Me,x=new F,m=new F,p=new F;function b(M){let T=M.source?Math.min(.86,5/M.tokens.length):Math.min(.94,6/M.tokens.length),E=Math.min(.641,.825*T);return{pitch:T,width:E}}function y(M){if(!h.visible||c.uniforms.fade.value<.2||u.guided)return;if(u.sample)return g.setFromCenterAndSize(u.pose,p.set(1.66,.46,.641)),M.intersectBox(g,x)?{receipt:!0,caption:u.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:T,x:E}=u,{pitch:v,width:w}=b(T),A=Jd(E,T.source),C=(T.source?-11:0)-v*.5*(T.tokens.length-1),R=1/0,P;p.set(1.66,.46,w);for(let I=T.focus;I<T.focus+T.values.length;I++){if(I<T.skip||(m.set(E,A,C+v*I),g.setFromCenterAndSize(m,p),!M.intersectBox(g,x)))continue;let D=M.origin.distanceTo(x);D>=R||M.origin.distanceTo(m)<.45||(R=D,P={packet:u,token:I,caption:T.tokens[I]+" \xB7 "+T.label})}return P}function _(M){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[E,v]of M.entries()){let w=Array.from(v).slice(0,14).join(""),A=b(f).width,C=Math.min(448/1.66,124/A),R=Math.floor(.61*A*C);do o.font="600 "+R--+"px monospace";while(o.measureText(w).width>1.442*C&&R>10);o.fillText(w,256,128*E+64)}let T=o.getImageData(0,0,r.width,r.height).data;for(let E=0;E<a.length;E++)a[E]=T[E*4];l.needsUpdate=!0,d=M}function S(M){u=M;let T=M?.step;if(h.visible=!!T?.values.length,!h.visible)return;if(T!==f){f=T,T.tokens!==d&&_(T.tokens);let v=d.length,{pitch:w,width:A}=b(T),C=0;T.values.forEach((R,P)=>{let I=T.focus+P;if(!(I<T.skip)){s[0].setXYZW(C,w*(I-.5*(v-1)),A,I,+(I===v-1));for(let D=0;D<4;D++)s[D+1].setXYZW(C,...R.slice(4*D,4*D+4));C++}}),i.instanceCount=C;for(let R of s)R.needsUpdate=!0}let E=c.uniforms;M.sample||(E.height.value=Jd(M.x,M.step.source)),M.sample?E.launch.value.set(M.pose.x,M.pose.y,M.pose.z,1):E.launch.value.setScalar(0),E.fade.value=M.sample?M.fade:1-ve.smoothstep(M.x,12.38,13.42),E.burst.value=1-M.phase,E.ghost.value=M.guided?0:1,E.follow.value=M.follow?1:0}return{carry:S,pick:y}}function W2(n,t,e,i,s,r,o,a,l){let c=new mn(1,1,{depthTexture:new xr(1,1,Hi)}),h=new mn(1,1,{depthBuffer:!1}),f=new mn(1,1,{depthBuffer:!1}),d=new mn(1,1,{depthBuffer:!1}),u=new mn(1,1,{depthBuffer:!1}),g=z2(t,l.plane),x={...g.uniforms,twin:{value:0},district:{value:new F},districtSize:{value:new F},reading:{value:new Ft},held:{value:d.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new Ft},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new F},addressing:{value:new F},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:d.texture},resolution:{value:new Ft}},m=new li(2,2);function p(pt){return new me(m,new he({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
 ${pt}`}))}let b=p(B2),y=p(V2),_=p(H2);_.frustumCulled=!1;let S=` if(sweep>-40.){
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
`,M=p(`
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
 ${S}
 gl_FragColor=vec4(c,1.);
 }`);M.frustumCulled=b.frustumCulled=y.frustumCulled=!1;let T=p(`
 uniform sampler2D held;
 uniform float blend;
 void main(){
 vec3 c=texture2D(still,v).rgb;
 if(blend<1.)c=mix(texture2D(held,v).rgb,c,blend);
 ${S}
 gl_FragColor=vec4(c,1.);
 }`);T.frustumCulled=!1;let E=new fr,{carry:v,pick:w}=G2(E,x),A=tm(E,x),C=new pe,R=new he({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:$n,vertexShader:`${hm}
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
 }`}),P,I=N2(E,R),D=new ai(C,R);D.frustumCulled=!1,E.add(D);let z=!0,N=!1,O=0,k=!1,H=1/0,j=1,J=!0,ft=0,et=Gm(),q=new fe,nt=new fe;function ht(pt,mt){pt.dispose();for(let[Ct,ue,oe]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])pt.setAttribute(Ct,new $t(mt.flatMap(B=>B.slice(oe,oe+ue)),ue))}let At;function Mt(pt,mt){if(At&&(E.remove(At),At.geometry.dispose(),At=null),!pt?.length)return;let Ct=new pe;ht(Ct,pt),At=new ai(Ct,R),At.matrixAutoUpdate=!1,At.frustumCulled=!1,At.matrix=mt.matrix,E.add(At)}function Rt(pt,mt,Ct,ue,oe){P=oe,x.addressing.value.set(Gl(ue).pitch,mt,Math.max(1,ue.width/8)),g.reset(),x.twin.value=Ct?1:0,H=42e4-Math.max(0,mt-8)*14500,ht(C,pt),z=!0}let Yt=new Ft,V=!0,te=0,Y=0;function Q(pt,mt,Ct){if(Ct){let ue=x.sweep.value;x.sweep.value=-50,u.setSize(c.width,c.height),n.setRenderTarget(u),n.render(M,e),n.setRenderTarget(null),x.sweep.value=ue,x.held.value=u.texture,te=210,Y=pt}te>0&&(te=mt?0:Math.max(0,te-Math.min(34,pt-Y)),Y=pt,x.blend.value=1-ve.smoothstep(te,0,210),te||(x.held.value=d.texture,u.setSize(1,1)))}function at(pt,mt,Ct,ue,oe,B,L,Z){v(A(Z)??L),x.inPass.value=L?1:0,I(L,P,a);let rt=!nt.equals(e.projectionMatrix);for(let Ot=0;Ot<16&&!rt;Ot++)rt=Math.abs(q.elements[Ot]-e.matrixWorld.elements[Ot])>1e-10;rt&&(nt.copy(e.projectionMatrix),q.copy(e.matrixWorld)),J&&(j=et.observe(pt-ft,rt&&k,B)),ft=pt,N?(O=0,N=!1):rt&&(O=pt+160);let dt=pt<O;n.getSize(Yt);let ct=Yt.x*Yt.y*oe*oe,Wt=dt&&j<.8,yt=J&&j<.62?Math.min(j,Math.max(.38,Math.sqrt(H/ct))):j,Ut=Wt&&J&&B&&ct>56e4;Q(pt,rt||z,k&&!dt&&j<.8&&!rt&&!z);let Zt=Ut?oe*yt:oe;n.getPixelRatio()!==Zt&&(n.setPixelRatio(Zt),z=!0);let vt=n.getDrawingBufferSize(x.resolution.value),kt=mt==null?-50:-14+mt*28;if(x.sweep.value=kt,x.plane.value=Ct,L&&x.fillKV.value.set(Ya(L,0),Ya(L,1),Ya(L,2)),x.projecting.value=L?.step.section==="KV cache"?L.step.layer:-1,x.addAt.value=L&&!L.step.source&&L.step.section==="Residual"?L.step.x:-100,rt||z||dt!==k||Wt&&mt!=null){let Ot=dt?Ut?1:yt:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(vt.x*vt.y)))),Xt=Math.ceil(vt.x*Ot),Pt=Math.ceil(vt.y*Ot);c.setSize(Xt,Pt),d.setSize(Ut?1:Math.min(Xt,vt.x),Ut?1:Math.min(Pt,vt.y)),h.setSize(Math.ceil(Xt/6),Math.ceil(Pt/6)),x.pixel.value.set(1/Xt,1/Pt),x.focus.value=e.position.distanceTo(i.target);let ie=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);g.render(n,e,ue,Xt,Pt,1-ie,Wt,B),ue(Pt,Wt),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(b,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(_,e),Ut||(n.setRenderTarget(d),n.render(Wt?M:y,e)),n.setRenderTarget(null),z=!1,k=dt}Wt&&!Ut&&(x.sweep.value=-50),x.clock.value=(L?.elapsed??pt)*.001,n.render(Ut?M:T,e),x.sweep.value=kt,n.autoClear=!1,n.render(E,e),n.autoClear=!0,Wt&&B&&V&&(V=!1,n.getContext().flush())}return{pick:w,load:Rt,packets:Mt,render:at,release(){O2([t,E,b,_,y,M,T],[c,h,f,d,u,g.target])},restore(){V=!0,g.reset(),x.held.value=d.texture,x.blend.value=1,te=O=ft=0,k=!1,z=!0,u.setSize(1,1)},refresh(pt=!1){pt&&(N=!0),z=!0},locate(pt){pt?(x.district.value.set(pt.x,pt.y,pt.z),x.districtSize.value.set(...pt.size)):x.districtSize.value.setScalar(0),z=!0},reading(pt,mt){x.reading.value.set(pt,mt)},quality(pt,mt=!0){J=mt,j=et.reset(pt),z=!0}}}var X2={type:"change"},Qd={type:"start"},Y2={type:"end"},_h=new hs,q2=new si,lv=Math.cos(70*ve.DEG2RAD),un=new F,Wn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},$d=1e-6,bh=class extends Ra{constructor(t,e=null){super(t,e),this.state=Ge.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new an,this._lastTargetPosition=new F,this._quat=new an().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ti,this._sphericalDelta=new Ti,this._scale=1,this._panOffset=new F,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new F,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uv.bind(this),this._onPointerDown=hv.bind(this),this._onPointerUp=dv.bind(this),this._onContextMenu=vv.bind(this),this._onMouseWheel=mv.bind(this),this._onKeyDown=gv.bind(this),this._onTouchStart=xv.bind(this),this._onTouchMove=yv.bind(this),this._onMouseDown=fv.bind(this),this._onMouseMove=pv.bind(this),this._interceptControlDown=_v.bind(this),this._interceptControlUp=bv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(X2),this.update(),this.state=Ge.NONE}update(t=null){let e=this.object.position;un.copy(e).sub(this.target),un.applyQuaternion(this._quat),this._spherical.setFromVector3(un),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Wn:i>Math.PI&&(i-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(un.setFromSpherical(this._spherical),un.applyQuaternion(this._quatInverse),e.copy(this.target).add(un),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=un.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=un.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_h.origin.copy(this.object.position),_h.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_h.direction))<lv?this.object.lookAt(this.target):(q2.setFromNormalAndCoplanarPoint(this.object.up,this.target),_h.intersectPlane(q2,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>$d||8*(1-this._lastQuaternion.dot(this.object.quaternion))>$d||this._lastTargetPosition.distanceToSquared(this.target)>$d?(this.dispatchEvent(X2),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){un.setFromMatrixColumn(e,0),un.multiplyScalar(-t),this._panOffset.add(un)}_panUp(t,e){this.screenSpacePanning===!0?un.setFromMatrixColumn(e,1):(un.setFromMatrixColumn(e,0),un.crossVectors(this.object.up,un)),un.multiplyScalar(t),this._panOffset.add(un)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;un.copy(s).sub(this.target);let r=un.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function hv(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function uv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function dv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Y2),this.state=Ge.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function fv(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ge.DOLLY;break;case Bs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}break;case Bs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qd)}function pv(n){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function mv(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(n.preventDefault(),this.dispatchEvent(Qd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Y2))}function gv(n){this.enabled!==!1&&this._handleKeyDown(n)}function xv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ge.TOUCH_ROTATE;break;case Vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case Vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ge.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Qd)}function yv(n){switch(this._trackPointer(n),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ge.NONE}}function vv(n){this.enabled!==!1&&n.preventDefault()}function _v(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bv(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gt=(...n)=>new F(...n),mi=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:tf,cos:aw,PI:Mv}=Math;function K2(n){let t=new Al({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=Im(t.getContext()),i=e!=="hardware",s=e==="software",r=Lm(),o=new fe,a=0,l=new fr,c=new pn(42,1,.09,180);l.background=new ot("#040813"),l.fog=new fa("#061024",.013);let h=new bh(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let f=new go(13036287,2.15);f.position.set(-6,14,5);let d=new go(9796351,2.6);d.position.set(4,2,-7),l.add(f,d,new Ta(10141695,4531830,1.65));let u=new pe,g=[];for(let tt=0;tt<5400;tt++)g.push(...Gt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());u.setAttribute("position",new $t(g,3)),l.add(new ai(u,Zm()));let x=jm(l),m,p="Auto",b=0,y=0,_=0,S=0,M;function T(){let tt=innerWidth,jt=innerHeight;if(b===0&&y===0){c.clearViewOffset();return}let Jt=tt<=760,Pe=tt>=1210?172:0,Ee=400+tt*.02,Ue=tt-Ee-Pe,Ae=Jt?.82:Math.max(.4,Math.min(.92,Ue/(tt*.63))),Ie=jt<=528&&tt>=450,Le=Ie?Math.min(10,.02*jt):Math.min(54,.075*jt),en=Ie?.044:jt<760?.095:.071,ae=ve.lerp(1,Ae,b)-en*y,xe=Jt?0:(Ee-Pe)*.5,Ye=Jt?.25*jt:0;c.setViewOffset(tt*ae,jt*ae,(ae-1)*tt/2+xe*b,(ae-1)*jt/2+Ye*b+Le*y,tt,jt)}function E(tt,jt,Jt=!1,Pe=!1){let Ee=Number(Pe&&!tt);if((+tt!==S||Ee!==_)&&(S=+tt,_=Ee,M={from:b,play:y,start:jt}),!M)return;let Ue=Jt||matchMedia("(prefers-reduced-motion: reduce)").matches?1:ve.smoothstep(jt-M.start,0,550);b=ve.lerp(M.from,S,Ue),y=ve.lerp(M.play,_,Ue),T(),Ue>=1&&(M=null)}function v(){return Hm(innerWidth,innerHeight,devicePixelRatio,p,s,t.capabilities.maxTextureSize)}function w(){let tt=innerWidth,jt=innerHeight;c.aspect=tt/jt,T(),t.setPixelRatio(v()),t.setSize(tt,jt,!1)}w();function A(tt=Gt(),jt,Jt=!1){jt??=Gt(...$a(innerWidth,innerHeight).offset),h.enableDamping=!1,h.update(),h.enableDamping=!0,m={start:performance.now(),from:h.target.clone(),a:c.position.clone().sub(h.target),target:tt,offset:jt},(Jt||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(tt).add(jt),h.target.copy(tt),m=null,h.update())}h.addEventListener("start",()=>m=null),A(Gt(...$a(innerWidth,innerHeight).target),null,!0);let C=new _n,R=new li(2,2),P=Ym(),I=Vm(),D=Xm(),z=Nm(),N=Km(),O=new zi,k=new he({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),H=Tm(l.fog),j=new li,J=new he({transparent:!0,depthWrite:!1,blending:$n,vertexShader:"varying vec2 v;varying vec3 tint;void main(){v=uv-.5;tint=instanceColor;vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy*instanceMatrix[0][0]*smoothstep(1.,7.,-p.z);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),ft=new F,et=new F(0,-1,-1),q={value:-1},nt=new F,ht=W2(t,l,c,h,et,ft,q,nt,x),At=I2(et),Mt=A2(l,ht,nt,et,ft,z,At);ht.quality(s?.58:1);let Rt,Yt=D2(et,ft,q,i),{path:V,line:te}=Yt,Y=xh(),Q=Y.plaque,at=[],pt=[],mt,Ct=-1,ue=new ks,oe=new fe,B=[];function L(tt,jt,Jt=c){if(B.length){ue.setFromProjectionMatrix(oe.multiplyMatrices(Jt.projectionMatrix,Jt.matrixWorldInverse));for(let Pe of B)Pe(ue,Jt.position,jt?.32*2/(tt*Jt.projectionMatrix.elements[5]):0)}}let Z=new mr(new ya(new _n(1,1,1)),new us({color:"#fffdee"}));Z.visible=!1;let rt=new po(new pe().setAttribute("position",new vn(new Float32Array(102),3)),new us({color:"#fff1ae"}));rt.frustumCulled=!1,rt.visible=!1;let dt=new mr(Z.geometry,new us({color:"#6dffe0"}));dt.visible=!1,dt.scale.set(.086,.245,.268);let ct=-1;l.add(Z,rt,dt);function Wt(tt=-1,jt=-1){let Jt=!!pt[tt];if(tt=Jt?tt:-1,Jt||(jt=-1),!(tt===Ct&&ct===jt)){if(ct=jt,At.mark(tt,jt),dt.visible=jt>=0,Ct=tt,Jt){let{x:Pe,z:Ee,height:Ue}=qi(tt,pt,mt),Ae=Ri(tt,pt.length);dt.visible&&dt.position.set(ti,Xi(jt),Ae);let Ie=rt.geometry.getAttribute("position"),Le=12.057;Ie.setXYZ(0,Le,2.35,Ae),Ie.setXYZ(1,Le,2.35,Ae-.145),Ie.setXYZ(2,Le,-2.35,Ae-.145),Ie.setXYZ(3,Le,-2.35,Ae+.145),Ie.setXYZ(4,Le,2.35,Ae+.145);let en=Gt(Le,2.35,Ae),ae=Gt(Pe,Ue-2.37+.45,Ee),xe=Math.max(en.y,ae.y)+1,Ye=new ds(en,Gt(Le+.2,xe,Ae),Gt(Pe,xe,Ee),ae);for(let Se=0;Se<=28;Se++){let Ve=Ye.getPoint(Se/28);Ie.setXYZ(Se+5,Ve.x,Ve.y,Ve.z)}Ie.needsUpdate=!0,Z.position.set(Pe,-2.16+Ue*.5,Ee),Z.scale.set(.93,Ue+.6,1.13)}(Jt||Z.visible)&&ht.refresh(),Z.visible=rt.visible=Jt}}let yt=new mr(Z.geometry,new us({color:"#fff5aa"}));yt.visible=!1,l.add(yt);let Ut=[],Zt={t:-1,d:-1};function vt(tt=-1,jt=-1){let Jt=Ut[tt],Pe=Jt?.cells[jt];!Pe&&!yt.visible||(yt.visible=!!Pe,Pe&&(yt.position.copy(Pe.p),yt.scale.set(.009,.132,Jt.pitch)),ht.refresh())}function kt(tt){x(tt),at=[],B=[],pt=tt.ranking,mt=tt.heightScale,Wt(),Y.begin(),D.begin(),Yt.begin();let jt=[],Jt=A1(Yt.visible,et,ft),Pe=3299394;function Ee(){return Pe=Math.imul(Pe,1664525)+1013904223>>>0,Pe/4294967296}function Ue(st,lt,wt,bt,xt,Dt,Bt,ee=0,qt=-1,zt=-1){jt.push([st,lt,wt,bt,xt,Dt,Ee(),...new ot(Bt).toArray(),ee,qt,zt])}for(let st=0;st<580;st++)Ue(Ee()*38-19,Ee()*10-5,Ee()*12-6,3,0,.08,mi[st%4]);let Ae=(st,lt,wt,bt,xt,Dt,Bt,ee,qt=0,zt=tt.tokens.length-1,Qt="",Lt=-1,de=-1,ne=null)=>{at.push({contact:ne,box:new Me().setFromCenterAndSize(Gt(wt,bt,xt),Gt(Dt,Bt,ee)),section:st,l:lt,head:qt,token:zt,caption:Qt,rank:Lt,key:de})};Rt&&(l.remove(Rt),Rt.traverse(st=>{st.isInstancedMesh?st.dispose():st.isMesh&&st.geometry.dispose()})),Rt=new Si,l.add(Rt);let Ie=new Map,Le=new sn;function en(st,lt,wt,bt,xt,Dt,Bt,ee,qt,zt){Le.position.set(wt,bt,xt),Le.scale.set(Dt,Bt,ee),Le.rotation.set(0,0,0),zt&&Le.quaternion.copy(zt),Le.updateMatrix();let Qt=st.uuid+lt.uuid;Ie.has(Qt)||Ie.set(Qt,{geo:st,mat:lt,items:[]}),Ie.get(Qt).items.push([Le.matrix.clone(),new ot(qt)])}let ae=(st,lt,wt,bt,xt,Dt,Bt,ee=P)=>en(C,ee,st,lt,wt,bt,xt,Dt,Bt),xe=(...st)=>ae(...st,O),Ye=(st,lt,wt,bt,xt)=>en(j,J,st,lt,wt,bt,bt,bt,xt),Se=(st,lt,wt,bt,xt)=>en(R,N,st,lt,wt,bt,bt,bt,xt),Ve="#233653",zn="#0d192f",$e=mi[0],Bn=mi[1],Yo=mi[2],U="#ffbd62",X=tt.tokens.length,$=st=>Eo(st,X);for(let st=0;st<200;st++)Ue(0,.29*tf(st),$(st%X),0,0,.11+.006*(st%9),st%3?$e:"#ffffff");qm(Et,ae,xe);function it(st,lt){D.add(st,lt);for(let wt of[-1,1])Ye(st,2.51,wt*3.26,1.94,lt);ae(st,0,0,.03,5.6,6.8,lt,H)}function K(st,lt,wt){ae(st,-3.12,0,lt,.42,7.65,zn),ae(st,-3.39,0,lt*.93,.19,7.35,Ve);for(let xt of[-1,1])xe(st,-3.09,3.84*xt,lt,.042,.04,wt),xe(st+xt*lt/2,-3.1,0,.046,.056,7.6,wt);let bt=new ot(wt).multiplyScalar(.47);for(let xt=0;xt<7;xt++){let Dt=(xt-3)*1.035;ae(st,-2.89,Dt,lt*.95,.072,.997,Ve);for(let Bt of[-1,1])ae(st+lt*.435*Bt,-2.851,Dt,.065,.026,.794,zn),xe(st+lt*.435*Bt,-2.832,Dt,.034,.013,.44,bt)}for(let xt of[-1,1]){ae(st+lt*.5*xt,-3.11,0,.11,.34,7.3,Ve),xe(st+lt*.5*xt+.061*xt,-3.12,0,.014,.04,7.24,wt);for(let Dt of[-1,1]){let Bt=st+xt*lt*.343,ee=Dt*2.92;ae(Bt,-3.88,ee,lt*.22,1,1.1,zn),ae(Bt,-4.28,ee,lt*.26,.29,1.41,Ve),ae(Bt,-3.72,ee,lt*.247,.145,1.26,Ve),xe(Bt,-4.12,ee,lt*.249,.05,1.33,bt);for(let qt=0;qt<4;qt++)xe(Bt+(qt-1.5)*lt*.034,-3.949,ee+Dt*.56,.064,.179,.021,bt)}}}Bm(tt,{box:ae,led:xe,path:V,seed:Ue,zone:Ae}),K(-12.6,4.4,$e),it(-10.75,$e),ae(-12.99,-2.62,0,3.08,.43,6.65,zn),ae(-12.99,-2.41,0,2.96,.16,6.4,Ve),ae(-12.99,-.934,0,2.93,.16,6.48,Ve),xe(-12.99,-1.03,0,2.92,.037,6.44,$e);for(let st of[-1,1]){ae(-12.99,-1.68,st*3.04,2.8,1.46,.31,zn);for(let lt=0;lt<7;lt++)xe(-14.4,-2.11+lt*.132,st*3.04,.02,.046,.265,$e)}Ut=x1(tt,$),Jt.entry={slots:Ut,selection:Zt,position:tt.cfg.position,offsets:tt.offsets},Ut.forEach((st,lt)=>{ae(-12.98,-1.72,$(lt),2.57,1.17,Math.min(.68,4.81/X),zn),xe(-14.28,-1.72,$(lt),.05,.89,Math.min(.072,1/X),$e),xe(-12.99,-.77,$(lt),2.54,.08,Math.min(.49,4.21/X),$e);let wt=st.span;y1(st,D.facet),at.push(st),Ae("Input",0,-13,0,$(lt),2.738,1.526,wt,0,lt,tt.tokens[lt]),Q(Array.from(tt.tokens[lt]).slice(0,14).join(""),$e,-13,.726,$(lt),2.174,wt-.134,"up"),Ye(-13,.85,$(lt),1.85,$e);for(let bt=0;bt<5;bt++){let xt=(bt-2)*.12;xe(-.7,xt,$(lt)+.06*tf(bt),25,.018,.018,[$e,Bn,"#ffffff",Yo,Bn][bt])}}),M1(tt,{path:V,box:ae,led:xe,orb:Se,zone:Ae,glow:Ye}),tt.layers.forEach(({rows:st,cache:lt,store:wt},bt)=>{let xt=-9.6+bt*7;K(xt+2.9,6.62,Bn),Q("0"+(bt+1)+" / "+tt.cfg.attention,Bn,xt+1.4,-3.11,3.88,2.43,.34),Q(tt.cfg.norm,$e,xt-.24,2.92,0,2.2,.24,"left"),Q("KV \xB7 "+tt.cfg.precision,Bn,xt+1.74,-1.685,4.49,1.92,.25),Q("MASK",$e,xt+1.84,2.99,3.57,1.5,.3),Q(tt.cfg.mlp,Yo,xt+4.88,-3.11,3.88,2.4,.34),it(xt,tt.cfg.norm==="RMSNorm"?Bn:$e),Ae("Normalization",bt,xt,0,0,.4,6.2,7.1),Ae("Normalization",bt,xt+3.42,0,0,.4,6.2,7.1),Ae("Residual",bt,xt+1.7,0,0,2.94,.82,6.3),Ae("Attention",bt,xt+1.7,-2.38,0,2.94,.88,6.3,0,X-1,"KV cache"),Ae("Attention",bt,xt+1.87,1.98,3.55,1.55,1.55,.14,0,X-1,"Mask");for(let qt=0;qt<4;qt++){let zt=xt+.55+qt*.72;Ae("Attention",bt,zt,3.43,0,.7,5.92,6.3,qt,X-1,"Head "+(qt+1))}it(xt+3.42,Yo);for(let qt=0;qt<3;qt++){let zt=[lt.at(-1).Q,lt.at(-1).K,lt.at(-1).V][qt],Qt=-.57-qt*.36;zt.forEach((Lt,de)=>{let ne=xt+.8+de*.64;ae(ne,Qt,0,.55,.28,6.4,Ve),Lt.forEach((De,we)=>xe(ne-.18+we*.12,Qt,3.22,.095,.2,.04,new ot(mi[de]).multiplyScalar(.5+.4*Math.tanh(De))))})}let Dt=lt[0].latent?1:tt.groups,{depth:Bt,pitch:ee}=Gl(wt);for(let qt=0;qt<Dt;qt++){let zt=xt+1.7+.64*(qt-(Dt-1)/2),Qt=3.67+Bt+(wt.pages.length>1?.15:0);for(let Lt of[-1,1])ae(zt+Lt*.283,-2.47,3.67+Bt*.5,.038,1.31,Bt+.06,Ve),Ue(zt+Lt*.237,-2.97,Qt+.062,-7,ee,bt,$e)}ae(xt+1.7,-2.3,3.57,2.88,1.58,.11,zn);for(let qt of[-1,1])xe(xt+1.7+qt*1.42,-2.32,4.12,.04,1.6,.05,Bn);for(let qt=0;qt<3;qt++)Q(["Q","K","V"][qt],mi[qt],xt+.29,-.57-qt*.36,3.36,.32,.28);st.forEach((qt,zt)=>{qt.heads.forEach(({weights:Qt},Lt)=>{let de=xt+.55+Lt*.72,ne=mi[Lt];Se(de,.62,$(zt),.087,ne),V(De=>Gt(de,.62+.005*De,$(zt)),1,.032,new ot(ne).multiplyScalar(.43),{l:bt,head:Lt,stem:!0}),Ue(de,.62,$(zt),6,0,.33,ne,1+bt*4+Lt,zt),Qt.forEach((De,we)=>{if(!De)return;let Fe=S1(de,$(we),$(zt));Jt.register("self",bt,Lt,zt,we,De,ne,Fe);let Sn=new ot(ne).multiplyScalar(.13+1.37*De);zt!==we&&Ue(de,.62,$(we),1,$(zt),.4+De*.52,ne,1+bt*4+Lt,zt,we);let re=zt===we?16:X>9?14:28;V(zt===we?Fe:He=>Fe(He+.075*tf(2*Mv*He)),re,.019+.074*De,Sn,{section:"Attention",l:bt,head:Lt,token:zt,key:we,caption:"Head "+(Lt+1)+" \xB7 "+tt.tokens[zt]+" \u2192 "+tt.tokens[we]+" \xB7 "+(De*100).toFixed(2)+"%"})})});for(let Qt=0;Qt<(tt.cfg.attention==="MLA"?1:tt.groups);Qt++){let Lt=lt[zt].latent||lt[zt].K[Qt],de=xt+1.7+.64*(Qt-(Dt-1)/2),ne=Math.floor(zt/wt.pageSize),De=3.67+Bt/2+ne%2*.15,we=-2.97+zt*ee,Fe=De+Bt/2+.012;ae(de,we,De,.51,ee*.82,Bt,Ve);let Sn=(re,Ke,He,ke)=>xe(de+re,we,Fe,Ke,ee*.593,.023,new ot(ke).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...He)/2)));lt[zt].latent?Sn(0,.411,Lt,U):(Sn(-.109,.19,Lt,"#50d3ff"),Sn(.109,.19,lt[zt].V[Qt],"#c787ff")),zt<tt.reuse&&xe(de,we,Fe+.017,.023,ee*.706,.018,$e),Ae("KV cache",bt,de,we,Fe,.507,ee*.994,.053,lt[zt].latent?0:Qt*4/tt.groups,zt,(lt[zt].latent?"Latent":"KV "+(Qt+1))+" \xB7 T"+(zt+1)+" \xB7 P"+(ne+1)+(zt<tt.reuse?" \xB7 Reused":"")),tt.cfg.layout==="Paged"&&zt%4===0&&xe(de,we-ee*.51,De,.56,.028,Bt+.04,mi[ne]),ae(de,-2.38,$(zt),.53,Bt,Math.min(.78,4.9/X),zn),Lt.forEach((re,Ke)=>xe(de-.27,-2.38+(Ke-1.5)*Bt*.22,$(zt),.03,.055,Math.min(.65,4.2/X),new ot(Bn).multiplyScalar(.6+.35*Math.tanh(re))))}});for(let qt=0;qt<4;qt++)Ye(xt+.55+qt*.72,1,0,5,mi[qt])});let Tt=[];tt.encoder&&k2(tt,{register:Jt.register,chambers:Tt,V:Gt,frames:D,orb:Se,glass:H,box:ae,led:xe,glow:Ye,line:te,path:V,plaque:Q,zone:Ae,seed:Ue,colors:mi}),Rt.add(Om(tt,z,i?B:null,{pipes:Jt.pipes,all:Tt,V:Gt,box:ae,led:xe,plaque:Q,zone:Ae,glow:Ye,path:V,seed:Ue})),Jt.readout=Cm(tt),at.push(I1(tt)),P2(tt,{V:Gt,box:ae,led:xe,base:K,arch:it,glow:Ye,path:V,plaque:Q,seed:Ue,zone:Ae,facadeGlass:I}),Em(ae,H);for(let{geo:st,mat:lt,items:wt}of Ie.values()){if(i&&(lt===P||lt===O)){let xt=new pe,Dt=[],Bt=[],ee=[],qt=[],zt=[],Qt=[],Lt=Gt(),de=Gt(),ne=new ce;for(let[we,Fe]of wt){let Sn=Bt.length/3;if(ne.getNormalMatrix(we),st===C){let re=we.elements,Ke=new Me().setFromCenterAndSize(Gt(re[12],re[13],re[14]),Gt(re[0],re[5],re[10]));Dt.push({bounds:Ke,offset:Qt.length,plane:-1})}if(lt===O&&st===C){let re=[we.elements[0],we.elements[5],we.elements[10]],Ke=Math.min(...re);if(Ke<=.06){let He=re.indexOf(Ke)*8;Dt.at(-1).plane=He/8;for(let ke=He;ke<He+8;ke++)Bt.push(...Lt.fromBufferAttribute(st.attributes.position,ke).applyMatrix4(we).toArray()),zt.push(Fe.r,Fe.g,Fe.b);for(let ke=0;ke<12;ke++)Qt.push(st.index.array[He*1.5+ke]-He+Sn);continue}}for(let re=0;re<st.attributes.position.count;re++){if(Lt.fromBufferAttribute(st.attributes.position,re),lt===P){let Ke=we.elements,He=Ke[0],ke=Ke[5],on=Ke[10];re<8?qt.push(Lt.z*on,Lt.y*ke,on*.5,ke*.5):re<16?qt.push(Lt.x*He,Lt.z*on,He*.5,on*.5):qt.push(Lt.x*He,Lt.y*ke,He*.5,ke*.5)}Bt.push(...Lt.applyMatrix4(we).toArray()),zt.push(Fe.r,Fe.g,Fe.b),lt===P&&ee.push(...de.fromBufferAttribute(st.attributes.normal,re).applyNormalMatrix(ne).toArray())}if(st.index)for(let re of st.index.array)Qt.push(re+Sn)}let De=lt===O?W.append(Bt,zt,Qt):null;Qt.length&&xt.setIndex(Qt);for(let[we,Fe,Sn]of[["position",Bt,3],["normal",De?.normalData??ee,3],["section",qt,4],["color",zt,3]])Fe.length&&xt.setAttribute(we,new $t(Fe,Sn));Dt.length&&B.push(C2(xt,Dt,De?.clip)),Rt.add(new me(xt,lt===O?k:P));continue}let bt=new Us(st,lt,wt.length);wt.forEach(([xt,Dt],Bt)=>{bt.setMatrixAt(Bt,xt),bt.setColorAt(Bt,Dt)}),lt===H&&(bt.renderOrder=3),Rt.add(bt)}Rt.add(Y.finish(),D.finish(i?B:null),Yt.finish(i?B:null),At.build(tt)),ht.load(jt,tt.tokens.length,tt.encoder,tt.layers[0].store,Jt),Mt.load(tt)}let Ot=new Ca,Xt=new Us(new mo(.122),new vr({emissive:528937,shininess:16,specular:1316642}),256),Pt=new me(new mo(.235),new zi({color:16777215,wireframe:!0}));Pt.visible=!1;let ie,W,Et=[];function It(tt,jt){ie=t2(tt,jt,l,ht);let Jt=new Set;tt.forEach(({point:Pe,stage:Ee,bank:Ue,rack:Ae},Ie)=>{let[Le,en,ae]=Pe,xe=jt[Ee][2];Xt.setMatrixAt(Ie,new fe().makeTranslation(Le,en,ae)),Xt.setColorAt(Ie,new ot(xe).multiplyScalar(.58));let Ye=Ee+"/"+Ue;Jt.has(Ye)||(Et.push({rack:Ae,stage:Ee,color:xe}),Jt.add(Ye))}),i?W=zm(Xt,tt.length):l.add(Xt),l.add(Pt)}function Kt(tt,jt){c.updateMatrixWorld(),Ot.setFromCamera({x:tt/innerWidth*2-1,y:1-jt/innerHeight*2},c);let Jt=ht.pick(Ot.ray);if(Jt)return Jt;let Pe=Mt.pick(Ot.ray);if(Pe)return Pe;let Ee=ie.pick(Ot.ray);if(Ee)return Ee;let Ue=Ot.ray.direction.dot(c.getWorldDirection(Gt()));Ot.near=c.near/Ue,Ot.far=c.far/Ue;let Ae=Ot.intersectObject(Xt,!1)[0];if(Ae)return{entry:Ae.instanceId};let Ie=1/0,Le=null,en=Gt(),ae=[0,1,2].map(Se=>{let Ve=Ot.ray.clone();return Ve.origin.y-=ft.getComponent(Se),Ve}),xe=new Set;for(let Se of at){let Ve=Se.caption.startsWith("Head "),zn=Ve?ae[Se.l]:Ot.ray;if(!zn.intersectBox(Se.box,en))continue;let $e=Se.contact?Se.contact(zn):en.distanceTo(zn.origin);if(!($e<Ot.near||$e>Ot.far)){if(Ve){if(Math.floor((et.x-1)/4)===Se.l&&et.x!==Se.l*4+Se.head+1)continue;xe.add(Se.l)}if($e<Ie){let Bn=Se.resolve?Se.resolve(en):Se.caption==="Mask"?At.cellAt(Se.l,en):Se;if(!Bn)continue;Ie=$e,Le=Bn}}}let Ye=Le?.caption.startsWith("Head ")?1/0:Ie;for(let Se of xe){let Ve=Yt.intersect(ae[Se],Ot.near,Ot.far,Ye,Se);Ve&&(Le=Ve,Ye=Ve.d)}return Yt.crossHit(Ot.ray,Ot.near,Ot.far,Ye)??Le}let St;function gt(tt){tt!==St&&ht.refresh(),St=tt,ie.mark(tt),tt&&Pt.position.set(...tt.point)}let Ht;function le(tt=-1,jt=!1){let Jt=Gt();tt>=0&&Jt.setComponent(tt,Ka(innerWidth/innerHeight<.76)),jt||matchMedia("(prefers-reduced-motion: reduce)").matches?(Ht=null,ft.copy(Jt),ht.refresh()):Jt.equals(Ht?.destination||ft)||(Ht={start:performance.now(),from:ft.clone(),destination:Jt})}function Be(tt,jt,Jt,Pe,Ee){if(Ht){let Ie=ve.smoothstep(tt-Ht.start,0,1100);ft.lerpVectors(Ht.from,Ht.destination,Ie),ht.refresh(),Ie>=1&&(Ht=null)}if(m){let{start:Ie,a:Le,from:en,target:ae,offset:xe}=m,Ye=Math.min(1,Math.max(0,(tt-Ie)/1200)),Se=Ye*Ye*(3-2*Ye);h.target.lerpVectors(en,ae,Se);let Ve=new an().setFromUnitVectors(Le.clone().normalize(),xe.clone().normalize());c.position.copy(Le).applyQuaternion(new an().slerp(Ve,Se)).setLength(Le.length()*(1-Se)+xe.length()*Se).add(h.target),Ye===1&&(m=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=tt+160);let Ie=tt<a&&p==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(tt,Ie)&&(s=!0,ht.quality(.58))}let Ue=Math.hypot(c.position.y,c.position.z);H.uniforms.brightness.value=.019+.054*ve.smoothstep(Ue,1,9),Mt.animate(tt);let Ae=ie.tick(c,tt);Pt.visible=!!St&&!Ae,ht.render(tt,jt,Jt,L,v(),s,Pe,Ee)}return{interrupt(){m=null},scope(tt){q.value!==tt&&(q.value=tt,ht.refresh())},locate:sm(l,ht),gates:Mt.set,subject:Mt.subject,selectSource:Mt.source,selectChannel(tt=-1,jt=-1,Jt=-1){Zt.t=tt,Zt.d=jt,Mt.channel(tt,jt,Jt)},cell:vt,expand:le,selectEdge(tt=-1,jt=-1,Jt=-1,Pe=-1){let Ee=tt<0||jt<0?0:tt*4+jt+1;et.x===Ee&&et.y===Jt&&et.z===Pe||(et.set(Ee,Jt,Pe),Mt.edge(),ht.refresh())},compose:E,outline:Wt,install:It,dock(tt,jt){ie.show(tt,jt)},pick:Kt,highlight:gt,frame:Be,build:kt,fly:A,resize(){w(),ht.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:ht.release,recover(tt){for(let jt of[m,Ht,M])jt&&(jt.start+=tt);Mt.delay(tt),ie.delay(tt),ht.restore(),w()},quality(tt){p=tt,ht.quality(tt==="Cinematic"?1:tt==="Performance"?.54:s?.58:1,tt==="Auto"),w()}}}function Z2(n,t){let e=new Set,i=0,s=[],r=0,o=(p,b,y)=>Math.min(y,Math.max(b,p)),a=p=>p.target.matches("input,select,textarea");function l(p,b){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;b&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+b,0,y.options.length-1),y.dispatchEvent(new Event("change")));let _=[...h.querySelectorAll("#flowCells button")],S=_.findIndex(T=>T.getAttribute("aria-pressed")==="true"),M=_[o(S+p,0,_.length-1)];if(M){p&&M.click(),M.focus({preventScroll:!0});let T=M.getBoundingClientRect();(T.top<h.querySelector(".row").getBoundingClientRect().bottom||T.bottom>h.getBoundingClientRect().bottom)&&M.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let b=p.key.toLowerCase();if(b==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(b.startsWith("arrow")&&p.target.closest("#signal")&&l(+(b==="arrowright")-+(b==="arrowleft"),+(b==="arrowdown")-+(b==="arrowup"))){p.preventDefault();return}(b.startsWith("arrow")||"wasdqe".split("").includes(b))&&(p.preventDefault(),e.add(b)),!p.repeat&&(b==="home"&&t.home(),b==="i"&&t.inspect(),b==="t"&&t.tour(),(b==="["||b==="]")&&t.step(b==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let b=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-b.left)/b.width,0,1),_=o((p.clientY-b.top)/b.height,0,1),S=c.classList.contains("pair"),M=S?_<.37?"encoder":_<.6?"cross":null:null;t.jump(y*32-16,(S?_*2-1:_)*10-5,M)};let{camera:d,controls:u}=n,g=new Ti,x=document.getElementById("snapshot");function m(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let I=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(I){let D=[...x.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+I)%D.length]?.focus()}s=P,i=p;return}let b=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),_=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,S=P=>Number(e.has(P)),M=S("d")-S("a")+_(0),T=S("w")-S("s")-_(1),E=S("e")-S("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),v=S("arrowright")-S("arrowleft")+_(2),w=S("arrowdown")-S("arrowup")+_(3);if(y){let P=y.buttons.map(D=>D.pressed),I=D=>P[D]&&!s[D];if(I(8))t.focus();else if(I(2))t.map();else if(I(9))t.home();else if(t.board())t.board().pad(I);else if(!h.hidden&&h.querySelector("#matches")){if(I(1)&&t.close(),I(12)||I(13)||I(0)){let D=Array.from(h.querySelectorAll(".result")),z=D.indexOf(document.activeElement),N=I(0)?Math.max(z,0):z<0?0:o(z+(I(12)?-1:1),0,D.length-1);I(0)?D[N]?.click():D[N]?.focus()}}else{if(h.hidden){let D=Number(I(15))-Number(I(14)),z=Number(I(12))-Number(I(13));(D||z)&&t.tile(D,z)}if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(I(15))-Number(I(14)),z=Number(I(13))-Number(I(12));(D||z)&&l(D,z)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*b*415;h.querySelector(".neighbors")&&(I(14)||I(15))&&t.step(I(14)?-1:1)}if(I(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}I(1)&&t.close(),I(3)&&t.tour(),(I(4)||I(5))&&t.step(I(4)?-1:1)}s=P}else s=[];if(M||T||E||v||w){n.interrupt();let P=Gt(M,E,-T).applyQuaternion(d.quaternion).multiplyScalar(b*7);u.target.add(P),d.position.add(P),(v||w)&&(g.setFromVector3(d.position.clone().sub(u.target)),g.theta-=v*b*1.55,g.phi=o(g.phi+w*b*1.55,.025,Math.PI-.025),d.position.setFromSpherical(g).add(u.target)),u.update()}let A=!!(M||T||E||v||w);if(document.body.classList.contains("riding")||!h.hidden)return A;let C=u.target;r=Math.atan2(d.position.x-C.x,d.position.z-C.z)*180/Math.PI;let R="translate("+o(80+C.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+C.z*(25/11):25+C.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==R&&f.setAttribute("transform",R),A}return m}function j2(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?Ja(n,!0):[],l=Ja(n),c=[...a,...l],h=[],f=0;function d(g,x,m,p,b,y,_){let S=c.slice(f,f+p);f+=p;let M=c[f];h.push({stage:g,title:x,caption:m,block:b,view:y,key:_,operations:S,next:M?.source===S.at(-1).source?M:null})}let u=g=>(100*g).toFixed(2)+"%";if(o){d(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let g=0;g<3;g++){let x=o.tokens.length-1,m=Li(n,!1,g,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+u(m.weights[x])+" of its attention.";d(0,"Encoder block "+(g+1),p+(g===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),g===2?9:8,g+1,"encoder",x)}}d(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),d(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let g=0;g<3;g++){let x=g+1,m=r[g].rows.at(-1),p=r[g].cache.at(-1).pre,b=m.heads[0],y=b.weights.indexOf(Math.max(...b.weights));if(d(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),d(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[g].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),d(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+u(b.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),d(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+m.selfResidual[0].toFixed(3)+".",1,x),o){let _=Li(n,!0,g,-1,0);d(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(_.k+1)+" a weight of "+u(_.weights[_.k])+". Add the projected value mixture to the stream.",3,x,"cross",_.k)}d(7,e.mlp==="MoE"?"Route to expert "+(m.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(d(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+u(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(g=>[2,3,4,5,6].includes(g.stage)&&(!g.block||g.block===1)):t==="Generation"?h.filter(g=>[1,5,7,8].includes(g.stage)&&(!g.block||g.block===3)):h}function Ho(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function J2({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,d=0,u=!1,g=!1,x,m,p,b=0;function y(){!g||!l||(l.cancel(),l.paused&&l.resume())}function _(){if(!g||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function S(){if(!c.length)return;let P=performance.now();if(m)return R(!0);u?(f=P-b,u=!1,g&&l.paused?l.resume():_()):(u=!0,g&&l.speaking&&l.pause()),a("pause").textContent=u?"Play":"Pause"}function M(P){if(P>=c.length){let D=c.at(-1).stage===8;T(),D&&s();return}y(),h=Math.max(0,P);let I=c[h];a("story").textContent=I.caption,a("storytitle").textContent=I.title,a("counter").textContent=h+1+" / "+c.length+(I.block?" \xB7 Block "+I.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",d=Math.max(6800,I.caption.split(" ").length*375),f=performance.now(),b=0,v(Ho(I,0).step),t(I),u||_()}function T(){c.length&&(y(),m&&C(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function E(){e(),c=j2(n(),a("route").value),p=c.flatMap(P=>P.operations),u=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=u?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",M(0)}function v(P){if(x===P)return;x=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let z=a("traceValues");z.replaceChildren();for(let N of D){let O=document.createElement("i");O.style.backgroundColor=N<0?"#ff558e":"#50f9d7",O.style.opacity=.26+.74*Math.abs(Math.tanh(N)),O.style.height=(.38+.62*Math.abs(Math.tanh(N)))*100+"%",z.append(O)}}function w(){if(c.length){if(m)return R(!0);u||S(),a("narrator").inert=!0,m=r(A,()=>R(!0)),t(c[h]),m(Ho(c[h],b/d),p,n())}}function A(P){let I=Ho(c[h],b/d).step,D=p[p.indexOf(I)+P];if(!D)return;let z=c.findIndex(k=>k.operations.includes(D));z!==h&&M(z);let N=c[h].operations;b=(N.indexOf(D)+.35)*d/N.length;let O=Ho(c[h],b/d);v(O.step),m(O,p,n())}function C(){m=null,o(),a("narrator").inert=!1}function R(P=!1){m&&(C(),t(c[h]),P&&S(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=w,a("route").onchange=E,a("tour").hidden=!1,a("tour").onclick=()=>c.length?T():E(),a("back").onclick=()=>M(h-1),a("next").onclick=()=>M(h+1),a("pause").onclick=S,a("voice").hidden=!l,a("voice").onclick=()=>{g&&y(),g=!g,a("voice").setAttribute("aria-pressed",g),g&&_()},{end:T,pause:S,paused:()=>u,active:()=>c.length>0,reading:()=>!!m,inspect:w,back:R,step:P=>m?A(P):M(h+P),refocus(){t(c[h]),m?.highlight?.()},delay(P){c.length&&!u&&(f+=P)},tick(P){if(!c.length||(P-f>=d&&!u&&(!g||!l?.speaking)&&M(h+1),!c.length))return null;u||(b=Math.max(0,Math.min(d,P-f)));let I=b/d,D=Ho(c[h],I);v(D.step);let z="scaleX("+I+")";return a("stopProgress").style.transform!==z&&(a("stopProgress").style.transform=z),D}}}function $2(n,t,e,i,s){let r=Ga(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=md(r*2,e,s),c=S=>S.toFixed(6),h=Array.from({length:r},(S,M)=>"<option"+(M===s?" selected":"")+">Pair "+(M+1)+" \xB7 Channels "+(M*2+1)+" and "+(M*2+2)+"</option>").join(""),f=(S,M,T)=>'<dd title="'+T.join(" ")+'"><b>'+S+"</b> "+M+"</dd>",d=s*2,u=S=>S.slice(d,d+2),g=S=>S.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+d+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+f("cos \u03B8 / sin \u03B8",g([l,a]),[l,a]);if(r===8){let S=u(n.embeddings[e]),M=u(n.offsets[e]),T=u(n.input[e]);return x+f("Input pair",g(S),S)+f("Add sin \u03B8 and cos \u03B8",g(M),M)+f("Block input",g(T),T)}let m=n.layers[t],p=m.rows[e].heads[i],b=p.group,y=m.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let _=(S,M,T)=>{let[E,v]=u(M),w=[E*l-v*a,E*a+v*l],A=u(T).map((C,R)=>C-w[R]);return f(S,g([E,v])+" \u2192 "+g(w),[E,v,...w])+(S[0]==="K"&&!y.latent?f("Cache error",g(A),A):"")};return x+=_("Query H"+(i+1),y.q0[i],y.Q[i])+_("Key G"+(b+1),y.k0[b],y.K[b]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var Q2=n=>n.toFixed(4),ef=n=>(n>0?"+":"")+Q2(n);function t3(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=Wd(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((f,d)=>{let u="Neuron "+(d+1)+" \xB7 "+f,g=Math.abs(f)/Math.max(a,1e-12);return'<button type="button" title="'+u+'" aria-label="'+u+'" aria-pressed="'+(e===d)+'" class="'+(f<0?"negative":"positive")+'" style="--column:'+g+'"><i></i><span>'+(d+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+ef(r)+'</span><strong title="'+o+'">Net '+Q2(o)+'</strong><span title="'+s+'">'+ef(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+ef(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var be=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Vt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+be(i)+"</span>").join("")+"</dd>"}function Go(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+be(t.mean)+" \xB7 \u03C3\xB2 "+be(t.variance)+" \xB7 RMS "+be(t.rms)+"</dd>"+Vt("Normalized",t.output)}function e3(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let d="Encoder MLP";r===d&&!n.encoder&&(r="Feed-forward");let u=k=>k==="Feed-forward"||k===d,g=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?["Encoder",d,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let x=(k,H,j)=>{let J=document.getElementById(k);return H.forEach(ft=>J.add(new Option(ft))),J.selectedIndex=j,J.onchange=()=>{o=-1,O()},J},m=x("layer",["Block 1","Block 2","Block 3"],e),p=x("token",n.tokens.map((k,H)=>H+1+" \xB7 "+k),i),b=x("head",["Head 1","Head 2","Head 3","Head 4"],s),y=x("section",g,Math.max(0,g.indexOf(r))),_=n.encoder?.tokens||[],S=_.length-1,M=k=>_[k]!==void 0?k:S,T=x("originKey",_.map((k,H)=>"Key "+(H+1)+" \xB7 "+k),M(o?.key)),E=x("sourceToken",(n.encoder?.tokens||[]).map((k,H)=>"Source "+(H+1)+" \xB7 "+k),M(r==="Encoder"||r===d?o?.query:o?.key));["Encoder","Cross-attention"].includes(r)&&(o=-1);let v=x("candidate",n.ranking.map(k=>k.token+" \xB7 "+(100*k.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),w=n.layers[0].store.width,A=r==="Quantization"?o:null,C=x("scalar",["Largest absolute error",...Array.from({length:w},(k,H)=>n.cfg.attention==="MLA"?"Latent "+(H+1):(H<w/2?"Key ":"Value ")+(H%(w/2)+1))],Math.min(w,(A?.scalar??-1)+1)),R=A?.bit??-1;r==="Quantization"&&(o=-1);let P=u(r),I=P?o?.index??(o>=32?o-32:0):0,D=x("neuron",Array.from({length:32},(k,H)=>"Neuron "+(H+1)),P?o?.neuron??(o>=0&&o<32?o:Nl(r===d?n.encoder.layers[e].rows[E.selectedIndex]:n.layers[e].rows[i],o>=32?I:-1)):0),z=x("channel",Array.from({length:16},(k,H)=>"Channel "+(H+1)),["Input","Normalization","Residual"].includes(r)?Math.max(0,o):r==="Output"?o?.channel??0:I);(["Output","Input","Normalization","Residual"].includes(r)||P)&&(o=-1);let N=o?.rotor??0;function O(){v.hidden=y.value!=="Output",l(y.value==="Output"?v.selectedIndex:-1,z.selectedIndex),m.disabled=["Output","Training"].includes(y.value),m.disabled&&(m.selectedIndex=2,p.selectedIndex=n.tokens.length-1),T.hidden=y.value!=="Encoder",E.setAttribute("aria-label",y.value==="Encoder"?"Encoder query":y.value===d?"Source token":"Source key"),E.hidden=!["Encoder",d,"Cross-attention"].includes(y.value),p.hidden=b.hidden=y.value===d,p.disabled=y.value==="Encoder"||y.value===d||m.disabled,b.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(y.value);let k=p.selectedIndex,H=b.selectedIndex,j=m.selectedIndex;C.hidden=y.value!=="Quantization",D.hidden=!u(y.value),z.hidden=D.hidden&&!["Input","Normalization","Residual","Output"].includes(y.value),y.value==="Quantization"?(R>=n.layers[j].store.bits&&(R=-1),c(j,k,C.selectedIndex-1,R,y.value)):y.value==="KV cache"?c(j,k,H,-1,y.value):z.hidden?c():c(j,k,z.selectedIndex,D.hidden?-1:D.selectedIndex,y.value);let{cache:J,rows:ft}=n.layers[j],et=ft[k],{pre:q,Q:nt}=J[k],ht=et.heads[H],At=j?n.layers[j-1].rows[k].output:n.input[k],Mt=n.cfg.norm,Rt=()=>{if(J[k].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let Y=et.heads.flatMap((Q,at)=>Q.group===ht.group?["H"+(at+1)]:[]);return"Head "+(H+1)+" reads KV group "+(ht.group+1)+(Y.length===1?" exclusively":", shared by "+Y.join(" + "))+"."},Yt="";switch(y.value){case"Encoder":case"Cross-attention":{let Y=y.value==="Cross-attention",Q=Y?k:E.selectedIndex,at=Y?E.selectedIndex:T.selectedIndex,pt=Li(n,Y,j,Q,H,at),mt=pt.weights[at],Ct=pt.scores[at],ue=pt.weights.reduce((oe,B)=>oe+B,0);if(f(Y,j,Q,H,at),Yt='<dt id="sourceRead">H'+(H+1)+" \xB7 Q"+(Q+1)+" \u2192 K"+(at+1)+" \xB7 "+(100*mt).toFixed(3)+"%</dt><dd>"+(Y?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(pt.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Vt(Y?"Decoder Q":"Source query",pt.Q)+Vt("Encoder K",pt.K)+Vt("Encoder V",pt.V)+Vt("Products / \u221A4",pt.scaled)+Vt("QK\u1D40 / \u221A4",pt.scores,at)+"<dt>Score = "+be(Ct)+" \xB7 softmax sum = "+be(ue)+"</dt>"+Vt(Y?"Weights over source":"Bidirectional weights",pt.weights,at)+Vt("Weighted V from K"+(at+1),pt.contribution)+Vt("Value mixture",pt.value),Y)Yt+=Vt("Source memory at K"+(at+1),n.encoder.context[at])+Go(Mt+" before cross-attention",et.cross.pre)+Vt("Cross update",et.cross.update)+Vt("Residual",et.residual);else{let oe=n.encoder.layers[j],B=oe.rows[Q];Yt+=Vt("Source embedding",n.encoder.embeddings[Q])+Vt("Position offset",n.encoder.offsets[Q])+Vt("Encoder input",n.encoder.input[Q])+Go(Mt+" before source attention",oe.cache[Q].pre)+Vt("After attention",B.residual)+Go(Mt+" before source MLP",B.post)+Vt("SiLU(gate) \u2299 up",B.product)+Vt("MLP update",B.down)+Vt("Block output",B.output)+Vt("Final source memory",n.encoder.context[Q])}break}case"Position":{Yt="<dt>"+n.cfg.position+" \xB7 position "+k+"</dt>",Yt+=$2(n,j,k,H,N),n.cfg.position==="RoPE"?Yt+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Vt("Pair angles \xB7 radians",Qn(4,k))+Vt("Q before rotation",J[k].q0[H])+Vt("Q after rotation",nt[H])+Vt("K before rotation",J[k].k0[ht.group])+Vt(J[k].latent?"K after reconstruction and rotation":"K after storage",J[k].K[ht.group]):Yt+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Vt("Token embedding",n.embeddings[k])+Vt("Position offset",n.offsets[k])+Vt("Embedding + offset",n.input[k]);break}case"Input":{let Y=z.selectedIndex,Q=Math.max(0,n.tokenCount-n.tokens.length),at=n.embeddings[k][Y],pt=n.offsets[k][Y];Yt="<dt>"+(n.tokenCount?"Token "+(Q+k+1)+" of "+n.tokenCount+(Q?" \xB7 "+Q+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+k+" \xB7 Channel "+(Y+1)+'</dd><dd id="lookup">E '+at.toFixed(6)+" + P ("+pt.toFixed(6)+") = "+n.input[k][Y].toFixed(6)+"</dd><dd>"+(n.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":n.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Vt("Token embedding E",n.embeddings[k],Y)+Vt("Position offset P",n.offsets[k],Y)+Vt("Embedding input \xB7 "+n.cfg.position,n.input[k],Y)+Vt("Block input",At,Y)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(n.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case"Normalization":{let Y=z.selectedIndex,Q=Mt==="LayerNorm"?q.mean:0,at=Math.sqrt((Mt==="LayerNorm"?q.variance:q.rms*q.rms)+1e-5);Yt="<dt>"+Mt+" \xB7 channel "+(Y+1)+"</dt><dd id='normEquation'>("+be(At[Y])+" \u2212 "+be(Q)+") / "+be(at)+" = "+be(q.output[Y])+"</dd><dd>Violet shows the input and mint shows the result. The orange line marks the mean for LayerNorm. Values are rounded for display.</dd>"+Vt("Pre-attention input",At)+Go("Pre-attention \xB7 "+Mt,q)+Go("Pre-MLP \xB7 "+Mt,et.post);break}case"Training":Yt=_m(n,Vt);break;case"Quantization":{let Y=n.layers[j],{store:Q}=Y,{d:at,binary:pt,raw:mt,packet:Ct,pageByte:ue,name:oe,maximum:B,rmse:L,errors:Z,reference:rt}=Il(Y,k,C.selectedIndex-1),dt=yt=>yt.toPrecision(7),ct=R<0?"Choose a bit to trace it.":ko(Q,R)+" \xB7 bit "+(Q.bits-1-R)+" = "+pt[R],Wt=at%2?"upper":"lower";Yt="<dt>"+(Q.precision==="FP8"?"FP8 \xB7 E4M3FN":Q.precision)+" \xB7 "+oe+'</dt><dd id="quantEquation">Before storage '+dt(rt[at])+"<br>"+(Q.header?(Q.precision==="FP8"?Pl(Ct.codes[at]):Ct.codes[at])+" \xD7 "+dt(Ct.scale)+" = ":"Stored ")+dt(Ct.values[at])+"<br>Signed error "+dt(Z[at])+'</dd><dd id="bits" data-bit="'+R+'">'+[...pt].map((yt,Ut)=>'<button data-kind="'+ko(Q,Ut)+'" aria-pressed="'+(R===Ut)+'" aria-label="'+ko(Q,Ut)+" bit "+(Q.bits-1-Ut)+" equals "+yt+'">'+yt+"</button>").join("")+'</dd><dd id="bitDetail">'+ct+"<br>Page "+(1+Math.floor(k/Q.pageSize))+" \xB7 byte offset "+ue+(Q.bits===4?" \xB7 "+Wt+" half of 0x"+mt.toString(16).padStart(2,"0"):Q.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+dt(B)+" \xB7 RMS error "+dt(L)+" over "+rt.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Vt("Before storage",rt,at)+Vt("After storage",Ct.values,at)+Vt("Signed errors",Z,at);break}case"KV cache":{let Y=n.layers[j].store,Q=Na(Y,k);Yt="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(k/Y.pageSize))+" of "+Y.pages.length+" \xB7 slot "+(k%Y.pageSize+1)+" of "+Y.pageSize+"<br>"+Y.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+Y.count+" / "+Y.pageSize*Y.pages.length+" slots \xB7 "+Y.count*Y.stride+" B used \xB7 "+(Y.bytes-Y.count*Y.stride)+" B padding</dd><dd>"+Rt()+(J[k].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",Y.header&&(Yt+="<dt>Per-token scale</dt><dd>"+Q.scale+"</dd>"+Vt(Y.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",Q.codes)),Yt+=Vt(J[k].latent?"Latent KV":"All keys, then values",Q.values)+Vt("Head key",J[k].K[ht.group])+Vt("Head value",J[k].V[ht.group]);break}case"Attention":{let Y=ht.group;Yt="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(J[k].latent?" \xB7 H"+(H+1)+" reconstruction":" \xB7 KV group "+(Y+1))+"</dt><dd>"+Rt()+"</dd><dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Vt("Q before RoPE",J[k].q0[H])+Vt("K before RoPE",J[k].k0[Y])+Vt("Rotation angles \xB7 radians",Qn(4,k)):"")+Vt("Q \xB7 query",nt[H])+Vt("K \xB7 this token",J[k].K[Y])+Vt("V \xB7 this token",J[k].V[Y])+(J[k].latent?Vt("Latent KV",J[k].latent):"")+Vt("QK\u1D40 / \u221A4",J.map(Q=>An(nt[H],Q.K[Y])/2))+Vt("After mask",ht.scores)+Vt("Softmax weights",ht.weights)+Vt("\u03A3 weight \xD7 V",ht.value)+Vt("Concatenate heads \xB7 project",et.attention);break}case"Residual":{let Y=z.selectedIndex,Q=(at,pt,mt)=>be(at[Y])+" + ("+be(pt[Y])+") = "+be(mt[Y]);Yt="<dt>Channel "+(Y+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+Q(At,et.attention,et.selfResidual)+(et.cross?"<br>Cross \xB7 "+Q(et.selfResidual,et.cross.update,et.residual):"")+"<br>MLP \xB7 "+Q(et.residual,et.down,et.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Vt("x",At,Y)+Vt("Attention",et.attention,Y)+Vt("x + self-attention",et.selfResidual,Y)+(et.cross?Vt("Cross update",et.cross.update,Y)+Vt("r after cross-attention",et.residual,Y):"")+Vt("MLP",et.down,Y)+Vt("y = r + MLP",et.output,Y);break}case d:case"Feed-forward":{let Y=y.value===d?n.encoder.layers[j].rows[E.selectedIndex]:ft[k],Q=D.selectedIndex,at=z.selectedIndex,pt=Y.downWeights[at],mt=pt.map((oe,B)=>oe*Y.product[B]),Ct=Y.gate[Q],ue=Ct/(1+Math.exp(-Ct));Yt="<dt>"+n.cfg.mlp+" \xB7 neuron "+(Q+1)+" \u2192 channel "+(at+1)+'</dt><dd id="mlpEquation">SiLU('+be(Ct)+") = "+be(ue)+"<br>"+be(ue)+" \xD7 "+be(Y.up[Q])+" = "+be(Y.product[Q])+"<br>\xD7 W\u2193 = "+be(Y.product[Q])+" \xD7 "+be(pt[Q])+" = "+be(mt[Q])+'<br><span id="routedTerm" title="'+mt[Q]*Y.routing[Y.expert]+'">N'+(Q+1)+" \u2192 C"+(at+1)+" \xB7 "+be(mt[Q])+" \xD7 "+be(Y.routing[Y.expert])+" = "+be(mt[Q]*Y.routing[Y.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+be(An(pt,Y.product))+" \xD7 "+be(Y.routing[Y.expert])+" = "+be(Y.down[at])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+t3(Y,at,Q,y.value===d)+(Y.routing.length>1?Vt("Router \xB7 expert "+(Y.expert+1),Y.routing,Y.expert):"")+Vt("Gate",Y.gate,Q)+Vt("Up",Y.up,Q)+Vt("SiLU(gate) \u2299 up",Y.product,Q)+Vt("Down row \xB7 weights",pt,Q)+Vt("Terms before routing",mt,Q)+Vt("Down \xB7 weighted output",Y.down,at);break}case"Output":{let Y=z.selectedIndex,{item:Q,weights:at,products:pt,state:mt,shifted:Ct,total:ue,numerator:oe,max:B}=gs(n,v.selectedIndex);Yt="<dt>Unembedding \xB7 "+Q.token+"</dt><dd id='logit'>Logit "+be(Q.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*Q.p).toFixed(3)+"%</dd><dt>Channel "+(Y+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+at[Y]+" \xD7 "+mt[Y]+" = "+pt[Y]+'">'+be(at[Y])+" \xD7 "+be(mt[Y])+" = "+be(pt[Y])+"</dd>"+Vt("W \xD7 final state \xB7 16 terms",pt,Y)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+oe+" / "+ue+" = "+Q.p+'">Logit / T \u2212 max = '+be(Q.logit/n.cfg.temperature)+" \u2212 ("+be(B)+") = "+be(Ct)+"<br>exp("+be(Ct)+") / \u03A3 exp = "+be(oe)+" / "+be(ue)+"<br>p = "+Q.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(v.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+Go("Final token \xB7 "+Mt,n.final)+Vt("Unembedding row",at,Y)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((L,Z)=>'<button class="prob" aria-pressed="'+(Z===v.selectedIndex)+'" style="--p:'+L.p*100/n.ranking[0].p+'%"><b>'+L.token+"</b><span>"+be(L.logit)+"</span><span>"+(100*L.p).toFixed(3)+"%</span></button>").join("");break}}y.value==="Attention"?a(j,H,k,o):a();let V=document.getElementById("data");V.innerHTML=Yt;let te=V.querySelector("#pairPlane");if(te&&(te.onchange=()=>{N=te.selectedIndex,O(),document.getElementById("pairPlane").focus({preventScroll:!0})}),y.value==="Output"){let Y=V.querySelector(".tensor");Y.id="logitTerms",Array.from(Y.children).forEach((Q,at)=>{let pt=document.createElement("button");pt.type="button",pt.setAttribute("aria-label","Channel "+(at+1)+" \xB7 "+Q.title.split(" ")[1]),pt.setAttribute("aria-pressed",String(at===z.selectedIndex)),Q.replaceWith(pt),pt.append(Q),pt.onclick=()=>{let mt=pt.getBoundingClientRect().top;z.selectedIndex=at,O();let Ct=V.querySelector("#logitTerms").children[at];V.closest("aside").scrollTop+=Ct.getBoundingClientRect().top-mt,Ct.focus({preventScroll:!0})}})}if(u(y.value)){let Y=()=>V.querySelectorAll(".weights32 button");Y().forEach((Q,at)=>Q.onclick=()=>{let pt=V.closest("aside"),mt=Q.getBoundingClientRect().top;D.selectedIndex=at,O();let Ct=Y()[at];pt.scrollTop+=Ct.getBoundingClientRect().top-mt,Ct.focus({preventScroll:!0})})}if(y.value==="Training"&&jl(document.getElementById("trainingControls"),n,Y=>{let Q=document.activeElement?.id;h(Y),O(),Q&&document.getElementById(Q)?.focus({preventScroll:!0})},!0),y.value==="Quantization"&&V.querySelectorAll("#bits button").forEach((Y,Q)=>Y.onclick=()=>{R=Q,O(),V.querySelectorAll("#bits button")[Q].focus({preventScroll:!0})}),y.value==="Output"&&V.querySelectorAll(".prob").forEach((Y,Q)=>Y.onclick=()=>{v.selectedIndex=Q,O(),v.closest("aside").scrollTop=0}),y.value==="Attention"){let Y=document.createElement("div");if(Y.className="heat",Y.style.setProperty("--n",ft.length),ft.forEach((Q,at)=>Q.heads[H].weights.forEach((pt,mt)=>{let Ct=document.createElement("button");Ct.style.background=pt?"rgba(83,242,216,"+(.12+pt*.88)+")":"#472838",Ct.title="Query "+(at+1)+" \u2192 key "+(mt+1)+" \xB7 "+pt,Ct.setAttribute("aria-label",Ct.title),Ct.onclick=()=>{p.selectedIndex=at,o=mt,O()},at===k&&(Ct.style.outline="1px solid white"),at===k&&mt===o&&Ct.classList.add("chosen"),Y.append(Ct)})),V.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),V.firstChild.after(Y),o>=0){let Q=document.getElementById("edge"),at=J[o],pt=An(nt[H],at.K[ht.group])/2;Q.textContent="Q"+(k+1)+" \u201C"+n.tokens[k]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+be(pt)+(ht.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*ht.weights[o]).toFixed(3)+"%",Q.insertAdjacentHTML("afterend",Vt("Selected key",at.K[ht.group])+Vt("V \xD7 attention weight",at.V[ht.group].map(mt=>mt*ht.weights[o])))}}}O()}var G=n=>document.querySelector(n),Sv={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function h3(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+Sv[n.dataset.icon]+'"/></svg>')}h3();var qn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],ki=await pm().catch(n=>{throw G("#boot").firstChild.textContent="Could not load the four data files. Reload or ",n});function wv(){try{return K2(G("#world"))}catch(n){throw G("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Re,lf=vm(),ze={...Fl},_t=wv(),ws=G("#prompt"),hf=Y1(ws),Cn=wm(_t),Qs=O1({flight:uf,pause:()=>Te.active()?Te.pause():ge!==null&&Ss()}),tr=8e3,xn=null,n3="Auto",bs="Auto";function gi(){Cn.end(),document.body.classList.remove("riding"),G("#ride").setAttribute("aria-pressed","false")}function uf(){if(G("#tip").hidden=!0,Cn.active()){gi(),We(0);return}Qe(),_t.dock(null),Nh(),tr=16500,rn=-1,G("#headbar").hidden=!0,_t.gates(0),G("#gatebar").hidden=!0,_t.expand(),_t.selectEdge(),_t.cell(),Cn.begin(),document.body.classList.add("riding"),G("#ride").setAttribute("aria-pressed","true")}G("#ride").onclick=uf;G("#rowScope").onchange=y3;for(let n of["mask","attention"]){let t=G("#deck-"+n);t.onchange=()=>{ze[n]=t.value,yn(),G("#phase").textContent=t.value+" active"}}var ut,ge=null,se=0,je=!1,Mn=null,dn=-1,Wo=!1,Vr="",Rn,i3,s3,Di,Yn;function Ph(){ut===i3&&s3===ut.ranking&&Rn.duration===tr||(i3=ut,s3=ut.ranking,Rn=dm(ut,tr))}function u3(n,t=Di){ge===null||!t||!Rn.steps.includes(t.step)||(xn===null&&Ss(),zh(t.elapsed),Re&&Qe(),Yn=Ed(On,df,Ss,n),Yn(t,Rn.steps,ut))}var Ih=1;function nf(n){return ge===null?0:Math.max(0,((xn??n)-ge)*Ih)}function Tv(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=xn??Hr??performance.now();ge!==null&&(ge=t-nf(t)/n),Ih=n}function df(n){if(ge===null||Xn)return;xn===null&&Ss(),Ph();let t=Rn.steps.indexOf(Di?.step);zh(Rn.seek(Math.max(0,t)+n)),Yn&&Yn(Di,Rn.steps,ut)}var d3=z1(Tv,df);G("#readout").onclick=()=>u3();var tn=null,Xn=!1;function Ts(){tn=null,Xn=!1,G("#phase").disabled=!0,G("#phase").title=""}function f3(){tn&&(Xn&&xn===null&&Ss(),em(tn,On,Xn?()=>{Qe(),xn!==null&&Ss()}:null))}G("#phase").onclick=f3;function p3(n=performance.now(),t=!1){let e=kl(ut),i=e.token;tn={...e,started:n,elapsed:0,count:ut.tokenCount,loop:t,heightScale:ut.heightScale,temperature:ut.cfg.temperature,cfg:{...ut.cfg}},G("#phase").disabled=!1,G("#phase").title="Inspect the random draw",ws.value=(Vr?Vr+" ":"")+i,hf.settle();let s=e.p;G("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",G("#readout").textContent=ut.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),G("#readout").hidden=!1}var sf;ws.addEventListener("input",m3);ws.addEventListener("compositionend",m3);function m3(n){Ts(),ge!==null&&Ui(),Te.active()&&Te.end(),clearTimeout(sf),n.isComposing||(sf=setTimeout(()=>yn(ut),220)),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input"}_t.install(ki,qn);function g3(){if(!G("#bytes"))return;let n=ut.layers[0].store;G("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function ff(){let n=G("#leaders");n.replaceChildren(),ut.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>_t.outline(i),s.onmouseleave=()=>{G("aside").hidden&&_t.outline()},s.onclick=()=>Wr(ut,On,2,ut.tokens.length-1,0,"Output",i),n.append(s)}),G("#degree").textContent=ze.temperature.toFixed(2)}G("#heightScale").onchange=n=>{ut.heightScale=n.target.value,tn&&(tn={...tn,heightScale:ut.heightScale}),_t.build(ut)};var v0=0;G("#temperature").oninput=n=>{tn&&(Xn&&Ui(),Ts(),G("#phase").textContent="Temperature changed",G("#readout").hidden=!0),ze.temperature=Number(n.target.value),ut.cfg.temperature=ze.temperature,Object.assign(ut,Va(ut,ze.temperature)),ff(),cancelAnimationFrame(v0),v0=requestAnimationFrame(()=>{v0=0,_t.build(ut)})};function yn(n,t=!1){clearTimeout(sf);let e=ws.value.trim();if(!ut||t&&ut.reuse||e!==Vr||JSON.stringify(ze)!==JSON.stringify(ut.cfg)){Ts(),Vr=e,cancelAnimationFrame(v0),v0=0;let s=ut?.tokens.length;if(ut=lf.attach(Ul(Vr,ze,n)),ut.heightScale=G("#heightScale").value,_t.build(ut),je&&Fi.load(ut),dn>=0&&s!==ut.tokens.length&&(dn=Math.min(dn,ut.tokens.length-1),!Ms&&!Cn.active()&&_3(!1)),Mn&&!Ms&&!Cn.active()&&s!==ut.tokens.length&&Dh(!1),rn>=0&&s!==ut.tokens.length&&!Ms){let r=Es;We(4,!1,Gt(-8+rn*7,0,0)),qo(r)}}x3(),ff(),G("#sourceNav").hidden=!ut.encoder;let i=G("#mini");i.classList.toggle("pair",!!ut.encoder),i.setAttribute("aria-label",ut.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),g3(),Uh(),!G("aside").hidden&&G("#compare")&&E3(),!G("aside").hidden&&G("#layer")&&Wr(ut,On,G("#layer").selectedIndex,Math.min(ut.tokens.length-1,G("#token").selectedIndex),G("#head").selectedIndex,G("#section").value,["Encoder","Cross-attention"].includes(G("#section").value)&&Pn?{query:Pn.q,key:Pn.k}:G("#section").value==="Output"?{rank:G("#candidate").selectedIndex,channel:G("#channel").selectedIndex}:["Feed-forward","Encoder MLP"].includes(G("#section").value)?{query:G("#sourceToken").selectedIndex,index:G("#channel").selectedIndex,neuron:G("#neuron").selectedIndex}:G("#section").value==="Quantization"?{scalar:G("#scalar").selectedIndex-1,bit:Number(G("#bits")?.dataset.bit??-1)}:["Input","Normalization","Residual"].includes(G("#section").value)?G("#channel").selectedIndex:-1),M0()}function rf(){return bs==="Last query"||bs==="Auto"&&ut.tokens.length>8}function x3(){for(let n of["mask","attention"])G("#deck-"+n).value=ut.cfg[n];_t.scope(rf()?ut.tokens.length-1:-1),G("#rowScope").value=rf()?"Last query":"All queries",G("#rowScope").title=bs==="Auto"?"Auto shows the last query above eight tokens":bs,G("#beamScope")&&(G("#beamScope").value=bs),M0()}function y3(n){bs=n.target.value,x3()}function M0(){if(qe&&ut.encoder){G("#meta").textContent="Block "+(Nn+1)+" / "+ut.encoder.tokens.length+" source \xB7 "+ut.tokens.length+" target";return}let n=ut.tokens.length,t=qn[se][0],e=n===1?" token":" tokens";G("#meta").textContent=rn>=0?"Block "+(rn+1)+" / "+ut.cfg.attention+" \xB7 "+n+e:se?([3,5,6,7,10].includes(se)?"Block "+(Nn+1):"Decoder")+" / "+t+" \xB7 "+n+e:ut.encoder?"3 + 3 blocks \xB7 "+ut.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+ki.length+" entries",rf()&&(rn>=0||!se)&&(G("#meta").textContent+=" \xB7 Q"+n),ut.lesson.steps>0&&(G("#meta").textContent+=" \xB7 "+ut.lesson.steps+" SGD")}var Ms=!1;function ts(n=!0){G("#tip").hidden=!0,n!==Ms&&(Ms=n,document.body.classList.toggle("free-camera",n))}var rn=-1,Es=-1;function qo(n){Es=n,_t.selectEdge(rn,n),G("#headbar").querySelectorAll("button").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",mi[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>qo(n===Es?-1:n),G("#headbar").append(t)}function Wr(n,t,e,i,s,r,o=-1){e3(n,t,e,i,s,r,o,(a,l,c,h)=>{a==null?_t.selectEdge(rn,Es):(rn>=0&&rn!==a&&(We(4,!1,Gt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),_t.selectEdge(a,l,c,h))},(a,l)=>je?Fi.match(a,l):_t.outline(a,l),(a,l,c,h,f)=>{if(f&&f!==(se===1?"Input":qn[se][0])){_t.selectChannel();return}a!=null&&[3,5,6,7,10].includes(se)&&Nn!==a&&(We(se,!1,Gt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+se+"/"+(a+1))),se===1&&f==="Input"?Xo(l,c):_t.selectChannel(l,c,h)},Fh,(a,l,c,h,f)=>{if(!n.encoder||!qe)return;let d=a?"cross":"encoder";(qe!==d||l!==Nn)&&xi(d,!1,l,!0),Gr(c,h,f)})}var Nn=0,qe=null,Pn=null,er=-1,nr=0;function Lh(){return ut.tokens[er]?er:ut.tokens.length-1}function v3(){return P1(innerWidth,innerHeight,ut.tokens.length,dn)}function _3(n){let{position:t,offset:e}=v3();_t.fly(t,e,n)}function Ch(n){if(Re||Te.active()||ge!==null)return;let t=Math.max(-1,Math.min(ut.tokens.length-1,n));We(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+ze.position)}function Ev(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),ut.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+dn,t.onchange=()=>Ch(t.selectedIndex-1),n.append(t)}function b3(){return v1(innerWidth,innerHeight,ut.tokens.length,Lh(),Mn==="zoom")}function Dh(n){let{position:t,offset:e}=b3();_t.fly(t,e,n)}function M3(n){Re||Te.active()||(ge!==null&&Ui(),We(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function Xo(n,t){er=n<ut.tokens.length?n:-1,nr=t;let e=Lh();if(_t.selectChannel(e,t),Mn&&_t.cell(e,t),G("#lane")){G("#lane").selectedIndex=e,G("#component").selectedIndex=t;let i=s=>s.toFixed(4);G("#sum").textContent="E "+i(ut.embeddings[e][t])+" + P ("+i(ut.offsets[e][t])+") = "+i(ut.input[e][t])}}function Av(n){function t(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(d=>f.add(new Option(d))),n.append(f),f}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(Mn),e.onchange=()=>M3(i[e.selectedIndex]);let s=t("lane","Input token",ut.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{Xo(s.selectedIndex,r.selectedIndex),Mn==="zoom"&&(ts(!1),Dh(!1))},Xo(er,nr);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=ut.cfg.position,a.onchange=()=>{ze.position=a.value,yn(),G("#phase").textContent="Embedding \xB7 "+ze.position}}function Fh(n){ge!==null&&Ui(),ws.value.trim()!==Vr&&yn();let t=ut.lesson;Ts(),lf.change(ut,n),_t.build(ut),ff(),M0(),Uh(),G("#readout").hidden=!0,G("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ut.lesson.before.toFixed(3):n==="reset"?ze.checkpoint+" weights restored":"Target \u201C"+ut.vocab[ut.lesson.target]+"\u201D \xB7 "+ut.lesson.method}function Uh(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=G("#gatebar");if(qe&&ut.encoder&&!Re){t.hidden=!1,Nv(t);return}let e=n[se];if(se===9&&!Re){t.hidden=!1,jl(t,ut,Fh);return}if(t.hidden=!e||!!Re,t.hidden)return;t.replaceChildren(),se===1&&Av(t);let[i,...s]=e;if(se===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ut.cfg[r],l.onchange=()=>{ze[r]=l.value,yn(),G("#phase").textContent=ze[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ut.cfg[i]===r)),o.onclick=()=>{ze[i]=r,yn(),G("#readout").hidden=!0,G("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}se===2&&Ev(t)}var Cv=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],Rh=null,y0,Fi=F1({fly:({target:n,offset:t},e)=>{ts(!1),_t.fly(Gt(...n),Gt(...t),e)},inspect:n=>Wr(ut,On,2,ut.tokens.length-1,0,"Output",n),outline:_t.outline});function We(n,t=!1,e=null,i=null,s=null){_t.cell(),Mn=n===1&&!Re&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!Mn),je=n===8&&s==="logits",dn=n===2&&!Re&&Number.isInteger(s)?Math.max(-1,Math.min(s,ut.tokens.length-1)):-1,qe=je||Mn||n===2?null:s,G("#projector").hidden=G("#focusTerm").hidden=!je,document.body.classList.toggle("projecting",je);let r=G("#project");r.title=je?"Show probability skyline":"Inspect the projection wall",r.textContent=je?"Skyline":"Logits",qe||(Pn=null),gi(),se=n,Re||_t.dock(null,t),n!==1&&(er>=0||nr!==0)&&(er=-1,nr=0,_t.selectChannel()),ts(!1),_t.outline(),G("#prediction").hidden=n!==8||!!Re;let o=n===4&&!Re&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??qn[n][1])+10)/7)));rn=o?a:-1,G("#headbar").hidden=rn<0,qo(-1),_t.expand(rn,t),Nn=a;let l=!Mn&&!Re&&[1,2,3,5,6,7,9,10].includes(n);if(_t.gates(je?13:qe?qe==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let f=innerWidth/innerHeight;e=Gt(-13.48,2.82,0),i=(f<.76?Gt(-11.8,1.64,.92):Gt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/f,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Gt(-7.9+7*a,-1.35,7.63),i=Gt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Gt(2.65,-2.15,7.45),i=Gt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Gt(-3.5+a*7,-1.34,7.94),i=Gt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Gt(-8+a*7,-1.33,7.54),i=Gt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Gt(-4.7+a*7,5.86+1.37,0),i=Gt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l){let f=n===2?-10.75:-9.6+a*7,d=innerWidth/innerHeight;e=Gt(f,n===3?4.78:ut.tokens.length>6?4.74:4.02,0),i=d<.8?Gt(-10,1.5,.9).multiplyScalar(1.15/d):Gt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/d))}if(Uh(),o&&({position:e,offset:i}=K1(ut.tokens.length,a,innerWidth,innerHeight),ge===null&&(G("#readout").hidden=!0)),Fi.load(je?ut:null),Mn&&({position:e,offset:i}=b3()),dn>=0&&({position:e,offset:i}=v3()),n===8&&!e){let f=je?Fi.pose():j1(innerWidth,innerHeight);e=Gt(...f.target),i=Gt(...f.offset)}!n&&ut.encoder&&!e&&({position:e,offset:i}=Xl(innerWidth,innerHeight)),!n&&!e&&(e=Gt(...$a(innerWidth,innerHeight).target)),G("#browse").textContent=ui[n]+" \xB7 "+ki.filter(f=>f.stage===n).length+" \u2197";let[c,h]=qn[n];if(document.body.classList.toggle("detail-view",!!n),G("#crumb").textContent=je?"Unembedding":n?c:ut.encoder?"Encoder\u2013decoder":"Decoder stack",M0(),G("#map").querySelectorAll("button").forEach((f,d)=>f.classList.toggle("active",n===d)),e??=Gt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Gt(...Cv[n]).multiplyScalar(innerWidth<700?1.5:1):null,Rh){y0={position:e,offset:i};let f=J1(_t,ut,Rh,i,Te.reading());f&&({position:e,offset:i}=f)}_t.fly(e,i,t)}qn.forEach(([n,t,e],i)=>{let s=document.createElement("button");s.style.setProperty("--c",e),s.innerHTML="<span>"+n+"</span>",s.title=n,s.setAttribute("aria-label",n),s.onclick=()=>Ni(i),G("#map").append(s)});function S3(n){ts(),gi(),_t.interrupt();let t=_t.controls.target;_t.camera.position.sub(t).multiplyScalar(n).add(t),_t.controls.update()}var Qi=null,of;function kh(n=!0){if(Qi&&(Qi.end(),Qi=null,document.body.classList.remove("mapping"),G("#crumb").setAttribute("aria-expanded","false"),n)){let t=qe?qe==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(se)?se:0;_t.gates(Mn?0:je?13:t,Nn),_t.expand(rn),_t.fly(of.target,of.offset),G("#crumb").focus({preventScroll:!0})}}function w3(){if(Qi){Qe();return}Re&&(Qe(),We(se,!0)),On("Flight map","");let n=_t.controls.target.clone();of={target:n,offset:_t.camera.position.clone().sub(n)},document.body.classList.add("mapping"),G("#crumb").setAttribute("aria-expanded","true"),_t.gates(0),_t.expand(-1),_t.selectEdge(),Qi=rm({stages:qn,entries:ki,world:_t,block:Nn,current:qe??se,dual:!!ut.encoder,leave:Qe,library:Oh,visit(t){kh(!1),location.hash!==t&&history.pushState(null,"",t),S0()}})}G("#crumb").onclick=w3;function On(n,t,e=!1,i=!1){Qs.toggle(!1),kh(),Yn=null,_t.selectChannel(),_t.outline(),_t.selectEdge(rn,Es),e||gi(),i||Te.end(),G("aside").hidden=!1,G("#heading").textContent=n,G("#content").innerHTML=t,G("aside").scrollTop=0}function Qe(){kh(),Yn=null,_t.highlight(null),se===1&&!Re?Xo(er,nr):_t.selectChannel(),_t.outline(),_t.selectEdge(rn,Es),Te.end(),G("aside").hidden=!0,je&&Fi.refresh(),Re&&(Re=null,_t.highlight(null),history.replaceState(null,"","#flight/"+se))}function T3(){Te.reading()?Te.back():Qe()}G("#close").onclick=T3;G("#home").onclick=()=>Ni(0);G("#sourceNav").onclick=()=>xi(qe==="encoder"?"cross":"encoder",!1,qe?Nn:1);G("#plus").onclick=()=>S3(.77);G("#minus").onclick=()=>S3(1.3);G("#help").onclick=()=>On("Flight controls","Fly through follows a token lane for a full pass. R starts a ride. Pause or drag the colored timeline to inspect a stage. The arrows step by operation. Set a playback speed between 0.1\xD7 and 2\xD7. Select a moving token or Values to freeze the current vector. Use brackets to step through the math. Drag the scene to take control and orbit. Right-drag or use two fingers to pan. Click a diamond for its full record, or the machinery to inspect tensors.<p>M opens the flight map. Use arrows to choose a destination or its records. Brackets select the block. Gamepad X opens the map. Select with the D-pad and A.</p><p>WASD flies. Q and E move down and up. Arrow keys orbit. Brackets switch stages. Home resets. Press / to search, T for a tour, I to inspect or Esc to close. At Embedding, switch between Bars, Tokens and Zoom. Use Z to toggle between the token row and a single token. At Position, select a token for a close-up of its dial or press Z. Gamepad left and right switch tokens. Up or down returns to all dials. At Output, Logits opens the projection wall. Choose a word and channel or use the D-pad. Press Z to zoom on the term or fit the wall.</p><p>H hides the controls. Press H again or use the corner button to bring them back. In this view F toggles fullscreen on supported browsers. On a gamepad use View or Select.</p><p>Gamepad sticks fly and orbit. Triggers change elevation. Bumpers change stages. A inspects, B closes, Y tours and Start resets.</p> Scroll or pinch to zoom. Select a stage to fly there. Run a prompt to sample a token. The loop button enables autoregression.<p>Select Compare weights at Output to switch between initial and trained predictions. Select Sampled to explore the random draw.</p><p>Toy decoder \xB7 16 channels \xB7 16-token context \xB7 word and punctuation tokens.</p>");function E3(){let n=lf.attach(Ul(Vr,{...ze,checkpoint:ze.checkpoint==="Trained"?"Initial":"Trained"}));$1(On,ut,n,{change(t){ze.checkpoint=t,yn(),G("#phase").textContent=t+" weights"},example(t){ws.value=t,hf.settle(),yn(),G("#phase").textContent=ze.checkpoint+" weights"},inspect(t){Wr(ut,On,2,ut.tokens.length-1,0,"Output",t)},highlight:_t.outline})}function A3(){ge!==null&&Ui(),Ts(),G("#readout").hidden=!0,G("#phase").textContent=ze.checkpoint+" weights",Ni(8),yn(),E3()}G("#contrast").onclick=A3;G("#project").onclick=()=>{je?Ni(8):(Qe(),We(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};G("#settings").onclick=()=>{On("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Rr).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===ze[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),G("#compareLink").onclick=A3,G("#beamScope").value=bs,G("#beamScope").onchange=y3,G("#quality").value=n3,G("#quality").onchange=n=>_t.quality(n3=n.target.value),G("#sourceForm").hidden=!ut.encoder,G("#sourceText").value=ze.source,G("#applySource").onclick=()=>{ze.source=G("#sourceText").value,yn(),xi("encoder")},G("#bridge").onclick=()=>xi("cross"),G("#vault").onclick=()=>Ni(5),g3(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(ze[n.id]=n.value,n.id==="architecture"){G("#sourceForm").hidden=ze.architecture==="Decoder",Ui(),yn(),We(0),history.replaceState(null,"",ut.encoder?"#flight/dual":"#flight/0");return}ge!==null?Nh():(yn(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input")})};G("#loop").onclick=()=>{G("#loop").setAttribute("aria-pressed",String(Wo=!Wo))};function Nh(n){(Yn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&Qe(),Ts(),Di=null,G("#readout").disabled=!1,G("#readout").title="Pause and inspect the active tensor",Te.end(),tr=8e3,xn=null,yn(n||ut),G("#readout").hidden=!1,G("#readout").textContent=ut.tokens.join("  \xB7  "),ge=performance.now(),G("#scrub").hidden=!1,G("#hold").hidden=!1,G("#hold").textContent="\u2161",G("#run").textContent="Stop"}function Ui(){(Yn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&Qe(),Xn&&(Xn=!1,tn.elapsed=Pr,tn.started=performance.now()-Pr,G("#readout").hidden=!0),Di=null,G("#readout").disabled=!0,G("#readout").title="",gi(),xn=null,ge=null,G("#scrub").hidden=!0,G("#hold").hidden=!0,G("#run").innerHTML='<i data-icon="play"></i>Run',h3()}G("form").onsubmit=n=>{n.preventDefault(),ge===null?Nh():(Ui(),Ts(),G("#readout").hidden=!0,G("#phase").textContent="Stopped")};function Rv(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(qe){let s=qe==="encoder"&&!n.source?0:t;Gr(s,i,-1)}else if(se===4){let s=ut.layers[n.layer].rows[t].heads[i];_t.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else se===8?_t.outline(n.values.length?-1:ut.ranking.findIndex(s=>s.token===ut.vocab[e])):[1,3,5,6,7].includes(se)&&_t.selectChannel(t,se===5?i:e)}var Te=J2({model:()=>ut,reset(){Qe(),Ui(),yn(void 0,!0),Ts(),G("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Ed((i,s)=>On("Tour tensor",s,!0,!0),n,t,void 0,Rv);return G("#resumeSignal").textContent="\u25B6 Resume tour",G("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){_t.selectChannel(),_t.outline(),G("aside").hidden=!0,G("#content").replaceChildren()},fly(n){Rh=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")Pn=null,xi(i,!1,r,!0),Gr(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;We(0,!1,Gt(-1,3,-11),o?Gt(-43,29,4):Gt(-21,23,26)),G("#crumb").textContent="Encoder"}else We(t,!1,e?Gt(-9.6+7*r,1,0):null);t===4&&(qo(0),_t.selectEdge(r,0,ut.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}G("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":qn[t][0]),Rh=null},release(){y0&&!Ms&&_t.fly(y0.position,y0.offset),y0=null,M0()},complete(){p3()}});function Pv(n){if(Yn||ge!==null&&!Xn){df(n);return}if(Re&&G(".neighbors")){let t=G(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),S0();return}Te.active()?Te.step(n):Ni((se+n+qn.length)%qn.length)}function Iv(n,t,e){Qe();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ut.encoder&&e){xi(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;We(s,!1,Gt(n,s===5?-1.8:.3,t),Gt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var Lv=Z2(_t,{home:()=>Ni(0),inspect:()=>G("#inspect").click(),close:()=>Qs.active()?Qs.toggle(!1):T3(),focus:()=>Qs.toggle(),tour:()=>G("#tour").click(),step:Pv,map:w3,board:()=>Qi,tile:(n,t)=>{if(je)Fi.step(n,t);else if(se===2&&!Re&&!Te.active()&&ge===null){let e=ut.tokens.length;n?Ch(dn<0?n>0?0:e-1:(dn+n+e)%e):t&&Ch(dn<0?e-1:-1)}else if(se===1&&!Re&&!Te.active()&&ge===null){let e=Math.max(0,Math.min(ut.tokens.length-1,Lh()+n));Xo(e,(nr-t+16)%16),Mn==="zoom"&&n&&(ts(!1),Dh(!1))}},jump:Iv});G("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(_t.resize(),G("#tip").hidden=!0,Qi)Qi.view();else if(Te.active())Te.refocus();else{if(Cn.active()||Ms)return;if(Re)R3(Re);else if(ut.encoder&&qe)xi(qe,!1,Nn,!0,!1);else if(rn>=0){let n=Es;We(4,!1,Gt(-8+rn*7,5.43,0)),qo(n)}else[3,5,6,7,10].includes(se)?We(se,!1,Gt(-9.6+Nn*7,0,0)):je?We(8,!1,null,null,"logits"):Mn?We(1,!1,null,null,Mn):dn>=0?We(2,!1,null,null,dn):We(se)}};var wh=!1,Th=!1,r3=0,Mh=performance.now(),Sh=0,Dv=G("#progress div"),Eh=G("#scrub"),o3=G("#labels"),Hr=null,af=!1,C3=G("#world");C3.addEventListener("webglcontextlost",n=>{n.preventDefault(),Hr===null&&(Hr=performance.now(),_t.release(),G("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",G("#boot").hidden=!1,G("#fps").textContent="")});C3.addEventListener("webglcontextrestored",()=>{if(Hr===null)return;let n=performance.now(),t=n-Hr;ge!==null&&xn===null&&(ge+=Math.min(t,n-ge)),Te.delay(t),_t.recover(t),af=!0,Hr=null,wh=Th=!1});var Fv=Z1(_t.camera,n=>{n==="decoder"?Ni(4):xi(n)}),a3=-1;function cf(n){if(Hr!==null){requestAnimationFrame(cf);return}Lv(n)&&(ts(),gi());let t=Te.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;Xn?(tn.elapsed=nf(n),Wo?tn.elapsed>=Pr&&Nh(ut):Ui()):tn&&(tn.elapsed=Math.max(0,n-tn.started)),ge!==null&&Ph();let s=ge===null?0:Rn.prefill,r=nf(n);if(Cn.active()?Cn.update(r,tr,s,ut.encoder?.tokens.length):document.body.classList.contains("riding")&&gi(),ge!==null&&!Xn){if(t=Rn.trace(r),t.follow=Cn.active(),d3(Rn,t.step),i=t.step.source,e=(t.x+14)/28,(Di?.step!==t.step||G("#phase").textContent!==t.step.label)&&(G("#phase").textContent=t.step.label,G("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),G("#readout").textContent=t.step.readout),t.step.section==="KV cache"){let h=B1(t,ut);G("#readout").textContent!==h&&(G("#readout").textContent=h)}Di=t,Yn&&Yn(t,Rn.steps,ut),t.done&&(t=null,p3(n,Wo),Cn.active()&&(gi(),Ni(Wo?0:8)),Wo?(Xn=!0,e=null,ge=n,Di=null,G("#scrub").hidden=!0,G("#readout").disabled=!0,G("#readout").title="",G("#readout").textContent="Returning \u201C"+tn.token+"\u201D to the input"):Ui())}let o=Xn?1-tn.elapsed/Pr:ge!==null?Math.max(0,r/(tr+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==a3&&(a3=a,Dv.style.transform="scaleX("+a+")",ge!==null)){let h=Math.min(999,Math.round(a*1e3));(xn!==null||Eh.matches(":hover,:focus")||Math.abs(h-Eh.valueAsNumber)>=10)&&(Eh.value=h)}Qs.status(ge!==null||Te.active(),Te.active()?Te.paused():xn!==null,Cn.active()),_t.compose(!G("aside").hidden&&!Re&&!Te.reading(),n,!1,ge!==null&&!Qs.active()&&!Cn.active()&&!Ms&&!Qi&&!Re),_t.frame(n,e,i?-11:0,t,tn);let l=!Qs.active()&&!Re&&(!tn||tn.elapsed>3700)&&!Te.active()&&ge===null&&G("aside").hidden&&se===0&&!qe;Fv(l&&!!ut.encoder&&!Ms&&!Qi);let c=l&&!ut.encoder;if(o3.hidden===c&&(o3.hidden=!c),c&&Bv(),!Re&&ge===null&&G("aside").hidden&&!Te.active()&&n-r3>125){r3=n;let{x:h,y:f,z:d}=_t.camera.position,u=ki.find(({point:[g,x,m]})=>(h-g)**2+(f-x)**2+(d-m)**2<.055);u&&(location.hash="node/"+u.id)}!wh&&Th?(G("#boot").hidden=!0,af||(G("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),af=!1,wh=!0,Mh=n,Sh=0):Th?Sh++:Th=!0,wh&&n-Mh>1200&&(G("#fps").textContent=Math.round(Sh*1e3/(n-Mh))+" FPS",Mh=n,Sh=0),requestAnimationFrame(cf)}var{open:Uv,search:Oh}=gm(ki,qn,{close:Qe,panel:On,highlight:_t.highlight});function R3(n,t=!1){let e=xm(n,innerWidth,innerHeight);_t.dock(n,t),_t.fly(Gt(...e.target),Gt(...e.offset),t),_t.highlight(n)}var kv={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function P3(n,t=!1){_t.compose(!1,performance.now(),t),Re=n,We(n.stage,t),R3(n,t);let{raw:e}=n;Uv(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=I3.open,G("#nodeActions").append(i);let s=kv[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){Ni(9),Fh({method:o});return}ze[r]=o,yn(),r==="architecture"&&e.id==="cross-attention"?xi("cross"):(history.pushState(null,"",Pd(n)),S0()),G("#phase").textContent=o+" active"},G("#nodeActions").append(a)}}function Ni(n){Qe(),We(n);let t="#flight/"+(!n&&ut.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function Gr(n,t,e){let s=Li(ut,qe==="cross",Nn,n,t,e);Pn=s,_t.selectSource(s.q,s.h,s.k),G("#sourceLane")&&(G("#sourceLane").selectedIndex=s.q,G("#sourceHead").selectedIndex=s.h,G("#sourceLayer").selectedIndex=Nn,G("#sourceKey").selectedIndex=s.k)}function Nv(n){n.replaceChildren();let t=qe==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(d=>f.add(new Option(d))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ut:ut.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ut.encoder.tokens.map(r("K")));i.onchange=()=>xi(qe,!1,i.selectedIndex),s.onchange=o.onchange=()=>Gr(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>Gr(o.selectedIndex,s.selectedIndex,a.selectedIndex),Gr(Pn?.q??-1,Pn?.h??0,Pn?.k??-1)}function xi(n,t=!1,e=1,i=!1,s=!0){i||Qe(),qe!==n&&(Pn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));We(r?0:4,t,Gt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Gt(-11.7,1.68,1.48):Gt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),G("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var I3=q1(()=>{let n=_t.camera.position.clone().sub(_t.controls.target);return{title:Re?.raw.name??G("#crumb").textContent,cfg:{...ze},scope:bs,scale:G("#heightScale").value,record:Re?.id,stage:se,entrance:Mn,projected:je,...je?Fi.link():{},layer:Nn,bridge:qe,head:Pn?.h??Es,query:se===2?dn:Pn?.q??er,key:Pn?.k,component:nr,text:ws.value,angle:[..._t.controls.target.toArray(),...n.toArray()]}});function S0(n=!1){let t=location.hash,e=X1(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(G("#snapshot").open&&I3.close(),kh(!1),Yn&&Qe(),Te.end(),Re=null,_t.highlight(null),G("aside").hidden=!0,e?(ge!==null&&Ui(),qe=Pn=null,Ts(),G("#readout").hidden=!0,G("#phase").textContent="\u25CF  Ready for input",G("#temperature").value=e.cfg.temperature,G("#heightScale").value=e.scale,Object.assign(ze,e.cfg),bs=e.scope,e.text!==null&&(ws.value=e.text,hf.settle()),ut&&ut.heightScale!==e.scale&&(ut=null),yn(void 0,!0)):ut||yn(),Ov(i,s,r,!!e||n,!!e),!!e&&(Re||(qe?Gr(e.query,Math.max(0,e.head),e.key):je?Fi.remember(e):se===4?qo(e.head):se===2&&dn>=0&&e.query>=0&&e.query!==dn?(dn=Math.min(e.query,ut.tokens.length-1),_3(!0),Uh()):se===1&&(Xo(e.query,e.component),Mn==="zoom"&&Dh(!0))),e.angle)){let[o,a,l,c,h,f]=e.angle;_t.fly(Gt(o,a,l),Gt(c,h,f),!0),ts()}}function Ov(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return We(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return We(2,i,null,null,ut.tokens.length-1);if(n==="flight"&&t==="8"&&e==="logits")return We(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){ut.encoder||(ze.architecture="Encoder\u2013decoder",yn()),t==="dual"?We(0,i):xi(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&ki.find(o=>o.id===t);if(r)P3(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);We(+t,i,Gt(o,+t==5?-2:.5,+t==5?3.6:0))}else We(n==="flight"&&qn[+t]?+t:0,i)}window.onhashchange=()=>S0();G("#search").hidden=!1;G("#search").onclick=()=>Oh();G("#browse").onclick=()=>Oh(se);var Js,_0,$s,Ah=!1,b0=new Set,ir=G("#world"),c3=H1(G("#tip"),_t.camera);ir.addEventListener("pointerdown",n=>{if(_0=null,b0.add(n.pointerId),Ah=b0.size>1,Js=[n.clientX,n.clientY],Ah||n.button!==0){Ah&&ts(),Cn.active()&&gi(),$s=null;return}let t=ge!==null&&_t.pick(n.clientX,n.clientY);$s=t?.packet?t:null});ir.addEventListener("wheel",()=>{ts(),Cn.active()&&gi()},{passive:!0});ir.addEventListener("pointercancel",n=>{b0.delete(n.pointerId),$s=null});ir.addEventListener("pointerup",n=>{b0.delete(n.pointerId),!(Ah||n.button!==0)&&(!Js||Math.hypot(n.clientX-Js[0],n.clientY-Js[1])>6||(_0={x:n.clientX,y:n.clientY}))});ir.addEventListener("click",()=>{if(!_0)return;let{x:n,y:t}=_0;_0=null;let e=$s&&Rn?.steps.includes($s.packet.step)?$s:_t.pick(n,t),i=ki[e?.entry];if(G("#tip").hidden=!0,$s=null,e?.maskSwitch){Qe();let s=G("#deck-mask");s.value=ze.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){f3();return}if(e?.packet){u3(e.token,e.packet);return}if(e&&!i){Qe(),e.section==="Training"&&Fh({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!qe&&xi(e.section==="Encoder"?"encoder":"cross",!1,e.l),Wr(ut,On,e.l,Math.min(ut.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?P3(i):location.hash="node/"+i.id)});ir.addEventListener("pointermove",n=>{b0.has(n.pointerId)&&Js&&Math.hypot(n.clientX-Js[0],n.clientY-Js[1])>6&&(ts(),Js=null,$s=null,Cn.active()&&gi());let t=!n.buttons&&_t.pick(n.clientX,n.clientY),e=ki[t?.entry];if(_t.highlight(e||Re),G("aside").hidden&&(je&&(t?.rank??-1)<0?Fi.highlight():_t.outline(t?.rank,t?.key?.channel)),ir.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ut.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));c3(n,i,t.section==="Output"&&se===8,t.box,t.dial)}else c3(n,null)});ir.onpointerleave=()=>{G("aside").hidden&&(je?Fi.highlight():_t.outline()),G("#tip").hidden=!0,_t.highlight(Re)};window.addEventListener("keydown",n=>{if(!(G("#snapshot").open||Qs.key(n))){if(n.key.toLowerCase()==="z"&&(je||[1,2].includes(se)&&!Re&&ge===null)&&!Te.active()&&G("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(je?G("#focusTerm").click():se===2?Ch(dn<0?ut.tokens.length-1:-1):M3(Mn==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Te.reading()){Te.back();return}if(Yn){Qe();return}Cn.active()&&(gi(),We(0)),Qe();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&uf(),n.key===" "&&Te.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Te.pause()),n.key===" "&&ge!==null&&!n.target.matches("button,a")&&(n.preventDefault(),Ss()),n.key==="/"&&(n.preventDefault(),Oh()))}});G("#inspect").onclick=()=>{if(Te.active())return Te.inspect();if(Qe(),qe&&Pn){let{cross:n,q:t,k:e,h:i}=Pn;Wr(ut,On,Nn,n?t:ut.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}Wr(ut,On,[3,5,6,7,10].includes(se)?Nn:rn>=0?rn:Math.max(0,Math.min(2,Math.floor((_t.controls.target.x+10)/7))),se===1?Lh():dn>=0?dn:ut.tokens.length-1,Math.max(0,Es),se===1?"Input":se===5?"KV cache":se?qn[se][0]:"Attention",se===1?nr:je?Fi.selected():-1)};var zv=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",qn[n][2]),r.onclick=()=>Ni(n),G("#labels").append(r),{b:r,anchor:Gt(e,i,s)}}),pf=ki.filter(n=>n.point[1]>1).map(n=>Gt(...n.point));for(let n=-10.75;n<12;n+=.6)pf.push(Gt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)pf.push(Gt(n,4.98,-2.46));var l3="";function Bv(){if(innerWidth<940||innerHeight<660||se||Te.active())return;let n=_t.camera.position,t=n.toArray().concat(_t.controls.target.toArray(),innerWidth,innerHeight).join("/");if(l3===t)return;l3=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>G(r).getBoundingClientRect()),s=pf.map(r=>r.clone().project(_t.camera));for(let{b:r,anchor:o}of zv){let a=o.clone().project(_t.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let d=Math.abs(l-(1+f.x)*innerWidth*.5),u=Math.max(0,d-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*u*u)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||_t.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}S0(!0);G("#boot").firstChild.textContent="Rendering "+ki.length+" stations\u2026 ";requestAnimationFrame(cf);function zh(n){ge=xn-n/Ih,Ph(),Di=Rn.trace(n),d3(Rn,Di.step);let{prefill:t}=Rn;Eh.value=Math.min(999,Math.round(1e3*n/(tr+t)))}function Ss(){let n=performance.now();xn===null?(xn=n,Xn?ge=xn-tn.elapsed/Ih:zh(Di?.elapsed??0),G("#hold").textContent="\u25B6"):((Yn||!G("aside").hidden&&(G("#sampleDetail")||G("#compare")))&&Qe(),ge+=n-xn,xn=null,G("#hold").textContent="\u2161")}G("#hold").onclick=Ss;G("#scrub").oninput=n=>{if(ge===null||Xn)return;let t=n.target.valueAsNumber;xn===null&&Ss(),Ph();let{prefill:e}=Rn;zh((tr+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
