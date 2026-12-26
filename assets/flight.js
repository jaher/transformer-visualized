var W4=["M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17","M3 5h5v14H3zM11 5h4v14h-4zM18 5h3v14h-3zM5.5 9v4","M2 12C5 12 5 4 8 4S12 20 16 20S19 12 22 12M5 12h1m2 0h1m6 0h1m2 0h1","M3 8h18M3 16h18M6 4v16M12 6v12M18 3v18","M3 19C3 0 12 0 12 19C12 2 21 2 21 19M3 19C4 6 20 6 21 19M2 20h2m7 0h2m7 0h2","M4 6a8 3.4 0 1 0 16 0a8 3.4 0 1 0-16 0v12c0 4.4 16 4.4 16 0V6M4 12c0 4.4 16 4.4 16 0","M2 15h4c4 0 3-9 7-9h7m-4-4 4 4-4 4M6 15h6m5-4v8m-4-4h8","M3 10 9 5M3 14l6 5m6 0 6-5M15 5l6 5M3 10v4M21 10v4M10 3v18m4-18v18","M3 20h18M5 16V9m5 7V4m5 12v-6m5 6v-3","M3 4v16h18M6 6l5 7 4-3 5 6","M2 20h6v-6h6V8h6V3M3 11V5h6"];function Wp(n,t,e,i,s){let r=matchMedia("(max-width: 900px), (max-height: 680px)");n.setAttribute("aria-label","Districts");let o=document.createElement("div");o.id="districtCue",o.setAttribute("role","status"),o.hidden=!0,t.append(o);let a=e.map((p,_)=>i.filter(y=>y.stage===_).length),l=e.map(([p,,_],y)=>{let v=document.createElement("button");return v.style.setProperty("--c",_),v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+W4[y]+'"/></svg><span>'+p+"</span>",v.title=p,v.setAttribute("aria-label",p),v.onclick=()=>s(y),n.append(v),v}),c=-1,h=null,f=!1;function u(p){if(p===c||(l[c]?.classList.remove("proposed"),c=p,o.hidden=p<0,p<0))return;let[_,,y]=e[p];l[p].classList.add("proposed"),o.style.setProperty("--c",y);let v=document.createElement("small");v.textContent=a[p],v.setAttribute("aria-label",a[p]+" entries"),o.replaceChildren(_,v)}function d(p){return l.indexOf(p.target.closest("button"))}function m(){h&&(f=!0),h=null,u(-1)}function x(p){m(),l.forEach((_,y)=>{_.classList.toggle("active",y===p),y===p?_.setAttribute("aria-current","location"):_.removeAttribute("aria-current")})}function g(p){if(!h||p.pointerId!==h.id)return;let{centres:_,across:y,rect:v}=h,M=p.clientX,S=p.clientY;if(M<v.left-14||M>v.right+14||S<v.top-14||S>v.bottom+14)return u(-1);let w=y?M:S,E=0;for(let b=1;b<_.length;b++)Math.abs(_[b]-w)<Math.abs(_[E]-w)&&(E=b);u(E)}n.addEventListener("pointerdown",p=>{if(f=!1,!r.matches||!p.isPrimary||p.button!==0)return;let _=d(p);if(_<0)return;let y=n.getBoundingClientRect(),v=y.width>y.height,M=l.map(S=>{let{x:w,y:E,width:b,height:T}=S.getBoundingClientRect();return v?w+.5*b:E+.5*T});h={id:p.pointerId,rect:y,across:v,centres:M},l[_].setPointerCapture(p.pointerId),u(_)}),n.addEventListener("pointermove",g),n.addEventListener("pointerup",p=>{if(!h||p.pointerId!==h.id)return;g(p);let _=c;h=null,u(-1),f=!0,_>=0&&s(_)}),n.addEventListener("click",p=>{f&&p.detail>0&&(p.preventDefault(),p.stopImmediatePropagation()),f=!1},!0);for(let p of["pointercancel","lostpointercapture"])n.addEventListener(p,_=>{_.pointerId===h?.id&&m()});n.addEventListener("pointerover",p=>{r.matches&&!h&&p.pointerType==="mouse"&&u(d(p))}),n.addEventListener("pointerleave",()=>{h||u(-1)}),n.addEventListener("focusin",p=>{r.matches&&!h&&p.target.matches(":focus-visible")&&u(d(p))}),n.addEventListener("focusout",()=>{h||u(-1)}),window.addEventListener("pointerdown",p=>{h&&p.pointerId!==h.id&&m()},!0),window.addEventListener("keydown",p=>{p.key==="Escape"&&m()});for(let p of["resize","blur"])window.addEventListener(p,m);return{select:x}}var X4=[[],[["Look around","Drag to orbit. Pinch or scroll to zoom. Pan with two fingers or the right mouse button."],["Find a place","Tap the location name to open the flight map. Its list buttons open records by district. Tap a diamond on the machine to read its record."],["Run a prompt","Edit the text below the scene. Run samples one token. Turn on the loop to feed each sample back."],["Follow the pass","Fly through tracks the tokens. Drag to take over. Change speed from 0.1\xD7 to 2\xD7. Scrub to pause and use the arrows to step."],["Read values","Tap a moving token or Values to freeze its tensor. Tap a cell for full precision. Resume picks up from that operation."],["Inspect a sample","After a pass, tap Sampled to see which interval caught the random draw. Compare weights at Output switches between trained and initial predictions."],["Show the scene","Use Hide controls in the header. The corner button brings the controls back."]],[["W A S D","Fly forward, left, back and right"],["Q  E","Descend or ascend"],["Arrows","Orbit the machine"],["Home","Return to the overview"],["R","Follow the token flight"],["Space","Pause or resume a pass or tour"],["[  ]","Step through districts, operations or tour stops"],["M","Open the flight map. Arrows select a district and brackets switch blocks."],["/","Search the entire atlas"],["T","Start or end a tour"],["I","Inspect the current tensor"],["Z","Zoom into a token, position dial or logit. At Normalization, cycle gates."],["P","Play or pause a softmax row at Attention \u2192 Scores"],["H  F","Hide or restore controls. F toggles fullscreen in the clear view."],["?","Toggle this guide"],["Esc","Close the current view"]],[["Sticks","Fly with the left stick. Orbit with the right."],["Triggers","Descend or ascend"],["X","Open the flight map. Choose a destination with the D-pad."],["A  B","Select or inspect with A. Go back with B."],["Y","Start or end a tour"],["Bumpers","Step through districts, blocks on the map or tour stops"],["D-pad","Move between tokens and channels. On Scores, choose a query and key. On Logits, choose a word and channel."],["Stick press","Open this guide from Overview. At Normalization, cycle gates."],["View","Hide or restore controls with View or Select"],["Start","Return to the overview"]]],ed=["Explore","Touch","Keys","Pad"];function Xp(n,{model:t,block:e,total:i,stages:s,visit:r,back:o,held:a}){let l=n.closest("aside"),c=document.createElement("div");c.id="guideModes",c.setAttribute("role","group"),c.setAttribute("aria-label","Guide sections");let h=document.createElement("div");h.id="guidePage",n.append(c,h);let f=(y,v,M)=>{let S=document.createElement(v);return S.textContent=M,y.append(S),S},u=(y,v,M)=>{let S=f(y,"button",v);return S.type="button",S.onclick=M,S};function d(y,v,M,S){let w=u(h,"",()=>r(y));w.dataset.flight=y,w.style.setProperty("--ink",s[v][2]),f(w,"strong",M),f(w,"span",S)}function m(){let{cfg:y,encoder:v}=t,M=e+1,S=t.tokens.length;a&&d("resume",0,"Resume playback","Continue from the paused operation."),d("ride",0,"Fly through the machine","Follow the "+S+(S===1?" token":" tokens")+" in your prompt to the next prediction."),d("tour",0,"Take the narrated tour","Visit all "+(v?25:18)+" stops. Turn on voice or follow the captions."),d("atlas",0,"Search "+i+" records","Find a topic and fly to its station."),f(h,"h3","Try a calculation \xB7 Block "+M),d("1/zoom",1,"Read an embedding","Choose Bars, Tokens or Zoom. Tap a channel to see its value."),d("2/dial",2,"Examine position",y.position==="None"?"Compare tokens with position disabled.":"Select a token to see its "+y.position+" angles."),d("3/"+M,3,"Compare the gates","Switch the input to "+y.norm+" before self-attention"+(v?", cross-attention":"")+" or the MLP."),d("scores/"+M,4,"Replay a softmax row","The four signed products feed each score. Scrub to see exp(score \u2212 max) and the inner ring of probabilities."),d("5/"+M,5,"Open the KV cache","Read a stored key or value. This block uses "+t.layers[e].store.bytes+" bytes in "+y.precision+"."),v&&d("cross/"+M,4,"Read from the encoder","Select a query to see which source keys it uses."),d("6/"+M,6,"Follow a residual","Choose a channel and check the skip value, update and sum."),d("7/"+M,7,"Trace a neuron","Tap a rose or mint rail to find a large contribution to the output."),d("8/logits",8,"Build a logit","Choose a word and channel. The 16 signed products in its column sum to the logit."),d("8",8,"Compare predictions","Change temperature and watch the probability skyline."),d("9",9,"Train the output layer","Pick a target and preview the change in loss before taking a step."),d("10/"+M,10,"Inspect quantization","Compare a stored scalar with its uncompressed value."),f(h,"p","The demo uses 16 channels and the last 16 tokens. It splits words and punctuation.")}let x=0,g=ed.map((y,v)=>{let M=u(c,y,()=>p(v));return M.dataset.mode=v,M.setAttribute("aria-controls",h.id),M.setAttribute("aria-label",["Explore","Touch and mouse","Keyboard","Gamepad"][v]),M});function p(y){if(x=y,g.forEach((v,M)=>v.setAttribute("aria-pressed",String(y===M))),h.replaceChildren(),!y)m();else{let v=f(h,"dl","");v.className=y===1?"pointerGuide":"shortcutGuide";for(let[M,S]of X4[y])f(v,"dt",M),f(v,"dd",S)}l.scrollTop=0,g[y].focus({preventScroll:!0})}p(0);function _(y){if(y==="ArrowRight"||y==="ArrowLeft")return p((x+(y==="ArrowRight"?1:-1)+ed.length)%ed.length),!0;if(y!=="ArrowUp"&&y!=="ArrowDown")return!1;let v=y==="ArrowUp"?-1:1;if(x)return l.scrollBy(0,v*Math.max(48,(l.clientHeight-105)*.76)),!0;let M=[g[0],...h.querySelectorAll("button")],S=Math.max(0,M.indexOf(document.activeElement)),w=M[Math.max(0,Math.min(M.length-1,S+v))];return w.focus({preventScroll:!0}),w===g[0]?l.scrollTop=0:w.scrollIntoView({block:"nearest"}),!0}return{key:_,pad(y){if(y(1))return o();if(y(0))return n.querySelector("button:focus")?.click();for(let[v,M]of["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].entries())y(v+12)&&_(M)}}}var pr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},S1=0,zd=1,w1=2;var Od=1,T1=2,os=3,Ds=0,Hn=1,Qn=2,zs=0,Wr=1,ci=2,Bd=3,Vd=4,E1=5,cr=100,A1=101,C1=102,R1=103,P1=104,I1=200,L1=201,D1=202,k1=203,Qc=204,tl=205,F1=206,N1=207,U1=208,z1=209,O1=210,B1=211,V1=212,H1=213,G1=214,Ll=0,Dl=1,kl=2,Xr=3,Fl=4,Nl=5,Ul=6,zl=7,Ol=0,W1=1,X1=2,Os=0,q1=1,Y1=2,K1=3,Z1=4,j1=5,J1=6,$1=7;var Hd=300,eo=301,no=302,Bl=303,Vl=304,g0=306,el=1e3,ar=1001,nl=1002,Jn=1003,Q1=1004;var x0=1005;var oi=1006,Hl=1007;var as=1008;var Wi=1009,Gd=1010,Wd=1011,ra=1012,Gl=1013,cs=1014,Xi=1015,oa=1016,Wl=1017,Xl=1018,aa=1020,Xd=35902,qd=35899,Yd=1021,Kd=1022,Si=1023,Zo=1026,ca=1027,la=1028,ql=1029,Zd=1030,Yl=1031;var Kl=1033,y0=33776,v0=33777,_0=33778,b0=33779,Zl=35840,jl=35841,Jl=35842,$l=35843,Ql=36196,th=37492,eh=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,dh=37818,fh=37819,ph=37820,mh=37821,gh=36492,xh=36494,yh=36495,vh=36283,_h=36284,bh=36285,Mh=36286;var Xa=2300,il=2301,$c=2302,Rd=2400,Pd=2401,Id=2402;var tm=3200,em=3201;var Sh=0,nm=1,Bs="",On="srgb",qr="srgb-linear",qa="linear",We="srgb";var Gr=7680;var Ld=519,im=512,sm=513,rm=514,jd=515,om=516,am=517,cm=518,lm=519,sl=35044,Gn=35048,Jd=35040;var $d="300 es",Bi=2e3,Ya=2001;var ss=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qp=1234567,Yo=Math.PI/180,jo=180/Math.PI;function Is(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Qd(n,t){return(n%t+t)%t}function q4(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Y4(n,t,e){return n!==t?(e-n)/(t-n):0}function Ha(n,t,e){return(1-e)*n+e*t}function K4(n,t,e,i){return Ha(n,t,1-Math.exp(-e*i))}function Z4(n,t=1){return t-Math.abs(Qd(n,t*2)-t)}function j4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function J4(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function $4(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Q4(n,t){return n+Math.random()*(t-n)}function t5(n){return n*(.5-Math.random())}function e5(n){n!==void 0&&(qp=n);let t=qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n5(n){return n*Yo}function i5(n){return n*jo}function s5(n){return(n&n-1)===0&&n!==0}function r5(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function o5(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function a5(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Oi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ge(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Se={DEG2RAD:Yo,RAD2DEG:jo,generateUUID:Is,clamp:Me,euclideanModulo:Qd,mapLinear:q4,inverseLerp:Y4,lerp:Ha,damp:K4,pingpong:Z4,smoothstep:j4,smootherstep:J4,randInt:$4,randFloat:Q4,randFloatSpread:t5,seededRandom:e5,degToRad:n5,radToDeg:i5,isPowerOfTwo:s5,ceilPowerOfTwo:r5,floorPowerOfTwo:o5,setQuaternionFromProperEuler:a5,normalize:Ge,denormalize:Oi},zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(f!==x||l!==u||c!==d||h!==m){let g=1-a,p=l*u+c*d+h*m+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),S=Math.atan2(M,p*_);g=Math.sin(g*S)/M,a=Math.sin(a*S)/M}let v=a*_;if(l=l*g+u*v,c=c*g+d*v,h=h*g+m*v,f=f*g+x*v,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*d-c*u,t[e+1]=l*m+h*u+c*f-a*d,t[e+2]=c*m+h*d+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nd=new N,Yp=new Pn,le=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],y=s[4],v=s[7],M=s[2],S=s[5],w=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*g+a*y+l*S,r[6]=o*p+a*v+l*w,r[1]=c*x+h*_+f*M,r[4]=c*g+h*y+f*S,r[7]=c*p+h*v+f*w,r[2]=u*x+d*_+m*M,r[5]=u*g+d*y+m*S,r[8]=u*p+d*v+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(id.makeScale(t,e)),this}rotate(t){return this.premultiply(id.makeRotation(-t)),this}translate(t,e){return this.premultiply(id.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},id=new le;function tf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hm(){let n=Ka("canvas");return n.style.display="block",n}var Kp={};function Jo(n){n in Kp||(Kp[n]=!0,console.warn(n))}function um(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Zp=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jp=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function c5(){let n={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=Ko(s.r),s.g=Ko(s.g),s.b=Ko(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Jo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qr]:{primaries:t,whitePoint:i,transfer:qa,toXYZ:Zp,fromXYZ:jp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:i,transfer:We,toXYZ:Zp,fromXYZ:jp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),n}var ke=c5();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ko(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ko,rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ko===void 0&&(ko=Ka("canvas")),ko.width=t.width,ko.height=t.height;let s=ko.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ko}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l5=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l5++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sd(s[o].image)):r.push(sd(s[o]))}else r=sd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function sd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h5=0,rd=new N,Vn=class n extends ss{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ar,s=ar,r=oi,o=as,a=Si,l=Wi,c=n.DEFAULT_ANISOTROPY,h=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h5++}),this.uuid=Is(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case el:t.x=t.x-Math.floor(t.x);break;case ar:t.x=t.x<0?0:1;break;case nl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case el:t.y=t.y-Math.floor(t.y);break;case ar:t.y=t.y<0?0:1;break;case nl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Hd;Vn.DEFAULT_ANISOTROPY=1;var Ze=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,M=(p+1)/2,S=(h+u)/4,w=(f+x)/4,E=(m+g)/4;return y>v&&y>M?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=S/i,r=w/i):v>M?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=S/s,r=E/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=w/r,s=E/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends ss{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Vn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new $o(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Za=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var de=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ni):Ni.fromBufferAttribute(r,o),Ni.applyMatrix4(t.matrixWorld),this.expandByPoint(Ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ni),Ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fa),Ec.subVectors(this.max,Fa),Fo.subVectors(t.a,Fa),No.subVectors(t.b,Fa),Uo.subVectors(t.c,Fa),er.subVectors(No,Fo),nr.subVectors(Uo,No),Or.subVectors(Fo,Uo);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Or.z,Or.y,er.z,0,-er.x,nr.z,0,-nr.x,Or.z,0,-Or.x,-er.y,er.x,0,-nr.y,nr.x,0,-Or.y,Or.x,0];return!od(e,Fo,No,Uo,Ec)||(e=[1,0,0,0,1,0,0,0,1],!od(e,Fo,No,Uo,Ec))?!1:(Ac.crossVectors(er,nr),e=[Ac.x,Ac.y,Ac.z],od(e,Fo,No,Uo,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ts=[new N,new N,new N,new N,new N,new N,new N,new N],Ni=new N,Tc=new de,Fo=new N,No=new N,Uo=new N,er=new N,nr=new N,Or=new N,Fa=new N,Ec=new N,Ac=new N,Br=new N;function od(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Br.fromArray(n,r);let a=s.x*Math.abs(Br.x)+s.y*Math.abs(Br.y)+s.z*Math.abs(Br.z),l=t.dot(Br),c=e.dot(Br),h=i.dot(Br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var u5=new de,Na=new N,ad=new N,$n=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):u5.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(ad)),this.expandByPoint(Na.copy(t.center).sub(ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Es=new N,cd=new N,Cc=new N,ir=new N,ld=new N,Rc=new N,hd=new N,ks=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Es.copy(this.origin).addScaledVector(this.direction,e),Es.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cd.copy(t).add(e).multiplyScalar(.5),Cc.copy(e).sub(t).normalize(),ir.copy(this.origin).sub(cd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cc),a=ir.dot(this.direction),l=-ir.dot(Cc),c=ir.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cd).addScaledVector(Cc,u),d}intersectSphere(t,e){Es.subVectors(t.center,this.origin);let i=Es.dot(this.direction),s=Es.dot(Es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Es)!==null}intersectTriangle(t,e,i,s,r){ld.subVectors(e,t),Rc.subVectors(i,t),hd.crossVectors(ld,Rc);let o=this.direction.dot(hd),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ir.subVectors(this.origin,t);let l=a*this.direction.dot(Rc.crossVectors(ir,Rc));if(l<0)return null;let c=a*this.direction.dot(ld.cross(ir));if(c<0||l+c>o)return null;let h=-a*ir.dot(hd);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zo.setFromMatrixColumn(t,0).length(),r=1/zo.setFromMatrixColumn(t,1).length(),o=1/zo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+m*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,m=c*h,x=c*f;e[0]=u-x*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,m=a*h,x=a*f;e[0]=l*h,e[4]=m*c-d,e[8]=u*c+x,e[1]=l*f,e[5]=x*c+u,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+m,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d5,t,f5)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),sr.crossVectors(i,si),sr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),sr.crossVectors(i,si)),sr.normalize(),Pc.crossVectors(si,sr),s[0]=sr.x,s[4]=Pc.x,s[8]=si.x,s[1]=sr.y,s[5]=Pc.y,s[9]=si.y,s[2]=sr.z,s[6]=Pc.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],y=i[7],v=i[11],M=i[15],S=s[0],w=s[4],E=s[8],b=s[12],T=s[1],A=s[5],C=s[9],R=s[13],P=s[2],L=s[6],D=s[10],z=s[14],F=s[3],O=s[7],B=s[11],X=s[15];return r[0]=o*S+a*T+l*P+c*F,r[4]=o*w+a*A+l*L+c*O,r[8]=o*E+a*C+l*D+c*B,r[12]=o*b+a*R+l*z+c*X,r[1]=h*S+f*T+u*P+d*F,r[5]=h*w+f*A+u*L+d*O,r[9]=h*E+f*C+u*D+d*B,r[13]=h*b+f*R+u*z+d*X,r[2]=m*S+x*T+g*P+p*F,r[6]=m*w+x*A+g*L+p*O,r[10]=m*E+x*C+g*D+p*B,r[14]=m*b+x*R+g*z+p*X,r[3]=_*S+y*T+v*P+M*F,r[7]=_*w+y*A+v*L+M*O,r[11]=_*E+y*C+v*D+M*B,r[15]=_*b+y*R+v*z+M*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*u+i*c*u+s*a*d-i*l*d)+x*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*f+e*a*u+s*o*f-i*o*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=f*g*c-x*u*c+x*l*d-a*g*d-f*l*p+a*u*p,y=m*u*c-h*g*c-m*l*d+o*g*d+h*l*p-o*u*p,v=h*x*c-m*f*c+m*a*d-o*x*d-h*a*p+o*f*p,M=m*f*l-h*x*l-m*a*u+o*x*u+h*a*g-o*f*g,S=e*_+i*y+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=_*w,t[1]=(x*u*r-f*g*r-x*s*d+i*g*d+f*s*p-i*u*p)*w,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*w,t[3]=(f*l*r-a*u*r-f*s*c+i*u*c+a*s*d-i*l*d)*w,t[4]=y*w,t[5]=(h*g*r-m*u*r+m*s*d-e*g*d-h*s*p+e*u*p)*w,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*w,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*w,t[8]=v*w,t[9]=(m*f*r-h*x*r-m*i*d+e*x*d+h*i*p-e*f*p)*w,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*w,t[11]=(h*a*r-o*f*r-h*i*c+e*f*c+o*i*d-e*a*d)*w,t[12]=M*w,t[13]=(h*x*s-m*f*s+m*i*u-e*x*u-h*i*g+e*f*g)*w,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*w,t[15]=(o*f*s-h*a*s+h*i*l-e*f*l-o*i*u+e*a*u)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,x=o*h,g=o*f,p=a*f,_=l*c,y=l*h,v=l*f,M=i.x,S=i.y,w=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+v)*M,s[2]=(m-y)*M,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(u+p))*S,s[6]=(g+_)*S,s[7]=0,s[8]=(m+y)*w,s[9]=(g-_)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zo.set(s[0],s[1],s[2]).length(),o=zo.set(s[4],s[5],s[6]).length(),a=zo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);let c=1/r,h=1/o,f=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,e.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ya)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Bi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ya)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zo=new N,Ui=new ge,d5=new N(0,0,0),f5=new N(1,1,1),sr=new N,Pc=new N,si=new N,Jp=new ge,$p=new Pn,vi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $p.setFromEuler(this),this.setFromQuaternion($p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},p5=0,Qp=new N,Oo=new Pn,As=new ge,Ic=new N,Ua=new N,m5=new N,g5=new Pn,t1=new N(1,0,0),e1=new N(0,1,0),n1=new N(0,0,1),i1={type:"added"},x5={type:"removed"},Bo={type:"childadded",child:null},ud={type:"childremoved",child:null},dn=class n extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p5++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new vi,i=new Pn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new le}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(t,e){return Oo.setFromAxisAngle(t,e),this.quaternion.premultiply(Oo),this}rotateX(t){return this.rotateOnAxis(t1,t)}rotateY(t){return this.rotateOnAxis(e1,t)}rotateZ(t){return this.rotateOnAxis(n1,t)}translateOnAxis(t,e){return Qp.copy(t).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t1,t)}translateY(t){return this.translateOnAxis(e1,t)}translateZ(t){return this.translateOnAxis(n1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ic.copy(t):Ic.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Ua,Ic,this.up):As.lookAt(Ic,Ua,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Oo.setFromRotationMatrix(As),this.quaternion.premultiply(Oo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i1),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x5),ud.child=t,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i1),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,t,m5),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,g5,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};dn.DEFAULT_UP=new N(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zi=new N,Cs=new N,dd=new N,Rs=new N,Vo=new N,Ho=new N,s1=new N,fd=new N,pd=new N,md=new N,gd=new Ze,xd=new Ze,yd=new Ze,Ps=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),zi.subVectors(t,e),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){zi.subVectors(s,e),Cs.subVectors(i,e),dd.subVectors(t,e);let o=zi.dot(zi),a=zi.dot(Cs),l=zi.dot(dd),c=Cs.dot(Cs),h=Cs.dot(dd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return gd.setScalar(0),xd.setScalar(0),yd.setScalar(0),gd.fromBufferAttribute(t,e),xd.fromBufferAttribute(t,i),yd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gd,r.x),o.addScaledVector(xd,r.y),o.addScaledVector(yd,r.z),o}static isFrontFacing(t,e,i,s){return zi.subVectors(i,e),Cs.subVectors(t,e),zi.cross(Cs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),zi.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Vo.subVectors(s,i),Ho.subVectors(r,i),fd.subVectors(t,i);let l=Vo.dot(fd),c=Ho.dot(fd);if(l<=0&&c<=0)return e.copy(i);pd.subVectors(t,s);let h=Vo.dot(pd),f=Ho.dot(pd);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Vo,o);md.subVectors(t,r);let d=Vo.dot(md),m=Ho.dot(md);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ho,a);let g=h*m-d*f;if(g<=0&&f-h>=0&&d-m>=0)return s1.subVectors(r,s),a=(f-h)/(f-h+(d-m)),e.copy(s).addScaledVector(s1,a);let p=1/(g+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(Vo,o).addScaledVector(Ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function vd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=Qd(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=vd(o,r,t+1/3),this.g=vd(o,r,t),this.b=vd(o,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let i=dm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return ke.workingToColorSpace(Rn.copy(this),t),Math.round(Me(Rn.r*255,0,255))*65536+Math.round(Me(Rn.g*255,0,255))*256+Math.round(Me(Rn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(Rn.copy(this),e);let i=Rn.r,s=Rn.g,r=Rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=On){ke.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,i=Rn.g,s=Rn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(rr),this.setHSL(rr.h+t,rr.s+e,rr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(rr),t.getHSL(Lc);let i=Ha(rr.h,Lc.h,e),s=Ha(rr.s,Lc.s,e),r=Ha(rr.l,Lc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new it;it.NAMES=dm;var y5=0,Hi=class extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y5++}),this.uuid=Is(),this.name="",this.type="Material",this.blending=Wr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=tl,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wr&&(i.blending=this.blending),this.side!==Ds&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qc&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ld&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=class extends Hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var hn=new N,Dc=new zt,v5=0,Tn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:v5++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sl,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Dc.fromBufferAttribute(this,e),Dc.applyMatrix3(t),this.setXY(e,Dc.x,Dc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sl&&(t.usage=this.usage),t}};var Yr=class extends Tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ja=class extends Tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var oe=class extends Tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},_5=0,yi=new ge,_d=new dn,Go=new N,ri=new de,za=new de,bn=new N,ye=class n extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_5++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tf(t)?ja:Yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Go).negate(),this.translate(Go.x,Go.y,Go.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new de);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];za.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(ri.min,za.min),ri.expandByPoint(bn),bn.addVectors(ri.max,za.max),ri.expandByPoint(bn)):(ri.expandByPoint(za.min),ri.expandByPoint(za.max))}ri.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bn.fromBufferAttribute(a,c),l&&(Go.fromBufferAttribute(t,c),bn.add(Go)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<i.count;E++)a[E]=new N,l[E]=new N;let c=new N,h=new N,f=new N,u=new zt,d=new zt,m=new zt,x=new N,g=new N;function p(E,b,T){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,T),u.fromBufferAttribute(r,E),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,T),h.sub(c),f.sub(c),d.sub(u),m.sub(u);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(A),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[E].add(x),a[b].add(x),a[T].add(x),l[E].add(g),l[b].add(g),l[T].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,b=_.length;E<b;++E){let T=_[E],A=T.start,C=T.count;for(let R=A,P=A+C;R<P;R+=3)p(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new N,v=new N,M=new N,S=new N;function w(E){M.fromBufferAttribute(s,E),S.copy(M);let b=a[E];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let A=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,A)}for(let E=0,b=_.length;E<b;++E){let T=_[E],A=T.start,C=T.count;for(let R=A,P=A+C;R<P;R+=3)w(t.getX(R+0)),w(t.getX(R+1)),w(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,f=new N;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),x=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)u[m++]=c[d++]}return new Tn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},r1=new ge,Vr=new ks,kc=new $n,o1=new N,Fc=new N,Nc=new N,Uc=new N,bd=new N,zc=new N,a1=new N,Oc=new N,ve=class extends dn{constructor(t=new ye,e=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){zc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(bd.fromBufferAttribute(f,t),o?zc.addScaledVector(bd,h):zc.addScaledVector(bd.sub(e),h))}e.add(zc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(r),Vr.copy(t.ray).recast(t.near),!(kc.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(kc,o1)===null||Vr.origin.distanceToSquared(o1)>(t.far-t.near)**2))&&(r1.copy(r).invert(),Vr.copy(t.ray).applyMatrix4(r1),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=y;v<M;v+=3){let S=a.getX(v),w=a.getX(v+1),E=a.getX(v+2);s=Bc(this,p,t,i,c,h,f,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Bc(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let g=u[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=_,M=y;v<M;v+=3){let S=v,w=v+1,E=v+2;s=Bc(this,p,t,i,c,h,f,S,w,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,y=g+1,v=g+2;s=Bc(this,o,t,i,c,h,f,_,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function b5(n,t,e,i,s,r,o,a){let l;if(t.side===Hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ds,a),l===null)return null;Oc.copy(a),Oc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oc);return c<e.near||c>e.far?null:{distance:c,point:Oc.clone(),object:n}}function Bc(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Fc),n.getVertexPosition(l,Nc),n.getVertexPosition(c,Uc);let h=b5(n,t,e,i,Fc,Nc,Uc,a1);if(h){let f=new N;Ps.getBarycoord(a1,Fc,Nc,Uc,f),s&&(h.uv=Ps.getInterpolatedAttribute(s,a,l,c,f,new zt)),r&&(h.uv1=Ps.getInterpolatedAttribute(r,a,l,c,f,new zt)),o&&(h.normal=Ps.getInterpolatedAttribute(o,a,l,c,f,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};Ps.getNormal(Fc,Nc,Uc,u.normal),h.face=u,h.barycoord=f}return h}var En=class n extends ye{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function m(x,g,p,_,y,v,M,S,w,E,b){let T=v/w,A=M/E,C=v/2,R=M/2,P=S/2,L=w+1,D=E+1,z=0,F=0,O=new N;for(let B=0;B<D;B++){let X=B*A-R;for(let rt=0;rt<L;rt++){let ot=rt*T-C;O[x]=ot*_,O[g]=X*y,O[p]=P,c.push(O.x,O.y,O.z),O[x]=0,O[g]=0,O[p]=S>0?1:-1,h.push(O.x,O.y,O.z),f.push(rt/w),f.push(1-B/E),z+=1}}for(let B=0;B<E;B++)for(let X=0;X<w;X++){let rt=u+X+L*B,ot=u+X+L*(B+1),tt=u+(X+1)+L*(B+1),st=u+(X+1)+L*B;l.push(rt,ot,st),l.push(ot,tt,st),F+=6}a.addGroup(d,F,b),d+=F,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function io(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=io(n[e]);for(let s in i)t[s]=i[s]}return t}function M5(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var fm={clone:io,merge:In},S5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends Hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S5,this.fragmentShader=w5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=io(t.uniforms),this.uniformsGroups=M5(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ja=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},or=new N,c1=new zt,l1=new zt,un=class extends Ja{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=jo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return jo*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){or.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(or.x,or.y).multiplyScalar(-t/or.z),or.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-t/or.z)}getViewSize(t,e){return this.getViewBounds(t,c1,l1),e.subVectors(l1,c1)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Wo=-90,Xo=1,cl=class extends dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Wo,Xo,t,e);s.layers=this.layers,this.add(s);let r=new un(Wo,Xo,t,e);r.layers=this.layers,this.add(r);let o=new un(Wo,Xo,t,e);o.layers=this.layers,this.add(o);let a=new un(Wo,Xo,t,e);a.layers=this.layers,this.add(a);let l=new un(Wo,Xo,t,e);l.layers=this.layers,this.add(l);let c=new un(Wo,Xo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$a=class extends Vn{constructor(t=[],e=eo,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ll=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new $a(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:io(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:zs});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=oi),new cl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Vi=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T5={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T5)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Kr=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},t0=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sl,this.updateRanges=[],this.version=0,this.uuid=Is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zn=new N,e0=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Oi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Oi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Oi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Oi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Oi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),i=Ge(i,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ea=class extends Vn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Jn,h=Jn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends Tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qo=new ge,h1=new ge,Vc=[],u1=new de,E5=new ge,Oa=new ve,Ba=new $n,lr=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,E5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new de),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),u1.copy(t.boundingBox).applyMatrix4(qo),this.boundingBox.union(u1)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,qo),Ba.copy(t.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(Ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Oa.geometry=this.geometry,Oa.material=this.material,Oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(i),t.ray.intersectsSphere(Ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qo),h1.multiplyMatrices(i,qo),Oa.matrixWorld=h1,Oa.raycast(t,Vc);for(let o=0,a=Vc.length;o<a;o++){let l=Vc[o];l.instanceId=r,l.object=this,e.push(l)}Vc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,la,Xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Md=new N,A5=new N,C5=new le,Bn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Md.subVectors(i,e).cross(A5.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Md),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||C5.getNormalMatrix(t),s=this.coplanarPoint(Md).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new $n,R5=new zt(.5,.5),Hc=new N,hr=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],y=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-m,M-_).normalize(),s[1].setComponents(c+o,d+h,p+m,M+_).normalize(),s[2].setComponents(c+a,d+f,p+x,M+y).normalize(),s[3].setComponents(c-a,d-f,p-x,M-y).normalize(),i)s[4].setComponents(l,u,g,v).normalize(),s[5].setComponents(c-l,d-u,p-g,M-v).normalize();else if(s[4].setComponents(c-l,d-u,p-g,M-v).normalize(),e===Bi)s[5].setComponents(c+l,d+u,p+g,M+v).normalize();else if(e===Ya)s[5].setComponents(l,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(t){Hr.center.set(0,0,0);let e=R5.distanceTo(t.center);return Hr.radius=.7071067811865476+e,Hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ns=class extends Hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},hl=new N,ul=new N,d1=new ge,Va=new ks,Gc=new $n,Sd=new N,f1=new N,na=class extends dn{constructor(t=new ye,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)hl.fromBufferAttribute(e,s-1),ul.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=hl.distanceTo(ul);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gc.copy(i.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,t.ray.intersectsSphere(Gc)===!1)return;d1.copy(s).invert(),Va.copy(t.ray).applyMatrix4(d1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),_=h.getX(x+1),y=Wc(this,t,Va,l,p,_,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Wc(this,t,Va,l,x,g,m-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Wc(this,t,Va,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Wc(this,t,Va,l,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wc(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(hl.fromBufferAttribute(a,s),ul.fromBufferAttribute(a,r),e.distanceSqToSegment(hl,ul,Sd,f1)>i)return;Sd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sd);if(!(c<t.near||c>t.far))return{distance:c,point:f1.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var p1=new N,m1=new N,Zr=class extends na{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)p1.fromBufferAttribute(e,s),m1.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+p1.distanceTo(m1);t.setAttribute("lineDistance",new oe(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dl=class extends Hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},g1=new ge,Dd=new ks,Xc=new $n,qc=new N,_i=class extends dn{constructor(t=new ye,e=new dl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xc.copy(i.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,t.ray.intersectsSphere(Xc)===!1)return;g1.copy(s).invert(),Dd.copy(t.ray).applyMatrix4(g1);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,x=d;m<x;m++){let g=c.getX(m);qc.fromBufferAttribute(f,g),x1(qc,g,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,x=d;m<x;m++)qc.fromBufferAttribute(f,m),x1(qc,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function x1(n,t,e,i,s,r,o){let a=Dd.distanceSqToPoint(n);if(a<e){let l=new N;Dd.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jr=class extends Vn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Jr=class extends Vn{constructor(t,e,i=cs,s,r,o,a=Jn,l=Jn,c,h=Zo,f=1){if(h!==Zo&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},n0=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var i0=class n extends ye{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,x=[],g=i/2,p=0;_(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function _(){let v=new N,M=new N,S=0,w=(e-t)/i;for(let E=0;E<=r;E++){let b=[],T=E/r,A=T*(e-t)+t;for(let C=0;C<=s;C++){let R=C/s,P=R*l+a,L=Math.sin(P),D=Math.cos(P);M.x=A*L,M.y=-T*i+g,M.z=A*D,f.push(M.x,M.y,M.z),v.set(L,w,D).normalize(),u.push(v.x,v.y,v.z),d.push(R,1-T),b.push(m++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<r;b++){let T=x[b][E],A=x[b+1][E],C=x[b+1][E+1],R=x[b][E+1];(t>0||b!==0)&&(h.push(T,A,R),S+=3),(e>0||b!==r-1)&&(h.push(A,C,R),S+=3)}c.addGroup(p,S,0),p+=S}function y(v){let M=m,S=new zt,w=new N,E=0,b=v===!0?t:e,T=v===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*T,0),u.push(0,T,0),d.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let P=C/s*l+a,L=Math.cos(P),D=Math.sin(P);w.x=b*D,w.y=g*T,w.z=b*L,f.push(w.x,w.y,w.z),u.push(0,T,0),S.x=L*.5+.5,S.y=D*.5*T+.5,d.push(S.x,S.y),m++}for(let C=0;C<s;C++){let R=M+C,P=A+C;v===!0?h.push(P,P+1,R):h.push(P+1,P,R),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fl=class n extends ye{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new N,v=new N,M=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],v),d(e[S+2],M),l(y,v,M,_)}function l(_,y,v,M){let S=M+1,w=[];for(let E=0;E<=S;E++){w[E]=[];let b=_.clone().lerp(v,E/S),T=y.clone().lerp(v,E/S),A=S-E;for(let C=0;C<=A;C++)C===0&&E===S?w[E][C]=b:w[E][C]=b.clone().lerp(T,C/A)}for(let E=0;E<S;E++)for(let b=0;b<2*(S-E)-1;b++){let T=Math.floor(b/2);b%2===0?(u(w[E][T+1]),u(w[E+1][T]),u(w[E][T])):(u(w[E][T+1]),u(w[E+1][T+1]),u(w[E+1][T]))}}function c(_){let y=new N;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let _=new N;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;o.push(v,1-M)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],M=o[_+4],S=Math.max(y,v,M),w=Math.min(y,v,M);S>.9&&w<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,y){let v=_*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function m(){let _=new N,y=new N,v=new N,M=new N,S=new zt,w=new zt,E=new zt;for(let b=0,T=0;b<r.length;b+=9,T+=6){_.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),M.copy(_).add(y).add(v).divideScalar(3);let A=g(M);x(S,T+0,_,A),x(w,T+2,y,A),x(E,T+4,v,A)}}function x(_,y,v,M){M<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Yc=new N,Kc=new N,wd=new N,Zc=new Ps,s0=class extends ye{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Yo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u={},d=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:x,b:g,c:p}=Zc;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Zc.getNormal(wd),f[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,f[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,f[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=f[_],M=f[y],S=Zc[h[_]],w=Zc[h[y]],E=`${v}_${M}`,b=`${M}_${v}`;b in u&&u[b]?(wd.dot(u[b].normal)<=r&&(d.push(S.x,S.y,S.z),d.push(w.x,w.y,w.z)),u[b]=null):E in u||(u[E]={index0:c[_],index1:c[y],normal:wd.clone()})}}for(let m in u)if(u[m]){let{index0:x,index1:g}=u[m];Yc.fromBufferAttribute(a,x),Kc.fromBufferAttribute(a,g),d.push(Yc.x,Yc.y,Yc.z),d.push(Kc.x,Kc.y,Kc.z)}this.setAttribute("position",new oe(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new zt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],o=[],a=new N,l=new ge;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Me(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Me(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},r0=class extends bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new zt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends r0{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var jc=new N,Td=new nf,Ed=new nf,Ad=new nf,ur=class extends bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(jc.subVectors(s[0],s[1]).add(s[0]),c=jc);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(jc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=jc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Td.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,g),Ed.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,g),Ad.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ed.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ad.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Td.calc(l),Ed.calc(l),Ad.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function y1(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function P5(n,t){let e=1-n;return e*e*t}function I5(n,t){return 2*(1-n)*n*t}function L5(n,t){return n*n*t}function Ga(n,t,e,i){return P5(n,t)+I5(n,e)+L5(n,i)}function D5(n,t){let e=1-n;return e*e*e*t}function k5(n,t){let e=1-n;return 3*e*e*n*t}function F5(n,t){return 3*(1-n)*n*n*t}function N5(n,t){return n*n*n*t}function Wa(n,t,e,i,s){return D5(n,t)+k5(n,e)+F5(n,i)+N5(n,s)}var ml=class extends bi{constructor(t=new zt,e=new zt,i=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Us=class extends bi{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Wa(t,s.x,r.x,o.x,a.x),Wa(t,s.y,r.y,o.y,a.y),Wa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends bi{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends bi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends bi{constructor(t=new zt,e=new zt,i=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new zt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ga(t,s.x,r.x,o.x),Ga(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends bi{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ga(t,s.x,r.x,o.x),Ga(t,s.y,r.y,o.y),Ga(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(y1(a,l.x,c.x,h.x,f.x),y1(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},U5=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:ur,CubicBezierCurve:ml,CubicBezierCurve3:Us,EllipseCurve:r0,LineCurve:gl,LineCurve3:xl,QuadraticBezierCurve:yl,QuadraticBezierCurve3:$r,SplineCurve:vl});var ia=class n extends fl{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Mi=class n extends ye{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*u-o;for(let y=0;y<c;y++){let v=y*f-r;m.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let y=_+c*p,v=_+c*(p+1),M=_+1+c*(p+1),S=_+1+c*p;d.push(y,v,S),d.push(v,M,S)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(x,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},o0=class n extends ye{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new N,m=new zt;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){let p=r+g/i*o;d.x=f*Math.cos(p),d.y=f*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){let g=x*(i+1);for(let p=0;p<i;p++){let _=p+g,y=_,v=_+i+1,M=_+i+2,S=_+1;a.push(y,v,S),a.push(v,M,S)}}this.setIndex(a),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var a0=class n extends ye{constructor(t=new $r(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new zt,h=new N,f=[],u=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),_(),p()}function g(y){h=t.getPointAt(y/e,h);let v=o.normals[y],M=o.binormals[y];for(let S=0;S<=s;S++){let w=S/s*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);l.x=b*v.x+E*M.x,l.y=b*v.y+E*M.y,l.z=b*v.z+E*M.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){let M=(s+1)*(y-1)+(v-1),S=(s+1)*y+(v-1),w=(s+1)*y+v,E=(s+1)*(y-1)+v;m.push(M,S,E),m.push(S,w,E)}}function _(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new U5[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var c0=class extends Hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qr=class extends Hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new it(16777215),this.specular=new it(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _l=class extends Hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function z5(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var to=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends to{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rd,endingEnd:Rd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pd:r=t,a=2*e-i;break;case Id:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:o=t,l=2*i-e;break;case Id:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-u*g+2*u*x-u*m,_=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+_*o[c+M]+y*o[l+M]+v*o[f+M];return r}},Sl=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},wl=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ai=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jc(e,this.TimeBufferType),this.values=Jc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Jc(t.times,Array),values:Jc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Xa:e=this.InterpolantFactoryMethodDiscrete;break;case il:e=this.InterpolantFactoryMethodLinear;break;case $c:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&z5(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$c,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let x=e[f+m];if(x!==e[u+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=il;var dr=class extends ai{constructor(t,e,i){super(t,e,i)}};dr.prototype.ValueTypeName="bool";dr.prototype.ValueBufferType=Array;dr.prototype.DefaultInterpolation=Xa;dr.prototype.InterpolantFactoryMethodLinear=void 0;dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="color";var El=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Al=class extends to{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},l0=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};l0.prototype.ValueTypeName="quaternion";l0.prototype.InterpolantFactoryMethodSmooth=void 0;var fr=class extends ai{constructor(t,e,i){super(t,e,i)}};fr.prototype.ValueTypeName="string";fr.prototype.ValueBufferType=Array;fr.prototype.DefaultInterpolation=Xa;fr.prototype.InterpolantFactoryMethodLinear=void 0;fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends ai{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="vector";var Rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pm=new Rl,Pl=class{constructor(t){this.manager=t!==void 0?t:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var h0=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new it(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},u0=class extends h0{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cd=new ge,v1=new N,_1=new N,kd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hr,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;v1.setFromMatrixPosition(t.matrixWorld),e.position.copy(v1),_1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_1),e.updateMatrixWorld(),Cd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cd,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var d0=class extends Ja{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fd=class extends kd{constructor(){super(new d0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sa=class extends h0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var f0=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Il=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var sf="\\[\\]\\.:\\/",O5=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",B5="[^"+sf.replace("\\.","")+"]",V5=/((?:WC+[\/:])*)/.source.replace("WC",rf),H5=/(WCOD+)?/.source.replace("WCOD",B5),G5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),W5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),X5=new RegExp("^"+V5+H5+G5+W5+"$"),q5=["material","materials","bones","map"],Nd=class{constructor(t,e,i){let s=i||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},nn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O5,"")}static parseTrackName(t){let e=X5.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);q5.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Nd;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w9=new Float32Array(1);var b1=new ge,p0=class{constructor(t,e,i=0,s=1/0){this.ray=new ks(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Qo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return b1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(b1),this}intersectObject(t,e=!0,i=[]){return Ud(t,this,i,e),i.sort(M1),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ud(t[s],this,i,e);return i.sort(M1),i}};function M1(n,t){return n.distance-t.distance}function Ud(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ud(r[o],t,e,!0)}}var Gi=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var m0=class extends ss{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function of(n,t,e,i){let s=Y5(i);switch(e){case Yd:return n*t;case la:return n*t/s.components*s.byteLength;case ql:return n*t/s.components*s.byteLength;case Zd:return n*t*2/s.components*s.byteLength;case Yl:return n*t*2/s.components*s.byteLength;case Kd:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case y0:case v0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _0:case b0:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jl:case $l:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case Jl:return Math.max(n,8)*Math.max(t,8)/2;case Ql:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gh:case xh:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vh:case _h:return Math.ceil(n/4)*Math.ceil(t/4)*8;case bh:case Mh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y5(n){switch(n){case Wi:case Gd:return{byteLength:1,components:1};case ra:case Wd:case oa:return{byteLength:2,components:1};case Wl:case Xl:return{byteLength:2,components:4};case cs:case Gl:case Xi:return{byteLength:4,components:1};case Xd:case qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Z5(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],x=f[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let x=f[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var j5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J5=`#ifdef USE_ALPHAHASH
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
#endif`,$5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ex=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nx=`#ifdef USE_AOMAP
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
#endif`,ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ox=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vx=`#define PI 3.141592653589793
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
} // validated`,_x=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bx=`vec3 transformedNormal = objectNormal;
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
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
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
}`,zx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vx=`uniform bool receiveShadow;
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
#endif`,Hx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yx=`PhysicalMaterial material;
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
#endif`,Kx=`struct PhysicalMaterial {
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
}`,Zx=`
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
#endif`,jx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e6=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n6=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i6=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s6=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r6=`#if defined( USE_POINTS_UV )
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
#endif`,o6=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a6=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c6=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l6=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,h6=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u6=`#ifdef USE_MORPHTARGETS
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
#endif`,d6=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f6=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p6=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y6=`#ifdef USE_NORMALMAP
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
#endif`,v6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k6=`float getShadowMask() {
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
}`,F6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N6=`#ifdef USE_SKINNING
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
#endif`,U6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z6=`#ifdef USE_SKINNING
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
#endif`,O6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G6=`#ifdef USE_TRANSMISSION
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
#endif`,W6=`#ifdef USE_TRANSMISSION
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
#endif`,X6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j6=`uniform sampler2D t2D;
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
}`,J6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$6=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ey=`#include <common>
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
}`,ny=`#if DEPTH_PACKING == 3200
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
}`,iy=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,uy=`#define LAMBERT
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
}`,dy=`#define LAMBERT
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
}`,fy=`#define MATCAP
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
}`,py=`#define MATCAP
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
}`,my=`#define NORMAL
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
}`,gy=`#define NORMAL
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
}`,xy=`#define PHONG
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
}`,yy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,by=`#define TOON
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
}`,My=`#define TOON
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
}`,Sy=`uniform float size;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ey=`uniform vec3 color;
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
}`,Ay=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:j5,alphahash_pars_fragment:J5,alphamap_fragment:$5,alphamap_pars_fragment:Q5,alphatest_fragment:tx,alphatest_pars_fragment:ex,aomap_fragment:nx,aomap_pars_fragment:ix,batching_pars_vertex:sx,batching_vertex:rx,begin_vertex:ox,beginnormal_vertex:ax,bsdfs:cx,iridescence_fragment:lx,bumpmap_pars_fragment:hx,clipping_planes_fragment:ux,clipping_planes_pars_fragment:dx,clipping_planes_pars_vertex:fx,clipping_planes_vertex:px,color_fragment:mx,color_pars_fragment:gx,color_pars_vertex:xx,color_vertex:yx,common:vx,cube_uv_reflection_fragment:_x,defaultnormal_vertex:bx,displacementmap_pars_vertex:Mx,displacementmap_vertex:Sx,emissivemap_fragment:wx,emissivemap_pars_fragment:Tx,colorspace_fragment:Ex,colorspace_pars_fragment:Ax,envmap_fragment:Cx,envmap_common_pars_fragment:Rx,envmap_pars_fragment:Px,envmap_pars_vertex:Ix,envmap_physical_pars_fragment:Hx,envmap_vertex:Lx,fog_vertex:Dx,fog_pars_vertex:kx,fog_fragment:Fx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:zx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:Vx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Wx,lights_phong_fragment:Xx,lights_phong_pars_fragment:qx,lights_physical_fragment:Yx,lights_physical_pars_fragment:Kx,lights_fragment_begin:Zx,lights_fragment_maps:jx,lights_fragment_end:Jx,logdepthbuf_fragment:$x,logdepthbuf_pars_fragment:Qx,logdepthbuf_pars_vertex:t6,logdepthbuf_vertex:e6,map_fragment:n6,map_pars_fragment:i6,map_particle_fragment:s6,map_particle_pars_fragment:r6,metalnessmap_fragment:o6,metalnessmap_pars_fragment:a6,morphinstance_vertex:c6,morphcolor_vertex:l6,morphnormal_vertex:h6,morphtarget_pars_vertex:u6,morphtarget_vertex:d6,normal_fragment_begin:f6,normal_fragment_maps:p6,normal_pars_fragment:m6,normal_pars_vertex:g6,normal_vertex:x6,normalmap_pars_fragment:y6,clearcoat_normal_fragment_begin:v6,clearcoat_normal_fragment_maps:_6,clearcoat_pars_fragment:b6,iridescence_pars_fragment:M6,opaque_fragment:S6,packing:w6,premultiplied_alpha_fragment:T6,project_vertex:E6,dithering_fragment:A6,dithering_pars_fragment:C6,roughnessmap_fragment:R6,roughnessmap_pars_fragment:P6,shadowmap_pars_fragment:I6,shadowmap_pars_vertex:L6,shadowmap_vertex:D6,shadowmask_pars_fragment:k6,skinbase_vertex:F6,skinning_pars_vertex:N6,skinning_vertex:U6,skinnormal_vertex:z6,specularmap_fragment:O6,specularmap_pars_fragment:B6,tonemapping_fragment:V6,tonemapping_pars_fragment:H6,transmission_fragment:G6,transmission_pars_fragment:W6,uv_pars_fragment:X6,uv_pars_vertex:q6,uv_vertex:Y6,worldpos_vertex:K6,background_vert:Z6,background_frag:j6,backgroundCube_vert:J6,backgroundCube_frag:$6,cube_vert:Q6,cube_frag:ty,depth_vert:ey,depth_frag:ny,distanceRGBA_vert:iy,distanceRGBA_frag:sy,equirect_vert:ry,equirect_frag:oy,linedashed_vert:ay,linedashed_frag:cy,meshbasic_vert:ly,meshbasic_frag:hy,meshlambert_vert:uy,meshlambert_frag:dy,meshmatcap_vert:fy,meshmatcap_frag:py,meshnormal_vert:my,meshnormal_frag:gy,meshphong_vert:xy,meshphong_frag:yy,meshphysical_vert:vy,meshphysical_frag:_y,meshtoon_vert:by,meshtoon_frag:My,points_vert:Sy,points_frag:wy,shadow_vert:Ty,shadow_frag:Ey,sprite_vert:Ay,sprite_frag:Cy},Bt={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},ls={basic:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new it(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:In([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:In([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:In([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new it(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:In([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:In([Bt.points,Bt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:In([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:In([Bt.common,Bt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:In([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:In([Bt.sprite,Bt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:In([Bt.common,Bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:In([Bt.lights,Bt.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};ls.physical={uniforms:In([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var wh={r:0,b:0,g:0},so=new vi,Ry=new ge;function Py(n,t,e,i,s,r,o){let a=new it(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,M=m(y);M===null?p(a,l):M&&M.isColor&&(p(M,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,v){let M=m(v);M&&(M.isCubeTexture||M.mapping===g0)?(h===void 0&&(h=new ve(new En(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:io(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),so.copy(v.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(so)),h.material.toneMapped=ke.getTransfer(M.colorSpace)!==We,(f!==M||u!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ve(new Mi(2,2),new fe({name:"BackgroundMaterial",uniforms:io(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ke.getTransfer(M.colorSpace)!==We,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(wh,ef(n)),i.buffers.color.setClear(wh.r,wh.g,wh.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:_}}function Iy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(T,A,C,R,P){let L=!1,D=f(R,C,A);r!==D&&(r=D,c(r.object)),L=d(T,R,C,P),L&&m(T,R,C,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(T,A,C,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function f(T,A,C){let R=C.wireframe===!0,P=i[T.id];P===void 0&&(P={},i[T.id]=P);let L=P[A.id];L===void 0&&(L={},P[A.id]=L);let D=L[R];return D===void 0&&(D=u(l()),L[R]=D),D}function u(T){let A=[],C=[],R=[];for(let P=0;P<e;P++)A[P]=0,C[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:R,object:T,attributes:{},index:null}}function d(T,A,C,R){let P=r.attributes,L=A.attributes,D=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let B=P[F],X=L[F];if(X===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(X=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(X=T.instanceColor)),B===void 0||B.attribute!==X||X&&B.data!==X.data)return!0;D++}return r.attributesNum!==D||r.index!==R}function m(T,A,C,R){let P={},L=A.attributes,D=0,z=C.getAttributes();for(let F in z)if(z[F].location>=0){let B=L[F];B===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(B=T.instanceColor));let X={};X.attribute=B,B&&B.data&&(X.data=B.data),P[F]=X,D++}r.attributes=P,r.attributesNum=D,r.index=R}function x(){let T=r.newAttributes;for(let A=0,C=T.length;A<C;A++)T[A]=0}function g(T){p(T,0)}function p(T,A){let C=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;C[T]=1,R[T]===0&&(n.enableVertexAttribArray(T),R[T]=1),P[T]!==A&&(n.vertexAttribDivisor(T,A),P[T]=A)}function _(){let T=r.newAttributes,A=r.enabledAttributes;for(let C=0,R=A.length;C<R;C++)A[C]!==T[C]&&(n.disableVertexAttribArray(C),A[C]=0)}function y(T,A,C,R,P,L,D){D===!0?n.vertexAttribIPointer(T,A,C,P,L):n.vertexAttribPointer(T,A,C,R,P,L)}function v(T,A,C,R){x();let P=R.attributes,L=C.getAttributes(),D=A.defaultAttributeValues;for(let z in L){let F=L[z];if(F.location>=0){let O=P[z];if(O===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let B=O.normalized,X=O.itemSize,rt=t.get(O);if(rt===void 0)continue;let ot=rt.buffer,tt=rt.type,st=rt.bytesPerElement,q=tt===n.INT||tt===n.UNSIGNED_INT||O.gpuType===Gl;if(O.isInterleavedBufferAttribute){let G=O.data,$=G.stride,gt=O.offset;if(G.isInstancedInterleavedBuffer){for(let dt=0;dt<F.locationSize;dt++)p(F.location+dt,G.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let dt=0;dt<F.locationSize;dt++)g(F.location+dt);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let dt=0;dt<F.locationSize;dt++)y(F.location+dt,X/F.locationSize,tt,B,$*st,(gt+X/F.locationSize*dt)*st,q)}else{if(O.isInstancedBufferAttribute){for(let G=0;G<F.locationSize;G++)p(F.location+G,O.meshPerAttribute);T.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let G=0;G<F.locationSize;G++)g(F.location+G);n.bindBuffer(n.ARRAY_BUFFER,ot);for(let G=0;G<F.locationSize;G++)y(F.location+G,X/F.locationSize,tt,B,X*st,X/F.locationSize*G*st,q)}}else if(D!==void 0){let B=D[z];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(F.location,B);break;case 3:n.vertexAttrib3fv(F.location,B);break;case 4:n.vertexAttrib4fv(F.location,B);break;default:n.vertexAttrib1fv(F.location,B)}}}}_()}function M(){E();for(let T in i){let A=i[T];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[T]}}function S(T){if(i[T.id]===void 0)return;let A=i[T.id];for(let C in A){let R=A[C];for(let P in R)h(R[P].object),delete R[P];delete A[C]}delete i[T.id]}function w(T){for(let A in i){let C=i[A];if(C[T.id]===void 0)continue;let R=C[T.id];for(let P in R)h(R[P].object),delete R[P];delete C[T.id]}}function E(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Ly(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let d=0;for(let m=0;m<f;m++)d+=h[m];e.update(d,i,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Si&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===oa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Wi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Xi&&!E)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function ky(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Bn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,y=_*4,v=p.clippingState||null;l.value=v,v=h(m,u,y,d);for(let M=0;M!==y;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=d;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Fy(n){let t=new WeakMap;function e(o,a){return a===Bl?o.mapping=eo:a===Vl&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Bl||a===Vl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ll(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ua=4,mm=[.125,.215,.35,.446,.526,.582],ao=20,af=new d0,gm=new it,cf=null,lf=0,hf=0,uf=!1,oo=(1+Math.sqrt(5))/2,ha=1/oo,xm=[new N(-oo,ha,0),new N(oo,ha,0),new N(-ha,0,oo),new N(ha,0,oo),new N(0,oo,-ha),new N(0,oo,ha),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Ny=new N,Ah=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=Ny}=r;cf=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(cf,lf,hf),this._renderer.xr.enabled=uf,t.scissorTest=!1,Th(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===eo||t.mapping===no?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),cf=this._renderer.getRenderTarget(),lf=this._renderer.getActiveCubeFace(),hf=this._renderer.getActiveMipmapLevel(),uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:oi,minFilter:oi,generateMipmaps:!1,type:oa,format:Si,colorSpace:qr,depthBuffer:!1},s=ym(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ym(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uy(r)),this._blurMaterial=zy(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,af)}_sceneToCubeUV(t,e,i,s,r){let l=new un(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(gm),f.toneMapping=Os,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new rs({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),g=new ve(new En,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(gm),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let M=this._cubeSize;Th(s,v*M,y>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===eo||t.mapping===no;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ve(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Th(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,af)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xm[(s-r-1)%xm.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ve(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ao-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ao;g>ao&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ao}`);let p=[],_=0;for(let w=0;w<ao;++w){let E=w/x,b=Math.exp(-E*E/2);p.push(b),w===0?_+=b:w<g&&(_+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/_;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[s],M=3*v*(s>y-ua?s-y+ua:0),S=4*(this._cubeSize-v);Th(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(f,af)}};function Uy(n){let t=[],e=[],i=[],s=n,r=n-ua+1+mm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ua?l=mm[o-n+ua-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),y=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,E=S>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];_.set(b,x*m*S),y.set(u,g*m*S);let T=[S,S,S,S,S,S];v.set(T,p*m*S)}let M=new ye;M.setAttribute("position",new Tn(_,x)),M.setAttribute("uv",new Tn(y,g)),M.setAttribute("faceIndex",new Tn(v,p)),t.push(M),s>ua&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ym(n,t,e){let i=new Mn(n,t,e);return i.texture.mapping=g0,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Th(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function zy(n,t,e){let i=new Float32Array(ao),s=new N(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:ao,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bf(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function vm(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bf(),fragmentShader:`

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
		`,blending:zs,depthTest:!1,depthWrite:!1})}function _m(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zs,depthTest:!1,depthWrite:!1})}function bf(){return`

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
	`}function Oy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Bl||l===Vl,h=l===eo||l===no;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ah(n)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Ah(n)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function By(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Jo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vy(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],n.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,m=f.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],S=_[y+1],w=_[y+2];u.push(M,S,S,w,w,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,S=y+1,w=y+2;u.push(M,S,S,w,w,M)}}else return;let g=new(tf(u)?ja:Yr)(u,1);g.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Hy(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function c(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function h(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Wy(n,t,e){let i=new WeakMap,s=new Ze;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*f),w=new Za(S,v,M,f);w.type=Xi,w.needsUpdate=!0;let E=y*4;for(let T=0;T<f;T++){let A=g[T],C=p[T],R=_[T],P=v*M*4*T;for(let L=0;L<A.count;L++){let D=L*E;d===!0&&(s.fromBufferAttribute(A,L),S[P+D+0]=s.x,S[P+D+1]=s.y,S[P+D+2]=s.z,S[P+D+3]=0),m===!0&&(s.fromBufferAttribute(C,L),S[P+D+4]=s.x,S[P+D+5]=s.y,S[P+D+6]=s.z,S[P+D+7]=0),x===!0&&(s.fromBufferAttribute(R,L),S[P+D+8]=s.x,S[P+D+9]=s.y,S[P+D+10]=s.z,S[P+D+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new zt(v,M)},i.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Xy(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Om=new Vn,bm=new Jr(1,1),Bm=new Za,Vm=new al,Hm=new $a,Mm=[],Sm=[],wm=new Float32Array(16),Tm=new Float32Array(9),Em=new Float32Array(4);function fa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Mm[s];if(r===void 0&&(r=new Float32Array(s),Mm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function gn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rh(n,t){let e=Sm[t];e===void 0&&(e=new Int32Array(t),Sm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function qy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2fv(this.addr,t),xn(e,t)}}function Ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;n.uniform3fv(this.addr,t),xn(e,t)}}function Zy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4fv(this.addr,t),xn(e,t)}}function jy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),xn(e,i)}}function Jy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;Tm.set(i),n.uniformMatrix3fv(this.addr,!1,Tm),xn(e,i)}}function $y(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(gn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,i))return;wm.set(i),n.uniformMatrix4fv(this.addr,!1,wm),xn(e,i)}}function Qy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2iv(this.addr,t),xn(e,t)}}function ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3iv(this.addr,t),xn(e,t)}}function nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4iv(this.addr,t),xn(e,t)}}function iv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;n.uniform2uiv(this.addr,t),xn(e,t)}}function rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;n.uniform3uiv(this.addr,t),xn(e,t)}}function ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;n.uniform4uiv(this.addr,t),xn(e,t)}}function av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(bm.compareFunction=jd,r=bm):r=Om,e.setTexture2D(t||r,s)}function cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vm,s)}function lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hm,s)}function hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bm,s)}function uv(n){switch(n){case 5126:return qy;case 35664:return Yy;case 35665:return Ky;case 35666:return Zy;case 35674:return jy;case 35675:return Jy;case 35676:return $y;case 5124:case 35670:return Qy;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return hv}}function dv(n,t){n.uniform1fv(this.addr,t)}function fv(n,t){let e=fa(t,this.size,2);n.uniform2fv(this.addr,e)}function pv(n,t){let e=fa(t,this.size,3);n.uniform3fv(this.addr,e)}function mv(n,t){let e=fa(t,this.size,4);n.uniform4fv(this.addr,e)}function gv(n,t){let e=fa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function xv(n,t){let e=fa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function yv(n,t){let e=fa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vv(n,t){n.uniform1iv(this.addr,t)}function _v(n,t){n.uniform2iv(this.addr,t)}function bv(n,t){n.uniform3iv(this.addr,t)}function Mv(n,t){n.uniform4iv(this.addr,t)}function Sv(n,t){n.uniform1uiv(this.addr,t)}function wv(n,t){n.uniform2uiv(this.addr,t)}function Tv(n,t){n.uniform3uiv(this.addr,t)}function Ev(n,t){n.uniform4uiv(this.addr,t)}function Av(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Om,r[o])}function Cv(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vm,r[o])}function Rv(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hm,r[o])}function Pv(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);gn(i,r)||(n.uniform1iv(this.addr,r),xn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Bm,r[o])}function Iv(n){switch(n){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return xv;case 35676:return yv;case 5124:case 35670:return vv;case 35667:case 35671:return _v;case 35668:case 35672:return bv;case 35669:case 35673:return Mv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Pv}}var ff=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=uv(e.type)}},pf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},mf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},df=/(\w+)(\])?(\[|\.)?/g;function Am(n,t){n.seq.push(t),n.map[t.id]=t}function Lv(n,t,e){let i=n.name,s=i.length;for(df.lastIndex=0;;){let r=df.exec(i),o=df.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Am(e,c===void 0?new ff(a,n,t):new pf(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new mf(a),Am(e,f)),e=f}}}var da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Lv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Dv=37297,kv=0;function Fv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rm=new le;function Nv(n){ke._getMatrix(Rm,ke.workingColorSpace,n);let t=`mat3( ${Rm.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case qa:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Pm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Fv(n.getShaderSource(t),a)}else return r}function Uv(n,t){let e=Nv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zv(n,t){let e;switch(t){case q1:e="Linear";break;case Y1:e="Reinhard";break;case K1:e="Cineon";break;case Z1:e="ACESFilmic";break;case J1:e="AgX";break;case $1:e="Neutral";break;case j1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eh=new N;function Ov(){ke.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),t=Eh.y.toFixed(4),e=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(M0).join(`
`)}function Vv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function M0(n){return n!==""}function Im(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gf(n){return n.replace(Gv,Xv)}var Wv=new Map;function Xv(n,t){let e=we[t];if(e===void 0){let i=Wv.get(t);if(i!==void 0)e=we[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gf(e)}var qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dm(n){return n.replace(qv,Yv)}function Yv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function km(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Kv(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Od?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===T1?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===os&&(t="SHADOWMAP_TYPE_VSM"),t}function Zv(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case eo:case no:t="ENVMAP_TYPE_CUBE";break;case g0:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jv(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===no&&(t="ENVMAP_MODE_REFRACTION"),t}function Jv(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ol:t="ENVMAP_BLENDING_MULTIPLY";break;case W1:t="ENVMAP_BLENDING_MIX";break;case X1:t="ENVMAP_BLENDING_ADD";break}return t}function $v(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Qv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Kv(e),c=Zv(e),h=jv(e),f=Jv(e),u=$v(e),d=Bv(e),m=Vv(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(M0).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(M0).join(`
`),p.length>0&&(p+=`
`)):(g=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(M0).join(`
`),p=[km(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Os?"#define TONE_MAPPING":"",e.toneMapping!==Os?we.tonemapping_pars_fragment:"",e.toneMapping!==Os?zv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Uv("linearToOutputTexel",e.outputColorSpace),Ov(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(M0).join(`
`)),o=gf(o),o=Im(o,e),o=Lm(o,e),a=gf(a),a=Im(a,e),a=Lm(a,e),o=Dm(o),a=Dm(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$d?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$d?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,v=_+p+a,M=Cm(s,s.VERTEX_SHADER,y),S=Cm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",R=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(S)||"",L=C.trim(),D=R.trim(),z=P.trim(),F=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let B=Pm(s,M,"vertex"),X=Pm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+B+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||z==="")&&(O=!1);O&&(A.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(M),s.deleteShader(S),E=new da(s,x),b=Hv(s,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,Dv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var t8=0,xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yf(t),e.set(t,i)),i}},yf=class{constructor(t){this.id=t8++,this.code=t,this.usedTimes=0}};function e8(n,t,e,i,s,r,o){let a=new Qo,l=new xf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,T,A,C,R){let P=C.fog,L=R.geometry,D=b.isMeshStandardMaterial?C.environment:null,z=(b.isMeshStandardMaterial?e:t).get(b.envMap||D),F=z&&z.mapping===g0?z.image.height:null,O=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let B=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,X=B!==void 0?B.length:0,rt=0;L.morphAttributes.position!==void 0&&(rt=1),L.morphAttributes.normal!==void 0&&(rt=2),L.morphAttributes.color!==void 0&&(rt=3);let ot,tt,st,q;if(O){let Fe=ls[O];ot=Fe.vertexShader,tt=Fe.fragmentShader}else ot=b.vertexShader,tt=b.fragmentShader,l.update(b),st=l.getVertexShaderID(b),q=l.getFragmentShaderID(b);let G=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),gt=R.isInstancedMesh===!0,dt=R.isBatchedMesh===!0,Mt=!!b.map,Ft=!!b.matcap,V=!!z,Xt=!!b.aoMap,bt=!!b.lightMap,qt=!!b.bumpMap,wt=!!b.normalMap,Ut=!!b.displacementMap,pt=!!b.emissiveMap,Nt=!!b.metalnessMap,Pe=!!b.roughnessMap,Q=b.anisotropy>0,k=b.clearcoat>0,I=b.dispersion>0,W=b.iridescence>0,j=b.sheen>0,at=b.transmission>0,nt=Q&&!!b.anisotropyMap,It=k&&!!b.clearcoatMap,ut=k&&!!b.clearcoatNormalMap,Ot=k&&!!b.clearcoatRoughnessMap,Lt=W&&!!b.iridescenceMap,ft=W&&!!b.iridescenceThicknessMap,xt=j&&!!b.sheenColorMap,Qt=j&&!!b.sheenRoughnessMap,Yt=!!b.specularMap,At=!!b.specularColorMap,ee=!!b.specularIntensityMap,Y=at&&!!b.transmissionMap,yt=at&&!!b.thicknessMap,Pt=!!b.gradientMap,Et=!!b.alphaMap,vt=b.alphaTest>0,ht=!!b.alphaHash,Kt=!!b.extensions,ce=Os;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ce=n.toneMapping);let Be={shaderID:O,shaderType:b.type,shaderName:b.name,vertexShader:ot,fragmentShader:tt,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:dt,batchingColor:dt&&R._colorsTexture!==null,instancing:gt,instancingColor:gt&&R.instanceColor!==null,instancingMorph:gt&&R.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:qr,alphaToCoverage:!!b.alphaToCoverage,map:Mt,matcap:Ft,envMap:V,envMapMode:V&&z.mapping,envMapCubeUVHeight:F,aoMap:Xt,lightMap:bt,bumpMap:qt,normalMap:wt,displacementMap:u&&Ut,emissiveMap:pt,normalMapObjectSpace:wt&&b.normalMapType===nm,normalMapTangentSpace:wt&&b.normalMapType===Sh,metalnessMap:Nt,roughnessMap:Pe,anisotropy:Q,anisotropyMap:nt,clearcoat:k,clearcoatMap:It,clearcoatNormalMap:ut,clearcoatRoughnessMap:Ot,dispersion:I,iridescence:W,iridescenceMap:Lt,iridescenceThicknessMap:ft,sheen:j,sheenColorMap:xt,sheenRoughnessMap:Qt,specularMap:Yt,specularColorMap:At,specularIntensityMap:ee,transmission:at,transmissionMap:Y,thicknessMap:yt,gradientMap:Pt,opaque:b.transparent===!1&&b.blending===Wr&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:vt,alphaHash:ht,combine:b.combine,mapUv:Mt&&x(b.map.channel),aoMapUv:Xt&&x(b.aoMap.channel),lightMapUv:bt&&x(b.lightMap.channel),bumpMapUv:qt&&x(b.bumpMap.channel),normalMapUv:wt&&x(b.normalMap.channel),displacementMapUv:Ut&&x(b.displacementMap.channel),emissiveMapUv:pt&&x(b.emissiveMap.channel),metalnessMapUv:Nt&&x(b.metalnessMap.channel),roughnessMapUv:Pe&&x(b.roughnessMap.channel),anisotropyMapUv:nt&&x(b.anisotropyMap.channel),clearcoatMapUv:It&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ot&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&x(b.sheenRoughnessMap.channel),specularMapUv:Yt&&x(b.specularMap.channel),specularColorMapUv:At&&x(b.specularColorMap.channel),specularIntensityMapUv:ee&&x(b.specularIntensityMap.channel),transmissionMapUv:Y&&x(b.transmissionMap.channel),thicknessMapUv:yt&&x(b.thicknessMap.channel),alphaMapUv:Et&&x(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(wt||Q),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Mt||Et),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:$,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Mt&&b.map.isVideoTexture===!0&&ke.getTransfer(b.map.colorSpace)===We,decodeVideoTextureEmissive:pt&&b.emissiveMap.isVideoTexture===!0&&ke.getTransfer(b.emissiveMap.colorSpace)===We,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qn,flipSided:b.side===Hn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Kt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&b.extensions.multiDraw===!0||dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function p(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)T.push(A),T.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(_(T,b),y(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function _(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function y(b,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let T=m[b.type],A;if(T){let C=ls[T];A=fm.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,T){let A;for(let C=0,R=h.length;C<R;C++){let P=h[C];if(P.cacheKey===T){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Qv(n,T,b,r),h.push(A)),A}function S(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:w,programs:h,dispose:E}}function n8(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function i8(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Nm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,m,x,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:x,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=x,p.group=g),t++,p}function a(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,x,g){let p=o(f,u,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,u){e.length>1&&e.sort(f||i8),i.length>1&&i.sort(u||Fm),s.length>1&&s.sort(u||Fm)}function h(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function s8(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Nm,n.set(i,[o])):s>=r.length?(o=new Nm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function r8(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new it};break;case"SpotLight":e={position:new N,direction:new N,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new it,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new it,groundColor:new it};break;case"RectAreaLight":e={color:new it,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function o8(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var a8=0;function c8(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function l8(n){let t=new r8,e=o8(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let s=new N,r=new ge,o=new ge;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,y=0,v=0,M=0,S=0,w=0;c.sort(c8);for(let b=0,T=c.length;b<T;b++){let A=c[b],C=A.color,R=A.intensity,P=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*R,f+=C.g*R,u+=C.b*R;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],R);w++}else if(A.isDirectionalLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,F=e.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.directionalShadow[d]=F,i.directionalShadowMap[d]=L,i.directionalShadowMatrix[d]=A.shadow.matrix,_++}i.directional[d]=D,d++}else if(A.isSpotLight){let D=t.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(C).multiplyScalar(R),D.distance=P,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[x]=D;let z=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,z.updateMatrices(A),A.castShadow&&S++),i.spotLightMatrix[x]=z.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=L,v++}x++}else if(A.isRectAreaLight){let D=t.get(A);D.color.copy(C).multiplyScalar(R),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[g]=D,g++}else if(A.isPointLight){let D=t.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let z=A.shadow,F=e.get(A);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,i.pointShadow[m]=F,i.pointShadowMap[m]=L,i.pointShadowMatrix[m]=A.shadow.matrix,y++}i.point[m]=D,m++}else if(A.isHemisphereLight){let D=t.get(A);D.skyColor.copy(A.color).multiplyScalar(R),D.groundColor.copy(A.groundColor).multiplyScalar(R),i.hemi[p]=D,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Bt.LTC_FLOAT_1,i.rectAreaLTC2=Bt.LTC_FLOAT_2):(i.rectAreaLTC1=Bt.LTC_HALF_1,i.rectAreaLTC2=Bt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==M||E.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=M,E.numLightProbes=w,i.version=a8++)}function l(c,h){let f=0,u=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let y=c[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Um(n){let t=new l8(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function h8(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Um(n),t.set(s,[a])):r>=o.length?(a=new Um(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var u8=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d8=`uniform sampler2D shadow_pass;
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
}`;function f8(n,t,e){let i=new hr,s=new zt,r=new zt,o=new Ze,a=new _l({depthPacking:em}),l=new bl,c={},h=e.maxTextureSize,f={[Ds]:Hn,[Hn]:Ds,[Qn]:Qn},u=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:u8,fragmentShader:d8}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new ye;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Od;let p=this.type;this.render=function(S,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),T=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),C=n.state;C.setBlending(zs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=p!==os&&this.type===os,P=p===os&&this.type!==os;for(let L=0,D=S.length;L<D;L++){let z=S[L],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let O=F.getFrameExtents();if(s.multiply(O),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,F.mapSize.y=r.y)),F.map===null||R===!0||P===!0){let X=this.type!==os?{minFilter:Jn,magFilter:Jn}:{};F.map!==null&&F.map.dispose(),F.map=new Mn(s.x,s.y,X),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let B=F.getViewportCount();for(let X=0;X<B;X++){let rt=F.getViewport(X);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),C.viewport(o),F.updateMatrices(z,X),i=F.getFrustum(),v(w,E,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===os&&_(F,E),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,T,A)};function _(S,w){let E=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Mn(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,E,u,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,E,d,x,null)}function y(S,w,E,b){let T=null,A=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=E.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=T.uuid,R=w.uuid,P=c[C];P===void 0&&(P={},c[C]=P);let L=P[R];L===void 0&&(L=T.clone(),P[R]=L,w.addEventListener("dispose",M)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,b===os?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:f[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=n.properties.get(T);C.light=E}return T}function v(S,w,E,b,T){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&T===os)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let R=t.update(S),P=S.material;if(Array.isArray(P)){let L=R.groups;for(let D=0,z=L.length;D<z;D++){let F=L[D],O=P[F.materialIndex];if(O&&O.visible){let B=y(S,O,b,T);S.onBeforeShadow(n,S,w,E,R,B,F),n.renderBufferDirect(E,null,R,B,S,F),S.onAfterShadow(n,S,w,E,R,B,F)}}}else if(P.visible){let L=y(S,P,b,T);S.onBeforeShadow(n,S,w,E,R,L,null),n.renderBufferDirect(E,null,R,L,S,null),S.onAfterShadow(n,S,w,E,R,L,null)}}let C=S.children;for(let R=0,P=C.length;R<P;R++)v(C[R],w,E,b,T)}function M(S){S.target.removeEventListener("dispose",M);for(let E in c){let b=c[E],T=S.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}var p8={[Ll]:Dl,[kl]:Ul,[Fl]:zl,[Xr]:Nl,[Dl]:Ll,[Ul]:kl,[zl]:Fl,[Nl]:Xr};function m8(n,t){function e(){let Y=!1,yt=new Ze,Pt=null,Et=new Ze(0,0,0,0);return{setMask:function(vt){Pt!==vt&&!Y&&(n.colorMask(vt,vt,vt,vt),Pt=vt)},setLocked:function(vt){Y=vt},setClear:function(vt,ht,Kt,ce,Be){Be===!0&&(vt*=ce,ht*=ce,Kt*=ce),yt.set(vt,ht,Kt,ce),Et.equals(yt)===!1&&(n.clearColor(vt,ht,Kt,ce),Et.copy(yt))},reset:function(){Y=!1,Pt=null,Et.set(-1,0,0,0)}}}function i(){let Y=!1,yt=!1,Pt=null,Et=null,vt=null;return{setReversed:function(ht){if(yt!==ht){let Kt=t.get("EXT_clip_control");ht?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),yt=ht;let ce=vt;vt=null,this.setClear(ce)}},getReversed:function(){return yt},setTest:function(ht){ht?G(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(ht){Pt!==ht&&!Y&&(n.depthMask(ht),Pt=ht)},setFunc:function(ht){if(yt&&(ht=p8[ht]),Et!==ht){switch(ht){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case kl:n.depthFunc(n.LESS);break;case Xr:n.depthFunc(n.LEQUAL);break;case Fl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Ul:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Et=ht}},setLocked:function(ht){Y=ht},setClear:function(ht){vt!==ht&&(yt&&(ht=1-ht),n.clearDepth(ht),vt=ht)},reset:function(){Y=!1,Pt=null,Et=null,vt=null,yt=!1}}}function s(){let Y=!1,yt=null,Pt=null,Et=null,vt=null,ht=null,Kt=null,ce=null,Be=null;return{setTest:function(Fe){Y||(Fe?G(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(Fe){yt!==Fe&&!Y&&(n.stencilMask(Fe),yt=Fe)},setFunc:function(Fe,Fi,Zn){(Pt!==Fe||Et!==Fi||vt!==Zn)&&(n.stencilFunc(Fe,Fi,Zn),Pt=Fe,Et=Fi,vt=Zn)},setOp:function(Fe,Fi,Zn){(ht!==Fe||Kt!==Fi||ce!==Zn)&&(n.stencilOp(Fe,Fi,Zn),ht=Fe,Kt=Fi,ce=Zn)},setLocked:function(Fe){Y=Fe},setClear:function(Fe){Be!==Fe&&(n.clearStencil(Fe),Be=Fe)},reset:function(){Y=!1,yt=null,Pt=null,Et=null,vt=null,ht=null,Kt=null,ce=null,Be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,M=null,S=null,w=new it(0,0,0),E=0,b=!1,T=null,A=null,C=null,R=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,z=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=z>=2);let O=null,B={},X=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),ot=new Ze().fromArray(X),tt=new Ze().fromArray(rt);function st(Y,yt,Pt,Et){let vt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(Y,ht),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<Pt;Kt++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(yt,0,n.RGBA,1,1,Et,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(yt+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return ht}let q={};q[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),q[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),q[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(Xr),qt(!1),wt(zd),G(n.CULL_FACE),Xt(zs);function G(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function $(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function gt(Y,yt){return f[Y]!==yt?(n.bindFramebuffer(Y,yt),f[Y]=yt,Y===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=yt),Y===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=yt),!0):!1}function dt(Y,yt){let Pt=d,Et=!1;if(Y){Pt=u.get(yt),Pt===void 0&&(Pt=[],u.set(yt,Pt));let vt=Y.textures;if(Pt.length!==vt.length||Pt[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Kt=vt.length;ht<Kt;ht++)Pt[ht]=n.COLOR_ATTACHMENT0+ht;Pt.length=vt.length,Et=!0}}else Pt[0]!==n.BACK&&(Pt[0]=n.BACK,Et=!0);Et&&n.drawBuffers(Pt)}function Mt(Y){return m!==Y?(n.useProgram(Y),m=Y,!0):!1}let Ft={[cr]:n.FUNC_ADD,[A1]:n.FUNC_SUBTRACT,[C1]:n.FUNC_REVERSE_SUBTRACT};Ft[R1]=n.MIN,Ft[P1]=n.MAX;let V={[I1]:n.ZERO,[L1]:n.ONE,[D1]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[O1]:n.SRC_ALPHA_SATURATE,[U1]:n.DST_COLOR,[F1]:n.DST_ALPHA,[k1]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[z1]:n.ONE_MINUS_DST_COLOR,[N1]:n.ONE_MINUS_DST_ALPHA,[B1]:n.CONSTANT_COLOR,[V1]:n.ONE_MINUS_CONSTANT_COLOR,[H1]:n.CONSTANT_ALPHA,[G1]:n.ONE_MINUS_CONSTANT_ALPHA};function Xt(Y,yt,Pt,Et,vt,ht,Kt,ce,Be,Fe){if(Y===zs){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),Y!==E1){if(Y!==g||Fe!==b){if((p!==cr||v!==cr)&&(n.blendEquation(n.FUNC_ADD),p=cr,v=cr),Fe)switch(Y){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFunc(n.ONE,n.ONE);break;case Bd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ci:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,y=null,M=null,S=null,w.set(0,0,0),E=0,g=Y,b=Fe}return}vt=vt||yt,ht=ht||Pt,Kt=Kt||Et,(yt!==p||vt!==v)&&(n.blendEquationSeparate(Ft[yt],Ft[vt]),p=yt,v=vt),(Pt!==_||Et!==y||ht!==M||Kt!==S)&&(n.blendFuncSeparate(V[Pt],V[Et],V[ht],V[Kt]),_=Pt,y=Et,M=ht,S=Kt),(ce.equals(w)===!1||Be!==E)&&(n.blendColor(ce.r,ce.g,ce.b,Be),w.copy(ce),E=Be),g=Y,b=!1}function bt(Y,yt){Y.side===Qn?$(n.CULL_FACE):G(n.CULL_FACE);let Pt=Y.side===Hn;yt&&(Pt=!Pt),qt(Pt),Y.blending===Wr&&Y.transparent===!1?Xt(zs):Xt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Et=Y.stencilWrite;a.setTest(Et),Et&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),pt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(Y){T!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),T=Y)}function wt(Y){Y!==S1?(G(n.CULL_FACE),Y!==A&&(Y===zd?n.cullFace(n.BACK):Y===w1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),A=Y}function Ut(Y){Y!==C&&(D&&n.lineWidth(Y),C=Y)}function pt(Y,yt,Pt){Y?(G(n.POLYGON_OFFSET_FILL),(R!==yt||P!==Pt)&&(n.polygonOffset(yt,Pt),R=yt,P=Pt)):$(n.POLYGON_OFFSET_FILL)}function Nt(Y){Y?G(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function Pe(Y){Y===void 0&&(Y=n.TEXTURE0+L-1),O!==Y&&(n.activeTexture(Y),O=Y)}function Q(Y,yt,Pt){Pt===void 0&&(O===null?Pt=n.TEXTURE0+L-1:Pt=O);let Et=B[Pt];Et===void 0&&(Et={type:void 0,texture:void 0},B[Pt]=Et),(Et.type!==Y||Et.texture!==yt)&&(O!==Pt&&(n.activeTexture(Pt),O=Pt),n.bindTexture(Y,yt||q[Y]),Et.type=Y,Et.texture=yt)}function k(){let Y=B[O];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function j(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function at(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ut(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ot(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(Y){ot.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),ot.copy(Y))}function Qt(Y){tt.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function Yt(Y,yt){let Pt=c.get(yt);Pt===void 0&&(Pt=new WeakMap,c.set(yt,Pt));let Et=Pt.get(Y);Et===void 0&&(Et=n.getUniformBlockIndex(yt,Y.name),Pt.set(Y,Et))}function At(Y,yt){let Et=c.get(yt).get(Y);l.get(yt)!==Et&&(n.uniformBlockBinding(yt,Et,Y.__bindingPointIndex),l.set(yt,Et))}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},O=null,B={},f={},u=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,y=null,v=null,M=null,S=null,w=new it(0,0,0),E=0,b=!1,T=null,A=null,C=null,R=null,P=null,ot.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:$,bindFramebuffer:gt,drawBuffers:dt,useProgram:Mt,setBlending:Xt,setMaterial:bt,setFlipSided:qt,setCullFace:wt,setLineWidth:Ut,setPolygonOffset:pt,setScissorTest:Nt,activeTexture:Pe,bindTexture:Q,unbindTexture:k,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:Lt,texImage3D:ft,updateUBOMapping:Yt,uniformBlockBinding:At,texStorage2D:ut,texStorage3D:Ot,texSubImage2D:j,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:It,scissor:xt,viewport:Qt,reset:ee}}function g8(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,I){return d?new OffscreenCanvas(k,I):Ka("canvas")}function x(k,I,W){let j=1,at=Q(k);if((at.width>W||at.height>W)&&(j=W/Math.max(at.width,at.height)),j<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let nt=Math.floor(j*at.width),It=Math.floor(j*at.height);f===void 0&&(f=m(nt,It));let ut=I?m(nt,It):f;return ut.width=nt,ut.height=It,ut.getContext("2d").drawImage(k,0,0,nt,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+It+")."),ut}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){n.generateMipmap(k)}function _(k){return k.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?n.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(k,I,W,j,at=!1){if(k!==null){if(n[k]!==void 0)return n[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let nt=I;if(I===n.RED&&(W===n.FLOAT&&(nt=n.R32F),W===n.HALF_FLOAT&&(nt=n.R16F),W===n.UNSIGNED_BYTE&&(nt=n.R8)),I===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(nt=n.R8UI),W===n.UNSIGNED_SHORT&&(nt=n.R16UI),W===n.UNSIGNED_INT&&(nt=n.R32UI),W===n.BYTE&&(nt=n.R8I),W===n.SHORT&&(nt=n.R16I),W===n.INT&&(nt=n.R32I)),I===n.RG&&(W===n.FLOAT&&(nt=n.RG32F),W===n.HALF_FLOAT&&(nt=n.RG16F),W===n.UNSIGNED_BYTE&&(nt=n.RG8)),I===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(nt=n.RG8UI),W===n.UNSIGNED_SHORT&&(nt=n.RG16UI),W===n.UNSIGNED_INT&&(nt=n.RG32UI),W===n.BYTE&&(nt=n.RG8I),W===n.SHORT&&(nt=n.RG16I),W===n.INT&&(nt=n.RG32I)),I===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(nt=n.RGB8UI),W===n.UNSIGNED_SHORT&&(nt=n.RGB16UI),W===n.UNSIGNED_INT&&(nt=n.RGB32UI),W===n.BYTE&&(nt=n.RGB8I),W===n.SHORT&&(nt=n.RGB16I),W===n.INT&&(nt=n.RGB32I)),I===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(nt=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(nt=n.RGBA16UI),W===n.UNSIGNED_INT&&(nt=n.RGBA32UI),W===n.BYTE&&(nt=n.RGBA8I),W===n.SHORT&&(nt=n.RGBA16I),W===n.INT&&(nt=n.RGBA32I)),I===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(nt=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(nt=n.R11F_G11F_B10F)),I===n.RGBA){let It=at?qa:ke.getTransfer(j);W===n.FLOAT&&(nt=n.RGBA32F),W===n.HALF_FLOAT&&(nt=n.RGBA16F),W===n.UNSIGNED_BYTE&&(nt=It===We?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(nt=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(nt=n.RGB5_A1)}return(nt===n.R16F||nt===n.R32F||nt===n.RG16F||nt===n.RG32F||nt===n.RGBA16F||nt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(k,I){let W;return k?I===null||I===cs||I===aa?W=n.DEPTH24_STENCIL8:I===Xi?W=n.DEPTH32F_STENCIL8:I===ra&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===cs||I===aa?W=n.DEPTH_COMPONENT24:I===Xi?W=n.DEPTH_COMPONENT32F:I===ra&&(W=n.DEPTH_COMPONENT16),W}function M(k,I){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==Jn&&k.minFilter!==oi?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function S(k){let I=k.target;I.removeEventListener("dispose",S),E(I),I.isVideoTexture&&h.delete(I)}function w(k){let I=k.target;I.removeEventListener("dispose",w),T(I)}function E(k){let I=i.get(k);if(I.__webglInit===void 0)return;let W=k.source,j=u.get(W);if(j){let at=j[I.__cacheKey];at.usedTimes--,at.usedTimes===0&&b(k),Object.keys(j).length===0&&u.delete(W)}i.remove(k)}function b(k){let I=i.get(k);n.deleteTexture(I.__webglTexture);let W=k.source,j=u.get(W);delete j[I.__cacheKey],o.memory.textures--}function T(k){let I=i.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),i.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(I.__webglFramebuffer[j]))for(let at=0;at<I.__webglFramebuffer[j].length;at++)n.deleteFramebuffer(I.__webglFramebuffer[j][at]);else n.deleteFramebuffer(I.__webglFramebuffer[j]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[j])}else{if(Array.isArray(I.__webglFramebuffer))for(let j=0;j<I.__webglFramebuffer.length;j++)n.deleteFramebuffer(I.__webglFramebuffer[j]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let j=0;j<I.__webglColorRenderbuffer.length;j++)I.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[j]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=k.textures;for(let j=0,at=W.length;j<at;j++){let nt=i.get(W[j]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(W[j])}i.remove(k)}let A=0;function C(){A=0}function R(){let k=A;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),A+=1,k}function P(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()}function L(k,I){let W=i.get(k);if(k.isVideoTexture&&Nt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&W.__version!==k.version){let j=k.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(W,k,I);return}}else k.isExternalTexture&&(W.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+I)}function D(k,I){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){q(W,k,I);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+I)}function z(k,I){let W=i.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&W.__version!==k.version){q(W,k,I);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+I)}function F(k,I){let W=i.get(k);if(k.version>0&&W.__version!==k.version){G(W,k,I);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+I)}let O={[el]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[nl]:n.MIRRORED_REPEAT},B={[Jn]:n.NEAREST,[Q1]:n.NEAREST_MIPMAP_NEAREST,[x0]:n.NEAREST_MIPMAP_LINEAR,[oi]:n.LINEAR,[Hl]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},X={[im]:n.NEVER,[lm]:n.ALWAYS,[sm]:n.LESS,[jd]:n.LEQUAL,[rm]:n.EQUAL,[cm]:n.GEQUAL,[om]:n.GREATER,[am]:n.NOTEQUAL};function rt(k,I){if(I.type===Xi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===oi||I.magFilter===Hl||I.magFilter===x0||I.magFilter===as||I.minFilter===oi||I.minFilter===Hl||I.minFilter===x0||I.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(k,n.TEXTURE_WRAP_S,O[I.wrapS]),n.texParameteri(k,n.TEXTURE_WRAP_T,O[I.wrapT]),(k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY)&&n.texParameteri(k,n.TEXTURE_WRAP_R,O[I.wrapR]),n.texParameteri(k,n.TEXTURE_MAG_FILTER,B[I.magFilter]),n.texParameteri(k,n.TEXTURE_MIN_FILTER,B[I.minFilter]),I.compareFunction&&(n.texParameteri(k,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(k,n.TEXTURE_COMPARE_FUNC,X[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Jn||I.minFilter!==x0&&I.minFilter!==as||I.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(k,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ot(k,I){let W=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",S));let j=I.source,at=u.get(j);at===void 0&&(at={},u.set(j,at));let nt=P(I);if(nt!==k.__cacheKey){at[nt]===void 0&&(at[nt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),at[nt].usedTimes++;let It=at[k.__cacheKey];It!==void 0&&(at[k.__cacheKey].usedTimes--,It.usedTimes===0&&b(I)),k.__cacheKey=nt,k.__webglTexture=at[nt].texture}return W}function tt(k,I,W){return Math.floor(Math.floor(k/W)/I)}function st(k,I,W,j){let nt=k.updateRanges;if(nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,W,j,I.data);else{nt.sort((ft,xt)=>ft.start-xt.start);let It=0;for(let ft=1;ft<nt.length;ft++){let xt=nt[It],Qt=nt[ft],Yt=xt.start+xt.count,At=tt(Qt.start,I.width,4),ee=tt(xt.start,I.width,4);Qt.start<=Yt+1&&At===ee&&tt(Qt.start+Qt.count-1,I.width,4)===At?xt.count=Math.max(xt.count,Qt.start+Qt.count-xt.start):(++It,nt[It]=Qt)}nt.length=It+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),Ot=n.getParameter(n.UNPACK_SKIP_PIXELS),Lt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ft=0,xt=nt.length;ft<xt;ft++){let Qt=nt[ft],Yt=Math.floor(Qt.start/4),At=Math.ceil(Qt.count/4),ee=Yt%I.width,Y=Math.floor(Yt/I.width),yt=At,Pt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,Y),e.texSubImage2D(n.TEXTURE_2D,0,ee,Y,yt,Pt,W,j,I.data)}k.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function q(k,I,W){let j=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(j=n.TEXTURE_3D);let at=ot(k,I),nt=I.source;e.bindTexture(j,k.__webglTexture,n.TEXTURE0+W);let It=i.get(nt);if(nt.version!==It.__version||at===!0){e.activeTexture(n.TEXTURE0+W);let ut=ke.getPrimaries(ke.workingColorSpace),Ot=I.colorSpace===Bs?null:ke.getPrimaries(I.colorSpace),Lt=I.colorSpace===Bs||ut===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let ft=x(I.image,!1,s.maxTextureSize);ft=Pe(I,ft);let xt=r.convert(I.format,I.colorSpace),Qt=r.convert(I.type),Yt=y(I.internalFormat,xt,Qt,I.colorSpace,I.isVideoTexture);rt(j,I);let At,ee=I.mipmaps,Y=I.isVideoTexture!==!0,yt=It.__version===void 0||at===!0,Pt=nt.dataReady,Et=M(I,ft);if(I.isDepthTexture)Yt=v(I.format===ca,I.type),yt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,Yt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Yt,ft.width,ft.height,0,xt,Qt,null));else if(I.isDataTexture)if(ee.length>0){Y&&yt&&e.texStorage2D(n.TEXTURE_2D,Et,Yt,ee[0].width,ee[0].height);for(let vt=0,ht=ee.length;vt<ht;vt++)At=ee[vt],Y?Pt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,xt,Qt,At.data):e.texImage2D(n.TEXTURE_2D,vt,Yt,At.width,At.height,0,xt,Qt,At.data);I.generateMipmaps=!1}else Y?(yt&&e.texStorage2D(n.TEXTURE_2D,Et,Yt,ft.width,ft.height),Pt&&st(I,ft,xt,Qt)):e.texImage2D(n.TEXTURE_2D,0,Yt,ft.width,ft.height,0,xt,Qt,ft.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Y&&yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Yt,ee[0].width,ee[0].height,ft.depth);for(let vt=0,ht=ee.length;vt<ht;vt++)if(At=ee[vt],I.format!==Si)if(xt!==null)if(Y){if(Pt)if(I.layerUpdates.size>0){let Kt=of(At.width,At.height,I.format,I.type);for(let ce of I.layerUpdates){let Be=At.data.subarray(ce*Kt/At.data.BYTES_PER_ELEMENT,(ce+1)*Kt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,ce,At.width,At.height,1,xt,Be)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,At.width,At.height,ft.depth,xt,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,Yt,At.width,At.height,ft.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Pt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,At.width,At.height,ft.depth,xt,Qt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,Yt,At.width,At.height,ft.depth,0,xt,Qt,At.data)}else{Y&&yt&&e.texStorage2D(n.TEXTURE_2D,Et,Yt,ee[0].width,ee[0].height);for(let vt=0,ht=ee.length;vt<ht;vt++)At=ee[vt],I.format!==Si?xt!==null?Y?Pt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,xt,At.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,Yt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Pt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,At.width,At.height,xt,Qt,At.data):e.texImage2D(n.TEXTURE_2D,vt,Yt,At.width,At.height,0,xt,Qt,At.data)}else if(I.isDataArrayTexture)if(Y){if(yt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,Yt,ft.width,ft.height,ft.depth),Pt)if(I.layerUpdates.size>0){let vt=of(ft.width,ft.height,I.format,I.type);for(let ht of I.layerUpdates){let Kt=ft.data.subarray(ht*vt/ft.data.BYTES_PER_ELEMENT,(ht+1)*vt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,ft.width,ft.height,1,xt,Qt,Kt)}I.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,xt,Qt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Yt,ft.width,ft.height,ft.depth,0,xt,Qt,ft.data);else if(I.isData3DTexture)Y?(yt&&e.texStorage3D(n.TEXTURE_3D,Et,Yt,ft.width,ft.height,ft.depth),Pt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,xt,Qt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Yt,ft.width,ft.height,ft.depth,0,xt,Qt,ft.data);else if(I.isFramebufferTexture){if(yt)if(Y)e.texStorage2D(n.TEXTURE_2D,Et,Yt,ft.width,ft.height);else{let vt=ft.width,ht=ft.height;for(let Kt=0;Kt<Et;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,Yt,vt,ht,0,xt,Qt,null),vt>>=1,ht>>=1}}else if(ee.length>0){if(Y&&yt){let vt=Q(ee[0]);e.texStorage2D(n.TEXTURE_2D,Et,Yt,vt.width,vt.height)}for(let vt=0,ht=ee.length;vt<ht;vt++)At=ee[vt],Y?Pt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,xt,Qt,At):e.texImage2D(n.TEXTURE_2D,vt,Yt,xt,Qt,At);I.generateMipmaps=!1}else if(Y){if(yt){let vt=Q(ft);e.texStorage2D(n.TEXTURE_2D,Et,Yt,vt.width,vt.height)}Pt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,Qt,ft)}else e.texImage2D(n.TEXTURE_2D,0,Yt,xt,Qt,ft);g(I)&&p(j),It.__version=nt.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function G(k,I,W){if(I.image.length!==6)return;let j=ot(k,I),at=I.source;e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+W);let nt=i.get(at);if(at.version!==nt.__version||j===!0){e.activeTexture(n.TEXTURE0+W);let It=ke.getPrimaries(ke.workingColorSpace),ut=I.colorSpace===Bs?null:ke.getPrimaries(I.colorSpace),Ot=I.colorSpace===Bs||It===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let Lt=I.isCompressedTexture||I.image[0].isCompressedTexture,ft=I.image[0]&&I.image[0].isDataTexture,xt=[];for(let ht=0;ht<6;ht++)!Lt&&!ft?xt[ht]=x(I.image[ht],!0,s.maxCubemapSize):xt[ht]=ft?I.image[ht].image:I.image[ht],xt[ht]=Pe(I,xt[ht]);let Qt=xt[0],Yt=r.convert(I.format,I.colorSpace),At=r.convert(I.type),ee=y(I.internalFormat,Yt,At,I.colorSpace),Y=I.isVideoTexture!==!0,yt=nt.__version===void 0||j===!0,Pt=at.dataReady,Et=M(I,Qt);rt(n.TEXTURE_CUBE_MAP,I);let vt;if(Lt){Y&&yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ee,Qt.width,Qt.height);for(let ht=0;ht<6;ht++){vt=xt[ht].mipmaps;for(let Kt=0;Kt<vt.length;Kt++){let ce=vt[Kt];I.format!==Si?Yt!==null?Y?Pt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt,0,0,ce.width,ce.height,Yt,ce.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt,ee,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt,0,0,ce.width,ce.height,Yt,At,ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt,ee,ce.width,ce.height,0,Yt,At,ce.data)}}}else{if(vt=I.mipmaps,Y&&yt){vt.length>0&&Et++;let ht=Q(xt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Et,ee,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(ft){Y?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,xt[ht].width,xt[ht].height,Yt,At,xt[ht].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ee,xt[ht].width,xt[ht].height,0,Yt,At,xt[ht].data);for(let Kt=0;Kt<vt.length;Kt++){let Be=vt[Kt].image[ht].image;Y?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt+1,0,0,Be.width,Be.height,Yt,At,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt+1,ee,Be.width,Be.height,0,Yt,At,Be.data)}}else{Y?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Yt,At,xt[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ee,Yt,At,xt[ht]);for(let Kt=0;Kt<vt.length;Kt++){let ce=vt[Kt];Y?Pt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt+1,0,0,Yt,At,ce.image[ht]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Kt+1,ee,Yt,At,ce.image[ht])}}}g(I)&&p(n.TEXTURE_CUBE_MAP),nt.__version=at.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function $(k,I,W,j,at,nt){let It=r.convert(W.format,W.colorSpace),ut=r.convert(W.type),Ot=y(W.internalFormat,It,ut,W.colorSpace),Lt=i.get(I),ft=i.get(W);if(ft.__renderTarget=I,!Lt.__hasExternalTextures){let xt=Math.max(1,I.width>>nt),Qt=Math.max(1,I.height>>nt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,Ot,xt,Qt,I.depth,0,It,ut,null):e.texImage2D(at,nt,Ot,xt,Qt,0,It,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,k),pt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,at,ft.__webglTexture,0,Ut(I)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,at,ft.__webglTexture,nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(k,I,W){if(n.bindRenderbuffer(n.RENDERBUFFER,k),I.depthBuffer){let j=I.depthTexture,at=j&&j.isDepthTexture?j.type:null,nt=v(I.stencilBuffer,at),It=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=Ut(I);pt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,nt,I.width,I.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,nt,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,nt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,k)}else{let j=I.textures;for(let at=0;at<j.length;at++){let nt=j[at],It=r.convert(nt.format,nt.colorSpace),ut=r.convert(nt.type),Ot=y(nt.internalFormat,It,ut,nt.colorSpace),Lt=Ut(I);W&&pt(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt,Ot,I.width,I.height):pt(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt,Ot,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ot,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function dt(k,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(I.depthTexture);j.__renderTarget=I,(!j.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let at=j.__webglTexture,nt=Ut(I);if(I.depthTexture.format===Zo)pt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(I.depthTexture.format===ca)pt(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,nt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Mt(k){let I=i.get(k),W=k.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==k.depthTexture){let j=k.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),j){let at=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,j.removeEventListener("dispose",at)};j.addEventListener("dispose",at),I.__depthDisposeCallback=at}I.__boundDepthTexture=j}if(k.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=k.texture.mipmaps;j&&j.length>0?dt(I.__webglFramebuffer[0],k):dt(I.__webglFramebuffer,k)}else if(W){I.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[j]),I.__webglDepthbuffer[j]===void 0)I.__webglDepthbuffer[j]=n.createRenderbuffer(),gt(I.__webglDepthbuffer[j],k,!1);else{let at=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=I.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}}else{let j=k.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),gt(I.__webglDepthbuffer,k,!1);else{let at=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,nt)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(k,I,W){let j=i.get(k);I!==void 0&&$(j.__webglFramebuffer,k,k.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Mt(k)}function V(k){let I=k.texture,W=i.get(k),j=i.get(I);k.addEventListener("dispose",w);let at=k.textures,nt=k.isWebGLCubeRenderTarget===!0,It=at.length>1;if(It||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=I.version,o.memory.textures++),nt){W.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[ut]=[];for(let Ot=0;Ot<I.mipmaps.length;Ot++)W.__webglFramebuffer[ut][Ot]=n.createFramebuffer()}else W.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let ut=0;ut<I.mipmaps.length;ut++)W.__webglFramebuffer[ut]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(It)for(let ut=0,Ot=at.length;ut<Ot;ut++){let Lt=i.get(at[ut]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(k.samples>0&&pt(k)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ut=0;ut<at.length;ut++){let Ot=at[ut];W.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ut]);let Lt=r.convert(Ot.format,Ot.colorSpace),ft=r.convert(Ot.type),xt=y(Ot.internalFormat,Lt,ft,Ot.colorSpace,k.isXRRenderTarget===!0),Qt=Ut(k);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,xt,k.width,k.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,W.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),k.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),gt(W.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(nt){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),rt(n.TEXTURE_CUBE_MAP,I);for(let ut=0;ut<6;ut++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ot=0;Ot<I.mipmaps.length;Ot++)$(W.__webglFramebuffer[ut][Ot],k,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ot);else $(W.__webglFramebuffer[ut],k,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(I)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ut=0,Ot=at.length;ut<Ot;ut++){let Lt=at[ut],ft=i.get(Lt),xt=n.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xt=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(xt,ft.__webglTexture),rt(xt,Lt),$(W.__webglFramebuffer,k,Lt,n.COLOR_ATTACHMENT0+ut,xt,0),g(Lt)&&p(xt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ut=k.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,j.__webglTexture),rt(ut,I),I.mipmaps&&I.mipmaps.length>0)for(let Ot=0;Ot<I.mipmaps.length;Ot++)$(W.__webglFramebuffer[Ot],k,I,n.COLOR_ATTACHMENT0,ut,Ot);else $(W.__webglFramebuffer,k,I,n.COLOR_ATTACHMENT0,ut,0);g(I)&&p(ut),e.unbindTexture()}k.depthBuffer&&Mt(k)}function Xt(k){let I=k.textures;for(let W=0,j=I.length;W<j;W++){let at=I[W];if(g(at)){let nt=_(k),It=i.get(at).__webglTexture;e.bindTexture(nt,It),p(nt),e.unbindTexture()}}}let bt=[],qt=[];function wt(k){if(k.samples>0){if(pt(k)===!1){let I=k.textures,W=k.width,j=k.height,at=n.COLOR_BUFFER_BIT,nt=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(k),ut=I.length>1;if(ut)for(let Lt=0;Lt<I.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Ot=k.texture.mipmaps;Ot&&Ot.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Lt=0;Lt<I.length;Lt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let ft=i.get(I[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,W,j,0,0,W,j,at,n.NEAREST),l===!0&&(bt.length=0,qt.length=0,bt.push(n.COLOR_ATTACHMENT0+Lt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(bt.push(nt),qt.push(nt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,qt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,bt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Lt=0;Lt<I.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Lt]);let ft=i.get(I[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ft,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let I=k.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ut(k){return Math.min(s.maxSamples,k.samples)}function pt(k){let I=i.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Nt(k){let I=o.render.frame;h.get(k)!==I&&(h.set(k,I),k.update())}function Pe(k,I){let W=k.colorSpace,j=k.format,at=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||W!==qr&&W!==Bs&&(ke.getTransfer(W)===We?(j!==Si||at!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function Q(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=Ft,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Xt,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=$,this.useMultisampledRTT=pt}function x8(n,t){function e(i,s=Bs){let r,o=ke.getTransfer(s);if(i===Wi)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gd)return n.BYTE;if(i===Wd)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===oa)return n.HALF_FLOAT;if(i===Yd)return n.ALPHA;if(i===Kd)return n.RGB;if(i===Si)return n.RGBA;if(i===Zo)return n.DEPTH_COMPONENT;if(i===ca)return n.DEPTH_STENCIL;if(i===la)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===Zd)return n.RG;if(i===Yl)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===y0||i===v0||i===_0||i===b0)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===y0)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===v0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===b0)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===y0)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===v0)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_0)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===b0)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===jl||i===Jl||i===$l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===th)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===dh||i===fh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gh||i===xh||i===yh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gh)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===_h||i===bh||i===Mh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===bh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var y8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v8=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new n0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fe({vertexShader:y8,fragmentShader:v8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Mi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends ss{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new vf,p={},_=e.getContextAttributes(),y=null,v=null,M=[],S=[],w=new zt,E=null,b=new un;b.viewport=new Ze;let T=new un;T.viewport=new Ze;let A=[b,T],C=new Il,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let G=M[q];return G===void 0&&(G=new ta,M[q]=G),G.getTargetRaySpace()},this.getControllerGrip=function(q){let G=M[q];return G===void 0&&(G=new ta,M[q]=G),G.getGripSpace()},this.getHand=function(q){let G=M[q];return G===void 0&&(G=new ta,M[q]=G),G.getHandSpace()};function L(q){let G=S.indexOf(q.inputSource);if(G===-1)return;let $=M[G];$!==void 0&&($.update(q.inputSource,q.frame,c||o),$.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",z);for(let q=0;q<M.length;q++){let G=S[q];G!==null&&(S[q]=null,M[q].disconnect(G))}R=null,P=null,g.reset();for(let q in p)delete p[q];t.setRenderTarget(y),d=null,u=null,f=null,s=null,v=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,gt=null,dt=null;_.depth&&(dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=_.stencil?ca:Zo,gt=_.stencil?aa:cs);let Mt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Mn(u.textureWidth,u.textureHeight,{format:Si,type:Wi,depthTexture:new Jr(u.textureWidth,u.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Mn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(q){for(let G=0;G<q.removed.length;G++){let $=q.removed[G],gt=S.indexOf($);gt>=0&&(S[gt]=null,M[gt].disconnect($))}for(let G=0;G<q.added.length;G++){let $=q.added[G],gt=S.indexOf($);if(gt===-1){for(let Mt=0;Mt<M.length;Mt++)if(Mt>=S.length){S.push($),gt=Mt;break}else if(S[Mt]===null){S[Mt]=$,gt=Mt;break}if(gt===-1)break}let dt=M[gt];dt&&dt.connect($)}}let F=new N,O=new N;function B(q,G,$){F.setFromMatrixPosition(G.matrixWorld),O.setFromMatrixPosition($.matrixWorld);let gt=F.distanceTo(O),dt=G.projectionMatrix.elements,Mt=$.projectionMatrix.elements,Ft=dt[14]/(dt[10]-1),V=dt[14]/(dt[10]+1),Xt=(dt[9]+1)/dt[5],bt=(dt[9]-1)/dt[5],qt=(dt[8]-1)/dt[0],wt=(Mt[8]+1)/Mt[0],Ut=Ft*qt,pt=Ft*wt,Nt=gt/(-qt+wt),Pe=Nt*-qt;if(G.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Pe),q.translateZ(Nt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),dt[10]===-1)q.projectionMatrix.copy(G.projectionMatrix),q.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Q=Ft+Nt,k=V+Nt,I=Ut-Pe,W=pt+(gt-Pe),j=Xt*V/k*Q,at=bt*V/k*Q;q.projectionMatrix.makePerspective(I,W,j,at,Q,k),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function X(q,G){G===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(G.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let G=q.near,$=q.far;g.texture!==null&&(g.depthNear>0&&(G=g.depthNear),g.depthFar>0&&($=g.depthFar)),C.near=T.near=b.near=G,C.far=T.far=b.far=$,(R!==C.near||P!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,P=C.far),C.layers.mask=q.layers.mask|6,b.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let gt=q.parent,dt=C.cameras;X(C,gt);for(let Mt=0;Mt<dt.length;Mt++)X(dt[Mt],gt);dt.length===2?B(C,b,T):C.projectionMatrix.copy(b.projectionMatrix),rt(q,C,gt)};function rt(q,G,$){$===null?q.matrix.copy(G.matrixWorld):(q.matrix.copy($.matrixWorld),q.matrix.invert(),q.matrix.multiply(G.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(G.projectionMatrix),q.projectionMatrixInverse.copy(G.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=jo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(q){return p[q]};let ot=null;function tt(q,G){if(h=G.getViewerPose(c||o),m=G,h!==null){let $=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let gt=!1;$.length!==C.cameras.length&&(C.cameras.length=0,gt=!0);for(let V=0;V<$.length;V++){let Xt=$[V],bt=null;if(d!==null)bt=d.getViewport(Xt);else{let wt=f.getViewSubImage(u,Xt);bt=wt.viewport,V===0&&(t.setRenderTargetTextures(v,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(v))}let qt=A[V];qt===void 0&&(qt=new un,qt.layers.enable(V),qt.viewport=new Ze,A[V]=qt),qt.matrix.fromArray(Xt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Xt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(bt.x,bt.y,bt.width,bt.height),V===0&&(C.matrix.copy(qt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),gt===!0&&C.cameras.push(qt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let V=f.getDepthInformation($[0]);V&&V.isValid&&V.texture&&g.init(V,s.renderState)}if(dt&&dt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let V=0;V<$.length;V++){let Xt=$[V].camera;if(Xt){let bt=p[Xt];bt||(bt=new n0,p[Xt]=bt);let qt=f.getCameraImage(Xt);bt.sourceTexture=qt}}}}for(let $=0;$<M.length;$++){let gt=S[$],dt=M[$];gt!==null&&dt!==void 0&&dt.update(gt,G,c||o)}ot&&ot(q,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),m=null}let st=new zm;st.setAnimationLoop(tt),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}},ro=new vi,_8=new ge;function b8(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ef(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Hn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Hn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,ro.copy(v),ro.x*=-1,ro.y*=-1,ro.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ro.y*=-1,ro.z*=-1),g.envMapRotation.value.setFromMatrix4(_8.makeRotationFromEuler(ro)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M8(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function c(_,y){let v=s[_.id];v===void 0&&(m(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",g));let M=y.program;i.updateUBOMapping(_,M);let S=t.render.frame;r[_.id]!==S&&(u(_),r[_.id]=S)}function h(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),M=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(_){let y=s[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let S=0,w=v.length;S<w;S++){let E=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,T=E.length;b<T;b++){let A=E[b];if(d(A,S,b,M)===!0){let C=A.__offset,R=Array.isArray(A.value)?A.value:[A.value],P=0;for(let L=0;L<R.length;L++){let D=R[L],z=x(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,C+P,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,y,v,M){let S=_.value,w=y+"_"+v;if(M[w]===void 0)return typeof S=="number"||typeof S=="boolean"?M[w]=S:M[w]=S.clone(),!0;{let E=M[w];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return M[w]=S,!0}else if(E.equals(S)===!1)return E.copy(S),!0}return!1}function m(_){let y=_.uniforms,v=0,M=16;for(let w=0,E=y.length;w<E;w++){let b=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,A=b.length;T<A;T++){let C=b[T],R=Array.isArray(C.value)?C.value:[C.value];for(let P=0,L=R.length;P<L;P++){let D=R[P],z=x(D),F=v%M,O=F%z.boundary,B=F+O;v+=O,B!==0&&M-B<z.storage&&(v+=M-B),C.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=z.storage}}}let S=v%M;return S>0&&(v+=M-S),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Ch=class{constructor(t={}){let{canvas:e=hm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=On;let S=0,w=0,E=null,b=-1,T=null,A=new Ze,C=new Ze,R=null,P=new it(0),L=0,D=e.width,z=e.height,F=1,O=null,B=null,X=new Ze(0,0,D,z),rt=new Ze(0,0,D,z),ot=!1,tt=new hr,st=!1,q=!1,G=new ge,$=new N,gt=new Ze,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Ft(){return E===null?F:1}let V=i;function Xt(U,Z){return e.getContext(U,Z)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",vt,!1),V===null){let Z="webgl2";if(V=Xt(Z,U),V===null)throw Xt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let bt,qt,wt,Ut,pt,Nt,Pe,Q,k,I,W,j,at,nt,It,ut,Ot,Lt,ft,xt,Qt,Yt,At,ee;function Y(){bt=new By(V),bt.init(),Yt=new x8(V,bt),qt=new Dy(V,bt,t,Yt),wt=new m8(V,bt),qt.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),Ut=new Gy(V),pt=new n8,Nt=new g8(V,bt,wt,pt,qt,Yt,Ut),Pe=new Fy(v),Q=new Oy(v),k=new Z5(V),At=new Iy(V,k),I=new Vy(V,k,Ut,At),W=new Xy(V,I,k,Ut),ft=new Wy(V,qt,Nt),ut=new ky(pt),j=new e8(v,Pe,Q,bt,qt,At,ut),at=new b8(v,pt),nt=new s8,It=new h8(bt),Lt=new Py(v,Pe,Q,wt,W,d,l),Ot=new f8(v,W,qt),ee=new M8(V,Ut,qt,wt),xt=new Ly(V,bt,Ut),Qt=new Hy(V,bt,Ut),Ut.programs=j.programs,v.capabilities=qt,v.extensions=bt,v.properties=pt,v.renderLists=nt,v.shadowMap=Ot,v.state=wt,v.info=Ut}Y();let yt=new _f(v,V);this.xr=yt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let U=bt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=bt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(U){U!==void 0&&(F=U,this.setSize(D,z,!1))},this.getSize=function(U){return U.set(D,z)},this.setSize=function(U,Z,et=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=U,z=Z,e.width=Math.floor(U*F),e.height=Math.floor(Z*F),et===!0&&(e.style.width=U+"px",e.style.height=Z+"px"),this.setViewport(0,0,U,Z)},this.getDrawingBufferSize=function(U){return U.set(D*F,z*F).floor()},this.setDrawingBufferSize=function(U,Z,et){D=U,z=Z,F=et,e.width=Math.floor(U*et),e.height=Math.floor(Z*et),this.setViewport(0,0,U,Z)},this.getCurrentViewport=function(U){return U.copy(A)},this.getViewport=function(U){return U.copy(X)},this.setViewport=function(U,Z,et,J){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,Z,et,J),wt.viewport(A.copy(X).multiplyScalar(F).round())},this.getScissor=function(U){return U.copy(rt)},this.setScissor=function(U,Z,et,J){U.isVector4?rt.set(U.x,U.y,U.z,U.w):rt.set(U,Z,et,J),wt.scissor(C.copy(rt).multiplyScalar(F).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(U){wt.setScissorTest(ot=U)},this.setOpaqueSort=function(U){O=U},this.setTransparentSort=function(U){B=U},this.getClearColor=function(U){return U.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(U=!0,Z=!0,et=!0){let J=0;if(U){let K=!1;if(E!==null){let mt=E.texture.format;K=mt===Kl||mt===Yl||mt===ql}if(K){let mt=E.texture.type,Ct=mt===Wi||mt===cs||mt===ra||mt===aa||mt===Wl||mt===Xl,Zt=Lt.getClearColor(),Wt=Lt.getClearAlpha(),$t=Zt.r,jt=Zt.g,ie=Zt.b;Ct?(m[0]=$t,m[1]=jt,m[2]=ie,m[3]=Wt,V.clearBufferuiv(V.COLOR,0,m)):(x[0]=$t,x[1]=jt,x[2]=ie,x[3]=Wt,V.clearBufferiv(V.COLOR,0,x))}else J|=V.COLOR_BUFFER_BIT}Z&&(J|=V.DEPTH_BUFFER_BIT),et&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Lt.dispose(),nt.dispose(),It.dispose(),pt.dispose(),Pe.dispose(),Q.dispose(),W.dispose(),At.dispose(),ee.dispose(),j.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Zn),yt.removeEventListener("sessionend",Mc),_n.stop()};function Pt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=Ut.autoReset,Z=Ot.enabled,et=Ot.autoUpdate,J=Ot.needsUpdate,K=Ot.type;Y(),Ut.autoReset=U,Ot.enabled=Z,Ot.autoUpdate=et,Ot.needsUpdate=J,Ot.type=K}function vt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ht(U){let Z=U.target;Z.removeEventListener("dispose",ht),Kt(Z)}function Kt(U){ce(U),pt.remove(U)}function ce(U){let Z=pt.get(U).programs;Z!==void 0&&(Z.forEach(function(et){j.releaseProgram(et)}),U.isShaderMaterial&&j.releaseShaderCache(U))}this.renderBufferDirect=function(U,Z,et,J,K,mt){Z===null&&(Z=dt);let Ct=K.isMesh&&K.matrixWorld.determinant()<0,Zt=Le(U,Z,et,J,K);wt.setMaterial(J,Ct);let Wt=et.index,$t=1;if(J.wireframe===!0){if(Wt=I.getWireframeAttribute(et),Wt===void 0)return;$t=2}let jt=et.drawRange,ie=et.attributes.position,be=jt.start*$t,Oe=(jt.start+jt.count)*$t;mt!==null&&(be=Math.max(be,mt.start*$t),Oe=Math.min(Oe,(mt.start+mt.count)*$t)),Wt!==null?(be=Math.max(be,0),Oe=Math.min(Oe,Wt.count)):ie!=null&&(be=Math.max(be,0),Oe=Math.min(Oe,ie.count));let en=Oe-be;if(en<0||en===1/0)return;At.setup(K,J,Zt,et,Wt);let Tt,St=xt;if(Wt!==null&&(Tt=k.get(Wt),St=Qt,St.setIndex(Tt)),K.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*Ft()),St.setMode(V.LINES)):St.setMode(V.TRIANGLES);else if(K.isLine){let Dt=J.linewidth;Dt===void 0&&(Dt=1),wt.setLineWidth(Dt*Ft()),K.isLineSegments?St.setMode(V.LINES):K.isLineLoop?St.setMode(V.LINE_LOOP):St.setMode(V.LINE_STRIP)}else K.isPoints?St.setMode(V.POINTS):K.isSprite&&St.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Jo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))St.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Dt=K._multiDrawStarts,Ht=K._multiDrawCounts,Rt=K._multiDrawCount,pe=Wt?k.get(Wt).bytesPerElement:1,me=pt.get(J).currentProgram.getUniforms();for(let Ce=0;Ce<Rt;Ce++)me.setValue(V,"_gl_DrawID",Ce),St.render(Dt[Ce]/pe,Ht[Ce])}else if(K.isInstancedMesh)St.renderInstances(be,en,K.count);else if(et.isInstancedBufferGeometry){let Dt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Ht=Math.min(et.instanceCount,Dt);St.renderInstances(be,en,Ht)}else St.render(be,en)};function Be(U,Z,et){U.transparent===!0&&U.side===Qn&&U.forceSinglePass===!1?(U.side=Hn,U.needsUpdate=!0,Ie(U,Z,et),U.side=Ds,U.needsUpdate=!0,Ie(U,Z,et),U.side=Qn):Ie(U,Z,et)}this.compile=function(U,Z,et=null){et===null&&(et=U),p=It.get(et),p.init(Z),y.push(p),et.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),U!==et&&U.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let J=new Set;return U.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let mt=K.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let Zt=mt[Ct];Be(Zt,et,K),J.add(Zt)}else Be(mt,et,K),J.add(mt)}),p=y.pop(),J},this.compileAsync=function(U,Z,et=null){let J=this.compile(U,Z,et);return new Promise(K=>{function mt(){if(J.forEach(function(Ct){pt.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){K(U);return}setTimeout(mt,10)}bt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Fe=null;function Fi(U){Fe&&Fe(U)}function Zn(){_n.stop()}function Mc(){_n.start()}let _n=new zm;_n.setAnimationLoop(Fi),typeof self<"u"&&_n.setContext(self),this.setAnimationLoop=function(U){Fe=U,yt.setAnimationLoop(U),U===null?_n.stop():_n.start()},yt.addEventListener("sessionstart",Zn),yt.addEventListener("sessionend",Mc),this.render=function(U,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(Z),Z=yt.getCamera()),U.isScene===!0&&U.onBeforeRender(v,U,Z,E),p=It.get(U,y.length),p.init(Z),y.push(p),G.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),tt.setFromProjectionMatrix(G,Bi,Z.reversedDepth),q=this.localClippingEnabled,st=ut.init(this.clippingPlanes,q),g=nt.get(U,_.length),g.init(),_.push(g),yt.enabled===!0&&yt.isPresenting===!0){let mt=v.xr.getDepthSensingMesh();mt!==null&&ka(mt,Z,-1/0,v.sortObjects)}ka(U,Z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(O,B),Mt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Mt&&Lt.addToRenderList(g,U),this.info.render.frame++,st===!0&&ut.beginShadows();let et=p.state.shadowsArray;Ot.render(et,U,Z),st===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,K=g.transmissive;if(p.setupLights(),Z.isArrayCamera){let mt=Z.cameras;if(K.length>0)for(let Ct=0,Zt=mt.length;Ct<Zt;Ct++){let Wt=mt[Ct];lt(J,K,U,Wt)}Mt&&Lt.render(U);for(let Ct=0,Zt=mt.length;Ct<Zt;Ct++){let Wt=mt[Ct];Sc(g,U,Wt,Wt.viewport)}}else K.length>0&&lt(J,K,U,Z),Mt&&Lt.render(U),Sc(g,U,Z);E!==null&&w===0&&(Nt.updateMultisampleRenderTarget(E),Nt.updateRenderTargetMipmap(E)),U.isScene===!0&&U.onAfterRender(v,U,Z),At.resetDefaultState(),b=-1,T=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function ka(U,Z,et,J){if(U.visible===!1)return;if(U.layers.test(Z.layers)){if(U.isGroup)et=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(Z);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||tt.intersectsSprite(U)){J&&gt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(G);let Ct=W.update(U),Zt=U.material;Zt.visible&&g.push(U,Ct,Zt,et,gt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||tt.intersectsObject(U))){let Ct=W.update(U),Zt=U.material;if(J&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),gt.copy(U.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),gt.copy(Ct.boundingSphere.center)),gt.applyMatrix4(U.matrixWorld).applyMatrix4(G)),Array.isArray(Zt)){let Wt=Ct.groups;for(let $t=0,jt=Wt.length;$t<jt;$t++){let ie=Wt[$t],be=Zt[ie.materialIndex];be&&be.visible&&g.push(U,Ct,be,et,gt.z,ie)}}else Zt.visible&&g.push(U,Ct,Zt,et,gt.z,null)}}let mt=U.children;for(let Ct=0,Zt=mt.length;Ct<Zt;Ct++)ka(mt[Ct],Z,et,J)}function Sc(U,Z,et,J){let K=U.opaque,mt=U.transmissive,Ct=U.transparent;p.setupLightsView(et),st===!0&&ut.setGlobalState(v.clippingPlanes,et),J&&wt.viewport(A.copy(J)),K.length>0&&ne(K,Z,et),mt.length>0&&ne(mt,Z,et),Ct.length>0&&ne(Ct,Z,et),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function lt(U,Z,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Mn(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?oa:Wi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));let mt=p.state.transmissionRenderTarget[J.id],Ct=J.viewport||A;mt.setSize(Ct.z*v.transmissionResolutionScale,Ct.w*v.transmissionResolutionScale);let Zt=v.getRenderTarget(),Wt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(mt),v.getClearColor(P),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Mt&&Lt.render(et);let jt=v.toneMapping;v.toneMapping=Os;let ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),st===!0&&ut.setGlobalState(v.clippingPlanes,J),ne(U,et,J),Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let Oe=0,en=Z.length;Oe<en;Oe++){let Tt=Z[Oe],St=Tt.object,Dt=Tt.geometry,Ht=Tt.material,Rt=Tt.group;if(Ht.side===Qn&&St.layers.test(J.layers)){let pe=Ht.side;Ht.side=Hn,Ht.needsUpdate=!0,re(St,et,J,Dt,Ht,Rt),Ht.side=pe,Ht.needsUpdate=!0,be=!0}}be===!0&&(Nt.updateMultisampleRenderTarget(mt),Nt.updateRenderTargetMipmap(mt))}v.setRenderTarget(Zt,Wt,$t),v.setClearColor(P,L),ie!==void 0&&(J.viewport=ie),v.toneMapping=jt}function ne(U,Z,et){let J=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,mt=U.length;K<mt;K++){let Ct=U[K],Zt=Ct.object,Wt=Ct.geometry,$t=Ct.group,jt=Ct.material;jt.allowOverride===!0&&J!==null&&(jt=J),Zt.layers.test(et.layers)&&re(Zt,Z,et,Wt,jt,$t)}}function re(U,Z,et,J,K,mt){U.onBeforeRender(v,Z,et,J,K,mt),U.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),K.onBeforeRender(v,Z,et,J,U,mt),K.transparent===!0&&K.side===Qn&&K.forceSinglePass===!1?(K.side=Hn,K.needsUpdate=!0,v.renderBufferDirect(et,Z,J,K,U,mt),K.side=Ds,K.needsUpdate=!0,v.renderBufferDirect(et,Z,J,K,U,mt),K.side=Qn):v.renderBufferDirect(et,Z,J,K,U,mt),U.onAfterRender(v,Z,et,J,K,mt)}function Ie(U,Z,et){Z.isScene!==!0&&(Z=dt);let J=pt.get(U),K=p.state.lights,mt=p.state.shadowsArray,Ct=K.state.version,Zt=j.getParameters(U,K.state,mt,Z,et),Wt=j.getProgramCacheKey(Zt),$t=J.programs;J.environment=U.isMeshStandardMaterial?Z.environment:null,J.fog=Z.fog,J.envMap=(U.isMeshStandardMaterial?Q:Pe).get(U.envMap||J.environment),J.envMapRotation=J.environment!==null&&U.envMap===null?Z.environmentRotation:U.envMapRotation,$t===void 0&&(U.addEventListener("dispose",ht),$t=new Map,J.programs=$t);let jt=$t.get(Wt);if(jt!==void 0){if(J.currentProgram===jt&&J.lightsStateVersion===Ct)return Ve(U,Zt),jt}else Zt.uniforms=j.getUniforms(U),U.onBeforeCompile(Zt,v),jt=j.acquireProgram(Zt,Wt),$t.set(Wt,jt),J.uniforms=Zt.uniforms;let ie=J.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(ie.clippingPlanes=ut.uniform),Ve(U,Zt),J.needsLights=ze(U),J.lightsStateVersion=Ct,J.needsLights&&(ie.ambientLightColor.value=K.state.ambient,ie.lightProbe.value=K.state.probe,ie.directionalLights.value=K.state.directional,ie.directionalLightShadows.value=K.state.directionalShadow,ie.spotLights.value=K.state.spot,ie.spotLightShadows.value=K.state.spotShadow,ie.rectAreaLights.value=K.state.rectArea,ie.ltc_1.value=K.state.rectAreaLTC1,ie.ltc_2.value=K.state.rectAreaLTC2,ie.pointLights.value=K.state.point,ie.pointLightShadows.value=K.state.pointShadow,ie.hemisphereLights.value=K.state.hemi,ie.directionalShadowMap.value=K.state.directionalShadowMap,ie.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ie.spotShadowMap.value=K.state.spotShadowMap,ie.spotLightMatrix.value=K.state.spotLightMatrix,ie.spotLightMap.value=K.state.spotLightMap,ie.pointShadowMap.value=K.state.pointShadowMap,ie.pointShadowMatrix.value=K.state.pointShadowMatrix),J.currentProgram=jt,J.uniformsList=null,jt}function Ne(U){if(U.uniformsList===null){let Z=U.currentProgram.getUniforms();U.uniformsList=da.seqWithValue(Z.seq,U.uniforms)}return U.uniformsList}function Ve(U,Z){let et=pt.get(U);et.outputColorSpace=Z.outputColorSpace,et.batching=Z.batching,et.batchingColor=Z.batchingColor,et.instancing=Z.instancing,et.instancingColor=Z.instancingColor,et.instancingMorph=Z.instancingMorph,et.skinning=Z.skinning,et.morphTargets=Z.morphTargets,et.morphNormals=Z.morphNormals,et.morphColors=Z.morphColors,et.morphTargetsCount=Z.morphTargetsCount,et.numClippingPlanes=Z.numClippingPlanes,et.numIntersection=Z.numClipIntersection,et.vertexAlphas=Z.vertexAlphas,et.vertexTangents=Z.vertexTangents,et.toneMapping=Z.toneMapping}function Le(U,Z,et,J,K){Z.isScene!==!0&&(Z=dt),Nt.resetTextureUnits();let mt=Z.fog,Ct=J.isMeshStandardMaterial?Z.environment:null,Zt=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:qr,Wt=(J.isMeshStandardMaterial?Q:Pe).get(J.envMap||Ct),$t=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,jt=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ie=!!et.morphAttributes.position,be=!!et.morphAttributes.normal,Oe=!!et.morphAttributes.color,en=Os;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(en=v.toneMapping);let Tt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,St=Tt!==void 0?Tt.length:0,Dt=pt.get(J),Ht=p.state.lights;if(st===!0&&(q===!0||U!==T)){let Te=U===T&&J.id===b;ut.setState(J,U,Te)}let Rt=!1;J.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ht.state.version||Dt.outputColorSpace!==Zt||K.isBatchedMesh&&Dt.batching===!1||!K.isBatchedMesh&&Dt.batching===!0||K.isBatchedMesh&&Dt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Dt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Dt.instancing===!1||!K.isInstancedMesh&&Dt.instancing===!0||K.isSkinnedMesh&&Dt.skinning===!1||!K.isSkinnedMesh&&Dt.skinning===!0||K.isInstancedMesh&&Dt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Dt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Dt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Dt.instancingMorph===!1&&K.morphTexture!==null||Dt.envMap!==Wt||J.fog===!0&&Dt.fog!==mt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ut.numPlanes||Dt.numIntersection!==ut.numIntersection)||Dt.vertexAlphas!==$t||Dt.vertexTangents!==jt||Dt.morphTargets!==ie||Dt.morphNormals!==be||Dt.morphColors!==Oe||Dt.toneMapping!==en||Dt.morphTargetsCount!==St)&&(Rt=!0):(Rt=!0,Dt.__version=J.version);let pe=Dt.currentProgram;Rt===!0&&(pe=Ie(J,Z,K));let me=!1,Ce=!1,te=!1,kt=pe.getUniforms(),ue=Dt.uniforms;if(wt.useProgram(pe.program)&&(me=!0,Ce=!0,te=!0),J.id!==b&&(b=J.id,Ce=!0),me||T!==U){wt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),kt.setValue(V,"projectionMatrix",U.projectionMatrix),kt.setValue(V,"viewMatrix",U.matrixWorldInverse);let De=kt.map.cameraPosition;De!==void 0&&De.setValue(V,$.setFromMatrixPosition(U.matrixWorld)),qt.logarithmicDepthBuffer&&kt.setValue(V,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&kt.setValue(V,"isOrthographic",U.isOrthographicCamera===!0),T!==U&&(T=U,Ce=!0,te=!0)}if(K.isSkinnedMesh){kt.setOptional(V,K,"bindMatrix"),kt.setOptional(V,K,"bindMatrixInverse");let Te=K.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),kt.setValue(V,"boneTexture",Te.boneTexture,Nt))}K.isBatchedMesh&&(kt.setOptional(V,K,"batchingTexture"),kt.setValue(V,"batchingTexture",K._matricesTexture,Nt),kt.setOptional(V,K,"batchingIdTexture"),kt.setValue(V,"batchingIdTexture",K._indirectTexture,Nt),kt.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&kt.setValue(V,"batchingColorTexture",K._colorsTexture,Nt));let se=et.morphAttributes;if((se.position!==void 0||se.normal!==void 0||se.color!==void 0)&&ft.update(K,et,pe),(Ce||Dt.receiveShadow!==K.receiveShadow)&&(Dt.receiveShadow=K.receiveShadow,kt.setValue(V,"receiveShadow",K.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(ue.envMap.value=Wt,ue.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&Z.environment!==null&&(ue.envMapIntensity.value=Z.environmentIntensity),Ce&&(kt.setValue(V,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&He(ue,te),mt&&J.fog===!0&&at.refreshFogUniforms(ue,mt),at.refreshMaterialUniforms(ue,J,F,z,p.state.transmissionRenderTarget[U.id]),da.upload(V,Ne(Dt),ue,Nt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(da.upload(V,Ne(Dt),ue,Nt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&kt.setValue(V,"center",K.center),kt.setValue(V,"modelViewMatrix",K.modelViewMatrix),kt.setValue(V,"normalMatrix",K.normalMatrix),kt.setValue(V,"modelMatrix",K.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Te=J.uniformsGroups;for(let De=0,ln=Te.length;De<ln;De++){let Ee=Te[De];ee.update(Ee,pe),ee.bind(Ee,pe)}}return pe}function He(U,Z){U.ambientLightColor.needsUpdate=Z,U.lightProbe.needsUpdate=Z,U.directionalLights.needsUpdate=Z,U.directionalLightShadows.needsUpdate=Z,U.pointLights.needsUpdate=Z,U.pointLightShadows.needsUpdate=Z,U.spotLights.needsUpdate=Z,U.spotLightShadows.needsUpdate=Z,U.rectAreaLights.needsUpdate=Z,U.hemisphereLights.needsUpdate=Z}function ze(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(U,Z,et){let J=pt.get(U);J.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),pt.get(U.texture).__webglTexture=Z,pt.get(U.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,Z){let et=pt.get(U);et.__webglFramebuffer=Z,et.__useDefaultFramebuffer=Z===void 0};let tn=V.createFramebuffer();this.setRenderTarget=function(U,Z=0,et=0){E=U,S=Z,w=et;let J=!0,K=null,mt=!1,Ct=!1;if(U){let Wt=pt.get(U);if(Wt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(V.FRAMEBUFFER,null),J=!1;else if(Wt.__webglFramebuffer===void 0)Nt.setupRenderTarget(U);else if(Wt.__hasExternalTextures)Nt.rebindTextures(U,pt.get(U.texture).__webglTexture,pt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ie=U.depthTexture;if(Wt.__boundDepthTexture!==ie){if(ie!==null&&pt.has(ie)&&(U.width!==ie.image.width||U.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(U)}}let $t=U.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Ct=!0);let jt=pt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(jt[Z])?K=jt[Z][et]:K=jt[Z],mt=!0):U.samples>0&&Nt.useMultisampledRTT(U)===!1?K=pt.get(U).__webglMultisampledFramebuffer:Array.isArray(jt)?K=jt[et]:K=jt,A.copy(U.viewport),C.copy(U.scissor),R=U.scissorTest}else A.copy(X).multiplyScalar(F).floor(),C.copy(rt).multiplyScalar(F).floor(),R=ot;if(et!==0&&(K=tn),wt.bindFramebuffer(V.FRAMEBUFFER,K)&&J&&wt.drawBuffers(U,K),wt.viewport(A),wt.scissor(C),wt.setScissorTest(R),mt){let Wt=pt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Wt.__webglTexture,et)}else if(Ct){let Wt=Z;for(let $t=0;$t<U.textures.length;$t++){let jt=pt.get(U.textures[$t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$t,jt.__webglTexture,et,Wt)}}else if(U!==null&&et!==0){let Wt=pt.get(U.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Wt.__webglTexture,et)}b=-1},this.readRenderTargetPixels=function(U,Z,et,J,K,mt,Ct,Zt=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ct!==void 0&&(Wt=Wt[Ct]),Wt){wt.bindFramebuffer(V.FRAMEBUFFER,Wt);try{let $t=U.textures[Zt],jt=$t.format,ie=$t.type;if(!qt.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=U.width-J&&et>=0&&et<=U.height-K&&(U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Zt),V.readPixels(Z,et,J,K,Yt.convert(jt),Yt.convert(ie),mt))}finally{let $t=E!==null?pt.get(E).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(U,Z,et,J,K,mt,Ct,Zt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=pt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ct!==void 0&&(Wt=Wt[Ct]),Wt)if(Z>=0&&Z<=U.width-J&&et>=0&&et<=U.height-K){wt.bindFramebuffer(V.FRAMEBUFFER,Wt);let $t=U.textures[Zt],jt=$t.format,ie=$t.type;if(!qt.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,be),V.bufferData(V.PIXEL_PACK_BUFFER,mt.byteLength,V.STREAM_READ),U.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Zt),V.readPixels(Z,et,J,K,Yt.convert(jt),Yt.convert(ie),0);let Oe=E!==null?pt.get(E).__webglFramebuffer:null;wt.bindFramebuffer(V.FRAMEBUFFER,Oe);let en=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await um(V,en,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,be),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,mt),V.deleteBuffer(be),V.deleteSync(en),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,Z=null,et=0){let J=Math.pow(2,-et),K=Math.floor(U.image.width*J),mt=Math.floor(U.image.height*J),Ct=Z!==null?Z.x:0,Zt=Z!==null?Z.y:0;Nt.setTexture2D(U,0),V.copyTexSubImage2D(V.TEXTURE_2D,et,0,0,Ct,Zt,K,mt),wt.unbindTexture()};let he=V.createFramebuffer(),xe=V.createFramebuffer();this.copyTextureToTexture=function(U,Z,et=null,J=null,K=0,mt=null){mt===null&&(K!==0?(Jo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=K,K=0):mt=0);let Ct,Zt,Wt,$t,jt,ie,be,Oe,en,Tt=U.isCompressedTexture?U.mipmaps[mt]:U.image;if(et!==null)Ct=et.max.x-et.min.x,Zt=et.max.y-et.min.y,Wt=et.isBox3?et.max.z-et.min.z:1,$t=et.min.x,jt=et.min.y,ie=et.isBox3?et.min.z:0;else{let se=Math.pow(2,-K);Ct=Math.floor(Tt.width*se),Zt=Math.floor(Tt.height*se),U.isDataArrayTexture?Wt=Tt.depth:U.isData3DTexture?Wt=Math.floor(Tt.depth*se):Wt=1,$t=0,jt=0,ie=0}J!==null?(be=J.x,Oe=J.y,en=J.z):(be=0,Oe=0,en=0);let St=Yt.convert(Z.format),Dt=Yt.convert(Z.type),Ht;Z.isData3DTexture?(Nt.setTexture3D(Z,0),Ht=V.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Nt.setTexture2DArray(Z,0),Ht=V.TEXTURE_2D_ARRAY):(Nt.setTexture2D(Z,0),Ht=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Z.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Z.unpackAlignment);let Rt=V.getParameter(V.UNPACK_ROW_LENGTH),pe=V.getParameter(V.UNPACK_IMAGE_HEIGHT),me=V.getParameter(V.UNPACK_SKIP_PIXELS),Ce=V.getParameter(V.UNPACK_SKIP_ROWS),te=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),V.pixelStorei(V.UNPACK_SKIP_ROWS,jt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ie);let kt=U.isDataArrayTexture||U.isData3DTexture,ue=Z.isDataArrayTexture||Z.isData3DTexture;if(U.isDepthTexture){let se=pt.get(U),Te=pt.get(Z),De=pt.get(se.__renderTarget),ln=pt.get(Te.__renderTarget);wt.bindFramebuffer(V.READ_FRAMEBUFFER,De.__webglFramebuffer),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Ee=0;Ee<Wt;Ee++)kt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.get(U).__webglTexture,K,ie+Ee),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,pt.get(Z).__webglTexture,mt,en+Ee)),V.blitFramebuffer($t,jt,Ct,Zt,be,Oe,Ct,Zt,V.DEPTH_BUFFER_BIT,V.NEAREST);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||U.isRenderTargetTexture||pt.has(U)){let se=pt.get(U),Te=pt.get(Z);wt.bindFramebuffer(V.READ_FRAMEBUFFER,he),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,xe);for(let De=0;De<Wt;De++)kt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,se.__webglTexture,K,ie+De):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,se.__webglTexture,K),ue?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Te.__webglTexture,mt,en+De):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,mt),K!==0?V.blitFramebuffer($t,jt,Ct,Zt,be,Oe,Ct,Zt,V.COLOR_BUFFER_BIT,V.NEAREST):ue?V.copyTexSubImage3D(Ht,mt,be,Oe,en+De,$t,jt,Ct,Zt):V.copyTexSubImage2D(Ht,mt,be,Oe,$t,jt,Ct,Zt);wt.bindFramebuffer(V.READ_FRAMEBUFFER,null),wt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ue?U.isDataTexture||U.isData3DTexture?V.texSubImage3D(Ht,mt,be,Oe,en,Ct,Zt,Wt,St,Dt,Tt.data):Z.isCompressedArrayTexture?V.compressedTexSubImage3D(Ht,mt,be,Oe,en,Ct,Zt,Wt,St,Tt.data):V.texSubImage3D(Ht,mt,be,Oe,en,Ct,Zt,Wt,St,Dt,Tt):U.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,mt,be,Oe,Ct,Zt,St,Dt,Tt.data):U.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,mt,be,Oe,Tt.width,Tt.height,St,Tt.data):V.texSubImage2D(V.TEXTURE_2D,mt,be,Oe,Ct,Zt,St,Dt,Tt);V.pixelStorei(V.UNPACK_ROW_LENGTH,Rt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,pe),V.pixelStorei(V.UNPACK_SKIP_PIXELS,me),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ce),V.pixelStorei(V.UNPACK_SKIP_IMAGES,te),mt===0&&Z.generateMipmaps&&V.generateMipmap(Ht),wt.unbindTexture()},this.initRenderTarget=function(U){pt.get(U).__webglFramebuffer===void 0&&Nt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Nt.setTextureCube(U,0):U.isData3DTexture?Nt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Nt.setTexture2DArray(U,0):Nt.setTexture2D(U,0),wt.unbindTexture()},this.resetState=function(){S=0,w=0,E=null,wt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var gr=(...n)=>new N(...n),S0=n=>n?9.43:5.64;function Ph(n,t){let e=Math.min(.94,6/n),i=Math.max(n*e,2),s=t?Math.min(2.94,2.22+.095*n):n>9?2.74:2.36,r=S0(t),o=t?.816:i*.5+s*.5+.53,a=t?-2.63:-.37,l=t?-s*.5-2.89:1.64,c=Math.max(4.08,Math.min(5.4,i));return{pitch:e,len:i,size:s,rise:r,center:o,panelX:a,mid:l,span:c}}function Mf(n,t){let{pitch:e,len:i,size:s,center:r,panelX:o,mid:a,span:l}=Ph(n,t),c=[];function h(u,d,m,x,g,p){for(let _ of[u,d])for(let y of[m,x])for(let v of[g,p])c.push(gr(_,y,v))}h(-1.62,1.47,-.884,.111,-i*.5-.32,i*.5+.11),h(-1.7,-1.28,-2.33,-.82,-l*.5-.09,l*.5+.09),h(o-.29,o+.29,a-s*.5-.35,a+s*.5+.47,r-s*.5-.15,r+s*.5+.15);let f=e*(n-1);for(let u=0;u<=16;u++){let d=u/16,m=(n===1?.46:1.5+.75*f)*Math.sin(d*Math.PI)+.072;for(let x of[-1.21,1.23])c.push(gr(x,m,f*(d-.5)))}return c}function Gm(n,t,e,i){let s=e/i<.76,{rise:r}=Ph(n,s),o=gr(-7.97+7*t,.62+r,0),a=(s?gr(-14.22,3.84,4.18):gr(-11.9,3.75,5.9)).normalize(),l=i<=460?60:i<=600?e<=560?135:78:s?.12*i+99:e<1e3?152:93,c=i-(i<=460?124:i<=600?153:e<761?.02*i+168:.04*i+172),h=e>850&&i>680?174:46,f=e-(e>760?77:47);return Vs(o,Mf(n,s),a,e,i,{left:h,rightEdge:f,top:l,bottom:c},8.9)}function Vs(n,t,e,i,s,{left:r,rightEdge:o,top:a,bottom:l},c){let h=gr().crossVectors(gr(0,1,0),e).normalize(),f=gr().crossVectors(e,h),u=.5*s/Math.tan(21*Math.PI/180);function d(p,_,y){let v=_/u,M=y/u,S=-1/0,w=1/0;for(let E of t){let b=E.dot(p),T=E.dot(e);S=Math.max(S,b+M*T),w=Math.min(w,b+v*T)}return{d:(S-w)/(M-v),shift:E=>(S+w-(M+v)*E)*.5}}let m=d(h,r-i*.5,o-i*.5),x=d(f,s*.5-l,s*.5-a),g=Math.max(c,m.d,x.d);return n.addScaledVector(h,m.shift(g)).addScaledVector(f,x.shift(g)),{position:n,offset:e.multiplyScalar(g)}}var hs=["Before self-attention","Before feed-forward","Before cross-attention"],us=(n,t=0)=>-9.6+7*n+[0,3.42,2.805][t];function ds(n,t,e,i=0){let s=n.layers[t],r=s.rows[e]?e:n.tokens.length-1,o=s.rows[r];i===2&&!o.cross&&(i=0),i!==1&&i!==2&&(i=0);let a=i===1?o.residual:i===2?o.selfResidual:t?n.layers[t-1].rows[r].output:n.input[r],l=i===1?o.post:i===2?o.cross.pre:s.cache[r].pre,c=n.cfg.norm==="LayerNorm",h=c?l.mean:0,f=a.reduce((d,m)=>d+m*m,0)/a.length,u=Math.sqrt((c?l.variance:f)+1e-5);return{site:i,token:r,name:hs[i],input:a,stat:l,center:h,ms:f,divisor:u}}var co=5.88;function Wm(n,t,e){let i=new N(us(n),co+1.87,0),s=[];for(let d of[-.292,.28])for(let m of[-1.972,1.972])for(let x of[-3.545,3.545])s.push(new N(d,m,x));let r=t/e<.8,o=t>=532&&e>=318&&e<=460,a=(r?new N(-1,.076,.078):new N(-1,.188,.314)).normalize(),l=t>=855&&e>618,c=o?Math.max(176,t*.097+118):l?180:46,h=o?t-161:t-(t>760?78:48),f=o?t>750?87:65:e<=600?129:t<=760?195:t<1024?175:117,u=e-(o?101:e<=460?144:e<=600?174:e*.04+175);return Vs(i,s,a,t,e,{left:c,rightEdge:h,top:Math.min(u-84,f),bottom:u},10.43)}function Xm(n){let t=-1,e=0,i=0,s,r,o,a,l=()=>t<0?o-1:t;function c(f=t,u=e,d=i){t=Math.max(-1,Math.min(f,o-1)),e=Math.max(0,Math.min(u,15)),i=a.includes(d)?d:0,s.value=String(i),r.selectedIndex=t+1,r.title=r.selectedOptions[0].textContent,s.title=hs[i],n(l(),e,i)}function h(f,u){a=u.encoder?[0,2,1]:[0,1],o=u.tokens.length,s=document.createElement("select"),s.id="normPlace",s.setAttribute("aria-label","Normalize before");for(let d of a)s.add(new Option(["Self","MLP","Cross"][d],d));s.onchange=()=>c(t,e,Number(s.value)),r=document.createElement("select"),r.id="gateToken",r.setAttribute("aria-label","Normalize token"),r.add(new Option("Last \xB7 "+u.tokens.at(-1))),u.tokens.forEach((d,m)=>r.add(new Option(m+1+" \xB7 "+d))),r.onchange=()=>c(r.selectedIndex-1),f.append(s,r),c()}return{mount:h,choose:c,match(f,u,d){c(t===-1&&f===l()?-1:f,u,d)},reset(){t=-1,e=i=0},link:()=>({query:t,component:e,site:i}),inspect:()=>({row:l(),key:{channel:e,site:i}}),step(f,u,d=!1){let m=d?a[(a.indexOf(i)+1)%a.length]:i;c(u?(l()-u+o)%o:t,(e+f+16)%16,m)}}}function qm(n,t,e){let i=t===e,s=i?.46:1.5+Math.abs(e-t)*.75;return(r,o=new N)=>{let a=Math.sin(Math.PI*r);return o.set(n+(i?.14*Math.sin(2*Math.PI*r):.08*a),.62+s*a,t+(e-t)*r)}}function Ym(n,t,e){let i=.71+.57*Math.abs(e-t);return(s,r=new N)=>r.set(n+.13*Math.sin(2*Math.PI*s),3.226+i*Math.sin(Math.PI*s),t+(e-t)*s)}function Km(n,t,e){let i=5.04+.61*e;return(s,r=new N)=>r.set(n+t*(1-s),4.09-3.39*s+i*Math.sin(s**1.7*Math.PI),-7.1+4.4*s)}var je=7,fn=13,Zm=1088/2;function jm(n,t,e){let i={self:[[],[],[]],encoder:[[],[],[]],cross:[[],[],[]]},s=new N,r=new Map;function o(l,c,h,f,u,d,m,x){r.has(m)||r.set(m,new it(m)),i[l][c].push({l:c,head:h,token:f,key:u,weight:d,tint:r.get(m),point:x})}function a(l,c){let{step:h,phase:f}=l,u=h.transfer;if(!u)return 0;let d=u==="self",m=d?e.getComponent(h.layer):0,x=Math.max(1,h.tokens.length-1),g=0;for(let p of i[u][h.layer]){let{l:_,head:y,token:v,key:M,weight:S,tint:w,point:E}=p;if(v<h.skip||S<=0||d&&(!n(p)||t.x===_*4+y+1&&t.z>=0&&t.z!==M))continue;let b=1.2*f-.11*v/x-.03*y,T=Math.sqrt(S);for(let A=0;A<je;A++){let C=A/(je-1),R=b-C*.105;if(R<0||R>=1.042)continue;E(Math.min(1,R),s);let P=Se.smoothstep(R,0,.036)*(1-Se.smoothstep(R,1,1.042)),L=(.11+1.56*T)*P*(1-.9*C)**2,D=(.53+.56*T)*(1-.45*C);c[g++]=s.x,c[g++]=s.y+m,c[g++]=s.z,c[g++]=-8,c[g++]=D,c[g++]=R,c[g++]=S,c[g++]=w.r*L,c[g++]=w.g*L,c[g++]=w.b*L,c[g++]=y,c[g++]=v,c[g++]=M}}if(g>c.length)throw new Error("Attention pulse capacity exceeded");return g/fn}return{register:o,write:a,pipes:[]}}function pa(n,t,e,i=-1,s="Attention"){let r=s==="Encoder",o=s==="Cross-attention",a=r?n.encoder:n,{rows:l,cache:c,memory:h}=a.layers[t],f=l[i]?i:l.length-1,u=l[f],d=(o?u.cross:u).heads[e],m=o?d.q:c[f].Q[e],x=o?e:d.group,{scores:g,weights:p,value:_}=d,y=Math.max(...g),v=g.map(E=>Math.exp(E-y)),M=v.reduce((E,b)=>E+b,0),S=p.indexOf(Math.max(...p)),w=(o?h:c).map((E,b)=>{let T=E.K[x],A=E.V[x],C=m.map((B,X)=>B*T[X]),R=C.reduce((B,X)=>B+X,0),P=R/Math.sqrt(m.length),L=g[b],D=p[b],z=L===-1/0?b>f?"Future key":"Outside window":"",F=L-y,O=A.map(B=>D*B);return{k:b,K:T,V:A,products:C,dot:R,raw:P,mask:z,score:L,shift:F,exp:v[b],weight:D,contribution:O}});return{layer:t,h:e,q:f,group:x,Q:m,value:_,max:y,sum:M,best:S,terms:w}}var w0=(...n)=>new N(...n),xr=Math.PI*2,Ih=Math.PI*.5,T0=11.74,E0=n=>-7.97+7*n,li=(n,t,e=0)=>w0(n*Math.cos(t),n*Math.sin(t),e),S8=(n,t,e,i)=>w0(E0(n)-i,T0+e,t),Hs=.451,Jm=.301;function $m(n,t,e=0,i=-1,s=-1){let r=pa(n,t,e,i),o=r.terms[s]?s:r.best,a=xr/r.terms.length,l=Math.max(1e-10,...r.terms.flatMap(d=>d.products.map(Math.abs))),c=Ih,h=Math.min(a*.945,1.23),f=Math.min(h*.91,.815),u=r.terms.map(d=>{let m=Ih-a*d.k,x=c-d.weight*xr,g=d.products.map((y,v)=>{let M=m-(v-1.5)*Math.min(.109,a*.209);return{v:y,a:M,depth:.032+.315*Math.abs(y)/l}}),p=m-.5*f,_={...d,u:m,start:c,stop:x,products:g,expStart:p,expEnd:p+d.exp*f};return c=x,_});return{row:r,selected:o,step:a,blades:u,width:h,expWidth:f}}function Qm({blades:n,step:t,selected:e},i){let s=Math.hypot(i.x,i.y);if(s>3.64)return-1;if(s<1.29)return e;let r=Math.atan2(i.y,i.x),o=(Ih-r+xr)%xr;if(s<1.765){let a=n.findIndex(l=>o<Ih-l.stop&&l.weight>0);return a<0?n.findLast(l=>l.weight>0).k:a}return Math.floor(o/t+.5)%n.length}function t2(n,t,e){let i=S8(n,0,0,0),s=t/e<.78,r=e<=460,o=(s?w0(-1,.096,.104):w0(-1,.156,.279)).normalize(),a=[];for(let u=0;u<64;u++)for(let d of[-.58,.74]){let m=u*xr/64;a.push(w0(-d,3.78*Math.sin(m),3.78*Math.cos(m)))}let l=t>850&&e>680?174:47,c=t-(t>760?77:47),h=r?61:e<=600?t<=560?125:79:s?.11*e+98:t<1e3?152:96,f=e-(e>560?49:20)-(r?121:e<=600?151:t<761?.02*e+168:.04*e+170);return Vs(i,a,o,t,e,{left:l,rightEdge:c,top:h,bottom:f},8.9)}var s2=new it("#ff6889"),w8=new it("#62ffdb"),e2=new it("#e7faff"),Sf=new it("#ffcd75"),qi=(n,t,e)=>n+(t-n)*e,n2=n=>n<0?s2:w8,i2=(n,t)=>n+Math.atan2(Math.sin(t-n),Math.cos(t-n)),A0=n=>-(.5+(1.5-n)*.128)*Math.PI;function Lh(n){return n<.27?"Four Q \xD7 K products":n<.35?"Divide by \u221A4 \xB7 apply mask":n<.56?"exp(score \u2212 max)":n<.69?"Sum over keys":n<.87?"Divide by the sum":"Weight \xD7 V"}function wf({step:n,phase:t},e,i,s=1){if(!e||n.transfer!=="self"||e.row.layer!==n.layer||e.row.q<n.skip||t<=0||t>=1||s<=0)return 0;let{row:r,selected:o}=e,a=E0(r.layer),l=0,c=Math.min(1,t*23,(1-t)*23);for(let h of e.blades){let d=function(m,x,g,p,_,y,v,M){i[l++]=a-g*s,i[l++]=T0+m*Math.sin(x)*s,i[l++]=m*Math.cos(x)*s,i[l++]=-8;let S=Math.sqrt(Math.tanh(Math.abs(y)));i[l++]=(.264+.259*S)*(f?1.23:1)*(1-.4*_),i[l++]=p,i[l++]=y;let w=u*(.19+.91*S)*(1-.83*_)**2;i[l++]=w*v.r,i[l++]=w*v.g,i[l++]=w*v.b,i[l++]=h.k,i[l++]=r.h,i[l++]=M},f=h.k===o,u=s*c*(f?1.64:.923);for(let m=0;m<je;m++){let x=m/(je-1),g=t-.047*x;if(g<0)break;if(g<.27){let p=Math.min(1,g/.155),_=Math.max(0,(g-.155)/.115);for(let y=0;y<4;y++){let v=h.products[y],M=qi(.325+v.depth,.341,_)+.132*Math.sin(Math.PI*_);d(2.836-.307*p-.185*_,qi(v.a,h.u,_),M,g,x,v.v,n2(v.v),20+y)}}else if(g<.35){let p=(g-.27)/.08;d(qi(2.344,2.17,p),qi(h.u,h.mask?h.u:h.expStart,p),.341,g,x,h.raw,h.mask?s2:e2,24)}else if(!h.mask)if(g<.56)d(2.17,qi(h.expStart,h.expEnd,(g-.35)/.21),.341,g,x,h.exp,Sf,25);else if(g<.69){let p=(g-.56)/.13,_=qi(h.expEnd,i2(h.expEnd,h.start),p),y=qi(.341,Hs+.038,p)+.429*Math.sin(Math.PI*p);d(qi(2.17,1.54,p),_,y,g,x,h.exp,Sf,25)}else if(g<.87)d(1.54,qi(h.start,h.stop,(g-.69)/.18),Hs+.038,g,x,h.weight,f?Sf:e2,26);else{let p=(g-.87)/.13;for(let _=0;_<4;_++){let y=h.contribution[_],v=qi(h.stop,i2(h.stop,A0(_)),p);d(1.54-.265*p,v,qi(Hs+.038,.633,p)+.318*Math.sin(Math.PI*p),g,x,y,n2(y),27+_)}}}}if(l>i.length)throw new Error("Score trace capacity exceeded");return l/fn}var Tf=n=>document.getElementById(n),Gs=n=>n!==0&&Math.abs(n)<1e-4?n.toExponential(1):n.toFixed(4);function r2(n,t,e){return e<.27?"\u03A3 Q \xD7 K = "+Gs(t.dot):e<.35?Gs(t.dot)+" \xF7 \u221A4 = "+Gs(t.raw):t.mask?t.mask+" \xB7 \u2212\u221E \u2192 0%":e<.56?"exp("+Gs(t.shift)+") = "+Gs(t.exp):e<.69?"Sum of exp = "+Gs(n.sum):e<.87?Gs(t.exp)+" \xF7 "+Gs(n.sum)+" = "+(100*t.weight).toFixed(2)+"%":"Weight \xD7 V\u2081 = "+Gs(t.contribution[0])}function o2(n){let t=Tf("scorePlay"),e=Tf("scoreStep"),i=Tf("scoreRead"),s=9e3,r,o,a,l=null,c=null,h,f=-1,u=()=>c!==null,d=()=>l===null;function m(){let v=u()?d()?"Resume score calculation":"Pause score calculation":"Play score calculation";t.title=v+" \xB7 P",t.setAttribute("aria-label",v),t.classList.toggle("running",!d()),e.hidden=!u()}function x(){u()&&(l=c=null,i.textContent=a,i.title="exp(score \u2212 maximum) \xF7 sum = probability",e.value=0,n(null),m())}function g(v,M,S){(h!==v||r?.layer!==M.layer||r.q!==M.q||r.h!==M.h||o.k!==S.k)&&x(),r=M,o=S,h=v,a=r2(r,o,.76),i.textContent=a,i.classList.toggle("blocked",!!o.mask),i.title="exp(score \u2212 maximum) \xF7 sum = probability",f=-1,u()&&p()}function p(){let v=c/s;n(v);let M=Lh(v);f!==M&&(f=M,i.title=M,i.textContent=r2(r,o,v),e.setAttribute("aria-valuetext",M+" \xB7 "+i.textContent)),e.value=Math.round(c)}function _(){d()||(l=null,m())}function y(){if(r){if(!d())return _();(!u()||c>=s)&&(c=0,f=-1),l=performance.now()-c,p(),m()}}return t.onclick=()=>{y(),t.blur()},e.oninput=()=>{l=null,c=e.valueAsNumber,p(),m()},document.addEventListener("visibilitychange",()=>{document.hidden&&_()}),m(),{set:g,freeze:_,clear:x,toggle:y,active:u,paused:d,tick(v,M){if(u()){if(!M||!d()&&(c=Math.max(0,v-l),c>=s))return x();p()}}}}var lo=n=>document.getElementById(n);function a2(n,t,e,i){let s=o2(i),r=null,o=0,a=0,l=-1,c=-1,h=lo("scorebar"),f=lo("scoreQuery"),u=lo("scoreKey"),d=lo("scoreHead"),m=document.createElement("button");m.id="scoreEnter",m.title="Explore softmax scores",m.setAttribute("aria-label",m.title),m.innerHTML="<span>Scores</span><b aria-hidden='true'>\u03A3</b>",m.onclick=()=>t(!0),lo("headbar").append(m),lo("scoreReturn").onclick=()=>t(!1),lo("inspectScore").onclick=()=>e(o,a,l,c);function x(p,_,y=-1){if(!r)return;let v=pa(r,o,Math.max(0,p),_);a=v.h,l=v.q,c=v.terms[y]?y:v.best,d.selectedIndex=a,f.selectedIndex=l,u.selectedIndex=c,f.title="Q"+(l+1)+" \xB7 "+r.tokens[l],u.title="K"+(c+1)+" \xB7 "+r.tokens[c],s.set(r,v,v.terms[c]),n(o,a,l,c)}d.onchange=()=>x(d.selectedIndex,l,c),f.onchange=()=>x(a,f.selectedIndex,c),u.onchange=()=>x(a,l,u.selectedIndex);function g(p,_,y){if(h.hidden=!p,!p){s.clear(),r=null;return}if(p!==r)for(let[v,M]of[[f,"Q"],[u,"K"]])v.replaceChildren(),p.tokens.forEach((S,w)=>v.add(new Option(M+(w+1)+" \xB7 "+S)));r=p,o=_,y?x(y.head,y.query,y.key):x(a,l,c)}return{load:g,review:s,choose:x,step(p,_){if(!r)return;let y=r.tokens.length;x(a,(l-_+y)%y,(c+p+y)%y)},state:()=>({head:a,query:l,key:c})}}function kh(n){let t=n&128?-1:1,e=n>>3&15,i=n&7;if(e===15&&i===7)return NaN;let s=e===0?i*2**-9:(1+i/8)*2**(e-7);return t*s}var Dh=Array.from({length:127},(n,t)=>kh(t));function T8(n){if(Number.isNaN(n))return 127;let t=n<0||Object.is(n,-0)?128:0,e=Math.abs(n),i=0,s=126;if(e>=Dh[s])return t|s;for(;s-i>1;){let o=i+s>>1;e<Dh[o]?s=o:i=o}let r=(Dh[s]+Dh[i])*.5;return t|(e>r||e===r&&i%2?s:i)}function c2(n,t,e,i){let s=e.precision,r={FP32:32,FP8:8,INT8:8,INT4:4}[s],o=r===32?0:4,a=r*t/8+o,l=e.layout==="Paged"?4:n,c=Array.from({length:Math.ceil(n/l)},(h,f)=>{let u=i?.pages[f];if(u&&l===i.pageSize&&(f+1)*l<=i.count)return u;let d=new Uint8Array(l*a);return u&&d.set(u.subarray(0,d.length)),d});return{count:n,width:t,stride:a,bits:r,precision:s,header:o,pageSize:l,pages:c,bytes:c.length*l*a}}function Ef(n,t){let e=n.pages[Math.floor(t/n.pageSize)];return new DataView(e.buffer,t%n.pageSize*n.stride,n.stride)}function l2(n,t,e){let i=Ef(n,t),{bits:s}=n;if(s===32){e.forEach((l,c)=>i.setFloat32(c*4,l,!0));return}let r=n.precision==="FP8",o=r?448:2**(s-1)-1,a=Math.fround(Math.max(...e.map(Math.abs))/o)||1;i.setFloat32(0,a,!0),e.forEach((l,c)=>{if(r){i.setUint8(4+c,T8(l/a));return}let h=Math.max(-o,Math.min(o,Math.round(l/a)));if(s===8)i.setInt8(4+c,h);else{let f=4+Math.floor(c/2);i.setUint8(f,c%2?i.getUint8(f)&15|(h&15)<<4:h&15)}})}function C0(n,t){let e=Ef(n,t),{bits:i,width:s}=n,r=i===32?1:e.getFloat32(0,!0);if(n.precision==="FP8"){let a=Array.from({length:s},(l,c)=>e.getUint8(4+c));return{scale:r,codes:a,values:a.map(l=>kh(l)*r)}}let o=Array.from({length:s},(a,l)=>{if(i===32)return e.getFloat32(l*4,!0);if(i===8)return e.getInt8(4+l);let c=e.getUint8(4+Math.floor(l/2))>>4*(l%2)&15;return c>=8?c-16:c});return{scale:r,codes:o,values:o.map(a=>a*r)}}function Fh(n,t,e=-1){let{store:i,cache:s}=n,{header:r,bits:o}=i,a=C0(i,t),l=s[t].payload,c=l.map((M,S)=>a.values[S]-M),h=Math.max(...c.map(Math.abs)),f=Math.sqrt(c.reduce((M,S)=>M+S*S,0)/l.length),u=e>=0&&e<l.length?e:c.findIndex(M=>Math.abs(M)===h),d=r+Math.floor(u*o/8),m=Ef(i,t),x=o===32?m.getUint32(d,!0):m.getUint8(d),p=(o===4?x>>4*(u%2)&15:x).toString(2).padStart(o,"0"),y=(s[t].latent?"Latent":u<l.length/2?"K":"V")+" "+(1+u%(s[t].latent?l.length:l.length/2)),v=t%i.pageSize*i.stride+d;return{packet:a,reference:l,errors:c,rmse:f,maximum:h,d:u,binary:p,raw:x,pageByte:v,name:y}}var h2=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space"],R0=["the","future","is","built","with","light","we","explore","a","world","of","machines","learn","to","see","through","time","and","space","intelligence"],P0={parameters:8304,steps:360,batch:24,smoothing:.06,train:{sentences:76,targets:502,initial:{nll:3.4335336471873563,correct:14},trained:{nll:.4134227856651758,correct:412}},heldout:{sentences:8,targets:53,initial:{nll:3.4137823109956105,correct:0},trained:{nll:1.1742842985463529,correct:31}}},Af={embed:[[1.4816387,1.0516322,-.088953,-.1055399,.8751349,-1.0434721,.6389305,-.2696727,1.6018732,-.3338444,1.172513,.3070819,.5121118,-.2544241,-.9141603,-1.2850385],[1.2574951,.4144777,-1.6755176,-1.3632311,-1.1019977,-.1299057,-1.5517114,-.057777,-.4608615,.6662968,.2041702,1.7655039,-.4104195,.5721078,1.7139566,.9034566],[-.2740367,-1.0469138,.6296391,1.0761231,1.4257665,.5851483,.7602259,1.031106,-1.1008029,1.3578238,1.0252071,.4746633,1.5285731,-1.511814,-1.1659319,-.6344916],[1.3665089,1.0930386,1.2218383,-1.2098194,-.5507822,-.7538205,-.2655476,.4001207,1.1598476,-1.3212904,-1.2848571,-.1562932,.8365398,1.2181413,.0387857,-.7220967],[.9321784,-.1220118,-1.624363,-.9357034,.4766717,.7197446,-.7373363,1.6246165,1.4105727,1.5733164,1.3677575,-.2099875,1.2442349,.0698614,.2895611,-1.0791838],[1.3697634,-1.5599383,.9051297,-1.1843497,-1.6341589,-1.2925183,.0054818,1.2131264,-1.5452824,1.514996,.9152549,.6781398,-.5073745,1.4403748,1.740967,1.0399139],[-1.0863051,.1859136,1.4421733,-1.4005218,.2180083,-.7147058,1.2104857,-1.051115,.9269998,-.1512618,-.35074,.7647527,.4126283,-1.3802045,-1.5011886,.5284612],[.9788448,.371297,1.3845298,-.3848499,.9288109,-1.1654912,.7438305,-1.2642905,-1.4400582,.5753879,-.2379372,1.1733892,1.2363594,-.4794426,1.6236408,-1.0089744],[-.7615453,-1.0704078,.2661759,-1.3056906,.1842394,-1.119637,.4196887,.6056001,-1.454944,.0549651,.4257743,1.6586925,-1.0914699,.0977107,-.9948928,.575984],[.7322228,-.7434107,.4215909,-.529413,-.4375668,1.2761967,.8947033,-1.2605204,-.8897985,-1.0924063,1.5807631,.6264744,.1166653,.5364954,-.5630983,-.0774003],[1.3101116,.6504685,.2682183,-1.1117977,-.1793078,.735519,.9077438,-1.0125209,-.7094179,-1.3240229,1.5690925,-1.4169001,.465242,.5681492,-1.0424024,-.3211529],[.9073127,-.7724109,-1.5584749,.664272,.1603172,-1.5813709,1.1536933,.2448727,-.6862199,.8286369,.382579,-1.0553897,1.0139745,.7986514,.8241251,-.029357],[-.478174,-.1655951,.3837212,-1.7003839,1.5926204,-.5683333,1.3535053,-.9512512,-.5392389,1.3421555,-1.5259448,-.3576371,-1.4921702,1.8329004,.8829633,-.9316499],[.0950436,-1.4173418,.999107,-.4262335,.6966917,1.5154774,-.5498408,-.9497058,-1.4885199,1.4299985,-.9679557,.2166563,-.6231105,-.5949037,-.2765631,.106712],[1.5917514,-1.6137175,.600861,-.4297147,.8191659,1.0369067,.7112789,-.5650201,-.2619027,.4871388,-.4745641,-.6997035,.255962,-.0680012,-1.2757034,.2308275],[.2260912,.325811,1.1450808,-1.4778534,1.5289478,.6990147,-1.2856324,-.6831766,-.5238062,-1.3362059,-1.4708751,-.2184634,-1.4531837,-.9227451,-1.4010521,-1.4090124],[.2875926,-.4317671,.6025816,-1.3954754,-1.3636091,1.3289374,1.6335514,.3444242,-1.0107897,1.3525846,-.5891554,1.0994612,.4220666,-1.4151845,.6791939,.8390175],[.5926502,-1.373551,-.7608367,1.5455652,-.192115,1.152617,-.4240801,-1.5203285,1.2559734,-.5717011,.1539162,.1930363,.7122208,.7741081,-1.4721123,-.7279076],[.4127128,-1.6204567,-1.4631646,.7422924,1.3094713,.7680278,.3542781,-1.5629212,-1.430056,.4176622,1.6688104,-.6273064,-1.5973567,1.4658144,1.3671354,.6751945],[-1.1003456,1.5812294,.4311046,1.0025043,-1.1728423,-1.2563693,.3989523,-1.2257531,.7384461,1.052082,.4764629,-.3385083,-.7709598,1.655373,-.5898081,-.006118]],unembed:[[.8350968,-.0847847,.6331995,-.3610059,-.3231993,-.184428,.2234513,-.2033748,-.2555785,-.2749073,-.3844467,.4096866,.3848878,.2406602,-.2683526,.5597575],[.682494,.6942809,-.5125576,-.2205316,.217952,-.3134006,-.167555,-.2106494,.2481926,.0159518,-.1280711,-.3305067,.0411899,-.4175118,.4221673,-.600311],[.5103277,.1366533,-.5428401,.1454886,.3189175,.369039,.4151073,.6250988,-.3175678,.2526223,-.6922238,-.3941785,.3899048,.4922637,.1188233,-.2990945],[-.1005249,.4439308,.0455462,-.0993788,.7125607,.2166247,-.0074082,-.1653154,-.3698766,.1275653,.4458093,-.0960442,.3547916,-.2776827,.596191,.4256987],[-.3641767,.7553516,.6885951,.4907921,.4462284,.4511011,.4659937,-.1245938,.1966098,.0128166,-.5180827,-.4628225,-.3457336,.3378679,-.1426523,-.0535264],[.4465524,.1276193,.4013253,-.3704044,.0054907,.1370293,.1799953,.2636197,.6523801,-.7105284,.6548272,.0569034,-.6435372,-.683357,-.17949,-.6100671],[.5008995,-.5757768,-.5421467,-.0498347,-.3891805,.087463,-.6275354,-.0098468,.2997028,-.2580363,.2613348,.0824198,.3921906,.386812,.2249466,-.1615983],[-.0104451,-.0340685,-.3398156,.5537422,-.6393664,-.012077,.6337961,-.1683618,.0979235,.2014717,-.470372,.725414,-.1655836,-.3351408,-.1334547,.0522519],[.2580199,.1184473,.4518516,.0573402,.2997808,-.4031125,.4497129,-.1156424,-.7466507,.4012905,.6060377,.51385,.189818,.2320521,-.5805376,.2705933],[-.4929385,.345301,-.3409927,-.3985554,.3326731,-.56057,-.2768299,-.0684255,.1345617,.5974541,-.2411376,-.0050864,.1172551,-.5523597,-.6679586,-.1931097],[-.3370857,.1417474,.3601646,-.5907148,-.126563,.5739321,-.1310725,.5277491,.303466,.2977389,.0226173,.6151113,.2015571,.5325346,.1522156,-.5092135],[.2397402,.081113,-.1163959,-.1708984,-.6361269,.3497116,.2709063,-.6169979,.0926773,.2183211,.3825437,-.6270346,-.4078713,-.6306463,-.0101821,.5564394],[-.634557,.470335,-.2469728,.5148011,-.3968858,.1858024,-.3139571,-.1327776,-.265602,-.333956,-.3556977,.2875316,.2252174,-.0297998,-.0917207,-.182051],[.4677147,.4893213,.0092436,.1019331,.0283566,.530783,-.3856156,-.7500077,.3694591,.3871175,-.5985194,-.067409,-.105945,.1109704,-.0171767,.1353727],[-.2604411,.3005458,.2371743,.6020106,-.6452711,-.5766949,-.1053134,-.3425286,.2786857,-.3803073,.0228081,.4280169,-.2422654,-.3882512,.4098942,.4206526],[-.0830259,-.3016787,.2882566,-.2979622,.163809,-.404983,.4797237,-.2530744,-.4655103,-.3761971,-.4915653,.0984351,-.5141784,.6223966,.1758858,-.5413508],[-.6386414,-.4785582,-.5470857,.3495983,.448192,-.4348483,.2646394,-.2172925,.612735,.0140009,.4242769,-.5952765,-.1955498,.3545058,-.1640992,.190142],[.1777389,-.3771177,.2904846,.7824867,-.3728851,-.22798,.5436245,.4870267,-.2835495,.3090652,.2765775,-.4034926,.3861798,-.1748706,-.0883106,-.6155712],[-.4153667,-.4900448,.3435644,-.5118881,.0107971,.2798936,.2888024,-.0594295,-.3493699,-.7015925,.018614,-.3240776,.2665643,-.104544,-.915514,.0020193]],"0/Q":[[.2924556,-.0882871,.2859115,.4797325,.0990261,-.1398823,.3286018,.1074009,-.5744484,.160228,.2420924,-.3865549,.2253023,-.3057154,.1041184,.4181924],[-.1676682,-.3437998,-.0750495,.5820274,-.3345333,.4214519,-.2087758,-.0530754,-.067659,-.1662206,.2846477,-.1116804,.3190777,-.3181411,-.3018957,-.110273],[-.1834033,-.3911299,-.2045771,-.2333348,.4455071,.0470202,.2837511,.0516832,-.3484426,.240427,.3801878,.2240229,.047792,-.3420283,.0710427,.1588376],[-.0022719,-.0875723,-.172757,.2778912,.1039316,.4419091,.2312665,-.0542423,-.3271545,-.0073735,-.1957706,.3128576,-.4105258,.0711588,.002709,.1983819],[-.3847207,-.2279622,-.1471014,-.2726242,.3782435,.2621875,.3029917,-.2364557,-.0939678,-.1783042,.0957118,-.4544546,-.0098503,-.1682244,-.2077794,-.0553879],[-.2871235,-.3244183,-.3317665,-.1646424,.0320248,.3107369,-.3414706,-.3215996,-.2273065,.1491905,.1891909,-.1622837,-.2028933,-.0931132,-.3329976,.1709719],[-.4298692,-.3467346,.0621557,-.3441395,-.5063599,.4467686,-.0984862,.2286055,-.137482,.361287,.4032836,.0552653,-.0818319,.574319,-.0928575,.2564007],[.3117316,-.0741164,-.0035378,-.143948,-.1585743,.0692755,-.2260858,-.2000218,.2008944,-.3298348,-.0430026,-.0021175,-.1855094,-.1083478,.2312889,-.0213711],[-.1140448,-.454862,.2938289,-.2085123,-.4385271,-.1932857,-.2410347,.221341,.1903588,.1810416,.4748807,-.3906806,-.0711766,.3352563,-.1713947,.3516439],[-.0207407,-.2250458,-.0768465,.2153984,-.1403276,-.0373066,-.2297766,.2103027,.2268657,.3005939,.4952524,-.1154244,-.1406729,.1312815,.2358257,-.1198167],[.2086612,-.1897106,-.0841156,.1858634,-.3204669,-.0642821,-.0486673,-.311924,-.2582181,-.3325194,.356751,.0033761,-.2003247,.0761318,-.0445783,-.3412811],[.1715783,.3308288,-.3808034,.2386778,.1865427,-.1990383,.3777868,.3558949,-.2374071,.194788,.1588669,-.0622012,-.1473649,.2831499,.3295494,-.0103878],[.367013,.2590043,-.1060801,-.2025534,-.2573654,-.1245247,-.0366843,-.5098797,-.3295622,-.1839528,.3973656,-.2272883,-.5220507,.0137054,-.1198249,-.0734648],[.1027206,-.3413366,-.3855555,-.3552734,.5019028,-.2397,-.2067182,4302e-7,.036352,-.1355222,.3568365,-.1983082,.4596526,.1061447,.125019,.0913459],[.0539103,-.205341,-.2137503,.0637052,-.2205356,-.3936453,-.0850795,.0170642,-.1195396,-.2174671,.4551589,-.0522967,-.3024821,-.3079077,-.3780734,-.288056],[.261777,-.4081918,-.195037,-.2892633,-.1968427,-.4352774,.1257154,.0445151,.1926043,-.1847732,.4429813,-.2111227,.0130484,.1432305,-.3303973,.0214926]],"0/K":[[.0623909,.1436659,-.4334257,.501762,.0460515,-.2806773,.2641828,.3075803,-.1970754,.0140733,-.3233965,-.211549,-.1896844,.1639811,.1293558,.1005368],[.0798367,-.1110959,.4406185,.0184196,-.2258487,-.3623016,-.1281524,.1961895,-.2364159,-.4429702,-.0278901,-.0939559,-.1754374,.5594955,.1283748,.3777783],[.114959,-.0689208,-.0016356,.3895628,.1632968,.2561799,-.435841,-.1216863,-.3139123,.1796719,-.1760155,.0837029,-.090804,-.0295841,.2983139,-.022335],[-.0266534,.1556484,-.1568876,.4636309,.2361061,-.3823265,-.2515916,.4293242,-.4282903,-.1707378,-.1451651,.0799563,.0024694,.1161382,-.351772,-.2876669],[.2510331,.0662977,.1154699,-.3686435,.3447753,-.0703743,-.2826684,-.1925762,.0416857,-.2867572,-.0979959,-.0835991,-.2409634,-.393923,.0812626,-.4304582],[-.0883463,-.1436703,.0815724,.2115875,-.2664638,-.5688619,2921e-7,-.0583007,-.1130356,.0138303,-.1196415,.0587775,-.3540489,-.3646842,-.0985222,.3225497],[-.1290125,-.0112346,-.2510326,.2618565,.2645945,-.1417679,.1697997,-.1323401,-.0671642,.2658839,-.4938808,-.0181617,-.2712606,-.2248039,.0735967,.062096],[.0462622,.2175003,-.1462072,.1106366,.0627736,.4005702,.1577618,.0493083,.1530656,.2091104,.2361045,.0556488,.0538868,-.1779521,-.2155905,.3263779],[-.2320753,-.0673551,-.1130018,-.1905345,.2237619,.1357327,.0689584,.4367164,.3004372,.2663209,.1105579,-.1492294,-.1320827,-.0159828,-.022148,.0841357],[.0104902,-.1012242,.4350909,-.2194299,.1584671,.3326471,-.2108357,-.0473105,.019509,.1091373,-.0248447,.0236684,.4342446,-.3359136,-.2605895,.3930604],[-.2633627,.1896755,.2619028,-.0241343,.4003438,.3993538,.1332896,.2367866,.006189,.3037024,-.3421067,-.1598035,-.2458224,.1348108,-.039264,.139231],[.098815,-.3454538,.4851793,.3641286,-.3107716,.0386931,-.1899446,-.426068,-.2551778,-.2302378,.113334,-.1938877,.0211838,.4063911,-.0900558,.2761182],[-.1579727,-.4162887,.4566603,-.2767485,.4571658,-.3939295,.2281627,.0339097,-.3377678,.0409217,.0366802,-.0456849,-.4675054,.3253118,.0052171,-.1637051],[-.0109211,-.1691369,-.0457257,.0183199,-.1366945,.1193807,-.1218842,-.439104,-.0362282,.5246211,-.1077446,-.0179766,-.0435752,-.0320074,-.2171416,.4792516],[.2607884,.1371476,-.1259638,-.1941494,-.4451676,-.0878633,.0950724,-.1987506,.1829549,-.3610105,-.2815748,-.1862088,-.4015189,-.1054923,-.2518906,.3494708],[.0512858,-.0723609,-.2402404,.0425725,.0277836,-.3250679,.4274834,.1687598,.3535085,.1608897,-.3311424,-.1991477,.1680859,.1061259,.0251464,.3644959]],"0/V":[[.2773757,.1540836,-.0122001,-.3070711,.3391027,.1721257,.2217989,-.2314887,-.1197075,-.4077513,-.3430616,-.2252474,-.1395506,.2076714,.2639532,.490551],[-.3457317,.0181347,-.3467425,-.3313219,-.3025486,.3783001,.258732,-.2050224,.182483,.1032111,.1118814,-.0450774,.0290834,.0657069,-.1324205,.2158683],[-.2219694,.0485142,.0362781,-.2061042,-.3204305,-.2123543,-.1645163,-.2852857,.0676444,.1375307,-.1626616,.3147651,-.1415811,-.0144238,.0969158,.1593993],[.3383783,.3398006,.2160711,.2958355,-.4600242,.3988448,.1032307,.2968842,.0915755,.1841459,-.3047823,.158687,-.542483,.2725492,.2885705,-.2437426],[-.2650955,.0618526,.404955,-.3431583,-.3208431,-.3033533,.3166692,.291728,.2195686,.1984196,-.2821013,-.1401775,-.2603928,-.3173189,.1865139,-.0728924],[-.2355306,-.0016756,-.0224582,.0045105,.2352735,.1635971,.132293,.5138649,.1781224,-.4105465,.2458584,.0493368,-.3012775,.343173,-.1626352,.2455765],[.4509727,.1291349,-.2258341,.3765147,-.1341549,.1583599,-.2443507,.0521372,.2094054,.3059925,-.1329517,.2238157,-.3119954,-.3061351,-.0912562,.240272],[.1729607,-.2890503,-.3772508,-.0266209,.0938017,.1370362,-.1932107,-.1473053,-.3227503,-.2262765,-.1508974,.0282065,-.3653332,-.1756426,.30253,-.2913256],[-.0436457,-.0386106,.043622,-.1214566,-.3089314,-.2021713,-.1901091,-.143022,-.2958754,-.1150401,-.1994368,-.0960063,-.2294241,-.0474705,.2200284,-.3765954],[-.1829524,-.0631921,-.2484958,.2468212,-.0552067,-.1880609,.2275024,.2493851,.1866462,-.03793,.2373684,.0793587,.3487194,-.3739623,-.2712936,.2931003],[.1218368,.2944873,.4027159,.2006263,.087213,-.2453049,-.4039535,.2316555,.3604677,.2715795,-.2563689,-.0330617,-.2682464,.1319557,-.3871842,.1522951],[.1189696,-.1346244,.0677797,.3696809,-.1511434,-.1362405,.3519994,.3242439,.1972123,.2071887,.0319973,-.0105729,-.2659803,.414974,-.4191754,-.3828297],[.2023675,-.3548555,.4664669,-.138379,-.2855477,.1684721,.0042974,.2287114,.0036356,.2751032,-.1474894,-.1192668,.3426219,-.2995044,.1869771,.1684287],[-.1821505,-.045529,.2255682,-.1859695,-.3427661,-.3008228,.1834199,-.003735,.3349608,.1006088,.3216321,.2094366,.1689873,-.2932276,-.4546815,.3775222],[-.0959716,.3928678,.0044238,.0109494,.0406023,.1596478,.326513,-.2563633,-.3614797,-.3438209,-.1284796,.0581777,-.3849365,-.171141,.3473172,-.3611037],[.2121048,.3347978,.4211123,-.214659,.2942345,-.3889559,.0817243,.1581493,-.1200185,-.2160591,.29781,-.0831061,-.1811775,.0050979,-.1989439,.3581168]],"0/O":[[-.3869755,.1468399,.099025,.358043,.0733519,.3334874,.0786227,.0151127,.2957125,-.1052181,-.0821827,-.1359162,-.2834199,-.1760852,-2064e-7,.348633],[.2529203,.2652115,.2760062,-.269221,-.3624239,-.2874467,-.0823431,.005804,-.3598299,-.3095435,-.1613033,.1243442,-.4103655,.248176,.0590334,.3908159],[.2025942,-.3505713,-.0030547,.1634631,.1669041,-.1193551,-.0269588,.1977815,.0420659,-.3999287,.0689435,.1501454,-.1063735,-.3049943,-.1172532,-.3217343],[-.2079577,-.2527573,-.3989609,-.3955651,-.2625398,-.1253029,-.2476512,-.2950652,.2053563,-.0126806,.4876228,-.1152384,.0307151,-.206923,.1940878,-.2827015],[.3794963,.0532153,-.1853354,.3122333,.3422123,.0636281,.3964872,.1744273,-.096237,.0113225,.0187357,-.4085033,1337e-7,.2472135,.2810119,.3289791],[-.2738121,-.0443245,-.0556869,.004076,.2115516,.1076668,-.0261889,-.0410436,-.0786721,-.1225446,-.2400374,.1346571,.1652292,-.0802284,.0985052,.096787],[.2636385,-.2070082,-.1051413,.0726479,-.0882832,-.2499159,-.0946545,-.029944,.1735934,-.2423023,-.1271357,.216315,.351883,-.1501734,-.3880215,-.113153],[-.1025496,-.1252895,.0039223,.3732399,-.471618,.1521857,.0982496,.2793997,.0168387,-.3102483,-.261329,.0298162,-.0306573,-.2248017,.1909457,.0535813],[-.1855835,.1214039,.040665,-.2282336,-.3330794,.4901942,.3915276,-.0702069,-.3145326,-.1892549,.2633743,.3375414,-.179626,.2035668,.2198411,-.127107],[.2350461,-.331865,.3520837,-.2704463,.1657932,.0809131,.2741969,-.2487075,.1820181,-.2499241,-.190316,.0280338,.0878913,.4369742,.0805663,-.3429083],[-.4768669,.3500507,-.0189996,.0180789,.2960085,.3453464,.2115355,.2069927,.2718536,.2521016,-.0613542,-.3695595,-.3146452,-.0063902,.2613934,-.0636465],[-.0123393,.0119696,.1825708,.1062919,-.1017598,-.3353125,.3805333,-.3437718,.333657,.2990542,-.3091048,.1363957,.0309186,.348197,.2209844,.3872392],[-.1330656,-.4022067,.0241158,.2029037,.225312,-.36505,.0425106,-.3213685,-.0229212,.1915435,-.2173873,-.2982602,-.2441512,-.1017336,.1430731,-.3111991],[.3461295,-.3850314,.1219366,-.0083334,-.1986821,.0500609,.2365486,-.2120101,.2504845,.0435104,-.0437923,-.1904307,-.2767193,.3103549,.0089747,-.2091184],[.30931,.126928,-.2004977,-.209772,-.36331,.1444749,-.2714362,.0627879,.2929805,-.1182237,.2020191,.0686045,-.4917308,.2308559,.2452405,-.0697562],[.2997395,-.1074279,.0510484,-.3801156,.3474939,-.4235259,-.3272818,-.0798214,-.0216516,.4142075,.0310418,.316762,-.12997,.4511997,-.1400975,.0391042]],"0/gate0":[[-.0523433,-.2350021,-.2064933,-.0284857,-.2428851,-.3844186,.0674227,.0027782,.2955552,.2426371,-.1165684,.1226617,-.3292609,-.146975,.3392899,.2662607],[-.3708432,.1516161,-.2894319,.4074011,.2947047,-.0817173,-.1072782,-.0589967,-.0342897,-.1300531,.2068515,.1268665,-.3742829,.2684194,-.2428982,.3913006],[-.0818774,-.3060703,.4406194,.3469791,-.0752423,.1130607,-.4283417,.2435179,-.3407792,-.1756507,.0548137,-.2722372,-.3601798,.2079021,.1551397,.0498238],[-.303594,-.3982211,-.2118455,-.1598316,-.0176879,.0665168,-.0123687,.3962429,-.2354733,-.0628074,.0045829,.1799921,-.2685437,.2445118,.2485582,.2885835],[.2597565,-.3163727,.0182881,-.0424292,-.2842421,.244847,-.0920141,-.3618947,-.2846721,.476996,-.169594,-.1052694,-.4662253,-.1027789,-.088228,-.0269163],[-.2591975,-.0584044,.1636771,-.0230117,-.3092763,.4173901,-.1937386,.0351706,.3083234,-.3221684,.3834868,.1089633,-.1900962,-.0420304,-.3498427,.3606935],[.2606812,.2777946,-.4154539,-.2866479,-.0506411,-.2343811,-.0957836,-.3073943,.0785059,.3572203,-.04886,-.0031589,.3527474,-.0743794,-.0082897,-.4213986],[-.1488902,-.4824534,.3430633,-.2966465,-.2235111,-.390939,-.0327732,.3497477,.2017563,-.2765207,.1123011,-.3746359,-.1032503,.230339,.1476049,-.2819735],[.3418659,.3344087,.2672457,-.153545,.1330062,-.2502688,-.3687302,.0683709,.2054496,.0779691,-.2090472,.3028631,.0080744,.2025286,-.1561406,-.1450207],[-.0655296,-.4470968,-.1071958,-.3412495,-.1497519,-.5341044,.2037051,.1249038,-.0605708,-.3183661,.2314729,-.3191686,-.0663815,-.1141786,-.481999,.1714818],[.4479431,.5178575,.2106008,-.3131679,.3578986,-.0190777,-.3537788,-.2901839,.4992229,-.1928277,.2660632,.4718654,-.4060114,-.3733949,.2298926,.3609046],[.3941899,-.1506202,.4180063,.0263739,.2784824,-.3023744,-.3236616,.0866147,-.4376337,-.1320113,.032265,.4074471,-.160208,-.1438804,-.0040106,.2427789],[.0737896,-.3171896,.1263274,-.1958406,-.0295011,-.4062316,.1745224,-.3621603,-.275592,-.2049677,-.5317159,.2337633,.2501153,.0899736,-.0428408,.1035246],[-.3629831,-.3336521,-.3067164,-.0792351,-.055265,-.0157848,-.1213229,.416321,.2511573,.2647093,.0725671,.2904911,.0042373,-.2853402,-.2030546,-.450233],[.1735615,-.0253299,-.2992404,-.2893038,-9879e-7,-.2021473,-.0120843,-.1237663,-.2650655,.2822094,.2875387,.168103,.1692568,-.2523335,.1516784,.1493285],[.243254,.323657,-.0755754,-.0537259,.0976245,-.3117285,-.3056439,-.0329677,.4301677,-.0461309,-.3661034,-.0295408,-.1337114,.0597863,.1430465,.1707177],[.2416983,.108949,-.1858859,-.0099849,.2831884,.2216837,.0310746,-.4546333,.111096,.1195103,-.1728497,-.4385693,-.2504332,-.0849224,-.093954,.4465747],[.1554287,-.0561384,.268633,-.2095818,.230186,.3552291,.0420026,-.2679808,.0660869,.204215,.263001,.036948,.2538574,-.3699657,-.4262455,-.2984927],[.2567335,.3729796,-.2135323,-.032394,-.3912158,-.2393615,-.2248398,.0399529,.2915051,-.3548208,-.048212,-.1654966,.2106876,.080282,-.2204942,.2095306],[-.1148907,-.3546161,.321717,-.0818895,-.1918572,-.256194,.2089483,-.1574021,.4076686,-.4137022,-.1122177,-.3504333,-.1132836,.1224712,-.0435805,.2614001],[-.0500282,-.0859848,.4323399,-.0127279,-.1236584,-.3810337,-.2319778,.387808,.2329773,-.077627,-.1591781,.0880809,.0540904,.2635775,.5779793,.188664],[-.2394854,.2127287,.09048,-.2984762,-.3783453,-.2091289,-.2506743,.3327295,.3598381,.2220968,.0322249,-.3584798,.0754907,.2831295,-.3324674,.243196],[.1737961,.1890279,.1450981,.3272375,-.1698404,-.1113182,.1892735,.4372511,.4180773,.4194673,.0810111,.0705978,.0375108,.0487708,-.2195373,.0137172],[-.3125814,-.1724015,.4027862,-.4364642,.2177693,-.3164803,-.1908061,-.2009888,-.029481,-.1559711,-.2922705,-.400234,-.3358673,.1842349,-.0864221,-.3086969],[.3529145,.1355706,.2813224,.2535682,-.3269173,-.3529399,.0537608,.3434378,.2500678,.0508227,.4543409,-.0729779,.2904792,.3787822,-.2721078,-.170164],[.224303,-.1443133,.406808,-.2758648,-.2094948,.3243801,-.0122631,.096545,.3264918,.1653011,.2175985,-.1662024,-.1854015,.1078813,.3764041,-.3338482],[.1037646,-.0909865,.0150342,.1123543,.1467904,.368846,-.3411699,.0766344,-.0594715,-.0239336,.0497429,.0827786,.2428107,-.0836149,-.1612527,.2132644],[.4061311,.2980117,.1884546,.1200728,-.2480327,.1035716,-.0415159,-.1756229,.1751905,.3186126,.4083539,-.183632,-.0216586,.3658862,.3555154,-.2003211],[-.3847486,-.4494583,.3816021,.3689579,-.2505206,-.1384148,.3987807,.4603063,.1285118,.2796715,.032724,-.1427253,.0277241,.1708716,-.2400394,-.3513158],[.1878418,.3736698,.0590392,-.2959705,.1260848,-.1019521,.0673161,-.1053288,.4034034,-.3282683,-.3942537,-.2704871,-.1380793,-.0159631,.2656284,-.3167456],[-.030045,-.0686634,-.2357017,.1296718,-.316892,.0442372,.0281014,-.0769582,.1221788,.2746296,-.1806107,.123677,-.0855973,.2774206,.2310299,-.054372],[-.364981,-.1894691,.3070463,-618e-6,.3940486,-.2449076,.1693939,-.2569748,-.1451952,.1829119,.1067443,-.3205869,-.1843501,-.0734091,.3640059,-.4941657]],"0/up0":[[.1479152,.0706501,.314574,.180437,.0016262,.431059,.1229602,-.3649017,-.2366672,-.1594027,-.2621334,-.0846811,-.209628,-.1744965,-.1591472,-.4044942],[.0453183,-.0272922,.2405036,.3162063,-.2321067,-.0837254,.1860326,-.1232847,.3070423,-.0185358,-.1177712,-.3666503,-.1496496,.3204582,-.1002291,-.4724751],[.0511999,.0168062,.438993,.1766916,-.263766,.0424401,-.0553475,.1666651,-.3411681,.2113641,.1667261,.3022228,.0970263,-.4073806,.2620802,-.3555847],[-.0714845,.2999258,-.0481124,.2790105,.0234077,-.0979689,.00916,-.282402,-.0492864,.2961972,.2071678,-.4259503,.3833076,.2136919,.0608857,-.211999],[.3783745,-.2253814,-.2786296,.327234,-.1485369,-.2039107,-.0501123,-.3875007,.31544,-.3990196,-.0334157,-.0707085,.265803,.4181063,.1471501,.3563225],[-.1566338,.4600044,-.2462885,.2213797,.334111,-.311884,.1465338,.2591369,-.0615907,-.3733358,.1565827,.2610659,-.0439877,.1094569,-.3444707,.4386658],[-.0123758,-.3382703,.05972,-.2334557,-.2751918,-.083811,-.4376329,-.0504427,.449024,-.3010789,-.1266056,.0127317,-.2166771,.0952532,-.0919924,.0318571],[.3232393,.3587127,.1991483,.1365788,-.2203925,.3128254,.0303988,.0316679,-.1338505,-.2619644,-.2513374,.3751376,-.3074089,.2072539,.5406294,.3003373],[-.0365269,.2129645,-.2593967,.1520909,.5390895,.4743557,.0812822,.166777,.1383258,.2116726,.1470504,-.317081,-.3819458,.115722,-.3563823,.3672258],[.4452989,.1995488,-.1288805,.3580368,.116071,.4142692,.1372385,.0918441,.3311575,.1938926,-.2625622,-.0095304,.1063811,.1774881,.1297787,-.4569911],[-.0522368,.0340415,.1171138,-.1673721,-.2358005,.1967671,-.3417004,-.4300862,-.0822444,.2009706,-.3799735,.0406409,-.1937028,-.3132949,.0987056,.0274273],[.1940671,-.4120804,-.3945579,-.1926499,.242326,-.088195,.0856485,.1412248,.3074114,-.1356556,.2484732,-.1758363,-.1433826,.0897813,-.2713993,.2216881],[.3803239,.4074095,.0154891,-.1347327,.0950006,-.3698811,-.1949059,-.4327654,-.228533,-.4601851,.4093742,-.1120827,.066817,.2172436,-.1596034,-.1611067],[.3009931,.2666723,.3005355,.0321144,.1378116,-.3044949,-.357097,.1541325,-.3291853,-.335693,-.1395415,-.5684416,-.1377901,-.2541557,.0039723,-.017978],[-.2742011,.1845387,.2376418,-.0475918,-.2287086,.1755015,-.2626616,-.0279239,-.2549822,-.2010249,.0889084,.1848735,.3048685,.0795347,-.0411627,-.2045967],[.1493811,.1081482,.2150772,.23994,.5296744,.2656989,-.1129499,-.4314711,.323974,.1725984,.2894421,-.0235047,.5057668,-.3852617,-.2585203,.1822045],[-.1665139,-.0408662,-.2195863,.3316373,.3015229,.2910719,.2515174,-.3569942,.0829136,-.0059788,-.2031627,.5229901,-.0481398,-.4826201,-.0530315,-.207791],[-.050016,.4708833,.0587255,-.3513863,.2595862,.3207164,.2531612,.2417004,.3645086,-.2904846,.2721233,.3872361,-.0429467,.2042427,.3053978,-.1352696],[.3011462,.2445567,.0575067,-.2390858,-.2461607,.240961,-.2613808,.0145047,-.2063883,-.2254026,-.2821058,-.036595,.1046646,-.1269647,.3765799,-.0300128],[-.197597,-.4558145,.2459701,.4291114,.1384354,.2242163,.0975623,.3264458,.2824967,-.2071351,.4312464,-.0239556,.4003879,-.2966589,.2422144,.4053257],[.2131355,.1216561,.1190898,-.1797216,.1284216,-.4833042,.0268078,-.0775503,-.1915369,.3898106,.0198437,.3816562,-.2181694,-.4196997,-.3225745,-.2752537],[-.1660252,-.0028379,.0571206,.1916722,.4015485,-.1641114,-.0136853,-.2382672,-.2138547,-.1705707,-.431644,.1553366,.2648893,.142705,-.0501052,-.1241974],[-.0671722,.0457062,.5194566,.1355009,.0258754,-.0915293,-.3775746,-.2192438,.2779336,.2101633,-.0982676,-.2090207,.219986,.4188558,.0260396,-.0734661],[-.4725496,-.3322529,.0677018,.1065549,-.1337258,.3201381,.3307169,.1668687,-.4213204,.4631973,-.3582006,-.3927426,-.0456948,.2710115,-.1492924,-.1434935],[.1568814,.0042075,-.0649425,-.0728652,-.1327816,.0700185,-.1147559,.1447774,-.0647465,-.1109004,.189812,-.3736163,.3144928,-.0132998,.2184446,.5323106],[-.0663945,-.0159453,-.0024279,-.0421486,-.2777606,.2973321,-.041088,.0921332,-.0743299,.4040547,.029109,.2938996,.0939288,.2856125,-.4424568,-.3971282],[.3240102,.1055046,-.2195131,.4221815,-.3825191,.0985866,.028374,-.008068,-.0526693,-.3230818,.2146096,.1309311,-.0625961,.3029071,-.0121536,-.0987093],[-.1564032,-.334286,.1687805,.0589546,-.375986,.025594,.3697309,.4378989,.3247118,-.277742,-.0380372,.3572971,.3622919,-.4215004,-.1606907,-.3214808],[.2729919,.405071,-.0359444,-.294916,.5447737,-.0398086,.0243765,.2113738,-.3216585,.1102572,-.0657394,.3025143,.3276794,-.3009361,-.6334779,.0568101],[-.1342547,-.3784678,-.268737,-.0058911,.0337632,.3787968,.2716245,.4147537,-.1384606,.1414719,-.5341732,-.3685335,-.1308686,-.2692252,-.0031426,-.319194],[.2127149,-.3356674,.3318387,-.1727013,.0139183,.0206767,.309627,-.0740003,.0828028,.3338132,-.1524595,.3771494,-.4329162,.1475405,-.2264637,-.4877347],[-.3584111,.2944488,.1009955,-.4275393,.2655542,.2490038,-.281847,-.352392,.0267426,-.1295266,.3383555,-.1256984,.1606715,.3380038,.020628,.3228739]],"0/down0":[[.4005736,.1793748,.1196753,-.0728555,-.0440365,.1498712,-.2948261,-.117099,-.0343604,.3162589,.1327971,.1925897,-.2986838,-.2627028,.1811593,-.0970003,-.1011277,-.1341665,-.203946,.1259384,.1028397,-.1470377,.1291152,.1492919,.166547,.0285739,-.0448445,.1415294,.1279646,-.0285225,.0741241,.1776166],[.2746465,-.0991689,-.1648081,.0971844,-.2485239,-.2642868,-.0316456,.3089702,-.2758318,.1124538,.1476816,.226843,.1527162,-.1129281,-.0050061,-.2577878,-.0762879,.0323787,-.0345041,-.2011071,.0818029,-.0788268,-.2556643,.2597742,.2631639,-.131978,-.0771009,.2832122,.2836851,-.0269357,-.1096033,.2966247],[-.3354016,.2149432,.001121,.1405146,.2947116,.0878677,-.1655355,.0974059,.1496508,.2738316,.1093105,-.0345259,-.0234095,-.2865977,-.1360844,-.1997297,-.2441396,.0513595,-.1036546,.0543605,-.2177082,-.1279729,-.1044956,-.1438191,.1520068,-.098526,-.1210449,-.1613937,.21401,-.0217487,-.0192211,.3066266],[.0535048,-.175036,.365224,.1875885,-.1991476,.2131426,-.044326,.1516944,-.1114612,-.3032439,.3250116,-.0594443,-.2361831,.1922374,-.0979091,.2399729,.208577,-.1474973,.1624703,-.2752082,-.2708072,-.2099065,-.0949089,-.0756702,.0299836,-.0681525,-.0903822,.1843416,-.0119259,-.2759594,.1064438,-.0233354],[-.0153267,-.0287584,-.4073409,-.1450605,.2631878,.1983354,.1234133,-.2323771,-.0966929,-.0571078,-.1683181,.1012793,-.2291831,.034823,.1511904,-.2719414,-.0861963,-.4277639,-.1132576,.2278681,.0983816,-.2140449,.1716596,.317423,-.0178708,-.0773979,.0535492,-.0373191,.0182756,-.2932702,.2749002,.0047335],[-.0988866,.1899571,.2109446,-.1445885,.087096,.1320339,-.0551456,-.1101986,.018218,.1281076,.2711452,-.2056214,.1701423,-.1160317,-.0740098,-.2947106,-.1216187,-.0165103,.3437493,-.2846672,-.0224392,-.3611716,.1076628,.385826,.1979827,.0678859,-.1901297,.1960646,-.0333053,.1129482,.2468368,-.1319939],[.0075584,.3021467,-.0329466,.2633864,-.2239983,-.0883416,.2568866,.1147361,-.1446853,.283233,.153578,.2483153,.2845587,.0153536,.0165844,.133762,.3322127,-.1649865,-.3481379,-.0379156,.2580238,-.1173193,-.0052734,.1622238,.0707182,.1408958,-.0727709,.1989128,.1995548,.0825931,-.1042068,-.0452591],[-.3834176,.0340516,.1175397,.1270363,.1736074,-.2051732,.1626554,-.0109711,-.2315126,.0980188,.2180709,-.0298902,-.1064593,.2456924,-.2394414,-.214677,.0493146,-.1922207,-.1754653,.3156525,.2034459,.1226526,-.1137678,-.3114017,-.0544406,.1622462,.2261758,-.3833468,.184618,-.1962515,.1299068,-.025186],[-.0659577,.0423287,.282109,-.1752855,-.3348852,-.2450369,.0201827,.068632,.0573233,-.1144082,-.057797,-.072933,-.1252426,.1094287,-.2215373,.3278907,.1117435,.0617459,-.2034123,.1902675,.2450202,.042509,-.2570956,.3185871,.1547274,.3334165,.0881513,-.0802667,-.099206,.073556,.0999473,.2782162],[.2069881,.2562329,-.0085062,-.2710663,.1203472,.126183,-.0456056,-.063117,-.1431788,-.3478233,-.2018617,.3459705,.2885404,.3046505,-.0919521,.0353514,-.2080131,-.1035397,.1115034,-.0515561,-.2566252,.1317147,.3055352,.2723402,-.1196959,-.1686271,.0831063,-.2924416,.0161535,.0859519,.2970346,.0299783],[.1272677,.3109942,.2018161,-.0172402,.2004252,-.1115957,.1067335,-.113331,.0598588,.0248195,.3461955,-.1811274,-.2555083,.0048837,-.0403013,-.2285876,-.0272173,.2403077,.0152174,-.2427588,-.1835202,-.0681572,.0672256,-.248524,.2897702,-.1364629,-.1453428,-.0210125,-.2595287,-.0479727,.0245347,-.0625827],[-.0221084,-.133018,-.029287,.0555045,-.1077679,.1239221,.0358918,-.2502932,.1435408,.0747278,.4342918,.02384,-.1713909,.2615253,.0959084,-.2173379,-.0560857,-.2298468,-.1295715,-.1819046,-.1654217,.2289827,-.2051887,.3745837,.1590119,.1807832,.0191435,-.1600519,.1735867,.262601,-.2287956,-.1490067],[.1530989,.1032943,-.2006667,.2125092,.1697516,.1141541,.1398064,-.0972557,.0667393,.0159524,.0315232,-.2090902,-.2520537,.136972,-.0170067,-.0177667,.0258581,-.123965,-.010129,.0055358,.4250723,-.0281667,-.0139283,.0361929,.1022223,-.1543721,.2734799,-.013061,-.0580915,.1985959,.1026933,.1016146],[-.0632126,-.0539735,.0916539,.2436961,.1665521,-.1284119,.2574491,.1922624,-.2811297,.1341391,-.0904152,-.1661751,.1619925,.2720617,.2659344,-.2854586,.36153,-.1614264,-.01213,-.2809645,.0968923,.0289067,.1337298,.0642551,-.3480679,.0521463,-.1405635,.147929,.3198388,.0612055,-.374602,.2117836],[-.174584,.0442711,-.1845874,-.1586573,-.423702,.2748835,.268481,-.0390529,-.2332698,.0941677,-.0327922,.2640809,-.2635703,.1104829,-.0814546,-.2633482,.0419181,-.3100879,.0162223,.1775913,-.0882643,-.1331143,.0998831,-.0053225,.2323547,.1031847,.1428122,-.1733964,.1147743,.2820208,-.1347295,.0024041],[.0707046,-.18952,-.0059615,-.1363797,-.1718903,-.1590804,-.1795933,.2706189,-.3729258,-.2980977,.211481,-.0438714,.1738778,-.1776464,-.0877705,-.148803,-.0864326,.0423877,.1441145,-.0405702,.0050921,.1984322,-.0384032,-.1364248,-.1677762,-.2441096,-.1240996,.1315208,-.0440954,.0696815,-.1674213,.1098364]],"1/Q":[[.2385868,-.346027,-.3155711,-.1419386,.3084947,.1373444,.3898615,-.4228196,.2309028,.2722726,.0071777,.1228823,.1584801,-.2779331,.2233752,.0118696],[.2783968,-.2042167,-.0333741,.0334201,.1320465,-.1937511,.4659956,-.0246255,-.108376,.0496639,-.2668577,-.4003896,.0850664,-.0554828,-.0199941,.1209365],[.3405921,.538503,-.3107788,.2983756,-.0222698,.2814712,.0804983,-.6218222,.246139,.2478667,.3120214,.3876522,.0179435,-.2401243,-.2297723,-.0185861],[.0946913,.2344026,.1505595,.1783788,.3022728,-.0019023,-.0330049,.3084993,-.1102694,.5138183,.117497,-.152859,-.117162,.4085312,.1175092,.0968508],[.2390557,-.2094823,.150278,-.2043535,.475289,.194241,-.1221623,.0545854,-.4694746,-.3398517,.2045097,-.1325342,-.0077518,-.0388839,-.0336349,-.2631013],[.3153351,-.3009371,-.2683076,.4784868,-.1672839,-.4725212,.3393494,-.2572271,-.1534196,.3420284,-.3269182,-.3791116,-.0889639,.0899417,-.175581,.0944265],[.1860545,-.1690027,.1547919,.0242474,.0049553,-.1621927,.1533241,-.2959632,-.387604,.362273,.5502044,.2502253,-.0737957,.4374852,-.4702321,.0866925],[-.1411189,.3339084,-.2550243,-.2702316,-.0024399,-.372108,-.5194219,-.2299213,-.4554735,.021318,.1072191,-.1068037,-.2941312,-.1887751,.1182501,.1422196],[-.3178734,.3475908,-.4380968,.0642345,.419338,-.232299,.0943718,-.5119658,.1120785,.2695865,.2345695,-.0808687,-.1260476,.3649834,.1863993,.0247568],[.1389346,-.2809523,.1875946,-.2542255,.3300332,.2886006,.1193316,.3682311,-.4125422,-.204344,-.1818498,.0671502,.571866,.1430495,.0031153,.4574732],[.2881388,-.4775903,-.0369376,-.1855748,-.171122,.3911513,.0168578,.2610875,-.2947665,-.2319752,.3956702,.2140726,-.1882062,-.0207445,.4965121,.2989745],[.0787857,-.3021044,-.1578901,.1405276,.4168131,.3396811,.0296186,.4073382,.0896259,-.2686975,.4335242,-.3035662,-.0246988,-.3505945,.4238438,.0358468],[-.1961135,.2176742,.1060696,-.0023464,-.5779913,.0173219,.2554764,.0179066,.191902,-.1473182,.4932628,-.0444667,-.4099557,.0469883,.2900171,.0255907],[.5185376,-.2858451,-.6149405,.1649132,.1097826,.0090333,.2355033,.0831744,.0980334,.1604327,-.1968524,-.0753174,.1250884,.4359699,-.1935161,.2291959],[-.2529849,-.1936522,.4003236,-.2371889,.3112031,-.1485816,.0377802,.4562774,-.3879243,-.0524834,.5199011,-.0434106,-.0917892,-.3489396,.2311608,.2269588],[.2126539,.2485825,.4318119,-.4120549,-.0642001,.2041285,-.0708609,.0511025,-.4071263,.0496039,-.1529407,.2905793,-.0067961,.1153422,-.2621391,-.0628921]],"1/K":[[-.2157288,-.0752878,.0675184,-.1852664,-.1526985,.0715873,-.1285953,-.1164851,.1467443,.0660295,-.2646794,.1865703,-.3096171,.3470769,.4206377,-.2353763],[.2450572,-.0211544,.5458275,-.4067762,.4403357,.2323688,.1360764,.4598265,-.304639,-.2252818,.147712,-.3245548,-.2621487,-.1296848,.4476102,-.3710144],[-.2119828,.1208444,-.2220945,.1532993,-.4760034,-.446266,-.2390335,.1068963,-.2677424,-.0163676,-.2955885,-.0148961,-.2531911,.1445949,-.1382156,-.3783393],[-.318526,-.3846327,.2718145,.3570397,.5453339,.1067863,.2446236,.3554679,.200284,.0521364,.014139,-.0314416,.0356218,.1995938,-.4025185,-.4754204],[.0439946,-.1449828,-.2218735,-.2352474,.1612068,.3758209,.2469123,.1520873,-.5194222,-.2749292,-.1965274,.2734914,-.1292851,-.2837929,.0928444,.3797569],[.0552154,.0132078,-.0886978,-.0968809,-.0294169,-.2794679,.1160747,.1364992,-.2024693,.0425756,.5132239,.050606,.3721318,-.1557738,.33038,-.1736568],[.2712139,-.0500928,.4019194,-.1011854,-.0727993,-.0480187,.1063941,.5132564,-.1395711,.4863685,-.212385,.1044256,-.2576066,-.377049,-.1629342,-.1892003],[.0217015,-.183947,-.2381636,-.1729202,-.0036558,-.0664186,.0869548,.1511909,-.3233255,.2999491,.4061667,-.449397,.0238339,.2036558,-.1529329,.1616299],[.3153297,-.3474086,.1019496,.0915131,.3233979,-.4030734,.3496536,-.1130713,-.0499005,.2608569,-.2412303,.25697,-.3004263,.106529,.4174956,-.0285284],[.3194505,.0532173,.5203177,.3163536,-.1030026,-.3603778,.338979,-.283318,-.0863235,.5262723,.2740874,-.1102968,.1154392,.0448726,.1313732,-.4119606],[.1230291,.3167183,.2487552,-.0596342,-.0190182,-.5288133,.183979,-.0461568,-.0412164,-.6245296,-.4173149,.0650441,-.1082396,.1241764,-.3555922,-.3055412],[-.1727506,.095668,-.0999001,.2283558,-.3616107,-.49249,-.2286638,-.3392598,.1760371,-.0266005,-.3045788,-.283108,.1077026,-.2909018,.0015106,.2611543],[-.5114906,.433225,-.2611305,.2027779,.5935734,-.0995071,-.5210562,.3778152,.2865043,.0407839,-.20668,.2869828,-.4804335,.4087038,.4402521,.371792],[-.4091323,.120421,-.1488644,-.0849162,.5160291,.3971537,.2389017,-.4356688,-.0426564,-.1846085,.2911135,.1383746,-.0672679,.0217194,-.0331386,-.2408453],[-.3043444,.3148164,-.1008428,-.4992158,-.0564361,.0921152,.0048614,.2298286,-.0264502,-.2613608,-.1011342,-.1750428,-.482355,-.2201924,.3094486,.1226454],[-.0763381,.4608591,.2541735,-.2513752,.0798021,.2525668,.0332201,.4060016,-.0495048,-.347269,-.2011731,.5647607,.154415,.1572546,.2297186,.1982066]],"1/V":[[-.0705694,.155216,.0699487,-.2141501,.3317525,.4383196,.2972557,.1989157,-.1733176,-.423743,.2704657,.2723354,-.2064363,.2407153,.4478974,.1204038],[.0263453,.0681913,-.3003223,.2097606,-.0495729,-.4146485,-.1191027,-.0993956,.1929785,.3696815,.5275641,-.0607802,-.248162,-.3282723,.2570475,-.4039875],[.1671399,.1568146,-.0282728,.1922205,.2698624,.0487934,-.2026981,.109906,.0321341,.24561,-.2463491,.4611316,-.0212752,-.0874299,-.3133959,-.1879578],[-.0762327,.0231398,-.0591111,.2887867,-.4177309,-.0213274,-.0806927,.2795594,-.319159,.3194224,-.2615213,-.0952132,-.3532142,.3435236,.2557851,-.2514816],[.1287361,.0258401,-.1285909,-.0557975,-.2787309,-.2268303,-.1853672,-.2480919,.0872911,.1216851,-.2952539,.3968391,-.1458917,-.3372282,.3523669,-.2069662],[.0480127,.1310097,.1558798,-.3554969,-.1177828,.4047871,-.1625029,-.4234555,.0271828,-.1626389,-.3452399,.077534,.4946763,-.1779989,.1074924,-.2986299],[.0228127,.0413363,-.2457827,.1196421,.1621496,-.4271316,-.1933972,.4257352,.2427098,.4157455,-.0977765,.2291024,-.3499347,-.2257399,.5230011,.0440966],[.084243,.2281439,.1921469,-.2855327,.2238002,-.2484013,.4141387,-.0615924,.2465058,.0957234,.1687573,-.1660325,-.2308938,.0651611,-.4079908,-.3537755],[-.2569625,-.0807345,.2535792,-.131303,-.3117538,.0637958,.0544414,.2859347,.2488027,-.1035086,-.2814051,.3125878,-.2744378,-.0866951,.4318096,.217145],[.2885911,-.1119417,-.209351,.0957248,.3641231,.1724617,-.179964,.2507673,.1390568,-.0463648,-.380046,.0825426,.1430079,-.0023438,.1138954,-.4054671],[-.3027382,.1527314,.1179356,.0518279,.4271199,-.0889074,-.4310007,-.2514148,.3415609,-.369406,-.1666823,.1913552,-.2155851,.1157657,-.0387324,.0055715],[.1191847,-.2795922,-.328016,.0175572,-.1484783,.4123397,-.0923565,-.2985694,-.1838175,.4693401,.3781067,-.3476857,-.1840075,-.1340545,-.21698,.4650321],[-.089929,-.4170108,-.1108742,.0792172,-.2904042,.3949296,.2670652,-.1899659,-.104082,.2107967,-.3114201,.3171052,.3454565,-.421436,.4502707,-.172052],[.3047263,.0245911,.1277301,.3811151,.0926922,.040179,-.3534026,.1660767,.3766168,.3358234,-.4184401,.0352816,-.1411821,-.043613,-.0758908,-.329152],[-.4348572,.222615,-.1567679,-.1360578,-.3558507,-.3579307,.4769438,.1365763,.3549842,-.159915,-.2598213,-.1480678,-.4048876,-.2650065,.1370888,.1865169],[.2736016,-.0956102,-.1547091,-.2021434,.346883,.2141533,-.2323475,.2376931,.2736492,-.0147811,-.294232,.3696355,-.0376246,.2752786,-.1423707,.1798079]],"1/O":[[.1303873,.2348656,.2999706,-.465547,-.0186864,-.2100973,.2421375,.4018502,.1317787,-.1478935,-.1469662,.1096066,-.2284938,-.1933283,.4340843,.0547729],[-.2842051,.2268376,.3219163,.2381489,.0547848,-.0163179,.3533299,.1468246,-.1445195,-.1990105,-.0110507,-.0133605,.3096395,-.2797406,.4828257,-.2628851],[-.0227138,-.3126575,-.1636573,.0227796,-.2867106,.209386,-.2168906,-.403329,-.1449502,-.2536896,.1164806,.2843336,-.0366309,-.1840225,.373366,.1232131],[-.3101635,.3398537,-.0665922,.5013005,-.3330398,.2115612,.2151998,.0095155,-.1810709,.0910255,-.4172491,.4448507,-.0439752,-.2054643,.4291522,-.3884713],[.3912167,.4174414,-.1127616,-.1963486,-.1314811,-.2787638,-.0828271,-.342332,.4562185,.1429129,-.4107401,-.0795846,.2987933,.434874,-.1795821,-.1031729],[.2380124,.1366169,.2951297,.178589,-.2298003,-.1396873,-.083699,-.330243,.0103184,-.2034686,.0367852,.1526024,.2482918,-.0513539,-.2338109,-.1124365],[.189331,.1025767,-.140493,-.057164,.1076977,.0630727,-.3086492,.114885,-.3908233,-.1173917,.2810219,.1446415,-.432065,.2436968,-.2991567,.0904406],[-.1806984,.4119636,-.2984964,.1043523,.1956828,-.0326748,.2809196,-.3283496,-.0308298,.2316193,-.1860988,-.0620984,.2904125,-.2481723,-.277811,.0769699],[.2282914,-.4858419,.2913252,-.0784651,.0056089,.3336779,-.3492702,.0055901,-.0763492,.5737562,-.0361279,.2471737,.2336802,.0747079,-.2638805,-.1096288],[.2081847,.348841,.3341834,-.1600467,.1426171,-.1907936,.4716021,.2517693,.2188181,.3453664,.1492364,-.2697715,.2413703,-.2943655,-.3859996,-.1207334],[.0182663,-.4445718,.4171815,.4520505,-.1149984,.2427606,-.465582,-.2774858,.1090553,-.3144871,.0349049,-.3019296,.3488821,.6639775,.4100649,.130046],[.1630708,-.1900454,-.3253102,-.1249414,-.0868348,-.4364988,.1636929,.0096702,.0347282,.12533,.2207596,-.3407535,.1375554,.3084524,.3904136,-.3372513],[.1916037,.1917683,.1562833,-.0768426,.3721718,.0064919,.4613014,-.2486467,-.1535198,-.1819732,.2403494,-.2399181,-.0874005,.2379231,-.0965521,-.2811494],[-.3440432,.069984,-.2988715,.2608844,-.2187353,-.0239564,.2389348,.0136089,-.2323958,.0838662,-.3011039,.2063619,.3929688,-.0495302,.0359347,-.1724764],[-.2750672,-.2536877,.2100324,-.2775425,.2655436,.0400457,-.0138165,.2919807,.3549657,-.4761758,.0216876,.40757,.1015794,.3422577,-.0523843,.2208483],[.4807116,-.2240014,.3764912,-.0633973,.187958,.2635151,-.3044264,.3265619,.1570351,-.0349584,-.3173056,-.1471434,.1057688,-.1245319,-.2064785,-.115626]],"1/gate0":[[.0168555,.3050334,-.2632429,-.0612299,-.3292961,-.1052823,-.4558333,.028768,-.4800869,.3759698,.3888068,.4424762,-.1804159,.2152483,.0301912,-.1136924],[.0974197,.093582,-.1812608,.2982922,.0219281,-.2942992,-.3307257,.2877479,-.34441,-.3984425,-.2334317,.3640443,.0872113,.0420428,.3677219,.2725757],[.3561667,-.2452374,-.088044,.479835,-.1825054,.350547,.2900591,-.1479278,-.0176173,-.097935,-.1075439,-.0523637,.1238176,-.4409315,.5820584,.0275689],[.0912057,-.3469402,.1986641,-.4843366,-.1040249,.0132852,.2734606,.4487029,.0600699,-.0426908,-.1864243,.4507963,.07993,-.1972223,-.2059749,-.2996609],[-.0652237,.502009,-.1721666,-.4705832,.3852712,-.1059636,.2437003,.1855327,-.0370356,.6171618,-.0261145,.131749,-.3107983,.1489418,-.1365916,-.2929638],[-.3546884,.0351353,-.0697691,-.110258,.2309804,.204934,-.3759064,-.1549617,.1711577,.5194228,.0983221,.2610682,-.1840312,-.4306513,-.107828,.0815264],[-.4120641,.1336897,.1762063,.0946739,.2913143,.5356245,-.104697,-.0704825,.1370541,.1778757,.3293568,.0960843,-.4619855,-.3366493,.1030134,-.0982824],[-.0468971,-.1218063,-.0337396,.2752228,.4597655,.1823117,.481777,.3599982,-.0982938,.2762979,-.2738665,.3477586,-.0524078,.4416105,.0501549,-.1767869],[-.3389159,.267409,-.0471422,.4301219,.1149258,-.1894583,.2091394,.2299939,-.2705267,-.5088654,.0401495,-.0464142,-.4724037,-.266336,.0234639,-.0516201],[-.0082104,.1580788,.4318464,.0346208,.0591438,.1214491,-.3866955,.3895109,-.2366676,.233055,-.1141741,-.1645109,-.2603877,-.1527153,-.4586472,.3568167],[-.0222914,-.0812445,.0489585,.3634019,-.52638,-.1560516,-.018975,.2770679,.0269979,.351519,.0327412,-.2242421,.3560608,-.2181214,.0929822,.3126016],[-.4823694,-.2540474,.3734089,.2625093,-.0369183,-.1949173,.1596187,.2700536,.483974,.0788592,.1835461,-.2837372,.0782304,-.218458,.2429143,-.4340078],[.1577134,.1059172,.3808267,-.3267971,.551369,-.2227301,-.5393379,.3930474,-.2173961,.0885469,-.1677513,.373268,-.4839088,.2840901,.312542,.3325231],[-.3656206,-.0281851,.0897661,-.3190687,.2958499,.0812205,.3593476,.2440075,-.0147121,.3682087,-.2913754,.3255581,-.0983836,.1667506,-.1694879,.2693845],[.3759939,-.2135157,.2014256,-5371e-7,.1344575,.2258235,.2647511,.3687448,-.1462808,.4321944,-.2580543,.4572139,.0532636,.0538375,.3828446,-.0737462],[-.3303899,.1877307,.0591396,-.2956065,-.2435861,.1957563,.4630015,-.250955,-.2328099,.3318043,-.468758,-.2124574,.3517845,.1412909,.3966206,-.1280249],[-.0245909,-.1816238,.3004414,.2007349,.531588,-.0561004,.3957476,-.0163996,.1890161,.4285606,-.0929624,.0108829,.5390369,-.3051948,-.059787,.2588129],[.1194801,.0740282,.22132,-.287715,-.0598496,.2894751,-.1544796,-.0061801,.1142233,.2321596,.2944586,.0446588,-.0516748,-.4770441,-.4194348,-.2649351],[-.0523372,-.0939074,.0904548,-.4561109,.0130426,.3989707,-.2586348,.2964817,.3993028,-.022751,-.2923166,.30441,-.4906653,.050675,-.0696826,.6522119],[-.4743634,.4308461,.4738362,.1198524,-.3829772,.0579078,.1177953,.3065889,-.4456997,.3563443,.0511259,-.2795901,-.1256787,-.037402,.2949748,.2708429],[.1284011,-.4973199,.4359347,-.0630201,-.3657955,-.0477545,.3672679,-.2520629,.4583227,.3003985,.1376225,-.4024775,-.3619484,-.270558,.3390323,-.3371404],[.4965491,-.322391,-.0638847,.0844801,-.2517458,.2509422,.4551134,-.3172072,-.4483486,.4689863,.0423706,.3724901,-.1242627,.218805,.431982,-.0337234],[-.0081196,.1202085,143e-7,-.1963269,-.2853505,-.3315008,.3097833,-.1647492,.2010554,.1215508,.185177,-.0328957,-.2224083,.5642051,-.3109616,-.2224893],[-.2598936,-.1013419,.2793734,-.1363483,-.1202386,-.04585,.2599307,.1233657,.0937191,-.1070709,.2206757,.4139816,-.0461958,.0910931,-.0302759,.5594646],[.1400174,.4215124,.3059837,-.44517,.2206967,-.070152,-.0363871,-.0842869,.147785,.009085,.0904093,.1416203,.1265312,.1962698,-.0843325,.2275343],[-.028917,-.0962975,.2840394,.4978713,-.3024097,-.3355392,.2066198,.3579769,-.3256048,.3247922,-.3760143,-.0673243,-.0404793,.0867189,-.0194987,-.1897014],[.3828856,-.1543233,-.1303651,.2707495,-.1949798,.0350543,.4220715,.2449137,-.2501179,.2302533,-.0019302,.2768446,-.4918633,.1647823,-.0073897,.5269399],[.4599223,-.0686709,.0963168,-.0159962,-.1455115,-.3975735,-.2492801,-.1267698,-.003935,-.0758087,-.1692104,.2608223,.3159892,-.3409322,-.1678993,-.2418408],[.1187319,.0857076,.1746237,.2872315,.1624123,-.0241188,-.083587,.4740589,.325997,-.1222619,-.0356212,.258848,.4965369,.2766149,-.2352266,.2605109],[-.0921687,-.0502924,.1750803,.4194969,.3171578,-.2635011,.2917921,-.1297511,-.2615289,.1876004,-.1577644,.4532157,.0868743,.2250617,-.22926,-.0513037],[.2663204,.2796575,.1473044,-.3715773,.2227648,.1317534,.1046044,-.2786291,-.0534387,-.0117365,.2117429,.5023324,-.3243163,.1382748,-.1403017,.2864543],[.2839889,.1566755,.4736958,.2417658,-.1685343,-.0074772,.0021009,-.1552128,.1372384,-.354599,-.0698822,.2242632,.2914406,.2508955,-.0315242,.3928899]],"1/up0":[[.1485511,.1006389,-.0940865,.3138517,.3770858,-.4915451,.1832383,-.0923082,.3667203,.2800635,.0704368,-.3366262,.0483121,.3378294,-.0551067,-.1906541],[.0769022,-.4217281,.2952793,.0475153,-.1627701,-.1905055,.4328506,-.536675,-.2404492,.1282973,-.1260682,.1300855,-.0044427,-.2425897,-.3313411,.5153735],[.3440501,-.1214189,.3720972,-.0928995,-.2231413,-.3241325,.1023701,.1699186,-.067959,-.1052866,-.3353177,-.2559243,.4022947,.0818247,-.2779901,-.2913067],[.2755746,-.1213132,-.0830428,.309271,.2730967,.2045106,-.3142488,-.2811155,-.3092811,-.2677648,-.1873413,.0746627,-.415796,-.1915701,.0407349,.4672693],[.275111,.3355917,.1106972,.493896,-.2081181,.0593466,-.4912473,.1294124,-.4507537,-.2408593,.3514151,.1915446,-.2150639,-.04266,-.1122594,-.4709701],[-.4805058,-.4244932,-.1943827,-.1403587,-.1222852,-.3584974,-.0476355,.1939408,-.1114826,.2765367,-.0251606,.287892,.0214084,.0998073,.0213959,.3236608],[-.0494287,.1529508,-.360639,.1114193,-.2726747,-.3818101,.4780012,.3971631,-.3630582,.3588676,-.0188319,-.168212,.2880463,.2420639,-.31707,.3749187],[-.1844019,.173692,.1731094,.1565304,-.1578967,-.128069,-.0580472,.3125774,-.3472032,.2035978,-.3315197,.4638465,.1919009,.1955565,-.3398534,.2760163],[-.2293428,-.0819191,.2065206,.2083683,-.2401359,-.1633203,-.275402,-.4708777,-.2286108,-.0319084,.1553957,-.0775922,-.1172501,-.4132759,.0101382,.4943293],[.1837463,.003725,.1074665,.0040354,.1587669,.2241664,.1874319,.3101053,-.3162317,.2779737,-.2100972,.0997422,-.0512728,-.087263,-.4300083,-.0139295],[-.3119474,.1705252,.2346111,-.2853756,.1558663,.3223425,.0728515,-.3784414,-.1969644,.3549215,-.2539709,-.2021182,.4129127,-.1600098,-.2367657,.2548429],[.1712686,-.3326605,-.0114079,.2369794,.2881885,.1913593,-.0595617,-.0062486,-.1426769,.3260264,-.3033443,.0993367,-.1638927,-.2664516,-.4065633,-.3948942],[.3594393,.0937509,.2019674,-.3473186,.0713683,-.2125208,.0237646,.2160072,.2188717,-.1474612,.0226393,-.33623,.5734778,.0284568,-.2658509,-.4117042],[-.1204988,-.2020187,-.0845902,-.4455232,.3210994,.1947357,.2363045,.0101239,.3027602,-.2732322,-.3437473,.3450619,.2256015,.4176978,.5148498,-.1697197],[.4835625,.4336112,-.3607076,-.257417,-.4183111,-.2058648,-.1424994,.1028379,-.1399602,.1127535,.2898764,.226624,-.224236,.0558458,-.2681993,-.0773953],[-.382695,.0016072,.0272525,-.002775,.1388277,-.00134,.0094588,.4032465,-.2288591,-.2052092,.1351179,-.0390262,-.4285849,-.3876042,-.3563834,-.3508948],[.3554748,.267311,.0609574,-.3084756,-.5024297,-.2275495,-.3045706,.1329319,.020476,.1615757,.1108559,.2637445,.027705,-.0634101,.0102076,-.1371097],[-5933e-7,.2021293,.4010491,.0699251,.1398473,-.1523221,.032603,.3830916,-.0043155,-.1751252,-.0117358,-.1549055,.2986757,.1559364,.0789205,-.3139812],[-.4165448,-.3161077,.2924591,-.3476895,.353565,.0933581,-.2024724,.134888,-.4067047,-.0545922,.3077161,-.1895671,.3895245,-.4220733,-.1069186,-.0697052],[.2681545,.1367937,-.2196006,-.4144461,-.2872162,.3613294,-.3901352,-.1192097,-.0601826,.3357658,.2337474,-.33531,-.1707542,.1968499,-.3579354,.636921],[-.4067129,.2497148,.1594783,.039805,-.1221052,.5171262,.2391324,.4131144,.2413378,-.3284079,-.0529216,-.1528708,.0844145,.3768033,.4856787,-.3516389],[-.0068813,-.0537623,-.4521577,-.2036407,-.3500785,-.3309319,-.0142553,.0567743,-.4111433,.2615376,.3852665,-.1043503,.2021761,.1083837,.0148571,.114951],[.320345,.3989571,.1612724,.0174238,.1898774,.1257921,.204761,-.0778928,.3014085,-.2987951,.2924674,.0747407,.1942231,.4797788,-.3125277,-.4654058],[.059172,-.3684379,.3392527,-.0213894,.3800853,-.2291811,-.4426784,.4060072,-.1074444,.1800963,.3054253,-.488792,-.1735758,-.0323257,-.0170255,.2075552],[-.0327116,-.2968896,.0180818,.1059098,.0347764,.3717639,-.2183065,-.1007351,.2960705,.0620909,.1778669,-.3710095,-.0985894,.4588375,-.1341603,.3455005],[.1097722,.2483433,.2248063,.1830115,.0695246,-.1784521,.2378906,-.2791254,-.2063536,.3470386,.2172406,.38453,.2451338,-.3310173,.1332835,-.145523],[-.1134416,-.376113,.1076013,.3732638,.2605647,.487594,.195381,.1040128,-.1901833,.2140431,-.2920091,-.1146918,.2969824,-.0684574,-.059742,.4226086],[.3792437,.1332688,.0133061,.009985,-.0689209,-.4535752,-.3628166,.2151311,.0272557,.3567544,-.3694586,.4319914,.33841,-.2553224,-.3680371,-.240521],[-.2010576,.0439015,.3486536,.0814682,.074167,.3251581,.4265651,.2531596,-.4707451,.203657,-.1172762,-.2339107,.1722758,-.1097617,.308808,.2904698],[-.1391979,-.2378236,.3601103,-.0668206,-.007219,-.313052,.284036,.3269119,.153742,.2478438,.1674552,-.1306031,-.2646703,-.1706149,-.565818,.2913306],[-.013021,.5250329,.1480409,.1076944,.3608077,-.1718269,-.0431089,-.2813573,.0837328,.3952381,-.3710583,.0066501,-.2898189,-.1570656,.3018498,-.2211071],[-.0065592,.4190471,-.526781,.193478,.5310612,-.2574343,-.5409019,-.2842362,-.2885363,-.1907834,-.0958265,.1955998,-.1428788,-.2138119,-.183692,.4169538]],"1/down0":[[.4213153,-.1694789,.079702,-.151832,-.1508806,.3203231,.2693035,.2946013,-.0404422,-.1646002,.0716661,-.2570981,.2092659,.1602227,.0503478,.2530932,-.2336238,-.0824027,-.0954696,.0026811,-.4488275,-.2099169,.0128273,-.1657571,-.166261,.2631786,.369811,-.0556437,-.1558913,-.1666771,-.2204735,.039961],[-.2238787,-.2949439,.1733197,.2091786,-.1786563,.0949562,.2727645,-.2250326,-.0766508,.1449487,-.1973753,-.2312649,.0652693,-.0864543,.1200819,-.32883,.0777575,-.2675662,.0414667,.2684102,.0558125,-.3589867,-.0039268,.1538833,.0223067,.1456233,-.0097725,-.3152255,-.2564871,.2263426,.0408839,-.3025329],[-.0624824,.0327319,-.0218923,.0095809,.0285751,-.1065583,.375318,-.2358334,-.0903067,-.194056,.3614918,.2881977,.0487037,.0878288,-.2508693,-.2749673,-.4056037,.2552198,-.4246449,.2398896,-.0655919,.0274974,-.0474285,.1802554,-.1216428,-.0690642,-.0767913,-.1053213,.2560709,-.1939187,.0386719,.0627349],[.312346,-.1992078,-.263844,-.2121815,.1525183,.1473857,-.167679,-.1573856,-.2807831,-.0313876,-.0101104,-.0835834,.1258223,-.0035223,-.0374228,-.2222927,.4983516,-.0198844,.0188717,.0819078,.2382537,.0587651,-.195577,-.0155469,-.315604,-.3692623,.1508381,-.0704462,.0018923,-.0465246,.2382536,.3161947],[.1289009,.0404403,.1649201,.2394088,.117339,.0691792,-.0610549,.0508844,.0670434,.2827991,-.0312387,-.232832,-.0011467,.116485,.3430897,-.2174409,-.1333118,.0703503,.216139,.4060986,.3135405,.2207394,.2996514,.4324245,-.1402148,-.2279412,-.1260598,.1032027,.3256612,.0999807,.2001909,-.0720862],[-.1968781,-.0841705,.4539778,-.2265965,-.3797652,-.0120956,-.0804115,-.0099534,-.0964189,-.182713,-.0653563,.0479851,.0164665,.135905,.3247969,-.3581368,.0828945,-.3449395,.3112239,.11668,-.5029282,-.0244118,-.1464711,-.0117548,.1674889,-.2665714,-.4265811,-.3689323,.2207379,-.1516475,-.0028868,.129593],[.2018982,-.1579902,.2562799,.4522753,.3540127,-.0461241,-.2936239,.0645571,-.0552343,-.0439207,.3885391,.1661463,-.1456586,-.264954,-.2043912,.2995281,.2933457,.2055379,.1791427,.4668984,-.0043116,-.233216,-.1842559,.0738384,-.2097095,.2270553,-.1915454,.2526391,-.0461551,-.3161172,-.1579166,-.3065979],[-.1778989,-.396016,.0646721,.0315661,.2476583,.2764739,-.2164246,-.2384403,.027841,-.3250257,.2431461,.0480283,-.2803466,-.0912882,-.0635339,.1340747,.2528287,-.378156,-.1600343,.115368,-.3076587,.1494602,.3691272,.1873613,.1778853,.2086876,.1142576,.2208384,-.2371236,-.4646685,-.2773172,-.044111],[-.3452419,.111149,-.2178475,-.1255057,-.2211139,.1055208,-.1418537,-.1638436,.3078081,-.3362095,.1765789,.3052351,-.341143,-.0327245,-.1555921,.0421819,.1720738,.0971936,-.2678778,.0711592,.1172987,.1527687,-.2204888,.0134114,.0539051,.161679,-.0510989,.3414951,-.3110352,.2544188,.0031659,.1749721],[-.0889834,-.1601865,.2446731,.1692679,-.1717932,.024188,.1734811,.2455925,-.1582457,-.0370584,.2814146,-.0366023,-.2583517,-.3732768,.1535777,.2299988,.3720413,-.2468288,.027564,.3112671,.3011229,.1558827,.2767821,-.0755645,.2013415,-.2518584,-.1026549,.2539479,.0742576,-.0595541,.0078812,-.211278],[-.2309113,.3829112,-.0985361,.0331974,.2220736,-.2274003,-.2381753,.1907484,.0927859,.3572496,.1750471,.1537587,.3074738,-.2290973,.0031402,-.1063006,.2884016,.0187281,-.1606595,-.0108729,-.1359176,.3355268,-.143158,.1316396,-.1872003,.0494976,.0244462,.1458409,-.1742848,.1251164,-.0451163,.0123168],[-.2344793,-.1445075,-.1809769,.2936996,-.1453258,-.0189899,.0819186,.1230204,-.1361849,.3580365,-.1917531,-.1416914,.4377918,-.1155264,-.0440245,.2046867,-.079409,-.0337981,-.3916421,-.0196665,-.3203636,-.0543839,.0493283,-.3500028,.1435073,.0076306,-.2229737,.1607552,.2847312,.1606559,-.2425629,.1747927],[-.0662197,.1630006,-.0159119,-.1075784,.0787972,.0020243,.2181559,-.1804236,.2668765,.0878441,-.0912405,-.0930728,-.2716627,-.108838,.2679206,.3127958,-.3288854,-.1432843,-.0468808,.0249365,-.297043,.0904749,.2101982,.3350085,-.1971269,-.18243,-.1465562,.1076977,-.0404865,-.0808757,-.203063,.2011121],[.1315203,-.1124445,.3681794,-.2343351,.1406132,.1080694,-.0484678,-.25929,.1663306,.1772713,.0367485,-.0178617,.3226368,.3406081,.2238348,-.394185,.1646467,.0402383,-.0074542,-.0797721,.1813183,.3075705,-.0722575,.0322899,-.2181713,.4189218,.1601399,-.1443624,.0115394,.2206007,-.069787,.2286045],[.2897207,-.2668136,.1097858,-.2732626,.0451426,-.352483,.0620416,-.1160685,-.1106057,.0656327,.1023197,.017244,.1903754,.030549,-.1875899,.1871234,-.177819,.042376,.1403751,.1540331,.2794895,.1400949,-.1973289,-.2869919,-.2987213,-.3111146,.3322985,.1455372,.3010924,-.0517082,-.1376738,.2017443],[.3556134,.028763,-.2426756,.0221614,-.0971892,-.3471854,-.1614749,.2548561,.2852663,.1622919,-.0814024,.2417288,.2473783,-.1405349,.0470522,.1663873,.1184939,-.3623737,.0864354,-.3066877,-.0711928,-.362626,-.2229375,.1009724,-.422343,-.0472964,-.3114501,-.2709339,.4777043,.2817637,.3190455,-.1947514]],"2/Q":[[-.3070162,-.2823403,.094422,.1721035,.1763986,.236495,-.0492377,-.0749616,.1640487,-.295181,-.16381,.3111383,.1424191,-.413346,.1570082,-.2195545],[-.1173663,-.2562186,.2345685,-.2233683,-.0923604,.2927302,-.0144924,-.1378274,-.1176354,.2452538,.0145913,-.6504497,-.211466,.273685,-.3465171,.4100596],[.2995729,.3580684,.2025539,.1424811,.2192801,-.4790813,.2322654,-.0467942,.3498776,.1791701,.4262852,.5039717,-.1688691,-.3883965,.3651334,.4288277],[-.2918318,-.1730269,-.1770923,.0139167,.2355253,-.3500989,-.4006954,.4608317,-.6446849,-.2828345,.1123878,.4447125,-.3791396,-.42136,.2720429,.3710343],[-.1875231,.3989827,.5629672,.2352307,.2528124,-.2927267,.1995013,.2598111,.3877242,-.5347828,.0661558,.3951854,-.0805558,-.1935084,.2833886,.6203427],[-.3469964,-.1407274,-.372455,.0736049,.4303356,-.1165123,-.2415655,-.1147909,-.1156406,-.3306076,-.0210052,-.1329728,.4858237,-.5827113,.2725403,.552761],[-.0311382,-.3900093,-.0328234,-.0248064,.6366822,.2981231,.112651,.1652756,.4590311,-.4633022,.3070608,.3653642,-.0925728,-.2772798,.0423086,-.2367048],[-.0704723,-.0120644,.0601455,-.5368878,-.2047349,.3891756,.0691916,.0480039,.0994103,.2455686,.2663271,.3763146,-.3116414,.1969549,.4832841,.1533038],[.1979474,.3819068,.0596601,-.0186362,.4750765,.1256994,.4691344,-.2596027,-.5404162,.3131907,.1345842,.5684628,-.2210466,.2962117,.2129295,-.0247997],[-.161513,-.2216794,.1592539,-.6180622,.0306037,-.2628676,-.2804203,-.2025621,-.1110678,.0294248,.1963177,-.0793024,.297609,-.0791598,.3412195,.3375511],[-.3151356,-.0208283,-.2980275,-.0186387,-.4600551,-.3381357,-.1180398,-.2741095,-.4064157,-.3343687,.245666,.206151,-.0883778,.2173867,-.0307285,-.2492924],[-.097287,.3049434,-.3975957,.003511,.3122909,.0912987,-.3343497,-.4410369,-.430767,-.2249515,-.2500882,.1869725,-.0440466,.0963446,-.3297386,-.0677118],[.1445303,.0048182,-.2965664,.1796028,-.2224347,.2237655,-.41688,.3632024,-.1117806,-.1591268,.3207524,-.270829,-.2182409,-.0375811,.2075941,-.1993707],[-.0029555,-.0138465,-.3680531,-.2874335,-.1657699,.3838978,-.3012966,.4542127,-.1059961,.447708,.2303121,-.1080894,.047639,-.0791705,.0744479,.2624971],[.4157343,-.1319178,.1095655,-.4962112,-.0148729,-.0052745,-.2570303,-.0572811,-.4148036,.0370838,-.6385916,.2190393,-.0312321,-.2284203,-.1623126,-.1223336],[-.0014003,-.3699076,-.1227474,.2152395,-.0131746,-.0847675,.4210886,.283618,.1877524,.3185107,.0259314,.0646279,.0212171,-.319527,-.3150076,-.1566156]],"2/K":[[.3813264,-.2635333,.1791164,.1220118,-.0841369,.3455873,.1618523,.5776031,-.0849022,.0504029,-.4785059,-.1659189,-.1188585,.3025465,-.2527575,.2842757],[-.3383401,.093415,.3241586,.3520398,.0227904,.1648799,-.0723559,-.2372584,-.2192715,.0731168,-.3101654,.0412817,.5072777,.0441388,-.0903611,-.1710887],[.380636,.2323101,-.4485916,-.1755282,.1652011,-.0868169,.4408084,-.3123069,-.5758493,.0585121,-.2155883,.2223066,.01249,-.0541233,-.4378518,.0588921],[-.436722,.4724354,-.568156,.1280983,.3861632,-.2174994,-.1296212,-.3667525,-.3393452,.2838437,.2747417,.4355179,-.1965125,-.3249749,-.2915918,.3970747],[-.2798222,-.4132205,-.3276604,.2462282,-.0582168,-.5643836,.2225975,-.0472604,.2862981,-.3679401,-.3445512,-.0797058,-.2095347,-.5349677,.5732304,.1021662],[-.2016178,.0735639,-.1918949,-.4138697,-.2165876,.2858328,-.223262,.3077087,-.0566416,.5541485,-.424057,-.1774646,.0097949,.2808608,-.2289038,-.2023272],[.0865928,-.0794324,.122948,-.3476392,.0662354,.3038254,.2408899,-.1312109,-.2634197,.431392,-.3382168,.2355919,-.1814979,-.4279716,.4530233,.336606],[-.4152452,.3502343,-.0749787,-.5319661,-.097542,-.2541037,-.4165966,.2104913,.1514616,-.2208739,-.318771,.4246461,-.1396941,.4739907,-.0013175,.3171026],[-.2035523,.5141277,.4433386,.1443566,.3355582,-.1424549,-.2940314,.2059432,-.2876843,.2289202,-.3913349,-.3974059,-.4838172,.0979253,.2729026,-.0803119],[-.2072959,-.30307,-.55362,.1271179,.399412,-.2152899,-.0449114,.1128811,-.4054738,-.2048315,-.4122023,-.1810599,.0369813,.4466748,-.147714,-.119442],[-.127225,-.0373987,.0594635,.2184455,.2964552,-.1027091,.1814847,.0958174,-.0581716,-.3366303,-.3524444,.131893,-.2706796,.1321041,.0368383,.5958031],[-.1420666,-.2879935,.4875236,.0615501,-.2810374,.1321163,.2622629,-.115116,-.2566388,.3210333,-.3628008,.1706687,-.1461737,.1077141,.1897488,.1636697],[.2131801,.1187746,-.0118626,.0846234,.4058598,.2298068,.008789,-.1820232,.1542426,-.1364985,-.0606136,-.2460887,-.3922234,.3750145,.3265674,.0386383],[.1447959,-.1359386,-.0182074,.1989098,.0710862,-.2048905,-.1071852,-.1468823,.043015,.0551163,-.1052653,-.0443462,-.2867556,-.4887495,-.3383332,-.1898073],[-.2774607,.151314,-.4517982,.312836,-.5766934,.3862078,.2235163,-.474627,.0812318,-.3727325,-.3007313,-.1707342,-.5006136,-.251901,-.0746144,-.3194785],[-.2413368,-.01679,-.0805986,-.1258107,.2139385,-.177911,.0082299,.4165915,.2289107,-.1491297,-.0452224,-.2157916,.0370631,-.3443585,.2445275,.2135557]],"2/V":[[-.3721149,-.0442563,-.3448433,-.0419769,.3173263,-.2787216,-.3227792,-.1956614,.3470329,.3222408,.2993423,-.190004,-.0254817,.0102891,-.253232,-.0716778],[-.484861,.1401616,-.2220935,-.0309246,-.0257968,-.0894836,.3474311,.0119284,.1411578,-.2356634,-.1427873,-.0892891,-.397465,-.2577666,-.3415069,-.3011828],[-.0400674,-.1223202,-.1921338,.0419173,-.4241974,.1825031,-.1741436,-.367556,-.002081,.2704889,-.1035307,.3514149,-.2954339,.0521501,.303637,.4171531],[-.0441139,-.4988517,.3466254,-.0344272,-.2999435,-.1726566,-.3761457,.4443897,.1161569,-.1461257,.1299956,.3694311,-.3435369,-.184443,.3876484,-.3266645],[-.160456,-.3189887,.1178044,.1981147,.3777014,-.0146917,-.0302009,.1266138,-.2644727,.0412191,.40236,-.3609225,-.232716,-.1941372,-.3905099,-.4381307],[-.4159648,-.0481029,.1769828,.3137184,.2657882,-.1703322,.2325776,-.1648627,.1882219,.1325804,-.2489265,-.1131196,.127772,.0953352,-.3587491,-.1939494],[-.1293573,.2013345,.3556389,-.1690307,-.1368929,-.2665757,-.3326119,.0727426,.0464424,.5341596,-.2532931,.3039592,-.1641974,-.3900025,.0069805,-.4340353],[-.0235416,-.2818118,-.2248722,-.3470967,.2949238,.390604,.2848125,.0538964,-.1922359,.3338178,.0218175,.245123,-.4770689,.2599742,-.3222058,.4725465],[.0179957,-.3078175,-.4233533,.1035346,-.2743945,.2636175,.2271271,-.184338,-.0151442,-.3473124,-.306741,-.0758597,-.3063475,.0661814,-.1592641,.090813],[-.1398316,.0667421,-.0848109,-.1932747,.023187,-.5810851,.2139139,.2904013,.1979256,.3513645,-.0583111,.0922692,-.0828322,.1077204,-.3893965,-.1839644],[.4685351,.4607182,-.0657955,-.1729145,-.0616998,.1610876,.4974022,.0749767,.322216,-.3648237,-.2212603,.1835222,-.2469387,.2886157,-.1652919,-.4140128],[.0334303,.248253,-.0861748,.160065,-.251521,.0636179,-.1655119,-.0715931,.2270969,-.2268089,-.3581688,.2314631,-.2692485,-.0021752,-.330826,.2982664],[.3204274,.046046,.2623845,.3532584,-.106462,-.1167537,-.2391236,.0865931,.5184354,.1476467,-.231985,-.3494622,-.5246062,-.3725758,-.2283437,-.2262292],[-.1471173,-.0848336,.2980539,-.0940354,-.2194621,.1920384,.0994114,.1068177,.2607315,-.1681843,.0907429,.0584277,-.0081785,.2969554,.3839578,-.066909],[.1527258,.2617003,-.2089071,.3615499,.1508014,-.079267,.4271273,-.3535602,.2795791,-.1852958,-.2355968,-.0860614,-.649247,-.2187052,-.259554,-.0126892],[.0180312,.4197413,.2716289,.5486528,.2020613,-.2613484,.3027426,.3152597,-.1491005,.1683715,-.1900395,.1655203,-.1608014,-.2971442,-.0198683,.1036025]],"2/O":[[-.0894657,.0749108,-.262615,-.2076331,.0030967,-.0274117,-.4324053,-.0649329,-.2496418,-.3928289,-.3713868,-.4339462,-.1876919,-.1858616,.2872917,-.026492],[.0417674,.2580256,.2821645,-.0484953,-.2008133,.2799444,-.1824161,.0594587,-.3735637,.150297,.2489321,-.0157293,.0722175,.0982688,-.1227642,-.1819681],[-.3572151,-.1135219,-.372143,-.5379711,.0595226,-.4005828,-.2278161,.0292862,-.033065,-.2413126,.2691618,.2534034,-.1983838,-.137219,.2076964,.1208805],[-.2735652,-.1692878,.5201105,.0542743,-.3481809,-.0485984,.0140396,.2547418,.1837451,-.419223,-.0488305,.1232128,-.1864779,.113168,-.4961024,.3419144],[.189846,-.1666921,-.370469,.0418973,.1846777,.0748464,.2922282,-.1950693,-.034802,.2146598,.2048393,.3131503,-.2149495,-.2661423,-.137217,.315196],[.1143323,-.0532503,-.1058852,-.2542898,-.1188755,-.3279536,-.3960792,-.5412247,-.0359013,.447979,-.0061591,-.1657176,-.2549657,-.0239445,.1430904,.160511],[-.3122512,.1524619,-.1896789,-.1148217,-.1835571,.1126573,.380118,.2817882,.1147707,-.2129294,-.0371462,-.2048545,-.195667,-.3273154,-.1108773,.3288409],[-.3213599,.0485265,.3215004,-.2531278,-.4818087,-.5511515,-.4357658,-.1232484,-.1066713,.1671869,-.1487771,.1022393,-.2226405,-.4281219,.2279351,.3707087],[.3963387,.2456395,.1937569,.0715541,.2255462,.1419847,-.240363,.1891927,.1873736,.3281707,.1755141,.0450662,.0217293,-.3817658,-.0075989,.5266562],[.0667119,.0567655,.3015115,.1823737,.02655,-.3554123,-.3035673,.0390347,.3268091,.0130525,-.2486622,.3681227,.2986257,-.0019319,-.1148059,.1231871],[.3383117,-.1612426,-.3204027,-.1997584,.2642855,-.1392118,-.1513289,-.0012009,.061352,-.1493943,.208258,-.1057319,.0266177,-.0847601,-.1801877,.3015033],[-.4024518,.3925384,.1195378,.2251191,-.0539652,.3968215,-.0842266,.3357801,-.0924382,-.0360685,-.1743404,.1188408,.2349548,-.3641087,.2769361,.0022869],[.0488408,-.3588564,.4816633,-.1002926,.4979452,-.2449991,-.192685,.1442742,-.1911715,.2889118,-.5502989,-.3620876,.3027007,-.1690756,.2569424,-.0145786],[-.2659453,-.4975727,.2460637,-.0380269,-.3146995,-.2234719,.1895777,.3313209,-.0686065,.1776686,.1094573,-.2835505,.3015253,.299554,.1689291,-.0942913],[-.0519297,.3101563,-.3662413,-.1135553,.2914414,-.2856894,-.4695662,.1892067,.2794036,.4232891,.1313642,-.268345,-.0871581,-.1770422,-.4774136,.1515563],[.1596499,-.5356315,-.3502118,.2555985,.2741042,-.0350368,-.0123745,-.4259094,-.5178023,.1939453,.2909504,-.4131668,-.4573906,.2759134,-.0760291,-.0422917]],"2/gate0":[[-.0926484,-.1923041,-.2480567,-.3662238,-.2198616,.2847726,.1902183,.301996,-.3914617,-.1032972,.1149717,.5079775,.3943066,-.3608381,-.5305197,-.4564551],[-.1920627,.0980489,-.0800342,.1648176,-.4351093,.3830783,.441021,-.3852035,.3210063,.0539752,-.1282418,-.2473008,.4898201,-.045297,.1200628,.004877],[.3127938,-.2775077,-.493645,.4185892,-.5265723,-.4236659,-.4283025,.1968953,.0655864,.3691747,.3472415,.1966773,.3898373,-.1089041,-.1467097,-.0407107],[-.3906981,.0893448,.3746096,.4942404,-.479541,-.0965818,-.2339785,-.2098941,-.3017776,-.3315231,-.3151224,-.2391566,-.4396335,.1874896,.0545732,.1310635],[.4146144,.3901311,.3280656,.0998706,.1331256,-.5387507,.1134121,-.273803,.2931991,.5448428,.0290373,-.3242342,-.1751929,-.1155141,-.5046654,-.6262798],[-.5064402,.350095,.1694852,-.3060626,.4325583,.2100463,-.2093183,.0240072,-.2821145,.3829138,-.0559189,.3133982,-.4366045,-.4146246,-.320721,-.4334673],[.1522728,-.1537129,-.1493805,-.5441485,-.3710177,.3049342,.4110599,-.6786814,-.2414449,.0068247,.0571299,-.0680174,-.2336808,.5318077,.457455,-.1935221],[.3961261,.35841,-.4292811,-.3913601,.0166082,-.2428174,-.1933397,.3612873,-.3045828,.0152544,-.1766059,.0403182,-.2511391,-.1893454,.0730095,.2631133],[.0892351,-.3214447,.5269039,-.2504668,.1091876,-.215913,.2642057,-.1280073,-.1338197,-.0676891,.4037538,.3970499,.1763406,-.0892416,-.2230393,-.1121896],[.1645032,-.3652584,.0924322,.4629716,.0377957,-.4439788,-.0357226,-.320604,.4554711,-.478462,-.0300283,-.1383454,-.0201238,.3418421,-.7027029,-.3932532],[-.138378,-.3617493,-.12738,.0787505,-.295911,-.595365,-.0170611,-.4845093,-.2511891,.1111565,-.2992835,.3436334,.1656936,-.0362595,-.3681436,.3041268],[-.0516425,.5343891,.1192059,-.1763335,-.1473276,.4038067,-.0396874,-.079234,.5432042,-.1194492,.3688153,-.3495174,.3286953,.3908569,-.3966744,.0300303],[-.4257771,-.3236263,-.3951174,-.4564965,-.1297563,.2778959,-.1015645,.1083185,-.0695789,.3111093,.0464214,.4602326,-.070156,-.0198905,-.1133174,-.5364192],[.3683182,-.0180712,-.0921748,.6494717,.2911009,-.2469632,-.6146331,.1971527,.1845548,-.4046011,.0584235,.5108402,-.5242715,-.1061135,-.4149198,.0578494],[.3150825,.3166453,-.0572826,.2989027,.0784294,-.0304313,-.3927905,-.0703457,.3143717,.2308985,.1056243,-.3401961,-.0461345,-.0841603,-.6469652,-.1503804],[.2378519,.392551,-.3407071,.3774319,.2115929,-.1049356,.1318072,.3691665,.4554854,-.2624236,-.4054215,-.4446017,-.0671156,.0251417,-.1550136,.280843],[-.0960924,-.1931897,-.0516848,-.3873724,-.5528855,-.2711009,.4945738,.4307584,-.5398973,.3975345,.1237675,-.1802647,.3107368,.3013117,-.1498817,-.0704046],[.304968,-.0691681,.3664014,-.3493009,.0299477,.4316498,-.0934828,.3753819,.305292,.1302656,.2291369,-.4502568,.6515472,-.3245941,-.3179916,-.3678608],[-.4073397,-.4128463,.3335563,.4016227,-.2737857,.4077874,.1438656,-.1498757,.1827734,-.554321,.0426922,.2203991,-.1342355,-.3357562,.2342495,-.3894517],[.3123331,.2112615,-.5641402,.1723033,.031332,-.2065776,.1272722,-.3480445,-.1854997,.289143,.142293,-.4969889,.068338,.5503257,-.0444467,.01813],[.5850885,-.1880001,.3783391,.5599495,.5018678,-.258358,-.1085158,.269818,-.1311213,-.0193023,-.1718146,.2079365,.0539881,.0734711,.078964,-.0591486],[.131576,-.1367073,-.1620681,.2462839,-.4532371,-.3593113,.0715634,-.1915421,-.2069888,-.4164635,-.0559033,.3300419,-.4417734,-.380382,.3427594,-.4869434],[-.095409,.1381301,.4567353,-.0397219,-.145018,-.3868434,.4999909,-.2663882,-.1469577,-.1540038,-.4007899,.5172833,.5168496,-.1098167,.4319936,-.4371103],[.049445,-.1017435,.4790312,.3580308,.1373087,.5336934,.1176075,.3977215,.035111,-.391455,.2095123,.011897,.3328488,-.0429243,.1181316,-.132618],[.015371,-.4288684,.3045335,.1377632,-.0616208,-.2870604,-.1163923,-.4812952,.3414129,.1358981,.196864,.4065485,.1540367,.2920085,.2256248,-.3714749],[.0376097,-.4747151,.1761735,.1995455,-.1354763,-.09025,-.0742461,-.4692781,.1238446,-.2117292,-.2919966,.0471616,.0176848,-.2035846,.4615014,.1477689],[.0407173,.3526953,-.1160023,.005793,-.5604961,.3179635,-.1126805,-.5897856,-.273839,.6389226,.0300553,-.2019569,-.3486312,.1657297,-.2464762,.0885648],[.2259065,-6567e-7,.227578,-.0554603,-.318674,.0414951,-.4598168,.111105,-.2048719,.5134537,.1994176,.1639558,-.2616416,.277445,.2962287,-.278303],[-.4216047,.2802988,.0250417,.1684773,-.2759965,.1238403,-.1795792,.3684577,.2907944,-.4929589,.0135492,-.0719423,-.2279764,.3296069,.0218306,.3238329],[-.4993156,-.304073,.2592501,.3679221,.4552353,-.3455003,-.2046694,.0213894,-.2377705,-.126445,.0606199,-.32804,.4866804,.194308,.2468355,.2754516],[-.2480841,-.1606407,.0137436,.1346731,-.2692738,.1715542,.5387329,-.1940452,-.5563158,-.1907304,-.2427281,-.1302124,.2163953,.0974742,.5858925,-.0985397],[.2476406,-.2804929,-.2637171,-.0768293,.5219882,.194121,-.0458055,.3906236,.1034698,-.0389768,.4274161,-.2753112,.2382146,.4616052,.4915498,-.0876528]],"2/up0":[[.2083454,-.2282164,.3422563,.1489466,-.3062231,-.197332,.2190256,.0293645,.1918551,-.4645152,-.1819692,-.25793,.2370176,-.1928279,.2648386,.523567],[.1721633,-.0087395,-.3773446,-.2162085,-.2833612,.0527018,-.0619185,.1507634,.0684344,.2309811,.0501221,.3222625,-.4635503,-.4868642,-.4349644,.5588302],[.429838,-.3088289,.4929094,-.2672495,-.2052307,.5344196,.2373842,-.0037176,-.0811286,-.3690178,-.0252992,.2186459,.3793749,-.0385349,.1783026,-.2005515],[-.1063598,.2832984,-.2403023,.2754869,-.3324636,.4670443,.3098031,.0947858,-.4954024,.0334657,.2091763,-.2797806,-.0461967,.3999693,.117967,.4284262],[.1285443,.007059,-.4842705,.3066762,-.2805588,.244245,.0746305,.6020611,-.0013785,.0431477,-.2714738,.4449471,-.0175595,-.4296627,-.2135988,-.0652764],[.4310762,-.227715,-.1376519,.228553,-.3473264,-.32539,-.0897378,.3929363,-.0932053,.4444277,-.1248432,.5502886,.5907779,-.0829511,.3507651,.2713902],[.2028943,.0558958,.2202348,-.3748191,.6408773,.2532525,.1213082,-.0505524,.2017772,.0759805,.5071993,-.4912666,.1339512,-.3685763,.1423615,-.1835507],[.3557148,-.4389783,.2116277,-.2647776,.3409939,.085984,.2846708,-.2866982,-.5511052,-.170418,.2179174,.2564587,.5180803,.6910438,.3379764,-.1922541],[-.5057637,-.4140994,-.1803916,.3626791,.2354589,.3784666,-.2612315,-.239648,.1853817,-.2828169,-.1243967,.1191474,-.294273,-.3372186,.3462363,-.4633998],[.2003251,-.1584776,.3993886,.3581323,-.0896179,.1526729,.4926993,.3869845,-.0942894,.0015341,-.3261655,-.3015442,-.5435547,.6034236,-.0861439,.0300953],[.2239145,-.5165323,.0584016,-.3622855,-.139905,-.3248562,.2445828,.6153478,-.2675635,.1652654,.0971594,.1983513,.0577617,.3934866,.3975446,.165279],[.1138764,-.2783597,.5555281,-.0473025,-.3111724,.1060257,.2330748,.0393814,.0404737,-.3770486,-.0539911,.345269,-.6990181,.2460767,-.3240661,.1956569],[-.0427859,-.2278643,-.023667,.137155,.2968279,-.1797162,.131094,.1302736,-.2858223,.1296486,-.087761,-.5329368,-.2962508,-.4666051,-.5386671,-.3712419],[.3097399,.177901,-.563242,.1946434,-.4302371,-.342199,.1713282,.0043204,-.0252804,.6294338,-.3313255,-.0579899,.4048087,.4062572,-.0267969,-.2494391],[.0532469,-.2662594,-.1385995,-.2736761,.2680438,.0846191,-.1945556,.1442862,-.2730046,-.2075973,.15357,.5881633,-.0344827,.1962773,-.3087847,.1876945],[.1800933,-.0943454,-.0777508,.1263184,-.1061916,-.4070509,.3789635,.4099005,.3047625,.1684146,-.2723974,-.173809,-.3466026,-.2906909,-.4449969,-.4007119],[-.0400703,-.2250956,-.3716345,-.0249385,-.1317085,.0394093,.1582031,-.3480701,.0700823,-.3386887,.3680655,.0670229,.4883227,.4161688,-.3352478,-.3328855],[-.0489032,.1142103,-.4008039,-.5343679,-.1348923,.077321,-.3248108,.0747103,.3808951,-.055959,-.0934552,-.3669278,.0583318,.4452307,-.158537,-.4556858],[-.0512593,.1712196,-.4969862,-.6093284,-.2608683,-.0395972,-.0849619,.2230155,.0545439,-.1214494,.4877384,.254238,.09178,-.1054814,-.4869846,.0452581],[-.1435541,.1778848,-.1330471,-.1539806,-.3190446,.4105016,.246298,.1601529,.2064793,-.052871,.4034169,.1727905,-.0673229,.0356469,-.2776345,-.4713416],[-.1570103,-.2274476,.1434692,-.354652,-.0763391,.1218803,.4268754,-.4179727,-.1396325,.1463143,.0825188,.3928773,.5381228,.0072509,-.0717408,-.1860959],[.0674348,-.1230902,.2078765,.3572557,.007783,.2816751,-.3050915,-.5281321,-.3473143,-.0877413,.111999,-.3520179,-.0495522,.1435386,.1772249,.3153977],[-.5016136,-.2451913,-.1661591,-.0915667,.1872156,-.0307002,-.0126386,-.0914345,.4001814,.04209,-.2435657,-.1789631,-.6512251,-.374293,.1225667,.0693135],[-.1026272,-.3094637,.3406322,-.3582732,.1782477,-.2183793,.2144254,.1611611,.2061702,.5253812,-.4678075,.5123736,.165818,-.335679,-.0775415,-.2087951],[-.1982129,.3835625,.3658635,.1771556,.4134743,-.2884683,-.3738438,.011987,-.5682857,-.16072,.3594225,-.2305684,-.3307122,-.4195373,.4476801,.4334666],[-.0025875,.5703148,-.2101298,.19139,.0261669,.4392651,.4233295,.3818197,-.0420559,-.0542725,-.0434122,.3835808,.3449437,-.1507584,-.313923,.0670997],[.4020331,.3198742,-.0059405,.3020761,-.4765848,-.26041,.2707452,.1240322,-.7121089,-.3909322,-.1183045,-.2285783,-.2353112,.5396632,.3646653,.1176096],[.4326269,.5812755,.0880905,-.5008763,.507575,-.0520521,-.17337,.121765,-.3337127,-.2468876,.1188737,.4823656,-.0151964,.1564057,.1050332,.0971846],[.2166407,.3472884,-.5225362,-.2306978,.3477879,-.0953806,.355261,.1576973,-.1384482,-6548e-7,-.0146804,-.4123458,-.1511807,.2143057,.569292,-.1863516],[-.1883041,-.2747732,.4391852,-.401201,-.1707352,-.2991413,.0433139,.0981788,-.5242727,.3684827,-.1994674,.1541578,.1407484,.5754775,.0788017,-.2770056],[-.2676199,.1652897,.0886097,-.3615036,-.4438245,-.094109,.5282219,.4636076,.3034789,-.2897024,.2738048,-.113045,-.3993581,-.3226433,.4065824,.0054288],[.1395164,.3990564,.0385789,.0168961,-.4542142,.2088327,.2964294,-.4607608,.4017231,.1250064,.0796739,.1949572,.3741626,-.4903731,-.298507,-.0781851]],"2/down0":[[.423616,.254439,.2391138,-.4219473,-.2541576,-.3291362,-.1323271,.3123045,-.1092332,-.0684511,.2564032,-.1279896,-.1782075,-.3831336,-.2247715,.1190923,.1993781,-.2014165,.080563,-.0390356,.2360273,.1300001,-.2028957,.0351194,.3764596,.0148355,-.1231399,-.1584646,-.0728853,.3846603,.138641,.0649911],[-.19967,-.0832584,-.2617869,.1570947,.1373594,.2250966,.0082042,-.0117008,.0847315,-.3044306,-.2751795,-.1358896,1078e-7,-.0653689,-.2021561,.2843454,-.1179175,-.1886107,-.0146008,-.078695,-.0590969,.2651676,-.2397775,-.0771156,.2715309,.1092571,-.3356911,.0135193,.0648873,.0966819,.0772062,-.0067795],[-.4304327,-.1318689,-.3550033,.4155752,-.0628479,.2929352,-.0098509,.1156005,.0730961,-.2860836,.2817981,-.0410977,.0391151,-.4004999,.3078242,.0441569,.4330657,.3515721,-.1379922,.2137926,.3825192,.0877099,-.10478,-.0930608,.2574197,-.1351282,-.0416515,-.1972492,.2234413,.0166878,.1695468,-.0940424],[-.0479877,.187707,.4293239,.111894,-.3068513,-.2339168,.1673766,.1328694,-.109818,-.4612715,-.3654734,-.1703759,.1704845,.0354332,.3200606,-.3200855,-.1777943,-.0924985,.104478,-.0454986,-.1451892,-.0516371,.2392712,-.1768217,.224249,.2532872,-.2287713,-.2892925,.1290405,.0972936,.302565,-.3703554],[-.2104557,-.1174646,-.2962629,.0463163,.2349149,.2102432,-.4106614,.1389716,.4066227,-.1053956,.3388832,.2003074,-.1768992,-.2658797,.3270926,.2362057,-.2346961,-.3929838,-.0399379,-.1345495,.2657371,-.4186357,.0135039,-.1656982,-.2564046,.1032091,.3110936,.2364715,.1295021,-.2010669,.2870763,.1788888],[.1702308,-.0933326,.0771579,.1573528,-.2406113,-.0588594,.2521925,.4407689,.5803175,-.1981526,.1613785,.1919632,-.4215472,.2922037,.0575914,-.330363,.0349484,.3865688,.3912844,-.447876,.0261663,.1940003,-.209429,.384281,.0378337,.2614588,-.1027176,.0307095,-.1280871,-.1658405,.1650906,-.0925376],[.123859,.2308321,-.193703,.0965702,-.3347061,.2136442,.1829899,.0918027,.1521916,.1284942,-.1084937,-.6015493,.0911085,-.2459427,.11822,-.3441453,-.2074373,.2199624,-.1356311,.0240824,-.1274745,-.2483748,-.0504835,.1476649,.1173179,.240561,.4604207,.4175501,-.3006901,.3047128,-.1062262,-.2808622],[-.3693265,.094815,-.1258534,.0178639,.0721662,.1556649,-.0403149,.3817179,.1041715,-.1635435,-.2791016,.4673085,-.4345098,-.2768794,-.1166693,.1142495,-.2159851,-.182267,.2280022,-.3694186,.185742,.0507601,-.0498071,-.0153217,-.1217197,-.0801453,.3324041,.2982485,.0462057,-.1370372,-.1986629,-.3910769],[-.017559,-.238252,.4647485,.2281914,-.1199829,-.0481116,.2203457,.1410332,-.3648557,-.4815275,.3947561,.208131,-.1769796,-.179625,-.1925124,-.1560158,.3443318,-.0534308,.0779353,-.301947,-.1403355,.2198182,-.1792954,-.1076815,.1524927,.1062629,.1486738,.1384655,.1280913,-.1439284,-.0875164,.1140391],[-.4006634,-.2008864,.2259787,.0892332,.2201224,-.3583921,.0496582,-.2904729,.1783379,.3921111,.0197155,-.098798,.1046071,-.0986141,-.1805303,.24145,-.0795859,.1288176,.1213975,-.012132,-.0209392,-.1380035,-.026179,.0387689,.4566482,.3510069,-.072254,.3644638,.0316075,-.2491041,-.117542,-.2225955],[-.2366263,-.5131211,.2765166,-.0404287,.2370604,-.1235482,.1729278,-.3072309,-.2099029,-.0729666,-.2334159,-.1034738,.2704928,-.1228831,.0029258,.1618108,.035157,.1062015,-.1823881,.2742889,-.1010885,-.2274481,-.0875386,-.0111363,-.1462794,-.2881298,-.0993941,-.430651,.0211034,.3396743,-.2090931,.2660052],[-.3563573,.0991736,465e-7,.0016527,-.1368297,.1959577,.0880709,.0116502,-.4136413,.1763439,-.1732798,.4110588,-.0347718,.0339639,-.2530269,.0481565,.2298408,-.1554147,-.37396,.1786409,-.0433659,.4767908,-.0916177,-.2699901,.0412094,.0551486,.1873169,-.1205975,.1394276,.0985925,-.4478041,.1546782],[.0482311,.3531335,-.0860253,.0399183,-.0408823,-.4512693,-.0332562,.0431415,.1084186,.3078013,.0827756,.3635818,-.2791921,-.1408523,.1567512,.1229869,.0506156,-.4078231,-.2007492,-.1210243,-.16267,-.0416121,-.4136446,.4456779,.0449659,-.0370207,-.1171461,.0069155,-.0566369,-.0773162,.0219073,-.3695995],[.159149,-.0092976,.1767112,-.1840759,-.2192177,-.0901185,-.5107042,-.0497605,.0471501,-.1494212,-.0723952,.081772,-.3971245,-.2290736,.1946333,-.299384,.0516136,-.4187715,-.3203966,-.2032231,.3699462,-.0615345,-.1843409,.3607511,-.2764026,-.1636932,-.1839857,.4633114,.1915121,-.4023027,.1840253,.3137088],[-.2396701,.1203329,.1815245,-.2380164,-.3282935,-.2484586,-.4524097,.2775116,-.1589103,-.3269603,-.2183328,-.2491551,-.3839426,.1246278,-.2393307,.2552031,.3878753,-.0670265,.1067501,-.1772396,-.1874556,.163221,.3017542,-.1399076,.0189063,.1395502,-.2475511,-.0745038,-.5166146,-.4364203,-.0044473,.300426],[-.1748154,-.2612889,.0156307,-.4007582,-.234881,-.4859417,.1662256,.2049518,-.0210289,.2844864,.1219433,-.3873399,.1707247,-.1181237,-.1282222,-.1009409,.2796294,.150946,-.3440118,.2464305,.3627048,-.1196574,-.3752056,.3959261,.0035452,-.0957212,-.0404246,.1900701,.1922732,-.0838611,-.2351154,.2887697]]};var Rf=new Map;for(let[n,t]of Object.entries(Af))if(n!=="embed"){if(!/^[0-2]\/[QKV]$/.test(n)){Rf.set(n,t);continue}for(let e=0;e<4;e++)Rf.set(n+e,t.slice(4*e,4*e+4))}var E8=n=>R0.indexOf(n.toLowerCase()),Wn=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Ln=(n,t)=>n.reduce((e,i,s)=>e+i*t[s],0),Nh=(n,t)=>n.map((e,i)=>e+t[i]);function uo(n){let t=Math.max(...n),e=n.map(s=>Math.exp(s-t)),i=e.reduce((s,r)=>s+r);return e.map(s=>s/i)}function A8(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}var Cf=new Map;function Uh(n,t,e,i){if(i?.checkpoint==="Trained"){let r=Rf.get(e);if(r?.length===t&&r[0].length===n.length)return r}let s=[e,n.length,t].join("/");if(!Cf.has(s)){let r=A8([...s].reduce((o,a)=>Math.imul(31,o)+a.charCodeAt(0),17));Cf.set(s,Wn(t,()=>n.map(()=>(r()-.5)*Math.sqrt(12/n.length))))}return Cf.get(s)}function u2(n,t,e,i){return Uh(n,t,e,i).map(s=>Ln(s,n))}function ho(n,t){let e=n.reduce((o,a)=>o+a)/n.length,i=Ln(n,n)/n.length,s=i-e*e,r=t==="LayerNorm";return{mean:e,variance:s,rms:Math.sqrt(i),output:n.map(o=>(o-(r?e:0))/Math.sqrt((r?s:i)+1e-5))}}function hi(n,t){return Wn(n/2,e=>t/1e4**(2*e/n))}function C8(n,t){let e=hi(n.length,t);return n.map((i,s)=>{let r=e[Math.floor(s/2)];return i*Math.cos(r)+(s%2?1:-1)*n[s^1]*Math.sin(r)})}var zh={checkpoint:"Trained",architecture:"Decoder",source:"A distant signal",attention:"MHA",position:"RoPE",norm:"RMSNorm",mlp:"SwiGLU",mask:"Causal",layout:"Dense",precision:"FP32",temperature:1};function Pf(n,t=zh){let e=E8(n);return e>=0&&t.checkpoint==="Trained"?Af.embed[e].slice():u2([1],16,"token/"+(R0[e]??n))}function Oh(n,t={},e=null){let i={...zh,...t},s=n.match(/[\p{L}\p{N}]+|[^\s]/gu)||[],r=s.length?s.slice(-16):["\u2205"],o=s.length,a=h2.slice(),l=r.map(w=>Pf(w,i)),c=r.map((w,E)=>{let b=hi(16,E);return Wn(16,T=>i.position==="Sinusoidal"?Math.sin(b[Math.floor(T/2)]+T%2*Math.PI/2):0)}),h=l.map((w,E)=>Nh(w,c[E])),f=h,u=i.attention==="MLA",d={GQA:2,MQA:1}[i.attention]||4,m=i.architecture!=="Encoder"&&e&&JSON.stringify(e.cfg)===JSON.stringify(i)&&e.tokens.length===r.length-1&&e.tokens.every((w,E)=>r[E]===w)?e.tokens.length:0,x=i.architecture==="Encoder",g=i.architecture==="Encoder\u2013decoder"?m?e.encoder:Oh(i.source,{...i,architecture:"Encoder",mask:"Full",precision:"FP32",temperature:1,layout:"Dense"}):null,p=Wn(3,w=>{let E=(x?"source/":"")+w+"/",b=(D,z,F)=>u2(D,z,E+F,i),T=(D,z)=>i.position==="RoPE"?C8(D,z):D,A=e?.layers[w],C=c2(r.length,u?4:d*8,i,m?A.store:null),R=f.map((D,z)=>{let F=z<m?A.cache[z].pre:ho(D,i.norm),O=z<m?A.cache[z].q0:Wn(4,st=>b(F.output,4,"Q"+st)),B=z<m&&!u?A.cache[z].k0:u?null:Wn(d,st=>b(F.output,4,"K"+st)),X=A?.cache[z]?.payload;z>=m&&(X=u?b(F.output,4,"latent"):[...B.flatMap(st=>T(st,z)),...Wn(d,st=>b(F.output,4,"V"+st)).flat()],l2(C,z,X));let{values:rt}=C0(C,z),ot=u?rt:null,tt=u?Wn(d,st=>b(ot,4,"K"+st)):B;return{pre:F,payload:X,latent:ot,q0:O,k0:tt,Q:O.map(st=>T(st,z)),K:Wn(d,st=>u?T(tt[st],z):rt.slice(st*4,st*4+4)),V:Wn(d,st=>u?b(ot,4,"V"+st):rt.slice((d+st)*4,(d+st+1)*4))}}),P=g?m?A.memory:g.context.map(D=>({K:Wn(4,z=>b(D,4,"crossK"+z)),V:Wn(4,z=>b(D,4,"crossV"+z))})):null,L=R.map(({Q:D},z)=>{if(z<m){let Mt=A.rows[z];return{...Mt,heads:Mt.heads.map(Ft=>({...Ft,scores:[...Ft.scores,-1/0],weights:[...Ft.weights,0]}))}}let F=D.map((Mt,Ft)=>{let V=Math.floor(Ft*d/4),Xt=R.map(({K:wt},Ut)=>!x&&(Ut>z||i.mask==="Window 4"&&z-Ut>=4)?-1/0:Ln(Mt,wt[V])/2),bt=uo(Xt),qt=Wn(4,wt=>bt.reduce((Ut,pt,Nt)=>Ut+pt*R[Nt].V[V][wt],0));return{group:V,scores:Xt,weights:bt,value:qt}}),O=b(F.flatMap(Mt=>Mt.value),16,"O"),B=Nh(f[z],O),X=B,rt=null;if(P){let Mt=ho(B,i.norm),Ft=Wn(4,Xt=>{let bt=b(Mt.output,4,"crossQ"+Xt),qt=P.map(pt=>Ln(bt,pt.K[Xt])/2),wt=uo(qt),Ut=Wn(4,pt=>wt.reduce((Nt,Pe,Q)=>Nt+Pe*P[Q].V[Xt][pt],0));return{q:bt,scores:qt,weights:wt,value:Ut}}),V=b(Ft.flatMap(Xt=>Xt.value),16,"crossO");rt={pre:Mt,heads:Ft,update:V},X=Nh(B,V)}let ot=ho(X,i.norm),tt=i.mlp==="MoE"?uo(b(ot.output,4,"router")):[1],st=tt.indexOf(Math.max(...tt)),q=b(ot.output,32,"gate"+st),G=b(ot.output,32,"up"+st),$=q.map((Mt,Ft)=>Mt/(1+Math.exp(-Mt))*G[Ft]),gt=Uh($,16,E+"down"+st,i),dt=gt.map(Mt=>Ln(Mt,$)*tt[st]);return{heads:F,attention:O,selfResidual:B,cross:rt,residual:X,post:ot,routing:tt,expert:st,gate:q,up:G,product:$,downWeights:gt,down:dt,output:Nh(X,dt)}});return f=L.map(D=>D.output),{cache:R,rows:L,store:C,memory:P}});if(x)return{tokens:r,tokenCount:o,embeddings:l,offsets:c,input:h,cfg:i,layers:p,groups:d,reuse:m,context:f.map(w=>ho(w,i.norm).output)};let _=ho(f.at(-1),i.norm),y=Uh(_.output,a.length,"unembed",i),v=y.map(w=>Ln(w,_.output)),{ranking:M,probabilities:S}=I0({vocab:a,logits:v},i.temperature);return{tokens:r,tokenCount:o,encoder:g,embeddings:l,offsets:c,vocab:a,cfg:i,input:h,layers:p,final:_,unembedding:y,logits:v,probabilities:S,ranking:M,groups:d,reuse:m}}function I0({vocab:n,logits:t},e=1){if(!(e>0&&Number.isFinite(e)))throw RangeError("Invalid temperature");let i=uo(t.map(r=>r/e)),s=n.map((r,o)=>({token:r,p:i[o],logit:t[o]})).sort((r,o)=>o.p-r.p);return{probabilities:i,ranking:s}}function Bh(n,t=Math.random()){if(!Number.isFinite(t)||t<0||t>=1)throw RangeError("A draw must lie in [0, 1)");let e=n.ranking,i=0;for(let[s,r]of e.entries()){let o=s===e.length-1?1:Math.min(1,i+r.p);if(t<o)return{rank:s,...r,low:i,high:o,r:t,ranking:e};i=o}}function Vh(n,t=-1){let e=n.product.map((i,s)=>Math.abs(i*(n.downWeights[t]?.[s]??1)));return e.indexOf(Math.max(...e))}function d2(n,t,e,i,s){let r=n.layers[t].cache[e],o=i==="Latent",a=!!r.latent&&(i==="K"||i==="V"),l=a?r.latent:r.pre.output,c=Math.floor(s/4),h=s%4,f=(n.cfg.architecture==="Encoder"?"source/":"")+t+"/",u=Uh(l,4,f+(o?"latent":i+c),n.cfg),d=u[h].map((M,S)=>l[S]*M),m=d.reduce((M,S)=>M+S,0),x=(i==="Q"||i==="K")&&n.cfg.position==="RoPE",g=x?hi(4,e)[Math.floor(h/2)]:null,p=x?Ln(l,u[h^1]):null,_=x?m*Math.cos(g)+(h%2?1:-1)*p*Math.sin(g):m,y=o||!a&&i!=="Q",v=o?r.latent[h]:r[i][c][h];return{input:l,weights:u[h],terms:d,direct:m,angle:g,mate:p,before:_,value:v,group:c,d:h,reconstructed:a,storage:y?n.cfg.precision:null}}var R8=new it("#3effdd"),P8=new it("#ff547f"),Yi=-14.37,Hh=.136,Gh=n=>Math.min(.65,4.8/n);function Wh(n,t,e=0,i=Gh(n.tokens.length)){let s=i*.384,r=Math.max(1e-10,...n.embeddings.flat().map(Math.abs));return n.embeddings.map((o,a)=>{let l=t(a),c=(d,m)=>new N(Yi-.003,d+e,l+m),h=o.map((d,m)=>{let x=(3.5-m%8)*Hh,g=m<8?-1:1,p=c(x,g*.5*s);return{value:d,d:m,token:a,p,energy:Math.abs(d)/r,paint:d<0?P8:R8,box:new de().setFromCenterAndSize(p,new N(.006,.13,s*.96)),caption:n.tokens[a]+" \xB7 E"+(m+1)+" \xB7 "+d.toFixed(5),section:"Input",l:0,head:0,key:m}}),f=new de().setFromCenterAndSize(c(0,0),new N(.006,8*Hh,2*s));function u(d){let m=Math.floor((4*Hh-(d.y-e))/Hh),x=d.z<l?0:8;return m<0||m>=8?null:h[m+x]}return{center:l,span:i,pitch:s,cells:h,box:f,caption:"",resolve:u,y0:e}})}function Xh(n,t){let{center:e,span:i,pitch:s,cells:r,y0:o=0}=n,a=i*.5,l=Math.min(a*.38,.094),c=new it("#56e8d7"),h=(g,p,_)=>new N(g,p+o,_+e);function f(g,p){let _=.722-p,y=a-p,v=l-p*(2-Math.SQRT2);return[[_,y-v],[_-v,y],[-_+v,y],[-_,y-v],[-_,-y+v],[-_+v,-y],[_-v,-y],[_,-y+v]].map(([M,S])=>h(g,M,S))}let u=Math.min(.045,a*.16),m=[Yi,Yi+.073,-11.704,-11.63].map((g,p)=>f(g,p===0||p===3?u:0)),x=g=>[g.z-e,g.y-o];for(let g=0;g<3;g++){let p=m[g],_=m[g+1];for(let y=0;y<8;y++){let v=(y+1)%8,M=y%2===0||g!==1?8:y===1||y===5?5:4,S=[p[y],p[v],_[v],_[y]],w=S.map(E=>[E.x+13,M===4?E.z-e:E.y-o,a,M]);t(S,w,c)}}for(let g of[0,3]){let p=g===0?m[g].slice().reverse():m[g];t(p,p.map(_=>[...x(_),a,6]),c)}for(let{p:g,energy:p,paint:_}of r){let y=[[-1,-1],[-1,1],[1,1],[1,-1]];t(y.map(([v,M])=>new N(g.x,g.y+v*.061,g.z+M*s*.49)),y.map(([v,M])=>[M,v,p,7]),_)}}var L0=(...n)=>new N(...n);function ma(n,t){return(n-(t-1)/2)*Math.min(.94,6/t)}function If(n,t){let e=t<625;return{left:n>850&&t>540?168:46,right:n-48,top:e?t<472?67:112:n<=760?192:118,bottom:t-(t<472?142:e?186:207)}}function f2(n,t,e,i,s=!1){let{left:r,right:o,top:a,bottom:l}=If(n,t),c=s?ma(i,e):0,h=s?Gh(e)*.62:ma(e-1,e)+Gh(e)*.5,f=s?L0(-1,.079,.081):L0(-1,.728,.277);f.normalize();let u=L0(0,1,0).cross(f).normalize(),d=f.clone().cross(u),m=L0(s?Yi:-13,0,c),x=-1/0,g=[];for(let S of[Yi-.009,s?Yi+.09:-11.63])for(let w of[-.725,.725])for(let E of[-h,h]){let b=L0(S,w,E+c).sub(m),T=b.dot(f);x=Math.max(x,T),g.push([b.dot(u),b.dot(d),T])}let p=.5*t/Math.tan(21*Math.PI/180);function _(S,w,E){let b=Math.max(...g.map(A=>A[S]+A[2]*(E/p))),T=Math.min(...g.map(A=>A[S]+A[2]*(w/p)));return{min:(b-T)*p/Math.max(E-w,32),center:A=>(b+T-(w+E)*A/p)*.5}}let y=_(0,r-n/2,o-n/2),v=_(1,t/2-l,t/2-a),M=Math.max(x+.7,y.min,v.min)*(s?1.026:1.041);return{position:m.addScaledVector(u,y.center(M)).addScaledVector(d,v.center(M)),offset:f.multiplyScalar(M)}}var yr={x:-10.904,y:1.812},Lf="#54ffd8",p2="#d09bff",m2=["#41e9fe","#69d4ff","#84b3ff","#bc9bff","#f392ec","#ff9eb2","#ffbe79","#faeb83"],D0=n=>n==="RoPE"?2:n==="Sinusoidal"?8:0,kf=(n,t)=>t===2?n===0?.663:.351:.69-n*.079;function Ff(n,t,e){let i=hi(n,t)[e];return{theta:i,sin:Math.sin(i),cos:Math.cos(i)}}function Df(n,t,e,i,s=1,r=new N){let o=kf(e,n),{cos:a,sin:l}=Ff(2*n,t*s,e);return r.set(yr.x+o*a,yr.y+o*l,i)}function g2(n,{path:t,box:e,led:i,orb:s,zone:r,glow:o}){let a=n.cfg.position,l=n.tokens.length,c=D0(a),{x:h,y:f}=yr,u=y=>ma(y,l),d=y=>new N(h,f,y),m="#19283f",x="#3b5b7e",g="#6f9abf",p=(y,v,M,S)=>{t(w=>new N(h+v*Math.cos(2*Math.PI*w),f+v*Math.sin(2*Math.PI*w),y),48,M,S)};e(h,f,0,.076,.076,6.78,m);for(let y of[-1,1])e(h,f,3.34*y,.56,.574,.354,m),e(h,f,3.163*y,.435,.436,.095,x),i(h,f,3.103*y,.312,.316,.045,c?Lf:g),p(y*3.134,.332,.029,g),p(y*3.191,.383,.016,x);let _=c===2?.08:.032;for(let y=0;y<l;y++){let v=d(u(y));if(s(h,f,u(y),c?.061:.087,c?g:x),c===2&&(p(u(y),.685,.013,x),p(u(y),.33,.01,m)),!c){r("Position",0,h,f,u(y),.242,.242,.23,0,y,n.tokens[y]+" \xB7 Position disabled");continue}for(let M=0;M<c;M++){let S=Df(c,y,M,u(y)),w=c===2?M===0?Lf:p2:m2[M],E=new it(w);if(s(S.x,S.y,S.z,_,w),c===2)t(P=>v.clone().lerp(S,P),1,.024,E.clone().multiplyScalar(.64)),o(S.x,S.y,S.z,.54,E);else{let P=Df(c,y,M,u(y)).lerp(v,.105);t(L=>P.clone().lerp(S,L),1,.015,E.clone().multiplyScalar(.39))}let b=hi(2*c,y)[M],T=n.tokens[y]+" \xB7 Pair "+(M+1)+" \xB7 "+b.toFixed(5)+" rad",A=c===2?.103:.039,C=new $n(S,A),R=new N;r("Position",0,S.x,S.y,S.z,2*A,2*A,2*A,0,y,T,-1,{rotor:M},P=>P.intersectSphere(C,R)?R.distanceTo(P.origin):1/0)}}if(!(l<2))for(let y=0;y<c;y++){let v=c===2?y===0?Lf:p2:m2[y],M=c===2?.95:y<2?.74:.48,S=Math.max(3,Math.ceil(hi(2*c,l-1)[y]*11/(l-1)))*(l-1);t(w=>Df(c,(l-1)*w,y,u((l-1)*w)),S,c===2?.04:.019,new it(v).multiplyScalar(M))}}var k0=-10.75,F0=2.99,x2=new it("#54ffd8"),I8=new it("#d09bff"),L8=new it("#ff699a"),D8=new it("#8cdfff");function N0(n,t){let e=n>6?Math.ceil(n/2):n,i=Math.min(2.01,6.96/e),s=i*.44,r=Math.floor(t/e),o=i*(t%e-(Math.min(e,n-r*e)-1)/2),a=.51+s+r*(i+.28);return{x:o,y:a,r:s,pitch:i}}var Nf=(n,t)=>n*(t?.39:.71),Uf=(n,t)=>n*(.43+.25*t);function y2({step:n,phase:t},e,i,s=0,r=0){let{slots:o,offsets:a,position:l}=e,c=D0(l),h=l==="RoPE";if(n.source||!c||t<=0||t>=1||n.section!==(h?"KV cache":"Position"))return s;let f=o.length,u=s*fn,d=r>0;for(let m=n.skip;m<f;m++){let x=h?(m+1-n.skip)/(f-n.skip):1,g=Math.min(1,t/x),p=Math.max(0,Math.min(1,g*10,(1-t)*10,1-(t-x)*10));if(!p)continue;let _=d?N0(f,m):null,y=!h&&d;for(let v=0;v<(y?16:c);v++){let M=y?a[m][v]:m/1e4**(v/c),S=y?v*Math.PI/8:M,w=y?M<0?L8:x2:h?v?I8:x2:D8,E=y?.38:Math.min(.31,1.32/(.2+S));for(let b=0;b<je;b++){let T=b/(je-1),A=g-T*E;if(A<0)break;let C=y?S:A*S,R=d?h?Nf(_.r,v):Uf(_.r,M)*A:kf(v,c),P=R*Math.cos(C),L=R*Math.sin(C);d?(i[u++]=k0-(h?.193+v*.04:.182)*r,i[u++]=F0+(_.y+L)*r,i[u++]=(_.x+P)*r):(i[u++]=yr.x+P,i[u++]=yr.y+L,i[u++]=o[m].center);let D=h?.56:y?.29:.25,z=p*(1-.91*T)**2*(h?1.24:.57)*(d?r:1);i[u++]=-8,i[u++]=D*(1-.42*T),i[u++]=A,i[u++]=M,i[u++]=w.r*z,i[u++]=w.g*z,i[u++]=w.b*z,i[u++]=m,i[u++]=v,i[u++]=h?13:y?15:14}}}if(u>i.length)throw new Error("Position pulse capacity exceeded");return u/fn}function v2(n,t,e,i){let{x:s,y:r,r:o,pitch:a}=N0(e,i),{top:l,bottom:c,left:h,right:f}=If(n,t),u=t*.5/Math.tan(21*Math.PI/180),d=Math.max(.53,u*Math.max(a*.99/Math.max(32,f-h),(2*o+.29)/Math.max(32,c-l))*1.055),m=(f+h-n)*d/(2*u),x=(c+l-t)*d/(2*u);return{position:new N(k0,F0+r-.112+x,s-m),offset:new N(-d-.26,0,0)}}var zf=.29,ui=12.02,qh=6.14,fs=n=>zf*(n-7.5),Ki=(n,t)=>(n-(t-1)/2)*qh/t;function Ws(n,t){let e=n.ranking[t],i=n.unembedding[n.vocab.indexOf(e.token)],s=n.final.output,r=i.map((h,f)=>h*s[f]),o=n.logits.map(h=>h/n.cfg.temperature),a=Math.max(...o),l=o.reduce((h,f)=>h+Math.exp(f-a),0),c=e.logit/n.cfg.temperature-a;return{item:e,weights:i,state:s,products:r,max:a,total:l,shifted:c,numerator:Math.exp(c)}}function _2(n){let t=n.ranking.length,e=qh/t,i=16*zf,s=new de().setFromCenterAndSize(new N(ui,0,0),new N(.028,i,qh)),r=n.ranking.map((o,a)=>{let{item:l,products:c}=Ws(n,a);return c.map((h,f)=>({section:"Output",l:2,head:0,token:n.tokens.length-1,rank:a,key:{rank:a,channel:f},box:new de().setFromCenterAndSize(new N(ui,fs(f),Ki(a,t)),new N(.026,.226,e*.82)),caption:l.token+" \xB7 C"+(f+1)+" \xB7 "+h.toFixed(5)}))});return{box:s,caption:"",resolve(o){let a=(o.z+qh*.5)/e,l=(o.y+i*.5)/zf,c=Math.floor(a),h=Math.floor(l);return Math.abs(a-c-.5)>.459||Math.abs(l-h-.5)>.459?null:r[c]?.[h]??null}}}function Yh(n){let t=n.ranking.length,e=n.ranking.map((s,r)=>Ws(n,r).products),i=Math.max(1e-12,...e.flat().map(Math.abs));return e.flatMap((s,r)=>s.map((o,a)=>{let l=Math.abs(o)/i;return{value:o,rank:r,d:a,y:fs(a),z:Ki(r,t),fraction:l,threshold:Math.cos(Math.PI*l)}}))}var ga=8.56,vr=2.765,Of=n=>.322/Math.max(1e-10,...n.logits.map(Math.abs));function b2(n,t,e=null){let i=n>900||t<=680&&n>600||t<=460,s=t<=680,r=n>850&&!s?162:52,o=n-(i?n*.08+(s?n<=600?157:188:212):52),a=s?n<601&&t>460?130:78:n<761?188:116,l=t-(i?s?119:154:s?205:242),c=Math.min(Math.max(132,o-r)/7.82,Math.max(91,l-a)/6.82);if(e){let f=Math.min(202,Math.max(96,Math.min((o-r)/1.78,(l-a)/1.48))),u=t/(2*Math.tan(21*Math.PI/180)*f);return{target:[ui-.061,ga+fs(e.channel)+(a+l-t)/2/f,Ki(e.rank,19)+(n-o-r)*.5/f],offset:[-u,.001,.001]}}let h=t/(2*Math.tan(21*Math.PI/180)*c);return{target:[ui,ga+.21+((a+l)/2-t/2)/c,(n/2-(o+r)/2)/c],offset:[-h,h*.064,h*.108]}}function M2(n,t,e){let{box:i,hit:s}=t,r="#132039",o="#344264",a="#bfddff",l="#ffd38c",c="#bc91ff",h="#60ffdc",f="#fdab4e",u="#b281ff";i(0,.13,-.119,7.24,6.14,.228,r),i(0,0,.003,6.22,4.692,.041,"#0b1427");for(let g of[-1,1]){i(g*3.63,.13,-.078,.137,6.18,.298,o),i(g*3.648,.13,.077,.029,5.83,.021,l,!0),i(0,.13+g*3.07,-.053,7.43,.086,.288,o),i(0,.13+g*3.077,.098,7.03,.014,.013,l,!0);for(let p of[-2.71,2.97])i(g*3.55,p,.067,.16,.42,.125,o),i(g*3.55,p,.138,.086,.177,.016,f,!0)}let d=(g,p,_)=>({section:"Output",rank:g,key:{rank:g,channel:p},head:0,l:2,token:n.tokens.length-1,caption:_}),m=Of(n);n.ranking.forEach((g,p)=>{let{products:_}=Ws(n,p),y=Ki(p,n.ranking.length);for(let[b,T]of _.entries())s(y,fs(b),.305,.277,d(p,b,g.token+" \xB7 C"+(b+1)+" \xB7 "+T.toFixed(5)),.061,.048);let v=m*Math.abs(g.logit),M=g.logit>=0?f:u,S=vr+Math.sign(g.logit)*v*.5;i(y,vr,0,.296,.018,.09,a,!0),v>1e-4&&(i(y,S,.05,.177,v,.094,new it(M).multiplyScalar(.67),!0),i(y,2*S-vr,.061,.215,.034,.138,M,!0)),e(String(p+1),l,y,-2.522,.024,.258,.213);let w=_.map(Math.abs),E=d(p,w.indexOf(Math.max(...w)),g.token+" \xB7 Rank "+(p+1));s(y,2.767,.301,.676,E,.033,.23),s(y,-2.526,.305,.278,E,.016,.1)});let x=Math.max(...n.final.output.map(Math.abs),1e-10);n.final.output.forEach((g,p)=>{let _=fs(p);e(String(p+1),l,-3.334,_,.023,.258,.213);let y=Math.abs(g)*.282/x;y>1e-4&&i(3.17+y*.5,_,.044,y,.12,.051,g<0?c:h,!0),s(-3.335,_,.306,.278,d(0,p,n.ranking[0].token+" \xB7 C"+(p+1)),.017,.1),s(3.306,_,.361,.278,d(0,p,"C"+(p+1)+" \xB7 state "+g.toFixed(5)),.04,.13)}),e("C",a,-3.335,2.752,.024,.269,.237),e("h",h,3.335,2.752,.024,.269,.237),e("RANK",l,-3.33,-2.526,.023,.38,.201),e("LOGITS",l,-2.09,-2.782,.024,1.04,.231),e("+ ADD",l,0,-2.782,.024,.956,.231),e("\u2212 SUBTRACT",c,2.08,-2.782,.024,1.62,.231)}function S2({fly:n,outline:t,inspect:e}){let i=p=>document.getElementById(p),s=i("wallToken"),r=i("wallChannel"),o=i("focusTerm"),a=i("inspectTerm"),l=null,c=!1,h=()=>({rank:Math.max(0,s.selectedIndex),channel:Math.max(0,r.selectedIndex)});function f(){return b2(innerWidth,innerHeight,c?h():null)}function u(p=!1,_=!1){if(!l)return;let{rank:y,channel:v}=h(),{item:M,weights:S,state:w,products:E}=Ws(l,y),b=S[v].toPrecision(4)+" \xD7 "+w[v].toPrecision(4)+" = "+E[v].toPrecision(4);a.textContent=E[v].toFixed(4)+" \u2197",a.title=b,a.setAttribute("aria-label","Inspect "+M.token+", channel "+(v+1)+", "+b),o.textContent=c?"Fit wall":"Zoom",o.setAttribute("aria-pressed",String(c)),o.setAttribute("aria-label",c?"Fit the projection wall":"Zoom on the selected term"),o.title=o.getAttribute("aria-label")+" \xB7 Z",t(y,v),p&&n(f(),_)}function d(p,_,y=c,v=!1){l&&(s.selectedIndex=Math.min(l.ranking.length-1,Math.max(0,p)),r.selectedIndex=Math.min(15,Math.max(0,_)),u(y,v))}function m(p){if(!p){c=!1,l=null;return}let _=!l,y=h();if((p!==l||s.options[0]?.label!==x(0,p.ranking[0]))&&s.replaceChildren(...p.ranking.map((v,M)=>new Option(x(M,v),v.token))),l=p,_){let v=Ws(p,y.rank).products.map(Math.abs);y.channel=v.indexOf(Math.max(...v))}d(y.rank,y.channel,!1)}function x(p,_){return p+1+" \xB7 "+_.token}r.replaceChildren(...Array.from({length:16},(p,_)=>new Option("C"+(_+1),String(_))));let g=()=>u(c);return s.onchange=r.onchange=g,a.onclick=()=>e(h()),o.onclick=()=>{c=!c,u(!0)},{load:m,pose:f,highlight(){if(l){let p=h();t(p.rank,p.channel)}},selected:h,refresh:u,link(){return{wall:h(),zoom:c}},remember(p){!l||p.rank<0||(c=p.zoom,d(p.rank,p.component,!0,!0))},match(p,_){let y=h();p>=0&&_>=0&&(p!==y.rank||_!==y.channel)?d(p,_):u()},step(p,_){let y=h();d(y.rank+p,y.channel+_)}}}var ji=[["gate","Gate","#5eb4ff"],["up","Up","#ca80ff"],["product","SiLU \xD7 Up","#46efc1"],["down","Down","#ffae66"]],_r=(n,t)=>-9.6+7*n+3.87+.676*t;function w2(n,t){let e=t*8,i=t*16,s=-1;for(let r=i;r<16+t*16;r++){let o=Math.abs(n.downWeights[e][r]*n.product[r]);o>s&&(i=r,s=o)}return{index:i,out:e}}function T2(n,t,e){let i=[],s=[w2(n,0),w2(n,1)];return ji.forEach(([r,o,a],l)=>{let c=n[r],h=c.length/2,f=Math.max(...c.map(Math.abs),1e-10);c.forEach((u,d)=>{let m=d<h?0:1,x=1-2*m,g=Math.abs(u)/f,p=.37+g*1.79,_=_r(t,l),y=(d%h-(h-1)/2)*(6.4/h),v=x>0?.935:-.56,M=v+x*p,S=l===3?.251:.233,{index:w,out:E}=s[m],b=l===3?d===E:d===w;i.push({l:t,b:l,d,x:_,y:(v+M)*.5,z:y,h:p,base:v,tip:M,side:x,w:S,depth:l===3?.304:.17,strength:g,value:u,token:e,tint:a,active:b,caption:o+" "+(d+1)+" \xB7 "+u.toFixed(4),key:b?{neuron:w,index:E}:l===3?32+d:d})})}),i}var Zi=8,Kh=Array.from({length:Zi},(n,t)=>{let e=t*2*Math.PI/Zi;return[Math.cos(e),Math.sin(e)]}),Bf=Math.cos(Math.PI/Zi);function xa(n,{origin:t,direction:e}){let i=(t.x-n.x)/n.w,s=t.y-n.y,r=(t.z-n.z)/n.depth,o=e.x/n.w,a=e.z/n.depth,l=0,c=1/0;if(Math.abs(e.y)<1e-12){if(Math.abs(s)>.5*n.h)return 1/0}else{let h=-s/e.y,f=.5*n.h/Math.abs(e.y);l=Math.max(0,h-f),c=h+f}for(let[h,f]of Kh){let u=Bf-h*i-f*r,d=h*o+f*a;if(Math.abs(d)<1e-12){if(u<0)return 1/0}else d>0?c=Math.min(c,u/d):l=Math.max(l,u/d);if(l>c)return 1/0}return l>0?l:1/0}function E2(n,t,e){let[i,s,r]=ji[t],o=n[i],a=Math.max(1e-10,...o.map(Math.abs)),l=(t-1.5)*1.71;return o.map((c,h)=>{let f=Math.abs(c)/a,u=.34+2.42*f,d=.52;return{b:t,d:h,value:c,tint:r,strength:f,h:u,base:d,x:t===3?l:l+(h<16?-.314:.314),z:(h%16-7.5)*.35,y:d+u*.5,tip:d+u,side:1,w:t===3?.394:.246,depth:.165,active:h===e,caption:s+" "+(h+1)+" \xB7 "+c.toFixed(4)}})}function A2({flight:n,pause:t}){let e=x=>document.getElementById(x),i=e("clearView"),s=e("focusTray"),r=e("showControls"),o=e("fillScreen"),a=e("playView"),l=document.fullscreenEnabled&&document.documentElement.requestFullscreen,c=!1;o.hidden=!l;let h=()=>!s.hidden;function f(x,g){x.title=g,x.setAttribute("aria-label",g)}function u(x=!h(),g=!1){x!==h()&&(x&&(!document.querySelector("aside").hidden||e("snapshot").open)||(document.body.classList.toggle("clear",x),s.hidden=!x,e("tip").hidden=!0,g?e("world").focus({preventScroll:!0}):document.activeElement?.blur(),x||(c&&document.fullscreenElement===document.documentElement&&document.exitFullscreen().catch(()=>{}),c=!1)))}function d(){!l||!h()||(document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().then(()=>c=!0).catch(()=>{o.hidden=!0}))}document.addEventListener("fullscreenchange",()=>{let x=!!document.fullscreenElement;x||(c=!1),o.setAttribute("aria-pressed",String(x)),f(o,x?"Leave fullscreen":"Fullscreen")}),o.onclick=d,i.onclick=x=>u(!0,!x.detail),r.onclick=x=>u(!1,!x.detail),a.onclick=()=>{t(),a.blur()},e("flyView").onclick=()=>{n(),e("flyView").blur()};function m(x,g,p){if(!h())return;a.hidden!==!x&&(a.hidden=!x),x&&a.classList.contains("resume")!==g&&(a.classList.toggle("resume",g),f(a,g?"Resume playback":"Pause playback"));let _=e("flyView");_.classList.contains("on")!==p&&(_.classList.toggle("on",p),f(_,p?"Leave flight":"Fly through"))}return{active:h,toggle:u,status:m,key(x){if(x.target.matches("input,select,textarea")||x.metaKey||x.altKey||x.ctrlKey)return!1;let g=x.key.toLowerCase();return g==="h"||h()&&g==="escape"?(x.repeat||u(!h(),!0),x.preventDefault(),!0):g==="f"&&h()&&l?(x.repeat||d(),x.preventDefault(),!0):!1}}}var k8={Input:"#27ecd3",Position:"#66caff",Normalization:"#689eff",Attention:"#24ecdb",Encoder:"#589dff","KV cache":"#589dff","Cross-attention":"#fb83ad",Residual:"#f3af5f","Feed-forward":"#c895ff",Output:"#ffd775"};function C2(n,t){let e=u=>document.getElementById(u),i=e("stepBack"),s=e("stepAhead"),r=e("speed"),o=e("scrub");for(let u of[r,o])u.addEventListener("keydown",d=>{d.altKey||d.metaKey||d.ctrlKey||!["[","]"].includes(d.key)||(d.preventDefault(),t(d.key==="["?-1:1))});let a=e("steps"),l="http://www.w3.org/2000/svg";i.onclick=()=>t(-1),s.onclick=()=>t(1),r.onchange=()=>n(Number(r.value));let c,h;function f(u){c=u,h=null;let{steps:d,startAt:m,duration:x,prefill:g}=c,p=1e3/(x+g);a.replaceChildren();for(let[_,y]of d.entries()){let v=m(_)*p,M=m(_+1)*p-v,S=document.createElementNS(l,"rect");S.setAttribute("x",v),S.setAttribute("width",Math.max(1,M-Math.min(3,.14*M))),S.setAttribute("height",7),S.setAttribute("rx",1.8),S.setAttribute("fill",k8[y.section]||"#9bfafa"),a.append(S)}}return function(u,d){if(u!==c&&f(u),h===d)return;let m=c.steps.indexOf(d);if(m<0)return;h&&a.children[c.steps.indexOf(h)].classList.remove("selected"),a.children[m].classList.add("selected"),h=d;let x=m+1+" of "+c.steps.length+" \xB7 "+d.label;o.title=x,o.setAttribute("aria-valuetext",x),i.disabled=m===0,i.title=i.disabled?"Start of pass":c.steps[m-1].label+" \xB7 [",s.disabled=m===c.steps.length-1,s.title=s.disabled?"End of pass":c.steps[m+1].label+" \xB7 ]"}}function U0(n,t){let{step:e,phase:i}=n,{tokens:s,skip:r,source:o,section:a}=e;return o?0:a==="KV cache"&&t===e.layer?r+(s.length-r)*Math.max(0,Math.min(1,i)):e.x>=-9.6+t*7+.79?s.length:r}function Zh(n){let t=n.pageSize*n.pages.length;return{slots:t,depth:{32:.54,8:.31,4:.16}[n.bits],pitch:1.13/Math.max(6,t)}}function R2(n,t){let e=t.layers[n.step.layer].store,i=Math.floor(U0(n,n.step.layer));return i+"/"+t.tokens.length+" KV \xB7 "+t.reuse+" reused tokens \xB7 "+i*e.stride+"/"+e.bytes+" B"}function P2(n,t,e,i,s,r,o){let c=s-e-6,h=r-i-6;if(c<6||h<6)return null;let f=new Set([6,Math.floor(c)]),u=new Set([6,Math.floor(h)]),d=g=>f.add(Math.min(Math.floor(c),Math.max(6,Math.round(g)))),m=g=>u.add(Math.min(Math.floor(h),Math.max(6,Math.round(g))));for(let g of[0,.5,1])d(n-g*e),m(t-g*i);for(let g of o)d(Math.ceil(g.right+6)),d(Math.floor(g.left-e-6)),m(Math.ceil(g.bottom+6)),m(Math.floor(g.top-i-6));let x=(g,p,_)=>Math.max(0,p-g,g-p-_);for(let g of[40,19,8]){d(n+g),d(n-e-g),m(t+g),m(t-i-g);let p=null,_=1/0;for(let y of u){let v=o.filter(S=>y+i+6>S.top&&S.bottom+6>y),M=x(t,y,i);for(let S of f){if(v.some(C=>S+e+6>C.left&&C.right+6>S))continue;let w=x(n,S,e),E=w*w+M*M;if(E<g*g)continue;let b=S+e*.5-n,T=y+i*.5-t,A=E+.085*b*b+.035*T*T+Math.max(0,T)*1.5;A<_&&(p={left:S,top:y},_=A)}}if(p)return p}return null}function F8(n,t){if(!n)return null;let e=t.projectionMatrix.clone().multiply(t.matrixWorldInverse),{min:i,max:s}=n.clone().applyMatrix4(e);return i.z<-1||s.z>1?null:{left:innerWidth*(1+i.x)*.5,right:innerWidth*(1+s.x)*.5,top:innerHeight*(1-s.y)*.5,bottom:innerHeight*(1-i.y)*.5}}function I2(n,t){let e=!1,i,s,r,o;function a(){if(e=!1,n.hidden)return;let l=[];for(let d of document.querySelectorAll("header,#map,#hud,#camera,#mini,#narrator,#prediction,aside,footer,#gatebar,#headbar,#scorebar,#scoreRead,#scoreStep,#readout,#labels button,#twins button")){let m=d.getBoundingClientRect();m.width&&m.height&&getComputedStyle(d).visibility!=="hidden"&&l.push(m)}let c=n.getBoundingClientRect(),h=d=>P2(i,s,c.width,c.height,innerWidth,innerHeight,d),f=F8(r,t),u=f?h([...l,f])||!o&&h(l):h(l);n.style.visibility=u?"visible":"hidden",u&&(n.style.transform="translate3d("+u.left+"px,"+u.top+"px,0)")}return function(c,h,f,u,d=!1){if(!h){n.hidden=!0;return}n.textContent!==h&&(n.textContent=h),n.hidden=!1,n.toggleAttribute("data-tower",f),r=u,o=d,n.toggleAttribute("data-dial",o),i=c.clientX,s=c.clientY,e||(e=!0,requestAnimationFrame(a))}}var Xs={checkpoint:["Trained","Initial"],architecture:["Decoder","Encoder\u2013decoder"],attention:["MHA","GQA","MQA","MLA"],position:["RoPE","Sinusoidal","None"],norm:["RMSNorm","LayerNorm"],mlp:["SwiGLU","MoE"],mask:["Causal","Window 4"],layout:["Dense","Paged"],precision:["FP32","FP8","INT8","INT4"]},L2=["self","mlp","cross"],N8=[3,4,5,6,7,10],D2=["Auto","All queries","Last query"];function U8({record:n,stage:t,layer:e,bridge:i,cfg:s,projected:r,scoring:o,entrance:a,query:l}){return n?"node/"+n:t===1&&["tokens","zoom"].includes(a)?"flight/1/"+a:t===2&&l>=0?"flight/2/dial":o&&t===4?"flight/scores/"+(e+1):r&&t===8?"flight/8/logits":i?"flight/"+i+"/"+(e+1):t===0&&s.architecture===Xs.architecture[1]?"flight/dual":"flight/"+t+(N8.includes(t)?"/"+(e+1):"")}function k2(n,t=!1,e=!1){let{stage:i,bridge:s,cfg:r,record:o,head:a,query:l,key:c,component:h,scope:f,scale:u}=n,d=new URLSearchParams([["view","1"]]);for(let[m,x]of Object.entries(Xs))r[m]!==x[0]&&x.includes(r[m])&&d.set(m,r[m]);return r.temperature!==1&&d.set("temperature",r.temperature),u==="Linear"&&d.set("height","Linear"),f!=="Auto"&&D2.includes(f)&&d.set("beams",f),o||(n.projected&&n.wall&&(d.set("rank",n.wall.rank+1),d.set("c",n.wall.channel+1),n.zoom&&d.set("zoom","1")),(s||i===4)&&a>=0&&d.set("h",a+1),(s||n.scoring||i===1||i===2)&&l>=0&&d.set("q",l+1),(s||n.scoring)&&c>=0&&d.set("k",c+1),i===3&&((n.site===1||n.site===2&&r.architecture===Xs.architecture[1])&&d.set("site",L2[n.site]),l>=0&&d.set("q",l+1)),(i===1||i===3)&&h>=0&&d.set("c",h+1)),t&&(d.set("prompt",n.text),r.architecture===Xs.architecture[1]&&d.set("source",r.source)),e&&n.angle&&d.set("pose",n.angle.map(m=>Number(m.toFixed(5))).join(",")),"#"+U8(n)+"?"+d.toString()}function z8(n){if(!n||n.length>115)return null;let t=n.split(",");if(t.length!==6||t.some(s=>!/^[-+]?\d+(\.\d+)?$/.test(s)))return null;let e=t.map(Number),i=Math.hypot(...e.slice(3));return e.some(s=>!Number.isFinite(s)||Math.abs(s)>300)||i<.64998||i>139.001?null:e}function F2(n){let t=n.indexOf("?");if(t<0||n.length>16384)return null;let e=new URLSearchParams(n.slice(t+1));if(e.get("view")!=="1")return null;let i={};for(let[l,c]of Object.entries(Xs)){let h=e.get(l);i[l]=c.includes(h)?h:c[0]}let s=Number(e.get("temperature"));i.temperature=Number.isFinite(s)&&s>=.25&&s<=2.5?Math.round(s*20)/20:1;function r(l,c){let h=Number(e.get(l));return Number.isInteger(h)&&h>0&&h<=c?h-1:-1}let o=e.get("prompt"),a=e.get("source");return a!==null&&a.length<=180&&i.architecture===Xs.architecture[1]&&(i.source=a),{cfg:i,site:e.get("site")==="cross"&&i.architecture===Xs.architecture[0]?0:Math.max(0,L2.indexOf(e.get("site"))),head:r("h",4),query:r("q",16),key:r("k",16),component:Math.max(0,r("c",16)),rank:r("rank",19),zoom:e.get("zoom")==="1",scope:D2.includes(e.get("beams"))?e.get("beams"):"Auto",scale:e.get("height")==="Linear"?"Linear":"Root",angle:z8(e.get("pose")),text:o!==null&&o.length<=1024?o:null}}function N2(n){let t=u=>document.getElementById(u),e=t("snapshot"),i=t("snapshotUrl"),s=t("copyView"),r=t("withText"),o=t("withPose"),a=t("linkStatus"),l;function c(){let u=new URL(location.href);u.search="",u.hash=k2(l,r.checked,o.checked),i.value=u.href,s.textContent="Copy link",a.textContent=r.checked?"Anyone with this link can read the included text.":"No prompt or source text in this link."}r.onchange=c,o.onchange=c;function h(){e.close()}function f(){l=n(),o.checked=!1,o.disabled=!l.angle,r.checked=!1,r.disabled=l.text.length>1024,t("sourceNotice").textContent=r.disabled?"Prompt exceeds 1,024 characters":l.cfg.architecture==="Encoder\u2013decoder"?"Include prompt and source":"Include prompt",t("shareWhat").textContent=l.title,t("shareLimit").textContent="Includes the location and model settings. Playback and edits to the weights stay in this tab.",c(),e.showModal()}return t("share").onclick=f,t("exitShare").onclick=h,e.addEventListener("close",()=>{l=null,i.value="",r.checked=o.checked=!1}),e.addEventListener("click",u=>{if(u.target!==e)return;let d=e.getBoundingClientRect();(u.clientX<d.left||u.clientX>d.right||u.clientY<d.top||u.clientY>d.bottom)&&h()}),s.onclick=async()=>{let u=i.value;try{await navigator.clipboard.writeText(u),u===i.value&&(s.textContent="Copied")}catch{i.focus(),i.select(),a.textContent="Link selected. Copy it with the keyboard or the selection menu."}},i.onclick=()=>i.select(),{open:f,close:h}}function U2(n){let t=n.form,e=matchMedia("(max-width: 490px), (max-height: 460px) and (max-width: 720px)"),i=document.getElementById("loop"),s=n.closest("footer"),r=document.getElementById("fps"),o=document.getElementById("run"),a=()=>document.activeElement===n;function l(){if(!a())return;n.style.height="";let d=n.scrollHeight;d>n.clientHeight&&(n.style.height=Math.min(Math.max(66,innerHeight*.21),d)+"px")}function c(){e.matches?r.before(i):o.before(i),l()}function h(){n.style.height="",n.scrollTop=n.scrollHeight,n.scrollLeft=n.scrollWidth,n.classList.toggle("tail",n.scrollLeft>0||n.scrollTop>0)}e.addEventListener("change",c),c(),s.addEventListener("pointerdown",d=>{a()&&d.button===0&&d.target.closest("button")&&d.preventDefault()}),s.addEventListener("click",d=>{a()&&d.target.closest("button")&&n.blur()},!0),n.addEventListener("focus",l),n.addEventListener("input",l),n.addEventListener("blur",h),n.addEventListener("keydown",d=>{d.isComposing||d.keyCode===229||(d.key==="Escape"&&(d.preventDefault(),d.stopPropagation(),n.blur()),d.key==="Enter"&&!d.shiftKey&&(d.preventDefault(),n.blur(),t.requestSubmit()))});function f(){let d=window.visualViewport,m=d&&a()?Math.max(0,innerHeight-d.height-d.offsetTop):0;m>1?s.style.bottom=m+7+"px":s.style.removeProperty("bottom")}n.addEventListener("focus",f),n.addEventListener("blur",f),window.visualViewport?.addEventListener("resize",f),window.visualViewport?.addEventListener("scroll",f);let u=0;return new ResizeObserver(([d])=>{u!==d.contentRect.width&&(u=d.contentRect.width,a()?l():h())}).observe(t),{settle:h}}function ya(n,t){let e=n/t<.94,i=Math.max(0,Math.min(1,(440-t)/120)),s=i*i*(3-2*i),r=(e?new N(-44,65,1.2):new N(-16.92+9.42*s,30+27.5*s,36)).normalize(),o=new N(-1,0,-5.2),a=[];function l(p,_,y,v,M,S){for(let w of[p,_])for(let E of[y,v])for(let b of[M,S])a.push(new N(w,E,b).sub(o))}l(-14.72,12.53,.34,7.05,-14.43,-7.51),l(-14.45,12.3,-4.41,.4,-14.03,-7.86),l(-9.41,7.75,1.1,8.35,-6.6,-4.13),l(-14.81,16.32,-4.41,3.25,-4.29,4.53),l(-11.85,10,3,6.4,-4.29,3.72),l(12.18,16.22,1.6,5.09,-3.16,3.16);let c=t>=461&&t<=740&&n<=760?t<=600?143:202:0,h=t<=460,f=c?c+22:e&&n>=840?.128*t+158:h?67:t<=620?132:n<840?Math.max(.12*t+151,193):n<1170?140:137,u=n<761?.02*t+104:.04*t+115,d=t-(h?96:u+(e&&t>620&&!c?54:0)),m=n>=1170?171:n>850?156:n<=600?32:58,x=n-(n<=760?43:Math.max(77,.03*n+45));return{envelope:a.map(p=>p.clone().add(o)),stripY:c,...Vs(o,a,r,n,t,{left:m,rightEdge:x,top:f,bottom:d},32)}}function z2(n,t){let e=document.getElementById("twins"),i=Array.from(e.querySelectorAll("button"));for(let h of i)h.onclick=()=>t(h.dataset.route);let s,r,o,a,l;function c(){let h=innerWidth,f=innerHeight,u=o,d=E=>{let b=E.project(n);return{x:(.5+b.x*.5)*h,y:(.5-b.y*.5)*f}};function m(E,b,T,A){let C=E.offsetWidth,R=E.offsetHeight;if(b=Math.round(b-C*.5),T=Math.round(T-R*.5),b<3||b+C>h-3||T<3||T+R>f-3||x.some(P=>b+C+4>P.left&&b-4<P.right&&T+R+4>P.top&&T-4<P.bottom)){E.hidden=!0;return}E.style.transform="translate3d("+b+"px,"+T+"px,0)",E.dataset.dir=A,x.push({left:b,right:b+C,top:T,bottom:T+R})}let x=["header","#hud","#map","#camera","#mini","footer"].map(E=>document.querySelector(E).getBoundingClientRect()),g=x.length,[p,_,y]=i;for(let E of i)E.hidden=!1;let v=u.map(E=>d(E.clone())),M=Math.min(...v.map(E=>E.y)),S=Math.max(...v.map(E=>E.y));function w(E){let b=1/0,T=y.offsetWidth*.5+7;for(let A of v){Math.abs(A.x-E)<=T&&(b=Math.min(b,A.y));for(let C of v)if(!(A.x>=C.x))for(let R of[E-T,E+T])R>A.x&&R<C.x&&(b=Math.min(b,A.y+(C.y-A.y)*(R-A.x)/(C.x-A.x)))}return b}if(a){let E=a,b=Math.min(126,h/2-45);m(p,h*.5-b,E,"none"),m(y,h*.5,E,"none"),m(_,h*.5+b,E,"none")}else if(h/f<.94){let E=d(new N(-1,3.2,-11)).x,b=d(new N(-1,0,0)).x;m(p,E,M-25,"down"),m(_,b,M-25,"down"),m(y,(E+b)*.5,S+28,"up")}else{let E=d(new N(-14.3,2.67,-11)),b=d(new N(-14.4,.2,0)),T=Math.min(...v.map(R=>R.x)),A=d(new N(-1,7,-5));m(p,T-62,E.y,"right"),m(_,T-62,b.y,"right");let C=A.x-.072*h;if(m(y,C,w(C)-25,"down"),p.hidden&&_.hidden&&f>=650){p.hidden=_.hidden=!1;let R=Math.max(...v.map(P=>P.x));m(p,R+62,E.y,"left"),m(_,R+62,b.y,"left")}}if(y.hidden&&f<465){y.hidden=!1;let E=Math.max(...v.map(b=>b.x));m(y,E+73,.331*f,"left")}if(i.some(E=>E.hidden)&&f>620){let E=M-24,[,b,T,A,C]=x,R=z=>z.bottom>E-22&&z.top<E+22,P=Math.max(12,R(b)?b.right+8:0,R(T)?T.right+8:0),L=Math.min(h-12,R(A)?A.left-8:h,R(C)?C.left-8:h),D=(P+L)/2;if(L-P>=320){x.length=g;for(let z of i)z.hidden=!1;m(p,D-115,E,"none"),m(y,D,E,"none"),m(_,D+115,E,"none")}}}return h=>{if(!h){e.hidden||(e.hidden=!0);return}let f=innerWidth+"x"+innerHeight;if(f!==s){s=f,l=!0;let{position:d,offset:m,envelope:x,stripY:g}=ya(innerWidth,innerHeight);r=d.add(m),o=x,a=g}let u=n.position.distanceToSquared(r)<1e-5;e.hidden===u&&(e.hidden=!u),u&&l&&(l=!1,c())}}function ps(n,t,e="Root"){let i=t[n].p/t[0].p;return{x:12.55+1.036*Math.floor(n/5),z:[0,1.36,-1.36,2.72,-2.72][n%5],height:7.1*(e==="Linear"?i:Math.sqrt(i))}}function O2(n,t){let e=n/t<.76,i=e?Math.max(1.47,530/n):Math.max(1,770/t);return{target:[13.74,e?.09:.51,0],offset:[16.42,8.46,8.75].map(s=>s*i)}}var jh=-2.37;function Jh({x:n,z:t},e,i,s){return s.set(12.025+(n-12.025)*i,-2.47+.33*Math.sin(Math.PI*i),e+(t-e)*i)}var Vf=(...n)=>new N(...n);function B2(n,t,e,i,s){let{stage:r,view:o,block:a}=e,l=innerWidth,c=innerHeight,h=l/c<.76,f=[];function u(w,E,b,T,A,C){for(let R of[w,E])for(let P of[b,T])for(let L of[A,C])f.push(Vf(R,P,L))}if(r===4&&!o){let w=Vf(-7.97+7*(a-1),.62+S0(h),0);f=Mf(t.tokens.length,h).map(E=>E.add(w))}else o==="source"?u(-14.2,12.1,0,8,-14,-8):r===8?t.ranking.forEach((w,E)=>{let{x:b,z:T,height:A}=ps(E,t.ranking,t.heightScale);u(b-.46,b+.46,-2.88,A-2,T-.57,T+.57)}):f=n.subject();if(!f?.length)return;let d=new de().setFromPoints(f).getCenter(Vf());f.forEach(w=>w.sub(d));let m=document.getElementById("narrator").getBoundingClientRect(),x=m.left>l*.5,g=l>1100&&c>630,p=x?58:g?88:l>760?139:c<=630?69:150,_=x?c-14:m.top-14,y=x?14:g?180:l>760?57:20,v=x?m.left-16:l>760?l-74:l-20,M={left:y,rightEdge:v,top:Math.min(p,_-120),bottom:_};if(s){let w=l>600&&c<=630;l>760||w?(M.left=g?174:22,M.rightEdge=document.querySelector("aside").getBoundingClientRect().left-18,M.top=w?60:g?86:142,M.bottom=c-17):(M.left=15,M.rightEdge=l-15,M.top=60,M.bottom=c*.42-12)}let S=i.clone().normalize();return Vs(d,f,S,l,c,M,r===8?13:6.8)}var br=n=>document.getElementById(n),O8=n=>(100*n).toFixed(2)+"%",va=P0.heldout,B8=`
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
<div id="benchmarks"><div><span>Mean loss</span><b>${va.initial.nll.toFixed(3)} \u2192 ${va.trained.nll.toFixed(3)}</b></div><div><span>Top choice correct</span><b>${va.initial.correct} \u2192 ${va.trained.correct} of ${va.targets}</b></div></div>
<p>The full decoder learned on ${P0.train.sentences} short sentences about machines, light, time and space. These results use ${va.sentences} separate sentences. Lower loss means the model assigned more probability to the correct next words, measured by mean negative log probability.</p>
<details><summary>Data and limitations</summary>
<p>This toy language has 20 known inputs and 19 possible outputs. \u201CIntelligence\u201D is input-only. Training ignores that target. Other inputs keep a fixed vector for each spelling.</p>
<p>During ${P0.steps} AdamW steps the decoder updated 8,304 parameters, including all three attention blocks, embeddings and output weights. The training loss used ${Math.round(100*P0.smoothing)}% label smoothing.</p>
<p>The scores above refer to the standard decoder with MHA, RoPE, RMSNorm, SwiGLU and temperature 1. Changing the settings reuses matching projections. Extra experts, routing, latent KV and the encoder and cross-attention blocks use their initial weights. You can train each output matrix further in this tab.</p>
</details></section>`;function V2(n,t,e,{change:i,example:s,inspect:r,highlight:o}){n("Compare weights",B8);let a=t.cfg.checkpoint==="Trained"?[e,t]:[t,e];for(let u of br("bases").children){let d=u.textContent;u.setAttribute("aria-pressed",String(t.cfg.checkpoint===d)),u.onclick=()=>i(d)}br("modelPrompt").textContent=t.tokens.join(" ");for(let u of br("examples").children)u.onclick=()=>s(u.textContent);let l=t.tokens.filter(u=>!R0.includes(u.toLowerCase())).length,c=(t.encoder?"Encoder\u2013decoder \xB7 ":"")+t.cfg.attention+" \xB7 T "+t.cfg.temperature.toFixed(2),h=a.map(u=>u.lesson.steps);br("basisInfo").textContent=c+(l?" \xB7 "+l+" unseen "+(l===1?"input":"inputs"):" \xB7 all inputs known")+(h.some(Boolean)?" \xB7 "+h.join(" / ")+" local updates":"");let f=t.vocab.map((u,d)=>({token:u,p:a.map(m=>m.probabilities[d]),peak:Math.max(...a.map(m=>m.probabilities[d]))})).sort((u,d)=>d.peak-u.peak);for(let{token:u,p:d}of f){let m=document.createElement("button");m.className="compareRow";let x=t.ranking.findIndex(g=>g.token===u);m.innerHTML="<span></span><span></span><span></span>",m.children[0].textContent=u,d.forEach((g,p)=>{let _=m.children[p+1];_.style.setProperty("--pct",100*g+"%"),_.textContent=O8(g),_.title=String(g)}),m.onmouseenter=()=>o(x),m.onmouseleave=()=>o(),m.onclick=()=>r(x),br("odds").append(m)}br("moreWords").onclick=()=>{let u=br("odds").classList.toggle("expanded");br("moreWords").textContent=u?"Top five \u2191":"All 19 words \u2193"}}var ms=(...n)=>new N(...n),{smoothstep:Hf}=Se,fo=2450,H2=3700;function V8({ranking:n,rank:t,count:e,loop:i,heightScale:s}){let{x:r,z:o,height:a}=ps(t,n,s),l=ms(r,a-1.916,o),c=Math.min(16,e+1),h=.5*(c-1)*Math.min(.94,6/c);return new ur(i?[l,ms(r,a-1.02,o),ms(13.48,5.38,3.61),ms(6.88,6.77,4.4),ms(-1.1,6.68,4.15),ms(-8.2,5.65,4.08),ms(-12.52,3.68,h+.48),ms(-13,1.134,h)]:[l,ms(r,a-1.17,o),ms(r,a-.54,o)])}function G2(n,t){let e={depthMap:t.depthMap,resolution:t.resolution,head:{value:0},alpha:{value:0},clock:t.clock},i=(d,m)=>new fe({uniforms:e,depthTest:!1,depthWrite:!1,transparent:!0,blending:ci,vertexShader:d,fragmentShader:m}),s=i(`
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
  }`),o,a,l,c,h;function f(){l&&(n.remove(l,c),l.geometry.dispose(),c.geometry.dispose(),l=c=h=a=o=null)}function u(d){f(),o=d,a=V8(d),l=new ve(new a0(a,d.loop?112:8,.037,6),s);let m=new ye,x=[],g=[],p=d.loop?608:54;for(let _=0;_<p;_++)x.push(...a.getPointAt(_/p).toArray()),g.push(_/p,_*.61803399%1,_*.821955%1);m.setAttribute("position",new oe(x,3)),m.setAttribute("seed",new oe(g,3)),c=new _i(m,r),l.frustumCulled=c.frustumCulled=!1,n.add(l,c),h={source:!1,focus:0,skip:0,tokens:[d.token],values:[Pf(d.token,d.cfg)]}}return d=>{if(!d||d.elapsed>(d.loop?fo:H2))return f(),null;d!==o&&u(d);let m=d.elapsed/(d.loop?fo:H2),x=Hf(m,0,d.loop?1:.28),g=Hf(m,0,.075)*(d.loop?1:1-Hf(m,.77,1));return e.head.value=x,e.alpha.value=g,{step:h,sample:!0,pose:a.getPointAt(x),phase:m,fade:g}}}var Ji=n=>document.getElementById(n),Gf=n=>(100*n).toFixed(3)+"%";function W2(n,t,e){let{token:i,ranking:s,rank:r,r:o,low:a,high:l,temperature:c}=n;t("How the token was sampled",`
 <div id="sampleDetail">
 <div id="actualPick"></div>
 <p>Temperature <span id="usedTemperature"></span>. Each word occupies its share of the interval from zero to one. The random draw lands in exactly one band.</p>
 <div id="cdf"></div>
 <input type="range" min="0" step="any" max="0.9999999999999999" id="probe" aria-label="Explore a random draw"/>
 <output id="probeWord"></output>
 <p>Move the slider or select a row to test another draw. This leaves the generated text unchanged.</p>
 <div id="drawActions"><button id="originalDraw">Original draw</button><button id="resumeLoop" class="primary">\u25B6 Resume</button></div>
 <div id="bands"></div></div>`),Ji("actualPick").textContent="\u201C"+i+"\u201D \xB7 rank "+(r+1)+" \xB7 "+Gf(n.p),Ji("actualPick").title="Actual draw "+o+" in ["+a+", "+l+")",Ji("usedTemperature").textContent=String(c),Ji("resumeLoop").hidden=!e,e&&(Ji("resumeLoop").onclick=e);let h=Ji("cdf"),f=Ji("probe"),u=Ji("bands"),d=0;for(let[x,g]of s.entries()){let p=x===s.length-1?1:Math.min(1,d+g.p),_=d+(p-d)/2,y=document.createElement("span");y.style.width=g.p*100+"%",y.title=g.token+" \xB7 "+Gf(g.p),h.append(y);let v=document.createElement("button");v.title="["+d+", "+p+")",v.disabled=!(d<p),v.innerHTML="<span></span><span></span><span></span>",v.children[0].textContent=x+1+"  "+g.token,v.children[1].textContent=Gf(g.p),v.children[2].textContent="\u03A3 "+p.toFixed(6),v.onclick=()=>m(_),x===r&&v.classList.add("actual"),u.append(v),d=p}function m(x){f.value=x;let g=Bh(n,x);Ji("probeWord").textContent="r = "+x.toFixed(7)+" \u2192 "+g.token+`
[`+g.low.toFixed(7)+", "+g.high.toFixed(7)+")",Ji("probeWord").title=x+" in ["+g.low+", "+g.high+")",h.style.setProperty("--at",x*100+"%"),[...h.children].forEach((p,_)=>{p.classList.toggle("chosen",_===g.rank),u.children[_].setAttribute("aria-pressed",String(_===g.rank))})}f.oninput=()=>m(Math.min(1-Number.EPSILON/2,f.valueAsNumber)),Ji("originalDraw").onclick=()=>m(o),m(o)}var Wf=[3,4,5,6,7,10,"encoder","cross"],X2={1:[-12.89,.15,0,3.6,3.23,6.34],2:[-10.81,.38,0,.64,6.41,6.75],3:[-9.6,.48,0,.54,6.84,6.66],4:[-7.96,2.13,0,3.36,7.19,6.46],5:[-7.95,-2.24,2.5,3.43,2.54,2.83],6:[-6.4,.08,0,6.66,1.2,6.82],7:[-4.7,.03,0,2.96,8.34,6.48],8:[13.91,.67,0,4.16,7,6.88],9:[2.65,-3.1,4.08,4.88,1.94,1.46],10:[-3.5,-3.05,3.89,2.17,2.28,1.77],encoder:[-6.91,3.16,-11,6.51,5.72,6.39],cross:[-7.76,2.86,-5.3,3.22,5.83,5.42]};function H8(n,t){if(!X2[n])return null;let[e,i,s,...r]=X2[n];return{x:e+(Wf.includes(n)?7*t:0),y:i,z:s,size:r}}function Y2(n,t){let e={tone:{value:new it},dimensions:{value:new N}},i=new fe({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:ci,vertexShader:`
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
    }`}),s=new ve(new En,i);return s.renderOrder=8,s.visible=!1,n.add(s),(r,o)=>{s.visible=!!r,r&&(s.position.set(r.x,r.y,r.z),s.scale.set(...r.size),e.tone.value.set(o),e.dimensions.value.copy(s.scale)),t.locate(r)}}var q2=n=>document.querySelector(n);function K2({stages:n,world:t,entries:e,current:i,block:s,dual:r,leave:o,visit:a,library:l}){let c=q2("#content"),h=n.map(([M,S,w],E)=>({stage:E,name:M,tone:w,count:e.filter(b=>b.stage===E).length}));h.push({name:"Encoder",stage:"encoder",tone:"#65ffe5"},{name:"Cross-attention",stage:"cross",tone:"#ffcb76"});let f=document.createElement("div");f.id="destinations";let u=Math.max(0,h.findIndex(M=>M.stage===i)),d=0,m=[],x=[];f.innerHTML='<div class="blockSwitch"><span>Block</span><div></div></div>';let g=f.querySelector(".blockSwitch div");for(let M=0;M<3;M++){let S=document.createElement("button");S.textContent=String(M+1),S.setAttribute("aria-label","Block "+(M+1)),S.onclick=()=>p(M),x.push(S),g.append(S)}function p(M){s=(M+3)%3,x.forEach((S,w)=>S.setAttribute("aria-pressed",String(w===s))),m.forEach(([S],w)=>{let{stage:E}=h[w];S.href="#flight/"+(r&&E===0?"dual":E)+(Wf.includes(E)?"/"+(s+1):"")}),_(u,d)}function _(M,S,w=!1){u=M,d=Math.max(0,Math.min(S,m[M].length-1));let E=m[u][d],{stage:b,tone:T}=h[u];q2("#heading").textContent="Flight map \xB7 "+e.length,f.querySelector(".blockSwitch span").textContent=Wf.includes(b)?"Block "+(s+1):"Block";for(let A of m)A[0].parentNode.classList.toggle("highlighted",A.includes(E));if(t.locate(H8(b,s),T),w){E.focus({preventScroll:!0});let A=c.closest("aside"),C=E.getBoundingClientRect(),R=A.getBoundingClientRect(),P=f.firstChild.getBoundingClientRect().bottom;C.top<P?A.scrollTop+=C.top-P-4:C.bottom>R.bottom-4&&(A.scrollTop+=C.bottom-R.bottom+8)}}function y(M,S){let w=(u+S+h.length)%h.length;_(w,Math.max(0,d+M),!0)}for(let[M,{name:S,stage:w,count:E,tone:b}]of h.entries()){if(w==="encoder"){let R=document.createElement("small");R.textContent="Encoder\u2013decoder",f.append(R)}let T=document.createElement("div");T.className="destination",T.style.setProperty("--tone",b);let A=document.createElement("a");A.textContent=S,A.setAttribute("aria-label","Fly to "+S),w===i&&A.setAttribute("aria-current","location"),A.dataset.place=w,A.onclick=R=>{R.ctrlKey||R.shiftKey||R.altKey||R.metaKey||(R.preventDefault(),a(A.hash))};let C=[A];if(E){let R=document.createElement("button");R.textContent=E,R.title="Browse "+E+" entries",R.setAttribute("aria-label","Browse "+E+" "+S+" entries"),R.onclick=()=>l(w),C.push(R)}C.forEach((R,P)=>{R.onfocus=()=>_(M,P),R.onpointerenter=L=>{L.pointerType!=="touch"&&_(M,P)},T.append(R)}),m.push(C),f.append(T)}c.replaceChildren(f),p(s);let v=()=>{let M=innerWidth/innerHeight,S=innerWidth<=760,w=(S?new N(-10,49,17):new N(-11,32,23)).multiplyScalar(S?Math.max(1,.66/M):Math.max(.91,1.67/M));r&&w.multiplyScalar(S?1.05:1.16),t.fly(new N(0,.22,r?-4.9:.61),w)};return v(),_(u,0,!0),{view:v,end(){t.locate(null),f.remove()},key(M){let S={ArrowDown:[0,1],ArrowUp:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]};if(S[M])return y(...S[M]),!0;if(M==="[")p(s-1);else if(M==="]")p(s+1);else return!1;return!0},pad(M){if(M(1)){o();return}(M(4)||M(5))&&p(s+(M(4)?-1:1)),(M(12)||M(13))&&y(0,M(12)?-1:1),(M(14)||M(15))&&y(M(14)?-1:1,0),M(0)&&m[u][d].click()}}}function $i(n,t,e,i,s,r=-1){let o=n.encoder,a=(t?n:o).tokens,l=o.tokens,c=a[i]===void 0?a.length-1:i,h=(t?n:o).layers[e],f=h.rows[c],u=(t?f.cross:f).heads[s],d=t?h.memory:h.cache,m=t?s:u.group,x=t?u.q:h.cache[c].Q[s],{weights:g,scores:p,value:_}=u,y=g.indexOf(Math.max(...g)),v=l[r]===void 0?y:r,M=d[v].K[m],S=d[v].V[m],w=x.map((b,T)=>b*M[T]/Math.sqrt(x.length)),E=S.map(b=>b*g[v]);return{queries:a,keys:l,q:c,h:s,k:v,group:m,Q:x,K:M,V:S,weights:g,scores:p,value:_,scaled:w,contribution:E,layer:e,cross:t,best:y}}var qs=n=>Number(n.toPrecision(6)).toString(),Z2=n=>document.getElementById(n),$h=`<details id="dotTerms" hidden>
  <summary>Trace projection</summary>
  <div class="dotMath"></div>
  <table><thead><tr><th>i</th><th>Input</th><th>Weight</th><th>Product</th></tr></thead>
  <tbody></tbody></table>
  <output id="factor" hidden></output>
</details>`;function Qh(n,t,e,i,s){let r=n.source?t.encoder:t,o=d2(r,n.layer,e,i,s),{d:a,group:l,angle:c,mate:h,direct:f,before:u,storage:d,value:m,input:x,weights:g,terms:p,reconstructed:_}=o,y=i==="Q"||_?"Head "+(l+1):i==="Latent"?"Latent":"KV group "+(l+1),v=Z2("dotTerms"),M=i==="Latent"?y:y+" \xB7 "+i;v.querySelector("summary").textContent=M+" \xB7 C"+(s+1)+" \xB7 "+x.length+" products";let S=v.querySelector(".dotMath");S.replaceChildren();let w=A=>{let C=document.createElement("p");C.textContent=A,S.append(C)};w("Dot product of "+(_?"stored latent channels":"normalized inputs")+" and weight row "+(a+1)+" = "+qs(f)),c!==null&&(w("RoPE \xB7 \u03B8 = "+qs(c)+" rad at position "+e),w(qs(f)+" \xD7 cos \u03B8 "+(a%2?"+":"\u2212")+" ("+qs(h)+") \xD7 sin \u03B8 = "+qs(u))),d&&w(d+" write and read \xB7 "+qs(u)+" \u2192 "+qs(m)+" \xB7 \u0394 "+qs(m-u));let E=Z2("factor");E.hidden=!0;let b=Math.max(1e-12,...p.map(Math.abs)),T=v.querySelector("tbody");T.replaceChildren();for(let[A,C]of p.entries()){let R=T.insertRow();for(let D of[A+1,x[A],g[A],C]){let z=R.insertCell();z.textContent=qs(D),z.title=D,z.dataset.exact=D}let P=R.lastElementChild,L=document.createElement("button");L.textContent=P.textContent,L.style.setProperty("--bar",100*Math.abs(C)/b+"%"),L.style.setProperty("--ink",C<0?"#ff529443":"#32ffee32"),L.setAttribute("aria-label","Show full calculation for product "+(A+1)+", "+C),L.setAttribute("aria-pressed","false"),L.setAttribute("aria-controls","factor"),L.onclick=()=>{let D=L.getAttribute("aria-pressed")==="true";for(let F of T.querySelectorAll('[aria-pressed="true"]'))F.setAttribute("aria-pressed","false");if(E.hidden=D,D)return;L.setAttribute("aria-pressed","true"),E.textContent="i = "+(A+1)+" \xB7 "+x[A]+" \xD7 "+g[A]+" = "+C;let z=L.getBoundingClientRect().bottom+8-E.getBoundingClientRect().top;z>0&&(v.closest("aside").scrollTop+=z)},P.replaceChildren(L)}return i!=="Q"&&!_&&i!=="Latent"?l*4/r.groups:l}var di=n=>document.getElementById(n),G8=`<section id="signal">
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
${$h}
<p id="stepDescription"></p>
</section>`;function W8(n,t){return n.section==="Position"&&t.position==="None"?"No positional offset or rotation is applied.":n.section==="Position"?t.position==="RoPE"?"The input is unchanged here. RoPE rotates paired channels of Q and K in each attention block.":"Each channel adds its sinusoidal offset to the embedding.":n.label.endsWith("Weighted values")?"Each row is one head\u2019s weighted sum of value vectors. Read the four rows together for the input to the output projection.":n.label.includes("Q \xB7 ")?"Four projected queries, one per row. Select K or V to inspect the vectors read by attention.":n.label.includes("Residual")?n.readout.split(" \xB7 ")[0]+" addition.":n.label.endsWith("Attention")||n.section==="Cross-attention"?"The output projection combines the four heads. This is the update before residual addition.":n.section==="Feed-forward"?"Sixteen channels after the down projection, before residual addition.":n.label==="Logits"?"Dot products with the rows of the output matrix, in vocabulary order.":n.label==="Sampling"?"Softmax of the logits divided by temperature, in vocabulary order. Sampling draws from this distribution.":n.label.endsWith("norm")||n.label.endsWith("Norm")?t.norm+" output.":n.label.endsWith("Embedding")?t.checkpoint==="Initial"?"Each distinct spelling has an initial embedding. Known words ignore case.":"The decoder learned 20 word embeddings. Unseen tokens use the initial vector for that spelling.":"Normalized encoder output for cross-attention."}function Xf(n,t,e,i,s=()=>{},r=0){n("Live tensor",G8,!0);let o=di("packetLane"),a=r,l;di("priorStep").onclick=()=>t(-1),di("nextStep").onclick=()=>t(1),di("resumeSignal").onclick=e;function c({step:h},f,u){if(h===l)return;let d=f.indexOf(h);l=h,di("stepName").textContent=d+1+" / "+f.length+" \xB7 "+h.label,di("priorStep").disabled=d===0,di("nextStep").disabled=d===f.length-1;let m=Math.max(h.focus,h.skip);i=i>=m&&i<h.tokens.length?i:h.tokens.length-1,o.replaceChildren();for(let w=m;w<h.tokens.length;w++)o.add(new Option(w+1+" \xB7 "+h.tokens[w],w));o.value=i,o.disabled=o.length<2;let x=!!h.values.length,g=di("flowCells");g.classList.toggle("vocabulary",!x);let p=h.source?u.encoder:u,_=h.label.includes("Q \xB7 "),y="Q",v=di("roles");v.hidden=di("dotTerms").hidden=!_,di("dotTerms").open=!1,v.replaceChildren();let M=(x?" Mint is nonnegative. Pink is negative.":"")+(h.skip&&h.values.length>1?" "+h.skip+" cached tokens skipped.":"");if(_)for(let w of["Q","K","V",...p.cfg.attention==="MLA"?["Latent"]:[]]){let E=document.createElement("button");E.textContent=w,E.title={Q:"Queries",K:"Keys",V:"Values",Latent:"Compressed latent channels"}[w],E.onclick=()=>{y=w,S()},v.append(E)}function S(){for(let A of v.children)A.setAttribute("aria-pressed",String(y===A.textContent));let w=_&&p.layers[h.layer].cache[i],E=y==="Q"?W8(h,u.cfg):y==="Latent"?"These four stored channels reconstruct all keys and values for this token.":{K:"Keys",V:"Values"}[y]+" as read by attention. "+(w.latent?"Each row is one reconstructed head.":"One row for each stored KV group.");di("stepDescription").textContent=E+M+(_?" Expand the products and select a bar for full precision.":"");let b=y==="Latent"?w.latent:y!=="Q"?w[y].flat():x?h.values[i-h.focus]:h.label==="Logits"?u.logits:u.probabilities;a>=b.length&&(a=0),g.replaceChildren();let T=A=>{a=A;for(let[P,L]of Array.from(g.children).entries())L.setAttribute("aria-pressed",String(P===A));di("datum").textContent=(x?"C"+(A+1):u.vocab[A])+" = "+b[A];let C=_?Qh(h,u,i,y,A):null,R=C===null?A:4*C+A%4;c.highlight=()=>s(h,i,R),c.highlight()};for(let[A,C]of b.entries()){let R=document.createElement("button"),P=x?"C"+(A+1):u.vocab[A];R.title=P+" = "+C,R.setAttribute("aria-label",R.title),R.dataset.value=C,R.textContent=x?C.toFixed(3):P+" "+C.toFixed(3),R.style.setProperty("--fill",C<0?"255 64 138":"31 255 209"),R.style.setProperty("--energy",.05+.26*Math.abs(Math.tanh(C))),R.onclick=()=>T(A),g.append(R)}T(a)}o.onchange=()=>{i=+o.value,S()},S()}return c}var z0={self:2.69,cross:3.15,mlp:6.22};function j2(n,t=n.tokens.length-1){let e=n.input[t],i=[];for(let[s,r]of n.layers.entries()){let a=function(l,c,h,f,u){let d=0;for(let x=1;x<f.length;x++)Math.abs(f[x])>Math.abs(f[d])&&(d=x);let m=Math.sqrt(f.reduce((x,g)=>x+g*g,0)/f.length);i.push({kind:l,l:s,token:t,name:c,color:h,channel:d,rms:m,at:-9.6+s*7+z0[l],before:e[d],update:f[d],after:u[d]}),e=u},o=r.rows[t];a("self","Self","#ffbb67",o.attention,o.selfResidual),o.cross&&a("cross","Cross","#ff7eaf",o.cross.update,o.residual),a("mlp","MLP","#bc8aff",o.down,o.output)}return i}function qf(n,t,e){let i=-12+24*n,s=(i+10.395)*Math.PI/3.5,r=Math.min(1,Math.max(0,(12-Math.abs(i))/1.42)),o=r*r*(3-2*r);return[i,.038+t*.134+.158*o*Math.sin(2*s),e*(2.5+o*(1.58-.47*Math.cos(2*s)))]}var J2=`
vec3 bypassPoint(float t,float lane,float side) {
 float x=-12.+24.*t, angle=(x+10.395)*1.795195802;
 float envelope=smoothstep(0.,1.42,12.-abs(x));
 return vec3(x,.038+lane*.134+.158*envelope*sin(angle),side*(2.5+envelope*(1.58-.47*cos(angle))));
}`;var $2=n=>n.map(t=>(100*t).toFixed(1)+"%").join("  "),O0=(n,t)=>n==="LayerNorm"?"\u03BC "+t.mean.toFixed(4)+" \xB7 \u03C3\xB2 "+t.variance.toFixed(4):"RMS "+t.rms.toFixed(4);function Q2(n,t,e){let i=t.source?n.encoder:n,{stat:s}=ds(i,t.layer,e,t.site);return["Self","MLP","Cross"][t.site]+" \xB7 T"+(e+1)+" \xB7 "+O0(n.cfg.norm,s)}function B0(n,t=!1){let e=t?n.encoder:n,{tokens:i,embeddings:s,layers:r,cfg:o}=e,a=[],l=(h,f,u,d,m,x=0,g=0)=>{a.push({x:h,label:(t?"Encoder \xB7 ":"")+f,section:u,values:d,readout:m,layer:x,focus:g,source:t,tokens:i,skip:e.reuse})},c=i.join("  \xB7  ");l(-13,"Embedding","Input",s,c),l(-11.24,"Position","Position",e.input,o.position+" \xB7 "+c);for(let[h,{cache:f,rows:u,store:d}]of r.entries()){let m=-9.6+7*h,x=(y,v,...M)=>l(m+y,"Block "+(h+1)+" \xB7 "+v,...M,h),g=u.at(-1),p=o.norm,_=y=>u.map(v=>v[y]);x(0,p,"Normalization",f.map(y=>y.pre.output),O0(p,f.at(-1).pre)),a.at(-1).site=0,x(.79,t?"Q \xB7 K \xB7 V":"Q \xB7 KV cache",t?"Encoder":"KV cache",f.map(y=>y.Q.flat()),t?"4 queries \xB7 "+e.groups+" KV groups":o.precision+" \xB7 "+d.bytes+" B \xB7 "+e.reuse+" reused tokens"),x(1.26,"Weighted values","Attention",u.map(y=>y.heads.flatMap(v=>v.value)),"Head 1 \xB7 "+$2(g.heads[0].weights)),a.at(-1).transfer=t?"encoder":"self",x(1.72,"Attention","Attention",_("attention"),"Output projection \xB7 C1 "+g.attention[0].toFixed(4)),x(z0.self,"Residual","Residual",_("selfResidual"),"After attention \xB7 C1 "+g.selfResidual[0].toFixed(4)),g.cross&&(x(2.805,p,"Normalization",u.map(y=>y.cross.pre.output),O0(p,g.cross.pre)),a.at(-1).site=2,x(2.92,"Cross-attention","Cross-attention",u.map(y=>y.cross.update),"Source \xB7 "+$2(g.cross.heads[0].weights)),a.at(-1).transfer="cross",x(z0.cross,"Residual","Residual",_("residual"),"After cross-attention \xB7 C1 "+g.residual[0].toFixed(4))),x(3.42,p,"Normalization",u.map(y=>y.post.output),O0(p,g.post)),a.at(-1).site=1,x(4.88,"Feed-forward","Feed-forward",_("down"),o.mlp+" \xB7 16 \u2192 32 \u2192 16"+(g.routing.length>1?" \xB7 Expert "+(g.expert+1):"")),x(z0.mlp,"Residual","Residual",_("output"),"After MLP \xB7 C1 "+g.output[0].toFixed(4))}if(t)l(11.3,"Source memory","Encoder",e.context,i.length+" normalized source vectors",2),a.at(-1).memory=!0;else{let h=e.ranking.slice(0,3).map(u=>u.token+" "+(100*u.p).toFixed(2)+"%").join(" \xB7 "),f=i.length-1;l(11.93,"Final norm","Output",[e.final.output],o.norm+" \xB7 "+O0(o.norm,e.final),2,f),l(13.46,"Logits","Output",[],h,2,f),l(14.87,"Sampling","Output",[],h,2,f)}return a}function q8(n,t){let e=n.length*Math.max(0,Math.min(1,t)),i=Math.min(n.length-1,Math.floor(e)),s=n[i],r=n[i+1]||s;return{step:s,x:s.x+(e-i)*(r.x-s.x),phase:e-i}}function t3(n,t){let e=t>8e3,i=n.encoder&&!n.reuse?e?t*30/27:3200:0,s=e?.17:0,r=e?4/30:0,o=e?18/30:1,a=B0(n),l=i?B0(n,!0):[],c=[...l,...a];function h(m){let x=m<i,g=x?(m/i-r)/o:((m-i)/t-s)/(1-s);return{...q8(x?l:a,g),elapsed:m,done:m>=i+t}}function f(m){return m<l.length?(r+m/l.length*o)*i:i+t*(s+(1-s)*(m-l.length)/a.length)}function u(m){return f(Math.min(c.length-1,Math.max(0,m))+.33)}function d(m){return m<=0?0:m>=c.length?t+i:m===l.length?i:f(m)}return{steps:c,trace:h,seek:u,startAt:d,prefill:i,duration:t}}var Y8=[[-15.15,16.35,-4.32,-3.48,-4.13,4.13],[-14.35,-11.23,-2,.89,-3.14,3.18],[-11.76,9.66,-2.87,4.58,-4.22,-3.99],[-10.62,9.86,-3.68,3.54,3.9,4.64],[11.31,14.76,-3.77,3.84,-3.97,3.52],[11.7,16.12,3.2,5.1,-3.28,3.28],[-9.18,7.49,2.2,4.45,-2.93,2.93]],K8=Y8.flatMap(([n,t,e,i,s,r])=>[n,t].flatMap(o=>[e,i].flatMap(a=>[s,r].map(l=>[o,a,l])))),Z8=.5/Math.tan(21*Math.PI/180);function e3(n,t){let e=t*Z8,i=t<=600,s=t<=740,r=(n*.5-(s?16:n*.0245+(n>850?139:36)))/e,o=(n*.5-(n<=760?n*.02+42:n*.03+52))/e,a=(t*.5-(i?131:s?184:n<=760?t*.12+99:t*.128+100))/e,l=(t*.5-(i?115:n<=760?124:160+t*.02))/e,c=Math.min(1,Math.max(0,(n/t-.433)/.467)),h=(12.2+49.45*c)*Math.PI/180,f=(45-22.71*c)*Math.PI/180,u=Math.cos(h),d=Math.sin(h),m=Math.cos(f),x=Math.sin(f),g=-1/0,p=1/0,_=-1/0,y=1/0;for(let[w,E,b]of K8){let T=u*w-d*b,A=d*w+u*b,C=x*T+m*E,R=m*T-x*E;g=Math.max(g,A-o*R),p=Math.min(p,A+r*R),_=Math.max(_,C-a*R),y=Math.min(y,C+l*R)}let v=Math.max((g-p)/(r+o),(_-y)/(a+l)),M=.5*(p+g+(r-o)*v),S=.5*(y+_+(l-a)*v);return{target:[d*M+u*x*S,m*S,u*M-d*x*S],offset:[-u*m*v,x*v,d*m*v]}}function po(n,t){let e=n/t;if(t>=461&&n>=240&&e<.84)return e3(n,t);let i=e<.9,s=i&&t<=460?Math.max(1,.51/e,.52+364/t):Math.max(.84,1.46/e,.56+295/t),r=[-1.6,.02,0],o=(i&&t<=460?[-39.5,24.14,3.06]:[-16.35,14.1,30.29]).map(f=>s*f);if(t<461||n<240||e>=1.16)return{target:r,offset:o};let a=e3(n,t),l=(e-.84)/.32,c=l*l*(3-2*l),h=(f,u)=>f.map((d,m)=>d+(u[m]-d)*c);return{target:h(a.target,r),offset:h(a.offset,o)}}var wi=["Architecture","Embedding","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Training","Quantization"];function n3(n,t){return n==="architectures"?0:n==="cache"?5:t.family==="positional"?2:n==="attention"?4:["fp8","gptq","awq"].includes(t.slug)?10:{"embeddings-tokenization":1,normalization:3,"residual-depth":6,activations:7,"ffn-moe":7,inference:8,training:9}[t.family]}var j8=[[-12.68,-2.5,4.13,6],[-12.68,-1.45,4.13,5],[-11.42,3.43,-4.04,7],[-9.57,3.26,3.95,4,3],[-8,3.74,-4.04,6,3],[-8,-3.68,4.42,8,3],[-6.18,-1.04,3.95,3,3],[-4.6,3.86,-4.04,6,3],[14,-1.49,4.07,5],[2.65,-3.68,4.42,5],[10.5,-3.82,4,3]],J8={attention:"attention",techniques:"techniques",cache:"kv-cache",architectures:"architectures"};function $8(n){let t=wi.map(()=>0),e=[...t];for(let[i,s]of Object.entries(n))for(let r of s)e[n3(i,r)]++;return Object.entries(n).flatMap(([i,s])=>s.map(r=>{let o=n3(i,r),a=i+"-"+(r.slug||r.id),[l,c,h,f,u=1]=j8[o],d=t[o]++,m=Math.ceil(e[o]/u),x=Math.floor(d/m),g=d%m,p=h<0?-1:1,_=Math.min(m,e[o]-m*x),y=Math.ceil(_/f),v=[l+7*x+p*(g%f-(f-1)/2)*.38,c+.36*(y-1-Math.floor(g/f)),h];return{id:a,stage:o,bank:x,point:v,index:d,total:e[o],banks:u,side:p,rack:{center:[l+7*x,c+.18*(y-1),h],cols:f,rows:y},raw:r,search:(wi[o]+" "+i+" "+Object.values(r).join(" ")).toLowerCase()}}))}var Q8={attention:120,techniques:76,cache:48,architectures:12};async function t7(n,t){for(let e=0;e<2;e++){let i=new AbortController,s=setTimeout(()=>i.abort(),6e3);try{let r=await fetch("./data/"+t+".json",{signal:i.signal,cache:e?"reload":"default"});if(!r.ok)throw Error(t+" returned HTTP "+r.status);let o=await r.json();if(!Array.isArray(o)||o.length!==Q8[n]||o.some(a=>!a?.name||!(a.slug||a.id))||new Set(o.map(a=>String(a.slug||a.id))).size!==o.length)throw Error("Incomplete "+t+" catalog");return o}catch(r){if(e)throw r}finally{clearTimeout(s)}await new Promise(r=>setTimeout(r,240))}}async function i3(n=()=>{}){let t=0,e=!1;n(0);let i=await Promise.all(Object.entries(J8).map(async([r,o])=>{let a=await t7(r,o);return t+=a.length,e||n(t),[r,a]})).catch(r=>{throw e=!0,r}),s=$8(Object.fromEntries(i));if(s.length!==256||new Set(s.map(r=>r.id)).size!==256)throw Error("Incomplete atlas");return s}var _a=n=>document.querySelector(n),Xn=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),V0=n=>String(n).normalize("NFKD").toLowerCase().replace(/\p{M}+/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim(),Kf=n=>n.raw.slug||n.raw.id,Yf=n=>({architectures:"Architecture",attention:"Attention",techniques:"Technique",cache:"KV cache"})[n.id.split("-")[0]],s3={formula:"Formula",composition:"Component ratio",complexity:"Time and memory",stateNote:"KV state",shrinks:"What shrinks",claim:"Reported result",claimX:"Reported multiplier",phase:"Phase",training:"Training requirements",tradeoff:"Tradeoff",risk:"Risks",adopters:"Adopters",usedIn:"Used in",impl:"Implementations",kernelNote:"Kernel notes",role:"Role",exactness:"Exactness",maturity:"Maturity",pattern:"Attention pattern",status:"Status",aliases:"Also known as",tags:"Explore tags",verification:"Source verification",verified:"Verified in the catalog",prominence:"Prominence",inPost:"Included in the original post"},tu=["#66e6db","#9daeff","#ffbd80","#f599be"];function e7(n){return'<div class="shares" aria-hidden="true">'+n.map((e,i)=>'<i style="flex:'+e.share+";background:"+tu[i%tu.length]+'"></i>').join("")+"</div>"+n.map((e,i)=>'<div class="portion" style="--c:'+tu[i%tu.length]+'"><span>'+Xn(e.label)+"</span><b>"+e.share+"</b></div>").join("")}function n7(n,t){return n==="composition"?e7(t):n==="formula"?'<code class="formula" role="math">'+Xn(t)+"</code>":n==="tags"||n==="aliases"?t.map(e=>'<button type="button" data-tag="'+Xn(e)+'">'+Xn(e)+"</button>").join(""):n==="claimX"?Xn(t)+"\xD7":typeof t=="boolean"?t?"Yes":"No":Xn(t)}function i7(n,t,e){if(!t)return 0;let{name:i,slug:s,terms:r,aliases:o,compact:a}=n;return s===t||i===t?500:o.includes(t)?450:a===t.replaceAll(" ","")?410:e.every(l=>r.includes(l))?(i.startsWith(t)?180:i.includes(t)?110:0)+(s.startsWith(t)?90:s.includes(t)?60:0)+(e.every(l=>i.includes(l))?35:0):-1}function s7(n,t){let e=n.raw,i=t.raw;return Kf(n)===Kf(t)?1e3:e.sourceUrl===i.sourceUrl?900:(e.tags||[]).filter(r=>i.tags?.includes(r)).length*16+(e.family===i.family?12:0)+(n.stage===t.stage?4:0)+(e.pattern&&e.pattern===i.pattern?5:0)}function Zf(n){return"#flight/"+n.stage+(n.banks>1?"/"+(n.bank+1):"")}function r3(n,t,{panel:e,close:i,highlight:s}){let r=wi.map((f,u)=>n.filter(d=>d.stage===u)),o=n.map(f=>{let u=f.raw,d=V0(u.name);return{entry:f,name:d,compact:d.replaceAll(" ",""),slug:V0(Kf(f)),aliases:(u.aliases||[]).map(V0),terms:V0(f.search+" "+JSON.stringify(u.composition||[]))}}),a=new Map(n.map(f=>[f.id,f]));function l(f){let u=wi[f.stage]+(Yf(f)===wi[f.stage]?"":" / "+Yf(f));return'<a class="result" style="--c:'+t[f.stage][2]+'" href="#node/'+f.id+'">'+Xn(f.raw.name)+"<small>"+Xn(u)+" \xB7 "+Xn(f.raw.family)+" \xB7 "+f.raw.year+"</small></a>"}function c(f=-1,u=""){i(),e("Search atlas",'<input type="search" id="query" placeholder="Name, formula, family\u2026" aria-label="Search entries" autocomplete="off" aria-controls="matches"><select id="district" aria-label="District"><option value="-1">All districts</option>'+wi.map((p,_)=>'<option value="'+_+'">'+p+" \xB7 "+r[_].length+"</option>").join("")+'</select><p id="total" aria-live="polite"></p><div id="matches"></div>');let d=_a("#query"),m=_a("#district"),x=_a("#matches");d.value=u,m.value=f;function g(){s(null);let p=V0(d.value),_=p.split(" "),y=o.filter(({entry:v})=>m.value==="-1"||v.stage===+m.value).map(v=>({e:v.entry,score:i7(v,p,_)})).filter(v=>v.score>=0).sort((v,M)=>M.score-v.score);x.innerHTML=y.map(({e:v})=>l(v)).join("")||'<p>No stations match these terms.</p><button id="resetFilter">Clear filters</button>',y.length||(_a("#resetFilter").onclick=()=>c()),_a("#total").textContent=y.length+" of "+n.length+" entries"}d.oninput=m.onchange=g,g(),d.focus(),u&&d.select(),d.onkeydown=p=>{p.key==="Enter"&&x.querySelector("a")?.click(),p.key==="ArrowDown"&&(p.preventDefault(),x.querySelector("a")?.focus())},x.onkeydown=p=>{if(!["ArrowDown","ArrowUp"].includes(p.key))return;p.preventDefault(),p.stopPropagation();let _=p.key==="ArrowDown"?p.target.nextElementSibling:p.target.previousElementSibling;_?_.focus():p.key==="ArrowUp"&&d.focus()},x.onfocusin=x.onpointerover=p=>{let _=p.target.closest("a");_&&s(a.get(_.hash.slice(6)))},x.onfocusout=x.onpointerleave=()=>s(null)}function h(f){let{raw:u,stage:d,bank:m,banks:x}=f,g=r[d],p=t[d][2],_=wi[d]+(x>1?" / Block "+(m+1):""),y=b=>"#node/"+g[(f.index+b+g.length)%g.length].id,v=Yf(f),M=(v===wi[d]?"":v+" \xB7 ")+u.family+" \xB7 "+u.year,S='<div class="neighbors"><a href="'+y(-1)+'" aria-label="Previous station">\u2190</a><span>'+(f.index+1)+" / "+g.length+'</span><a href="'+y(1)+'" aria-label="Next station">\u2192</a><button id="nearby">Browse '+wi[d]+"</button></div>",w=Object.keys(s3).filter(b=>u[b]!=null&&String(u[b])!=="").map(b=>"<dt>"+s3[b]+'</dt><dd data-field="'+b+'">'+n7(b,u[b])+"</dd>").join(""),E=n.filter(b=>b!==f).map(b=>({other:b,score:s7(f,b)})).filter(b=>b.score>0).sort((b,T)=>T.score-b.score).slice(0,3);e(_,'<article class="entry" style="--tone:'+p+'">'+S+'<div class="stamp">'+Xn(M)+"</div><h2>"+Xn(u.name)+'</h2><p class="intro">'+Xn(u.mechanism||u.tagline)+'</p><div id="nodeActions"><a class="button" href="'+Zf(f)+'">Fly to '+(d?t[d][0]:"stack")+" \u2197</a></div><dl>"+w+'</dl><a class="source" target="_blank" rel="noopener" href="'+Xn(u.sourceUrl)+'">'+Xn(u.sourceLabel)+' \u2197</a><h3>Related stations</h3><div id="related">'+E.map(({other:b})=>l(b)).join("")+'</div><details id="source-record"><summary>Original record</summary><pre>'+Xn(JSON.stringify(u))+"</pre></details></article>"),_a("#nearby").onclick=()=>c(d);for(let b of document.querySelectorAll("[data-tag]"))b.onclick=()=>c(-1,b.dataset.tag)}return{open:h,search:c}}function o3(n,t,e){let{point:i,side:s,rack:r}=n,o=t<=760,a=o?10:t>=1210?190:18,l=o?t-10:t*.98-420,c=o?64:96,h=o?e*.42:e-(e<490?110:149),f=e/(2*Math.tan(21*Math.PI/180)),u=i[2]+s*.19,d=o||l-a<468||h-c<290,m=d?i:r.center,x=Math.min((l-a)/(.38*r.cols+.28),(h-c)/(.36*r.rows+.25)),g=d?Math.max(160,Math.min(278,e*.31)):Math.max(177,Math.min(290,x)),p=f/g,_=-.136+s*(i[0]-m[0])*.075,y=.102+(i[1]-m[1])*.06,[v,M,S,w]=[Math.sin(_),Math.cos(_),Math.sin(y),Math.cos(y)],E=(t-a-l)*.5/g,b=(c+h-e)*.5/g;return{target:[m[0]+s*(M*E-S*v*b),m[1]+w*b,u-s*(v*E+S*M*b)],offset:[s*v*w*p,S*p,s*M*w*p]}}function a3(n,t){let e=Math.max(...n);return e+Math.log(n.reduce((s,r)=>s+Math.exp(r-e),0))-Ln(n,t)}function r7(n,t,e=.1,i="SGD"){let s=n.final.output,r=i==="Smooth 0.1"?.1:0,o=n.vocab.map((x,g)=>r/n.vocab.length+(g===t?1-r:0)),a=uo(n.logits),l=a.map((x,g)=>x-o[g]),c=l.map(x=>s.map(g=>x*g)),h=Math.sqrt(c.reduce((x,g)=>x+Ln(g,g),0)),f=i==="Clip 1.0"&&h>1?1/h:1,u=n.unembedding.map((x,g)=>x.map((p,_)=>p-e*f*c[g][_])),d=u.map(x=>Ln(x,s)),m=uo(d);return{target:t,rate:e,method:i,labels:o,current:a,delta:l,gradient:c,magnitude:h,clip:f,weights:u,logits:d,next:m,before:a3(n.logits,o),after:a3(d,o)}}function c3(){let n=new Map,t=new WeakMap,e={target:5,method:"SGD",rate:.1};function i(r){t.has(r)||t.set(r,r.unembedding);let{weights:o,steps:a}=n.get(r.cfg.checkpoint)??{weights:null,steps:0};return r.unembedding=o??t.get(r),r.logits=r.unembedding.map(l=>Ln(l,r.final.output)),Object.assign(r,I0(r,r.cfg.temperature)),r.lesson={...r7(r,e.target,e.rate,e.method),steps:a},r}function s(r,o){return o==="step"?n.set(r.cfg.checkpoint,{weights:r.lesson.weights,steps:r.lesson.steps+1}):o==="reset"?n.delete(r.cfg.checkpoint):e={...e,...o},i(r)}return{attach:i,change:s}}function eu(n,t,e,i=!1){let{lesson:s}=t;n.replaceChildren();let r=(a,l,c,h,f=u=>u)=>{let u=document.createElement("select");u.setAttribute("aria-label",a),u.id=(i?"learn-":"train-")+l,c.forEach((d,m)=>u.add(new Option(f(d),m))),u.selectedIndex=h,u.onchange=()=>e({[l]:l==="target"?u.selectedIndex:c[u.selectedIndex]}),n.append(u)};if(r("Target word","target",t.vocab,s.target,a=>"\u2192 "+a),i){let a=["SGD","Smooth 0.1","Clip 1.0"];r("Update rule","method",a,a.indexOf(s.method));let l=[.01,.05,.1,.2];r("Learning rate","rate",l,l.indexOf(s.rate),c=>"\u03B7 "+c)}let o=(a,l)=>{let c=document.createElement("button");c.type="button",c.id=(i?"learn-":"train-")+a,c.textContent=l,a==="step"&&(c.className="teach"),a==="reset"&&(c.disabled=s.steps===0),c.onclick=()=>e(a),n.append(c)};o("step","Train \xD71"),o("reset","Reset")}function l3(n,t){let{target:e,labels:i,current:s,next:r,gradient:o,delta:a,method:l,steps:c,before:h,after:f,clip:u,magnitude:d,rate:m,weights:x}=n.lesson,g=_=>_.toFixed(5),p=_=>(100*_).toFixed(3)+"%";return"<dt>Step "+c+" \xB7 target \u201C"+n.vocab[e]+'\u201D</dt><dd id="loss">Loss '+g(h)+" \u2192 "+g(f)+"<br>Probability "+p(s[e])+" \u2192 "+p(r[e])+'</dd><dd id="trainingControls"></dd><dd>This previews one update to the output matrix at temperature 1. Train \xD71 applies it to future predictions in this tab. Reset restores this checkpoint. Reload clears your updates to both checkpoints.</dd><dt>Target logit gradient</dt><dd>p \u2212 y = '+g(s[e])+" \u2212 "+g(i[e])+" = "+g(a[e])+"</dd><dt>Cross-entropy \xB7 \u2212\u03A3 y log p</dt><dd>"+(l==="Smooth 0.1"?"Mix the target with 10% uniform probability. ":"")+"\u2016\u2207W\u2016 = "+g(d)+(l==="Clip 1.0"?" \xB7 clip factor "+g(u):"")+"<br>W\u2032 = W \u2212 "+m+" \xD7 "+g(u)+" \xD7 \u2207W</dd>"+t("Label distribution",i,e)+t("Current softmax",s,e)+t("\u2202L / \u2202logits",a,e)+t("Hidden state",n.final.output)+t("\u2202L / \u2202W \xB7 target row",o[e])+t("Current weights",n.unembedding[e])+t("Weights after step",x[e])+t("Next softmax",r,e)}var nu=n=>new ur(n.map(t=>new N(...t)),!1,"catmullrom",.5),h3=nu([[-22,10,19],[-22,7,13],[-21,6,8],[-19,4.9,5],[-17.3,3.2,3.1],[-15.3,1.7,1.3],[-13.2,1.06,.3],[-11.42,.6,.17],[-10,.41,.16],[-8.3,.397,.14],[-6.6,.395,.08],[-4.85,.396,.06],[-3.1,.399,.1],[-1.5,.4,.18],[-.82,.39,.67],[-.84,.39,2.2],[-.88,.52,4.46],[-.68,1.42,6.8],[.26,3.08,8.36],[1.42,5,9.03],[3.14,7,8.82],[5.05,8,8.1],[7.32,8,7.9],[9.87,7.6,8.33],[12.6,7.2,9.59],[15.2,6.6,10],[17.5,6.27,9.83],[19,6,9]]),u3=nu([[-13,0,0],[-13,.05,0],[-13,.15,0],[-13,.3,0],[-12.8,.42,0],[-12,.44,0],[-10.4,.4,.1],[-8,.42,.14],[-6.1,.4,.14],[-4.4,.4,.18],[-3,.41,.18],[-1.7,.41,.21],[.13,.4,.15],[1.6,.4,.12],[2.3,.41,.15],[2.55,.43,.35],[2.36,.6,1],[2.15,.88,1.4],[2.17,1,1.6],[2.6,1.3,1.6],[3.9,1.38,1.38],[6,1.5,.73],[7.7,1.47,.36],[9.65,1.3,.15],[12,1.3,0],[13.6,1.32,0],[13.77,1.24,0],[13.8,1.18,0]]),o7=nu([[-29,23,8],[-26,19,3],[-23,14,-1.5],[-20,10,-4.6],[-18,8.7,-6.12],[-16.27,9.12,-6.41],[-14.4,9.65,-6.35],[-12.77,10.1,-6.11],[-11.36,10.67,-6.27],[-9.9,10.96,-6.82],[-8.46,10.86,-7.65],[-6.98,10.28,-8.34],[-5.76,9.62,-8.98],[-4.45,9.37,-9.66],[-2.87,9.14,-10.17],[-1.11,9.22,-10.01],[.67,9.54,-9.42],[2.56,10.27,-8.65],[4.52,11.25,-7.11],[6.78,12.03,-5.91],[9.28,12.18,-4.63],[11.71,11.52,-3.72],[13.46,11.28,-2.02],[14.1,11.67,.8],[12.2,14.3,5.6],[7.34,17,11.65],[.04,18.4,17.26],[-8.43,17.96,21.35],[-15.61,16.12,23.2],[-20.15,13.19,22.14],...h3.points.map(n=>n.toArray())]),a7=nu([[-9.6,2.7,-10],[-11.05,2.9,-10.5],[-12.2,3.12,-11],[-13.2,3.71,-11],[-12.7,4.07,-11],[-11.07,4.52,-11],[-9.17,4.91,-11],[-7.98,5.22,-11],[-6.8,5.25,-11],[-5.27,5.24,-11],[-3.66,5.25,-11],[-2.33,5.25,-11],[-1.23,5.26,-11],[-.26,5.26,-11],[1.05,5.26,-11],[2.8,5.28,-11],[4.27,5.29,-11],[5.29,5.31,-11],[6.21,5.36,-11],[7.66,5.82,-11],[9.36,6.87,-11],[10.76,7.29,-11],[11.23,7.37,-11],[10.51,6.73,-10.7],[7.7,5.16,-9.34],[4.35,3.97,-7.1],[.15,3.22,-5.4],[-4.56,2.42,-3.7],[-8.97,1.13,-1.77],[-12.12,.33,-.53],...u3.points.map(n=>n.toArray())]),c7=n=>n*n*(3-2*n);function d3(n,t,e,i,s,r,o){let a=Math.min(1,Math.max(0,t/(e+i))),l=c7(Math.min(1,t*6/e)),c=(i?a7:u3).getPoint(a),h=(i?o7:h3).getPoint(a);if(i){let f=30*t/i,u=Se.smoothstep(f,0,3.65)*(1-Se.smoothstep(f,22,26)),d=Math.hypot(.83,.5*(.641+(s-1)*Math.min(.86,5/s))),m=Se.clamp(1-2*(o<465?119:177)/o,.3,.7),x=Math.tan(21*Math.PI/180),g=Math.max((d+.61)/(x*r)+1.17,(d+.18)/(x*m)+.64),p=h.distanceTo(c),_=g-p,y=.5*(_+Math.hypot(_,.84));h.sub(c).setLength(p+y*u).add(c)}if(l<1){let f=new Gi().setFromVector3(n.eye.clone().sub(n.center)),u=new Gi().setFromVector3(h.clone().sub(c)),d=-Math.PI/4,m=2*Math.PI;f.theta+=m*Math.round((d-f.theta)/m),c.lerp(n.center,1-l),h.setFromSphericalCoords(Se.lerp(f.radius,u.radius,l),Se.lerp(f.phi,u.phi,l),Se.lerp(f.theta,u.theta,l)).add(c)}return{to:c,eye:h}}function f3(n){let t,{camera:e,controls:i}=n;function s(){n.interrupt(),i.enableDamping=!1,i.update(),i.enableDamping=!0,t={eye:e.position.clone(),center:i.target.clone()}}function r(a,l,c,h){if(!t)return;let{to:f,eye:u}=d3(t,a,l,c,h,e.aspect,innerHeight);i.target.copy(f),e.position.copy(u)}function o(){t=null}return{begin:s,update:r,end:o,active:()=>!!t}}var{atan2:su,PI:p3,abs:l7,max:iu,min:jf,sin:H0,cos:Jf,hypot:h7}=Math,m3=({x:n,y:t,z:e})=>su(t,h7(n,e));function u7(n){if(n<=0)return 0;if(n>=1)return 1;let t=n>.5?1-n:n,e=t<1/3?.75*(t-H0(3*p3*t)/(3*p3)):1.5*t-.25;return n>.5?1-e:e}function g3(n,t,e,i,s){let r=t.clone(),o=e.clone(),a=n.clone(),l=a.clone().sub(r),c=i.clone(),h=su(l.x,l.z),f=su(i.x,i.z)-h,u=su(H0(f),Jf(f)),d=m3(l),m=m3(c),x=l.length(),g=c.length(),p=r.distanceTo(o),_=H0(.5*l7(u)),y=iu(0,jf(1.34-iu(d,m),.21,p*.007+.128*_)),v=iu(0,jf(s-iu(x,g),5,p*.125+jf(x,g)*.115*_)),M=new N;return(S,w,E)=>{if(S<=0){E.copy(r),w.copy(a);return}if(S>=1){E.copy(o),w.copy(o).add(c);return}let b=u7(S),T=4*b*(1-b),A=h+u*b,C=d+(m-d)*b+y*T,R=x+(g-x)*b+v*T,P=Jf(C)*R;M.set(H0(A)*P,H0(C)*R,Jf(A)*P),E.lerpVectors(r,o,b),w.copy(E).add(M)}}var $f=.247,Qf=.087;function x3(n){return(n<0?-1:1)*(.09+.91*Math.abs(Math.tanh(n)))}function y3(n,t,e,i,s,r){let o=new $n(new N(n,.62,t),Qf),a=new N,l={section:"Attention",caption:"",box:o.getBoundingBox(new de),l:e,head:i,token:s,contact(c){return o.containsPoint(c.origin)||!c.intersectSphere(o,a)?1/0:a.distanceTo(c.origin)},resolve(){let c=(a.y-o.center.y)/o.radius,h=Math.min(3,Math.max(0,Math.floor(2-c/$f)));return{...l,key:{band:h},caption:"H"+(i+1)+" \xB7 Q"+(s+1)+" \xB7 C"+(h+1)+" \xB7 "+r[h].toFixed(5)}}};return l}function v3(n,t,e){n.setDrawRange(0,e),e&&(t.clearUpdateRanges(),t.addUpdateRange(0,e),t.needsUpdate=!0)}function _3(n){let t=n.attributes.position.array,e=new Yr(t.length/3,1).setUsage(Gn);n.setIndex(e);let i=e.array;return(s,r)=>{let[o,a,l,c,h,f]=s.planes,u=0;for(let d=0;d<t.length;d+=3){let m=t[d],x=t[d+1],g=t[d+2],p=m*f.normal.x+x*f.normal.y+g*f.normal.z+f.constant;if(p<-.01)continue;let _=-(.013+r*(p+.12));o.normal.x*m+o.normal.y*x+o.normal.z*g+o.constant<_||a.normal.x*m+a.normal.y*x+a.normal.z*g+a.constant<_||l.normal.x*m+l.normal.y*x+l.normal.z*g+l.constant<_||c.normal.x*m+c.normal.y*x+c.normal.z*g+c.constant<_||h.normal.x*m+h.normal.y*x+h.normal.z*g+h.constant<-.01||(i[u++]=d/3)}v3(n,e,u)}}function b3(n,t,e,i){let s=n.index.setUsage(Gn),r=s.array.slice(),o=s.array,a=n.attributes.position,l=[],c=0,h=new N;for(let[f,u]of[[t*3,t],[e,i]])for(let d=0;d<f;d++){let m=new de;for(let x=0;x<4*u;x++)m.expandByPoint(h.fromBufferAttribute(a,c*4+x));l.push({box:m.expandByScalar(.004),start:c*6,end:(c+u)*6}),c+=u}return f=>{let u=0,d=-1,m=0;for(let x of l)f.intersectsBox(x.box)&&(x.start!==m&&d>=0&&(o.set(r.subarray(d,m),u),u+=m-d,d=-1),d<0&&(d=x.start),m=x.end);d>=0&&(o.set(r.subarray(d,m),u),u+=m-d),v3(n,s,u)}}function M3(n,t,e){let i=n>=480&&t<=500,s=i||n>760,r=n<=760||t<=600,o=Math.min(370,.57*n),a=r?8:n>=1210?Math.max(176,.03*n+126):12,l=s?n*.98-(i?o:400)-9:n-8,c=r?60:Math.min(t*.26,198),h=s?r?t-8:t*.957-116:t*.42-7,f=new un(42,n/t,.09,180),u=[];if(e){let{position:_,offset:y,envelope:v}=ya(n,t);u.push(...v),f.position.copy(_).add(y),f.lookAt(_)}else{let{target:_,offset:y}=po(n,t);f.position.set(..._).add(new N(...y)),f.lookAt(..._);for(let[v,M,S,w,E,b]of[[-14.84,16.32,-4.43,1.42,-4.43,4.61],[-11.95,10.32,1.42,6.42,-4.36,4.06],[11.9,16.32,1.42,5.16,-3.3,3.3]])for(let T of[v,M])for(let A of[S,w])for(let C of[E,b])u.push(new N(T,A,C))}f.updateMatrixWorld();let d=1/0,m=-1/0,x=1/0,g=-1/0;for(let _ of u){let y=_.project(f),v=y.x*n/2,M=-y.y*t/2;d=Math.min(d,v),m=Math.max(m,v),x=Math.min(x,M),g=Math.max(g,M)}let p=Math.max(.1,Math.min(.95,(l-a)/(m-d),(h-c)/(g-x)));return{w:n,h:t,dual:e,scale:p,dx:(n-a-l+p*(d+m))/2,dy:(t-c-h+p*(x+g))/2}}var d7=new it("#ca98ff"),f7=new it("#6cffe1"),Mr=(...n)=>new N(...n),G0=Mr();function S3(n,t){let{center:e,vertices:i,values:s,before:r,after:o,key:a}=n,l=i[1].clone().sub(i[0]).multiplyScalar(.21),c=i[3].clone().sub(i[0]).multiplyScalar(.3975),h=e.clone().sub(l).addScaledVector(t,.009),f=h.clone().addScaledVector(c,s[0][2]),u=e.clone().add(l).addScaledVector(t,.009),d=u.clone().addScaledVector(c,s[0][3]-12);return{a:h,b:f,c:u,d,before:r,after:o,channel:a.channel,arch:t.clone().multiplyScalar(.088)}}function w3(n,t,e,i){let{input:s,stat:r,site:o}=ds(n,t,e,i),a=1.44/Math.max(1,...s.map(Math.abs),...r.output.map(Math.abs)),l=s.map((c,h)=>{let f=(h-7.5)*.403,u=r.output[h],d=Mr(-.24,1.87,f-.077),m=Mr(-.24,1.87+c*a,f-.077),x=Mr(-.24,1.87,f+.077),g=Mr(-.24,1.87+u*a,f+.077);return{a:d,b:m,c:x,d:g,before:c,after:u,channel:h,arch:Mr(-.38,0,0)}});return{layer:t,token:e,site:o,tracks:l,origin:Mr(us(t),co,0),scale:a}}function p7({a:n,b:t,c:e,d:i,arch:s},r,o=Mr()){if(r<=.28)return o.lerpVectors(n,t,r/.28);if(r>=.72)return o.lerpVectors(e,i,(r-.72)/.28);let a=(r-.28)/.44;return o.lerpVectors(t,e,a).addScaledVector(s,4*a*(1-a))}function T3({step:n,phase:t},e,i,s,r){if(n.section!=="Normalization"||t<=0||t>=1)return 0;let o=s>0&&!n.source&&i&&i.layer===n.layer&&i.site===n.site,a=o?i.tracks:e[n.layer][n.site],l=o?i.token:n.tokens.length-1;if(!a||l<n.skip)return 0;let c=0;for(let h of a){let f=h.channel,u=t*1.06-.004*f;if(u<=0||u>=1)continue;let d=Math.min(1,u*16,(1-u)*17)*(o?s:.744);for(let m=0;m<je;m++){let x=m/(je-1),g=u-x*.094;if(g<0)break;let p=g<.5;p7(h,g,G0),o&&G0.multiplyScalar(s).add(i.origin);let _=p?d7:f7,y=p?h.before:h.after,v=d*(.63+.72*Math.min(1,Math.abs(y)))*(1-.87*x)**2;r[c++]=G0.x,r[c++]=G0.y,r[c++]=G0.z,r[c++]=-8,r[c++]=(o?.54:.136)*(1-.4*x),r[c++]=g,r[c++]=y,r[c++]=_.r*v,r[c++]=_.g*v,r[c++]=_.b*v,r[c++]=l,r[c++]=f,r[c++]=p?21:22}}if(c>r.length)throw new Error("Normalization pulse capacity exceeded");return c/fn}var m7=new it("#72e3ff"),mo={y:3.602,z:-11,scale:.891,mlp:3.25},tp=n=>({x:us(n)+1.675,y:.112,z:-5.56,scale:.595}),Ys=(...n)=>new N(...n);function g7(n,t,e,i=!1){let s=i?n.encoder:n,r=s.tokens.length-1,{input:o,stat:a}=ds(s,t,r,e),l=e===2&&!i,c=l?tp(t):i?mo:{y:0,z:0,scale:1},{y:h,z:f,scale:u}=c,d=l?"x":"z",m=.202*u,x=Math.max(1,...o.map(Math.abs),...a.output.map(Math.abs)),g=l?c.x:i&&e===1?us(t)+mo.mlp:us(t,e),p=(y,v,M)=>l?Ys(M,v,-y):Ys(y,v,M),_=[];for(let y of[-1,1,0]){let v=y===0,M=v?p(1,0,0):Ys(0,1,0),S=v?Ys(0,1,0):p(y,0,0),w=v?"y":l?"z":"x",E=M.clone().cross(S),b=p(y*.194*u,(v?3.116:2.92)*u,0).add(Ys(g,h,f));for(let T of[-1,1]){let A=b.clone();A[d]+=T*1.955*u;let C=(v?.126:.129)*u,R=8*m,P=new de().setFromCenterAndSize(A,l?v?Ys(R,0,2*C):Ys(R,2*C,0):v?Ys(2*C,0,R):Ys(0,2*C,R)),L=Array.from({length:8},(D,z)=>{let F=T<0?z:z+8,O=A.clone();O[d]+=m*(z-3.5);let B=o[F],X=a.output[F],rt=[],ot=[];for(let[tt,st]of[[-1,-1],[1,-1],[1,1],[-1,1]])rt.push(O.clone().addScaledVector(E,tt*.5*m).addScaledVector(M,st*C)),ot.push([tt,st,B/x,12+X/x]);return{center:O,vertices:rt,values:ot,before:B,after:X,caption:(i?"Encoder \xB7 ":"")+hs[e]+" \xB7 C"+(F+1)+" \xB7 "+B.toFixed(4)+" \u2192 "+X.toFixed(4),section:i?"Encoder norm":"Normalization",token:i?n.tokens.length-1:r,l:t,head:0,key:i?{site:e,channel:F,query:r}:{site:e,channel:F}}});_.push({lamps:L,box:P,normal:S,caption:"",contact(D){return D.direction.dot(S)>=0?1/0:(A[w]-D.origin[w])/D.direction[w]},resolve(D){return L[Math.min(7,Math.max(0,Math.floor((D[d]-P.min[d])/m)))]}})}}return _}function ru(n,t,e,i,s=!1){let r=[[],[]];n.encoder&&!s&&r.push([]);for(let o of r.keys())for(let a of g7(n,t,o,s)){for(let l of a.lamps)e(l.vertices,l.values,m7),r[o].push(S3(l,a.normal));i.push(a)}return r}function E3(n){return new fe({uniforms:{brightness:{value:.019},density:{value:n.density},atmosphere:{value:n.color}},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,vertexShader:`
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
  }`})}function A3(n,t){n(-10.144,yr.y,0,.002,1.938,6.65,new it(-1,0,0),t)}var x7=new it("#76ffd8"),ep=new it("#ae7aff"),C3=new it("#ffac44"),y7=new it("#ffd171");function R3(n){let t=n.final.output,e=Math.max(1e-10,...t.map(Math.abs)),i=Of(n);return{state:t.map((s,r)=>({d:r,y:fs(r),value:s,energy:Math.abs(s)/e})),tiles:Yh(n),ports:n.ranking.map(({logit:s,p:r},o)=>({xz:ps(o,n.ranking,n.heightScale),port:Ki(o,n.ranking.length),top:vr+i*s,logit:s,weight:Math.abs(s)*i/.322,p:r,fraction:r/n.ranking[0].p}))}}var gs=new N;function P3({step:n,phase:t},e,i,s=0){if(n.source||n.section!=="Output")return 0;let r=s>0,o=ui-(r?.148*s:0),a=0;function l(y,v,M,S,w,E,b,T,A,C,R,P,L){if(!C)return;let D=Math.sqrt(C),z=P*D*(1-.79*S)**2;i[a++]=y,i[a++]=v,i[a++]=M,i[a++]=-8,i[a++]=L*(1-.39*S)*(.57+.43*D),i[a++]=w,i[a++]=A,i[a++]=R.r*z,i[a++]=R.g*z,i[a++]=R.b*z,i[a++]=E,i[a++]=b,i[a++]=T}let{state:c,tiles:h,ports:f}=e,u=n.label==="Final norm",d=n.label==="Logits",m=d&&t<.66,x=m?t/.66:d?(t-.66)/.34:t,g=Math.max(0,Math.min(1,12*x,12*(1-x))),p=r?ga:0,_=r?s:1;for(let y=0;y<je;y++){let v=y/(je-1),M=x-v*(m?.076:.146);if(M<0)break;if(u)for(let{d:S,y:w,value:E,energy:b}of c)l(o,p+w*_,(3.17+.282*b)*(1-2*M)*_,v,M,-1,S,4,E,b,E<0?ep:x7,1.28*g,.589);else if(m)for(let{rank:S,d:w,y:E,z:b,fraction:T,value:A}of h){let C=r?vr:-2.47,R=.73*g*(1-.91*M*M);l(o,p+(E+(C-E)*M)*_,b*_,v,M,S,w,5,A,T,A<0?ep:C3,R,.344)}else if(d||n.label==="Sampling")for(let S=0;S<f.length;S++){let{xz:w,port:E,top:b,logit:T,weight:A,p:C,fraction:R}=f[S];d?(r?gs.set(o,p+_*(vr+(b-vr)*M),E*_):Jh(w,E,M,gs),l(gs.x,gs.y,gs.z,v,M,S,-1,6,T,A,T<0?ep:C3,1.61*g,.643)):(r?gs.set(o,p-2.52*_,(E+.136*(2*M-1))*_):gs.set(w.x+.375,jh+w.height*M,w.z),l(gs.x,gs.y,gs.z,v,M,S,-1,7,C,R,y7,1.57*g,.777))}}if(a>i.length)throw new Error("Output pulse capacity exceeded");return a/fn}function I3(n){return/SwiftShader|llvmpipe|softpipe/i.test(n)?"software":/^(Apple GPU|Generic GPU|WebKit WebGL|WebGL)$/i.test(n)?"generic":"hardware"}function L3(n){let t=n.getParameter(n.RENDERER);if(t&&t!=="WebKit WebGL")return I3(t);let e=n.getExtension("WEBGL_debug_renderer_info");return e?I3(n.getParameter(e.UNMASKED_RENDERER_WEBGL)):"hardware"}function D3(){let n=null,t=0,e=0,i=0,s=0,r=1/0,o=()=>{t=e=i=s=0,r=1/0};return(a,l)=>{let c=n===null?0:a-n;if(n=l?a:null,!l||c<3||c>500)return o(),!1;if(s=Math.max(s,c),r=Math.min(r,c),i+=c,t++,c>23&&e++,t<12)return!1;let h=i/t>20.5&&e>=4&&(s>39||s-r>6);return o(),h}}var go=(...n)=>new N(...n);function fi(n,t,e=0,i=0){return(s,r=go())=>(r.copy(n).lerp(t,s),r.y+=e*4*s*(1-s),i&&(r.z+=i*Math.sin(s*Math.PI)),r)}var k3=n=>n/(1+Math.exp(-n));function ti(n,t,e,i,s,r=0,o){return{b:n.b,d:n.d,value:t,tint:new it(n.tint),point:e,start:i,end:s,kind:r,active:n.active,key:n.key,caption:o??n.caption,energy:Math.sqrt(Math.tanh(Math.abs(t)))}}function F3(n,t,e){let i=n.routing.length>1,s=[];if(i){let r=n.expert,o=n.routing[r];for(let a of[0,1]){let l=fi(go(_r(t,r),3.59,3.322),go(_r(t,a),.984,3.322),0,.19);s.push(ti({b:a,d:r,tint:"#ffc15f",active:!0,key:-1},o,l,0,.167,3,"Expert "+(r+1)+" \xB7 "+(100*o).toFixed(2)+"%"))}}for(let r of e){let{x:o,base:a,tip:l,z:c,w:h,b:f}=r,u=(x,g=go())=>{let p=(f<2?x:1-x)*1.1;return g.set(o-.96*h*Math.min(1,Math.max(0,11-10*p)),a+(l-a)*Math.min(p,1),c)},[d,m]=f<2?[i?.167:0,.332]:f===2?[.519,.7]:[.822,1];s.push(ti(r,r.value,u,d,m))}for(let r of[1,-1]){let o=e.filter(x=>x.active&&x.side===r),a=r>0?3.285:-2.787,l=o.map(x=>go(x.x,a,x.z));o.forEach((x,g)=>{let p=go(x.x,x.tip,x.z);s.push(ti(x,x.value,g<2?fi(p,l[g]):fi(l[g],p),g<2?.332:g===2?.493:.786,g<2?.389:g===2?.519:.822,1))});let[c,h,f,u]=o,d=f.value*n.downWeights[u.d][f.d]*n.routing[n.expert],m="N"+(f.d+1)+" \u2192 C"+(u.d+1)+" \xB7 ";s.push(ti(c,k3(c.value),fi(l[0],l[2],r>0?.423:-.104),.389,.493,2,"SiLU \xB7 "+k3(c.value).toFixed(4))),s.push(ti(h,h.value,fi(l[1],l[2],r>0?.161:-.045),.389,.493,2)),s.push(ti(f,d,fi(l[2],l[3],r>0?.35:-.11),.57,.786,2,m+d.toFixed(4)))}return s}var ou=go();function N3(n,t,e,i){let{step:s,phase:r}=n;if(s.source&&!i||s.section!=="Feed-forward"||s.skip>=s.tokens.length)return 0;let o=0,a=s.source?i:t;for(let{start:l,end:c,b:h,d:f,kind:u,value:d,point:m,tint:x,energy:g,active:p}of a[s.layer]){let _=(r-l)/(c-l);if(_<0||_>=1||g===0)continue;let y=u!==0||p,v=y?.196:.145;for(let M=0;M<je;M++){let S=M/(je-1),w=_-S*v;if(w<0)break;m(w,ou);let E=Math.min(1,_*10,(1-_)*10),b=(y?1.37:.638)*g*E*(1-.81*S)**2;e[o++]=ou.x,e[o++]=ou.y,e[o++]=ou.z,e[o++]=-8,e[o++]=(y?.78:.425)*(1-.345*S)*(.63+.37*g),e[o++]=w,e[o++]=d,e[o++]=x.r*b,e[o++]=x.g*b,e[o++]=x.b*b,e[o++]=h,e[o++]=f,e[o++]=u}}if(o>e.length)throw new Error("Feed-forward pulse capacity exceeded");return o/fn}function z3(){return new fe({vertexShader:`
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
 }`})}var U3=Array.from({length:Zi},(n,t)=>{let e=(t-.5)*Math.PI*2/Zi;return[Math.cos(e),Math.sin(e)]});function au(n,t,e){let i=[],s=[],r=[],o=[],a=[],l=[],c=[];for(let{x:f,y:u,z:d,h:m,w:x,depth:g,side:p,strength:_,tint:y,value:v,active:M}of n){let S=new it(y),w=[],E=i.length/3,b=u-.5*m,T=u+.5*m,A=(R,P,L,D,z,F)=>{i.push(f+x*R,u+m*L*.5,d+P*g),a.push(S.r,S.g,S.b),o.push(_,v<0?1:0,+M,F),r.push(...D),s.push(...z)},C=l.length;for(let R=0;R<=Zi;R++){let[P,L]=U3[R%Zi],D=new N(P/x,0,L/g).normalize().toArray();for(let F of[-1,1])A(P,L,F,D,[R,F===p?m:0],m);if(R===Zi)break;let z=E+2*R;if(l.push(z,z+1,z+2,z+2,z+1,z+3),e){let F=Kh[R][0]/x,O=Kh[R][1]/g;w.push([F,O,Bf-.063*Math.hypot(F,O)])}}for(let R of[-1,1]){let P=i.length/3;for(let[L,D]of U3)A(L,D,R,[0,R,0],[L,D],-1);for(let L=1;L<Zi-1;L++)R>0?l.push(P,P+L+1,P+L):l.push(P,P+L,P+L+1)}e&&c.push({x:f,z:d,bottom:b,top:T,end:w,start:C,bounds:new de(new N(f-x,b,d-g),new N(f+x,T,d+g))})}let h=new ye;for(let[f,u,d]of[["position",i,3],["normal",r,3],["charge",o,4],["pigment",a,3],["uv",s,2]])h.setAttribute(f,new oe(u,d));if(h.setIndex(l),e){let f=h.index.setUsage(Gn),u=f.array;e.push((d,m)=>{let x=0;for(let{start:g,end:p,x:_,z:y,top:v,bottom:M,bounds:S}of c){if(!d.intersectsBox(S))continue;let w=g;for(let[b,T,A]of p){if((m.x-_)*b+(m.z-y)*T>=A)for(let C=0;C<6;C++)u[x++]=l[w+C];w+=6}let E=(Zi-2)*3;if(m.y<M+.064)for(let b=0;b<E;b++)u[x++]=l[w+b];if(m.y>v-.064)for(let b=0;b<E;b++)u[x++]=l[w+E+b]}h.setDrawRange(0,x),x&&(f.clearUpdateRanges(),f.addUpdateRange(0,x),f.needsUpdate=!0)})}return new ve(h,t)}function O3(n,t,e,{all:i=[],pipes:s,box:r,led:o,plaque:a,zone:l,glow:c,path:h,seed:f}){for(let[u,{rows:d}]of n.layers.entries()){let m=d.length-1,x=d[m],g=T2(x,u,m);i.push(...g);let p="#14243e",_="#2e4063";ji.forEach(([,y,v],M)=>{let S=_r(u,M);for(let E of[-1,1])r(S,E>0?.764:-.488,0,.563,E>0?.342:.136,6.45,_),o(S,E>0?.637:-.456,0,.584,.032,6.51,v);let w=M===2?"SiLU\xD7U":y.toUpperCase();r(S,.832,3.28,.634,.303,.145,p),a(w,v,S,.832,3.354,.619,.202),c(S,1.36,1.69,2.77,v),c(S,-1.26,-1.63,2.31,v),l("Feed-forward",u,S,.832,3.3,.634,.3,.16,0,m,y)});for(let y of g){let{x:v,y:M,z:S,h:w,side:E,depth:b,w:T,base:A,strength:C,tint:R,key:P,caption:L,active:D}=y;l("Feed-forward",u,v,M,S,2*T,w,2*b,0,m,L,-1,P,z=>xa(y,z)),(D||C>.34)&&f(v-T,A,S,-9,w*E,.29+.17*C,R)}s[u]=F3(x,u,g);for(let{kind:y,point:v,tint:M,key:S,caption:w,b:E}of s[u]){if(!y)continue;let b={section:"Feed-forward",l:u,head:0,token:m,key:S,caption:w},T=[0,1,16,18][y];if(h(v,T,[0,.032,.027,.024][y],M,null,b),y===1){let A=v(E<2?1:0);o(A.x,A.y,A.z,.145,.113,.144,M)}}x.routing.length>1&&x.routing.forEach((y,v)=>{let M=_r(u,v),S=3.39,w=v===x.expert,E=w?"#ffc15f":"#667196",b=.21+1.55*y,T=3.62+b*.5;r(M,T,S,.57,b,.47,_),o(M,T,S+.245,.43,b,.016,E),o(M,T+b*.5,S,.5,.068,.43,E),a("E"+(v+1),E,M,3.492,3.63,.51,.23),r(M,3.49,S,.57,.245,.469,p),l("Feed-forward",u,M,T,S,.587,b+.078,.49,0,m,"Expert "+(v+1)+(w?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%")}),l("Feed-forward",u,_r(u,1.5),0,0,2.672,1.1,6.51,0,m,x.routing.length===1?"SwiGLU":"Expert "+(x.expert+1))}return au(i,t,e)}function B3(n,t){let e=[],i=[],s=[],r=[],o=new ge,a=new N,l=new it,c=n.geometry.attributes,h=[];for(let x=0;x<c.position.count;x+=3)h.push(new N().fromBufferAttribute(c.normal,x));let f=h[0].dot(a.fromBufferAttribute(c.position,0));for(let x=0;x<t;x++){n.getMatrixAt(x,o),n.getColorAt(x,l);let g=new de;for(let p=0;p<c.position.count;p++)a.fromBufferAttribute(c.position,p).applyMatrix4(o),e.push(a.x,a.y,a.z),g.expandByPoint(a),s.push(...h[Math.floor(p/3)].toArray()),i.push(l.r,l.g,l.b);r.push({bounds:g,center:new N().setFromMatrixPosition(o)})}function u(x,g,p){let _=x.length/3;x.push(...e),g.push(...i);let y=new Float32Array(x.length);y.set(s,3*_);for(let v=0;v<e.length/3;v++)p.push(_+v);return{normalData:y,clip:(v,M,S,w)=>m(v,M,S,w,_)}}let d=new N;function m(x,g,p,_,y){for(let{center:v,bounds:M}of r){if(x.intersectsBox(M)){d.subVectors(g,v);for(let S=0;S<h.length;S++){if(d.dot(h[S])<f-.085)continue;let w=y+3*S;p[_++]=w,p[_++]=w+1,p[_++]=w+2}}y+=c.position.count}return _}return{append:u}}var np="#101d36",ip="#3a5478";function V3(n,{box:t,led:e,path:i,seed:s,zone:r}){let o=["#1da8ed","#3fe7ff","#a8ffef","#20ecc4"],a=j2(n).map(h=>({...h,section:"Residual",key:h.channel,head:0,caption:h.name+" add \xB7 C"+(h.channel+1)+" \xB7 \u0394 "+h.update.toFixed(4)})),c={segments:Array.from({length:169},(h,f)=>{let u=-12+24*f/168,d=a.find(m=>m.at>=u)??a.at(-1);return{...d,caption:"Skip to "+d.name+" \xB7 C"+(d.channel+1)}})};for(let h of[-1,1]){for(let[f,u]of o.entries()){i(m=>new N(...qf(m,f,h)),168,f===2?.051:.034,new it(u).multiplyScalar(f===2?.85:.73),null,c);for(let m=0;m<6;m++){let x=(m+.05*f+.3*h)/6;for(let g=0;g<=7;g++)s(x,f,h,4,g/7,.126,u)}}for(let{l:f,token:u,kind:d,at:m,channel:x,caption:g,rms:p,color:_}of a){let v=qf((m+12)/24,1.5,h)[2],M=v+h*.2,S=n.encoder&&d!=="mlp"?.344:.448,w=h*3.32,E=d==="cross"?1:-1,b=.237+E*.554;t(m-.56,b,h*2.98,.25,.174,.865,np),t(m-.56,b,w,.287,.226,.217,ip),e(m-.56,b,w+h*.115,.162,.059,.024,_),i(T=>{let A=T*T*(3-2*T);return new N(m-.56*(1-A),b-E*.18*T*T*T,w+(v-w)*(2*T-T*T))},12,.064,_,null,{section:"Residual",l:f,token:u,caption:g,head:0,key:x}),s(m,h,v,-6,E,.86,_),t(m,.237,v,S,.798,.358,np);for(let T of[-1,1])t(m,.237+T*.351,v,S+.052,.118,.457,ip),e(m,.237+T*.351,M+h*.033,S*.81,.036,.018,_);t(m,.237,M,S-.01,.47,.052,ip),t(m,.237,M+h*.036,S-.05,.398,.035,np);for(let[T,A]of[[.235,.05],[.05,.264]])e(m,.237,M+h*.062,T,A,.011,_);s(m,.237,M+h*.076,-5,p,0,_),r("Residual",f,m,.237,M,S+.04,.8,.39,0,u,g,-1,x)}}}function H3(){return new fe({vertexShader:`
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
 }`})}function G3(n,t,e,i,s,r){let o=Math.min(1.65,e)*(i==="Performance"?.8:1),a=Math.max(1,n*t),l=i==="Cinematic"?8294400:i==="Performance"?11e5:s?161e4:27e5,c=Math.floor(r/1.55)/Math.max(1,n,t);return Math.min(o,Math.sqrt(l/a),c)}function W3(){let n=0,t=0,e=0,i=0,s=1,r=1;function o(){n=t=e=0}function a(c){return o(),i=0,r=s=c,r}function l(c,h,f){return!h||c<3||c>500?(i>=105&&(r=Math.min(s,r+(f?.045:.095)),i=0),o(),r):(n++,e=f&&c>=48?e+1:0,c>22?(t+=c>40?2:1,i=Math.max(0,i-20)):i++,(n>=21||e>=6)&&(t>=4&&(r=Math.max(f?.435:.57,r*(t>=9?.82:.9)),i=0),o()),r)}return{observe:l,reset:a}}function X3(n){let t=n.index.setUsage(Gn),e=t.array,i=e.slice(),s=n.getAttribute("position"),r=new N,o=new N,a=new N,l=[];for(let c=0;c<i.length;){let h=c+3;for(;h<i.length&&i[h]===i[c];)h+=3;let f=new de;for(let m=c;m<h;m++)f.expandByPoint(a.fromBufferAttribute(s,i[m]));r.fromBufferAttribute(s,i[c]),o.fromBufferAttribute(s,i[c+1]).sub(r),a.fromBufferAttribute(s,i[c+2]).sub(r);let u=o.clone().cross(a).normalize(),d=u.dot(r)-.16;l.push({bounds:f,center:f.getCenter(new N),normal:u,offset:d,i:c,j:h}),c=h}return(c,h)=>{let f=0;for(let u of l)if(!(u.normal.dot(h)<u.offset-87e-5*h.distanceToSquared(u.center)||!c.intersectsBox(u.bounds)))for(let d=u.i;d<u.j;d++)e[f++]=i[d];n.setDrawRange(0,f),f&&(t.clearUpdateRanges(),t.addUpdateRange(0,f),t.needsUpdate=!0)}}function q3(){let n=new fe({vertexShader:`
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
  }`}),t,e,i,s,r;function o(){t=[],e=[],i=[],s=[],r=[]}function a(h,f,u=0,d=0,m=1,x=!1){let g=new it(f).toArray(),p=t.length,_=[[-.191,-.134],[-.191,.134],[-.132,.193],[.132,.193],[.191,.134],[.191,-.134],[.132,-.193],[-.132,-.193]];function y(T,A){let C=2.92+T,R=3.45+T,P=.627+T*(2-Math.SQRT2);return[[C,R-P],[C-P,R],[-C+P,R],[-C,R-P],[-C,-R+P],[-C+P,-R],[C-P,-R],[C,-R+P]][A%8]}for(let T=0;T<8;T++){let[A,C]=y(0,T),[R,P]=y(0,T+1),L=Math.hypot(R-A,P-C),D=(P-C)/L,z=-(R-A)/L;for(let F=0;F<_.length;F++){let O=_[F],B=_[(F+1)%_.length],X=B[0]-O[0],rt=B[1]-O[1],ot=Math.hypot(X,rt),tt=F%2?3:F===2?1:F===6?2:0,st=t.length/3;for(let[q,[G,$]]of[[0,O],[1,O],[1,B],[0,B]]){let[gt,dt]=y($,T+q);x?(t.push(h+dt*m,u+gt*m,d-G*m),e.push(z*X/ot,D*X/ot,rt/ot)):(t.push(h+G*m,u+gt*m,d+dt*m),e.push(-rt/ot,D*X/ot,z*X/ot)),i.push(...g),s.push(L*m*q,(tt===0?$:G)*m,L*m,tt)}r.push(st,st+1,st+2,st,st+2,st+3)}}if(!x)return;let v=new Float32Array(t.slice(p)),M=new N,S=M.clone(),w=M.clone(),E=M.clone(),b=M.clone();return T=>{let A=1/0;for(let C=0;C<v.length;C+=12)M.fromArray(v,C),S.fromArray(v,C+3),w.fromArray(v,C+6),E.fromArray(v,C+9),(T.intersectTriangle(M,S,w,!0,b)||T.intersectTriangle(M,w,E,!0,b))&&(A=Math.min(A,T.origin.distanceTo(b)));return A}}function l(h,f,u){let d=new N().subVectors(h[1],h[0]).cross(new N().subVectors(h[2],h[0])).normalize(),m=t.length/3;for(let x=0;x<h.length;x++){let g=h[x];t.push(g.x,g.y,g.z),e.push(d.x,d.y,d.z),i.push(u.r,u.g,u.b),s.push(...f[x]),x>=2&&r.push(m,m+x-1,m+x)}}function c(h){let f=new ye;f.setIndex(r);for(let[u,d]of[["position",t],["normal",e],["paint",i],["engraving",s]])f.setAttribute(u,new oe(d,u==="engraving"?4:3));return h&&h.push(X3(f)),new ve(f,n)}return{begin:o,add:a,finish:c,facet:l}}function Y3(n,t,e){for(let{rack:i,stage:s,color:r}of n){let{center:[o,a,l],rows:c,cols:h}=i,f=.38*h,u=.36*c,d=Math.sign(l),m=a-u/2,x=a+u/2,g="#102036",p="#293f61",_=new it(r).multiplyScalar(.45);for(let v=0;v<=c;v++)t(o,m+v*.36,l,f,.032,.284,g);for(let v of[-1,1]){let M=o+v*(f*.5+.027);t(M,a,l,.058,u+.11,.225,p),e(M,a,l-d*.123,.018,u,.025,_),e(M,a,l+d*.123,.018,u,.025,_)}if(t(o,m-.075,l,f+.16,.115,.29,p),t(o,x+.05,l,f+.12,.062,.26,g),e(o,x+.085,l,f*.67,.016,.083,_),s===4||s===7||s===2)for(let v of[-1,1]){let M=o+v*f*.34;t(M,(m-3.1)*.5,l,.118,m+3.1,.14,g),e(M,(m-3.1)*.5,l+.079,.034,m+3.1,.018,_),t(M,-3.07,l+.22,.205,.263,.69,p)}else if(s===3||s===6){let v=s===3?2.23:-1.74;t(o,(m+v)/2,l,.21,m-v,.22,g),t(o,v,l-.234,.24,.261,.646,p)}else if(s===1)for(let v of[-1,1])t(o+.29*v,m-.137,l,.08,.164,.09,p);else m>-2.92?(t(o,(m-3.02)/2,l,.24,m+3.02,.17,p),t(o,-3.05,l-.26,.46,.19,.67,g)):t(o,x+.09,l-.28,f*.8,.18,.87,p)}}function K3(){return new fe({vertexColors:!0,vertexShader:`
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
    }`})}function Z3(){return new fe({vertexShader:`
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
      float y=2.-w.y/${$f};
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
  }`})}function j3(){return new fe({transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
  `})}function J3(n){let t=new fe({uniforms:{twin:{value:0},horizon:{value:n.background}},vertexShader:"varying vec3 pos; void main(){vec4 p=modelMatrix*vec4(position,1.);pos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`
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
 }`}),e=new ve(new Mi(154,154),t);e.rotation.x=-Math.PI*.5,e.position.y=-4.43,e.renderOrder=4,n.add(e);function i(s){t.uniforms.twin.value=+!!s.encoder}return i.plane=e,i}var $3=(...n)=>new N(...n),Q3=6,cu=168,tg={"scaled-dot-product-mha":"Scaled dot|product",mla:"MLA",yoco:"YOCO",csa:"CSA",dsa:"DSA",hca:"HCA",nca:"NCA","infini-attention":"Infini|Attention","hyper-connections":"Hyper|Connections","looped-recurrent-depth":"Recurrent|Depth","mixture-of-depths":"Mixture of|Depths","early-exit":"Early exit","pre-post-ln":"Pre-LN|Post-LN","yarn-ntk":"NTK / YaRN","shaw-relative":"Shaw|Relative","radix-attention":"Radix|Attention","striped-attention":"Striped|ZigZag","nemotron-hybrid":"Nemotron|Hybrid","qwen3-next-stack":"Qwen3-Next|Qwen3.5","stochastic-depth":"Stochastic|depth","peri-ln":"Peri-LN",ul2:"UL2",griffin:"Griffin|Hawk","mamba2-ssd":"Mamba-2|SSD",hgrn2:"HGRN|HGRN2","sparsemax-entmax":"Sparsemax|\u03B1-Entmax","contention-aware-on-device-llm-inference-with-quality-predicted-kv-cache-compres":"On-device|contention","sliding-window":"Sliding|window","multiplicative-attention":"Luong","additive-attention":"Bahdanau","cross-attention":"Cross|attention","learned-absolute-position":"Learned|positions","decoder-only":"Decoder|only","encoder-decoder":"Encoder|Decoder","encoder-only":"Encoder|only","sinusoidal-position":"Sinusoidal","cross-attention-adapter":"Cross-attn|adapter",residual:"Residual","grad-clipping":"Gradient|clipping",sinusoidal:"Sinusoidal",layernorm:"LayerNorm",rmsnorm:"RMSNorm",rope:"RoPE","switch-moe":"Switch|MoE"};function v7(n){let t=n.slug||n.id;if(n.family==="positional"&&["alibi","rope","fire","nope","longrope","sinusoidal","sinusoidal-position"].includes(t))return[{alibi:"ALiBi",rope:"RoPE",fire:"FIRE",nope:"NoPE",longrope:"LongRoPE"}[t]||"Sinusoidal",n.slug?"Technique":"Attention"];if(tg[t])return tg[t].split("|");let e=n.name.split(/ (?=—|–|\()/)[0].trim();if(e.length<=13)return[e];if(!e.includes(" ")&&e.length<=23){let a=e.search(/[a-z0-9][A-Z]/)+1;if(a>=4&&Math.max(a,e.length-a)<=13)return[e.slice(0,a),e.slice(a)]}let i=e.split(/\s+/),s=1/0,r;for(let a=1;a<i.length;a++){let l=i.slice(0,a).join(" "),c=i.slice(a).join(" ");Math.max(l.length,c.length)<s&&(r=[l,c],s=Math.max(l.length,c.length))}if(s<=13)return r;let o=t.replaceAll("-"," ");return o.length<12?[o]:s<=19?r:[e.slice(0,11)+"\u2026"]}function _7(n,t,e,i,s){let r=t%Q3*cu,o=Math.floor(t/Q3)*cu;n.save(),n.translate(r,o);let a=n.createLinearGradient(9,0,91,160);a.addColorStop(0,"#223953"),a.addColorStop(.52,"#0c192b"),a.addColorStop(1,"#0b1424"),n.fillStyle=a,n.fillRect(0,0,cu,cu),n.lineWidth=2,n.strokeStyle="#466180",n.beginPath(),n.roundRect(6,6,156,156,10),n.stroke(),n.fillStyle=i,n.beginPath(),n.roundRect(12,14,5,29,2),n.fill(),n.font="600 20px monospace",n.textAlign="left",n.textBaseline="middle",n.fillText(String(s).padStart(2,"0"),24,29),n.fillStyle="#9fb7d3",n.font="500 17px monospace",n.textAlign="right",n.fillText(String(e.raw.year),149,29),n.fillStyle="#0a1525",n.beginPath(),n.roundRect(11,52,146,104,7),n.fill(),n.textAlign="center",n.fillStyle="#bfd1ea";let l=v7(e.raw),c=Math.max(...l.map(f=>f.length)),h=Math.min(30,Math.max(16,241/c));n.font="600 "+h+"px Arial,sans-serif",l.forEach((f,u)=>n.fillText(f,84,104+(u-(l.length-1)/2)*31,134)),n.restore()}function eg(n,t,e,i){let s,r,o,a,l,c=!1,h,f,u,d=1,m=new Map,x=new Map;for(let[b,T]of n.entries()){let A=T.stage+"/"+T.bank;m.has(A)||m.set(A,[]);let C={entry:T,index:b,slot:m.get(A).length,number:T.index+1,key:A};m.get(A).push(C),x.set(T,C)}function g(){let b=document.createElement("canvas");b.width=b.height=1024,a=b.getContext("2d"),l=new jr(b),l.anisotropy=4,l.colorSpace=On,s=new lr(new En,new Qr({color:16777215,specular:5137015,shininess:31,transparent:!0}),140),s.renderOrder=1,s.frustumCulled=!1,e.add(s),o=new fe({uniforms:{map:{value:l},tone:{value:new it},chosen:{value:-1},hover:{value:-1},weight:{value:1}},transparent:!0,depthWrite:!0,vertexShader:`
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
   }`})}function p({rack:{center:b,rows:T,cols:A}},C){let R=.38*A,P=.36*T;s.count=0;function L(O,B,X,rt,ot,tt,st){let q=s.count++;s.setMatrixAt(q,new ge().makeScale(rt,ot,tt).setPosition(b[0]+O*d,b[1]+B,b[2]+X*d)),s.setColorAt(q,new it(st))}let D="#253853",z="#0c1a2e",F="#546d87";L(0,0,.07,R+.086,P+.086,.21,z);for(let O of[-1,1]){L(.5*O*(R+.052),0,.09,.047,P+.091,.19,D),L(.5*O*(R+.066),0,.191,.011,P+.009,.009,C),L(0,.5*O*(P+.056),.07,R+.045,.038,.22,D);for(let B of[-1,1])L(B*(.5*R-.061),O*(.5*P+.027),.11,.146,.063,.162,F),L(B*(.5*R-.061),O*(.5*P+.027),.198,.09,.021,.01,z),L(B*(.5*R-.061),O*(.5*P+.027),.206,.044,.01,.01,C);for(let B=0;B<T;B++){let X=(B-(T-1)*.5)*.36;L(O*(R*.5+.045),X,.16,.062,.224,.098,D);for(let rt=-2;rt<=2;rt++)L(O*(R*.5+.046),X+rt*.038,.21,.049,.017,.006,z)}for(let B=0;B<A;B++)L(.38*(B-(A-1)*.5),O*(P*.5+.031),.19,.088,.012,.014,B%2===0?C:F)}s.instanceMatrix.needsUpdate=s.instanceColor.needsUpdate=!0}let _=null,y=0;function v(b){r||g(),h=b;let T=m.get(x.get(b).key);if(T!==u){u=T,r&&(e.remove(r),r.geometry.dispose());let A=t[b.stage][2];o.uniforms.tone.value.set(A),a.fillStyle="#0b1727",a.fillRect(0,0,1024,1024),d=b.point[2]<0?-1:1,p(b,A);let C=[],R=[],P=[],L=[];for(let z of u){let{entry:F,slot:O,number:B}=z;_7(a,O,F,A,B);let[X,rt,ot]=F.point;for(let[tt,st]of[[0,0],[1,0],[1,1],[0,1]])C.push(X+d*(tt-.5)*.366,rt+(st-.5)*.348,ot+d*.19),R.push(O),P.push(tt,st);for(let tt of[0,1,2,0,2,3])L.push(O*4+tt)}let D=new ye;D.setAttribute("position",new oe(C,3)),D.setAttribute("uv",new oe(P,2)),D.setAttribute("slot",new oe(R,1)),D.setIndex(L),l.needsUpdate=!0,r=new ve(D,o),r.renderOrder=2,e.add(r)}o.uniforms.chosen.value=x.get(b).slot,M(f),i.refresh()}function M(b){if(f=b,!u)return;let T=x.get(b),A=T&&u[T.slot]===T?T.slot:-1;o.uniforms.hover.value!==A&&(o.uniforms.hover.value=A,i.refresh())}function S(b,T=!1){let A=T||matchMedia("(prefers-reduced-motion: reduce)").matches;if(!b&&y===0&&!_)return;let C=b&&u===m.get(x.get(b).key);if(b&&(A||C||!c)){if(v(b),_=null,A||C&&y===1){y=1;return}_={from:0,to:1,start:performance.now()}}else r&&(_={from:y,to:0,start:performance.now(),next:b,duration:A?1:230})}function w(b,T){if(!r)return;if(_){let P=Se.smoothstep(T-_.start,0,_.duration||310);if(y=Se.lerp(_.from,_.to,P),P>=1){let L=_.next;_=null,L&&(v(L),_={from:0,to:1,start:T})}i.refresh()}let A=b.position.distanceTo($3(...h.point))/Math.max(1,innerHeight/1480),C=(b.position.z-h.point[2])*d,R=y*(1-Se.smoothstep(A,8.5,11.6))*Se.smoothstep(C,.18,1);return o.uniforms.weight.value=R,c=R>.2,r.visible=s.visible=R>.001,s.material.opacity=R,i.reading(h.point[2],R),c&&f&&x.get(f).key===x.get(h).key}function E(b){if(!c||Math.abs(b.direction.z)<1e-5)return;let T=(h.point[2]+.19*d-b.origin.z)/b.direction.z;if(T<0)return;let A=b.at(T,$3());for(let C of u){let[R,P]=C.entry.point;if(Math.abs(A.x-R)<.191&&Math.abs(A.y-P)<.181)return{entry:C.index}}}return{pick:E,tick:w,show:S,mark:M,delay(b){_&&(_.start+=b)}}}var xo="#ffd890",ba="#ff668e",W0="#101d36",Ti="#324964",lu="#96accc",hu="#060f20",b7=["#4df0db","#74caff","#c797ff","#ff82bc"],Sr=(n,t)=>new it(n).multiplyScalar(t),ng=n=>(100*n).toFixed(n>.99999?0:2)+"%";function ig(n,t,e,i,s){let r=Math.floor((s.x-1)/4)===t?(s.x-1)%4:0,o=$m(n,t,r,s.y,s.z),{blades:a,selected:l,row:c,width:h,expWidth:f}=o,u=a[l],d=b7[r],{dial:m,ring:x,box:g,beam:p}=e,_=(b,T,A,C,R,P,L=!0)=>{P-R>1e-9&&x(0,0,A,b,T,C,L,R,P)},y=(b,T,A,C)=>m(0,0,T,b,A,C);y(3.57,-.27,.39,Ti),y(3.585,-.048,.117,W0),y(3.542,.07,.108,Ti),y(3.49,.147,.102,hu);for(let[b,T,A,C]of[[3.548,-.465,.022,d],[3.56,.017,.012,xo],[3.495,.134,.028,d],[3.453,.203,.029,Ti],[2.976,.21,.021,lu],[2.417,.215,.018,Ti],[1.834,.222,.012,d]])x(0,0,T,b,A,C,!0);let v=96;for(let b=0;b<v;b++){let T=b*xr/v,A=li(3.575,T,-.142);g(A.x,A.y,A.z,.125,.115,.46,b%8?Ti:lu,!1,T);let C=li(3.593,T,.101);g(C.x,C.y,C.z,.071,.056,.026,b%8?Sr(d,.26):d,!0,T)}y(1.812,.236,.203,W0),y(1.758,.374,.127,Ti),y(1.301,.447,.232,hu),y(1.192,.581,.084,W0),x(0,0,.567,1.258,.031,d,!0),x(0,0,.63,1.143,.016,Ti,!0);for(let b=0;b<100;b++){let T=xr*b/100,A=li(1.781,T,.436);g(A.x,A.y,A.z,b%5===0?.081:.036,.013,.016,b%5===0?lu:Ti,!0,T)}c.value.forEach((b,T)=>{let A=li(1.275,A0(T),.576);g(A.x,A.y,A.z,.144,.181,.057,Ti,!1,A0(T)),g(A.x,A.y,.613,.08,.113,.033,Sr(b<0?ba:"#72fadb",.31+.94*Math.tanh(Math.abs(b))),!0,A0(T))});for(let b of a){let T=l===b.k,A=b.mask?ba:T?xo:d,C=b.u,R=C-h*.5,P=C+h*.5;_(3.418,1.516,.219,T?Ti:W0,R,P,!1),_(3.379,.044,.249,Sr(A,T?1:.38),R,P),_(3.028,.024,.249,Sr(A,T?.9:.26),R,P);for(let F of[R,P])p(li(1.906,F,.232),li(3.42,F,.232),.024,T?xo:Ti,T);let L=li(3.205,C,.271);i("K"+(b.k+1),T?xo:b.mask?ba:"#eefbff",L.x,L.y,L.z,.742,.288);let D=b.expStart;if(_(2.272,.222,.257,hu,D,D+f),_(2.246,.163,.269,Sr(A,.14),D,D+f),_(2.246,.163,.276,A,D,b.expEnd),b.mask){let F=li(2.17,C,.289);for(let O of[-.76,.76])g(F.x,F.y,F.z,.37,.052,.048,ba,!0,C+O)}for(let F of b.products){let O=li(2.682,F.a,.258),B=F.v<0?ba:"#72fadb";g(O.x,O.y,.257,.437,.179,.058,Ti,!1,F.a),g(O.x,O.y,.286+F.depth*.5,.364,.164,F.depth,W0,!1,F.a),g(O.x,O.y,.291+F.depth,.315,.148,.015,Sr(B,.21+F.depth*2.4),!0,F.a);let X=li(2.831,F.a);g(X.x,X.y,.287+.5*F.depth,.021,.134,F.depth,Sr(B,.55),!0,F.a)}let z=Sr(T?xo:d,b.k%2?.44:.94);_(1.727,.373,Hs,T?xo:z,b.stop,b.start),b.weight>.007&&p(li(1.353,b.start,Hs+.009),li(1.73,b.start,Hs+.009),.021,hu)}let M="H"+(r+1)+"  \xB7  Q"+(c.q+1);i(M,d,0,.702,.638,1.31,.219),i("K"+(l+1),xo,0,.367,.639,.782,.275),i(u.mask?"MASK":ng(u.weight),u.mask?ba:"#f4ffff",0,-.026,.639,1.811,.315),i("\u03A3 EXP",lu,0,-.421,.639,1.03,.197),i(c.sum.toFixed(4),d,0,-.728,.639,1.27,.23);let S=new N,w=new Bn(new N(0,0,1),-Jm),E=new Bn(new N(0,0,1),-Hs);return e.zones.push({resolve(b){if(!b.intersectPlane(E,S)||Math.hypot(S.x,S.y)>1.765&&!b.intersectPlane(w,S))return;let T=Qm(o,S);if(T<0)return;let A=a[T];return{section:"Attention",l:t,token:c.q,key:T,head:r,caption:"Q"+(c.q+1)+" \u2192 K"+(T+1)+" \xB7 "+(A.mask?A.mask+" \xB7 \u2212\u221E":ng(A.weight)+" \xB7 exp "+A.exp.toFixed(5))}}}),o}var sp=n=>4.79-n*.218,rp=(n,t)=>.08+(n?.36*t:0),op=(n,t)=>.072+.385*Math.abs(n)/Math.sqrt(3)*t,uu=.862,yo=new N,M7=new it("#ffda8d"),sg=new it("#77cdf8"),rg=new it("#ff699a"),og=({d:n})=>n<8?-1:1;function ag(n,t,e,i=new N){let{p:s,energy:r}=t,o=n.y0+.756,a=n.center+og(t)*(n.span*.5-.031),l=c=>s.z+n.pitch*.49*(1.54*r*c-.77);if(e<.25)return i.set(Yi-.012,s.y,l(e*4));if(e<.52){let c=(e-.25)/.27;return i.set(Yi-.012,s.y+(o-s.y)*c,l(1)+(a-l(1))*c)}return i.set(Yi-.012+2.752*(e-.52)/.48,o,a)}function S7(n,t,e,i=new N){ag(n,t,1,i);let s=(n.y0?3.068:0)+(t.d%8-3.5)*.094;return i.x+=(-9.6-i.x)*e,i.y+=(s-i.y)*e+.29*Math.sin(Math.PI*e),i.z+=(n.center+og(t)*.047-i.z)*e,i}function ap({step:n,phase:t},e,i,s=0){let r=n.section==="Input";if(!e||!!n.source!=!!e.source||!r&&n.section!=="Position")return 0;let{slots:o,selection:a,offsets:l}=e,c=o.length,h=Math.min(1,6/c/.9),f=o[a.t]?a.t:c-1,u=Math.max(0,a.d),d=0;function m(g,p,_,y,v,M,S,w,E,b){i[d++]=yo.x,i[d++]=yo.y,i[d++]=yo.z,i[d++]=-8,i[d++]=b*(.62+.38*w)*(1-.39*S),i[d++]=M,i[d++]=y;let T=E*w*(1-.83*S)**2;i[d++]=T*v.r,i[d++]=T*v.g,i[d++]=T*v.b,i[d++]=g,i[d++]=p,i[d++]=_}let x=Math.max(0,Math.min(1,t*16,(1-t)*16));if(s&&!r){if(f<n.skip)return 0;let g=[o[f].cells[u].value,l[f][u],n.values[f][u]];for(let p=0;p<3;p++){let _=g[p],y=_<0?rg:p===0?o[f].cells[u].paint:p===1?sg:M7,v=p===2?(t-.5)*2:t*2;if(!(v<0||v>=1||_===0))for(let M=0;M<je;M++){let S=M/(je-1),w=v-S*.38;if(w<0)break;yo.set(-13-1.812*s,uu+.219*s,((p-1)*2.064+_*.288*w)*s),m(f,u,10+p,_,y,w,S,Math.sqrt(Math.tanh(Math.abs(_))),Math.min(1,v*10,(1-v)*10)*1.37,.58)}}}else for(let g=n.skip;g<c;g++){let p=o[g];for(let _ of p.cells){let y=n.values[g][_.d];if(!y)continue;let v=Math.sqrt(Math.tanh(Math.abs(y))),M=r?_.paint:y<0?rg:sg,S=_.d%8*.011,w=1.077*t-S;if(w<0||w>=1)continue;let E=s&&f===g&&u===_.d,b=Math.min(x,w*17,(1-w)*17)*(E?2.18:s?.8:r?.636:.443);for(let T=0;T<je;T++){let A=T/(je-1),C=w-.094*A;if(C<0)break;if(s){let R=rp(g===f,h)+.029+op(y,h)+.038,P=y<0?-1:1;yo.set(-13-s*R,uu+sp(_.d)*s,s*(p.center+.89*Math.min(.94,6/c)*.352*C*P))}else r?ag(p,_,C,yo):S7(p,_,C,yo);m(g,_.d,r?8:9,y,M,C,A,v,b,E?.571:.388)}}}if(d>i.length)throw new Error("Embedding pulse capacity exceeded");return d/fn}var X0=(...n)=>new N(...n),Ei="#233853",vo="#112138",cp="#6283a7",q0="#ffcb76",_o="#5debe3",w7="#ff84a9",du=["#54ffe2","#62bdff","#bc8aff","#ff75af"],lp=(n,t)=>new it(n).multiplyScalar(t),cg=(n,t=10)=>Array.from(n).length>t?Array.from(n).slice(0,t-1).join("")+"\u2026":n,fu=n=>(100*n).toFixed(1)+"%";function lg(n,t,e,i,s,r,o,a){let{hit:l,box:c,ring:h,dial:f,beam:u,strand:d}=e,m=$i(n,a,t,s,r,o),{h:x,q:g,k:p,queries:_,keys:y,weights:v}=m,M=y.length,S=du[x],E=innerWidth/innerHeight<.76?2.78:0,b=F=>3.94+E-(1.13+E/3)*F,T=(F,O,B)=>({section:a?"Cross-attention":"Encoder",l:t,token:a?g:n.tokens.length-1,head:O,key:{query:g,key:F},caption:B}),A=-3,C=3.05,R=Math.min(1.12+E/5,(4.55+E)/M),P=F=>2.245+E*.5+R*((M-1)/2-F);for(let F of[-1,1]){let O=F*3.03;c(O,-.26,0,2.39,.42,1.63,Ei),c(O,-.48,0,2.06,.12,1.44,vo);for(let B of[-.83,.83])c(O+B,-2.92,.05,.26,4.92+E,.54,vo),c(O+B,-2.92,.33,.083,4.8,.036,F<0?_o:S,!0);c(O,2.36+E*.5,-.726,1.98,4.75+E,.167,vo);for(let B=0;B<7;B++){let X=(B-3)*.222;c(O+X,2.36+E*.5,-.627,.051,4.72+E,.034,Ei),B%2===0&&c(O+X,2.36+E*.5,-.603,.018,4.71+E,.021,lp(F<0?_o:S,.136),!0)}for(let B of[-1,1]){c(O+B,2.38+E*.5,-.4,.16,5.07+E,.52,cp),c(O+B,2.36+E*.5,-.13,.035,5.05+E,.018,F<0?_o:S,!0);for(let X=0;X<9;X++)c(O+B,.03+X*(.597+E/8),-.099,.185,.061,.121,Ei)}c(O,4.92+E,-.12,2.2,.44,.98,vo),c(O,5.16+E,-.12,2.26,.038,1.02,F<0?_o:S,!0)}i(a?"MEMORY":"SOURCE",_o,A,4.92+E,.39,1.97,.38),i("Q"+(g+1)+" "+cg(_[g]),S,C,4.92+E,.39,1.97,.38),c(.02,-.228,-.29,4.14,.3,.7,Ei);for(let F of[-1,1])u(X0(0,-.27,-.39),X0(1.91*F,.42,-.39),.12,cp,!1);c(0,-.21,.258,3.63,.555,.413,vo),i("Q"+(g+1)+" \xB7 K"+(p+1)+"    "+fu(v[p]),q0,0,-.21,.47,3.39,.459),c(0,.112,.285,3.44,.041,.153,Ei),c(-1.72*(1-v[p]),.119,.291,3.44*v[p],.061,.17,q0,!0);let L=(F,O=x)=>T(F,O,"H"+(O+1)+" \xB7 Q"+(g+1)+" \u2192 K"+(F+1)+" \xB7 "+y[F]+" \xB7 "+fu(v[F])),D=F=>X0(-1.86,P(F),.41),z=F=>X0(1.913,b(F),.34);for(let F=0;F<M;F++){let O=P(F),B=p===F,X=B?q0:_o,rt=v[F],ot=B?.44:.307;c(A,O,-.035,2.053,R*.882,.63,Ei),c(A,O,ot-.11,2,R*.82,.225,vo);let tt=M>9?"K"+(F+1)+" "+fu(rt):cg(y[F],12);i(tt,B?q0:"#dcefff",A,M>9?O:O+R*.14,ot+.018,1.908,Math.min(M>9?.353:.389,R*(M>9?.78:.418))),M<=9&&(i(fu(rt),X,A-.5,O-R*.206,ot+.018,.86,Math.min(.253,R*.258)),c(A+.445,O-R*.21,ot,.868,.054,.034,Ei),c(A+.011+rt*.434,O-R*.21,ot+.027,Math.max(.012,rt*.868),.059,.037,X,!0)),c(-1.899,O,.26,.29,Math.min(.32,R*.48),.31,Ei),c(-1.855,O,.425,.18,Math.min(.16,R*.305),.04,X,!0),l(-3.01,O,2.34,R*.94,L(F),ot,.54)}for(let F=0;F<4;F++){let O=$i(n,a,t,g,F),B=F===x,X=b(F),rt=du[F],ot=B?.586:.362;c(C,X,-.06,2.06,1.042,.703,Ei),c(C,X,ot-.117,2.048,.973,.25,vo),c(4.039,X,ot,.039,.958,.045,rt,!0),f(2.475,X,ot,.371,.093,Ei),h(2.475,X,ot+.056,.338,B?.068:.032,rt,!0),h(2.475,X,ot+.057,.404,.014,cp,!0),i("H"+(F+1),rt,2.475,X,ot+.063,.448,.263),c(1.933,X,.222,.329,.382,.335,Ei),c(1.893,X,.402,.19,.237,.09,rt,!0);for(let[tt,st]of O.value.entries()){let q=3.039+tt*.234,G=.393*Math.tanh(st);c(q,X,ot+.02,.183,.848,.051,Ei),c(q,X+G/2,ot+.051,.149,Math.max(.02,Math.abs(G)),.039,st<0?w7:_o,!0),c(q,X,ot+.079,.184,.013,.026,"#c4e4ff",!0)}l(3.01,X,2.25,1.083,T(F===x?p:O.best,F,"Head "+(F+1)+" \xB7 "+_[g]),ot,.59)}for(let F of[0,1,2,3]){let{weights:O,best:B}=$i(n,a,t,g,F),X=F===x;for(let[rt,ot]of O.entries()){if(!X&&rt!==B)continue;let tt=X&&rt===p,st=D(rt),q=z(F),G=[],$=X?tt?q0:lp(du[F],.38+.62*Math.sqrt(ot)):lp(du[F],.157),gt=X?.023+.115*Math.sqrt(ot):.026;for(let dt=0;dt<=26;dt++){let Mt=dt/26,Ft=Mt*Mt*(3-2*Mt),V=Math.sin(Math.PI*Mt),Xt=X0(st.x+(q.x-st.x)*Mt,(1-Ft)*st.y+Ft*q.y+V*(.68+.46*ot),(1-Mt)*st.z+Mt*q.z+V*(X?.59+.96*ot:-1.51));if(X&&dt&&dt<26){let bt=Math.max(.082,gt*1.07);l(Xt.x,Xt.y,bt+.16,bt+.2,L(rt),Xt.z,bt+.145)}G.push(Xt)}if(d(G,gt,$,X?.37+.34*ot:.27,rt*.641+F*.273),tt)for(let dt of[6,12,18]){let Mt=G[dt];c(Mt.x,Mt.y,Mt.z,.152,.152,.152,"#fff6d8",!0,.785)}}}}var bo=(...n)=>new N(...n),hp="#71beff",pu="#56f5d6",hg="#ff87b2",mu="#ffd591",Y0="#0a1931",Mo="#263d5a",gu="#577399",So="#ecffff",xu=(n,t)=>new it(n).multiplyScalar(t);function ug(n,t,{box:e,hit:i,packet:s,strand:r},o,a,l){let{tokens:c,embeddings:h,offsets:f,input:u}=n,d=c.length,m=Math.min(.94,6/d),x=m*.89,g=Math.min(1,m/.9),p=d*m,_=A=>(A-(d-1)/2)*m,y=sp,v=l>=0?l:0,M=h[a][v],S=f[a][v],w=u[a][v],E=A=>Array.from(c[A]).slice(0,13).join(""),b=(A,C)=>({l:0,head:0,section:"Input",token:A,key:C,caption:"E"+(A+1)+" \xB7 C"+(C+1)+" \xB7 "+c[A]+" \xB7 "+h[A][C].toFixed(5)}),T=-p*.5;e(0,.02,.06,Math.max(2.85,p+.64),.214,1.78,Y0);for(let A=0;A<d;A++){let C=_(A),R=a===A,P=R?pu:hp,L=rp(R,g),D=R?1:.59;e(C,2.61,L-.24,x,5.07,.41,Mo),e(C,3.1,L-.012,x*.94,3.71,.083,Y0),e(C,1.05,L-.125,x+.02,.325,.66,Mo),e(C,.35,L-.19,x+.02,.33,.51,Mo),e(C,1.04,L+.212,x*.77,.047,.043,P,!0),s(bo(C,.05,L+.098),bo(C,1.04,L+.098),P,.58,.22*A,.51);for(let F of[-1,1])e(C+F*x*.464,3.08,L+.024,.026,3.76,.092,gu),e(C+F*x*.464,3.08,L+.084,.015,3.72,.028,xu(P,D*.37),!0);e(C,5.183,L-.02,x+.043,.404,.68,R?gu:Mo),e(C,5.395,L-.018,x*.87,.02,.55,xu(P,D),!0);let z=m<.61?String(A+1).padStart(2,"0"):E(A);o(z,R?pu:So,C,5.181,L+.327,x*.99,.267),i(C,5.182,x,.42,b(A,v),L,.674);for(let F=0;F<16;F++){let O=h[A][F],B=Math.abs(O)/Math.sqrt(3),X=v===F&&R,rt=O<0?hg:pu,ot=op(O,g),tt=X?.168:.133,st=L+.029+ot,q=y(F);if(e(C,q,L+.029+ot*.5,x*.786,tt,ot,X?gu:Mo),e(C,q,st+.007,x*.783,tt*.85,.028,xu(rt,D*(.058+.42*B)),!0),e(C+x*.185*Math.sign(O),q,st+.023,x*.312,tt*.4,.012,X?So:xu(rt,D*(.38+.58*B)),!0),i(C,q,x*.96,.218,b(A,F),L+.029+ot*.5,ot+.03),X){for(let gt of[-1,1])e(C,q+gt*.098,st,x*.89,.021,.054,mu,!0);let G=bo(C,q,st+.03),$=bo(C+x*.483,q,1.37);r([G,$,bo(C+x*.483,1.061,1.37),bo(-2.04,.91,1.37),bo(-2.04,.66,1.39)],.02,mu,.68)}}}for(let A=0;A<16;A++){let C=T-.201;e(C,y(A),.134,.333,.196,.447,Y0),o(String(A+1).padStart(2,"0"),A===v?mu:hp,C,y(A),.362,.286,.183),i(C,y(A),.324,.216,b(a,A),.134,.448)}e(0,.416,1.41,6.31,.66,.473,Y0),e(0,.07,1.45,6.35,.039,.416,gu);for(let[A,[C,R,P]]of[["E",M,pu],["P",S,hp],["IN",w,mu]].entries()){let L=(A-1)*2.064;e(L,.434,1.65,1.82,.56,.18,Mo),o(C+" "+R.toFixed(4),P,L,.458,1.746,1.71,.339),e(L,.219,1.75,1.76,.048,.03,Y0);let D=R*.288;Math.abs(D)>1e-5&&e(L+D*.5,.219,1.782,Math.abs(D),.037,.021,R<0?hg:P,!0),e(L,.219,1.798,.018,.081,.016,So,!0),i(L,.43,1.85,.53,b(a,v),1.662,.237)}for(let A of[-1,1]){let C=A*1.036;e(C,.435,1.716,.151,.031,.031,So,!0),A===-1?e(C,.435,1.716,.029,.146,.031,So,!0):e(C,.357,1.716,.151,.031,.031,So,!0)}e(0,.91,1.57,2,.26,.169,Mo),o("C"+(v+1)+" / "+E(a),So,0,.909,1.667,1.92,.217)}var yu=(...n)=>new N(...n),up="#233b61",dg="#0a162c",T7="#69b7ff",E7="#bf90ff",fg="#ffbb61";function pg(n,t,e,i,s,{box:r,hit:o,strand:a},l,c,h){let{cache:f,rows:u}=n.layers[t],d=f[i],m=!!d.latent,x=m?1:n.groups,g=M=>m?0:u[i].heads[M].group,p=M=>h*((M+.5)/4-.5),_=M=>h*((M+.5)/x-.5),y=-1.553;r(y+.172,-1.548,0,.254,1.516,h+.1,dg);for(let M of[-1,1])r(y+.08,-1.536,M*(h/2+.021),.146,1.51,.052,up),r(y,-1.54,M*(h/2+.021),.027,1.16,.013,"#35516f",!0);for(let M=0;M<4;M++){let S=p(M),w=g(M),E=!s||M===e,b=E?c[M]:"#435472",T=_(w);r(y,-1.035,S,.15,.286,.64,up),l("H"+(M+1),b,y-.077,-1.035,S,.54,.22,"left"),o(y,-1.032,.21,.29,{section:"Attention",l:t,token:i,head:M,caption:"H"+(M+1)+" \xB7 "+(m?"Latent KV":"KV "+(w+1))},S,.68);let A=T+(S-T)*.225;a([yu(y-.044,-1.739,A),yu(y-.044,-1.606,A),yu(y-.044,-1.321,S),yu(y-.044,-1.156,S)],.02,b,E?.71:0,M*.14),r(y-.045,-1.184,S,.04,.064,.145,b,!0)}let v=h/x;for(let M=0;M<x;M++){let S=_(M),w=v-.083,E=!s||g(e)===M,b=g(e)===M?e:u[i].heads.findIndex(P=>P.group===M),T=m?"LATENT":x===1?"SHARED KV":"KV "+(M+1),A=m?"Latent KV":T;r(y,-1.997,S,.174,.618,w,up),r(y-.088,-2.084,S,.016,.336,w-.061,dg),l(T,E?m?fg:"#ceeffe":"#778ca8",y-.091,-1.843,S,Math.min(w-.038,2.48),.228,"left"),(m?[d.latent]:[d.K[M],d.V[M]]).forEach((P,L)=>P.forEach((D,z)=>{let F=m?fg:L===0?T7:E7,O=new it(F).multiplyScalar((E?1:.26)*(.102+.84*Math.abs(Math.tanh(D)))),B=S+(z-1.5)*.218*w,X=m?-2.102:-2.018-.133*L;r(y-.101,X,B,.024,m?.21:.094,.187*w,O,!0)})),o(y-.014,-2.01,.218,.636,{section:"KV cache",l:t,head:b,token:i,caption:A+" \xB7 "+n.tokens[i]+" \xB7 "+(m?4:8)+" channels"},S,w)}}var wr=(...n)=>new N(...n),vu="#0c1932",Ma="#233b61",A7="#4d628b",K0="#ffd18b",Z0=["#50f6e3","#66bcff","#c894ff","#ff84bd"],mg=n=>-1.08+.72*n;function gg(n,t,e,i,s){let{box:r,hit:o,beam:a,packet:l}=e,{rows:c,cache:h}=n.layers[t],f=c.length,u=innerWidth/innerHeight<.76,{pitch:d,len:m,span:x,size:g,center:p,panelX:_,mid:y}=Ph(f,u),v=Math.floor((s.x-1)/4)===t,M=v?(s.x-1)%4:0,S=v&&s.y>=0&&s.y<f?s.y:f-1,w=v&&s.z>=0?s.z:-1,E=Z0[M],b=c[S].heads[M].group;for(let R=0;R<4;R++){let P=mg(R),L=!v||R===M,D=L?Z0[R]:A7;r(P,-.29,0,.645,.31,m,Ma),r(P,-.135,0,.612,.063,m,vu),r(P-.302,-.118,0,.024,.019,m,D,!0),L&&l(wr(P-.302,-.089,-m/2),wr(P-.302,-.089,m/2),D,.43,.21*R,.42),r(P,-.309,m*.5+.017,.691,.44,.115,vu),r(P,-.31,m*.5+.08,.432,.092,.027,D,!0),o(P,-.31,.66,.51,{section:"Attention",l:t,token:S,head:R,caption:"Inspect H"+(R+1)},m*.5,.28);for(let z=0;z<f;z++){let F=(z-(f-1)/2)*d,O=R===M&&(S===z||w===z),B=Math.min(.355,d*.779);r(P,-.079,F,.426,.079,B,Ma),r(P,-.027,F,.312,.036,.67*B,O?K0:D,!0),r(P,0,F,.193,.093,.19,O?"#e4ffff":D,!0),o(P,-.041,.43,.31,{section:"Attention",l:t,token:z,head:R,caption:"H"+(R+1)+" \xB7 "+n.tokens[z]},F,B)}}let T=-1.536;r(T+.049,-.432,0,.168,.862,m+.12,vu);for(let R=0;R<f;R++){let P=(R-(f-1)/2)*d,L=f===1?1.76:d*.969,D=S===R||w===R,z=Array.from(n.tokens[R]),F=f>10?String(R+1):z.length>12?z.slice(0,11).join("")+"\u2026":n.tokens[R];i(F,D?K0:"#d9eaff",T-.044,-.116,P,L,Math.min(.245,L*.55),"left"),[h[R].Q[M],h[R].K[b],h[R].V[b]].forEach((B,X)=>{B.forEach((rt,ot)=>{let tt=-.327-X*.193,st=P+L*(ot-1.5)*.213,q=.24+.74*Math.abs(Math.tanh(rt)),G=new it(Z0[X]).multiplyScalar(q);r(T-.052,tt,st,.043,.117,.164*L,G,!0)})}),o(T,-.412,.176,.886,{section:"Attention",l:t,token:R,head:M,caption:"Q"+(R+1)+" \xB7 "+n.tokens[R]+(h[R].latent?" \xB7 Latent \u2192 H"+(M+1):" \xB7 KV "+(b+1))},P,L)}for(let R=0;R<3;R++)i(["Q","K","V"][R],Z0[R],T-.066,-.327-R*.193,-m*.5-.188,.261,.191,"left");pg(n,t,M,w>=0?w:S,v,e,i,Z0,x);let A=g/f;for(let R of[-1,1]){let P=p+R*(g*.5+.046);r(_+.09,y,P,.316,g+.176,.075,Ma),r(_-.071,y,P,.022,g+.112,.019,E,!0)}r(_+.161,y,p,.214,g+.105,g+.095,vu),r(_,y+g*.5+.214,p,.201,.421,g+.246,Ma),o(_,y+g*.5+.214,.21,.45,{section:"Attention",l:t,token:S,head:M,maskSwitch:!0,caption:"Switch to "+(n.cfg.mask==="Causal"?"Window 4":"Causal")},p,g+.246);let C="H"+(M+1)+"   "+n.cfg.mask.toUpperCase()+"  \u21C4";if(i(C,E,_-.111,y+g*.5+.208,p,g+.112,.283,"left"),i(f<=5?"SOFTMAX  %":"P = SOFTMAX",K0,_-.085,y-g*.5-.193,p,g,.25,"left"),u)for(let R of[-1,1]){let P=p+R*g*.395;a(wr(_+.018,y+g*.5,P),wr(-1.4,-2.26,P),.091,Ma,!1)}else a(wr(_,y-.77,p-g*.5),wr(mg(1),-.296,m*.5),.047,Ma,!1);c.forEach(({heads:R},P)=>R[M].weights.forEach((L,D)=>{let z=y+((f-1)*.5-P)*A,F=p+(D-(f-1)*.5)*A,O=P===S&&D===w,B=.078+.81*L,X=O?K0:L?new it(E).multiplyScalar(B):"#71304e",rt=.04+Math.min(.234,A)*L;if(r(_-rt*.5,z,F,rt,.84*A,.84*A,X,!0),L&&f<=5){let tt=L<5e-4?"<.1":(100*L).toFixed(L>.9995?0:1);i(tt,O?K0:"#ebffff",_-rt-.006,z,F,Math.min(1.56,A*.755),Math.min(.64,A*.367),"left")}if(!L&&f<=9){let tt=A*.21;a(wr(_-rt-.009,z-tt,F-tt),wr(_-rt-.009,z+tt,F+tt),A*.049,"#d57c99")}let ot="Q"+(P+1)+" \u2192 K"+(D+1)+" \xB7 "+(L?(L*100).toFixed(2)+"%":"Masked");o(_-rt/2,z,rt+.058,A,{section:"Attention",l:t,token:P,key:D,head:M,caption:ot},F,A)}))}var pi=(...n)=>new N(...n),j0="#5cf5ce",_u="#6bd8ff",C7="#ffbb67",R7="#ff7eaf",P7="#bc8aff",J0="#0f213c",wo="#344c70";function xg(n,t,{box:e,beam:i,packet:s,strand:r,hit:o},a,l,c){let h=n.layers[t].rows[l],f=t?n.layers[t-1].rows[l].output:n.input[l],u=Math.max(0,c),d=[[-3.95,"INPUT",f,_u],[h.cross?-1.73:-.93,"SELF",h.selfResidual,C7,h.attention],...h.cross?[[.69,"CROSS",h.residual,R7,h.cross.update]]:[],[3.21,"MLP",h.output,P7,h.down]],m=1.33/Math.max(...d.flatMap(p=>p[2].map(Math.abs)),.01),x=2.39,g=p=>x+m*p;e(0,.25,0,9.09,.39,4.51,J0),e(0,.457,-.032,9.01,.036,4.36,wo);for(let p of[-1,1])e(0,.54,p*2.163,9.12,.181,.115,J0),e(0,.632,p*2.163,9.12,.019,.044,_u,!0),i(pi(p*4,.23,-1.9),pi(p*2,1.15,-2.97),.157,wo,!1);for(let p=0;p<16;p++){let _=p===u,y=(p-7.5)*.546,v=1.97-p*.262,M=_?j0:_u,S="Channel "+(p+1)+" \xB7 "+f[p].toFixed(3)+" \u2192 "+h.output[p].toFixed(3),w={l:t,token:l,head:0,section:"Residual",key:p,caption:S};e(y,.421,2.394,.504,.562,.42,_?j0:wo,_),a(String(p+1).padStart(2,"0"),M,y,.42,2.612,.475,.32),o(y,.421,.537,.69,w,2.39,.54),e(0,.487,v,8.77,.021,.024,J0);for(let T of[-1,1]){let A=T===1?h.output[p]:f[p],C=T*4.48,R=g(A);e(C,(R+.49)/2,v,.134,R-.45,.219,J0),e(C,R,v,.196,.099,.211,M,!0),e(C-.08,(R+.58)/2,v,.022,R-.58,.035,_?j0:wo,!0),o(C,R-.062,.239,.351,w,v,.237)}for(let T of[-1,1]){let A=T*4.472;e(A,x,v,.138,.022,.19,wo,!0)}let E=[pi(-4.47,g(f[p]),v)];d.forEach(([T,A,C,R,P],L)=>{let D=g(C[p]),z=pi(T,D,v),F=E.at(-1),O=T-F.x,B=new Us(F,F.clone().add(pi(O*.43,0,0)),z.clone().sub(pi(O*.43,0,0)),z);if(E.push(...B.getPoints(Math.max(2,Math.round(O*3.5))).slice(1)),e(T,D,v,_?.159:.094,_?.159:.094,_?.166:.101,_?"#ffffff":new it(R).multiplyScalar(.44),!0),o(T,D,.216,.205,w,v,.19),_&&P){let X=pi(T-1.47,g(d[L-1][2][p]),v-.84);i(X,pi(X.x,.54,X.z),.057,wo,!1),e(X.x,.62,X.z,.18,.083,.19,R,!0);let rt=new Us(X,X.clone().add(pi(.55,0,.11)),z.clone().sub(pi(.45,0,.14)),z);r(rt.getPoints(15),.062,R,.81,p*.371),e(X.x,X.y,X.z,.167,.219,.148,R,!0)}});for(let T=1;T<=4;T++)E.push(pi(3.21+T*1.25/4,g(h.output[p]),v));let b=new it(j0).lerp(new it(_u),p/15);r(E,_?.072:.029,_?j0:b.multiplyScalar(.39),.19+p%4*.017,p*.439),_&&E.forEach((T,A)=>{A%2===0&&o(T.x,T.y,.24,.188,w,T.z,.19)})}d.forEach(([p,_,y,v,M],S)=>{let w=d.length===4?(S-1.5)*2.24:(S-1)*2.94,E=g(y[u]),b=1.97-u*.262,T=pi(w,4.12,-1.98);e(w,4.461,-2.034,2.149,1.044,.203,J0),e(w,4.968,-1.911,2.1,.035,.088,v,!0),e(w,2.22,-2.227,.091,3.99,.125,wo);let A=M?(M[u]>=0?"+":"")+M[u].toFixed(4):"CH "+(u+1);a(_+" "+A,v,w,4.672,-1.922,2.014,.272),a(y[u].toFixed(4),"#effdff",w,4.262,-1.922,1.86,.382);let C=pi(p,E,b);i(T,C,.013,v),s(T,C,v,.42,S*.21,.387)})}var Tr=(...n)=>new N(...n),bu="#6ec7ff",Mu="#ff86ae",Sa="#ffbb6a",Su="#49ffd0",wu="#152343",To="#283a5f";function yg(n,t,{box:e,hit:i,beam:s,packet:r},o){let a=n.lesson,{current:l,next:c,target:h,steps:f}=a,u=Math.max(...l,...c),d=4.31,m={section:"Training",l:2,token:n.tokens.length-1,head:0},x=p=>(p*100).toFixed(2)+"%";e(0,-.028,.225,9,.11,4.75,wu);for(let p of[-1,1])e(0,.205,p*2.046,8.98,.019,.024,Mu,!0),e(p*d,.18,-.12,.37,.28,4.29,To),e(p*d,2.31,-1.908,.224,4.47,.41,wu),e(p*d,2.31,-1.678,.062,4.38,.037,Mu,!0),s(Tr(p*d,4.53,-1.89),Tr(p*d,.29,1.71),.106,To,!1),s(Tr(p*d,4.58,-1.795),Tr(p*d,.28,1.81),.03,bu);e(0,4.56,-1.89,8.94,1.1,.43,wu),e(0,4.09,-1.642,8.86,.03,.021,To),e(0,4.97,-1.648,8.86,.024,.028,Mu,!0),o("STEP "+f+" / "+a.method,Mu,-2.74,4.661,-1.654,2.78,.33),o("\u03B7 "+a.rate+"   T 1",Sa,-2.74,4.282,-1.654,2.32,.243),o("LOSS  "+a.before.toFixed(4)+" \u2192 "+a.after.toFixed(4),"#fdf0fe",1.48,4.68,-1.645,5.65,.37);let g=n.vocab[h];o(g+"   "+x(l[h])+" \u2192 "+x(c[h]),Su,1.48,4.315,-1.644,5.14,.294);for(let p=0;p<19;p++){let _=p===h,y=(p-9)*.426;e(y,.421,-.355,.396,.886,2.65,_?"#364973":To),e(y,.379,1.66,.398,.092,1.78,_?Sa:To,_,new Pn().setFromAxisAngle(Tr(1,0,0),Math.PI/6)),o(n.vocab[p],_?Sa:"#c6dcf1",y,.434,1.69,1.718,.338,"ramp"),i(y,.433,.405,.9,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.682,1.45);let v=[];for(let[b,T]of[l[p],c[p]].entries()){let A=b?-1.24:.628,C=2.788*T/u,R=new it(b?Su:bu).multiplyScalar(_?1.2:.615),P=_?.361:.311;e(y,.904+C/2,A,P,.105+C,.41,wu),e(y,.904+C/2,A+.215,P*.48,C+.021,.018,R,!0),e(y-P*.5-.01,.904+C/2,A,.018,C+.028,.09,R,!0),e(y,.958+C,A,P+.046,.054,.461,_?"#ffffff":R,!0),(_||T>.6*u)&&r(Tr(y,.887,A+.23),Tr(y,.992+C,A+.23),R,.69,p*.75,.337),v.push(Tr(y,1.007+C,A)),i(y,.904+C/2,.389,C+.323,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},A,.61)}let[M,S]=v,w=_?Sa:c[p]>=l[p]?Su:bu,E=new it(w).multiplyScalar(_?.86:.16);s(M,S,_?.043:.016,E),(_||p%2===0)&&r(M,S,w,.423,p*.231,_?.638:.259),e(y,.035,2.436,.38,.065,.125,_?Sa:To,_),i(y,.44,.407,.622,{...m,key:p,caption:n.vocab[p]+" \xB7 "+x(l[p])+" \u2192 "+x(c[p])},1.982,.35)}e(0,-.089,2.513,6.72,.323,.187,To),o("NOW",bu,-2.611,-.087,2.619,1.08,.29),o("TARGET   "+g,Sa,-.121,-.087,2.619,3.69,.296),o("STEP +1",Su,2.453,-.087,2.619,1.648,.282)}var xs=(...n)=>new N(...n),dp="#0f1d38",Er="#243653",$0="#435878",ys="#60d5ff",wa="#70f4ca",tc="#ffbc65",fp="#ff7395",I7={Sign:fp,Exponent:tc,Fraction:ys,Integer:wa},Q0=Math.PI*2;function Ta(n,t){return t===0?"Sign":n.precision.startsWith("INT")?"Integer":t<=(n.bits===32?8:4)?"Exponent":"Fraction"}function vg(n,t,{box:e,beam:i,hit:s,dial:r,ring:o,packet:a},l,c,h,f){let u=n.layers[t],{store:d}=u,{reference:m,packet:x,errors:g,d:p,binary:_,raw:y,name:v}=Fh(u,c,h),M={section:"Quantization",l:t,token:c,head:0},S=-1.95,w=2.68;e(-.04,.1,-.12,8.96,.27,1.94,Er),e(-.04,.173,.864,8.87,.032,.018,ys,!0);for(let D of[-3.78,-.1,1.7,3.86])i(xs(D,.08,-.54),xs(D*.4,1,-2.58),.21,Er,!1),i(xs(D,.08,-.39),xs(D*.4,1.13,-2.58),.04,ys);r(S,w,-.54,2.57,.68,Er),r(S,w,-.13,2.47,.31,dp),o(S,w,.039,2.416,.022,ys,!0),o(S,w,.049,2.33,.067,Er),o(S,w,.05,1.63,.064,$0),o(S,w,.055,1.108,.015,ys,!0);let E=d.bits===4?_:"0x"+y.toString(16).toUpperCase().padStart(d.bits/4,"0");l(v+" / "+d.precision,wa,S,w+.543,.084,1.74,.273),l(E,"#f0feff",S,w+.195,.091,1.978,.379),l(m[p].toFixed(5),ys,S,w-.181,.091,1.82,.242),l(x.values[p].toFixed(5),tc,S,w-.47,.091,1.72,.242),l("\u0394 "+g[p].toExponential(1),fp,S,w-.751,.091,1.451,.204);for(let D=0;D<64;D++){let z=Q0*D/64;e(S+2.324*Math.sin(z),w+2.324*Math.cos(z),.065,.017,D%8?.048:.12,.015,D%8?$0:ys,!0,-z)}for(let D=0;D<d.bits;D++){let z=Q0*D/d.bits,F=Math.sin(z),O=Math.cos(z),B=Math.min(.61,10.41/d.bits),X=S+1.93*F,rt=w+1.93*O,ot=Number(_[D]),tt=I7[Ta(d,D)],st=f===D,q=(ot?.447:.133)+(st?.29:0);e(X,rt,.051+q*.5,B,.624,q,st?$0:Er,!1,-z),e(X,rt,.054+q,B*.81,.486,.034,ot?tt:new it(tt).multiplyScalar(.075),!0,-z),e(S+2.21*F,w+2.21*O,q+.08,B*.94,.051,.028,st?"#ffffff":tt,!0,-z),(st||ot)&&a(xs(X,rt,.041),xs(X,rt,q+.16),tt,.68,D*.646,.34);let G=Q0*(.25-(D+.5)/d.bits);o(S,w,.073,1.55,.104,tt,!0,G+.021,G+Q0/d.bits-.021),st&&(o(S,w,.092,1.413,.05,"#ffffff",!0,G+.015,G+Q0/d.bits-.015),i(xs(S+F*1.06,w+O*1.06,.11),xs(X,rt,q+.197),.033,"#ffffff"));let $=Math.min(.66,11.3/d.bits);s(X,rt,$,$,{...M,key:{scalar:p,bit:D},caption:Ta(d,D)+" bit "+(d.bits-1-D)+" \xB7 "+ot},.05+q/2,q+.176)}let b=Math.max(.001,...m.map(Math.abs),...x.values.map(Math.abs)),T=n.cfg.attention==="MLA",A=T?1:2,C=d.width/A,R=Math.min(.91,4.21/C),P=D=>1.72+D*1.85+(T?.944:0),L=2.43;e(2.66,2.69,-.336,3.89,4.98,.811,dp);for(let D=0;D<A;D++){let z=P(D);e(z,L,.096,1.78,4.52,.17,Er),e(z,L,.209,1.66,4.38,.11,dp),l(T?"LATENT":D?"VALUE":"KEY",D?tc:ys,z,4.926,.22,1.73,.31);for(let F=0;F<C;F++){let O=D*C+F,B=O===p,X=L+((C-1)/2-F)*R,rt=B?.735:.422;if(e(z,X,(rt+.2)/2,1.65,R*.95,rt-.2,B?$0:Er),B){e(z,X+R*.432,rt+.034,1.64,.026,.044,wa,!0),e(z,X-R*.432,rt+.034,1.64,.026,.044,wa,!0);let st=xs(z-.82,X,rt+.13),q=xs(.73,X,rt+.13);i(st,q,.03,wa),a(st,q,wa,.64,0,.37)}[m[O],x.values[O]].forEach((st,q)=>{let G=.036+1.33*Math.abs(st)/b,$=X+(q?-.185:.185)*R;e(z-.749,$,rt+.057,.077,R*.249,.066,st<0?fp:$0,st<0),e(z-.642+G/2,$,rt+.056,G,R*.28,.091,q?tc:ys,!0)});let tt=(T?"Latent":D?"Value":"Key")+" "+(F+1);s(z,X,1.66,R,{...M,key:{scalar:O,bit:-1},caption:tt+" \xB7 "+m[O].toFixed(4)+" \u2192 "+x.values[O].toFixed(4)},(rt+.2)/2,rt+.012)}}for(let D of[.72,4.59])e(D,2.72,.204,.106,4.96,.68,Er),e(D,2.72,.55,.03,4.89,.026,ys,!0);l(d.stride+" B / TOKEN",tc,2.645,.216,.926,2.93,.231)}var Ks=(...n)=>new N(...n),Tu="#0d1c39",Eo="#243b61",pp="#060e22",Eu="#547597",ec="#5ed9ff",L7="#ce8aff",nc="#6cffd6",_g="#ffbe7a",bg=["#50f6e3","#66bcff","#c894ff","#ff84bd"];function Mg(n,t,{box:e,beam:i,packet:s,hit:r},o,a,l){let{cache:c,store:h}=n.layers[t],f=!!c[0].latent,u=f?1:n.groups,d=P=>Math.floor(P*u/4),m=P=>.65+(P-(u-1)*.5)*x,x=u===4?1.56:u===2?2.39:3.07,g=m(0)-x/2,p=m(u-1)+x/2,_=h.pageSize*h.pages.length,y=n.cfg.layout==="Paged",v=.101,M=Math.min(.648,(3.88-v*(h.pages.length-1))/_),S=M*_+(h.pages.length-1)*v,w=.47+(3.88-S)*.5,E=w+S,b=p-g+1.67,T=.65-.72,A=E+.33;e(T,(E+w)/2,-.71,b,S+.44,.35,Tu);for(let P of[-1,1]){let L=T+P*b*.5;e(L,E*.5,-.05,.156,E+.35,1.78,Eo),e(L,E*.5,.848,.041,E+.33,.027,ec,!0),e(L,.05,-.084,.47,.125,2.06,Eo),e(L,.08,.95,.36,.04,.028,ec,!0),i(Ks(L,1,-1),Ks(L*.31,1,-2.42),.105,Eo,!1),s(Ks(L,1,-1),Ks(L*.31,1,-2.42),ec)}for(let P of[w-.106,E+.14])e(T,P,-.02,b,.22,1.65,Eo),e(T,P,.812,b-.14,.024,.026,Eu,!0);for(let P=0;P<4;P++){let L=(P-1.5)*1.74+.38,D=bg[P],z=d(P),F=m(z),O=Ks(F,A-.04,.23),B=Ks(L,5.5,-.26);e(B.x,B.y,B.z,1.25,.55,.57,Eo),e(B.x,B.y-.223,B.z+.297,1.14,.036,.026,D,!0),o("HEAD "+(P+1),D,B.x,B.y,B.z+.29,1.17,.32);let X=l<0||P===l,rt=new it(D).multiplyScalar(X?.86:.29);O.x+=((P+.5)%(4/u)-2/u)*.14,i(O,B,.073,pp,!1);let ot=Ks(0,0,.046);O.add(ot),B.add(ot),i(O,B,.037,rt),X&&s(O,B,D,.52,.13*P),r(B.x,B.y,1.28,.55,{section:"KV cache",token:a,head:P,l:t,caption:"Head "+(P+1)+" \xB7 "+(f?"latent":"group "+(z+1))},B.z,.57)}let C=l<0?-1:d(l);for(let P=0;P<u;P++){let L=m(P),D=f?"LATENT \xB7 4":"K"+(P+1)+" / V"+(P+1);e(L,A,.24,x-.03,.53,.89,Tu),o(D,P===C?nc:ec,L,A,.699,x-.08,.28),e(L,A+.23,.695,x-.16,.035,.02,P===C?nc:Eu,!0)}for(let P=0;P<h.pages.length;P++){let L=h.pageSize*M,D=E-P*(L+v)-L*.5,z=bg[P];e(T,D,-.458,b-.06,L,.077,pp),y&&(e(T,D+L*.5+.022,.824,b-.14,.035,.032,z,!0),o("P"+(P+1),z,p+.55,D,.959,.47,.282),e(p+.498,D,.81,.73,.38,.27,Eo));for(let F=0;F<h.pageSize;F++){let O=P*h.pageSize+F,B=D+((h.pageSize-1)/2-F)*M,X=O<h.count,rt=(O+1).toString().padStart(2,"0")+"  "+(X?Array.from(n.tokens[O]).slice(0,12).join("")+(Array.from(n.tokens[O]).length>12?"\u2026":""):"FREE");o(rt,X?O===a?nc:"#bccfed":Eu,g-.72,B,.86,1.33,Math.min(.31,M*.93));for(let ot=0;ot<u;ot++){let tt=m(ot),st=O===a&&(C<0||C===ot),q=h.bits===32?1:h.bits===8?.72:.54,G=X?.62+(st?.26:0)+q*.076:.12;if(e(tt,B,G-q*.5,x-.052,M*.9,q,X?Eo:Tu),e(tt,B,G+.022,x-.133,M*.767,.041,pp),!X){e(tt,B,G+.055,x-.32,.026,.022,Eu);continue}let $=f?c[O].latent:[...c[O].K[ot],...c[O].V[ot]],gt=(x-.27)/($.length+(f?0:.53));if($.forEach((Mt,Ft)=>{let V=Ft-($.length-1)*.5,Xt=tt+(V+(f?0:Math.sign(V)*.265))*gt,bt=Math.abs(Math.tanh(Mt)),qt=new it(f?_g:Ft<4?ec:L7).multiplyScalar((st?1:.73)*(.133+bt));e(Xt,B,G+.069,gt*.755,M*.535,.079,qt,!0)}),st){for(let Mt of[-1,1])e(tt,B+M*Mt*.417,G+.092,x-.108,.023,.031,nc,!0);s(Ks(tt-x/2+.09,B-M*.417,G+.12),Ks(tt+x/2-.09,B-M*.417,G+.12),nc,.45,0,.44)}let dt="Token "+(O+1)+" \xB7 "+(f?"latent":"KV "+(ot+1))+" \xB7 "+h.stride+" B / token";r(tt,B,x-.026,M,{section:"KV cache",l:t,head:ot*(4/u),token:O,caption:dt+" \xB7 "+n.tokens[O]},G-q*.5,q+.23)}}}let R=n.cfg.attention+"   "+n.cfg.precision+"   "+h.count+"/"+_+"   "+h.bytes+" B";e(T,w-.31,.733,b-.19,.44,.294,Tu),o(R,_g,T,w-.306,.887,Math.min(4.4,b-.36),.334)}function Sg(n,t,e){if(!n.length)return[];let i=Math.ceil(n.length/3),s=-1/0,r,o,a,l;for(let c=1;c<=i;c++){let h=Math.floor(t/c),f=Math.floor(e/Math.ceil(i/c)),u=Math.max(5,Math.floor(.081*Math.min(h,f))),d=h-2*u,m=f-2*u;if(d<22||m<22)continue;let x=0;for(let g of n)x+=Math.log(Math.min(m/g.height,d/g.width));x>s&&(s=x,r=c,o=h,a=f,l=u)}if(!r)throw new Error("Label atlas is full");return n.map(({width:c,height:h},f)=>{let u=Math.floor(f/3),d=Math.min((o-2*l)/c,(a-2*l)/h);return{x:Math.floor(o*(u%r+.5)),y:Math.floor(a*(Math.floor(u/r)+.5)),width:c*d,height:h*d,channel:f%3,pad:l}})}function Au(n=1024){let t=document.createElement("canvas");t.width=1024,t.height=n;let e=t.getContext("2d"),i=document.createElement("canvas"),s=i.getContext("2d");i.width=i.height=1;let r=new jr(t);r.anisotropy=4;let o=new fe({uniforms:{letters:{value:r},pixelRatio:{value:new zt},base:{value:new it("#081422")}},vertexShader:`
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
    `}),a=[],l=[],c=[],h=[],f=null,u,d=new Map;function m(){c=[],a=[],l=[],h=[],d.clear()}function x(_,y,v,M,S,w,E,b="front"){_=String(_);let T=JSON.stringify([_,w,E]),A=d.get(T);A===void 0&&(d.set(T,A=c.length),c.push({text:_,width:w,height:E}));let C=new it(y);for(let[R,P]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let L=w*R/2,D=E*P/2;if(b==="up")a.push(v+L,M,S-D);else if(b==="summit"){let z=.515*L-.636*D,F=-.857*L-.382*D;a.push(v+z,M+.671*D,S+F)}else b==="ramp"?a.push(v-D,M+L*.5,S-L*Math.sqrt(.75)):b==="left"?a.push(v,M+D,S+L):a.push(v+L,M+D,S);l.push(C.r,C.g,C.b),h.push(A,R,P)}}function g(){e.globalCompositeOperation="source-over",e.fillStyle="#000",e.fillRect(0,0,t.width,t.height),e.globalCompositeOperation="lighter";let _=M=>2*Math.ceil(M/2),y=Math.max(1,...u.map(M=>_(M.width))),v=Math.max(1,...u.map(M=>_(M.height)));i.width<y&&(i.width=y),i.height<v&&(i.height=v),s.textAlign="center",s.textBaseline="middle";for(let[M,{x:S,y:w,width:E,height:b,channel:T}]of u.entries()){let A=_(E),C=_(b),{text:R}=c[M],P=Math.max(1,Math.floor(b*.76)),L=F=>{s.font="600 "+F+"px monospace";let O=s.measureText(R);return{w:Math.max(O.width,O.actualBoundingBoxLeft+O.actualBoundingBoxRight,1),h:Math.max(O.actualBoundingBoxAscent+O.actualBoundingBoxDescent,1),x:.5*(O.actualBoundingBoxLeft-O.actualBoundingBoxRight),y:.5*(O.actualBoundingBoxAscent-O.actualBoundingBoxDescent)}},D=P,z=L(D);for(;D>1&&(z.w>E*.95||z.h>b*.92);)D=Math.max(1,Math.min(D-1,Math.floor(D*Math.min(E*.95/z.w,b*.92/z.h)))),z=L(D);s.globalCompositeOperation="source-over",s.clearRect(0,0,A,C),s.fillStyle="#fff",s.fillText(R,A*.5+z.x,C*.5+z.y),s.globalCompositeOperation="source-in",s.fillStyle=["#ff0000","#00ff00","#0000ff"][T],s.fillRect(0,0,A,C),e.drawImage(i,0,0,A,C,S-A*.5,w-C*.5,A,C)}r.needsUpdate=!0}function p(){let _=JSON.stringify(c);_!==f&&(u=Sg(c,t.width,t.height),g(),f=_);let y=[],v=[],M=[];for(let b=0;b<h.length;b+=3){let{x:T,y:A,width:C,height:R,channel:P,pad:L}=u[h[b]];y.push((T+h[b+1]*C*.5)/t.width,1-(A-h[b+2]*R*.5)/t.height),v.push(h[b+1]*.5,h[b+2]*.5),M.push(+(P===0),+(P===1),+(P===2),L)}let S=new ye;S.setAttribute("position",new oe(a,3)),S.setAttribute("uv",new oe(y,2)),S.setAttribute("tile",new oe(M,4)),S.setAttribute("localFace",new oe(v,2)),S.setAttribute("ink",new oe(l,3));let w=new ve(S,o),E=new Ze;return w.onBeforeRender=b=>{b.getCurrentViewport(E),o.uniforms.pixelRatio.value.set(E.z/innerWidth,E.w/innerHeight)},w}return{begin:m,plaque:x,finish:p}}function mp(n,t){let e=n.routing[n.expert],i=n.downWeights[t],s=0,r=0,o=0;return{terms:i.map((l,c)=>{let h=l*n.product[c]*e;return h>0?s+=h:r+=h,o=Math.max(o,Math.abs(h)),h}),plus:s,minus:r,route:e,peak:o,net:n.down[t]}}function wg(n,t){let e=n.down.map((r,o)=>mp(n,o)),i=Math.max(1e-12,...e.flatMap(r=>[r.plus,-r.minus])),s=[];for(let[r,{terms:o,plus:a,minus:l}]of e.entries())for(let c of[-1,1]){let h=c>0?a:l;if(!h)continue;let f=c>0?Math.max(...o):Math.min(...o),u=o.indexOf(f),d=Math.abs(h)*2.54/i;s.push({channel:r,neuron:u,x:t+c*.527,y:.564+d*.5,z:(r-7.5)*.35,h:d,side:c,sum:h})}return s}var Ea=(...n)=>new N(...n),vs="#25345c",gp="#101e36",Tg="#a4bfe3",ic="#46f7d4",Zs=ji.map(([,,n])=>n);function Eg(n,t,{box:e,hit:i,beam:s,packet:r,cylinder:o},a,l,c,h){let f=n.layers[t].rows[l],u=Math.max(0,c),d=h<0?Vh(f,c):h,m=[];ji.forEach(([,_],y)=>{let v=(y-1.5)*1.71,M=Zs[y],S=y===3?u:d;e(v,.21,0,1.57,.44,6.25,vs),e(v,.38,0,1.47,.22,6.15,gp),e(v,.052,0,1.5,.04,6.3,M,!0);for(let w of[-1,1]){let E=v+w*.713;e(E,.45,0,.09,.22,6.08,vs),e(E,.564,0,.024,.014,6.06,M,!0);for(let b=0;b<16;b++)e(E,.565,(b-7.5)*.35,.084,.02,.024,b%4?M:Tg,!0)}e(v,.39,3.109,1.62,.63,.144,vs),a(_.toUpperCase(),M,v,.41,3.184,1.58,.4);for(let w of E2(f,y,S)){let{x:E,z:b,w:T,d:A,tip:C,base:R,active:P,strength:L,caption:D}=w,z=y===3?32+A:{neuron:A,index:u},F={section:"Feed-forward",l:t,head:0,token:l,key:z,caption:D};if(o(w,F),P){m.push(Ea(E,C,b)),e(E,C+.07,b,.112,.135,.125,M,!0),i(E,C+.07,.112,.135,F,b,.125);for(let O of[-1,1]){let B=E+O*(T+.017);e(B,R+.035,b,.042,.096,.285,M,!0)}}(P||L>.46)&&r(Ea(E-T,R,b),Ea(E-T,C,b),M,.32+.19*L,A*.614,.27)}});for(let _ of wg(f,1.5*1.71)){let{channel:y,neuron:v,x:M,y:S,z:w,h:E,sum:b,side:T}=_,A=T>0?ic:"#ff4777",C={neuron:v,index:y},R=(T>0?"Positive":"Negative")+" \xB7 C"+(y+1)+" \xB7 "+b.toFixed(4)+" \xB7 N"+(v+1);e(M,S,w,.116,E,.177,vs),e(M,S,w,.075,E,.19,new it(A).multiplyScalar(.66),!0),e(M,S+E*.5,w,.142,.045,.211,A,!0),i(M,S,.143,E+.05,{section:"Feed-forward",l:t,head:0,token:l,key:C,caption:R},w,.213)}let x=3.97;for(let _ of[-1,1]){let y=2.56*_;for(let v=0;v<4;v++){let M=(v-1.5)*.676,S=Zs[v];e(M,-1.16,y,.18,2.36,.2,vs),e(M,-1.16,y+_*.102,.033,2.36,.01,S,!0),e(M,-.22,y,.31,.45,.34,gp),e(M,-.439,y,.34,.046,.35,S,!0)}e(0,-.016,y,5.8,.14,.46,vs)}let g=m.map((_,y)=>{let v=Ea(_.x,x,_.z);s(_,v,.029,Zs[y]),y===0||y===1?r(_,v,Zs[y],.65,0):r(v,_,Zs[y],.65,-.65);let M={section:"Feed-forward",l:t,token:l,head:0,key:{neuron:d,index:u},caption:ji[y][1]+" "+((y===3?u:d)+1)+" \xB7 "+f[ji[y][0]][y===3?u:d].toFixed(4)};return e(v.x,v.y-.055,v.z,.246,.165,.221,vs),e(v.x,v.y-.027,v.z,.251,.067,.226,Zs[y],!0),e(v.x,v.y+.062,v.z,.117,.11,.12,"#ecfaff",!0),i(v.x,v.y,.264,.274,M,v.z,.24),v}),p=(_,y,v,M)=>{r(_,y,v,.6,-.34,.5,M);let S=new $r(_,_.clone().lerp(y,.5).add(Ea(0,M,0)),y),w=_;for(let E=1;E<=20;E++){let b=S.getPoint(E/20);s(w,b,.028,v),w=b}};p(g[0],g[2],Zs[0],1.55),p(g[1],g[2],Zs[1],.47),p(g[2],g[3],Zs[3],1.12),f.routing.length>1&&f.routing.forEach((y,v)=>{let M=(v-1.5)*1.72,S=-3.16,w=f.expert===v,E="E"+(v+1)+" "+(y*100).toFixed(1)+"%",b=w?ic:Tg;if(e(M,2.36,S,.056,4.04,.07,vs),e(M,4.48,S,1.61,1.25,.34,gp),e(M,4.48-.42,S+.18,1.45,.123,.06,vs),e(M-1.45*(1-y)/2,4.48-.42,S+.22,y*1.45,.12,.04,b,!0),e(M,4.48+.573,S,1.61,.044,.41,w?ic:vs,w),a(E,b,M,4.48+.11,S+.178,1.52,.41),w){let T=Ea(M,4.0200000000000005,S+.17);for(let A of[g[0],g[1]])s(T,A,.021,ic),r(T,A,ic,.62)}i(M,4.48,1.6,1.24,{section:"Feed-forward",l:t,token:l,head:0,caption:"Expert "+(v+1)+(w?" \xB7 routed":"")+" \xB7 "+(y*100).toFixed(2)+"%"},S,.42)})}var Aa="#25395b",Cg="#101d34",sc="#456180",Ao="#57f5cf",Cu="#ca9efe",Ag="#5edaff",D7="#ff8cba",rc=Math.PI*2,Ai=(...n)=>new N(...n);function k7(n){let t=[],e=[[],[]],i=[[],[]],s=[[],[]],r=[[],[]],o=[],a=[],l=new ge,c=new Pn,h=Ai(),f=Ai(),u=new le,d=Ai(0,0,1),m=new En;function x(E,b,T,A,C,R,P,L,D=!1,z=0){let F=Number(D);l.compose(Ai(b,T,A),z?.isQuaternion?z:c.setFromAxisAngle(d,z),Ai(C,R,P)),u.getNormalMatrix(l);let O=new it(L),B=E.attributes,X=E.index?.array,rt=e[F].length/3;for(let ot=0;ot<(X?.length??B.position.count);ot++)i[F].push(rt+(X?X[ot]:ot));for(let ot=0;ot<B.position.count;ot++)h.fromBufferAttribute(B.position,ot).applyMatrix4(l),D||f.fromBufferAttribute(B.normal,ot).applyNormalMatrix(u),e[F].push(h.x,h.y,h.z),D||r[F].push(f.x,f.y,f.z),s[F].push(O.r,O.g,O.b)}let g=(...E)=>x(m,...E),p=(E,b,T,A,C,R,P=!1,L=0,D=rc)=>{let z=Math.max(4,Math.ceil(84*(D-L)/rc)),F=new o0(A-C,A,z,1,L,D-L);x(F,E,b,T,1,1,1,R,P),F.dispose()},_=(E,b,T,A,C,R)=>{let P=new i0(A*.96,A,C,64);P.rotateX(Math.PI*.5),x(P,E,b,T,1,1,1,R),P.dispose()},y=Ai(0,1,0);function v(E,b,T,A,C=!0){let R=b.clone().sub(E),P=R.length();P<1e-5||g((E.x+b.x)/2,(E.y+b.y)/2,(E.z+b.z)/2,T,P,T,A,C,c.setFromUnitVectors(y,R.normalize()))}function M(E,b,T,A=.8,C=0,R=.48,P=0){a.push([...E.toArray(),P?8:7,P||R,A,C,...new it(T).toArray(),...b.toArray()])}function S(E,b,T,A=.31,C=0){let R=E.length-1,P=new it(T).toArray();for(let L=0;L<R;L++){let D=E[L],z=E[L+1];v(D,z,b,T),A&&a.push([...D.toArray(),9,R,A,C-L/R,...P,...z.toArray()])}}return{box:g,beam:v,strand:S,packet:M,packets:a,dial:_,ring:p,hit:(E,b,T,A,C,R=0,P=.7)=>o.push({box:new de().setFromCenterAndSize(Ai(E,b,R),Ai(T,A,P)),data:C}),zones:o,cylinder(E,b){t.push(E),o.push({cell:E,data:b})},finish(E,b){t.length&&E.add(au(t,n)),m.dispose(),e.forEach((T,A)=>{let C=new ye;C.setAttribute("position",new oe(T,3)),C.setAttribute("color",new oe(s[A],3)),C.setIndex(i[A]),r[A].length&&C.setAttribute("normal",new oe(r[A],3)),E.add(new ve(C,b[A]))})}}}function F7(n,{box:t,dial:e,ring:i,hit:s},r){let o=n.tokens.length;n.tokens.forEach((a,l)=>{let{x:c,y:h,r:f,pitch:u}=N0(o,l),d=n.cfg.position==="RoPE"?Ao:n.cfg.position==="None"?sc:Ag;t(c,h*.5,-.07,.094,h,.13,Aa),t(c+.03,h*.5,.008,.025,h,.022,d,!0),e(c,h,.01,f,.18,Cg),i(c,h,.105,f*.96,f*.095,Aa),i(c,h,.115,f*.932,.019,d,!0),i(c,h,.119,f*.825,.016,sc,!0);for(let p=0;p<24;p++){let _=p*rc/24,y=f*.777;t(c+y*Math.cos(_),h+y*Math.sin(_),.123,f*(p%6?.043:.128),.012,.012,p%6?sc:Ag,!0,_)}if(n.cfg.position!=="Sinusoidal"){let p=n.cfg.position==="RoPE";hi(4,l).forEach((y,v)=>{let M=p?y:0,S=p?v?Cu:Ao:sc,w=Nf(f,v);i(c,h,.133+v*.04,w,.016,sc),M!==0&&i(c,h,.14+v*.04,w,.025,S,!0,0,M%rc);let E=w*Math.cos(M),b=w*Math.sin(M);t(c+E/2,h+b/2,.157+v*.04,w,.021,.018,S,!0,M),i(c+E,h+b,.173+v*.04,.048,.047,S,!0)})}else n.offsets[l].forEach((p,_)=>{let y=_*rc/16,v=Uf(f,p);t(c+Math.cos(y)*v/2,h+Math.sin(y)*v/2,.16,v,.032,.02,p<0?D7:Ao,!0,y)});e(c,h,.22,.037,.07,Aa);let x=Array.from(a).slice(0,14).join("");r(l+1+" / "+x,d,c,h-f-.123,.129,u*.94,.21);let g=n.cfg.position==="RoPE"?" \xB7 "+hi(4,l).join(" / ")+" rad":" \xB7 "+n.cfg.position;s(c,h-.109,u*.94,f*2+.25,{section:"Position",l:0,token:l,head:0,caption:a+g})})}function N7(n,t,{box:e,hit:i},s,r,o,a){let{input:l,stat:c,site:h}=ds(n,t,r,a),u=1.44/Math.max(1,...l.map(Math.abs),...c.output.map(Math.abs));e(0,1.88,-.095,6.9,3.72,.25,Cg);for(let m=0;m<9;m++)e(0,1.87+.36*(m-4),.04,6.57,.01,.012,m===4?"#929aba":"#26314d",!0);for(let m=0;m<16;m++){let x=(m-7.5)*.403;m===o&&(e(x,1.87,.061,.39,3.07,.018,"#283148",!0),e(x,.29,.129,.39,.045,.03,"#ffcc80",!0));for(let[g,p]of[l[m],c.output[m]].entries()){let _=u*p,y=x+(g?.077:-.077),v=g?Ao:Cu;e(y,1.87+_/2,.112,.127,Math.max(.016,Math.abs(_)),.127,Aa),e(y,1.87+_/2,.185,.092,Math.max(.015,Math.abs(_)),.013,new it(v).multiplyScalar(.61),!0),e(y,1.87+_,.16,.14,.026,.135,v,!0)}i(x,1.87,.395,3.45,{section:"Normalization",l:t,token:r,head:0,key:{channel:m,site:h},caption:"Channel "+(m+1)+" \xB7 "+l[m].toFixed(3)+" \u2192 "+c.output[m].toFixed(3)},.16,.127)}for(let m of[-1,1])e(m*3.44,1.87,0,.12,3.88,.41,Aa),e(m*3.44,1.87,.211,.034,3.84,.022,Ao,!0),e(0,1.87+m*1.86,0,6.88,.117,.44,Aa);s("INPUT",Cu,-2.37,.159,.165,1.46,.17),s(o<0?"16 CHANNELS":"CHANNEL "+(o+1),"#ffd494",0,.159,.165,2.45,.17),s("OUTPUT",Ao,2.37,.159,.165,1.46,.17);let d=n.cfg.norm==="LayerNorm";d&&e(0,1.87+c.mean*u,.27,6.4,.023,.03,"#ffbd60",!0),s(["SELF","MLP","CROSS"][h],Cu,-2.47,3.52,.17,1.06,.23),s(n.cfg.norm,Ao,-.75,3.52,.17,1.76,.23),s("T"+(r+1)+" \xB7 "+(d?"MEAN "+c.mean.toFixed(3):"RMS "+c.rms.toFixed(3)),"#ffcc79",1.85,3.52,.17,2.34,.23)}function Rg(n,t,e,i,s,r,o){let a=[new c0({metalness:.56,roughness:.415,vertexColors:!0}),new rs({vertexColors:!0})],l=null,c=null,h={query:-1,h:0,key:-1},f,u,d=[],m,x=0,g=0,p=0,_,y=-1,v=-1,M=-1;function S(){u&&(l=c=null,n.remove(u),t.packets(),u.traverse(C=>C.geometry?.dispose()),u=null,d=[])}function w(C){p=C,u.userData.instrument===4?(u.position.y=.62+s.getComponent(g),u.scale.set(1,Math.max(1e-4,C),1),u.visible=C>.012):u.scale.setScalar(Math.max(1e-4,C)),e.set(u.position.x,C,u.userData.instrument),t.refresh()}function E(){if(S(),![1,2,3,4,5,6,7,9,10,11,12,13,14].includes(x))return;if((x===11||x===12)&&!m.encoder){x=0,_=null,e.set(0,0,0);return}u=new Vi,u.userData.instrument=x,u.userData.narrow=innerWidth/innerHeight<.76,u.rotation.y=x>=4?0:-Math.PI/2,x===14?(u.rotation.y=-Math.PI/2,u.position.set(E0(g),T0,0)):x===13?(u.rotation.y=-Math.PI/2,u.position.set(ui,ga,0),u.add(o.build(m,!0))):x>=11?(u.position.set(-7.94+7*g,8.35,x===11?-11:-5.77),u.rotation.y=-Math.PI/2):x===1?u.position.set(-13,uu,0):x===4?u.position.set(-7.97+g*7,3.74,0):x===6?u.position.set(-7.9+7*g,-3.45,7.63):x===9?u.position.set(2.65,-3.75,7.45):x===10?u.position.set(-3.5+7*g,-3.75,7.45):x===5?u.position.set(-8+7*g,-3.75,7.45):u.position.set(x===2?k0:(x===7?-4.7:-9.6)+g*7,x===7?5.86:x===2?F0:co,0);let C=k7(r);if(f??=Au(512),f.begin(),x===14)l=ig(m,g,C,f.plaque,i);else if(x===13)M2(m,C,f.plaque);else if(x>=11)lg(m,g,C,f.plaque,h.query,h.h,h.key,x===12);else if(x===4)gg(m,g,C,f.plaque,i);else if(x===2)F7(m,C,f.plaque);else{let R={1:ug,3:N7,5:Mg,6:xg,7:Eg,9:yg,10:vg}[x],P=m.tokens[y]?y:m.tokens.length-1;x===3&&(c=w3(m,g,P,M)),R(m,g,C,f.plaque,P,v,M)}C.finish(u,a),C.packets.length&&t.packets(C.packets,u),u.add(f.finish()),n.add(u),d=C.zones,w(p)}function b(C,R=0,P=!1){[1,2,3,4,5,6,7,9,10,11,12,13,14].includes(C)||(C=0);let L=innerWidth/innerHeight<.76,D=x!==C||g!==R||(C===4||C>=11)&&u?.userData.narrow!==L;if(!C&&!u)return;x=C,C&&(g=R),C&&D&&(p=0,E());let z=C?1:0;P||matchMedia("(prefers-reduced-motion: reduce)").matches?(_=null,w(z),C||S()):_={from:p,to:z,start:performance.now()}}function T(C){if(!_)return!1;let R=_.from!==_.to,P=Se.smoothstep(C-_.start,0,u.userData.instrument===4?1100:860);return w(Se.lerp(_.from,_.to,P)),P>=1&&(_=null,x||S()),R}function A(C){if(!x||!u||p<.25)return;u.updateMatrixWorld();let R=C.clone().applyMatrix4(u.matrixWorld.clone().invert()),P=Ai(),L=null,D=1/0;for(let z of d){if(z.resolve){let O=z.resolve(R);if(!O)return;let B=new de(Ai(-3.645,-3.645,-.47),Ai(3.645,3.645,.67));return{...O,dial:!0,box:B.applyMatrix4(u.matrixWorld)}}let F=z.cell?xa(z.cell,R):R.intersectBox(z.box,P)?P.distanceTo(R.origin):1/0;F<D&&(L=x===2?{...z.data,dial:!0,box:z.box.clone().applyMatrix4(u.matrixWorld)}:z.data,D=F)}return L}return{set:b,animate:T,pick:A,subject(){if(!x||!u)return;let C=[];for(let{geometry:R}of u.children){if(!R?.attributes.position.count)continue;R.boundingBox||R.computeBoundingBox();let{min:P,max:L}=R.boundingBox;for(let D of[P.x,L.x])for(let z of[P.y,L.y])for(let F of[P.z,L.z])C.push(Ai(D,z,F).applyQuaternion(u.quaternion).add(u.position))}return C},delay(C){_&&(_.start+=C)},source(C,R,P){C===h.query&&R===h.h&&P===h.key||(h={query:C,h:R,key:P},x>=11&&E())},previewScore(C){l&&(l.preview=C)},raisedGate:()=>x===3?c:null,score:()=>x===14?l:null,edge(){(x===4||x===14)&&E()},channel(C=-1,R=-1,P=-1){y===C&&v===R&&M===P||(M=P,y=C,v=R,(x===1||x>=3&&x!==4&&x<11)&&E())},load(C){m=C,x&&E()}}}function Pg(n,t,e){let i=n.index.setUsage(Gn),s=i.array.slice(),r=i.array;return(o,a)=>{let l=0;for(let c of t){let{bounds:h,offset:f,plane:u}=c;if(!o.intersectsBox(h))continue;let{min:d,max:m}=h;for(let x=0;x<3;x++){if(u>=0&&x!==u)continue;let g=x===0?"x":x===1?"y":"z",p=f+(u<0?x*12:0),_=a[g]>m[g]?p:a[g]<d[g]?p+6:-1;if(Math.min(Math.abs(a[g]-d[g]),Math.abs(a[g]-m[g]))<.085){for(let y=0;y<12;y++)r[l++]=s[p+y];continue}if(!(_<0))for(let y=0;y<6;y++)r[l++]=s[_+y]}}e&&(l=e(o,a,r,l)),n.setDrawRange(0,l),l&&(i.clearUpdateRanges(),i.addUpdateRange(0,l),i.needsUpdate=!0)}}function Ig(n,t,e,i,s){let r=n.index.setUsage(Gn),o=r.array.slice();r.array=o;let a=new de;return(l,c,h)=>{s.value=h;let f=l.planes[5],u=f.normal,d=0;for(let m of t){if(!i(m.data))continue;if(a.copy(m.bounds),m.bank>=0){let g=e.getComponent(m.bank);a.max.y+=g,m.data?.stem||(a.min.y+=g)}if(!l.intersectsBox(a))continue;let x=m.range;if(m.options.length){let{min:g,max:p}=a,_=f.constant+u.x*(u.x>0?g.x:p.x)+u.y*(u.y>0?g.y:p.y)+u.z*(u.z>0?g.z:p.z);for(let y of m.options){if(y.limit>_*h)break;x=y.indices}}o.set(x,d),d+=x.length}n.setDrawRange(0,d),d&&(r.clearUpdateRanges(),r.addUpdateRange(0,d),r.needsUpdate=!0)}}function Lg(n,{V:t,box:e,led:i,base:s,arch:r,glow:o,path:a,plaque:l,seed:c,zone:h,facadeGlass:f}){let u="#ffb44a",d="#ffdb83",m="#191e34",{ranking:x}=n;s(14.04,4.45,u),r(11.98,u);let g=jh;x.forEach(({token:p,p:_},y)=>{let v=Ki(y,x.length),{height:M,x:S,z:w}=ps(y,x,n.heightScale),E=g+M,b=_/x[0].p,T=new it(d).multiplyScalar(.55+.45*Math.sqrt(b));h("Output",2,S,(E-2.5)/2,w,.85,E+3.24,1.06,0,n.tokens.length-1,p+" \xB7 "+(_>0&&_<5e-5?"<0.01":(_*100).toFixed(2))+"%",y);let A=new it(u).multiplyScalar(.58);e(S,-2.645,w,.83,.43,1.075,m),i(S,-2.46,w,.89,.026,1.085,A),e(S,-2.405,w,.806,.07,.982,"#45516e"),M>1e-4&&e(S,g+M/2,w,.702,M,.89,new it(b,y/19,0),f);for(let C of[-1,1])i(S+.425,-2.63,w+C*.36,.01,.125,.035,T),i(S+C*.35,E+.068,w,.023,.035,.884,T);e(S,E+.038,w,.79,.079,1.01,"#574857"),e(S,E+.092,w,.724,.067,.909,"#141c30"),i(S,E+.087,w,.748,.016,.967,T),l(p,"#fff0d1",S+.037,E+.249,w+.011,.98,.34,"summit"),o(S,E+.16,w,y<3?1.82:.58,u),c(S+.375,g,w,2,M,.28+.11*b,d),a(C=>Jh({x:S,z:w},v,C,t()),8,.013+.033*b,T)})}function Dg(n){let t=new zt(-1,-1),e=new fe({side:Qn,uniforms:{selection:{value:n},activeTile:{value:t}},vertexShader:`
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
      }`}),i;function s(o,a=!1){let l=[],c=[],h=[],f=[];i=o.layers.map(d=>d.rows),a||i.forEach((d,m)=>{let x=1.47/d.length;d.forEach(({heads:g},p)=>g[0].weights.forEach((_,y)=>{let v=-9.6+7*m+1.84+x*(y-(d.length-1)/2),M=2.01-x*(p-(d.length-1)/2),S=l.length/3;for(let[w,E]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.push(v+w*.405*x,M+E*.405*x,3.55),c.push(p,y,m),h.push(...g.map(b=>b.weights[y]));f.push(S,S+1,S+2,S,S+2,S+3)}))});for(let{rank:d,d:m,value:x,y:g,z:p,fraction:_,threshold:y}of Yh(o)){let v=l.length/3;for(let[M,S]of[[-1,-1],[1,-1],[1,1],[-1,1]])a?l.push(p+M*.132,g+S*.132,.061):l.push(ui,g+S*.132,p+M*.132),c.push(m,d,-1),h.push(Math.sign(x)*_,y,M,S);f.push(v,v+1,v+2,v,v+2,v+3)}let u=new ye;for(let[d,m,x]of[["position",l,3],["cell",c,3],["weights",h,4]])u.setAttribute(d,new oe(m,x));return u.setIndex(f),new ve(u,e)}function r(o,a){let l=i[o],c=Math.floor((n.x-1)/4)===o?(n.x-1)%4:0,h=m=>Math.max(0,Math.min(l.length-1,Math.floor((.5+m/1.47)*l.length))),f=h(a.x-(-9.6+7*o+1.84)),u=h(2.01-a.y),d=l[u].heads[c].weights[f];return{section:"Attention",l:o,head:c,token:u,key:f,caption:"Q"+(u+1)+" \u2192 K"+(f+1)+" \xB7 "+(d?(d*100).toFixed(2)+"%":"Masked")}}return{build:s,cellAt:r,mark:(o,a)=>t.set(o,a)}}var Ru=[.0025,.005,.0075,.01,.015,.02,.03,.04,.06,.08],U7=Ru.map(n=>n*n);function kg(n,t,e,i,s){if(e-t<2)return[];let r=new Uint8Array(e-t),o=n[t].clone(),a=o.clone(),l=0;function c(u,d,m){a.subVectors(n[u],d);let x=m>0?Math.max(0,Math.min(1,a.dot(o)/m)):0;return a.addScaledVector(o,-x)}function h(u,d,m){if(d-u<=1)return;let x=n[u],g=o.subVectors(n[d],x).lengthSq(),p=-1,_;for(let v=u+1;v<d;v++){let M=c(v,x,g).lengthSq();M>p&&(p=M,_=v)}let y=0;for(;y<m&&p>U7[y];)y++;r[_-t]=y,l|=1<<y,h(u,_,y),h(_,d,y)}h(t,e,Ru.length);let f=[];for(let u=0;u<Ru.length;u++){if(!(l&1<<u))continue;let d=Ru[u],m=[],x=t;for(let g=t+1;g<=e;g++){if(g<e&&r[g-t]<=u)continue;let p=i+2*x,_=i+2*g;if(m.push(p,p+1,_,_,p+1,_+1),g>x+1){let y=n[x],v=o.subVectors(n[g],y).lengthSq();for(let M=x+1;M<g;M++)r[M-t]===u&&s(M,c(M,y,v),d)}x=g}f.push({limit:d,indices:new Uint32Array(m)})}return f}function Fg(n,t,e,i){let s={value:0},r=new fe({defines:i?{CURVE_DETAIL:1}:{},side:Qn,uniforms:{rowScope:e,tolerance:s,selection:{value:n},rise:{value:t}},vertexShader:`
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
      }`}),o=[],a=[],l=[],c=[],h=[],f=[],u=[];function d(w){if(!w)return!0;let{l:E,head:b,token:T,stem:A}=w,C=Math.floor((n.x-1)/4)===E;if(C&&n.x!==E*4+b+1)return!1;if(A)return!0;let R=C&&n.y>=0?n.y:e.value;return R<0||T===R}let m=[],x=[],g=new N;function p(w,E,b,T,A=null,C=null){let R=Array.from({length:E+1},(B,X)=>w(X/E));if(C){let B=new de().setFromPoints(R).expandByScalar(1.4);a.push({points:R,width:b,bounds:B,bridge:C})}let P=new it(T),L=l.length/3,D=(B,X,rt)=>{let ot=(L+2*B)*4;for(let tt of[ot,ot+4])x[tt]=X.x,x[tt+1]=X.y,x[tt+2]=X.z,x[tt+3]=rt};if(i)for(let B=0;B<R.length;B++)x.push(0,0,0,0,0,0,0,0);let z=E>=64?12:E>=20?10:E,F=u.length;for(let B=0;B<E;B+=z){let X=Math.min(E,B+z);m.push({options:i?kg(R,B,X,L,D):[],bounds:new de().setFromPoints(R.slice(B,X+1)).expandByScalar(.18),bank:A?.l??-1,data:A,offset:F+B*6,count:(X-B)*6})}let O=A?A.l*4+A.head+1:0;A&&!A.stem&&o.push({data:A,points:R,width:b,id:O});for(let B=0;B<=E;B++){let X=l.length/3,rt=R[B];g.subVectors(R[Math.min(B+1,E)],R[Math.max(0,B-1)]).normalize();for(let ot of[-1,1])l.push(rt.x,rt.y,rt.z),c.push(g.x,g.y,g.z),f.push(b*ot,A?.stem?-O:O,A?.token??-1,A?.stem?B/E:A?.key??-1),h.push(P.r,P.g,P.b);B&&u.push(X-2,X-1,X,X,X-1,X+1)}}function _(w){let E=new ye;for(let[b,T,A]of[["position",l,3],["axis",c,3],["hue",h,3],["edge",f,4]])E.setAttribute(b,new oe(T,A));if(E.setIndex(u),w){for(let b of m)b.range=E.index.array.subarray(b.offset,b.offset+b.count);E.setAttribute("chord",new oe(x,4)),w.push(Ig(E,m,t,d,s))}return m=[],x=[],E.computeBoundingSphere(),E.boundingSphere.radius+=4,l=[],c=[],h=[],f=[],u=[],new ve(E,r)}let y=new N,v=new N;function M(w,E,b,T,A){let C=null;for(let{points:R,width:P,id:L,data:D}of o)if(!(D.l!==A||!d(D)))for(let z=1;z<R.length;z++){let F=w.distanceSqToSegment(R[z-1],R[z],y),O=v.subVectors(y,w.origin).dot(w.direction);O>E&&O<b&&O<T&&F<(P*.55+O*3.2/innerHeight)**2&&(C={...D,d:O},T=O)}return C}function S(w,E,b,T){let A=null,C=1/0,R=null;for(let{points:P,bounds:L,width:D,bridge:z}of a)if(w.intersectsBox(L)){if(z.peak){let F=.025281-w.distanceSqToPoint(z.peak);if(F>=0){let O=v.subVectors(z.peak,w.origin).dot(w.direction)-Math.sqrt(F);O>=E&&O<b&&O<T&&(R=z,T=O)}}if(!R)for(let F=1;F<P.length;F++){let O=w.distanceSqToSegment(P[F-1],P[F],y),B=v.subVectors(y,w.origin).dot(w.direction);if(B<E||B>b||B>T+.05)continue;let X=D*.5+B*2.1/innerHeight;if(O>X*X)continue;let rt=O/(B*B);rt>=C||(A=z.segments?z.segments[F]:z,C=rt)}}return R??A}return{crossHit:S,visible:d,begin(){o=[],a=[]},path:p,finish:_,intersect:M,line(w,E,b,T){p(A=>A===0?w:E,1,b,T)}}}var ac=n=>Math.min(.713,4.05/n),cc=(n,t)=>-11+(n-(t-1)/2)*Math.min(.86,5/t),lc=2.399;function Ng({encoder:n,tokens:t}){let e=n.tokens.length,i=Wh(n,s=>cc(s,e),lc,ac(e));return i.forEach(({cells:s},r)=>{for(let o of s)o.caption="Source "+(r+1)+" \xB7 "+o.caption,o.section="Source input",o.key={query:r,channel:o.d},o.token=t.length-1}),i}var yp=new it("#ffc066"),z7=new it("#ff507d"),js=11.3,Ri=7.011,Ci=.857,Ca=1.056,vp=.308,hc=n=>6.425-vp*n,Js=(...n)=>new N(...n),Pu=(n,...t)=>new de().setFromCenterAndSize(n,Js(...t)),xp=[[-1,-1],[1,-1],[1,1],[-1,1]];function Ug({encoder:n,tokens:t}){let e=n.tokens.length,i=ac(e),s=Math.max(...n.context.flat().map(Math.abs),1e-10);return n.context.map((r,o)=>{let a=cc(o,e),l=n.tokens[o],c=t.length-1,h="Memory "+(o+1)+" \xB7 "+l,f={section:"Cross-attention",head:0,l:0,token:c,caption:h,key:{query:c,key:o}},u=r.map((p,_)=>{let y=js+(Math.floor(_/4)-1.5)*.381,v=(_%4-1.5)*.213*i,M=Js(y,Ri,a+v);return{...f,p:M,value:p,d:_,energy:Math.abs(p)/s,tint:p<0?z7:yp,box:Pu(M,.377,.01,.211*i),caption:h+" \xB7 C"+(_+1)+" \xB7 "+p.toFixed(5),key:{...f.key,channel:_}}}),d=[-1,1].map(p=>u.map(_=>({..._,box:Pu(Js(js,hc(_.d),a+p*.5*i),1.42,vp,.008)}))),m=Pu(Js(js,.5*(Ca+Ri),a),2*Ci,Ri-Ca,i);function x(p){let _=p.x-js,y=(p.z-a)/i;if(p.y>=Ri-1e-5){let v=Math.floor(_/.381+2),M=Math.floor(y/.213+2);if(v>=0&&v<4&&M>=0&&M<4)return u[4*v+M]}if(Math.abs(y)>.4999&&Math.abs(_)<.71){let v=Math.round((hc(0)-p.y)/vp);if(v>=0&&v<16)return d[y>0?1:0][v]}return f}let g={box:Pu(Js(js,Ri,a),2*Ci,1e-5,Math.min(.86,5/e)),resolve:x,caption:h};return{z:a,depth:i,cells:u,box:m,rim:g,resolve:x,caption:h}})}function zg({cells:n,z:t,depth:e},i){let s=js,r=e*.5-.008,o=Math.min(.094,r*.48),a=[[Ci,r-o],[Ci-o,r],[-Ci+o,r],[-Ci,r-o],[-Ci,-r+o],[-Ci+o,-r],[Ci-o,-r],[Ci,-r+o]];for(let l=0;l<8;l++){let c=a[l],h=a[(l+1)%8],f=[[c,Ca],[c,Ri-.008],[h,Ri-.008],[h,Ca]],u=Math.hypot(c[0]-h[0],c[1]-h[1]);i(f.map(([[d,m],x])=>Js(s+d,x,t+m)),f.map(([d,m])=>[d===c?0:u,m,u,9]),yp)}for(let l of[Ca,Ri-.008]){let c=l===Ca?a:a.slice().reverse();i(c.map(([h,f])=>Js(s+h,l,t+f)),c.map(([h,f])=>[f,h,r,6]),yp)}for(let l of n){let c=xp.map(([h,f])=>[h,f,l.energy,7]);i(xp.map(([h,f])=>Js(l.p.x+.18*h,Ri,l.p.z-.1*e*f)),c,l.tint);for(let h of[-1,1])i(xp.map(([f,u])=>Js(s+h*.71*f,hc(l.d)+.154*u,t+h*e*.5)),c,l.tint)}}var _p=n=>n.reduce((t,e,i)=>Math.abs(e)>Math.abs(n[t])?i:t,0),Ar=(n,t)=>-9.6+n*7+3.655+t*.424;function Og(n,t,e){let i=[],r=n.downWeights.map(c=>c.map((h,f)=>h*n.product[f]*n.routing[n.expert])),o=r.map(_p),a=_p(r.map((c,h)=>c[o[h]])),l=o[a];for(let c of[2,3]){let h=c===3,f=h?n.down:n.product,u=Math.max(...f.map(Math.abs),1e-10);f.forEach((d,m)=>{let x=Ar(t,h?4:m%4),g=-11+(h?m-7.5:Math.floor(m/4)-3.5)*(h?.326:.652),p=1.524,_=Math.abs(d)/u,y=.52+2.25*_,v={query:e,neuron:h?o[m]:m,index:h?m:_p(r.map(M=>M[m]))};i.push({l:t,b:c,d:m,x,y:p+y*.5,z:g,base:p,h:y,tip:p+y,side:1,w:.194,depth:h?.151:.284,strength:_,value:d,key:v,tint:h?"#ffae66":"#46efc1",active:m===(h?a:l),caption:"Source "+(e+1)+(h?" \xB7 Down ":" \xB7 SiLU \xD7 Up ")+(m+1)+" \xB7 "+d.toFixed(4)})})}return i}var Cr=(...n)=>new N(...n),Bg=n=>Cr(n.x,n.tip,n.z),Iu=n=>Cr(n.x,4.58,n.z);function bp(n,t){return fi(Iu(n),Iu(t),.195)}var Mp=n=>.15+1.29*n;function Vg(n,t,e){let i=[],[s,r]=e.filter(l=>l.active),o=n.routing.length>1;if(o){let l=n.expert,c=Ar(t,l),h=n.routing[l];i.push(ti({b:4,d:l,active:!0,tint:"#ffc066"},h,fi(Cr(c,1.433+Mp(h),-8.12),Cr(c,1.433,-8.12)),0,.12,3))}for(let l of e){let{x:c,z:h,base:f,tip:u,d}=l,m=l.b===2,x=h+.974*l.depth,g=Cr(c,f+.28,x);if(m)for(let _ of[0,1]){let y=c+(_?1:-1)*.159,v=Cr(y,f+.025,h+.245),M=Cr(y,f+.188,h+.245),[S,,w]=ji[_],E=n[S][d],b={b:_,tint:w,d,active:l.active};i.push(ti(b,E,fi(v,M),o?.12:0,.225)),i.push(ti(b,_?E:E/(1+Math.exp(-E)),fi(M,g,0,.039),.225,.367,4))}let p=(_,y=Cr())=>{let v=(m?_:1-_)*1.25;return y.set(c,g.y+(u-g.y)*Math.min(1,v),h+(x-h)*Math.min(1,5-4*v))};i.push(ti(l,l.value,p,m?.367:.836,m?.555:1))}let a=s.value*n.downWeights[r.d][s.d]*n.routing[n.expert];return i.push(ti(s,s.value,fi(Bg(s),Iu(s)),.555,.613,1)),i.push(ti(s,a,bp(s,r),.613,.78,2)),i.push(ti(r,r.value,fi(Iu(r),Bg(r)),.78,.836,1)),i}var uc="#223958",Du="#294966",Ra="#0a172c",Dn="#46f7dd",Hg="#8ccaff",mi="#ffc066",Qi=(n,t)=>new it(n).multiplyScalar(t),O7=(n,t)=>Qi(t,.12+.78*Math.abs(Math.tanh(n))),Sp=n=>n.indexOf(Math.max(...n));function Gg(n,{V:t,chambers:e,boxes:i,sourcePipes:s,frames:r,orb:o,glass:a,box:l,led:c,glow:h,line:f,path:u,plaque:d,zone:m,seed:x,register:g,colors:p}){let _=[],{encoder:y}=n,v=y.tokens.length,M=R=>cc(R,v),S=ac(v),w=n.tokens.length-1,E=(R,P,L,D)=>f(t(...R),t(...P),L,D);function b(R,P,L){l(R,.58,-11,P,.51,6.85,Ra),l(R,.91,-11,P-.24,.175,6.656,uc),l(R,.254,-11,P-.48,.168,6.285,Du);for(let D of[-1,1]){let z=-11+3.44*D;c(R,.423,z,P-.054,.044,.048,Qi(L,.54)),c(R,.844,z-.107*D,P-.26,.028,.048,L);for(let F of[-1,1]){let O=R+P*.351*F,B=-11+2.663*D;l(O,-2.04,B,P*.19,4.5,.963,Ra),l(O,-.352,B,P*.233,.854,1.3,uc),l(O,-4.089,B,P*.25,.634,1.4,Du),c(O,-.716,B,P*.241,.052,1.32,Qi(L,.4)),c(O,-3.899,B,P*.253,.062,1.41,Qi(L,.4));for(let X of[-1,1])c(O+X*P*.062,-2.372,B+D*.49,.033,2.28,.025,Qi(L,.26))}for(let F=0;F<4;F++)c(R+(F-1.5)*P*.2,1.009,z-D*.35,P*.165,.019,.063,Qi(L,.42))}}function T(R,P){r.add(R,P,mo.y,mo.z,mo.scale),l(R,3.602,-11,.032,4.96,5.9,P,a);for(let L of[-1,1])h(R,5.93,-11+L*2.78,1.63,P)}b(-12.847,3.64,Dn),b(11.31,2.405,mi),T(-10.696,Dn),T(10.18,mi);let A=Ng(n),C=Ug(n);for(let R=0;R<v;R++){let P=M(R),L=y.tokens[R],D=Array.from(L).slice(0,14).join("");Xh(A[R],r.facet),i.push(A[R]),d(D,Dn,-13,lc+.728,P,2.2,S-.121,"up"),h(-13,lc+.878,P,1.49,Dn,M(1)-M(0),v),zg(C[R],r.facet),i.push(C[R].rim,C[R]),l(-13,1.467,P,2.834,.27,S,uc),c(-13,1.63,P,2.722,.035,.65*S,Qi(Dn,.62)),h(11.3,7.022,P,1.091,mi,M(1)-M(0),v);let z=[t(-12.579,3.068,P)];for(let F=0;F<3;F++){let O=-9.6+7*F;z.push(t(O+3.3,3.068,P),t(O+3.397,1.278,P),t(O+5.609,1.278,P),t(O+5.73,3.068,P))}z.push(t(10.421,3.068,P));for(let F=1;F<z.length;F++)f(z[F-1],z[F],.034,Dn);for(let F=0;F<9;F++)x(0,3.098,P,-4,0,.119+.006*F,F%2?Dn:Hg);m("Encoder",0,-13,lc,P,2.738,1.458,S,0,w,"Source "+(R+1)+" \xB7 "+L,-1,{query:R,key:Sp(y.layers[0].rows[R].heads[0].weights)})}d("SOURCE",Dn,-12.844,.631,-7.56,2.92,.348),d("MEMORY",mi,11.31,.631,-7.56,2.116,.339);for(let R of[-1,1])for(let P=0;P<3;P++){let L=3.266+P*.126,D=P===1?"#d1fff4":Dn;u(z=>t(-10.2+21*z,L+.11*Math.sin(12*Math.PI*z),-11+R*(2.67+.81*Math.sin(6*Math.PI*z)**2)),144,P===1?.052:.031,D);for(let z=0;z<11;z++)x(0,L,R,-3,0,.123+P*.011,D)}return y.layers.forEach(({rows:R},P)=>{let L=-9.6+7*P;b(L+2.91,6.7,Dn),T(L,Dn),T(L+mo.mlp,Hg),_[P]=ru(n,P,r.facet,i,!0),d("ENCODER 0"+(P+1),Dn,L+2.91,.63,-7.56,3.8,.358);let D=R.at(-1);l(L+1.58,2.495,-11,2.666,.639,5.92,Ra),l(L+1.58,2.164,-11,2.79,.136,6.026,uc),c(L+1.58,2.064,-11,2.74,.052,5.92,Dn);for(let tt=0;tt<4;tt++){let st=L+.626+tt*.645,q=p[tt];l(st,2.935,-11,.61,.267,6,Du),c(st,3.074,-11,.526,.044,5.94,Qi(q,.48));for(let $=0;$<v;$++){let gt=M($);c(st,3.156,gt,.286,.118,S*.485,q),c(st,3.201,gt,.126,.103,S*.314,"#ceffff")}for(let $=0;$<4;$++)c(st,2.739-$*.136,-8.015,.542,.087,.053,O7(D.heads[tt].value[$],q));for(let $ of v===1?[0]:[0,v-1])R[$].heads[tt].weights.forEach((dt,Mt)=>{let Ft=M(Mt),V=M($),Xt=.38+Math.sqrt(dt)*.7,bt=Qi(q,Xt),qt=Ym(st,Ft,V);g("encoder",P,tt,$,Mt,dt,q,qt),u(qt,20,.019+.115*dt,bt,null,{section:"Encoder",l:P,head:tt,token:w,key:{query:$,key:Mt},caption:"Encoder "+(P+1)+" \xB7 H"+(tt+1)+" \xB7 Q"+($+1)+" \u2192 K"+(Mt+1)+" \xB7 "+(dt*100).toFixed(2)+"%"}),x(st,3.226,Ft,-1,V,.42+.35*dt,bt)});h(st,3.55,-11,3.42,q);let G=tt%2?v-1:0;m("Encoder",P,st,2.728,-11,.639,1.04,6.14,tt,w,"Encoder "+(P+1)+" \xB7 H"+(tt+1),-1,{query:G,key:Sp(R[G].heads[tt].weights)})}let z=Og(D,P,v-1);e.push(...z),s[P]=Vg(D,P,z);let F=Ar(P,2);l(F,1.213,-11,2.117,.426,5.57,uc),c(F,1.203,-8.206,2.03,.052,.039,Dn);for(let tt=0;tt<5;tt++){let st=Ar(P,tt);l(st,1.475,-11,.399,.098,5.25,Ra),c(st,1.449,-11,.405,.024,5.28,tt===4?mi:Dn)}for(let tt of z){let{x:st,y:q,z:G,h:$,w:gt,depth:dt,base:Mt,active:Ft,strength:V,key:Xt,caption:bt,tint:qt}=tt;m("Encoder MLP",P,st,q,G,2*gt,$,2*dt,0,w,bt,-1,Xt,wt=>xa(tt,wt)),(Ft||V>.28)&&x(st-gt,Mt,G,-9,$,.29+V*.16,qt)}let[O,B]=z.filter(tt=>tt.active),X=D.product[O.d]*D.downWeights[B.d][O.d]*D.routing[D.expert],rt={section:"Encoder MLP",l:P,head:0,token:w,key:O.key,caption:"N"+(O.d+1)+" \u2192 C"+(B.d+1)+" \xB7 "+X.toFixed(4)};for(let tt of[O,B]){let st=4.58-tt.tip;c(tt.x,tt.tip+.5*st,tt.z,.048,st,.048,tt.tint),c(tt.x,4.58,tt.z,.149,.125,.135,tt.tint),h(tt.x,tt.tip,tt.z,1.74,tt.tint)}u(bp(O,B),18,.036,mi,null,rt);for(let tt=0;tt<4;tt++){let st=Ar(P,tt),q=D.routing[tt];if(D.routing.length===1){tt===1&&d("SiLU \xD7 Up",Dn,F-.212,1.332,-8.192,1.535,.183);continue}let G=Mp(q),$=1.433+G*.5,gt=D.expert===tt?mi:"#688aa4";l(st,$,-8.24,.36,G,.173,Ra),c(st,$,-8.143,.274,G,.027,gt),c(st,$+G*.5,-8.24,.365,.059,.176,gt),d("E"+(tt+1),gt,st,1.333,-8.192,.394,.167),m("Encoder MLP",P,st,$,-8.222,.365,G+.061,.213,0,w,"Expert "+(tt+1)+(D.expert===tt?" \xB7 routed":"")+" \xB7 "+(100*q).toFixed(2)+"%",-1,O.key)}d("\u2193",mi,Ar(P,4),1.334,-8.192,.32,.17),n.layers[P].rows.at(-1).cross.heads.forEach(({weights:tt},st)=>{let q=L+.52+st*.77,G=p[st];l(q,2.731,-7.1,.668,2.51,.62,Ra),l(q,2.92,-7.1,.611,1.684,.67,Du),c(q,3,-6.749,.316,1.58,.05,G),c(q,4.011,-7.1,.639,.064,.599,mi),x(11.29,4.069,-7.1,-2,q,.229+.018*st,mi);let $=Sp(tt),gt=dt=>"Cross "+(P+1)+" \xB7 H"+(st+1)+" \u2192 K"+(dt+1);m("Cross-attention",P,q,2.77,-7.1,.69,2.63,.67,st,w,gt($),-1,{query:w,key:$}),tt.forEach((dt,Mt)=>{let Ft=(Mt-(v-1)/2)*.61/v;x(q,4.09,-7.1,5,dt,.28+.47*dt,G,0,Ft);let V=Km(q,Ft,dt);g("cross",P,st,w,Mt,dt,G,V);let Xt=Mt===$?V(15/24):null;Xt&&(o(Xt.x,Xt.y,Xt.z,.159,Qi(G,1.64)),h(Xt.x,Xt.y,Xt.z,1.64,G)),u(V,24,.021+.094*dt,Qi(G,.48+.69*Math.sqrt(dt)),null,{section:"Cross-attention",peak:Xt,l:P,head:st,token:w,caption:gt(Mt)+" \xB7 "+(dt*100).toFixed(2)+"%",key:{query:w,key:Mt}})})}),d("CROSS",mi,L+1.638,1.78,-6.706,2.582,.337)}),E([11.3,4.069,-7.93],[11.3,4.069,-7.1],.086,mi),E([11.3,4.069,-7.1],[-9.15,4.069,-7.1],.067,mi),{gauges:_,source:!0,slots:A,selection:{t:-1,d:0},offsets:y.offsets,storage:C}}var ku=new N,Co=(n,t,e)=>n+(t-n)*e,Wg=js-Ci-.031;function B7(n,t,e,i,s=new N){let r=hc(t.d),o=n.depth*.5+.012,a=n.z+e*o,l=js-e*.71*.77,c=l+e*.71*1.54*t.energy;if(i<.2){let h=i/.2;return s.set(Wg,Co(3.068,r,h),Co(n.z,a,h))}if(i<.34)return s.set(Co(Wg,l,(i-.2)/.14),r,a);if(i<.56)return s.set(Co(l,c,(i-.34)/.22),r,a);if(i<.85){let h=(i-.56)/.29;return s.set(Co(c,t.p.x,h),Co(r,Ri+.025,h),a)}return s.set(t.p.x,Ri+.025,Co(a,t.p.z,(i-.85)/.15))}function Xg({step:n,phase:t},e,i){if(!n.source||!n.memory||t<=0||t>=1)return 0;let s=e.storage,r=0;for(let o=0;o<s.length;o++){let a=s[o];for(let l of a.cells){let c=n.values[o][l.d];if(!c)continue;let h=t*1.063-l.d%4*.021;if(h<=0||h>=1)continue;let f=Math.min(1,h*14,(1-h)*14)*Math.sqrt(l.energy);for(let u=-1;u<=1;u+=2)for(let d=0;d<je;d++){let m=d/(je-1),x=h-.07*m;if(x<0)break;B7(a,l,u,x,ku);let g=f*(1-.85*m)**2*(x<.2?.42:.85);i[r++]=ku.x,i[r++]=ku.y,i[r++]=ku.z,i[r++]=-8,i[r++]=(.24+.168*Math.sqrt(l.energy))*(1-.5*m),i[r++]=x,i[r++]=c,i[r++]=g*l.tint.r,i[r++]=g*l.tint.g,i[r++]=g*l.tint.b,i[r++]=o,i[r++]=l.d,i[r++]=u<0?15:16}}}if(r>i.length)throw new Error("Source memory pulse capacity exceeded");return r/fn}function qg(n,t){let e=new Float32Array(fn*Zm*je),i=new t0(e,fn).setUsage(Jd),s=new ye;for(let[o,a,l]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])s.setAttribute(o,new e0(i,a,l));let r=new _i(s,t);return r.frustumCulled=!1,r.visible=!1,n.add(r),(o,a,l)=>{let c=0;if(o){let{section:h,transfer:f}=o.step,u=f==="self"&&l.z===14?a.score():null;u&&u.row.layer===o.step.layer?c=wf(o,u,e,l.y):f?c=a.write(o,e):o.step.memory?c=Xg(o,a.source,e):h==="Normalization"?c=T3(o,(o.step.source?a.source:a).gauges,a.raisedGate(),l.z===3?l.y:0,e):h==="Output"?c=P3(o,a.readout,e,l.z===13?l.y:0):h==="Input"||h==="Position"?c=o.step.source?ap(o,a.source,e):ap(o,a.entry,e,l.z===1?l.y:0):c=N3(o,a.pipes,e,a.sourcePipes),(h==="KV cache"||h==="Position"&&l.z!==1)&&(c=y2(o,a.entry,e,c,l.z===2?l.y:0))}else if(l.z===14){let h=a.score();h?.preview>0&&(c=wf({step:{layer:h.row.layer,transfer:"self",skip:0},phase:h.preview},h,e,l.y))}r.visible=c>0,c&&(s.setDrawRange(0,c),i.clearUpdateRanges(),i.addUpdateRange(0,c*fn),i.needsUpdate=!0)}}function Yg(n,t){let e=new Set,i=new Set,s=new Set;for(let r of t){for(let o of r.textures)s.add(o);s.add(r.depthTexture)}for(let r of n)r.traverse(o=>{if(o.isInstancedMesh&&e.add(o),o.geometry&&e.add(o.geometry),!o.material)return;let a=Array.isArray(o.material)?o.material:[o.material];for(let l of a)if(!e.has(l)){e.add(l);for(let c of Object.values(l))c?.isTexture&&i.add(c);for(let c of Object.values(l.uniforms??{}))c.value?.isTexture&&i.add(c.value)}});for(let r of e)r.dispose();for(let r of i)s.has(r)||r.dispose();for(let r of t)r.dispose()}function V7(n,t,e){return e.position.copy(n.position),e.position.y=t*2-n.position.y,e.quaternion.copy(n.quaternion),e.quaternion.x*=-1,e.quaternion.z*=-1,e.projectionMatrix.copy(n.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld(),e}function Kg(n,t){let e=new Mn(1,1),i=new un,s={horizon:{value:n.background},groundY:{value:t.position.y}},r=new ge,o=new N,a=new zt;Object.assign(s,{reflected:{value:null},mirrorView:{value:r},mirrorEye:{value:o},mirrorPixel:{value:a},strength:{value:0}});let l=!1;function c(){l=!1,s.reflected.value=null}function h(f,u,d,m,x,g,p,_){let y=t.position.y;s.strength.value=0;let v=g*Se.smoothstep(u.position.y-y,.12,1.5);if(!(v<=1e-4)){if(!p){V7(u,y,i),e.setSize(Math.ceil(m/5),Math.ceil(x/8)),d(e.height,!0,i),t.visible=!1;try{f.setRenderTarget(e),f.render(n,i)}finally{t.visible=!0}_&&f.getContext().flush(),l=!0,r.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o.copy(u.position),a.set(1/m,1/x),s.reflected.value=e.texture}l&&(s.strength.value=v)}}return{uniforms:s,reset:c,render:h,target:e}}var Zg=`
void main(){
 vec3 amount=vec3(0.);
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
  vec3 c=texture2D(source,v+vec2(float(i),float(j))*pixel*2.).rgb;
  amount+=c*smoothstep(.155,.86,max(max(c.r,c.g),c.b));
 }
 gl_FragColor=vec4(amount/9.,1.);
}`,jg=`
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
}`,Jg=`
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
}`;function wp(n,t){return t?4.027+1.249*Se.smoothstep(n,-12.5,-8)+2.33*Se.smoothstep(n,7.5,9.15):.076+1.058*(1-Se.smoothstep(n,-10.93,-9.57))}var dc=new N;function Pi(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;dc.copy(t),dc[i]=0,dc.normalize();let c=.5*o/(o+a),h=1-dc.angleTo(n)/l;return Math.sign(dc[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Fu=class n extends En{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,x=new N,g=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[_+0]=Pi(x,c,"z","y",r,i),d[_+1]=1-Pi(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),d[_+0]=1-Pi(x,c,"z","y",r,i),d[_+1]=1-Pi(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),d[_+0]=1-Pi(x,c,"x","z",r,t),d[_+1]=Pi(x,c,"z","x",r,i);break;case 3:x.set(0,-1,0),d[_+0]=1-Pi(x,c,"x","z",r,t),d[_+1]=1-Pi(x,c,"z","x",r,i);break;case 4:x.set(0,0,1),d[_+0]=1-Pi(x,c,"x","y",r,t),d[_+1]=1-Pi(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),d[_+0]=Pi(x,c,"x","y",r,t),d[_+1]=1-Pi(x,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function $g(n,t){let e=new Fu(1.66,.46,.58,1,.045),i=new f0;i.index=e.index;for(let S of["position","normal","uv"])i.setAttribute(S,e.getAttribute(S));let s=["lane","first","second","third","fourth"].map(S=>{let w=new Fs(new Float32Array(64),4);return w.setUsage(Gn),i.setAttribute(S,w),w}),r=document.createElement("canvas");r.width=512,r.height=2048;let o=r.getContext("2d",{willReadFrequently:!0}),a=new Uint8Array(r.width*r.height),l=new ea(a,512,2048,la);l.minFilter=as,l.magFilter=oi,l.generateMipmaps=!0,l.anisotropy=4;let c=new fe({uniforms:{...t,words:{value:l},height:{value:0},launch:{value:new Ze},fade:{value:1},burst:{value:1},follow:{value:0},ghost:{value:1}},depthWrite:!1,depthTest:!1,transparent:!0,vertexShader:`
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
   }`}),h=new ve(i,c);h.frustumCulled=!1,h.visible=!1,h.renderOrder=2,n.add(h);let f,u,d,m=new de,x=new N,g=new N,p=new N;function _(S){let w=S.source?Math.min(.86,5/S.tokens.length):Math.min(.94,6/S.tokens.length),E=Math.min(.641,.825*w);return{pitch:w,width:E}}function y(S){if(!h.visible||c.uniforms.fade.value<.2||d.guided)return;if(d.sample)return m.setFromCenterAndSize(d.pose,p.set(1.66,.46,.641)),S.intersectBox(m,x)?{receipt:!0,caption:d.step.tokens[0]+" \xB7 Inspect sample"}:void 0;let{step:w,x:E}=d,{pitch:b,width:T}=_(w),A=wp(E,w.source),C=(w.source?-11:0)-b*.5*(w.tokens.length-1),R=1/0,P;p.set(1.66,.46,T);for(let L=w.focus;L<w.focus+w.values.length;L++){if(L<w.skip||(g.set(E,A,C+b*L),m.setFromCenterAndSize(g,p),!S.intersectBox(m,x)))continue;let D=S.origin.distanceTo(x);D>=R||S.origin.distanceTo(g)<.45||(R=D,P={packet:d,token:L,caption:w.tokens[L]+" \xB7 "+w.label})}return P}function v(S){o.fillStyle="black",o.fillRect(0,0,512,2048),o.textAlign="center",o.textBaseline="middle",o.fillStyle="white";for(let[E,b]of S.entries()){let T=Array.from(b).slice(0,14).join(""),A=_(f).width,C=Math.min(448/1.66,124/A),R=Math.floor(.61*A*C);do o.font="600 "+R--+"px monospace";while(o.measureText(T).width>1.442*C&&R>10);o.fillText(T,256,128*E+64)}let w=o.getImageData(0,0,r.width,r.height).data;for(let E=0;E<a.length;E++)a[E]=w[E*4];l.needsUpdate=!0,u=S}function M(S){d=S;let w=S?.step;if(h.visible=!!w?.values.length,!h.visible)return;if(w!==f){f=w,w.tokens!==u&&v(w.tokens);let b=u.length,{pitch:T,width:A}=_(w),C=0;w.values.forEach((R,P)=>{let L=w.focus+P;if(!(L<w.skip)){s[0].setXYZW(C,T*(L-.5*(b-1)),A,L,+(L===b-1));for(let D=0;D<4;D++)s[D+1].setXYZW(C,...R.slice(4*D,4*D+4));C++}}),i.instanceCount=C;for(let R of s)R.needsUpdate=!0}let E=c.uniforms;S.sample||(E.height.value=wp(S.x,S.step.source)),S.sample?E.launch.value.set(S.pose.x,S.pose.y,S.pose.z,1):E.launch.value.setScalar(0),E.fade.value=S.sample?S.fade:1-Se.smoothstep(S.x,12.38,13.42),E.burst.value=1-S.phase,E.ghost.value=S.guided?0:1,E.follow.value=S.follow?1:0}return{carry:M,pick:y}}function Qg(n,t,e,i,s,r,o,a,l){let c=new Mn(1,1,{depthTexture:new Jr(1,1,cs)}),h=new Mn(1,1,{depthBuffer:!1}),f=new Mn(1,1,{depthBuffer:!1}),u=new Mn(1,1,{depthBuffer:!1}),d=new Mn(1,1,{depthBuffer:!1}),m=Kg(t,l.plane),x={...m.uniforms,twin:{value:0},district:{value:new N},districtSize:{value:new N},reading:{value:new zt},held:{value:u.texture},blend:{value:1},source:{value:c.texture},rowScope:o,focal:{value:a},rise:{value:r},selection:{value:s},depthMap:{value:c.depthTexture},bloom:{value:h.texture},atmosphere:{value:f.texture},focus:{value:35},pixel:{value:new zt},clock:{value:0},sweep:{value:-60},inPass:{value:0},fillKV:{value:new N},addressing:{value:new N},projecting:{value:-1},addAt:{value:-100},plane:{value:0},eye:{value:e.matrixWorld},projectInv:{value:e.projectionMatrixInverse},still:{value:u.texture},resolution:{value:new zt}},g=new Mi(2,2);function p(Ut){return new ve(g,new fe({uniforms:x,depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 v;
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
float deck=focal.z==7.?p.y-${5.86}+2.99:focal.z==3.?p.y-${co}+2.99:p.y;
float local=(1.-smoothstep(radius,radius+.31,abs(p.x-focal.x)))*smoothstep(2.84,3.1,deck)*(1.-smoothstep(depth,depth+.2,abs(p.z)));
if(focal.z==1.)local=smoothstep(.62,.83,p.y)*(1.-smoothstep(3.49,3.82,abs(p.z)))*(1.-smoothstep(1.85,2.12,abs(p.x-focal.x)));
if(focal.z==5.||focal.z==6.||focal.z>=9.)local=smoothstep(4.56,5.1,p.z)*(1.-smoothstep(4.8,5.3,abs(p.x-focal.x)))*smoothstep(-4.2,-3.85,p.y);
if(focal.z>=11.)local=smoothstep(7.69,7.97,p.y)*(1.-smoothstep(1.9,2.4,abs(p.x-focal.x)));
if(focal.z==14.)local=smoothstep(7.85,8.08,p.y)*(1.-smoothstep(.75,.93,abs(p.x-focal.x)));
if(focal.z==13.)local=smoothstep(5.17,5.53,p.y)*(1.-smoothstep(.36,.71,abs(p.x-focal.x)))*(1.-smoothstep(3.8,4.,abs(p.z)));
return factor*(1.-focal.y*(1.-local)*.95);}
 ${Ut}`}))}let _=p(Zg),y=p(jg),v=p(Jg);v.frustumCulled=!1;let M=` if(sweep>-40.){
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
 }`);w.frustumCulled=!1;let E=new Kr,{carry:b,pick:T}=$g(E,x),A=G2(E,x),C=new ye,R=new fe({uniforms:x,transparent:!0,depthWrite:!1,depthTest:!1,blending:ci,vertexShader:`${J2}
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
 }`}),P,L=qg(E,R),D=new _i(C,R);D.frustumCulled=!1,E.add(D);let z=!0,F=!1,O=0,B=!1,X=1/0,rt=1,ot=!0,tt=0,st=W3(),q=new ge,G=new ge;function $(Ut,pt){Ut.dispose();for(let[Nt,Pe,Q]of[["position",3,0],["path",4,3],["tint",3,7],["edge",3,10]])Ut.setAttribute(Nt,new oe(pt.flatMap(k=>k.slice(Q,Q+Pe)),Pe))}let gt;function dt(Ut,pt){if(gt&&(E.remove(gt),gt.geometry.dispose(),gt=null),!Ut?.length)return;let Nt=new ye;$(Nt,Ut),gt=new _i(Nt,R),gt.matrixAutoUpdate=!1,gt.frustumCulled=!1,gt.matrix=pt.matrix,E.add(gt)}function Mt(Ut,pt,Nt,Pe,Q){P=Q,x.addressing.value.set(Zh(Pe).pitch,pt,Math.max(1,Pe.width/8)),m.reset(),x.twin.value=Nt?1:0,X=42e4-Math.max(0,pt-8)*14500,$(C,Ut),z=!0}let Ft=new zt,V=!0,Xt=0,bt=0;function qt(Ut,pt,Nt){if(Nt){let Pe=x.sweep.value;x.sweep.value=-50,d.setSize(c.width,c.height),n.setRenderTarget(d),n.render(S,e),n.setRenderTarget(null),x.sweep.value=Pe,x.held.value=d.texture,Xt=210,bt=Ut}Xt>0&&(Xt=pt?0:Math.max(0,Xt-Math.min(34,Ut-bt)),bt=Ut,x.blend.value=1-Se.smoothstep(Xt,0,210),Xt||(x.held.value=u.texture,d.setSize(1,1)))}function wt(Ut,pt,Nt,Pe,Q,k,I,W,j,at){b(A(W)??I),x.inPass.value=I?1:0,L(I,P,a);let nt=!G.equals(e.projectionMatrix);for(let xt=0;xt<16&&!nt;xt++)nt=Math.abs(q.elements[xt]-e.matrixWorld.elements[xt])>1e-10;nt&&(G.copy(e.projectionMatrix),q.copy(e.matrixWorld));let It=nt||at&&z&&!j&&k&&ot;ot&&(rt=st.observe(Ut-tt,It&&B&&!j&&!F&&!document.hidden,k)),tt=Ut,F?(O=0,F=!1):It&&(O=Ut+160);let ut=V&&j&&k&&Ut<O&&rt<.8&&!I&&!W;ut&&(O=0),n.getSize(Ft);let Ot=Ft.x*Ft.y*Q*Q,Lt=j&&ot&&k?Math.max(rt,.58):rt,ft=ot&&Lt<.62?Math.min(Lt,Math.max(.38,Math.sqrt(X/Ot))):Lt;for(let xt=ut?2:1;xt>0;xt--){let Qt=xt===2||Ut<O,Yt=Qt&&rt<.8,At=ut&&!Qt,ee=Yt&&ot&&k&&Ot>56e4;qt(Ut,!At&&(nt||z),At||B&&!Qt&&rt<.8&&!nt&&!z);let Y=ee?Q*ft:Q;n.getPixelRatio()!==Y&&(n.setPixelRatio(Y),z=!0);let yt=n.getDrawingBufferSize(x.resolution.value),Pt=pt==null?-50:-14+pt*28;if(x.sweep.value=Pt,x.plane.value=Nt,I&&x.fillKV.value.set(U0(I,0),U0(I,1),U0(I,2)),x.projecting.value=I?.step.section==="KV cache"?I.step.layer:-1,x.addAt.value=I&&!I.step.source&&I.step.section==="Residual"?I.step.x:-100,nt||z||Qt!==B||Yt&&pt!=null){let Et=Qt?ee?1:ft:Math.max(1,Math.min(1.55,Math.sqrt(26e5/(yt.x*yt.y)))),vt=Math.ceil(yt.x*Et),ht=Math.ceil(yt.y*Et);c.setSize(vt,ht),u.setSize(ee?1:Math.min(vt,yt.x),ee?1:Math.min(ht,yt.y)),h.setSize(Math.ceil(vt/6),Math.ceil(ht/6)),x.pixel.value.set(1/vt,1/ht),x.focus.value=e.position.distanceTo(i.target);let Kt=Math.max(a.y,Math.min(1,r.x+r.y+r.z),x.reading.value.y);m.render(n,e,Pe,vt,ht,1-Kt,Yt,k),Pe(ht,Yt),n.setRenderTarget(c),n.render(t,e),n.setRenderTarget(h),n.render(_,e),f.setSize(h.width,h.height),n.setRenderTarget(f),n.render(v,e),ee||(n.setRenderTarget(u),n.render(Yt?S:y,e)),n.setRenderTarget(null),z=!1,B=Qt}if(Yt&&!ee&&(x.sweep.value=-50),x.clock.value=(I?.elapsed??Ut)*.001,k&&!Qt&&Pt<=-40&&x.blend.value===1&&u.width===yt.x&&u.height===yt.y){let Et=n.getContext();n.clear(!0,!1,!1),n.setRenderTarget(u),Et.bindFramebuffer(Et.DRAW_FRAMEBUFFER,null),Et.blitFramebuffer(0,0,yt.x,yt.y,0,0,yt.x,yt.y,Et.COLOR_BUFFER_BIT,Et.NEAREST),n.setRenderTarget(null)}else n.render(ee?S:w,e);x.sweep.value=Pt,n.autoClear=!1,n.render(E,e),n.autoClear=!0,At&&qt(Ut,!0,!1),Yt&&k&&V&&(V=!1,n.getContext().flush())}}return{pick:T,load:Mt,packets:dt,render:wt,release(){Yg([t,E,_,v,y,S,w],[c,h,f,u,d,m.target])},restore(){V=!0,m.reset(),x.held.value=u.texture,x.blend.value=1,Xt=O=tt=0,B=!1,z=!0,d.setSize(1,1)},refresh(Ut=!1){Ut&&(F=!0),z=!0},locate(Ut){Ut?(x.district.value.set(Ut.x,Ut.y,Ut.z),x.districtSize.value.set(...Ut.size)):x.districtSize.value.setScalar(0),z=!0},reading(Ut,pt){x.reading.value.set(Ut,pt)},quality(Ut,pt=!0){ot=pt,rt=st.reset(Ut),z=!0}}}var t4={type:"change"},Ep={type:"start"},n4={type:"end"},Nu=new ks,e4=new Bn,H7=Math.cos(70*Se.DEG2RAD),yn=new N,ei=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tp=1e-6,Uu=class extends m0{constructor(t,e=null){super(t,e),this.state=Ye.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:pr.ROTATE,MIDDLE:pr.DOLLY,RIGHT:pr.PAN},this.touches={ONE:mr.ROTATE,TWO:mr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Pn,this._lastTargetPosition=new N,this._quat=new Pn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gi,this._sphericalDelta=new Gi,this._scale=1,this._panOffset=new N,this._rotateStart=new zt,this._rotateEnd=new zt,this._rotateDelta=new zt,this._panStart=new zt,this._panEnd=new zt,this._panDelta=new zt,this._dollyStart=new zt,this._dollyEnd=new zt,this._dollyDelta=new zt,this._dollyDirection=new N,this._mouse=new zt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=W7.bind(this),this._onPointerDown=G7.bind(this),this._onPointerUp=X7.bind(this),this._onContextMenu=$7.bind(this),this._onMouseWheel=K7.bind(this),this._onKeyDown=Z7.bind(this),this._onTouchStart=j7.bind(this),this._onTouchMove=J7.bind(this),this._onMouseDown=q7.bind(this),this._onMouseMove=Y7.bind(this),this._interceptControlDown=Q7.bind(this),this._interceptControlUp=t9.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(t4),this.update(),this.state=Ye.NONE}update(t=null){let e=this.object.position;yn.copy(e).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ei:i>Math.PI&&(i-=ei),s<-Math.PI?s+=ei:s>Math.PI&&(s-=ei),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),e.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=yn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Nu.origin.copy(this.object.position),Nu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nu.direction))<H7?this.object.lookAt(this.target):(e4.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nu.intersectPlane(e4,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tp||this._lastTargetPosition.distanceToSquared(this.target)>Tp?(this.dispatchEvent(t4),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ei/60*this.autoRotateSpeed*t:ei/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){yn.setFromMatrixColumn(e,0),yn.multiplyScalar(-t),this._panOffset.add(yn)}_panUp(t,e){this.screenSpacePanning===!0?yn.setFromMatrixColumn(e,1):(yn.setFromMatrixColumn(e,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(t),this._panOffset.add(yn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;yn.copy(s).sub(this.target);let r=yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/e.clientHeight),this._rotateUp(ei*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new zt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function G7(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function W7(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function X7(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(n4),this.state=Ye.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q7(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case pr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ye.DOLLY;break;case pr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ye.ROTATE}break;case pr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ep)}function Y7(n){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function K7(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(n.preventDefault(),this.dispatchEvent(Ep),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(n4))}function Z7(n){this.enabled!==!1&&this._handleKeyDown(n)}function j7(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case mr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=Ye.TOUCH_ROTATE;break;case mr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case mr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ye.TOUCH_DOLLY_PAN;break;case mr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Ep)}function J7(n){switch(this._trackPointer(n),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ye.NONE}}function $7(n){this.enabled!==!1&&n.preventDefault()}function Q7(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t9(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Gt=(...n)=>new N(...n),Ii=["#50f6e3","#66bcff","#c894ff","#ff84bd"],{sin:Ap,cos:gC,PI:e9}=Math;function i4(n){let t=new Ch({canvas:n,antialias:!1,alpha:!1,powerPreference:"high-performance"}),e=L3(t.getContext()),i=e!=="hardware",s=e==="software",r=D3(),o=new ge,a=0,l=new Kr,c=new un(42,1,.09,180);l.background=new it("#040813"),l.fog=new Qa("#061024",.013);let h=new Uu(c,n);h.enableDamping=!0,h.dampingFactor=.13,h.minDistance=.65,h.maxDistance=139,h.zoomToCursor=!0;let f=new sa(13036287,2.15);f.position.set(-6,14,5);let u=new sa(9796351,2.6);u.position.set(4,2,-7),l.add(f,u,new u0(10141695,4531830,1.65));let d=new ye,m=[];for(let lt=0;lt<5400;lt++)m.push(...Gt(Math.random()-.5,Math.random()-.5,Math.random()-.5).setLength(24+Math.random()*56).toArray());d.setAttribute("position",new oe(m,3)),l.add(new _i(d,j3()));let x=i?_3(d):null,g=J3(l),p,_=!1,y="Auto",v=0,M=0,S=0,w=0,E=!1,b,T=0,A=0,C;function R(){let lt=innerWidth,ne=innerHeight;if(v===0&&M===0&&S===0){c.clearViewOffset();return}let re=lt<=760,Ie=lt>=1210?172:0,Ne=400+lt*.02,Ve=lt-Ne-Ie,Le=re?.82:Math.max(.4,Math.min(.92,Ve/(lt*.63))),He=ne<=528&&lt>=450,ze=He?Math.min(10,.02*ne):Math.min(54,.075*ne),tn=He?.044:ne<760?.095:.071;S>0&&(b?.w!==lt||b.h!==ne||b.dual!==E)&&(b=M3(lt,ne,E));let he=v-S,xe=1+he*(Le-1)+S*((b?.scale??1)-1)-tn*M,U=he*(re?0:(Ne-Ie)*.5)+S*(b?.dx??0),Z=he*(re?.25*ne:0)+S*(b?.dy??0)+ze*M;c.setViewOffset(lt*xe,ne*xe,(xe-1)*lt/2+U,(xe-1)*ne/2+Z,lt,ne)}function P(lt,ne,re=!1,Ie=!1,Ne=!1){let Ve=Number(Ie&&!lt),Le=Number(lt&&Ne);if((+lt!==A||Ve!==T||w!==Le)&&(w=Le,A=+lt,T=Ve,C={from:v,play:M,side:S,start:ne}),!C)return;let He=re||matchMedia("(prefers-reduced-motion: reduce)").matches,ze=He?1:Se.smoothstep(ne-C.start,0,550);He&&!_&&!Ve&&!C.play&&bt.refresh(!0),v=Se.lerp(C.from,A,ze),M=Se.lerp(C.play,T,ze),S=Se.lerp(C.side,w,ze),R(),ze>=1&&(C=null)}function L(){return G3(innerWidth,innerHeight,devicePixelRatio,y,s,t.capabilities.maxTextureSize)}function D(){let lt=innerWidth,ne=innerHeight;c.aspect=lt/ne,R(),t.setPixelRatio(L()),t.setSize(lt,ne,!1)}D();function z(lt=Gt(),ne,re=!1){ne??=Gt(...po(innerWidth,innerHeight).offset);let Ie=c.position.clone(),Ne=h.target.clone();h.enableDamping=!1,h.update(),h.enableDamping=!0,c.position.copy(Ie),h.target.copy(Ne),c.lookAt(Ne),p={start:performance.now(),sample:g3(Ie,Ne,lt,ne,h.maxDistance)},(re||matchMedia("(prefers-reduced-motion: reduce)").matches)&&(c.position.copy(lt).add(ne),h.target.copy(lt),_=!0,p=null,h.update())}h.addEventListener("start",()=>p=null),z(Gt(...po(innerWidth,innerHeight).target),null,!0);let F=new En,O=new Mi(2,2),B=new Fs(new Float32Array(4*348),4).setUsage(Gn);O.setAttribute("rings",B);let X=K3(),rt=H3(),ot=q3(),tt=z3(),st=Z3(),q=new rs,G=new fe({uniforms:{haze:{value:l.fog.color},density:{value:l.fog.density}},vertexColors:!0,vertexShader:`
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
     void main(){gl_FragColor=vec4(mix(haze,radiance,exp(-distanceFog*distanceFog)),1.);}`}),$=E3(l.fog),gt=new Mi,dt=new fe({transparent:!0,depthWrite:!1,blending:ci,vertexShader:`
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
    `,fragmentShader:"varying vec2 v;varying vec3 tint;void main(){float a=max(0.,1.-2.*length(v));gl_FragColor=vec4(tint,a*a*a*.36);}"}),Mt=new N,Ft=new N(0,-1,-1),V={value:-1},Xt=new N,bt=Qg(t,l,c,h,Ft,Mt,V,Xt,g),qt=Dg(Ft),wt=Rg(l,bt,Xt,Ft,Mt,tt,qt);bt.quality(s?.58:1);let Ut,pt=Fg(Ft,Mt,V,i),{path:Nt,line:Pe}=pt,Q=Au(),k=Q.plaque,I=[],W=[],j,at=-1,nt=new hr,It=new ge,ut=[];function Ot(lt,ne,re=c){if(ut.length){nt.setFromProjectionMatrix(It.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse)),x&&x(nt,8/(lt*Math.abs(re.projectionMatrix.elements[5])));for(let Ie of ut)Ie(nt,re.position,ne?.32*2/(lt*re.projectionMatrix.elements[5]):0)}}let Lt=new Zr(new s0(new En(1,1,1)),new Ns({color:"#fffdee"}));Lt.visible=!1;let ft=new na(new ye().setAttribute("position",new Tn(new Float32Array(102),3)),new Ns({color:"#fff1ae"}));ft.frustumCulled=!1,ft.visible=!1;let xt=new Zr(Lt.geometry,new Ns({color:"#6dffe0"}));xt.visible=!1,xt.scale.set(.086,.245,.268);let Qt=-1;l.add(Lt,ft,xt);function Yt(lt=-1,ne=-1){let re=!!W[lt];if(lt=re?lt:-1,re||(ne=-1),!(lt===at&&Qt===ne)){if(Qt=ne,qt.mark(lt,ne),xt.visible=ne>=0,at=lt,re){let{x:Ie,z:Ne,height:Ve}=ps(lt,W,j),Le=Ki(lt,W.length);xt.visible&&xt.position.set(ui,fs(ne),Le);let He=ft.geometry.getAttribute("position"),ze=12.057;He.setXYZ(0,ze,2.35,Le),He.setXYZ(1,ze,2.35,Le-.145),He.setXYZ(2,ze,-2.35,Le-.145),He.setXYZ(3,ze,-2.35,Le+.145),He.setXYZ(4,ze,2.35,Le+.145);let tn=Gt(ze,2.35,Le),he=Gt(Ie,Ve-2.37+.45,Ne),xe=Math.max(tn.y,he.y)+1,U=new Us(tn,Gt(ze+.2,xe,Le),Gt(Ie,xe,Ne),he);for(let Z=0;Z<=28;Z++){let et=U.getPoint(Z/28);He.setXYZ(Z+5,et.x,et.y,et.z)}He.needsUpdate=!0,Lt.position.set(Ie,-2.16+Ve*.5,Ne),Lt.scale.set(.93,Ve+.6,1.13)}(re||Lt.visible)&&bt.refresh(),Lt.visible=ft.visible=re}}let At=new Zr(Lt.geometry,new Ns({color:"#fff5aa"}));At.visible=!1,l.add(At);let ee=[],Y={t:-1,d:-1};function yt(lt=-1,ne=-1){let re=ee[lt],Ie=re?.cells[ne];!Ie&&!At.visible||(At.visible=!!Ie,Ie&&(At.position.copy(Ie.p),At.scale.set(.009,.132,re.pitch)),bt.refresh())}function Pt(lt){E=!!lt.encoder,g(lt),I=[],ut=[],W=lt.ranking,j=lt.heightScale,Yt(),Q.begin(),ot.begin(),pt.begin();let ne=[],re=jm(pt.visible,Ft,Mt);re.gauges=[],re.raisedGate=wt.raisedGate;let Ie=3299394;function Ne(){return Ie=Math.imul(Ie,1664525)+1013904223>>>0,Ie/4294967296}function Ve(Tt,St,Dt,Ht,Rt,pe,me,Ce=0,te=-1,kt=-1){ne.push([Tt,St,Dt,Ht,Rt,pe,Ne(),...new it(me).toArray(),Ce,te,kt])}for(let Tt=0;Tt<580;Tt++)Ve(Ne()*38-19,Ne()*10-5,Ne()*12-6,3,0,.08,Ii[Tt%4]);let Le=(Tt,St,Dt,Ht,Rt,pe,me,Ce,te=0,kt=lt.tokens.length-1,ue="",se=-1,Te=-1,De=null)=>{I.push({contact:De,box:new de().setFromCenterAndSize(Gt(Dt,Ht,Rt),Gt(pe,me,Ce)),section:Tt,l:St,head:te,token:kt,caption:ue,rank:se,key:Te})};Ut&&(l.remove(Ut),Ut.traverse(Tt=>{Tt.isInstancedMesh?Tt.dispose():Tt.isMesh&&Tt.geometry.dispose()})),Ut=new Vi,l.add(Ut);let He=new Map,ze=new dn;function tn(Tt,St,Dt,Ht,Rt,pe,me,Ce,te,kt){ze.position.set(Dt,Ht,Rt),ze.scale.set(pe,me,Ce),ze.rotation.set(0,0,0),kt&&ze.quaternion.copy(kt),ze.updateMatrix();let ue=Tt.uuid+St.uuid;He.has(ue)||He.set(ue,{geo:Tt,mat:St,items:[]}),He.get(ue).items.push([ze.matrix.clone(),new it(te)])}let he=(Tt,St,Dt,Ht,Rt,pe,me,Ce=X)=>tn(F,Ce,Tt,St,Dt,Ht,Rt,pe,me),xe=(...Tt)=>he(...Tt,q),U=(Tt,St,Dt,Ht,Rt,pe=Ht,me=1)=>tn(gt,dt,Tt,St,Dt,Ht,pe,1/me,Rt),Z=0,et=(Tt,St,Dt,Ht,Rt,pe)=>{tn(O,st,Tt,St,Dt,Ht,Ht,Ht,Rt),pe?B.setXYZW(Z,...pe.map(x3)):B.setXYZW(Z,0,0,0,0),Z++},J="#233653",K="#0d192f",mt=Ii[0],Ct=Ii[1],Zt=Ii[2],Wt="#ffbd62",$t=lt.tokens.length,jt=Tt=>ma(Tt,$t);for(let Tt=0;Tt<200;Tt++)Ve(0,.29*Ap(Tt),jt(Tt%$t),0,0,.11+.006*(Tt%9),Tt%3?mt:"#ffffff");Y3(Be,he,xe);function ie(Tt,St){ot.add(Tt,St);for(let Dt of[-1,1])U(Tt,2.51,Dt*3.26,1.94,St);he(Tt,0,0,.03,5.6,6.8,St,$)}function be(Tt,St,Dt){he(Tt,-3.12,0,St,.42,7.65,K),he(Tt,-3.39,0,St*.93,.19,7.35,J);for(let Rt of[-1,1])xe(Tt,-3.09,3.84*Rt,St,.042,.04,Dt),xe(Tt+Rt*St/2,-3.1,0,.046,.056,7.6,Dt);let Ht=new it(Dt).multiplyScalar(.47);for(let Rt=0;Rt<7;Rt++){let pe=(Rt-3)*1.035;he(Tt,-2.89,pe,St*.95,.072,.997,J);for(let me of[-1,1])he(Tt+St*.435*me,-2.851,pe,.065,.026,.794,K),xe(Tt+St*.435*me,-2.832,pe,.034,.013,.44,Ht)}for(let Rt of[-1,1]){he(Tt+St*.5*Rt,-3.11,0,.11,.34,7.3,J),xe(Tt+St*.5*Rt+.061*Rt,-3.12,0,.014,.04,7.24,Dt);for(let pe of[-1,1]){let me=Tt+Rt*St*.343,Ce=pe*2.92;he(me,-3.88,Ce,St*.22,1,1.1,K),he(me,-4.28,Ce,St*.26,.29,1.41,J),he(me,-3.72,Ce,St*.247,.145,1.26,J),xe(me,-4.12,Ce,St*.249,.05,1.33,Ht);for(let te=0;te<4;te++)xe(me+(te-1.5)*St*.034,-3.949,Ce+pe*.56,.064,.179,.021,Ht)}}}V3(lt,{box:he,led:xe,path:Nt,seed:Ve,zone:Le}),be(-12.6,4.4,mt),ie(-10.75,mt),he(-12.99,-2.62,0,3.08,.43,6.65,K),he(-12.99,-2.41,0,2.96,.16,6.4,J),he(-12.99,-.934,0,2.93,.16,6.48,J),xe(-12.99,-1.03,0,2.92,.037,6.44,mt);for(let Tt of[-1,1]){he(-12.99,-1.68,Tt*3.04,2.8,1.46,.31,K);for(let St=0;St<7;St++)xe(-14.4,-2.11+St*.132,Tt*3.04,.02,.046,.265,mt)}ee=Wh(lt,jt),re.entry={slots:ee,selection:Y,position:lt.cfg.position,offsets:lt.offsets},ee.forEach((Tt,St)=>{he(-12.98,-1.72,jt(St),2.57,1.17,Math.min(.68,4.81/$t),K),xe(-14.28,-1.72,jt(St),.05,.89,Math.min(.072,1/$t),mt),xe(-12.99,-.77,jt(St),2.54,.08,Math.min(.49,4.21/$t),mt);let Dt=Tt.span;Xh(Tt,ot.facet),I.push(Tt),Le("Input",0,-13,0,jt(St),2.738,1.526,Dt,0,St,lt.tokens[St]),k(Array.from(lt.tokens[St]).slice(0,14).join(""),mt,-13,.726,jt(St),2.174,Dt-.134,"up"),U(-13,.85,jt(St),1.85,mt,jt(1)-jt(0),$t);for(let Ht=0;Ht<5;Ht++){let Rt=(Ht-2)*.12;xe(-.7,Rt,jt(St)+.06*Ap(Ht),25,.018,.018,[mt,Ct,"#ffffff",Zt,Ct][Ht])}}),g2(lt,{path:Nt,box:he,led:xe,orb:et,zone:Le,glow:U}),lt.layers.forEach(({rows:Tt,cache:St,store:Dt},Ht)=>{let Rt=-9.6+Ht*7;if(be(Rt+2.9,6.62,Ct),k("0"+(Ht+1)+" / "+lt.cfg.attention,Ct,Rt+1.4,-3.11,3.88,2.43,.34),k(lt.cfg.norm,mt,Rt-.24,2.92,0,2.2,.24,"left"),k("KV \xB7 "+lt.cfg.precision,Ct,Rt+1.74,-1.685,4.49,1.92,.25),k("MASK",mt,Rt+1.84,2.99,3.57,1.5,.3),k(lt.cfg.mlp,Zt,Rt+4.88,-3.11,3.88,2.4,.34),ie(Rt,lt.cfg.norm==="RMSNorm"?Ct:mt),re.gauges[Ht]=ru(lt,Ht,ot.facet,I),lt.encoder){let{x:te,y:kt,z:ue,scale:se}=tp(Ht),Te=ot.add(te,Wt,kt,ue,se,!0);he(te,kt,ue,6.8*se,5.6*se,.03,Wt,$),k("PRE \xB7 CROSS",Wt,te,kt+2.92*se,ue+.227*se,2.14*se,.25*se);for(let De of[-1,1]){let ln=te+De*2.07*se,Ee=kt-3.025*se,qe=-3.11;he(ln,Ee,-4.715,.231,.195,1.922,J),he(ln,(Ee+qe)/2,-3.744,.235,Ee-qe+.16,.216,J),he(ln,qe,-3.772,.315,.284,.321,K),xe(ln,qe,-3.943,.193,.085,.026,Wt),xe(ln,kt-2.923*se,-4.685,.112,.063,1.408,Wt)}Le("Normalization",Ht,te,kt,ue,7.3*se,6.24*se,.39*se,0,$t-1,lt.cfg.norm+" \xB7 "+hs[2],-1,{site:2,channel:0},Te)}for(let te of[0,1])Le("Normalization",Ht,us(Ht,te),0,0,.382,6.2,7.1,0,$t-1,lt.cfg.norm+" \xB7 "+hs[te],-1,{site:te,channel:0});Le("Residual",Ht,Rt+1.7,0,0,2.94,.82,6.3),Le("Attention",Ht,Rt+1.7,-2.38,0,2.94,.88,6.3,0,$t-1,"KV cache"),Le("Attention",Ht,Rt+1.87,1.98,3.55,1.55,1.55,.14,0,$t-1,"Mask");for(let te=0;te<4;te++){let kt=Rt+.55+te*.72;Le("Attention",Ht,kt,3.43,0,.7,5.92,6.3,te,$t-1,"Head "+(te+1))}ie(Rt+3.42,Zt);for(let te=0;te<3;te++){let kt=[St.at(-1).Q,St.at(-1).K,St.at(-1).V][te],ue=-.57-te*.36;kt.forEach((se,Te)=>{let De=Rt+.8+Te*.64;he(De,ue,0,.55,.28,6.4,J),se.forEach((ln,Ee)=>xe(De-.18+Ee*.12,ue,3.22,.095,.2,.04,new it(Ii[Te]).multiplyScalar(.5+.4*Math.tanh(ln))))})}let pe=St[0].latent?1:lt.groups,{depth:me,pitch:Ce}=Zh(Dt);for(let te=0;te<pe;te++){let kt=Rt+1.7+.64*(te-(pe-1)/2),ue=3.67+me+(Dt.pages.length>1?.15:0);for(let se of[-1,1])he(kt+se*.283,-2.47,3.67+me*.5,.038,1.31,me+.06,J),Ve(kt+se*.237,-2.97,ue+.062,-7,Ce,Ht,mt)}he(Rt+1.7,-2.3,3.57,2.88,1.58,.11,K);for(let te of[-1,1])xe(Rt+1.7+te*1.42,-2.32,4.12,.04,1.6,.05,Ct);for(let te=0;te<3;te++)k(["Q","K","V"][te],Ii[te],Rt+.29,-.57-te*.36,3.36,.32,.28);Tt.forEach((te,kt)=>{te.heads.forEach(({weights:ue},se)=>{let Te=Rt+.55+se*.72,De=Ii[se],ln=St[kt].Q[se];et(Te,.62,jt(kt),Qf,De,ln),I.push(y3(Te,jt(kt),Ht,se,kt,ln)),Nt(Ee=>Gt(Te,.62+.005*Ee,jt(kt)),1,.032,new it(De).multiplyScalar(.43),{l:Ht,head:se,stem:!0}),Ve(Te,.62,jt(kt),6,0,.33,De,1+Ht*4+se,kt),ue.forEach((Ee,qe)=>{if(!Ee)return;let xi=qm(Te,jt(qe),jt(kt));re.register("self",Ht,se,kt,qe,Ee,De,xi);let rn=new it(De).multiplyScalar(.13+1.37*Ee);kt!==qe&&Ve(Te,.62,jt(qe),1,jt(kt),.4+Ee*.52,De,1+Ht*4+se,kt,qe);let jn=kt===qe?16:$t>9?14:28;Nt(kt===qe?xi:wn=>xi(wn+.075*Ap(2*e9*wn)),jn,.019+.074*Ee,rn,{section:"Attention",l:Ht,head:se,token:kt,key:qe,caption:"Head "+(se+1)+" \xB7 "+lt.tokens[kt]+" \u2192 "+lt.tokens[qe]+" \xB7 "+(Ee*100).toFixed(2)+"%"})})});for(let ue=0;ue<(lt.cfg.attention==="MLA"?1:lt.groups);ue++){let se=St[kt].latent||St[kt].K[ue],Te=Rt+1.7+.64*(ue-(pe-1)/2),De=Math.floor(kt/Dt.pageSize),ln=3.67+me/2+De%2*.15,Ee=-2.97+kt*Ce,qe=ln+me/2+.012;he(Te,Ee,ln,.51,Ce*.82,me,J);let xi=(rn,jn,ii,wn)=>xe(Te+rn,Ee,qe,jn,Ce*.593,.023,new it(wn).multiplyScalar(.178+.87*Math.tanh(Math.hypot(...ii)/2)));St[kt].latent?xi(0,.411,se,Wt):(xi(-.109,.19,se,"#50d3ff"),xi(.109,.19,St[kt].V[ue],"#c787ff")),kt<lt.reuse&&xe(Te,Ee,qe+.017,.023,Ce*.706,.018,mt),Le("KV cache",Ht,Te,Ee,qe,.507,Ce*.994,.053,St[kt].latent?0:ue*4/lt.groups,kt,(St[kt].latent?"Latent":"KV "+(ue+1))+" \xB7 T"+(kt+1)+" \xB7 P"+(De+1)+(kt<lt.reuse?" \xB7 Reused":"")),lt.cfg.layout==="Paged"&&kt%4===0&&xe(Te,Ee-Ce*.51,ln,.56,.028,me+.04,Ii[De]),he(Te,-2.38,jt(kt),.53,me,Math.min(.78,4.9/$t),K),se.forEach((rn,jn)=>xe(Te-.27,-2.38+(jn-1.5)*me*.22,jt(kt),.03,.055,Math.min(.65,4.2/$t),new it(Ct).multiplyScalar(.6+.35*Math.tanh(rn))))}});for(let te=0;te<4;te++)U(Rt+.55+te*.72,1,0,5,Ii[te])});let Oe=[];lt.encoder&&(re.source=Gg(lt,{register:re.register,sourcePipes:re.sourcePipes=[],boxes:I,chambers:Oe,V:Gt,frames:ot,orb:et,glass:$,box:he,led:xe,glow:U,line:Pe,path:Nt,plaque:k,zone:Le,seed:Ve,colors:Ii})),Ut.add(O3(lt,tt,i?ut:null,{pipes:re.pipes,all:Oe,V:Gt,box:he,led:xe,plaque:k,zone:Le,glow:U,path:Nt,seed:Ve})),re.score=wt.score,re.readout=R3(lt),I.push(_2(lt)),Lg(lt,{V:Gt,box:he,led:xe,base:be,arch:ie,glow:U,path:Nt,plaque:k,seed:Ve,zone:Le,facadeGlass:rt}),A3(he,$),B.clearUpdateRanges(),B.addUpdateRange(0,4*Z),B.needsUpdate=!0;for(let{geo:Tt,mat:St,items:Dt}of He.values()){if(i&&(St===X||St===q)){let Rt=new ye,pe=[],me=[],Ce=[],te=[],kt=[],ue=[],se=Gt(),Te=Gt(),De=new le;for(let[Ee,qe]of Dt){let xi=me.length/3;if(De.getNormalMatrix(Ee),Tt===F){let rn=Ee.elements,jn=new de().setFromCenterAndSize(Gt(rn[12],rn[13],rn[14]),Gt(rn[0],rn[5],rn[10]));pe.push({bounds:jn,offset:ue.length,plane:-1})}if(St===q&&Tt===F){let rn=[Ee.elements[0],Ee.elements[5],Ee.elements[10]],jn=Math.min(...rn);if(jn<=.06){let ii=rn.indexOf(jn)*8;pe.at(-1).plane=ii/8;for(let wn=ii;wn<ii+8;wn++)me.push(...se.fromBufferAttribute(Tt.attributes.position,wn).applyMatrix4(Ee).toArray()),kt.push(qe.r,qe.g,qe.b);for(let wn=0;wn<12;wn++)ue.push(Tt.index.array[ii*1.5+wn]-ii+xi);continue}}for(let rn=0;rn<Tt.attributes.position.count;rn++){if(se.fromBufferAttribute(Tt.attributes.position,rn),St===X){let jn=Ee.elements,ii=jn[0],wn=jn[5],wc=jn[10];rn<8?te.push(se.z*wc,se.y*wn,wc*.5,wn*.5):rn<16?te.push(se.x*ii,se.z*wc,ii*.5,wc*.5):te.push(se.x*ii,se.y*wn,ii*.5,wn*.5)}me.push(...se.applyMatrix4(Ee).toArray()),kt.push(qe.r,qe.g,qe.b),St===X&&Ce.push(...Te.fromBufferAttribute(Tt.attributes.normal,rn).applyNormalMatrix(De).toArray())}if(Tt.index)for(let rn of Tt.index.array)ue.push(rn+xi)}let ln=St===q?ce.append(me,kt,ue):null;ue.length&&Rt.setIndex(ue);for(let[Ee,qe,xi]of[["position",me,3],["normal",ln?.normalData??Ce,3],["section",te,4],["color",kt,3]])qe.length&&Rt.setAttribute(Ee,new oe(qe,xi));pe.length&&ut.push(Pg(Rt,pe,ln?.clip)),Ut.add(new ve(Rt,St===q?G:X));continue}let Ht=new lr(Tt,St,Dt.length);Dt.forEach(([Rt,pe],me)=>{Ht.setMatrixAt(me,Rt),Ht.setColorAt(me,pe)}),St===$&&(Ht.renderOrder=3),Ut.add(Ht)}let en=qt.build(lt);i&&ut.push(b3(en.geometry,lt.tokens.length,lt.ranking.length,lt.final.output.length)),Ut.add(Q.finish(),ot.finish(i?ut:null),pt.finish(i?ut:null),en),bt.load(ne,lt.tokens.length,lt.encoder,lt.layers[0].store,re),wt.load(lt)}let Et=new p0,vt=new lr(new ia(.122),new Qr({emissive:528937,shininess:16,specular:1316642}),256),ht=new ve(new ia(.235),new rs({color:16777215,wireframe:!0}));ht.visible=!1;let Kt,ce,Be=[];function Fe(lt,ne){Kt=eg(lt,ne,l,bt);let re=new Set;lt.forEach(({point:Ie,stage:Ne,bank:Ve,rack:Le},He)=>{let[ze,tn,he]=Ie,xe=ne[Ne][2];vt.setMatrixAt(He,new ge().makeTranslation(ze,tn,he)),vt.setColorAt(He,new it(xe).multiplyScalar(.58));let U=Ne+"/"+Ve;re.has(U)||(Be.push({rack:Le,stage:Ne,color:xe}),re.add(U))}),i?ce=B3(vt,lt.length):l.add(vt),l.add(ht)}function Fi(lt,ne){c.updateMatrixWorld(),Et.setFromCamera({x:lt/innerWidth*2-1,y:1-ne/innerHeight*2},c);let re=bt.pick(Et.ray);if(re)return re;let Ie=wt.pick(Et.ray);if(Ie)return Ie;let Ne=Kt.pick(Et.ray);if(Ne)return Ne;let Ve=Et.ray.direction.dot(c.getWorldDirection(Gt()));Et.near=c.near/Ve,Et.far=c.far/Ve;let Le=Et.intersectObject(vt,!1)[0];if(Le)return{entry:Le.instanceId};let He=1/0,ze=null,tn=Gt(),he=[0,1,2].map(J=>{let K=Et.ray.clone();return K.origin.y-=Mt.getComponent(J),K}),xe=new Set,U,Z=1/0;for(let J of I){let K=J.caption.startsWith("Head "),mt=K?he[J.l]:Et.ray;if(!mt.intersectBox(J.box,tn))continue;let Ct=J.contact?J.contact(mt):tn.distanceTo(mt.origin);if(!(Ct<Et.near||Ct>Et.far)){if(K){if(Math.floor((Ft.x-1)/4)===J.l&&Ft.x!==J.l*4+J.head+1)continue;xe.add(J.l),Ct<Z&&!J.box.containsPoint(mt.origin)&&(Z=Ct,U=J);continue}if(Ct<He){let Zt=J.resolve?J.resolve(tn):J.caption==="Mask"?qt.cellAt(J.l,tn):J;if(!Zt)continue;He=Ct,ze=Zt}}}let et=He;for(let J of xe){let K=pt.intersect(he[J],Et.near,Et.far,et,J);K&&(ze=K,et=K.d)}return pt.crossHit(Et.ray,Et.near,Et.far,et)??ze??U}let Zn;function Mc(lt){lt!==Zn&&bt.refresh(),Zn=lt,Kt.mark(lt),lt&&ht.position.set(...lt.point)}let _n;function ka(lt=-1,ne=!1){let re=Gt();lt>=0&&re.setComponent(lt,S0(innerWidth/innerHeight<.76)),ne||matchMedia("(prefers-reduced-motion: reduce)").matches?(_n=null,Mt.copy(re),bt.refresh()):re.equals(_n?.destination||Mt)||(_n={start:performance.now(),from:Mt.clone(),destination:re})}function Sc(lt,ne,re,Ie,Ne){if(_n){let tn=Se.smoothstep(lt-_n.start,0,1100);Mt.lerpVectors(_n.from,_n.destination,tn),bt.refresh(),tn>=1&&(_n=null)}if(p){let tn=(lt-p.start)/1200;p.sample(tn,c.position,h.target),tn>=1&&(p=null)}if(h.update(),c.updateMatrixWorld(),i&&!s){o.equals(c.matrixWorld)||(a=lt+160);let tn=lt<a&&y==="Auto"&&!document.hidden;o.copy(c.matrixWorld),r(lt,tn&&!_)&&(s=!0,bt.quality(.58))}let Ve=Math.hypot(c.position.y,c.position.z);$.uniforms.brightness.value=.019+.054*Se.smoothstep(Ve,1,9);let Le=wt.animate(lt),He=!!(p||_n||C||Le),ze=Kt.tick(c,lt);ht.visible=!!Zn&&!ze,bt.render(lt,ne,re,Ot,L(),s,Ie,Ne,_,He),_=!1}return{interrupt(){p=null},scope(lt){V.value!==lt&&(V.value=lt,bt.refresh())},locate:Y2(l,bt),gates:wt.set,subject:wt.subject,selectSource:wt.source,previewScore:wt.previewScore,selectChannel(lt=-1,ne=-1,re=-1){Y.t=lt,Y.d=ne,wt.channel(lt,ne,re)},cell:yt,expand:ka,selectEdge(lt=-1,ne=-1,re=-1,Ie=-1){let Ne=lt<0||ne<0?0:lt*4+ne+1;Ft.x===Ne&&Ft.y===re&&Ft.z===Ie||(Ft.set(Ne,re,Ie),wt.edge(),bt.refresh())},compose:P,outline:Yt,install:Fe,dock(lt,ne){Kt.show(lt,ne)},pick:Fi,highlight:Mc,frame:Sc,build:Pt,fly:z,resize(){D(),bt.refresh(matchMedia("(prefers-reduced-motion: reduce)").matches)},camera:c,controls:h,renderer:t,release:bt.release,delayView(lt){for(let ne of[p,_n,C])ne&&(ne.start+=lt);wt.delay(lt),Kt.delay(lt)},recover(){bt.restore(),D()},quality(lt){y=lt,bt.quality(lt==="Cinematic"?1:lt==="Performance"?.54:s?.58:1,lt==="Auto"),D()}}}function s4(n,t){let e=new Set,i=0,s=[],r=0,o=(p,_,y)=>Math.min(y,Math.max(_,p)),a=p=>p.target.matches("input,select,textarea");function l(p,_){let y=h.querySelector("#packetLane");if(!y||h.hidden)return!1;_&&y.options.length>1&&(y.selectedIndex=o(y.selectedIndex+_,0,y.options.length-1),y.dispatchEvent(new Event("change")));let v=[...h.querySelectorAll("#flowCells button")],M=v.findIndex(w=>w.getAttribute("aria-pressed")==="true"),S=v[o(M+p,0,v.length-1)];if(S){p&&S.click(),S.focus({preventScroll:!0});let w=S.getBoundingClientRect();(w.top<h.querySelector(".row").getBoundingClientRect().bottom||w.bottom>h.getBoundingClientRect().bottom)&&S.scrollIntoView({block:"center",behavior:"instant"})}return!0}addEventListener("keydown",p=>{if(p.target.closest("dialog")||a(p)||p.metaKey||p.altKey||p.ctrlKey||p.defaultPrevented)return;let _=p.key.toLowerCase();if(_==="m"&&!p.repeat){p.preventDefault(),t.map();return}if(t.board()?.key(p.key)){p.preventDefault();return}if(_.startsWith("arrow")&&p.target.closest("#signal")&&l(+(_==="arrowright")-+(_==="arrowleft"),+(_==="arrowdown")-+(_==="arrowup"))){p.preventDefault();return}(_.startsWith("arrow")||"wasdqe".split("").includes(_))&&(p.preventDefault(),e.add(_)),!p.repeat&&(_==="home"&&t.home(),_==="i"&&t.inspect(),_==="t"&&t.tour(),(_==="["||_==="]")&&t.step(_==="["?-1:1))}),addEventListener("keyup",p=>e.delete(p.key.toLowerCase())),addEventListener("blur",()=>e.clear());let c=document.querySelector("#mini"),h=document.querySelector("aside"),f=document.querySelector("#cursor");c.onclick=p=>{if(!p.detail)return t.map();let _=c.querySelector("svg").getBoundingClientRect(),y=o((p.clientX-_.left)/_.width,0,1),v=o((p.clientY-_.top)/_.height,0,1),M=c.classList.contains("pair"),S=M?v<.37?"encoder":v<.6?"cross":null:null;t.jump(y*32-16,(M?v*2-1:v)*10-5,S)};let{camera:u,controls:d}=n,m=new Gi,x=document.getElementById("snapshot");function g(p){if(x.open){e.clear();let P=navigator.getGamepads?.()?.find(Boolean)?.buttons.map(D=>D.pressed)??[];P[1]&&!s[1]&&x.close(),P[0]&&!s[0]&&document.activeElement?.click();let L=Number(P[13]&&!s[13])-Number(P[12]&&!s[12]);if(L){let D=[...x.querySelectorAll("button,input:not(:disabled)")];D[(D.indexOf(document.activeElement)+D.length+L)%D.length]?.focus()}s=P,i=p;return}let _=Math.min(.05,(p-i)/1e3);i=p;let y=navigator.getGamepads?.()?.find(Boolean),v=P=>Math.abs(y?.axes[P])>.18?y.axes[P]:0,M=P=>Number(e.has(P)),S=M("d")-M("a")+v(0),w=M("w")-M("s")-v(1),E=M("e")-M("q")+(y?.buttons[7]?.value||0)-(y?.buttons[6]?.value||0),b=M("arrowright")-M("arrowleft")+v(2),T=M("arrowdown")-M("arrowup")+v(3);if(y){let P=y.buttons.map(D=>D.pressed),L=D=>P[D]&&!s[D];if(L(8))t.focus();else if(L(2))t.map();else if(L(9))t.home();else if(t.board())t.board().pad(L);else if(!h.hidden&&h.querySelector("#matches")){if(L(1)&&t.close(),L(12)||L(13)||L(0)){let D=Array.from(h.querySelectorAll(".result")),z=D.indexOf(document.activeElement),F=L(0)?Math.max(z,0):z<0?0:o(z+(L(12)?-1:1),0,D.length-1);L(0)?D[F]?.click():D[F]?.focus()}}else{if(h.hidden){let D=Number(L(15))-Number(L(14)),z=Number(L(12))-Number(L(13));(D||z||L(11))&&t.tile(D,z,L(11))}if(!h.hidden){if(h.querySelector("#packetLane")){let D=Number(L(15))-Number(L(14)),z=Number(L(13))-Number(L(12));(D||z)&&l(D,z)}else h.scrollTop+=((P[13]?1:0)-(P[12]?1:0))*_*415;h.querySelector(".neighbors")&&(L(14)||L(15))&&t.step(L(14)?-1:1)}if(L(0)){let D=h.hidden?null:h.querySelector("#source-record");D?(D.open=!D.open,D.open&&D.scrollIntoView({block:"center"})):!h.hidden&&h.querySelector("#resumeSignal")?h.querySelector("#resumeSignal").click():t.inspect()}L(1)&&t.close(),L(3)&&t.tour(),(L(4)||L(5))&&t.step(L(4)?-1:1)}s=P}else s=[];if(S||w||E||b||T){n.interrupt();let P=Gt(S,E,-w).applyQuaternion(u.quaternion).multiplyScalar(_*7);d.target.add(P),u.position.add(P),(b||T)&&(m.setFromVector3(u.position.clone().sub(d.target)),m.theta-=b*_*1.55,m.phi=o(m.phi+T*_*1.55,.025,Math.PI-.025),u.position.setFromSpherical(m).add(d.target)),d.update()}let A=!!(S||w||E||b||T);if(document.body.classList.contains("riding")||!h.hidden)return A;let C=d.target;r=Math.atan2(u.position.x-C.x,u.position.z-C.z)*180/Math.PI;let R="translate("+o(80+C.x*5,3,157)+" "+o(c.classList.contains("pair")?37.5+C.z*(25/11):25+C.z*5,3,47)+") rotate("+-r+")";return f.getAttribute("transform")!==R&&f.setAttribute("transform",R),A}return g}function r4(n,t="Forward pass"){let{cfg:e,tokens:i,ranking:s,layers:r,encoder:o}=n,a=o?B0(n,!0):[],l=B0(n),c=[...a,...l],h=[],f=0;function u(m,x,g,p,_,y,v){let M=c.slice(f,f+p);f+=p;let S=c[f];h.push({stage:m,title:x,caption:g,block:_,view:y,key:v,operations:M,next:S?.source===M.at(-1).source?S:null})}let d=m=>(100*m).toFixed(2)+"%";if(o){u(0,"Encode the source",o.tokens.length+" source tokens enter a bidirectional stack. Each token gets a 16-channel embedding. The decoder will read the encoded sequence after its own self-attention.",2,void 0,"source");for(let m=0;m<3;m++){let x=o.tokens.length-1,g=$i(n,!1,m,0,0,x),p=x===0?"There is only one source token, so it gets all the weight.":"The first query can read later tokens. In H1, source key "+(x+1)+" receives "+d(g.weights[x])+" of its attention.";u(0,"Encoder block "+(m+1),p+(m===2?" The final norm prepares the source memory.":" The weighted values feed the residual path and the gated MLP."),m===2?9:8,m+1,"encoder",x)}}u(1,"From words to vectors",(i.length===1?"One token enters.":i.length+" tokens enter in parallel.")+" Each lane carries a 16-channel embedding. "+(e.checkpoint==="Trained"?"This decoder learned from 76 short sentences.":"The decoder starts from seeded weights."),1),u(2,e.position,e.position==="RoPE"?"The input stays unchanged. Each attention block rotates query and key pairs so their dot products can depend on relative position.":e.position==="None"?"No position signal is added. The causal mask still limits each query to its prefix.":"Each channel adds a sinusoid to its embedding. Pairs of channels share a frequency, with a quarter turn between them.",1);for(let m=0;m<3;m++){let x=m+1,g=r[m].rows.at(-1),p=r[m].cache.at(-1).pre,_=g.heads[0],y=_.weights.indexOf(Math.max(..._.weights));if(u(3,e.norm+" gate",e.norm==="LayerNorm"?"The last token has mean "+p.mean.toFixed(3)+" and variance "+p.variance.toFixed(3)+". Center its channels and divide by \u221A(variance + \u03B5).":"The last token has RMS "+p.rms.toFixed(3)+". Scale each token by 1 / \u221A(mean square + \u03B5). The skip path keeps the original vector.",1,x),u(5,"Inside the KV vault",(e.attention==="MLA"?"A four-channel latent reconstructs each head\u2019s key and value.":e.attention+" stores "+n.groups+" key\u2013value "+(n.groups===1?"pair":"pairs")+" per token.")+" This block allocates "+r[m].store.bytes+" bytes in "+e.precision+". The next token can reuse these records.",1,x),u(4,"Four attention heads","Divide the dot products by \u221A4, mask "+(e.mask==="Causal"?"future positions":"future positions and keys outside the last four positions")+", then apply softmax. H1\u2019s strongest weight for the last query is "+d(_.weights[y])+" at K"+(y+1)+".",2,x,void 0,y),u(6,"Add the attention update","Project the four concatenated head outputs and add the result to the incoming stream. For the final token, channel 1 becomes "+g.selfResidual[0].toFixed(3)+".",1,x),o){let v=$i(n,!0,m,-1,0);u(4,"Cross-attention","The decoder reads the source memory. In H1 the final query gives source key "+(v.k+1)+" a weight of "+d(v.weights[v.k])+". Add the projected value mixture to the stream.",3,x,"cross",v.k)}u(7,e.mlp==="MoE"?"Route to expert "+(g.expert+1):"Expand and gate","Normalize again. Expand 16 channels to 32. Multiply SiLU(gate) by up, project down to 16"+(e.mlp==="MoE"?", scale by the selected router probability":"")+" and add the residual.",3,x)}if(u(8,"Predict the next token","Normalize the last state and project to logits. Softmax at temperature "+e.temperature.toFixed(2)+" gives \u201C"+s[0].token+"\u201D "+d(s[0].p)+". Finish to sample from all 19 words.",3),f!==c.length)throw new Error("Forward pass and tour disagree");return t==="Attention"?h.filter(m=>[2,3,4,5,6].includes(m.stage)&&(!m.block||m.block===1)):t==="Generation"?h.filter(m=>[1,5,7,8].includes(m.stage)&&(!m.block||m.block===3)):h}function Pa(n,t){let e=n.operations,i=Math.min(.999999,Math.max(0,t))*e.length,s=Math.floor(i),r=e[s],o=e[s+1]||n.next||r,a=i-s;return{step:r,phase:a,guided:!0,x:r.x+a*(o.x-r.x)}}function o4({model:n,fly:t,reset:e,release:i,complete:s,openTensor:r,closeTensor:o}){let a=P=>document.getElementById(P),l=typeof SpeechSynthesisUtterance=="function"&&window.speechSynthesis,c=[],h=0,f=0,u=0,d=!1,m=!1,x,g,p,_=0;function y(){!m||!l||(l.cancel(),l.paused&&l.resume())}function v(){if(!m||!l)return;l.cancel();let P=new SpeechSynthesisUtterance(c[h].title+". "+c[h].caption);P.lang="en-US",l.speak(P)}function M(){if(!c.length)return;let P=performance.now();if(g)return R(!0);d?(f=P-_,d=!1,m&&l.paused?l.resume():v()):(d=!0,m&&l.speaking&&l.pause()),a("pause").textContent=d?"Play":"Pause"}function S(P){if(P>=c.length){let D=c.at(-1).stage===8;w(),D&&s();return}y(),h=Math.max(0,P);let L=c[h];a("story").textContent=L.caption,a("storytitle").textContent=L.title,a("counter").textContent=h+1+" / "+c.length+(L.block?" \xB7 Block "+L.block:""),a("back").disabled=!h,a("next").textContent=h===c.length-1?"Finish":"Next \u2192",u=Math.max(6800,L.caption.split(" ").length*375),f=performance.now(),_=0,b(Pa(L,0).step),t(L),d||v()}function w(){c.length&&(y(),g&&C(),c=[],p=null,x=null,a("narrator").hidden=!0,a("tour").textContent="Start tour",i())}function E(){e(),c=r4(n(),a("route").value),p=c.flatMap(P=>P.operations),d=matchMedia("(prefers-reduced-motion: reduce)").matches,a("pause").textContent=d?"Play":"Pause",a("narrator").hidden=!1,a("tour").textContent="End tour",S(0)}function b(P){if(x===P)return;x=P;let D=P.values.at(-1)||(P.label==="Logits"?n().logits:n().probabilities);a("operation").textContent=P.label.split(" \xB7 ").slice(P.source?1:0).join(" \xB7 ").replace(/^Block \d · /,""),a("operation").title=P.label;let z=a("traceValues");z.replaceChildren();for(let F of D){let O=document.createElement("i");O.style.backgroundColor=F<0?"#ff558e":"#50f9d7",O.style.opacity=.26+.74*Math.abs(Math.tanh(F)),O.style.height=(.38+.62*Math.abs(Math.tanh(F)))*100+"%",z.append(O)}}function T(){if(c.length){if(g)return R(!0);d||M(),a("narrator").inert=!0,g=r(A,()=>R(!0)),t(c[h]),g(Pa(c[h],_/u),p,n())}}function A(P){let L=Pa(c[h],_/u).step,D=p[p.indexOf(L)+P];if(!D)return;let z=c.findIndex(B=>B.operations.includes(D));z!==h&&S(z);let F=c[h].operations;_=(F.indexOf(D)+.35)*u/F.length;let O=Pa(c[h],_/u);b(O.step),g(O,p,n())}function C(){g=null,o(),a("narrator").inert=!1}function R(P=!1){g&&(C(),t(c[h]),P&&M(),a("pause").focus({preventScroll:!0}))}return a("tourActivity").onclick=T,a("route").onchange=E,a("tour").hidden=!1,a("tour").onclick=()=>c.length?w():E(),a("back").onclick=()=>S(h-1),a("next").onclick=()=>S(h+1),a("pause").onclick=M,a("voice").hidden=!l,a("voice").onclick=()=>{m&&y(),m=!m,a("voice").setAttribute("aria-pressed",m),m&&v()},{end:w,pause:M,paused:()=>d,active:()=>c.length>0,reading:()=>!!g,inspect:T,back:R,step:P=>g?A(P):S(h+P),refocus(){t(c[h]),g?.highlight?.()},delay(P){c.length&&!d&&(f+=P)},tick(P){if(!c.length||(P-f>=u&&!d&&(!m||!l?.speaking)&&S(h+1),!c.length))return null;d||(_=Math.max(0,Math.min(u,P-f)));let L=_/u,D=Pa(c[h],L);b(D.step);let z="scaleX("+L+")";return a("stopProgress").style.transform!==z&&(a("stopProgress").style.transform=z),D}}}var n9=n=>n===-1/0?"\u2212\u221E":n===0?"0":Math.abs(n)<1e-4?n.toExponential(2):n.toFixed(5),Rr=n=>'<span data-n="'+n+'" title="'+n+'">'+n9(n)+"</span>";function Cp(n,t,e,i,s,r){let o=pa(n,t,e,i,r),a=o.terms[s]||o.terms[o.best],l="Q"+(o.q+1)+" \xD7 K"+(a.k+1),c=(f,u)=>'<div class="score-strip"><b>'+f+"</b>"+u.map(Rr).join("")+"</div>",h=o.terms.map(f=>{let u="K"+(f.k+1),d=u+" \xB7 "+(f.mask||"exp = "+f.exp+" \xB7 weight = "+f.weight);return'<button type="button" data-key="'+f.k+'" aria-pressed="'+(f===a)+'" aria-label="'+d+'" title="'+d+'" style="--strength:'+100*f.exp+'%" class="'+(f.mask?"disabled-key":"")+'">'+u+"</button>"}).join("");return'<dt id="weightLabel">Softmax \xB7 H'+(e+1)+" \xB7 "+l+'</dt><dd id="scoreNote">'+c("Q\xB7K",a.products)+'<div class="scale-step">Sum '+Rr(a.dot)+" \xF7 \u221A"+o.Q.length+" = "+Rr(a.raw)+"</div>"+(a.mask?'<div class="mask-step">'+a.mask+" \xB7 score becomes \u2212\u221E</div>":"")+'<div class="scale-step">Subtract max '+Rr(o.max)+" \u2192 "+Rr(a.shift)+'</div><div class="exp-keys">'+h+'</div><div class="exp-caption">Select a key. Fill shows exp(score \u2212 max). Rose marks the mask.</div><div class="scale-step">exp '+Rr(a.exp)+" \xF7 sum "+Rr(o.sum)+"<br>Weight "+Rr(a.weight)+" \xB7 "+(a.weight*100).toFixed(3)+"%</div>"+c("V",a.V)+c("wV",a.contribution)+c("\u03A3 wV",o.value)+"</dd>"}function a4(n,t,e,i,s){let r=D0(n.cfg.position);if(!r)return"";let{theta:o,sin:a,cos:l}=Ff(r*2,e,s),c=M=>M.toFixed(6),h=Array.from({length:r},(M,S)=>"<option"+(S===s?" selected":"")+">Pair "+(S+1)+" \xB7 Channels "+(S*2+1)+" and "+(S*2+2)+"</option>").join(""),f=(M,S,w)=>'<dd title="'+w.join(" ")+'"><b>'+M+"</b> "+S+"</dd>",u=s*2,d=M=>M.slice(u,u+2),m=M=>M.map(c).join("  \xB7  "),x='<dd><select id="pairPlane" aria-label="Position pair">'+h+'</select></dd><dd id="phaseValue" title="'+o+'">\u03B8 = '+e+" / 10000<sup>"+u+"/"+r*2+"</sup> = "+c(o)+" rad</dd>"+f("cos \u03B8 / sin \u03B8",m([l,a]),[l,a]);if(r===8){let M=d(n.embeddings[e]),S=d(n.offsets[e]),w=d(n.input[e]);return x+f("Input pair",m(M),M)+f("Add sin \u03B8 and cos \u03B8",m(S),S)+f("Block input",m(w),w)}let g=n.layers[t],p=g.rows[e].heads[i],_=p.group,y=g.cache[e];x+="<dd>Each pair rotates from (a, b) to (a cos \u03B8 \u2212 b sin \u03B8, a sin \u03B8 + b cos \u03B8). Values stay unchanged by RoPE.</dd>";let v=(M,S,w)=>{let[E,b]=d(S),T=[E*l-b*a,E*a+b*l],A=d(w).map((C,R)=>C-T[R]);return f(M,m([E,b])+" \u2192 "+m(T),[E,b,...T])+(M[0]==="K"&&!y.latent?f("Cache error",m(A),A):"")};return x+=v("Query H"+(i+1),y.q0[i],y.Q[i])+v("Key G"+(_+1),y.k0[_],y.K[_]),y.latent&&(x+="<dd>In this MLA example the cache stores the latent vector. Key reconstruction and rotation happen after the read.</dd>"),x}var c4=n=>n.toFixed(4),Rp=n=>(n>0?"+":"")+c4(n);function l4(n,t,e,i=!1){let{plus:s,minus:r,net:o,peak:a,terms:l}=mp(n,t),c=50/Math.max(1e-12,s,-r),h=l.map((f,u)=>{let d="Neuron "+(u+1)+" \xB7 "+f,m=Math.abs(f)/Math.max(a,1e-12);return'<button type="button" title="'+d+'" aria-label="'+d+'" aria-pressed="'+(e===u)+'" class="'+(f<0?"negative":"positive")+'" style="--column:'+m+'"><i></i><span>'+(u+1)+"</span></button>"}).join("");return"<dt>32 contributions to C"+(t+1)+'</dt><dd id="summation"><div class="balance"><i style="width:'+-r*c+'%"></i><i style="width:'+s*c+'%"></i></div><div class="balanceValues"><span title="'+r+'">'+Rp(r)+'</span><strong title="'+o+'">Net '+c4(o)+'</strong><span title="'+s+'">'+Rp(s)+'</span></div><div class="weights32" role="group" aria-label="Select a routed term">'+h+'</div><output title="'+l[e]+'">N'+(e+1)+" \u2192 C"+(t+1)+" &nbsp; "+Rp(l[e])+"</output><p>"+(i?"Select a neuron to trace its routed term. The rose and mint bars show the negative and positive totals. The cylinders show the last source token.":"Rose rails sum negative terms. Mint rails sum positive ones. Tap either rail to trace its largest term by magnitude.")+"</p></dd>"}var _e=n=>n===-1/0?"\u2212\u221E":n.toFixed(4);function Vt(n,t,e=-1){return"<dt>"+n+'</dt><dd class="tensor">'+t.map((i,s)=>"<span "+(e===s?'class="term" ':"")+'title="['+s+"] "+i+'" style="background:rgba('+(i>=0?"52,220,194":"229,112,168")+","+(.08+.36*Math.abs(Math.tanh(i)))+')">'+_e(i)+"</span>").join("")+"</dd>"}function fc(n,t){return"<dt>"+n+"</dt><dd>\u03BC "+_e(t.mean)+" \xB7 \u03C3\xB2 "+_e(t.variance)+" \xB7 RMS "+_e(t.rms)+"</dd>"+Vt("Normalized",t.output)}function h4(n,t,e=0,i=n.tokens.length-1,s=0,r="Attention",o=-1,a=()=>{},l=()=>{},c=()=>{},h=()=>{},f=()=>{}){let u="Encoder MLP",d="Encoder norm",m="Source input",x=G=>G===u||G===m||G===d,g=G=>G==="Normalization"||G===d;r===d&&!n.encoder&&(r="Normalization"),r===m&&!n.encoder&&(r="Input",o=o?.channel??0),r===u&&!n.encoder&&(r="Feed-forward");let p=G=>G==="Feed-forward"||G===u,_=["Input","Position","Normalization","Attention","KV cache","Residual","Feed-forward","Output","Quantization","Training",...n.encoder?[m,d,"Encoder",u,"Cross-attention"]:[]];t("Tensor inspector",'<div class="pickers"><select id="layer" aria-label="Block"></select><select id="token" aria-label="Token"></select><select id="head" aria-label="Head"></select></div><select id="section" aria-label="Operation"></select><select id="sourceToken" aria-label="Source token" hidden></select><select id="originKey" aria-label="Source key" hidden></select><select id="candidate" aria-label="Predicted token" hidden></select><select id="scalar" hidden aria-label="Stored scalar"></select><select id="normSite" aria-label="Normalization input" hidden></select><select id="neuron" hidden aria-label="Hidden neuron"></select><select id="channel" hidden aria-label="Residual channel"></select><dl id="data"></dl><small>'+n.cfg.checkpoint+" decoder \xB7 \u03B5 = 0.00001 \xB7 hover a value for full precision.</small>");let y=(G,$,gt)=>{let dt=document.getElementById(G);return $.forEach(Mt=>dt.add(new Option(Mt))),dt.selectedIndex=gt,dt.onchange=()=>{o=-1,q()},dt},v=y("layer",["Block 1","Block 2","Block 3"],e),M=y("token",n.tokens.map((G,$)=>$+1+" \xB7 "+G),i),S=y("head",["Head 1","Head 2","Head 3","Head 4"],s),w=y("section",_,Math.max(0,_.indexOf(r))),E=r==="Attention"?o?.band:void 0;E!==void 0&&(o=-1);let b=n.encoder?.tokens||[],T=b.length-1,A=G=>b[G]!==void 0?G:T,C=y("originKey",b.map((G,$)=>"Key "+($+1)+" \xB7 "+G),A(o?.key)),R=y("sourceToken",(n.encoder?.tokens||[]).map((G,$)=>"Source "+($+1)+" \xB7 "+G),A(r==="Encoder"||x(r)?o?.query:o?.key)),P=r==="Cross-attention"?o?.channel??0:0;["Encoder","Cross-attention"].includes(r)&&(o=-1);let L=y("candidate",n.ranking.map(G=>G.token+" \xB7 "+(100*G.p).toFixed(3)+"%"),r==="Output"?Math.max(0,o?.rank??o):0),D=n.layers[0].store.width,z=r==="Quantization"?o:null,F=y("scalar",["Largest absolute error",...Array.from({length:D},(G,$)=>n.cfg.attention==="MLA"?"Latent "+($+1):($<D/2?"Key ":"Value ")+($%(D/2)+1))],Math.min(D,(z?.scalar??-1)+1)),O=z?.bit??-1;r==="Quantization"&&(o=-1);let B=p(r),X=B?o?.index??(o>=32?o-32:0):0,rt=y("neuron",Array.from({length:32},(G,$)=>"Neuron "+($+1)),B?o?.neuron??(o>=0&&o<32?o:Vh(r===u?n.encoder.layers[e].rows[R.selectedIndex]:n.layers[e].rows[i],o>=32?X:-1)):0),ot=y("normSite",hs.slice(0,n.encoder?3:2),g(r)&&(o?.site===2&&n.encoder||o?.site===1)?o.site:0);g(r)&&typeof o=="object"&&(o=o?.channel??0);let tt=y("channel",Array.from({length:16},(G,$)=>"Channel "+($+1)),["Input","Normalization",d,"Residual"].includes(r)?Math.max(0,o):r==="Output"||r===m?o?.channel??0:r==="Cross-attention"?P:X);(["Output","Input","Normalization","Residual",m,d].includes(r)||B)&&(o=-1);let st=o?.rotor??0;function q(){L.hidden=w.value!=="Output",l(w.value==="Output"?L.selectedIndex:-1,tt.selectedIndex),v.disabled=["Output","Training"].includes(w.value),v.disabled&&(v.selectedIndex=2,M.selectedIndex=n.tokens.length-1),C.hidden=w.value!=="Encoder",R.setAttribute("aria-label",w.value==="Encoder"?"Encoder query":x(w.value)?"Source token":"Source key"),R.hidden=![m,d,"Encoder",u,"Cross-attention"].includes(w.value),M.hidden=S.hidden=x(w.value),M.disabled=w.value==="Encoder"||x(w.value)||v.disabled,S.disabled=!["Attention","Position","KV cache","Cross-attention","Encoder"].includes(w.value);let G=M.selectedIndex,$=S.selectedIndex,gt=v.selectedIndex;F.hidden=w.value!=="Quantization",ot.hidden=!g(w.value),ot.options[2]&&(ot.options[2].hidden=ot.options[2].disabled=w.value===d,w.value===d&&ot.selectedIndex===2&&(ot.selectedIndex=0)),rt.hidden=!p(w.value),tt.hidden=rt.hidden&&!["Input","Normalization","Residual","Output",m,d,"Cross-attention"].includes(w.value),w.value==="Quantization"?(O>=n.layers[gt].store.bits&&(O=-1),c(gt,G,F.selectedIndex-1,O,w.value)):w.value==="KV cache"?c(gt,G,$,-1,w.value):tt.hidden?c():c(gt,G,tt.selectedIndex,ot.hidden?rt.hidden?-1:rt.selectedIndex:ot.selectedIndex,w.value);let{cache:dt,rows:Mt}=n.layers[gt],Ft=Mt[G],{pre:V,Q:Xt}=dt[G],bt=Ft.heads[$],qt=gt?n.layers[gt-1].rows[G].output:n.input[G],wt=n.cfg.norm,Ut=()=>{if(dt[G].latent)return"One latent vector is shared by H1, H2, H3 and H4. Each head reconstructs its own key and value.";let Q=Ft.heads.flatMap((k,I)=>k.group===bt.group?["H"+(I+1)]:[]);return"Head "+($+1)+" reads KV group "+(bt.group+1)+(Q.length===1?" exclusively":", shared by "+Q.join(" + "))+"."},pt="";switch(w.value){case"Encoder":case"Cross-attention":{let Q=w.value==="Cross-attention",k=Q?G:R.selectedIndex,I=Q?R.selectedIndex:C.selectedIndex,W=$i(n,Q,gt,k,$,I),j=W.weights[I],at=W.scores[I],nt=W.weights.reduce((It,ut)=>It+ut,0);if(f(Q,gt,k,$,I),pt='<dt id="sourceRead">H'+($+1)+" \xB7 Q"+(k+1)+" \u2192 K"+(I+1)+" \xB7 "+(100*j).toFixed(3)+"%</dt><dd>"+(Q?"A target query reads every source position. This projection uses four KV heads.":n.cfg.attention==="MLA"?"Each source query can read earlier and later positions. All four heads reconstruct keys and values from the shared latent.":"Each source query can read earlier and later positions. KV group "+(W.group+1)+" of "+n.encoder.groups+".")+" The highlighted beam carries the chosen key\u2019s weight. Faint lines mark the strongest key at each other head. The four bars show the signed value mixture, with mint above zero and pink below.</dd>"+Vt(Q?"Decoder Q":"Source query",W.Q)+Vt("Encoder K",W.K)+Vt("Encoder V",W.V)+Vt("Products / \u221A4",W.scaled)+Vt("QK\u1D40 / \u221A4",W.scores,I)+"<dt>Score = "+_e(at)+" \xB7 softmax sum = "+_e(nt)+"</dt>"+Vt(Q?"Weights over source":"Bidirectional weights",W.weights,I)+Vt("Weighted V from K"+(I+1),W.contribution)+Vt("Value mixture",W.value)+Cp(n,gt,$,k,I,w.value),Q){let It=tt.selectedIndex,ut=n.encoder.layers.at(-1).rows[I].output,Ot=ho(ut,wt),Lt=wt==="LayerNorm",ft=Lt?Ot.mean:0,xt=Math.sqrt((Lt?Ot.variance:Ot.rms**2)+1e-5);pt="<dt>Memory K"+(I+1)+" \xB7 "+wt+" \xB7 C"+(It+1)+'</dt><dd id="memoryEquation">('+_e(ut[It])+" \u2212 "+_e(ft)+") / "+_e(xt)+" = "+_e(Ot.output[It])+"</dd><dd>Each gold or rose strip stores one signed channel after the last encoder block. The roof repeats the 16 channels in a grid. The decoder projects this vector into keys and values.</dd>"+pt,pt+=Vt("Source memory at K"+(I+1),n.encoder.context[I],It)+Vt("Last encoder output",ut,It)+fc("Final source "+wt,Ot)+fc(wt+" before cross-attention",Ft.cross.pre)+Vt("Cross update",Ft.cross.update)+Vt("Residual",Ft.residual)}else{let It=n.encoder.layers[gt],ut=It.rows[k];pt+=Vt("Source embedding",n.encoder.embeddings[k])+Vt("Position offset",n.encoder.offsets[k])+Vt("Encoder input",n.encoder.input[k])+fc(wt+" before source attention",It.cache[k].pre)+Vt("After attention",ut.residual)+fc(wt+" before source MLP",ut.post)+Vt("SiLU(gate) \u2299 up",ut.product)+Vt("MLP update",ut.down)+Vt("Block output",ut.output)+Vt("Final source memory",n.encoder.context[k])}break}case"Position":{pt="<dt>"+n.cfg.position+" \xB7 position "+G+"</dt>",pt+=a4(n,gt,G,$,st),n.cfg.position==="RoPE"?pt+="<dd>Each hand shows the angle of one query and key pair. Mint is the first pair, violet the second. Values use zero-based positions and radians. During Q \xB7 KV cache the moving lights sweep out those angles. The fixed hands show the endpoints.</dd>"+Vt("Pair angles \xB7 radians",hi(4,G))+Vt("Q before rotation",dt[G].q0[$])+Vt("Q after rotation",Xt[$])+Vt("K before rotation",dt[G].k0[bt.group])+Vt(dt[G].latent?"K after reconstruction and rotation":"K after storage",dt[G].K[bt.group]):pt+="<dd>"+(n.cfg.position==="None"?"No sinusoidal offsets or rotations are applied.":"Each spoke shows one of sixteen sine and cosine offsets. Mint is positive and rose is negative. Follow the lights during the Position step.")+"</dd>"+Vt("Token embedding",n.embeddings[G])+Vt("Position offset",n.offsets[G])+Vt("Embedding + offset",n.input[G]);break}case m:case"Input":{let Q=w.value===m,k=Q?n.encoder:n,I=Q?R.selectedIndex:M.selectedIndex,W=gt?k.layers[gt-1].rows[I].output:k.input[I],j=tt.selectedIndex,at=Math.max(0,k.tokenCount-k.tokens.length),nt=k.embeddings[I][j],It=k.offsets[I][j];pt="<dt>"+(k.tokenCount?(Q?"Source ":"Token ")+(at+I+1)+" of "+k.tokenCount+(at?" \xB7 "+at+" earlier tokens omitted":""):"Empty prompt \xB7 \u2205 placeholder")+"</dt><dd>Position "+I+" \xB7 Channel "+(j+1)+'</dd><dd id="lookup">E '+nt.toFixed(6)+" + P ("+It.toFixed(6)+") = "+k.input[I][j].toFixed(6)+"</dd><dd>"+(k.cfg.position==="Sinusoidal"?"The sinusoidal position vector is added before the first block.":k.cfg.position==="RoPE"?"RoPE rotates queries and keys inside attention. The input offset is zero.":"Position is disabled. The input offset is zero.")+"</dd>"+Vt("Token embedding E",k.embeddings[I],j)+Vt("Position offset P",k.offsets[I],j)+Vt("Embedding input \xB7 "+k.cfg.position,k.input[I],j)+Vt("Block input",W,j)+"<dt>Reading the columns</dt><dd>One column per token. Longer bars show larger embedding magnitudes. Mint is positive and rose is negative. The first channel is at the top.</dd><dd>This demo groups consecutive letters and digits, splits punctuation into separate tokens and ignores spaces. It keeps the last 16 tokens. Known inputs ignore case. "+(k.cfg.checkpoint==="Trained"?"The decoder learned 20 word vectors. Unseen tokens keep a fixed initial vector for each spelling.":"The demo uses a fixed initial vector for each spelling.")+"</dd>";break}case d:case"Normalization":{let Q=tt.selectedIndex,k=w.value===d,I=ds(k?n.encoder:n,gt,k?R.selectedIndex:G,ot.selectedIndex),{input:W,stat:j,center:at,ms:nt,divisor:It}=I,ut=wt==="LayerNorm",Ot=ut?j.variance:nt,Lt=W.map(xt=>xt-at),ft=xt=>'<span title="'+xt+'">'+_e(xt)+"</span>";pt="<dt>"+(k?"Encoder \xB7 ":"")+I.name+" \xB7 "+wt+" \xB7 channel "+(Q+1)+'</dt><dd id="normEquation">('+ft(W[Q])+" \u2212 "+ft(at)+") / "+ft(It)+" = "+ft(j.output[Q])+'</dd><dt>Divisor</dt><dd id="normScale">\u221A('+(ut?"variance":"mean square")+" + \u03B5) = \u221A("+ft(Ot)+" + 0.00001)</dd><dd>"+(ut?"LayerNorm subtracts the input mean from every channel.":"RMSNorm keeps the input uncentered.")+" Values are rounded for display.</dd>"+Vt(I.name+" \xB7 input",W,Q)+(ut?Vt("Subtract the mean",Lt,Q):"")+Vt("Normalized output",j.output,Q)+Vt("Squares \xB7 before averaging",Lt.map(xt=>xt*xt),Q)+"<dt>Input statistics</dt><dd>\u03BC "+ft(j.mean)+" \xB7 \u03C3\xB2 "+ft(j.variance)+" \xB7 RMS "+ft(j.rms)+"</dd>";break}case"Training":pt=l3(n,Vt);break;case"Quantization":{let Q=n.layers[gt],{store:k}=Q,{d:I,binary:W,raw:j,packet:at,pageByte:nt,name:It,maximum:ut,rmse:Ot,errors:Lt,reference:ft}=Fh(Q,G,F.selectedIndex-1),xt=At=>At.toPrecision(7),Qt=O<0?"Choose a bit to trace it.":Ta(k,O)+" \xB7 bit "+(k.bits-1-O)+" = "+W[O],Yt=I%2?"upper":"lower";pt="<dt>"+(k.precision==="FP8"?"FP8 \xB7 E4M3FN":k.precision)+" \xB7 "+It+'</dt><dd id="quantEquation">Before storage '+xt(ft[I])+"<br>"+(k.header?(k.precision==="FP8"?kh(at.codes[I]):at.codes[I])+" \xD7 "+xt(at.scale)+" = ":"Stored ")+xt(at.values[I])+"<br>Signed error "+xt(Lt[I])+'</dd><dd id="bits" data-bit="'+O+'">'+[...W].map((At,ee)=>'<button data-kind="'+Ta(k,ee)+'" aria-pressed="'+(O===ee)+'" aria-label="'+Ta(k,ee)+" bit "+(k.bits-1-ee)+" equals "+At+'">'+At+"</button>").join("")+'</dd><dd id="bitDetail">'+Qt+"<br>Page "+(1+Math.floor(G/k.pageSize))+" \xB7 byte offset "+nt+(k.bits===4?" \xB7 "+Yt+" half of 0x"+j.toString(16).padStart(2,"0"):k.bits===32?" \xB7 little-endian storage":"")+"</dd><dd>Largest error "+xt(ut)+" \xB7 RMS error "+xt(Ot)+" over "+ft.length+" stored values.</dd><dd>Blue shows the original magnitude and amber the stored magnitude. Rose lamps mark negative values. Read the dial clockwise from the top. Rose is the sign, gold the exponent, blue the fraction and mint the remaining integer bits. A raised light is a one.</dd>"+Vt("Before storage",ft,I)+Vt("After storage",at.values,I)+Vt("Signed errors",Lt,I);break}case"KV cache":{let Q=n.layers[gt].store,k=C0(Q,G);pt="<dt>"+n.cfg.layout+" \xB7 "+n.cfg.precision+"</dt><dd>Page "+(1+Math.floor(G/Q.pageSize))+" of "+Q.pages.length+" \xB7 slot "+(G%Q.pageSize+1)+" of "+Q.pageSize+"<br>"+Q.bytes+" bytes in this block \xB7 "+n.reuse+" prefix tokens reused</dd><dd id='occupancy'>"+Q.count+" / "+Q.pageSize*Q.pages.length+" slots \xB7 "+Q.count*Q.stride+" B used \xB7 "+(Q.bytes-Q.count*Q.stride)+" B padding</dd><dd>"+Ut()+(dt[G].latent?" Amber lamps show the latent channels.":" Blue lamps show keys and violet lamps show values.")+" Each lamp gets brighter with magnitude.</dd>",Q.header&&(pt+="<dt>Per-token scale</dt><dd>"+k.scale+"</dd>"+Vt(Q.precision==="FP8"?"E4M3FN \xB7 unsigned bytes":"Signed codes",k.codes)),pt+=Vt(dt[G].latent?"Latent KV":"All keys, then values",k.values)+Vt("Head key",dt[G].K[bt.group])+Vt("Head value",dt[G].V[bt.group]);break}case"Attention":{let Q=bt.group;pt="<dt>"+n.cfg.attention+" \xB7 "+n.cfg.mask+(dt[G].latent?" \xB7 H"+($+1)+" reconstruction":" \xB7 KV group "+(Q+1))+"</dt><dd>"+Ut()+"</dd>"+(E!==void 0?'<dt id="queryRing">Query globe \xB7 H'+($+1)+'</dt><dd>The four bands run from top to bottom. Mint is positive, rose negative. Longer lights mean larger magnitudes.</dd><dd id="queryChannels" role="group" aria-label="Query channels">'+Xt[$].map((k,I)=>'<button type="button" title="'+k+'" data-sign="'+(k<0?"negative":"positive")+'">C'+(I+1)+"<span>"+_e(k)+"</span></button>").join("")+"</dd><dd>"+$h+"</dd>":"")+"<dd>"+n.reuse+" cached prefix tokens reused</dd>"+(n.cfg.position==="RoPE"?Vt("Q before RoPE",dt[G].q0[$])+Vt("K before RoPE",dt[G].k0[Q])+Vt("Rotation angles \xB7 radians",hi(4,G)):"")+(E===void 0?Vt("Q \xB7 query",Xt[$]):"")+Vt("K \xB7 this token",dt[G].K[Q])+Vt("V \xB7 this token",dt[G].V[Q])+(dt[G].latent?Vt("Latent KV",dt[G].latent):"")+Vt("QK\u1D40 / \u221A4",dt.map(k=>Ln(Xt[$],k.K[Q])/2))+Vt("After mask",bt.scores)+Vt("Softmax weights",bt.weights)+Vt("\u03A3 weight \xD7 V",bt.value)+Vt("Concatenate heads \xB7 project",Ft.attention)+Cp(n,gt,$,G,o,w.value);break}case"Residual":{let Q=tt.selectedIndex,k=(I,W,j)=>_e(I[Q])+" + ("+_e(W[Q])+") = "+_e(j[Q]);pt="<dt>Channel "+(Q+1)+' \xB7 residual additions</dt><dd id="residualEquation">Self \xB7 '+k(qt,Ft.attention,Ft.selfResidual)+(Ft.cross?"<br>Cross \xB7 "+k(Ft.selfResidual,Ft.cross.update,Ft.residual):"")+"<br>MLP \xB7 "+k(Ft.residual,Ft.down,Ft.output)+"</dd><dd>Each strand carries one channel. Height at a junction gives its value on a shared scale. Amber, rose and violet show the attention, cross-attention and feed-forward updates.</dd>"+Vt("x",qt,Q)+Vt("Attention",Ft.attention,Q)+Vt("x + self-attention",Ft.selfResidual,Q)+(Ft.cross?Vt("Cross update",Ft.cross.update,Q)+Vt("r after cross-attention",Ft.residual,Q):"")+Vt("MLP",Ft.down,Q)+Vt("y = r + MLP",Ft.output,Q);break}case u:case"Feed-forward":{let Q=w.value===u?n.encoder.layers[gt].rows[R.selectedIndex]:Mt[G],k=rt.selectedIndex,I=tt.selectedIndex,W=Q.downWeights[I],j=W.map((It,ut)=>It*Q.product[ut]),at=Q.gate[k],nt=at/(1+Math.exp(-at));pt="<dt>"+n.cfg.mlp+" \xB7 neuron "+(k+1)+" \u2192 channel "+(I+1)+'</dt><dd id="mlpEquation">SiLU('+_e(at)+") = "+_e(nt)+"<br>"+_e(nt)+" \xD7 "+_e(Q.up[k])+" = "+_e(Q.product[k])+"<br>\xD7 W\u2193 = "+_e(Q.product[k])+" \xD7 "+_e(W[k])+" = "+_e(j[k])+'<br><span id="routedTerm" title="'+j[k]*Q.routing[Q.expert]+'">N'+(k+1)+" \u2192 C"+(I+1)+" \xB7 "+_e(j[k])+" \xD7 "+_e(Q.routing[Q.expert])+" = "+_e(j[k]*Q.routing[Q.expert])+"</span><br>\u03A3\u2083\u2082 \xD7 route = "+_e(Ln(W,Q.product))+" \xD7 "+_e(Q.routing[Q.expert])+" = "+_e(Q.down[I])+"</dd><dd>One routed term feeds the selected channel. The last line sums all 32 terms with the same route weight. Height scales by the peak magnitude of each bank. A rose ring at the base and cap marks a negative value.</dd>"+l4(Q,I,k,w.value===u)+(Q.routing.length>1?Vt("Router \xB7 expert "+(Q.expert+1),Q.routing,Q.expert):"")+Vt("Gate",Q.gate,k)+Vt("Up",Q.up,k)+Vt("SiLU(gate) \u2299 up",Q.product,k)+Vt("Down row \xB7 weights",W,k)+Vt("Terms before routing",j,k)+Vt("Down \xB7 weighted output",Q.down,I);break}case"Output":{let Q=tt.selectedIndex,{item:k,weights:I,products:W,state:j,shifted:at,total:nt,numerator:It,max:ut}=Ws(n,L.selectedIndex);pt="<dt>Unembedding \xB7 "+k.token+"</dt><dd id='logit'>Logit "+_e(k.logit)+" \xB7 T "+n.cfg.temperature.toFixed(2)+" \xB7 softmax(logits / T) \u2192 "+(100*k.p).toFixed(3)+"%</dd><dt>Channel "+(Q+1)+' \xB7 weight \xD7 state</dt><dd id="projectionFactor" title="'+I[Q]+" \xD7 "+j[Q]+" = "+W[Q]+'">'+_e(I[Q])+" \xD7 "+_e(j[Q])+" = "+_e(W[Q])+"</dd>"+Vt("W \xD7 final state \xB7 16 terms",W,Q)+'<dd>Sum the 16 terms to get this logit. On the projection wall, each column is a word. Channel one is at the bottom. Gold adds and violet subtracts. Ring length shows magnitude relative to the largest of all 304 products.</dd><dt>Stable softmax</dt><dd id="posterior" title="'+It+" / "+nt+" = "+k.p+'">Logit / T \u2212 max = '+_e(k.logit/n.cfg.temperature)+" \u2212 ("+_e(ut)+") = "+_e(at)+"<br>exp("+_e(at)+") / \u03A3 exp = "+_e(It)+" / "+_e(nt)+"<br>p = "+k.p.toPrecision(7)+"</dd><dt>Probability tower \xB7 rank "+(L.selectedIndex+1)+"</dt><dd>The line connects this word to its projection column. Above the plinth, height is proportional to "+(n.heightScale==="Linear"?"p, the sampling probability.":"\u221Ap, the square root of the sampling probability. This makes small values easier to see.")+" The tallest word sets the scale. The sampler always uses p.</dd>"+fc("Final token \xB7 "+wt,n.final)+Vt("Unembedding row",I,Q)+"<dt>Vocabulary \xB7 logit \xB7 probability</dt>"+n.ranking.map((Ot,Lt)=>'<button class="prob" aria-pressed="'+(Lt===L.selectedIndex)+'" style="--p:'+Ot.p*100/n.ranking[0].p+'%"><b>'+Ot.token+"</b><span>"+_e(Ot.logit)+"</span><span>"+(100*Ot.p).toFixed(3)+"%</span></button>").join("");break}}w.value==="Attention"?a(gt,$,G,o):a();let Nt=document.getElementById("data");if(Nt.innerHTML=pt,w.value==="Attention"&&E!==void 0){let I=function(W){E=W;let j=4*$+W;Qh({layer:gt},n,G,"Q",j),k.querySelector("summary").textContent="Trace Q \xB7 H"+($+1)+" \xB7 C"+(W+1)+" \xB7 16 products",Q.forEach((at,nt)=>at.setAttribute("aria-pressed",String(W===nt)))},Q=Nt.querySelectorAll("#queryChannels button"),k=document.getElementById("dotTerms");k.hidden=!1,I(E),Q.forEach((W,j)=>W.onclick=()=>{I(j),k.open=!0})}Nt.querySelectorAll("#scoreNote button").forEach((Q,k)=>{Q.onclick=()=>{w.value==="Encoder"?C.selectedIndex=k:w.value==="Cross-attention"?R.selectedIndex=k:o=k;let I=Nt.closest("aside"),W=Q.getBoundingClientRect().top;q();let j=Nt.querySelectorAll("#scoreNote button")[k];I.scrollTop+=j.getBoundingClientRect().top-W,j.focus({preventScroll:!0})}});let Pe=Nt.querySelector("#pairPlane");if(Pe&&(Pe.onchange=()=>{st=Pe.selectedIndex,q(),document.getElementById("pairPlane").focus({preventScroll:!0})}),w.value==="Output"){let Q=Nt.querySelector(".tensor");Q.id="logitTerms",Array.from(Q.children).forEach((k,I)=>{let W=document.createElement("button");W.type="button",W.setAttribute("aria-label","Channel "+(I+1)+" \xB7 "+k.title.split(" ")[1]),W.setAttribute("aria-pressed",String(I===tt.selectedIndex)),k.replaceWith(W),W.append(k),W.onclick=()=>{let j=W.getBoundingClientRect().top;tt.selectedIndex=I,q();let at=Nt.querySelector("#logitTerms").children[I];Nt.closest("aside").scrollTop+=at.getBoundingClientRect().top-j,at.focus({preventScroll:!0})}})}if(p(w.value)){let Q=()=>Nt.querySelectorAll(".weights32 button");Q().forEach((k,I)=>k.onclick=()=>{let W=Nt.closest("aside"),j=k.getBoundingClientRect().top;rt.selectedIndex=I,q();let at=Q()[I];W.scrollTop+=at.getBoundingClientRect().top-j,at.focus({preventScroll:!0})})}if(w.value==="Training"&&eu(document.getElementById("trainingControls"),n,Q=>{let k=document.activeElement?.id;h(Q),q(),k&&document.getElementById(k)?.focus({preventScroll:!0})},!0),w.value==="Quantization"&&Nt.querySelectorAll("#bits button").forEach((Q,k)=>Q.onclick=()=>{O=k,q(),Nt.querySelectorAll("#bits button")[k].focus({preventScroll:!0})}),w.value==="Output"&&Nt.querySelectorAll(".prob").forEach((Q,k)=>Q.onclick=()=>{L.selectedIndex=k,q(),L.closest("aside").scrollTop=0}),w.value==="Attention"){let Q=document.createElement("div");if(Q.className="heat",Q.style.setProperty("--n",Mt.length),Mt.forEach((k,I)=>k.heads[$].weights.forEach((W,j)=>{let at=document.createElement("button");at.style.background=W?"rgba(83,242,216,"+(.12+W*.88)+")":"#472838",at.title="Query "+(I+1)+" \u2192 key "+(j+1)+" \xB7 "+W,at.setAttribute("aria-label",at.title),at.onclick=()=>{M.selectedIndex=I,o=j,q()},I===G&&(at.style.outline="1px solid white"),I===G&&j===o&&at.classList.add("chosen"),Q.append(at)})),Nt.insertAdjacentHTML("afterbegin",'<dt>Queries \u2193 \xB7 keys \u2192</dt><dd id="edge">Select a square. Rose means masked.</dd>'),Nt.firstChild.after(Q),o>=0){let k=document.getElementById("edge"),I=dt[o],W=Ln(Xt[$],I.K[bt.group])/2;k.textContent="Q"+(G+1)+" \u201C"+n.tokens[G]+"\u201D \u2192 K"+(o+1)+" \u201C"+n.tokens[o]+"\u201D \xB7 "+_e(W)+(bt.weights[o]===0?" \xB7 masked to \u2212\u221E":"")+" \xB7 "+(100*bt.weights[o]).toFixed(3)+"%",k.insertAdjacentHTML("afterend",Vt("Selected key",I.K[bt.group])+Vt("V \xD7 attention weight",I.V[bt.group].map(j=>j*bt.weights[o])))}}}q()}var H=n=>document.querySelector(n),i9={search:"M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",settings:"M3 6h4m4 0h10M3 12h10m4 0h4M3 18h6m4 0h8M7 4h4v4H7zM13 10h4v4h-4zM9 16h4v4H9z",book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14",home:"M3 10 12 2l9 8v11h-6v-7H9v7H3Z",terminal:"M4 6l6 6-6 6m9 0h7",loop:"M4 11V6h16l-4-4m4 11v5H4l4 4",play:"M6 3v18l14-9Z"};function _4(){document.querySelectorAll("i[data-icon]").forEach(n=>n.outerHTML='<svg viewBox="0 0 24 24"><path d="'+i9[n.dataset.icon]+'"/></svg>')}_4();var Yn=[["Overview",-1.6,"#64f7dc"],["Embedding",-13,"#62efd6"],["Position",-10.8,"#54d6f7"],["Normalization",-9.6,"#66bcff"],["Attention",-8,"#82a0ff"],["KV cache",-8,"#6699ee"],["Residual",-.9,"#a89bff"],["Feed-forward",2.2,"#ce91ff"],["Output",13.5,"#ffc778"],["Training",2.65,"#ff94ab"],["Quantization",10.5,"#ffb986"]],gi=await i3(n=>{H("#boot").firstChild.textContent="Loading stations \xB7 "+n+" of 256\u2026 "}).catch(n=>{throw H("#boot").firstChild.textContent="The station library is incomplete. ",H("#retryScene").hidden=!1,n});H("#boot").firstChild.textContent="Starting WebGL\u2026 ";function s9(){try{return i4(H("#world"))}catch(n){throw H("#boot").firstChild.textContent="WebGL 2 is unavailable. Enable acceleration or ",n}}var Re,Up=c3(),Xe={...zh},_t=s9(),tr=H("#prompt"),zp=U2(tr),kn=f3(_t),Lr=A2({flight:Xu,pause:()=>an.review.active()?an.review.toggle():Ae.active()?Ae.pause():ae!==null&&ns()}),kr=8e3,pn=null,u4="Auto",$s="Auto";function Li(){kn.end(),document.body.classList.remove("riding"),H("#ride").setAttribute("aria-pressed","false")}function Xu(){if(H("#tip").hidden=!0,kn.active()){Li(),Ue(0);return}Qe(),_t.dock(null),Qu(),kr=16500,mn=-1,H("#headbar").hidden=!0,Je=!1,an.load(null),_t.gates(0),H("#gatebar").hidden=!0,_t.expand(),_t.selectEdge(),_t.cell(),kn.begin(),document.body.classList.add("riding"),H("#ride").setAttribute("aria-pressed","true")}H("#ride").onclick=Xu;H("#rowScope").onchange=R4;for(let n of["mask","attention"]){let t=H("#deck-"+n);t.onchange=()=>{Xe[n]=t.value,Sn(),H("#phase").textContent=t.value+" active"}}var ct,ae=null,Jt=0,sn=!1,Je=!1,An=null,vn=-1,Ia=!1,Po="",Fn,d4,f4,ts,ni;function qu(){ct===d4&&f4===ct.ranking&&Fn.duration===kr||(d4=ct,f4=ct.ranking,Fn=t3(ct,kr))}function Ip(n){return Jt===3&&!Re&&n.section==="Normalization"&&!n.source&&$e===n.layer}function b4(n){if(Ip(n)){let{row:t,key:e}=Kn.inspect();if(n.site===e.site&&t>=n.skip)return t}return n.tokens.length-1}function M4(n,t=ts){if(ae===null||!t||!Fn.steps.includes(t.step))return;pn===null&&ns(),td(t.elapsed),Re&&Qe();let e=Ip(t.step),i=e?Kn.inspect().key.channel:0;e&&(n??=b4(t.step)),ni=Xf(Un,Op,ns,n,(s,r,o)=>{Ip(s)&&Kn.match(r,o,s.site)},i),ni(t,Fn.steps,ct)}var Yu=1;function Lp(n){return ae===null?0:Math.max(0,((pn??n)-ae)*Yu)}function r9(n){if(!Number.isFinite(n)||n<.1||n>2)return;let t=pn??Io??performance.now();ae!==null&&(ae=t-Lp(t)/n),Yu=n}function Op(n){if(ae===null||qn)return;pn===null&&ns(),qu();let t=Fn.steps.indexOf(ts?.step);td(Fn.seek(Math.max(0,t)+n)),ni&&ni(ts,Fn.steps,ct)}var S4=C2(r9,Op);H("#readout").onclick=()=>M4();var on=null,qn=!1;function Ms(){on=null,qn=!1,H("#phase").disabled=!0,H("#phase").title=""}function w4(){on&&(qn&&pn===null&&ns(),W2(on,Un,qn?()=>{Qe(),pn!==null&&ns()}:null))}H("#phase").onclick=w4;function T4(n=performance.now(),t=!1){let e=Bh(ct),i=e.token;on={...e,started:n,elapsed:0,count:ct.tokenCount,loop:t,heightScale:ct.heightScale,temperature:ct.cfg.temperature,cfg:{...ct.cfg}},H("#phase").disabled=!1,H("#phase").title="Inspect the random draw",tr.value=(Po?Po+" ":"")+i,zp.settle();let s=e.p;H("#phase").textContent="Sampled \u201C"+i+"\u201D \xB7 "+(100*s).toFixed(2)+"%",H("#readout").textContent=ct.ranking.slice(0,3).map(r=>r.token+" "+(100*r.p).toFixed(1)+"%").join("   \xB7   "),H("#readout").hidden=!1}var Dp;tr.addEventListener("input",E4);tr.addEventListener("compositionend",E4);function E4(n){bs&&Qe(),Ms(),ae!==null&&Di(),Ae.active()&&Ae.end(),clearTimeout(Dp),n.isComposing||(Dp=setTimeout(()=>Sn(ct),220)),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input"}_t.install(gi,Yn);function A4(){if(!H("#bytes"))return;let n=ct.layers[0].store;H("#bytes").textContent=n.bytes*3+" bytes allocated across 3 decoder self-attention KV stores \xB7 "+n.pages.length+" "+(n.pages.length===1?"page":"pages")+" per block \xB7 "+n.stride+" bytes per token per block. Includes padding and scales. Inspector copies excluded."}function Bp(){let n=H("#leaders");n.replaceChildren(),ct.ranking.slice(0,3).forEach(({token:t,p:e},i)=>{let s=document.createElement("button");s.textContent=t+" "+(100*e).toFixed(1)+"%",s.onmouseenter=()=>_t.outline(i),s.onmouseleave=()=>{H("aside").hidden&&_t.outline()},s.onclick=()=>Fr(ct,Un,2,ct.tokens.length-1,0,"Output",i),n.append(s)}),H("#degree").textContent=Xe.temperature.toFixed(2)}H("#heightScale").onchange=n=>{ct.heightScale=n.target.value,on&&(on={...on,heightScale:ct.heightScale}),_t.build(ct)};var gc=0;H("#temperature").oninput=n=>{on&&(qn&&Di(),Ms(),H("#phase").textContent="Temperature changed",H("#readout").hidden=!0),Xe.temperature=Number(n.target.value),ct.cfg.temperature=Xe.temperature,Object.assign(ct,I0(ct,Xe.temperature)),Bp(),cancelAnimationFrame(gc),gc=requestAnimationFrame(()=>{gc=0,_t.build(ct)})};function Sn(n,t=!1){clearTimeout(Dp);let e=tr.value.trim();if(!ct||t&&ct.reuse||e!==Po||JSON.stringify(Xe)!==JSON.stringify(ct.cfg)){Ms(),Po=e,cancelAnimationFrame(gc),gc=0;let s=ct?.tokens.length;if(ct=Up.attach(Oh(Po,Xe,n)),ct.heightScale=H("#heightScale").value,_t.build(ct),sn&&es.load(ct),Je&&an.load(ct,$e),vn>=0&&s!==ct.tokens.length&&(vn=Math.min(vn,ct.tokens.length-1),!Qs&&!kn.active()&&I4(!1)),An&&!Qs&&!kn.active()&&s!==ct.tokens.length&&Zu(!1),mn>=0&&s!==ct.tokens.length&&!Qs){let r=ws;Ue(4,!1,Gt(-8+mn*7,0,0)),Do(r)}}C4(),Bp(),H("#sourceNav").hidden=!ct.encoder;let i=H("#mini");i.classList.toggle("pair",!!ct.encoder),i.setAttribute("aria-label",ct.encoder?"Minimap. Encoder above, cross-attention between stacks and decoder below. Enter opens the flight map.":"Minimap. Choose a location in the decoder. Enter opens the flight map."),A4(),Ju(),!H("aside").hidden&&H("#compare")&&U4(),!H("aside").hidden&&H("#layer")&&Fr(ct,Un,H("#layer").selectedIndex,Math.min(ct.tokens.length-1,H("#token").selectedIndex),H("#head").selectedIndex,H("#section").value,["Encoder","Cross-attention"].includes(H("#section").value)&&Nn?{query:Nn.q,key:Nn.k,channel:H("#channel").selectedIndex}:H("#section").value==="Output"?{rank:H("#candidate").selectedIndex,channel:H("#channel").selectedIndex}:["Feed-forward","Encoder MLP","Source input"].includes(H("#section").value)?{query:H("#sourceToken").selectedIndex,channel:H("#channel").selectedIndex,index:H("#channel").selectedIndex,neuron:H("#neuron").selectedIndex}:H("#section").value==="Quantization"?{scalar:H("#scalar").selectedIndex-1,bit:Number(H("#bits")?.dataset.bit??-1)}:["Encoder norm","Normalization"].includes(H("#section").value)?{query:H("#sourceToken").selectedIndex,site:H("#normSite").selectedIndex,channel:H("#channel").selectedIndex}:["Input","Residual"].includes(H("#section").value)?H("#channel").selectedIndex:-1),_c()}function kp(){return $s==="Last query"||$s==="Auto"&&ct.tokens.length>8}function C4(){for(let n of["mask","attention"])H("#deck-"+n).value=ct.cfg[n];_t.scope(kp()?ct.tokens.length-1:-1),H("#rowScope").value=kp()?"Last query":"All queries",H("#rowScope").title=$s==="Auto"?"Auto shows the last query above eight tokens":$s,H("#beamScope")&&(H("#beamScope").value=$s),_c()}function R4(n){$s=n.target.value,C4()}function _c(){if(Ke&&ct.encoder){H("#meta").textContent="Block "+($e+1)+" / "+ct.encoder.tokens.length+" source \xB7 "+ct.tokens.length+" target";return}let n=ct.tokens.length,t=Yn[Jt][0],e=n===1?" token":" tokens";H("#meta").textContent=mn>=0||Je?"Block "+((Je?$e:mn)+1)+" / "+ct.cfg.attention+" \xB7 "+n+e:Jt?([3,5,6,7,10].includes(Jt)?"Block "+($e+1):"Decoder")+" / "+t+" \xB7 "+n+e:ct.encoder?"3 + 3 blocks \xB7 "+ct.encoder.tokens.length+" source \xB7 "+n+" target":"3 layers \xB7 4 heads \xB7 "+n+" tokens \xB7 "+gi.length+" entries",kp()&&(mn>=0||!Jt)&&(H("#meta").textContent+=" \xB7 Q"+n),ct.lesson.steps>0&&(H("#meta").textContent+=" \xB7 "+ct.lesson.steps+" SGD")}var Qs=!1;function Ss(n=!0){H("#tip").hidden=!0,n!==Qs&&(Qs=n,document.body.classList.toggle("free-camera",n))}var mn=-1,ws=-1;function Do(n){ws=n,_t.selectEdge(mn,n),H("#headbar").querySelectorAll("button:not(#scoreEnter)").forEach((t,e)=>t.setAttribute("aria-pressed",String(e-1===n)))}for(let n=-1;n<4;n++){let t=document.createElement("button");t.textContent=n<0?"All":"H"+(n+1),t.style.setProperty("--tone",Ii[n]||"#d4e3fa"),t.setAttribute("aria-label",n<0?"All heads":"Isolate head "+(n+1)),t.onclick=()=>Do(n===ws?-1:n),H("#headbar").append(t)}var Kn=Xm(_t.selectChannel),Vp=(n,t,e,i)=>{Fr(ct,Un,n,e,t,"Attention",i),H("#scoreNote")?.scrollIntoView({block:"center",behavior:"instant"})},an=a2(_t.selectEdge,n=>{let t=$e,e=n?Math.max(0,ws):an.state().head;Ue(4,!1,Gt(-8+t*7,.5,0),null,n?"scores":null),n?an.choose(e,-1,-1):Do(e),history.pushState(null,"","#flight/"+(n?"scores":"4")+"/"+(t+1))},Vp,_t.previewScore);function Fr(n,t,e,i,s,r,o=-1){h4(n,t,e,i,s,r,o,(a,l,c,h)=>{if(Je){if(a==null)return;a!==$e&&(Ue(4,!1,Gt(-8+a*7,.5,0),null,"scores"),history.replaceState(null,"","#flight/scores/"+(a+1))),an.choose(l,c,h)}else a==null?_t.selectEdge(mn,ws):(mn>=0&&mn!==a&&(Ue(4,!1,Gt(-8+a*7,5.43,0)),history.replaceState(null,"","#flight/4/"+(a+1))),_t.selectEdge(a,l,c,h))},(a,l)=>sn?es.match(a,l):_t.outline(a,l),(a,l,c,h,f)=>{if(f&&f!==(Jt===1?"Input":Yn[Jt][0])){_t.selectChannel();return}a!=null&&[3,5,6,7,10].includes(Jt)&&$e!==a&&(Ue(Jt,!1,Gt(-9.6+a*7,0,0)),history.replaceState(null,"","#flight/"+Jt+"/"+(a+1))),Jt===1&&f==="Input"?La(l,c):Jt===3&&f==="Normalization"?Kn.match(l,c,h):_t.selectChannel(l,c,h)},ju,(a,l,c,h,f)=>{if(!n.encoder||!Ke)return;let u=a?"cross":"encoder";(Ke!==u||l!==$e)&&ki(u,!1,l,!0),Lo(c,h,f)})}var $e=0,Ke=null,Nn=null,Nr=-1,Ur=0;function Ku(){return ct.tokens[Nr]?Nr:ct.tokens.length-1}function P4(){return v2(innerWidth,innerHeight,ct.tokens.length,vn)}function I4(n){let{position:t,offset:e}=P4();_t.fly(t,e,n)}function Wu(n){if(Re||Ae.active()||ae!==null)return;let t=Math.max(-1,Math.min(ct.tokens.length-1,n));Ue(2,!1,null,null,t),history.replaceState(null,"",t<0?"#flight/2":"#flight/2/dial?view=1&q="+(1+t)+"&position="+Xe.position)}function o9(n){let t=document.createElement("select");t.id="dialToken",t.setAttribute("aria-label","Focus position dial"),t.add(new Option("All dials")),ct.tokens.forEach((e,i)=>t.add(new Option(1+i+" \xB7 "+e))),t.selectedIndex=1+vn,t.onchange=()=>Wu(t.selectedIndex-1),n.append(t)}function L4(){return f2(innerWidth,innerHeight,ct.tokens.length,Ku(),An==="zoom")}function Zu(n){let{position:t,offset:e}=L4();_t.fly(t,e,n)}function D4(n){Re||Ae.active()||(ae!==null&&Di(),Ue(1,!1,null,null,n),history.pushState(null,"","#flight/1"+(n?"/"+n:"")))}function La(n,t){Nr=n<ct.tokens.length?n:-1,Ur=t;let e=Ku();if(_t.selectChannel(e,t),An&&_t.cell(e,t),H("#lane")){H("#lane").selectedIndex=e,H("#component").selectedIndex=t;let i=s=>s.toFixed(4);H("#sum").textContent="E "+i(ct.embeddings[e][t])+" + P ("+i(ct.offsets[e][t])+") = "+i(ct.input[e][t])}}function a9(n){function t(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let e=t("inputView","Embedding view",["Bars","Tokens","Zoom"]),i=[null,"tokens","zoom"];e.selectedIndex=i.indexOf(An),e.onchange=()=>D4(i[e.selectedIndex]);let s=t("lane","Input token",ct.tokens.map((l,c)=>c+1+" \xB7 "+l)),r=t("component","Embedding channel",Array.from({length:16},(l,c)=>"Ch "+(c+1))),o=document.createElement("output");o.id="sum",n.append(o),s.onchange=r.onchange=()=>{La(s.selectedIndex,r.selectedIndex),An==="zoom"&&(Ss(!1),Zu(!1))},La(Nr,Ur);let a=t("embeddingMode","Position encoding",["RoPE","Sinusoidal","None"]);a.value=ct.cfg.position,a.onchange=()=>{Xe.position=a.value,Sn(),H("#phase").textContent="Embedding \xB7 "+Xe.position}}function ju(n){ae!==null&&Di(),tr.value.trim()!==Po&&Sn();let t=ct.lesson;Ms(),Up.change(ct,n),_t.build(ct),Bp(),_c(),Ju(),H("#readout").hidden=!0,H("#phase").textContent=n==="step"?"Loss "+t.before.toFixed(3)+" \u2192 "+ct.lesson.before.toFixed(3):n==="reset"?Xe.checkpoint+" weights restored":"Target \u201C"+ct.vocab[ct.lesson.target]+"\u201D \xB7 "+ct.lesson.method}function Ju(){let n={1:["position","RoPE","Sinusoidal","None"],2:["position","RoPE","Sinusoidal","None"],3:["norm","RMSNorm","LayerNorm"],5:["layout","Dense","Paged"],7:["mlp","SwiGLU","MoE"],10:["precision","FP32","FP8","INT8","INT4"]},t=H("#gatebar");if(Ke&&ct.encoder&&!Re){t.hidden=!1,y9(t);return}let e=n[Jt];if(Jt===9&&!Re){t.hidden=!1,eu(t,ct,ju);return}if(t.hidden=!e||!!Re,t.hidden&&Jt!==3)return;t.replaceChildren(),Jt===1&&a9(t);let[i,...s]=e;if(Jt===5)for(let[r,o,a]of[["attention","KV grouping",["MHA","GQA","MQA","MLA"]],["precision","KV precision",["FP32","FP8","INT8","INT4"]]]){let l=document.createElement("select");l.id="vault-"+r,l.setAttribute("aria-label",o),a.forEach(c=>l.add(new Option(c))),l.value=ct.cfg[r],l.onchange=()=>{Xe[r]=l.value,Sn(),H("#phase").textContent=Xe[r]+" active"},t.append(l)}for(let r of s){let o=document.createElement("button");o.type="button",o.textContent=r,o.setAttribute("aria-pressed",String(ct.cfg[i]===r)),o.onclick=()=>{Xe[i]=r,Sn(),H("#readout").hidden=!0,H("#phase").textContent=r==="None"?"Position disabled":r+" active",t.querySelectorAll("button").forEach(a=>a.setAttribute("aria-pressed",String(a.textContent===r)))},t.append(o)}Jt===2&&o9(t),Jt===3&&Kn.mount(t,ct)}var c9=[null,[-7,8,6],[-7,3,8],[-7,4,10],[-10,3.05,5.65],[-2,1,7],[-3,4,9],[-5,7,9],[13.75,6.2,10.5],[-2,1,8],[-2,1,6]],xc=null,pc,es=S2({fly:({target:n,offset:t},e)=>{Ss(!1),_t.fly(Gt(...n),Gt(...t),e)},inspect:n=>Fr(ct,Un,2,ct.tokens.length-1,0,"Output",n),outline:_t.outline});function Ue(n,t=!1,e=null,i=null,s=null){_t.cell(),An=n===1&&!Re&&(s==="zoom"||s==="tokens")?s:null,document.body.classList.toggle("token-view",!!An),sn=n===8&&s==="logits",Je=n===4&&!Re&&s==="scores",vn=n===2&&!Re&&Number.isInteger(s)?Math.max(-1,Math.min(s,ct.tokens.length-1)):-1,Ke=sn||An||Je||n===2?null:s,H("#projector").hidden=H("#focusTerm").hidden=!sn,document.body.classList.toggle("projecting",sn);let r=H("#project");r.title=sn?"Show probability skyline":"Inspect the projection wall",r.textContent=sn?"Skyline":"Logits",Ke||(Nn=null),Li(),Jt===3&&n!==3&&(Kn.reset(),_t.selectChannel()),xc&&n===3&&Kn.reset(),Jt=n,Re||_t.dock(null,t),n!==1&&(Nr>=0||Ur!==0)&&(Nr=-1,Ur=0,_t.selectChannel()),Ss(!1),_t.outline(),H("#prediction").hidden=n!==8||!!Re;let o=n===4&&!Je&&!Re&&(e?.z??0)>-4,a=Math.max(0,Math.min(2,Math.floor(((e?.x??Yn[n][1])+10)/7)));mn=o?a:-1,H("#headbar").hidden=mn<0,Je||Do(-1),an.load(Je?ct:null,a),_t.expand(mn,t),$e=a;let l=!An&&!Re&&[1,2,3,5,6,7,9,10].includes(n);if(_t.gates(Je?14:sn?13:Ke?Ke==="cross"?12:11:l||o?n:0,a,t),l&&n===1){let f=innerWidth/innerHeight;e=Gt(-13.48,2.82,0),i=(f<.76?Gt(-11.8,1.64,.92):Gt(-12.56,2.46,3.76)).multiplyScalar(Math.max(1,1.03/f,Math.min(1.41,720/innerHeight)))}else if(l&&n===6)e=Gt(-7.9+7*a,-1.35,7.63),i=Gt(-4.5,6.9,14.3).multiplyScalar(Math.max(1,1.02*innerHeight/innerWidth,Math.min(1.3,720/innerHeight)));else if(l&&n===9)e=Gt(2.65,-2.15,7.45),i=Gt(-2.62,8.17,15.12).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,732/innerHeight)));else if(l&&n===10)e=Gt(-3.5+a*7,-1.34,7.94),i=Gt(-3.55,4.52,12.44).multiplyScalar(Math.max(1,1.1*innerHeight/innerWidth,Math.min(1.36,720/innerHeight)));else if(l&&n===5)e=Gt(-8+a*7,-1.33,7.54),i=Gt(-3.28,1.68,13.64).multiplyScalar(Math.max(1,1.04*innerHeight/innerWidth,Math.min(1.3,714/innerHeight)));else if(l&&n===7)e=Gt(-4.7+a*7,5.86+1.37,0),i=Gt(-3.25,9.25,14.05).multiplyScalar(Math.max(1,.94*innerHeight/innerWidth));else if(l&&n===3)({position:e,offset:i}=Wm(a,innerWidth,innerHeight));else if(l){let u=innerWidth/innerHeight;e=Gt(-10.75,ct.tokens.length>6?4.74:4.02,0),i=u<.8?Gt(-10,1.5,.9).multiplyScalar(1.15/u):Gt(-9.65,2.27,3.48).multiplyScalar(Math.max(1,.99/u))}if(Ju(),Je&&({position:e,offset:i}=t2(a,innerWidth,innerHeight)),o&&({position:e,offset:i}=Gm(ct.tokens.length,a,innerWidth,innerHeight),ae===null&&(H("#readout").hidden=!0)),es.load(sn?ct:null),An&&({position:e,offset:i}=L4()),vn>=0&&({position:e,offset:i}=P4()),n===8&&!e){let f=sn?es.pose():O2(innerWidth,innerHeight);e=Gt(...f.target),i=Gt(...f.offset)}!n&&ct.encoder&&!e&&({position:e,offset:i}=ya(innerWidth,innerHeight)),!n&&!e&&(e=Gt(...po(innerWidth,innerHeight).target)),H("#browse").textContent=wi[n]+" \xB7 "+gi.filter(f=>f.stage===n).length+" \u2197";let[c,h]=Yn[n];if(document.body.classList.toggle("detail-view",!!n),H("#crumb").textContent=Je?"Softmax":sn?"Unembedding":n?c:ct.encoder?"Encoder\u2013decoder":"Decoder stack",_c(),l9.select(n),e??=Gt(h,n===5?-2:n>=9?-3.6:n===4?5.43:n===8?1:-.25,n>=9?4:n===5||n===6?3.55:0),i??=n?Gt(...c9[n]).multiplyScalar(innerWidth<700?1.5:1):null,xc){pc={position:e,offset:i};let f=B2(_t,ct,xc,i,Ae.reading());f&&({position:e,offset:i}=f)}_t.fly(e,i,t)}var l9=Wp(H("#map"),H("#hud"),Yn,gi,is);function k4(n){Ss(),Li(),_t.interrupt();let t=_t.controls.target;_t.camera.position.sub(t).multiplyScalar(n).add(t),_t.controls.update()}var _s=null,Fp;function $u(n=!0){if(_s&&(_s.end(),_s=null,document.body.classList.remove("mapping"),H("#crumb").setAttribute("aria-expanded","false"),n)){let t=Ke?Ke==="cross"?12:11:[1,2,3,4,5,6,7,9,10].includes(Jt)?Jt:0;Je&&an.load(ct,$e),_t.gates(An?0:Je?14:sn?13:t,$e),_t.expand(mn),_t.fly(Fp.target,Fp.offset),H("#crumb").focus({preventScroll:!0})}}function F4(){if(_s){Qe();return}Re&&(Qe(),Ue(Jt,!0)),Un("Flight map","");let n=_t.controls.target.clone();Fp={target:n,offset:_t.camera.position.clone().sub(n)},document.body.classList.add("mapping"),H("#crumb").setAttribute("aria-expanded","true"),_t.gates(0),_t.expand(-1),_t.selectEdge(),_s=K2({stages:Yn,entries:gi,world:_t,block:$e,current:Ke??Jt,dual:!!ct.encoder,leave:Qe,library:bc,visit(t){$u(!1),location.hash!==t&&history.pushState(null,"",t),Da()}})}H("#crumb").onclick=F4;var bs=null;function Un(n,t,e=!1,i=!1){bs=null,Lr.toggle(!1),an.review.freeze(),$u(),ni=null,_t.selectChannel(),_t.outline(),Je||_t.selectEdge(mn,ws),e||Li(),i||Ae.end(),H("aside").hidden=!1,H("#heading").textContent=n,H("#content").innerHTML=t,H("aside").scrollTop=0}function Qe(){let n=!!bs;bs=null,$u(),ni=null,_t.highlight(null),Jt===1&&!Re?La(Nr,Ur):Jt===3&&!Re?Kn.choose():_t.selectChannel(),_t.outline(),Je?an.load(ct,$e):_t.selectEdge(mn,ws),Ae.end(),H("aside").hidden=!0,n&&H(ae!==null?"#hold":"#help").focus({preventScroll:!0}),sn&&es.refresh(),Re&&(Re=null,_t.highlight(null),history.replaceState(null,"","#flight/"+Jt))}function N4(){Ae.reading()?Ae.back():Qe()}H("#close").onclick=N4;H("#home").onclick=()=>is(0);H("#sourceNav").onclick=()=>ki(Ke==="encoder"?"cross":"encoder",!1,Ke?$e:1);H("#plus").onclick=()=>k4(.77);H("#minus").onclick=()=>k4(1.3);function Hp(){if(bs)return Qe();ae!==null&&pn===null&&ns(),Un("Flight guide",'<div id="guide"></div>',!0),bs=Xp(H("#guide"),{model:ct,block:$e,total:gi.length,stages:Yn,held:ae!==null,back:Qe,visit(n){if(Qe(),n==="resume"){ae!==null&&pn!==null&&ns();return}if(n==="ride")return Xu();if(n==="tour"){H("#route").selectedIndex=0,H("#tour").click();return}if(n==="atlas")return bc();ae!==null&&(Di(),Ms(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input");let t="#flight/"+n;location.hash!==t&&history.pushState(null,"",t),Da()}})}H("#help").onclick=Hp;function U4(){let n=Up.attach(Oh(Po,{...Xe,checkpoint:Xe.checkpoint==="Trained"?"Initial":"Trained"}));V2(Un,ct,n,{change(t){Xe.checkpoint=t,Sn(),H("#phase").textContent=t+" weights"},example(t){tr.value=t,zp.settle(),Sn(),H("#phase").textContent=Xe.checkpoint+" weights"},inspect(t){Fr(ct,Un,2,ct.tokens.length-1,0,"Output",t)},highlight:_t.outline})}function z4(){ae!==null&&Di(),Ms(),H("#readout").hidden=!0,H("#phase").textContent=Xe.checkpoint+" weights",is(8),Sn(),U4()}H("#contrast").onclick=z4;H("#project").onclick=()=>{sn?is(8):(Qe(),Ue(8,!1,null,null,"logits"),history.pushState(null,"","#flight/8/logits"))};H("#settings").onclick=()=>{Un("Model settings",'<button id="compareLink">Compare initial and trained weights \u2197</button>'+Object.entries(Xs).map(([n,t])=>"<label>"+(n==="layout"?"KV LAYOUT":n==="precision"?"KV PRECISION":n.toUpperCase())+'<select id="'+n+'">'+t.map(e=>"<option "+(e===Xe[n]?"selected":"")+">"+e+"</option>").join("")+"</select></label>").join("")+'<label>ATTENTION BEAMS<select id="beamScope"><option>Auto</option><option>All queries</option><option>Last query</option></select></label><label>RENDERING<select id="quality"><option>Auto</option><option>Performance</option><option>Cinematic</option></select></label><div id="sourceForm" hidden><label>Source<input id="sourceText" maxlength="180" aria-label="Source sequence"></label><button id="applySource">Encode source</button><button id="bridge">Cross-attention</button></div><p id="bytes"></p><button id="vault">View KV cache \u2197</button><p>Trained uses 76 short sentences. Initial uses the starting weights. Extra projections for encoder, cross-attention, MLA and MoE keep their initial values. Training updates the output matrix separately for each checkpoint in this tab. The last 16 tokens are used. MLA demonstrates low-rank KV projection. MoE uses top-1 routing. Auto shows the last query\u2019s beams above eight tokens. The mask and inspector keep every query.</p>'),H("#compareLink").onclick=z4,H("#beamScope").value=$s,H("#beamScope").onchange=R4,H("#quality").value=u4,H("#quality").onchange=n=>_t.quality(u4=n.target.value),H("#sourceForm").hidden=!ct.encoder,H("#sourceText").value=Xe.source,H("#applySource").onclick=()=>{Xe.source=H("#sourceText").value,Sn(),ki("encoder")},H("#bridge").onclick=()=>ki("cross"),H("#vault").onclick=()=>is(5),A4(),document.querySelectorAll("#content select:not(#quality, #beamScope)").forEach(n=>n.onchange=()=>{if(Xe[n.id]=n.value,n.id==="architecture"){H("#sourceForm").hidden=Xe.architecture==="Decoder",Di(),Sn(),Ue(0),history.replaceState(null,"",ct.encoder?"#flight/dual":"#flight/0");return}ae!==null?Qu():(Sn(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input")})};H("#loop").onclick=()=>{H("#loop").setAttribute("aria-pressed",String(Ia=!Ia))};function Qu(n){an.review.clear(),(ni||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Qe(),Ms(),ts=null,H("#readout").disabled=!1,H("#readout").title="Pause and inspect the active tensor",Ae.end(),kr=8e3,pn=null,Sn(n||ct),H("#readout").hidden=!1,H("#readout").textContent=ct.tokens.join("  \xB7  "),ae=performance.now(),H("#scrub").hidden=!1,H("#hold").hidden=!1,H("#hold").textContent="\u2161",H("#run").textContent="Stop"}function Di(){(ni||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Qe(),qn&&(qn=!1,on.elapsed=fo,on.started=performance.now()-fo,H("#readout").hidden=!0),ts=null,H("#readout").disabled=!0,H("#readout").title="",Li(),pn=null,ae=null,H("#scrub").hidden=!0,H("#hold").hidden=!0,H("#run").innerHTML='<i data-icon="play"></i>Run',_4()}H("form").onsubmit=n=>{n.preventDefault(),ae===null?Qu():(Di(),Ms(),H("#readout").hidden=!0,H("#phase").textContent="Stopped")};function h9(n,t,e){let i=n.label.includes("Weighted values")||n.label.includes("Q \xB7 ")?Math.floor(e/4):0;if(Ke){let s=Ke==="encoder"&&!n.source?0:t;Lo(s,i,-1)}else if(Jt===4){let s=ct.layers[n.layer].rows[t].heads[i];_t.selectEdge(n.layer,i,t,s.weights.indexOf(Math.max(...s.weights)))}else Jt===8?_t.outline(n.values.length?-1:ct.ranking.findIndex(s=>s.token===ct.vocab[e])):[1,3,5,6,7].includes(Jt)&&_t.selectChannel(t,Jt===5?i:e,Jt===3?n.site:-1)}var Ae=o4({model:()=>ct,reset(){Qe(),Di(),Sn(void 0,!0),Ms(),H("#phase").textContent="\u25CF  Ready for input"},openTensor(n,t){let e=Xf((i,s)=>Un("Tour tensor",s,!0,!0),n,t,void 0,h9);return H("#resumeSignal").textContent="\u25B6 Resume tour",H("#resumeSignal").focus({preventScroll:!0}),e},closeTensor(){_t.selectChannel(),_t.outline(),H("aside").hidden=!0,H("#content").replaceChildren()},fly(n){xc=n;let{stage:t,block:e,view:i,key:s}=n,r=(e??1)-1;if(i==="encoder"||i==="cross")Nn=null,ki(i,!1,r,!0),Lo(i==="encoder"?0:-1,0,s);else{if(i==="source"){let o=innerWidth/innerHeight<.76;Ue(0,!1,Gt(-1,3,-11),o?Gt(-43,29,4):Gt(-21,23,26)),H("#crumb").textContent="Encoder"}else Ue(t,!1,e?Gt(-9.6+7*r,1,0):null);t===4&&(Do(0),_t.selectEdge(r,0,ct.tokens.length-1,s)),history.replaceState(null,"","#flight/"+(i==="source"?"dual":t)+(e?"/"+e:""))}H("#meta").textContent=(i==="source"||i==="encoder"?"Encoder / ":"Decoder / ")+(e?"Block "+e+" / ":"")+(i==="cross"?"Cross-attention":i==="encoder"?"Self-attention":i==="source"?"Input":Yn[t][0]),xc=null},release(){pc&&!Qs&&_t.fly(pc.position,pc.offset),pc=null,_c()},complete(){T4()}});function u9(n){if(ni||ae!==null&&!qn){Op(n);return}if(Re&&H(".neighbors")){let t=H(".neighbors").querySelectorAll("a");history.pushState(null,"",t[n<0?0:1].hash),Da();return}Ae.active()?Ae.step(n):is((Jt+n+Yn.length)%Yn.length)}function d9(n,t,e){Qe();let i=Math.min(2,Math.max(0,Math.floor((n+10)/7)));if(ct.encoder&&e){ki(e,!1,i);return}let s=n<-11?1:n<-10?2:n>11?8:n+9.6-7*i<3.4?t>3?5:4:7;Ue(s,!1,Gt(n,s===5?-1.8:.3,t),Gt(-4,5,11)),history.pushState(null,"","#flight/"+s+"/"+(i+1))}var f9=s4(_t,{home:()=>is(0),inspect:()=>H("#inspect").click(),close:()=>Lr.active()?Lr.toggle(!1):N4(),focus:()=>Lr.toggle(),tour:()=>H("#tour").click(),step:u9,map:F4,board:()=>_s??bs,tile:(n,t,e)=>{if(e&&!Jt&&!Ke&&!Re&&!Ae.active()&&ae===null)return Hp();if(!(e&&Jt!==3)){if(Je)an.step(n,t);else if(sn)es.step(n,t);else if(Jt===3&&!Re&&!Ae.active()&&ae===null)Kn.step(n,t,e);else if(Jt===2&&!Re&&!Ae.active()&&ae===null){let i=ct.tokens.length;n?Wu(vn<0?n>0?0:i-1:(vn+n+i)%i):t&&Wu(vn<0?i-1:-1)}else if(Jt===1&&!Re&&!Ae.active()&&ae===null){let i=Math.max(0,Math.min(ct.tokens.length-1,Ku()+n));La(i,(Ur-t+16)%16),An==="zoom"&&n&&(Ss(!1),Zu(!1))}}},jump:d9});H("#phase").textContent="\u25CF  Ready for input";window.onresize=()=>{if(_t.resize(),H("#tip").hidden=!0,_s)_s.view();else if(Ae.active())Ae.refocus();else{if(kn.active()||Qs)return;if(Re)V4(Re);else if(ct.encoder&&Ke)ki(Ke,!1,$e,!0,!1);else if(Je)Ue(4,!1,Gt(-8+$e*7,.5,0),null,"scores");else if(mn>=0){let n=ws;Ue(4,!1,Gt(-8+mn*7,5.43,0)),Do(n)}else[3,5,6,7,10].includes(Jt)?Ue(Jt,!1,Gt(-9.6+$e*7,0,0)):sn?Ue(8,!1,null,null,"logits"):An?Ue(1,!1,null,null,An):vn>=0?Ue(2,!1,null,null,vn):Ue(Jt)}};var zu=!1,Ou=!1,p4=0,Ro=null,Bu=0;function O4(){Ro=null,Bu=0,H("#fps").textContent=""}document.addEventListener("visibilitychange",O4);var p9=H("#progress div"),Vu=H("#scrub"),m4=H("#labels"),Io=null,Dr=null,Pp=0,mc=!1;function Hu(n){n=Math.max(n,Dr);let t=n-Dr;return ae!==null&&pn===null&&(ae+=Math.min(t,Math.max(0,n-ae))),on&&!qn&&(on.started+=Math.min(t,Math.max(0,n-on.started))),Ae.delay(t),an.review.freeze(),_t.delayView(t),Dr=n,n}var B4=H("#world");B4.addEventListener("webglcontextlost",n=>{n.preventDefault(),Io===null&&(Io=Dr??performance.now(),Dr=Io,_t.release(),H("#boot").firstChild.textContent="Restoring the 3D view\u2026 ",H("#boot").hidden=!1,O4())});B4.addEventListener("webglcontextrestored",()=>{Io!==null&&(Hu(performance.now()),_t.recover(),mc=!0,Io=null,zu=Ou=!1)});var m9=z2(_t.camera,n=>{n==="decoder"?is(4):ki(n)}),g4=-1,x4=-1;function Np(n){if(Io!==null){requestAnimationFrame(Np);return}mc?n=Hu(n):Pp>0&&(n=Math.max(n,Dr),n-Dr>100&&Hu(n-100),Pp--),f9(n)&&(Ss(),Li());let t=Ae.tick(n),e=t?(t.x+14)/28:null,i=t?.step.source;qn?(on.elapsed=Lp(n),Ia?on.elapsed>=fo&&Qu(ct):Di()):on&&(on.elapsed=Math.max(0,n-on.started)),ae!==null&&qu();let s=ae===null?0:Fn.prefill,r=Lp(n);if(kn.active()?kn.update(r,kr,s,ct.encoder?.tokens.length):document.body.classList.contains("riding")&&Li(),ae!==null&&!qn){t=Fn.trace(r),t.follow=kn.active(),S4(Fn,t.step),i=t.step.source,e=(t.x+14)/28;let h=t.step.section==="Normalization"?b4(t.step):-1;if((h!==x4||ts?.step!==t.step||H("#phase").textContent!==t.step.label)&&(H("#phase").textContent=t.step.label,H("#readout").toggleAttribute("data-writing",t.step.section==="KV cache"),x4=h,H("#readout").toggleAttribute("data-norm",h>=0),H("#readout").textContent=h<0?t.step.readout:Q2(ct,t.step,h)),t.step.section==="KV cache"){let f=R2(t,ct);H("#readout").textContent!==f&&(H("#readout").textContent=f)}if(Je&&t.step.transfer==="self"&&t.step.layer===$e){let{head:f,query:u}=an.state(),d="H"+(f+1)+" \xB7 Q"+(u+1)+" \xB7 "+(u<t.step.skip?"Cached query":Lh(t.phase));H("#readout").textContent!==d&&(H("#readout").textContent=d)}ts=t,ni&&ni(t,Fn.steps,ct),t.done&&(t=null,T4(n,Ia),kn.active()&&(Li(),is(Ia?0:8)),Ia?(qn=!0,e=null,ae=n,ts=null,H("#scrub").hidden=!0,H("#readout").disabled=!0,H("#readout").title="",H("#readout").textContent="Returning \u201C"+on.token+"\u201D to the input"):Di())}let o=qn?1-on.elapsed/fo:ae!==null?Math.max(0,r/(kr+s)):e,a=Math.min(1,Math.max(0,o??0));if(a!==g4&&(g4=a,p9.style.transform="scaleX("+a+")",ae!==null)){let h=Math.min(999,Math.round(a*1e3));(pn!==null||Vu.matches(":hover,:focus")||Math.abs(h-Vu.valueAsNumber)>=10)&&(Vu.value=h)}an.review.tick(n,Je&&!Ae.active()&&ae===null),Lr.status(ae!==null||Ae.active()||an.review.active(),an.review.active()?an.review.paused():Ae.active()?Ae.paused():pn!==null,kn.active()),_t.compose(!H("aside").hidden&&!Re&&!Ae.reading(),n,!1,ae!==null&&!Lr.active()&&!kn.active()&&!Qs&&!_s&&!Re,!!bs),_t.frame(n,e,i?-11:0,t,on);let l=!Lr.active()&&!Re&&(!on||on.elapsed>3700)&&!Ae.active()&&ae===null&&H("aside").hidden&&Jt===0&&!Ke;m9(l&&!!ct.encoder&&!Qs&&!_s);let c=l&&!ct.encoder;if(m4.hidden===c&&(m4.hidden=!c),c&&b9(),!Re&&ae===null&&H("aside").hidden&&!Ae.active()&&n-p4>125){p4=n;let{x:h,y:f,z:u}=_t.camera.position,d=gi.find(({point:[m,x,g]})=>(h-m)**2+(f-x)**2+(u-g)**2<.055);d&&(location.hash="node/"+d.id)}if(!zu&&Ou?(H("#boot").hidden=!0,mc||(H("#fps").title="First frame \xB7 "+Math.round(performance.now())+" ms after navigation"),mc&&(n=Hu(performance.now()),Pp=4),mc=!1,zu=!0):Ou||(Ou=!0),Dr=n,zu&&!document.hidden){let h=performance.now();if(Ro===null)Ro=h;else if(h>Ro&&(Bu++,h-Ro>=1200)){let f=Bu*1e3/(h-Ro);H("#fps").textContent=(f<1?"<1":Math.round(f))+" FPS",Ro=h,Bu=0}}requestAnimationFrame(Np)}var{open:g9,search:bc}=r3(gi,Yn,{close:Qe,panel:Un,highlight:_t.highlight});function V4(n,t=!1){let e=o3(n,innerWidth,innerHeight);_t.dock(n,t),_t.fly(Gt(...e.target),Gt(...e.offset),t),_t.highlight(n)}var x9={"encoder-decoder":["architecture","Encoder\u2013decoder"],"decoder-only":["architecture","Decoder"],"cross-attention":["architecture","Encoder\u2013decoder"],"scaled-dot-product-mha":["attention","MHA"],gqa:["attention","GQA"],mqa:["attention","MQA"],mla:["attention","MLA"],"sliding-window":["mask","Window 4"],rope:["position","RoPE"],nope:["position","None"],sinusoidal:["position","Sinusoidal"],"sinusoidal-position":["position","Sinusoidal"],rmsnorm:["norm","RMSNorm"],layernorm:["norm","LayerNorm"],swiglu:["mlp","SwiGLU"],fp8:["precision","FP8"],"grad-clipping":["training","Clip 1.0"],"label-smoothing":["training","Smooth 0.1"],"switch-moe":["mlp","MoE"],pagedattention:["layout","Paged"]};function H4(n,t=!1){_t.compose(!1,performance.now(),t),Re=n,Ue(n.stage,t),V4(n,t);let{raw:e}=n;g9(n);let i=document.createElement("button");i.type="button",i.className="shareNode",i.textContent="Share view",i.onclick=G4.open,H("#nodeActions").append(i);let s=x9[e.slug||e.id];if(s){let[r,o]=s,a=document.createElement("button");a.className="primary try",a.textContent="Try "+o,a.onclick=()=>{if(r==="training"){is(9),ju({method:o});return}Xe[r]=o,Sn(),r==="architecture"&&e.id==="cross-attention"?ki("cross"):(history.pushState(null,"",Zf(n)),Da()),H("#phase").textContent=o+" active"},H("#nodeActions").append(a)}}function is(n){Qe(),Ue(n);let t="#flight/"+(!n&&ct.encoder?"dual":n);location.hash!==t&&history.pushState(null,"",t)}function Lo(n,t,e){let s=$i(ct,Ke==="cross",$e,n,t,e);Nn=s,_t.selectSource(s.q,s.h,s.k),H("#sourceLane")&&(H("#sourceLane").selectedIndex=s.q,H("#sourceHead").selectedIndex=s.h,H("#sourceLayer").selectedIndex=$e,H("#sourceKey").selectedIndex=s.k)}function y9(n){n.replaceChildren();let t=Ke==="cross";function e(l,c,h){let f=document.createElement("select");return f.id=l,f.setAttribute("aria-label",c),h.forEach(u=>f.add(new Option(u))),n.append(f),f}let i=e("sourceLayer","Attention block",["Block 1","Block 2","Block 3"]),s=e("sourceHead","Attention head",["H1","H2","H3","H4"]),r=l=>(c,h)=>l+(h+1)+" \xB7 "+c,o=e("sourceLane",t?"Target query":"Source query",(t?ct:ct.encoder).tokens.map(r("Q"))),a=e("sourceKey","Source key",ct.encoder.tokens.map(r("K")));i.onchange=()=>ki(Ke,!1,i.selectedIndex),s.onchange=o.onchange=()=>Lo(o.selectedIndex,s.selectedIndex,-1),a.onchange=()=>Lo(o.selectedIndex,s.selectedIndex,a.selectedIndex),Lo(Nn?.q??-1,Nn?.h??0,Nn?.k??-1)}function ki(n,t=!1,e=1,i=!1,s=!0){i||Qe(),Ke!==n&&(Nn=null);let r=n==="encoder",o=innerWidth/innerHeight<.76,a=Math.max(1,1.219*innerHeight/innerWidth,Math.min(1.36,720/innerHeight));Ue(r?0:4,t,Gt(-7.94+7*e,o?11.97:innerHeight<410?9.48:10.05,r?-11:-5.77),(o?Gt(-11.7,1.68,1.48):Gt(-12.99,2.5,3.28)).multiplyScalar(a),n),document.body.classList.add("detail-view"),H("#crumb").textContent=r?"Encoder":"Cross-attention",s&&history.replaceState(null,"","#flight/"+n+"/"+(e+1))}var G4=N2(()=>{let n=_t.camera.position.clone().sub(_t.controls.target);return{title:Re?.raw.name??H("#crumb").textContent,cfg:{...Xe},scope:$s,scale:H("#heightScale").value,record:Re?.id,stage:Jt,entrance:An,projected:sn,...sn?es.link():{},layer:$e,bridge:Ke,head:Nn?.h??ws,query:Jt===2?vn:Nn?.q??Nr,key:Nn?.k,scoring:Je,...Je?an.state():{},component:Ur,...Jt===3?Kn.link():{},text:tr.value,angle:[..._t.controls.target.toArray(),...n.toArray()]}});function Da(n=!1){bs=null;let t=location.hash,e=F2(t),[i,s,r]=t.slice(1).split("?")[0].split("/");if(H("#snapshot").open&&G4.close(),$u(!1),ni&&Qe(),Ae.end(),Re=null,_t.highlight(null),H("aside").hidden=!0,e?(ae!==null&&Di(),Ke=Nn=null,Ms(),H("#readout").hidden=!0,H("#phase").textContent="\u25CF  Ready for input",H("#temperature").value=e.cfg.temperature,H("#heightScale").value=e.scale,Object.assign(Xe,e.cfg),$s=e.scope,e.text!==null&&(tr.value=e.text,zp.settle()),ct&&ct.heightScale!==e.scale&&(ct=null),Sn(void 0,!0)):ct||Sn(),i==="flight"&&s==="3"&&Kn.reset(),v9(i,s,r,!!e||n,!!e),!!e&&(Re||(Ke?Lo(e.query,Math.max(0,e.head),e.key):Je?an.load(ct,$e,e):sn?es.remember(e):Jt===4?Do(e.head):Jt===3?Kn.choose(e.query,e.component,e.site):Jt===2&&vn>=0&&e.query>=0&&e.query!==vn?(vn=Math.min(e.query,ct.tokens.length-1),I4(!0),Ju()):Jt===1&&(La(e.query,e.component),An==="zoom"&&Zu(!0))),e.angle)){let[o,a,l,c,h,f]=e.angle;_t.fly(Gt(o,a,l),Gt(c,h,f),!0),Ss()}}function v9(n,t,e,i,s){if(n==="flight"&&t==="1"&&["tokens","zoom"].includes(e))return Ue(1,i,null,null,e);if(n==="flight"&&t==="2"&&e==="dial")return Ue(2,i,null,null,ct.tokens.length-1);if(n==="flight"&&t==="scores"){let o=[1,2,3].includes(+e)?+e-1:0;return Ue(4,i,Gt(-8+o*7,.5,0),null,"scores")}if(n==="flight"&&t==="8"&&e==="logits")return Ue(8,i,null,null,"logits");if(n==="flight"&&["encoder","cross","dual"].includes(t)){ct.encoder||(Xe.architecture="Encoder\u2013decoder",Sn()),t==="dual"?Ue(0,i):ki(t,i,[1,2,3].includes(+e)?+e-1:1,!1,!s);return}let r=n==="node"&&gi.find(o=>o.id===t);if(r)H4(r,i);else if(n==="flight"&&[3,4,5,6,7,10].includes(+t)&&[1,2,3].includes(+e)){let o={3:-9.6,4:-8,5:-8,6:-7.6,7:-4.7,10:-3.5}[+t]+7*(e-1);Ue(+t,i,Gt(o,+t==5?-2:.5,+t==5?3.6:0))}else Ue(n==="flight"&&Yn[+t]?+t:0,i)}window.onhashchange=()=>Da();H("#search").hidden=!1;H("#search").onclick=()=>bc();H("#browse").onclick=()=>bc(Jt);var Pr,yc,Ir,Gu=!1,vc=new Set,zr=H("#world"),y4=I2(H("#tip"),_t.camera);zr.addEventListener("pointerdown",n=>{if(yc=null,vc.add(n.pointerId),Gu=vc.size>1,Pr=[n.clientX,n.clientY],Gu||n.button!==0){Gu&&Ss(),kn.active()&&Li(),Ir=null;return}let t=ae!==null&&_t.pick(n.clientX,n.clientY);Ir=t?.packet?t:null});zr.addEventListener("wheel",()=>{Ss(),kn.active()&&Li()},{passive:!0});zr.addEventListener("pointercancel",n=>{vc.delete(n.pointerId),Ir=null});zr.addEventListener("pointerup",n=>{vc.delete(n.pointerId),!(Gu||n.button!==0)&&(!Pr||Math.hypot(n.clientX-Pr[0],n.clientY-Pr[1])>6||(yc={x:n.clientX,y:n.clientY}))});zr.addEventListener("click",()=>{if(!yc)return;let{x:n,y:t}=yc;yc=null;let e=Ir&&Fn?.steps.includes(Ir.packet.step)?Ir:_t.pick(n,t),i=gi[e?.entry];if(H("#tip").hidden=!0,Ir=null,e?.maskSwitch){Qe();let s=H("#deck-mask");s.value=Xe.mask==="Causal"?"Window 4":"Causal",s.dispatchEvent(new Event("change"));return}if(e?.receipt){w4();return}if(e?.packet){M4(e.token,e.packet);return}if(e&&!i){if(Qe(),Je&&e.section==="Attention")return Vp(e.l,e.head,e.token,e.key);e.section==="Training"&&ju({target:e.key}),["Encoder","Cross-attention"].includes(e.section)&&!Ke&&ki(e.section==="Encoder"?"encoder":"cross",!1,e.l),Fr(ct,Un,e.l,Math.min(ct.tokens.length-1,e.token),e.head,e.caption==="KV cache"?"KV cache":e.section,e.section==="Output"?e.key?.rank!=null?e.key:e.rank:e.key);return}i&&(location.hash==="#node/"+i.id?H4(i):location.hash="node/"+i.id)});zr.addEventListener("pointermove",n=>{vc.has(n.pointerId)&&Pr&&Math.hypot(n.clientX-Pr[0],n.clientY-Pr[1])>6&&(Ss(),Pr=null,Ir=null,kn.active()&&Li());let t=!n.buttons&&_t.pick(n.clientX,n.clientY),e=gi[t?.entry];if(_t.highlight(e||Re),H("aside").hidden&&(sn&&(t?.rank??-1)<0?es.highlight():_t.outline(t?.rank,t?.key?.channel)),zr.style.cursor=t?"pointer":"",t){let i=t.receipt||t.maskSwitch?t.caption:t.section==="Output"?t.caption+" \xB7 logit "+ct.ranking[t.rank].logit.toFixed(3):t.packet?t.caption+" \xB7 Freeze":e?e.raw.name:t.section==="Residual"&&t.caption?t.caption+" \xB7 B"+(t.l+1):(t.caption||t.section)+" \xB7 Inspect "+(t.section==="Input"||t.section==="Position"?"token "+(t.token+1):"block "+(t.l+1));y4(n,i,t.section==="Output"&&Jt===8,t.box,t.dial)}else y4(n,null)});zr.onpointerleave=()=>{H("aside").hidden&&(sn?es.highlight():_t.outline()),H("#tip").hidden=!0,_t.highlight(Re)};window.addEventListener("keydown",n=>{if(!(H("#snapshot").open||Lr.key(n))){if(n.key==="?"&&!n.target.matches("input,select,textarea")&&!n.altKey&&!n.metaKey&&!n.ctrlKey){n.preventDefault(),n.repeat||Hp();return}if(bs&&n.key==="Escape")return Qe();if(Je&&ae===null&&!Ae.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.altKey&&!n.metaKey&&(n.key.toLowerCase()==="p"||n.key===" "&&an.review.active()&&!n.target.matches("button,a"))){n.repeat||an.review.toggle(),n.preventDefault();return}if(n.key.toLowerCase()==="z"&&(sn||[1,2,3].includes(Jt)&&!Re&&ae===null)&&!Ae.active()&&H("aside").hidden&&!n.target.matches("input,select,textarea")&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.repeat||(sn?H("#focusTerm").click():Jt===3?Kn.step(0,0,!0):Jt===2?Wu(vn<0?ct.tokens.length-1:-1):D4(An==="zoom"?"tokens":"zoom"));return}if(n.key==="Escape"){if(Ae.reading()){Ae.back();return}if(ni){Qe();return}kn.active()&&(Li(),Ue(0)),Qe();return}n.target.matches("input,select,textarea")||(n.key.toLowerCase()==="r"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.repeat&&Xu(),n.key===" "&&Ae.active()&&!n.target.matches("button,a")&&(n.preventDefault(),Ae.pause()),n.key===" "&&ae!==null&&!n.target.matches("button,a")&&(n.preventDefault(),ns()),n.key==="/"&&(n.preventDefault(),bc()))}});H("#inspect").onclick=()=>{if(Ae.active())return Ae.inspect();if(Qe(),Je){let{head:n,query:t,key:e}=an.state();return Vp($e,n,t,e)}if(Ke&&Nn){let{cross:n,q:t,k:e,h:i}=Nn;Fr(ct,Un,$e,n?t:ct.tokens.length-1,i,n?"Cross-attention":"Encoder",{query:t,key:e});return}Fr(ct,Un,[3,5,6,7,10].includes(Jt)?$e:mn>=0?mn:Math.max(0,Math.min(2,Math.floor((_t.controls.target.x+10)/7))),Jt===1?Ku():Jt===3?Kn.inspect().row:vn>=0?vn:ct.tokens.length-1,Math.max(0,ws),Jt===1?"Input":Jt===5?"KV cache":Jt?Yn[Jt][0]:"Attention",Jt===1?Ur:Jt===3?Kn.inspect().key:sn?es.selected():-1)};var _9=[[1,"Tokens",-13.21,2.5,-1.5],[4,"Attention",-8,6,-3.4],[7,"Feed-forward",2.25,5.3,-2.3],[8,"Logits",13,5.9,-2.6]].map(([n,t,e,i,s])=>{let r=document.createElement("button");return r.textContent=t,r.style.setProperty("--tone",Yn[n][2]),r.onclick=()=>is(n),H("#labels").append(r),{b:r,anchor:Gt(e,i,s)}}),Gp=gi.filter(n=>n.point[1]>1).map(n=>Gt(...n.point));for(let n=-10.75;n<12;n+=.6)Gp.push(Gt(n,3.24,-3.6));for(let n=12;n<=16;n+=.5)Gp.push(Gt(n,4.98,-2.46));var v4="";function b9(){if(innerWidth<940||innerHeight<660||Jt||Ae.active())return;let n=_t.camera.position,t=n.toArray().concat(_t.controls.target.toArray(),innerWidth,innerHeight).join("/");if(v4===t)return;v4=t;let e=0,i=["#map","#hud","#camera","#mini"].map(r=>H(r).getBoundingClientRect()),s=Gp.map(r=>r.clone().project(_t.camera));for(let{b:r,anchor:o}of _9){let a=o.clone().project(_t.camera),l=(1+a.x)*innerWidth*.5,c=(1-a.y)*innerHeight*.5;for(let f of s){let u=Math.abs(l-(1+f.x)*innerWidth*.5),d=Math.max(0,u-72);c=Math.min(c,(1-f.y)*innerHeight*.5+4+.043*d*d)}let h=l;for(let f of i)f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63&&f.right+76-h<64&&(h=f.right+76);r.style.setProperty("--shift",l-h+"px"),r.hidden=i.some(f=>f.right>h-76&&f.left<h+76&&f.top<c-22&&f.bottom>c-63)||h<e+128||h<188||h>innerWidth-115||c<146||c>innerHeight*.62||n.y<6||n.z<16||n.x>1||_t.controls.target.length()>6,r.hidden||(r.style.transform="translate3d("+Math.round(h-58)+"px,"+Math.round(c-57)+"px,0)",e=h)}}Da(!0);H("#boot").firstChild.textContent="Rendering "+gi.length+" stations\u2026 ";requestAnimationFrame(Np);function td(n){ae=pn-n/Yu,qu(),ts=Fn.trace(n),S4(Fn,ts.step);let{prefill:t}=Fn;Vu.value=Math.min(999,Math.round(1e3*n/(kr+t)))}function ns(){let n=performance.now();pn===null?(pn=n,qn?ae=pn-on.elapsed/Yu:td(ts?.elapsed??0),H("#hold").textContent="\u25B6"):((ni||!H("aside").hidden&&(H("#sampleDetail")||H("#compare")))&&Qe(),ae+=n-pn,pn=null,H("#hold").textContent="\u2161")}H("#hold").onclick=ns;H("#scrub").oninput=n=>{if(ae===null||qn)return;let t=n.target.valueAsNumber;pn===null&&ns(),qu();let{prefill:e}=Fn;td((kr+e)*t/1e3)};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
