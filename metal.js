import { ringSpacing } from "./terminals.mjs";
import * as T from "three";
// The face coordinates are in world units. This keeps the edge fillet the
// same thickness on an archway, a drawer and a single hidden neuron.
// Box face coordinates precede any mounting rotation or lift. The
// local dimensions stay independent of the side facing the camera.
export function faceSection(out, vertex, j, w, h, d) {
  if (j < 8) out.push(vertex.z * d, vertex.y * h, d * 0.5, h * 0.5);
  else if (j < 16) out.push(vertex.x * w, vertex.z * d, w * 0.5, d * 0.5);
  else out.push(vertex.x * w, vertex.y * h, w * 0.5, h * 0.5);
}
export function anodized(mounted = false) {
  return new T.ShaderMaterial({
    uniforms: { mounted: { value: mounted } },
    vertexColors: true,
    vertexShader: `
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
  }`,
    fragmentShader: `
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
    }`,
  });
}
// A ray through the projected tangent disc gives the true sphere surface.
// The fragment depth, highlight and contact ring all use the same intersection.
export function emitter() {
  return new T.ShaderMaterial({
    vertexShader: `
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
  }`,
    fragmentShader: `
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
      float y=2.-w.y/${ringSpacing};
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
  }`,
  });
}
export function starlight() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
  varying vec3 glow;
  void main(){
   vec4 p=modelViewMatrix*vec4(position,1.);
   float size=fract(dot(position,vec3(14.3,37.0,86.1)));
   float distance=max(.01,-p.z);
   float light=smoothstep(2.5,17.,distance)*(.26+.74*size);
   glow=vec3(.23,.48,.92)*light;
   gl_Position=projectionMatrix*p;
   gl_PointSize=clamp((48.+size*83.)/distance,1.,7.);
  }`,
    fragmentShader: `
   varying vec3 glow;
   void main(){vec2 c=gl_PointCoord-.5;float r=dot(c,c);
   gl_FragColor=vec4(glow,.82*exp(-35.*r)+.08*exp(-10.*r));}
  `,
  });
}
