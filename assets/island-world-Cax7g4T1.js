var Ut=Object.defineProperty;var Ht=(i,e,t)=>e in i?Ut(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var C=(i,e,t)=>Ht(i,typeof e!="symbol"?e+"":e,t);import{M as et,cq as N,g as G,cJ as _,d0 as ue,cs as Kt,C as tt,cA as Ne,d1 as Zt,D as st,f as Qt,ct as Xt,I as Tt,S as Yt,d2 as pe,aA as At,a8 as ft,al as ut,cH as qt,a6 as Ve,aW as $t,cE as Jt,V as Te,G as es,aa as Ae,cX as ts,B as ss,co as os,d3 as ns,d4 as pt,d5 as as,ax as Rt,bc as is,K as Ct,b as Fe,ag as rs,H as We,ak as cs,an as ls,cB as hs,L as Bt,as as fs,d6 as us,d7 as ps,b0 as ds,a7 as ke,bX as ms,aB as gs,cI as Lt,cp as vs,cF as ys,cb as xs,cL as ws,d8 as ot,cP as bs,cR as ks,d9 as Ms,cD as _t,cU as Ft}from"./three-core-DW_w-dPM.js";import{G as Ss,E as zs,R as Ts,U as As,O as qs}from"./three-addons-DqpqbnxV.js";import{h as Rs,g as Cs,_ as Bs,a as Ls,b as _s,c as Fs,d as Ps,e as Ds,f as Gs,i as Os,u as Is,j as dt,r as Vs}from"./activities-DepoSIen.js";import"./three-renderer-CYsXV5xH.js";import{V as Ns}from"./island-libraries-DOx5Bk-f.js";/* empty css              */import{d as js}from"./island-data-BCckOsE9.js";import{O as Ws}from"./rapier-BUx94i7T.js";const Es={x:216,y:3.7,z:140},Us=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(i=>({...i,y:Rs(i.x,i.z)+.067}));function nn(i,e){const t=i.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),a=.28*Math.sin(4*s),r=i.x+(2.503-o)*Math.cos(t)-a*Math.sin(t),n=i.z-(2.503-o)*Math.sin(t)-a*Math.cos(t);return{x:r,z:n,y:i.y+1.67-1.8,yaw:t}}function Hs(i,e,t,s=Us[i]){const o=.098*Math.sin(1.53*e+i*2.7)+.022*Math.sin(.91*e+i),a=Math.sin(o),r=Math.cos(o),n=Math.sin(s.yaw),f=Math.cos(s.yaw);return t.set(f,n*a,n*r,s.x-n*a*1.67,0,r,-a,s.y+1.67*(1-r),-n,f*a,f*r,s.z-f*a*1.67,0,0,0,1)}const mt={camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function an(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}const{sin:Ee,cos:gt,PI:J}=Math,vt=65*J/180,Ks=.11,Zs=i=>_.smoothstep(i,0,1);class rn{constructor(e,t=new Map,s){C(this,"stops",[]);C(this,"active");C(this,"amount",0);C(this,"exiting",!1);C(this,"yaw",0);C(this,"pitch",0);C(this,"zoom",28);C(this,"requestedZoom",28);C(this,"frame",new et);C(this,"rotation",new N);C(this,"target",new G);C(this,"focus",new G);this.occupants=t,this.slings=s;for(const o of e)for(const a of Object.keys(mt)){const[r,n]=mt[a];o.id.startsWith(r)&&this.stops.push({slot:o,place:a,prompt:n})}}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:a}=o,[r,n,f]=a.position,l=Math.hypot(e.x-r,e.z-f);l<s&&Math.abs(n-e.y-(a.kind==="view"?0:.45))<.64&&!this.occupants.has(a.id)&&(t=o,s=l)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);t&&(this.active=t,this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28)}clear(){this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){this.active&&(this.zoom=_.damp(this.zoom,this.requestedZoom,8,e),this.amount=_.clamp(this.amount+e*(this.exiting?-1.59:1.28),0,1),this.exiting&&this.amount===0&&this.clear())}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?_.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const a=this.seatPitch();this.pitch=s?_.clamp(this.pitch-t*o,-.65,.61):_.clamp(this.pitch-t,-vt-a,vt-a)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=_.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var b;if(!this.active)return 0;const{place:o,slot:a}=this.active,[r,n,f]=a.position,l=a.yaw,u=Zs(this.amount),m=o==="telescope",y=o==="hammock"&&a.id.startsWith("grove.rest.sling"),w=this.focus.set(r,n+.43,f),c=e.getObjectByName("Anchor_Seat"),h=c?0:.061,d=this.target.set(r+h*Ee(l),n-((c==null?void 0:c.position.y)??-Ks),f+h*gt(l)),g=this.rotation;if(y){const S=Number(a.id.slice(-1));Hs(S,s,this.frame,(b=this.slings)==null?void 0:b[S]);const v=this.slings?n-this.slings[S].y:.47;d.set(-.39,v+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new N().setFromEuler(new ue(.89,-J/2,0,"YXZ"))),w.set(-.27,v+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(d.y=n+.117,g.setFromEuler(new ue(.74,l+J,0,"YXZ"))):m||g.setFromAxisAngle(Kt.DEFAULT_UP,l+J);m||(e.position.lerp(d,u),e.position.y+=.091*Math.sin(u*J),e.quaternion.slerp(g,u));const x=!!this.slings&&!!c,k=l+this.yaw+(x?y?J/2:J:m?J:y?.24:o==="fire"?.685:o==="bar"?-1.66:.86),T=this.pitch+this.seatPitch();if(g.setFromEuler(new ue(T,k,0,"YXZ")),m)d.set(r+2.08*Ee(l),n+1.65,f+2.08*gt(l)),e.visible=!1,t.fov=_.lerp(t.fov,this.zoom,u);else{const S=y?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,v=w.y-n+.32,A=T>0?Math.min(S,v/Ee(T)):S;d.set(0,0,A).applyQuaternion(g).add(w),e.visible=!0}return m||(t.fov=_.lerp(t.fov,y?46:42,u)),t.position.lerp(d,u),m&&(t.position.y+=1.24*u*Math.sin(J*u)),t.quaternion.slerp(g,u),m?u:0}}const me=(i,e,t)=>{const s=Math.min(1,Math.max(0,(t-i)/(e-i)));return s*s*(3-2*s)},{sin:ee,cos:Pe,exp:yt}=Math;function Qs(i){return 18-.019*i*i+2.6*ee(i*.151)+1.16*ee(.37*i)+.32*ee(.93*i)}function Pt(i,e){const t=e-Qs(i),s=ee(i*.41+e*.31)*Pe(e*.52)+.56*Pe(.62*i+e*.22),o=ee(.14*i+.077*e)*Pe(e*.19)+.4*ee(.31*i-.09*e),a=yt(-((i-13)**2+(e+5)**2)/140)+.7*yt(-((i+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*me(-9,-50,t)+me(0,-8,t)*(.105*s+.8*o+2.17*a)):.126*t+.055*s*me(0,5,t)+me(4,22,t)*(1.4+.33*s+1.24*o+1.7*ee(i*.082)**2)+me(15,64,t)*(3.2*ee(i*.129+e*.093)+1.1*Pe(e*.14))}const Dt=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],Xs={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function Ys([i,e,t,s]){return{x:e,z:t,r:s*Xs[i]}}Dt.map(Ys);const De={x:.22,z:8.88};function $s(i=Dt[0]){const[,e,t,s,,o]=i;return{x:e+s*(Math.cos(o)*De.x+Math.sin(o)*De.z),z:t+s*(Math.cos(o)*De.z-Math.sin(o)*De.x),r:2.78*s}}function cn(){return new Ss().loadAsync(Cs)}function ln(i,e,t,s){const o=i.material.clone(),a=t==="Crown",r=t==="Palm",n=a&&(e==="Bush"||e==="Shrub");n&&o.color.setRGB(.54,.66,.94),r&&o.color.multiply(new tt(.83,.88,1.12)),a&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const f=t==="Sedge",l=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),l&&(o.customProgramCacheKey=()=>r?"palm-sway":n?"olive-sway":f?"meadow":a?"canopy-sway":"leaf-sway",o.onBeforeCompile=u=>{u.uniforms.gardenTime=s,u.vertexShader=`uniform float gardenTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${f?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${f?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${a?".18":".38"});`),r&&(u.vertexShader=`varying vec3 palmLocal;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 palmLocal=position;`),u.fragmentShader=`varying vec3 palmLocal;
`+u.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float trunk=smoothstep(.006,.052,diffuseColor.r-diffuseColor.g);
          float t=clamp(palmLocal.y/6.12,0.,1.);
          vec2 radial=palmLocal.xz-vec2(1.64*smoothstep(0.,1.,t)+.30*sin(t*5.),.28*sin(4.*t));
          float a=atan(radial.y,radial.x);
          float fibre=sin(34.*a+2.1*sin(9.*a+6.*palmLocal.y)+sin(22.*palmLocal.y+3.*a));
          float streak=sin(63.*a+sin(11.*a+14.*palmLocal.y)+palmLocal.y*5.);
          float grain=(fibre*.59+streak*.41)*(1.-smoothstep(4.,18.,length(vViewPosition)));
          diffuseColor.rgb*=1.+trunk*(.126*grain-.11*smoothstep(.68,.94,grain));
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(r||a)&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
          #if NUM_DIR_LIGHTS > 0
            vec3 L = directionalLights[0].direction;
            vec3 V = normalize(vViewPosition);
            vec3 sun = directionalLights[0].color;
            float nl = dot(normal,L);
            float facing = max(0.,dot(V, -normalize(L + normal*.31)));
            float transmission = pow(facing,4.1);
            float grazing = 1.-abs(dot(normal,V));
            float rim = grazing*grazing * smoothstep(-.25,.93,nl);
            // The tan trunk shares a material with its crown.
            float leafMask = ${r?"smoothstep(.006,.057,diffuseColor.g-diffuseColor.r*.80)":"1."};
            float open = smoothstep(.045,.55,diffuseColor.g);
            float thickness = ${n?"(.016+.984*open*open)":"(.20+.80*open)"}*leafMask;
            float lightness=smoothstep(.025,.44,diffuseColor.g);
            vec3 spring=mix(vec3(.61,.99,1.18),vec3(.74,1.24,.88),lightness);
            outgoingLight*=mix(vec3(1.),spring,leafMask);
            vec3 glowing = mix(vec3(.07,.45,.15),vec3(${n?".65,.94,.14":".65,1.02,.16"}),open);
            outgoingLight+=sun*glowing*thickness*(transmission*.17+rim*.081);
          #endif
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:Js,min:xt}=Math,eo=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function to(i,e=!1){const t=eo.map(([o,a,r,n])=>{const f=i(o,a);return{x:o,z:a,r,h:e?xt(n*1.14,-f*.69):n,bottom:f}}).filter(o=>o.h>.1);function s(o,a){let r=i(o,a);if(a>7||a<-50||Math.abs(o)>29)return r;for(const n of t){const f=((o-n.x)**2+(a-n.z)**2)/n.r**2;if(f<1.69){const l=n.bottom+n.h+xt(.62,n.r*.26);r=Js(r,_.lerp(l,r,_.smoothstep(f,.6,1.69)))}}return r}return{ground:i,reefFloor:s,gardens:t}}to(Pt);const so=`
  vec3 viewRay = normalize(vViewPosition);
  vec3 lightRay = vec3(0.,1.,0.);
  float daylight = 0.;
  #if NUM_DIR_LIGHTS > 0
    lightRay = directionalLights[0].direction;
    daylight = smoothstep(.12,3.3,length(directionalLights[0].color));
  #endif
  vec3 pigment = diffuseColor.rgb;
  float litTip = smoothstep(.2,.96,max(pigment.r,max(pigment.g,pigment.b)));
  float thin = litTip * (.28+.72*glow);
  float rim = pow(1.-clamp(dot(viewRay,normal),0.,1.),2.15);
  float back = pow(saturate(dot(viewRay,-normalize(lightRay+normal*.31))),3.);
  float wrap = smoothstep(-.72,.44,-dot(normal,lightRay));
  vec3 warmth = mix(pigment,vec3(1.,.42,.18),.29);
  totalEmissiveRadiance += pigment*(.16 + thin*.69) +
    warmth*thin*(.16+.7*rim + daylight*wrap*(.27+back*2.4)) +
    vec3(1.6,1.19,.55)*thin*thin*rim*(.55+.54*daylight);
`,oo=`
  vec3 worldN = inverseTransformDirection(normal,viewMatrix);
  vec3 lightRay = vec3(0.,1.,0.);
  float daylight = .0;
  #if NUM_DIR_LIGHTS > 0
    lightRay = inverseTransformDirection(directionalLights[0].direction,viewMatrix);
    daylight = smoothstep(.12,3.3,length(directionalLights[0].color));
  #endif
  vec3 p = reefPos*.42;
  vec3 weights = worldN*worldN;
  vec2 grain = weights.x*texture2D(reefTile,p.yz).rg +
               weights.y*texture2D(reefTile,p.xz).rg +
               weights.z*texture2D(reefTile,p.xy).rg;
  float bank = p.y*11. + p.x*2.55 + sin(p.z*3.9 + grain.g*4.) + grain.r*2.74;
  float bands = smoothstep(.42,.85,cos(bank));
  float stain = smoothstep(.43,.62,grain.x+.063*bands);
  vec3 limestone = mix(vec3(.44,.76,.81),vec3(.97,1.14,1.1),stain);
  diffuseColor.rgb *= limestone*(.66+.58*grain.y+.18*bands);
  vec3 ray = refract(-lightRay,vec3(0.,1.,0.),.751);
  vec2 uv = (reefPos.xz - ray.xz*(reefPos.y/ray.y))*.099;
  vec2 pulse = .032*sin(uv.yx*14. + uTide*.93);
  float edgeA = texture2D(reefTile,uv + pulse + vec2(.013,-.007)*uTide).b;
  float edgeB = texture2D(reefTile,uv.yx*.93 - pulse + vec2(-.01,.012)*uTide).b;
  float web = smoothstep(.28,1.18,edgeA+edgeB);
  float exposure = smoothstep(-.06,.86,dot(worldN,-ray)) * daylight * exp(.051*reefPos.y);
  totalEmissiveRadiance += diffuseColor.rgb*(.074+exposure*web*vec3(.69,1.68,2.05));
`;function hn(i,e,t){const s=e==="living"?new Ne({vertexColors:!0,roughness:.71}):new Zt({vertexColors:!0,side:e==="grass"||e==="fish"?st:Qt});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=i;const a=e==="grass"?`
      float phase = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z;
      transformed.x += (sin(phase + uTide * 1.42 + position.y * 2.5) * .121 + .07) * max(position.y,0.);
      transformed.z += cos(position.x * 4. + uTide * 1.08 + phase) * .076 * max(position.y,0.);
    `:e==="fish"?`
      float tail = smoothstep(-.04,.56,-position.x);
      float phase = uTide * 10.0 + float(gl_InstanceID)*2.3;
      transformed.z += (.135 * tail + .011) * sin(phase + position.x * 4.);
      transformed.y += .017 * sin(phase * .4);
    `:"";o.vertexShader=`uniform float uTide;
      varying vec3 reefPos;
      varying float glow;
      varying float ripple;
      `+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      ${a}
      reefPos = (instanceMatrix * vec4(transformed,1.)).xyz;
      ${e==="living"?`
        if (gl_InstanceID%5==2) vColor.rgb = vColor.brg * vec3(1.,.52,1.);
        if (gl_InstanceID%8==4) vColor.rgb = vColor.gbr * vec3(.58,1.,1.);
      `:""}
      float t = uTide * .95;
      float braid = sin(reefPos.x*4.8 + sin(t+reefPos.z*3.) + t) +
                    cos(reefPos.z*4.85 + sin(t+reefPos.x*3.) - t);
      ripple = 1.-smoothstep(.02,.35,abs(braid));
      glow = smoothstep(.18,.98,position.y);
    `);const r=e==="stone"?oo:e==="living"?so:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const no=Object.assign({"../../assets/cove/paint/cumulus.png":Os,"../../assets/cove/paint/meadow.png":Gs,"../../assets/cove/paint/meadowNR.png":Ds,"../../assets/cove/paint/sand.png":Ps,"../../assets/cove/paint/sandNR.png":Fs,"../../assets/cove/paint/splat.png":_s,"../../assets/cove/paint/teak.png":Ls,"../../assets/cove/paint/teakNR.png":Bs});async function Me(i,e=!1){const t=await new Xt().loadAsync(no["../../assets/cove/paint/"+i+".png"]);return t.wrapS=t.wrapT=Tt,t.anisotropy=4,e&&(t.colorSpace=Yt),t}const Gt=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,ao=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,io=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,Ot={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function ro(i){const e=new DataView(i),t=new Map,s=[],o=[],a=[];for(let r=320;r<i.byteLength;r+=10){const n=e.getUint16(r+4,!0)*2*Math.PI/65535,f=e.getInt16(r+6,!0)*Math.PI/65534;t.set(e.getUint32(r,!0),s.length/3),s.push(Math.cos(f)*Math.sin(n),Math.cos(f)*Math.cos(n),-Math.sin(f)),o.push(e.getInt8(r+8)/16,e.getInt8(r+9)/48)}for(const r of Object.values(Ot))for(const n of r)for(let f=1;f<n.length;f++)for(const l of[n[f-1],n[f]]){const u=t.get(l);if(u===void 0)throw Error("Missing star "+l);a.push(u)}return{positions:s,light:o,links:a,lookup:t}}function co(i,e){return e.makeRotationFromEuler(new ue(Math.PI/10,0,(i+3.1)*Math.PI/12,"XYZ"))}async function lo(i,e,t,s,o=new pe(new Te(0,0,0,0))){const{positions:a,light:r,links:n,lookup:f}=ro(await(await fetch(Is)).arrayBuffer()),l=Array.from(new Set(Ot.Orion.flat()),v=>new G().fromArray(a,3*f.get(v))),u=l.map(()=>new G),m=new et,y=new At,w={rotationSky:{value:m},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},c=`
    uniform mat4 rotationSky;
    uniform sampler2D clouds;
    uniform vec3 moon;
    uniform vec4 weather;
    uniform float phase,seconds;
    attribute vec2 photometry;
    varying float opacity;
    varying vec3 starlight;
    void main(){
      vec3 dir=mat3(rotationSky)*position;
      gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*dir,1.)).xyww;
      float a=atan(dir.x,-dir.z)/6.283185+.5;
      float cover=texture2D(clouds,vec2(a,max(0.,dir.y)*.78+.018)).r;
      opacity=smoothstep(1.21,1.94,phase)*smoothstep(.04,.26,dir.y)*(1.-.91*cover)
        *(1.-smoothstep(.975,.999,dot(dir,moon)));
      opacity*=1.-smoothstep(.04,.77,weather.x);
      float v=photometry.x,b=clamp((photometry.y+.12)/1.8,0.,1.);
      starlight=mix(vec3(.63,.82,1.),vec3(1.,.63,.31),b);
      float brightness=clamp((6.6-v)/6.5,.0,1.);
      starlight*=(.94+7.7*brightness*brightness)*(.93+.07*sin(seconds*2.+position.y*613.));
      gl_PointSize=3.25+8.8*brightness*brightness;
    }`,h=new ft;h.setAttribute("position",new ut(a,3)),h.setAttribute("photometry",new ut(r,2));const d=new ft;d.setAttribute("position",h.attributes.position),d.setAttribute("photometry",h.attributes.photometry),d.setIndex(n);const g={uniforms:w,vertexShader:c,transparent:!0,blending:$t,depthWrite:!1},x=new qt(h,new Ve({...g,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),k=new Jt(d,new Ve({...g,fragmentShader:`
    varying float opacity;
    void main(){gl_FragColor=vec4(.53,.83,1.,opacity*.23);}
  `}));x.name="Island stars",k.name="Constellation guides";for(const v of[x,k])v.frustumCulled=!1,v.renderOrder=-390,i.add(v);let T=!0;function b(v){co(v,m),y.setFromMatrix4(m).transpose(),x.visible=e.phase.value>1.21&&e.below.value===0,k.visible=x.visible&&T}function S(){if(!(!x.visible||o.value.x>.34)){for(let v=0;v<l.length;v++)u[v].copy(l[v]).transformDirection(m);return u}}return{skyInverse:y,update:b,orion:S,toggle(){T=!T},dispose(){i.remove(x,k),h.dispose(),d.dispose(),x.material.dispose(),k.material.dispose()}}}const Ie=6e4,Ue=24*Ie,ho=[5+55/60,12,17.75,24];class fn{constructor(e,t=12){this.epoch=e,this.epoch-=t*Ie}hour(e){return((e-this.epoch)%Ue+Ue)%Ue/Ie}skip(e){const t=this.hour(e);this.epoch=e-ho.find(s=>s>t)*Ie}}function fo(){const i=new G,e=new G,t=new G,{cos:s,sin:o,PI:a}=Math,r=_.smoothstep;function n(f){const l=Math.abs(f-12),u=r(l,3.5,5.4),m=r(l,5.7,7.8),y=(f-6)*a/12,w=s(y),c=o(y);i.set(.83*w+.35*c,.79*c,(.69+.42*r(-w,0,1))*w*w-.71*c).normalize();const h=(f<12?f+24:f)-19.25,d=_.clamp(h/9.5,-.25,1.25)*a;e.set(.85*s(d)-.42*o(d),.62*o(d),.53-.24*o(d)).normalize();const g=r(l,6.15,7.2);return t.lerpVectors(i,e,g),t.y=Math.max(t.y,.075),t.normalize(),u+m}return{solar:i,lunar:e,key:t,sample:n}}async function un(i,e,t=!1,s=!1){const o=await Me("cumulus");o.wrapT=es;const a=fo(),r=new pe(new Te(0,0,0,0)),n=await lo(i,e,o,a.lunar,r);let f=0;const l=new Ae(new ts(405,48,24),new Ve({side:ss,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:n.skyInverse},solar:{value:a.solar},lunar:{value:a.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
      ray=position; gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;
    }`,fragmentShader:`varying vec3 ray;
    uniform sampler2D clouds;
    uniform vec3 solar,lunar;
    uniform mat3 skyInverse;
    float dustHash(vec3 p){
      p=fract(p*.1031);
      p+=dot(p,p.yzx+33.33);
      return fract((p.x+p.y)*p.z);
    }
    float dustField(vec3 p){
      vec3 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec3 d=vec3(1.,0.,0.);
      return mix(mix(mix(dustHash(i),dustHash(i+d.xyy),f.x),mix(dustHash(i+d.yxy),dustHash(i+d.xxy),f.x),f.y),
        mix(mix(dustHash(i+d.yyx),dustHash(i+d.xyx),f.x),mix(dustHash(i+d.yxx),dustHash(i+d.xxx),f.x),f.y),f.z);
    }
    uniform float phase,seconds;
    uniform vec4 weather;
    void main(){
      vec3 r=normalize(ray);
      float h=max(0.,r.y),f=pow(h,.57);
      float gold=min(phase,1.),night=max(0.,phase-1.);
      float a=atan(r.x,-r.z)/6.283185+.5;
      // Use the shorter longitude delta across the panorama seam.
      vec2 uv=vec2(a,h*.78+.018),dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=round(dx.x);dy.x-=round(dy.x);
      float veil=pow(max(0.,dot(normalize(vec3(r.x,.24,r.z)),normalize(vec3(solar.x,.24,solar.z)))),2.4);
      // A full storm completely replaces the clear sky. Avoid evaluating
      // the hidden sun, moon, clouds and procedural Milky Way in either pass.
      vec3 col=vec3(0.);
      if(weather.x<.96){
        float dawn=smoothstep(.0,.7,solar.x)*gold;
        vec3 haze=mix(mix(vec3(.92,1.13,1.47),vec3(1.45,.82,.57),gold),vec3(.064,.153,.34),night);
        vec3 zenith=mix(mix(vec3(.133,.396,.789),vec3(.25,.24,.49),gold),vec3(.003,.009,.058),night);
        zenith+=dawn*(1.-night)*vec3(.015,.09,.20);
        // Twilight cools overhead first. A thinner coral band survives low
        // on the horizon, with the softer rose palette on the eastern shore.
        float low=gold*(1.-smoothstep(.0,.34,solar.y))*(1.-night);
        haze=mix(haze,vec3(1.04,.32,.13)+dawn*vec3(.04,.065,.17),low);
        zenith=mix(zenith,vec3(.118,.082,.258)+dawn*vec3(.01,.055,.089),low);
        col=mix(haze,zenith,smoothstep(0.,.54,f));
        vec3 cloud=textureGrad(clouds,uv,dx,dy).rgb;
        vec3 shade=mix(mix(vec3(.82,.92,1.25),vec3(.5,.22,.35),gold),vec3(.023,.051,.124),night);
        vec3 rim=mix(mix(vec3(1.76,1.48,1.45),vec3(1.81,.85,.47),gold),vec3(.152,.22,.41),night);
        rim+=vec3(0.,.045,.24)*dawn*(1.-night);
        shade=mix(shade,vec3(.24,.085,.17),low);
        rim=mix(rim,vec3(1.19,.32,.145)+dawn*vec3(.04,.055,.17),low);
        vec3 puff=mix(shade,rim,smoothstep(.25,.93,cloud.g*.69+cloud.b*.46));
        float cover=cloud.r*smoothstep(-.03,.11,h)*smoothstep(.0,.145,h);
        col=mix(col,puff,cover);
        if(night>0.){
          // A faint, irregular Milky Way follows the galactic plane.
          vec3 equator=skyInverse*r;
          float latitude=dot(equator,vec3(-.198,-.868,-.456));
          if(abs(latitude)<.34){
            float dust=.52*dustField(equator*15.)+.3*dustField(equator*41.)+.18*dustField(equator*128.);
            float belt=abs(latitude+(dust-.5)*.29);
            float band=(1.-smoothstep(.0,.27,belt))*dust*dust*smoothstep(.0,.06,belt+.018);
            col+=vec3(.123,.14,.25)*band*night*night*smoothstep(.07,.42,h)*(1.-cover);
          }
        }
        // Keep the afterglow on the horizon as the sun passes below it.
        col=mix(col,vec3(1.9,1.13,.94),.43*max(0.,r.x)*(1.-smoothstep(.0,.48,h))*(1.-gold));
        vec3 glow=mix(vec3(2.3,1.02,.64),vec3(1.8,.49,.135)+dawn*vec3(0.,.05,.18),low);
        col=mix(col,mix(vec3(1.86,1.14,.99),glow,gold),
          (.03+.45*veil)*(1.-smoothstep(.08,.72,h))*(1.-night));
        float s=max(0.,dot(r,solar));
        vec3 tint=mix(vec3(1.54,1.12,.91),vec3(1.8,.69,.24),gold);
        float disk=smoothstep(.99938,.99959,s);
        float halo=.36*pow(s,9.)+1.8*pow(s,142.);
        col+=tint*(halo*(1.-.77*low)+disk*(10.-5.*low))
          *(1.-night)*smoothstep(-.12,-.025,solar.y);
        float m=max(0.,dot(r,lunar));
        col+=vec3(.49,.78,1.)*(.12*pow(m,9.)+.58*pow(m,142.)+3.2*smoothstep(.99938,.99959,m))
          *night*smoothstep(-.05,.08,lunar.y)*(1.-.78*cover);
      }
      if(weather.x>0.){
        // Two offset layers of the same painted cloud field. Keep the
        // longitude seam and the upper pole quiet as the wind picks up.
        vec2 drift=vec2(seconds*.00083,0.);
        vec3 bank=textureGrad(clouds,uv+drift,dx,dy).rgb;
        vec3 scud=textureGrad(clouds,uv*vec2(2.,.74)+drift*3.7+vec2(.43,.092),
                              dx*vec2(2.,.74),dy*vec2(2.,.74)).rgb;
        float density=(.64*bank.r+.36*scud.r)*smoothstep(.015,.15,h)*(1.-smoothstep(.64,.99,h));
        float dusk=gold*(1.-night);
        vec3 horizon=mix(mix(vec3(.61,.74,.86),vec3(.85,.44,.39),gold),vec3(.051,.073,.16),night);
        vec3 sheet=mix(mix(vec3(.19,.27,.42),vec3(.164,.073,.19),gold),vec3(.013,.02,.063),night);
        float rise=smoothstep(0.,.66,pow(h,.54));
        vec3 rainSky=mix(horizon,sheet,rise);
        vec3 lining=mix(vec3(.56,.65,.84),vec3(.66,.32,.28),dusk);
        float edge=smoothstep(.38,.96,.58*bank.g+.28*scud.b+.14*bank.b);
        rainSky=mix(rainSky,sheet*.62+lining*(1.-.89*night)*(.12+.72*edge),density*.84);
        rainSky+=vec3(.64,.26,.155)*veil*dusk*exp(-h*7.);
        rainSky*=1.-.14*weather.y-.22*weather.z;
        // Sheet lightning illuminates a bank out over the water, never
        // flashing the entire screen or adding a second shadow light.
        float strike=pow(max(0.,dot(r,normalize(vec3(-.58,.21,.82)))),25.);
        rainSky+=weather.w*strike*vec3(.54,.57,.91)*(.43+.55*density);
        col=mix(col,rainSky,smoothstep(0.,.96,weather.x));
      }
      gl_FragColor=vec4(col,1.);
    }`}));l.frustumCulled=!1,l.renderOrder=-400,i.add(l);const u=new os,m=new ns;u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.025,u.shadow.bias=-21e-5,u.shadow.radius=2.65;const y=t?new pt(9227503,46,545):new as(9227503);i.fog=y,i.add(m,u,u.target);function w(v){e.phase.value=v,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][v]).normalize(),t&&v===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&v===1&&e.sunDir.value.set(.83,.24,.52).normalize(),a.solar.copy(e.sunDir.value),a.lunar.copy(e.sunDir.value),u.color.set([16769207,16758133,11193087][v]),u.intensity=[5.61,4.42,.69][v],m.color.set([9614847,11582975,9943039][v]),m.groundColor.set([7695006,8552113,11246536][v]),m.intensity=[1.01,.97,.64][v],s&&v===0&&(m.groundColor.set(14065284),m.intensity=1.28)}const c=(v,A,p)=>[v,A,p].map(q=>new tt(q)),h=c(16769207,16758133,11193087),d=c(9614847,11582975,9943039),g=c(s?14065284:7695006,8552113,11246536),x=c(14276592,16764077,2705027),k=c(162730,162730,410464);function T(v,A){const p=e.phase.value;v.copy(A[0]).lerp(A[1],Math.min(1,p)).lerp(A[2],Math.max(0,p-1))}function b(v,A,p){const q=e.phase.value;return q<=1?_.lerp(v,A,q):_.lerp(A,p,q-1)}function S(v){f=v,e.phase.value=a.sample(v),e.sunDir.value.copy(a.key),T(u.color,h),T(m.color,d),T(m.groundColor,g);const A=_.smoothstep(a.solar.y,-.06,.19),p=_.smoothstep(a.lunar.y,-.05,.18);u.intensity=b(5.61,4.42,.69)*(A+p),m.intensity=b(s?1.28:1.01,.97,.64)}return w(0),{light:w,time:S,sun:u,bounce:m,weather:r.value,get phase(){return e.phase.value},toggleStars:n.toggle,orion:n.orion,quality(v){var p;u.castShadow=v>0;const A=v===3?3072:v===2?2048:1024;u.shadow.mapSize.width!==A&&((p=u.shadow.map)==null||p.dispose(),u.shadow.map=null,u.shadow.mapSize.set(A,A))},follow(v){if(n.update(f),T(y.color,e.below.value?k:x),y instanceof pt){const p=_.smoothstep(v.position.y,80,380);y.near=e.below.value?0:46+p*2400,y.far=e.below.value?63:b(612,755,534)+p*2400}else y.density=e.below.value?.027:b(.006,.008,.011);const A=u.target.position;if(A.set(Math.round(v.position.x/4)*4,0,Math.round(v.position.z/4)*4-6),t){const p=v.position.y>700,q=p?850:v.position.y>90?145:43,R=u.shadow.camera;R.right!==q&&(Object.assign(R,{left:-q,right:q,top:q,bottom:-q,far:q*5}),R.updateProjectionMatrix()),p?A.set(0,0,0):A.y=Math.round(Math.max(0,v.position.y-5)/4)*4,u.position.copy(A).addScaledVector(e.sunDir.value,q*2.4),u.shadow.normalBias=p?.52:.035;return}u.position.copy(A).addScaledVector(e.sunDir.value,88)},dispose(){n.dispose(),u.shadow.dispose(),o.dispose(),i.remove(l,u,u.target,m),l.geometry.dispose(),l.material.dispose()}}}const uo=`
varying vec2 screen;
varying vec3 direction;
uniform sampler2D sceneMap, sceneDepth, mirror, patterns, bathymetry, contactMap;
uniform vec3 plunge;
uniform float plaza;
uniform mat4 skiffInverse;
uniform vec2 pixel,rangeZ,maskCenter;
uniform vec4 field;
uniform vec4 weather;
uniform float wide,altitude,scoped,localReef;
uniform vec3 eye,sunDir;
uniform float phase,seconds,below;
float lit(float day,float gold,float night){
  return mix(mix(day,gold,min(phase,1.)),night,max(0.,phase-1.));
}
vec3 lit(vec3 day,vec3 gold,vec3 night){
  return mix(mix(day,gold,min(phase,1.)),night,max(0.,phase-1.));
}
float zAt(vec2 p){
  float z=textureLod(sceneDepth,p,0.).r;
  return (rangeZ.x*rangeZ.y)/(rangeZ.y-z*(rangeZ.y-rangeZ.x));
}
vec3 grain(vec2 p){return texture2D(patterns,p).rgb;}
float wave(vec2 p){
  return .046*sin(dot(p,vec2(.77,.84))+seconds*1.36)
    +.041*cos(p.y*1.85-p.x*.35+seconds*1.52);
}
vec3 waterNormal(vec2 p){
  vec2 a=grain(p*.061+vec2(.013,-.027)*seconds).rg-.5;
  vec2 b=grain(p.yx*vec2(.103,.077)-seconds*.016).rg-.5;
  vec2 c=grain(p*.244+seconds*.031).rg-.5;
  vec2 slope=(a+.67*b+.4*c)*.318;
  slope.y+=.038*sin(.6*p.x+1.65*p.y+seconds);
  return normalize(vec3(slope.x,1.,slope.y));
}
float occlusion(float d){
  if(d>42.)return 1.;
  float ao=0.;
  vec2 axis=vec2(.74,.66);
  for(int i=0;i<8;i++){
    vec2 off=axis*(.012+.018*float(i))*vec2(pixel.x/pixel.y,1.)/max(d,1.);
    float diff=d-zAt(screen+off);
    ao+=smoothstep(.014,.16,diff)*(1.-smoothstep(.23,1.,diff));
    axis=mat2(-.737,.676,-.676,-.737)*axis;
  }
  return 1.-ao*.054;
}
vec3 glimmer(vec3 r,vec3 n){
  vec3 halfDir=normalize(sunDir-r);
  float glitter=max(0.,dot(halfDir,n));
  float sun=max(0.,dot(sunDir,reflect(r,n)));
  vec3 light=lit(vec3(1.24,1.19,1.),vec3(1.72,.87,.47),vec3(.35,.77,1.6));
  return light*(9.4*pow(glitter,5370.)+.26*pow(sun,85.)+.093*pow(sun,8.));
}
${Gt}
// Elevated courtyard pool. Reuse the lagoon's HDR buffers, moving normal
// field and solar specular, with local tile depth and twelve jet impacts.
vec3 reflectingPool(vec3 r,float hit,vec3 base){
  if(plaza<.5||r.y>=-.001)return base;
  float d=(13.581-eye.y)/r.y;
  if(d<0.||d>=hit)return base;
  vec2 p=eye.xz+d*r.xz-vec2(-22.,146.);
  float radius=length(p);
  if(radius>2.104)return base;
  vec3 n=waterNormal(p*3.);
  float stepAngle=3.14159265/6.;
  float a=stepAngle*floor(atan(p.x,p.y)/stepAngle+.5);
  vec2 delta=p-vec2(sin(a),cos(a))*1.786;
  float splash=length(delta);
  float t=seconds*1.23+a*2.;
  float ring=sin(splash*54.-6.283185*t);
  n.xz+=delta/max(.001,splash)*ring*.16*exp(-6.*splash);
  n=normalize(n);
  float depth=hit-d;
  vec2 uv=clamp(screen+n.xz*.038*smoothstep(.01,.38,depth),pixel,1.-pixel);
  vec3 tile=mix(base,texture2D(sceneMap,uv).rgb,smoothstep(0.,.11,zAt(uv)*length(direction)-d));
  float sun=lit(1.,.68,.16);
  vec3 glass=tile*vec3(.13,.71,.63)+vec3(.002,.31,.34)*sun;
  glass+=sun*vec3(.22,.83,.77)*poolLight(p*2.6+n.xz,seconds);
  glass=mix(glass,vec3(.59,1.23,1.58)*sun,.08+.53*pow(1.-max(dot(-r,n),0.),3.));
  float lace=texture2D(patterns,p*.73+seconds*.026).a;
  float contact=1.-smoothstep(.01,.085,min(2.08-radius,-r.y*depth));
  float foam=(1.-smoothstep(.012,.24,lace))*(contact+.89*(1.-smoothstep(.025,.14,splash)));
  foam+=smoothstep(.76,.983,ring)*(1.-smoothstep(.02,.27,splash));
  glass+=glimmer(r,n)+sun*vec3(1.7,2.1,2.2)*foam;
  return mix(base,glass,smoothstep(.001,.052,depth));
}
// A drop has a fixed centre for its lifetime. Re-seed the next impact,
// including its size and offset, only after the previous ring has faded.
vec3 impactNoise(vec3 cell){
  vec3 p=fract(cell*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yxx)*p.zyx);
}
float rainRing(vec2 uv,float layer){
  vec2 cell=floor(uv);
  vec3 phaseSeed=impactNoise(vec3(cell,layer));
  float clock=seconds*(1.14+.83*phaseSeed.x)+phaseSeed.y;
  vec3 drop=impactNoise(vec3(cell,floor(clock)+layer));
  float age=fract(clock)*mix(1.07,1.82,phaseSeed.z);
  float size=mix(.115,.226,drop.z);
  // Reserve the entire expanding ring plus its antialias fringe. Two
  // differently oriented fields can overlap without clipped cell edges.
  vec2 centre=mix(vec2(size+.047),vec2(.953-size),drop.xy);
  float d=length(fract(uv)-centre);
  float stroke=1.-smoothstep(.002,.032,abs(d-size*age*(1.28-.28*age)));
  return stroke*smoothstep(0.,.045,age)*max(0.,1.-age)*(.52+.78*drop.z);
}
vec3 lagoon(vec3 r,float sea,float hit,vec3 shore,vec3 base){
  // Evaluate the authored hull at this exact wave height in its bobbing frame.
  // Identity means the stand-in has been replaced with an external model.
  if(skiffInverse[3].w>0. && dot(skiffInverse[3].xyz,skiffInverse[3].xyz)>1.){
    vec3 local=(skiffInverse*vec4(shore,1.)).xyz;
    float t=local.z/2.46;
    float beam=.98*(1.-t*t)*(.97+.12*t)+.026;
    float width=beam*(.49+.51*(local.y+.32)/(.70+.32*t*t+.077*t));
    if(abs(t)<1. && abs(local.x)<width)return base;
  }
  vec2 p=shore.xz;
  bool pond=wide>.5&&length(p-vec2(28.,-62.))<38.;
  float inlet=wide*(1.-smoothstep(55.,78.,length(p-vec2(-215.,-85.))));
  vec3 n=waterNormal(p);
  if(weather.x>0.){
    // Roughen only the normal field. Wave height, the physics waterline
    // and the submerged hull cutout remain exactly where they were.
    vec2 swell=grain(p*.089+vec2(.024,.049)*seconds).gb-.5;
    float wind=.24*weather.x+.39*weather.y+.44*weather.z;
    n=normalize(vec3(n.x*(1.+wind)+swell.x*wind*.19,n.y,n.z*(1.+wind)+swell.y*wind*.24));
  }
  if(pond)n=normalize(vec3(.44*n.x,1.,.44*n.z));
  float fade=smoothstep(18.,123.,sea);
  // Use vertical bathymetry for colour. Camera-ray thickness alone paints
  // false seams wherever a reef or a distant cliff crosses the sightline.
  float thickness=max(0.,hit-sea);
  float bottom=mix(22.,32.,wide)*texture2D(bathymetry,clamp((p+field.xy)/field.zw,0.,1.)).r;
  float depth=max(0.,thickness*(-r.y));
  float waterDepth=mix(depth,bottom,smoothstep(.17,1.6,thickness));
  if(altitude>.99){
    vec3 shallow=vec3(.002,.85,.68),shelf=vec3(.001,.32,.56),blue=vec3(.009,.073,.212);
    vec3 map=mix(shallow,shelf,smoothstep(1.,10.,bottom));
    map=mix(map,blue,smoothstep(7.,31.,bottom));
    float cloud=textureLod(patterns,p*.00052,0.).r;
    map*=.73+.46*cloud+.17*textureLod(patterns,p*.015,1.).b;
    return mix(map,base,.49*exp(-bottom*.23))+vec3(.64,.85,.86)*(1.-smoothstep(.05,.41,bottom));
  }
  float light=lit(1.,.61,.115);
  vec2 rippleUV=p*.063+vec2(-.016,.019)*seconds;
  vec3 cell=grain(rippleUV);
  float window=localReef*(1.-smoothstep(23.,34.,hit))*smoothstep(.07,.42,-r.y);
  vec2 uvBend=(1.-.72*window)*(n.xz+.04*(cell.gb-.5))*vec2(.049,.076);
  // Stop a bent ray at the water's edge. A continuous weight prevents a
  // hard cut from refracted to dry colour along the shallow rock shelf.
  vec2 refracted=clamp(screen+uvBend*smoothstep(.09,1.5,thickness),pixel,1.-pixel);
  float through=zAt(refracted)*length(direction);
  float valid=smoothstep(.0,.45,through-sea);
  vec3 floorRGB=mix(base,texture2D(sceneMap,refracted).rgb,valid);
  vec3 emerald=vec3(.003,1.03,.53),aqua=vec3(.002,.49,.82),deep=vec3(.006,.049,.42);
  float shadow=smoothstep(.02,.56,floorRGB.g+.12*floorRGB.b);
  float pool=max(0.,waterDepth+.35*(cell.b-.5));
  vec3 color=mix(emerald,aqua,smoothstep(.48,4.2,pool));
  color=mix(color,deep,smoothstep(2.9,12.8,pool));
  if(pond)color=mix(vec3(.08,.44,.36),vec3(.032,.21,.29),smoothstep(0.,3.3,pool));
  vec3 jade=mix(vec3(.002,.94,.52),vec3(.002,.52,.77),smoothstep(1.,3.6,pool));
  color=mix(color,mix(jade,vec3(.006,.055,.35),smoothstep(2.76,6.75,pool)),inlet);
  float canyon=wide>.5?1.-smoothstep(26.,62.,length(p-vec2(-70.,371.))):0.;
  color=mix(color,vec3(.01,.102,.319),canyon*smoothstep(4.,14.,pool)*.69);
  float shade=mix(.53,1.,shadow);
  color*=light*(.87+.25*cell.b)*mix(shade,1.,smoothstep(3.,13.,pool));
  // Let the seabed recede into the same illuminated scattering medium as the
  // horizon. A single attenuation term avoids the old dark band at 6-8 m.
  vec3 transmit=exp(-min(90.,pond?thickness:mix(thickness,min(thickness,depth*1.57+.26),.83))*(pond?vec3(.9,.68,.52):vec3(1.17,.31,.23)));
  // Keep the blue path length in the distance. In the local shallows
  // let the sand, fish and coral reflect their own colour through the film.
  transmit=mix(transmit,exp(-min(thickness,depth*1.45+.18)*vec3(.22,.122,.104)),window);
  vec3 liquid=mix(color,floorRGB,transmit);
  // Retain the bed's value contrast in the shallows, including slate
  // shingle in shade, without a second attenuation pass on deeper water.
  float shallow=(1.-smoothstep(1.5,4.1,pool))*smoothstep(.055,.39,depth);
  if(!pond)liquid*=mix(vec3(1.),vec3(.65,.96,1.04)*mix(.55,1.09,shadow),shallow);
  float fresnel=pow(1.-clamp(dot(n,-r),0.,1.),3.);
  vec2 uv=.5+(vec2(screen.x,1.-screen.y)-.5)*.83+n.xz*vec2(.092,.21)*(1.-fade*.74);
  vec3 reflection=texture2D(mirror,clamp(uv,.002,.998)).rgb;
  // Sky reflection is filtered by the local tint at grazing incidence.
  // Narrow, shaded inlets carry the colour of their banks through the sheen.
  float enclosure=pond?.64:inlet*.84;
  float angle=clamp(1.+r.y,0.,1.);
  float bandLight=pow(max(0.,dot(normalize(vec3(r.x,.3,r.z)),normalize(vec3(sunDir.x,.3,sunDir.z)))),3.);
  float veil=angle*angle;
  float blueWater=smoothstep(4.5,12.,pool)*(1.-inlet);
  float reflected=(1.-window*.42)*clamp(.024+.22*fresnel+.145*veil+.13*n.z,0.,.72);
  reflected*=1.-.37*blueWater;
  if(pond)reflected=.23+.23*veil;
  vec3 tint=mix(vec3(.68,.98,1.),vec3(.21,.64,.88),enclosure);
  if(scoped>.5)reflection=mix(vec3(.53,.78,1.),vec3(.04,.1,.16),max(0.,phase-1.));
  liquid=mix(liquid,reflection*tint,reflected*(1.-.36*enclosure-.48*canyon));
  vec3 sheen=lit(mix(vec3(.66,1.,1.29),vec3(1.76,1.24,1.11),bandLight),vec3(1.31,.55,.31),vec3(.06,.14,.29));
  liquid=mix(liquid,sheen,(.074-.071*enclosure)*(1.-.42*blueWater)*veil*(.6+.7*cell.r));
  liquid+=sheen*bandLight*veil*(1.-enclosure)*(.052+.26*max(0.,cell.g-.48));
  vec3 spec=glimmer(r,n);
  // Short capillary waves split the reflection into tiny, moving sun glints.
  vec2 chop=grain(p*vec2(.81,1.31)+seconds*vec2(-.08,.115)).rg-.5;
  vec3 micro=normalize(n+vec3(chop.x,0.,chop.y)*.58);
  float peak=max(0.,dot(normalize(sunDir-r),micro));
  vec3 spray=normalize(n+vec3(chop.x,0.,chop.y)*1.28);
  float flash=max(0.,dot(normalize(sunDir-r),spray));
  spec+=vec3(17.,15.,13.)*light*(pow(peak,7280.)+.86*pow(flash,4230.));
  // Fade the glint as the single shadow light hands over to the moon.
  float handoff=smoothstep(1.05,1.4,phase)*(1.-smoothstep(1.5,1.9,phase));
  liquid+=spec*(1.-handoff)*(1.-.89*fade)*mix(.34,1.,shadow)*(1.-.98*weather.x);

  // The thin orthographic slice catches even the far side of a floating
  // object where the viewer's depth buffer only sees the distant seabed.
  vec2 maskUV=.5+(p-maskCenter)*vec2(1.,-1.)/64.;
  float proximity=0.;
  if(scoped<.5&&all(greaterThan(maskUV,vec2(.01)))&&all(lessThan(maskUV,vec2(.99)))){
    vec2 coord=maskUV+n.xz*.0038+.002*(cell.rg-.5);
    float edge=max(abs(maskUV.x-.5),abs(maskUV.y-.5));
    proximity=(textureLod(contactMap,coord,2.05).r+.39*textureLod(contactMap,coord,3.36).r)
      *(1.-smoothstep(.43,.489,edge));
  }
  vec2 laceUV=p*.117+.038*cell.gb+vec2(.006,.008)*seconds;
  float cells=texture2D(patterns,laceUV).a;
  float fray=grain(p*.46+vec2(.02,-.06)*seconds).g;
  float lace=(1.-smoothstep(.019,.156,cells))*smoothstep(.33,.73,cell.r*.51+.49*fray);
  // Very short ripples catch scattered sky light even outside the solar path.
  float glint=smoothstep(.79,.89,cell.g)*smoothstep(.57,.79,fray);
  liquid+=vec3(6.,6.3,6.7)*glint*light*(1.-fade)*smoothstep(.08,.68,thickness)*(1.-.94*weather.x);

  // Suppress foam false positives on submerged pebbles and coral.
  // Vertical contact, unlike eye-ray length, is stable as the camera lowers.
  vec2 facets=grain(p*vec2(.54,.93)+seconds*vec2(.021,-.086)).gr;
  float pin=smoothstep(.82,.93,facets.x)*smoothstep(.62,.87,facets.y);
  liquid+=vec3(11.,10.8,9.5)*pin*light*smoothstep(.3,1.,shadow)*(1.-fade)*(1.-.94*weather.x);
  float contact=depth;
  float band=contact+.018*sin(dot(p,vec2(2.04,1.56))+seconds*1.4)+.064*(cell.g-.5);
  float aa=clamp(fwidth(band),.003,.016);
  float rim=1.-smoothstep(.008,.012+aa,abs(band-.057));
  float echo=(1.-smoothstep(.004,.009+aa,abs(band-.138)))*smoothstep(.36,.68,cell.g);
  float foam=max(rim,.83*echo);
  foam=max(foam,lace*(1.-smoothstep(.048,.214,contact)));
  foam=max(foam,1.-smoothstep(.006,.021,contact));
  foam*=1.-smoothstep(.05,.25,bottom);
  // Finish steep terrain cuts right at the swash. This covers the shelf
  // lip where the sparse bathymetry samples are deeper than the hit.
  float lip=contact+.056*sin(4.4*p.x-3.7*p.y+seconds)+.14*(cell.g-.5);
  float fleck=(1.-smoothstep(.009,.022+aa,abs(lip-.058)))*smoothstep(.36,.66,fray);
  foam=max(foam,fleck*(.74-.52*smoothstep(.09,.36,bottom)));
  // Two contours of the filtered waterline silhouette wrap the occluded
  // sides of lily pads and ledges without filling in the entire contact map.
  float line=proximity*(.81+.39*cell.g+.22*(fray-.5));
  float ribbon=smoothstep(.184,.256,line)*(1.-smoothstep(.357,.438,line));
  float trace=smoothstep(.044,.071,line)*(1.-smoothstep(.083,.117,line));
  foam=max(foam,max(ribbon,.75*trace*smoothstep(.25,.58,cell.r)));
  foam=max(foam,smoothstep(.08,.38,line)*lace*.82);
  // Ray-derived depth keeps the one-metre bathymetry cells out of the
  // close-up surf. Wispy returns break up before the centre of a pool.
  float crest=depth+.036*sin(1.32*p.x+.7*p.y+seconds)+.13*(cell.b-.5);
  float wash=1.-smoothstep(.009,.031,abs(crest-.21-.061*sin(.47*p.x+seconds*1.3)));
  float gaps=smoothstep(.31,.69,.59*cell.r+.41*fray);
  foam=max(foam,(.81*wash*gaps+.46*lace*(1.-smoothstep(.12,.32,depth)))
    *(1.-smoothstep(.18,.4,bottom)));
  float poolDist=length(p-plunge.xy)/plunge.z;
  float breaker=1.-smoothstep(.35,1.28,poolDist+.48*(cell.r-.5));
  foam=max(foam,breaker*(.77+lace+.33*sin(poolDist*23.-seconds*4.)));
  vec3 white=vec3(1.14,1.95,2.08)*light*mix(.65,1.,shadow);
  if(pond)foam*=.19;
  liquid=mix(liquid,white,clamp(foam,0.,1.)*(1.-smoothstep(24.,96.,sea)));
  vec3 mist=lit(vec3(1.03,1.14,1.42),vec3(1.45,.82,.57),vec3(.03,.087,.24));
  if(weather.x>0.){
    vec3 squall=lit(vec3(.61,.74,.86),vec3(.85,.44,.39),vec3(.051,.073,.16))
      *(1.-.14*weather.y-.22*weather.z);
    mist=mix(mist,squall,smoothstep(0.,.96,weather.x));
    liquid*=1.-weather.x*vec3(.16,.21,.15)-.20*weather.z;
    liquid=mix(liquid,reflection*vec3(.87,.94,1.),weather.x*veil*.26);
    // Independent, rotated layers in world metres keep impacts fixed as
    // the camera moves. The second field fills the gaps between clusters.
    if(weather.y>0.&&sea<21.){
      vec2 a=mat2(.8,.6,-.6,.8)*p;
      vec2 b=mat2(.3846154,-.9230769,.9230769,.3846154)*p;
      float rings=rainRing(a*1.92,13.)+.83*rainRing(b*2.31,91.);
      float sparkle=min(1.,rings)*(1.-smoothstep(10.,21.,sea))*smoothstep(.04,.32,-r.y);
      liquid+=weather.y*sparkle*light*vec3(.48,.63,.76);
    }
  }
  float distanceFog=smoothstep(95.-weather.x*54.,580.-weather.x*285.-weather.z*100.,sea);
  liquid=mix(liquid,mist,mix(smoothstep(58.,275.,sea),distanceFog*(1.-altitude),wide));
  return mix(liquid,base,wide*smoothstep(1090.,2130.,sea));
}
vec3 dive(vec3 r,float hit,float sea,vec3 base){
  float path=min(sea,mix(hit,40.,smoothstep(18.,40.,hit)));
  float moon=lit(1.,.82,.22);
  vec3 radiance=vec3(.004,.39,.69)*moon;
  vec3 fog=mix(vec3(.002,.021,.09)*moon,radiance,smoothstep(-.54,.82,r.y)*.89);
  float sun=pow(max(dot(r,sunDir),0.),5.);
  fog+=moon*vec3(.01,.59,.72)*sun;
  // Attenuate light on the tall submerged bases of coastal cliffs.
  base=mix(base,fog,smoothstep(12.,30.,hit));
  if(sea<hit && sea<100.){
    vec2 p=eye.xz+sea*r.xz;
    vec3 n=waterNormal(p);
    float window=smoothstep(.58,.8,dot(n,r));
    vec3 shimmer=texture2D(sceneMap,screen+n.xz*.11).rgb;
    float pattern=grain(p*.22+seconds*.018).b;
    vec3 surface=vec3(.002,.19,.29)*moon*(.54+pattern);
    surface+=vec3(.03,.32,.47)*smoothstep(.6,.92,pattern)*moon;
    base=mix(fog,mix(surface,shimmer*vec3(.19,1.23,1.44),window),1.-smoothstep(18.,57.,sea));
    base+=glimmer(-r,n)*.38+vec3(.08,1.23,1.44)*sun*moon;
  }
  vec3 beam=vec3(0.);
  // Integrate a moving surface aperture along the view ray up to the first occluder.
  for(int i=0;i<11;i++){
    float d=path*(float(i)+.5)/11.;
    vec3 q=eye+r*d;
    vec2 aperture=q.xz-q.y*sunDir.xz/max(.4,sunDir.y);
    vec2 uv=aperture*vec2(.043,.014)+vec2(.014,.006)*seconds;
    float a=textureLod(patterns,uv,.8).b;
    beam+=max(0.,a-.47)*vec3(.12,.94,1.26)*exp(-d*.055+.083*q.y);
  }
  vec3 transmission=exp(-path*vec3(.071,.029,.027));
  return mix(fog,base,transmission)+beam*(.032*path)*moon*(.55+sun);
}
void main(){
  vec3 r=normalize(direction);
  float z=zAt(screen), hit=z*length(direction);
  float sea=-eye.y/r.y;
  if(sea>0. && sea<180. && abs(r.y)>.012){
    vec2 q=eye.xz+sea*r.xz;
    float ripple=(1.-smoothstep(12.,90.,sea))*smoothstep(.02,.18,abs(r.y));
    float first=sea+wave(q)*ripple/r.y;
    sea+=wave(eye.xz+first*r.xz)*ripple/r.y;
  }
  if(sea<=0.) sea=10000.;
  vec3 color=texture2D(sceneMap,screen).rgb*occlusion(z);
  if(below>.5)color=dive(r,hit,sea,color);
  else if(sea<hit){
    vec3 surface=lagoon(r,sea,hit,eye+sea*r,color);
    // Feather the last few centimetres where the displaced surface meets a shelf.
    color=mix(color,surface,smoothstep(0.,.038,(hit-sea)*abs(r.y)));
  }
  if(plaza>.5)color=reflectingPool(r,hit,color);
  color*=1.-.15*dot(screen-.5,screen-.5);
  if(scoped>.5){
    vec2 lens=(screen-.5)*vec2(pixel.y/pixel.x,1.);
    float rim=smoothstep(.44,.97,length(lens));
    color*=1.-.61*rim*rim;
  }
  gl_FragColor=vec4(color,1.);
}`;function po(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function a(n,f,l){const u=Math.floor(n),m=Math.floor(f),y=(h,d)=>o[(h&31)+32*(d&31)],w=_.smootherstep(n-u,0,1),c=_.smootherstep(f-m,0,1);return _.lerp(_.lerp(y(u%l,m%l),y((u+1)%l,m%l),w),_.lerp(y(u%l,(m+1)%l),y((u+1)%l,(m+1)%l),w),c)}for(let n=0;n<256*256;n++){const f=n%256/256,l=Math.floor(n/256)/256,u=a(f*8,l*8,8),m=a(l*16,f*16,16),y=a(f*32,l*32,32);let w=9,c=9;const h=f*11,d=l*11;for(let g=Math.floor(d)-1;g<=Math.floor(d)+1;g++)for(let x=Math.floor(h)-1;x<=Math.floor(h)+1;x++){const k=(x+11)%11+32*((g+11)%11),T=Math.hypot(x+.09+.82*o[k]-h,g+.09+.82*o[k+16]-d);T<w?(c=w,w=T):T<c&&(c=T)}s.set([255*(.64*u+.36*y),255*(.67*m+.33*y),255*(.66*u+.34*m),255*Math.min(1,c-w)],n*4)}const r=new Rt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=Tt,r.magFilter=Ct,r.minFilter=Bt,r}function pn(i,e){const t=new pe(new Te(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let F=0;F<s.length;F++){const E=-Pt((F%512+.5)*236/512-118,(Math.floor(F/512)+.5)*242/512-144);s[F]=Math.round(255*_.clamp(E/22,0,1))}const o=new Rt(s,Math.sqrt(s.length),Math.sqrt(s.length),is);o.minFilter=o.magFilter=Ct,o.needsUpdate=!0;const a=new Fe(1,1,{type:We,samples:4,depthTexture:new rs(1,1,cs)}),r=new ls(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const n=new hs({side:st,fog:!1}),f=new Fe(1536,1536,{generateMipmaps:!0,minFilter:Bt,depthBuffer:!1}),l=new tt(0),u=(e==null?void 0:e.plunge)??$s(),m=new ke,y=new ke(0,-6),w={value:0},c={value:1},h={value:0},d={value:0};let g;const x=e?new Te(700.5,700.5,1401,1401):new Te(118,144,236,242);let k=!1;const T=new Fe(1,1,{type:We}),b=new fs,S=new us,v=new ps,A=new ke,p=new et,q=new At,R=new G,z=new G,M=new ke,B=po(),P=[new gs(new G(0,1,0),0)],D=new Ae(new ds(2,2),new Ve({uniforms:{...i,plaza:d,scoped:w,localReef:c,rangeZ:{value:m},maskCenter:{value:y},wide:{value:+!!e},altitude:h,field:{value:x},contactMap:{value:f.texture},plunge:{value:new G(u.x,u.z,u.r)},bathymetry:{value:o},eye:{value:R},ip:{value:p},rot:{value:q},sceneMap:{value:a.texture},sceneDepth:{value:a.depthTexture},pixel:{value:A},mirror:{value:T.texture},patterns:{value:B},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:uo,depthTest:!1,depthWrite:!1}));D.frustumCulled=!1,S.add(D);const{bloom:L,output:j}=mo();let O,V=0,U=0,K=0,te=!0,ne=0,de=0;return{weather:t.value,async prewarm(F,E,Z){const Q=F.getRenderTarget(),Ce=F.clippingPlanes,W=[];try{F.setRenderTarget(a),W.push(F.compileAsync(E,Z)),F.setRenderTarget(T),F.clippingPlanes=P,b.copy(Z),e&&b.layers.disable(7);const Be=new Lt;E.traverse(ae=>{ae.layers.test(b.layers)&&ae instanceof Ae&&Be.children.push(ae)}),W.push(F.compileAsync(Be,b,E))}finally{F.clippingPlanes=Ce,F.setRenderTarget(Q)}await Promise.all(W)},render(F,E,Z,Q,Ce=!1,W){var lt,ht;w.value=Number(Ce),F.toneMapping=ms,F.toneMappingExposure=((Q==null?void 0:Q.exposure)??117)/100,L.enabled=(W==null?void 0:W.bloom)??(Q==null?void 0:Q.bloom)??!0;const Be=F.getRenderTarget();F.getDrawingBufferSize(M);const ae=c.value&&F.capabilities.maxSamples>=4&&M.x>=1440;if(!W&&ae){const Le=performance.now(),ce=Le-V;if(V=Le,ce>0&&ce<100&&(K+=ce,++U===90)){const _e=K/U;ne=_e>17.1?ne+1:0,de=_e<11?de+1:0,ne>=2&&(te=!1),de>=6&&(te=!0),K=U=0}}const nt=ae&&te,at=W?Math.min(nt&&W.samples?4/3:1,W.width/Math.max(M.x,M.y),W.height/Math.min(M.x,M.y)):nt?Math.min(4/3,2560/M.x,1440/M.y):Math.min(1,[1024,1440,1920][(Q==null?void 0:Q.quality)??2]/M.x),ie=Math.max(1,Math.round(M.x*at)),re=Math.max(1,Math.round(M.y*at));O||(O=new zs(F,new Fe(ie,re,{type:We,depthBuffer:!1})),O.setPixelRatio(1),O.addPass(new Ts(S,v)),O.addPass(L),O.addPass(j)),(ie!==a.width||re!==a.height)&&O.setSize(ie,re);const it=W?Math.min(W.samples,F.capabilities.maxSamples):4;a.samples!==it&&(a.dispose(),a.samples=it),a.setSize(ie,re);const rt=(W==null?void 0:W.contact)??1536,ct=(W==null?void 0:W.reflection)??.45;if(f.setSize(rt,rt),T.setSize(Math.ceil(ie*ct),Math.ceil(re*ct)),A.set(1/ie,1/re),F.setRenderTarget(a),F.render(E,Z),e&&(g??(g=E.getObjectByName("village Fountain")),d.value=+(!!(g!=null&&g.visible)&&!!((lt=g.parent)!=null&&lt.visible))),R.copy(Z.position),q.setFromMatrix4(Z.matrixWorld),p.copy(Z.projectionMatrixInverse),m.set(Z.near,Z.far),h.value=e?_.smoothstep(R.y,220,690):0,e&&(y.set(Math.round(R.x),Math.round(R.z)),r.position.set(y.x,.18,y.y)),!Ce&&!i.below.value&&h.value<.999){b.copy(Z),e&&b.layers.disable(7),b.zoom=.83,b.updateProjectionMatrix(),b.position.y*=-1,Z.getWorldDirection(z),z.y*=-1,b.lookAt(z.add(b.position));const Le=F.clippingPlanes,ce=F.shadowMap.autoUpdate;if(F.shadowMap.autoUpdate=!1,!k){for(const Et of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(ht=E.getObjectByName(Et))==null||ht.traverse(je=>{je instanceof Ae&&!je.userData.submerged&&je.layers.enable(8)});k=!0}const _e=E.overrideMaterial,jt=E.background;E.overrideMaterial=n,E.background=l,F.setRenderTarget(f);try{F.render(E,r)}finally{E.overrideMaterial=_e,E.background=jt,F.shadowMap.autoUpdate=ce}F.shadowMap.autoUpdate=!1,F.clippingPlanes=P;const se=E.getObjectByName("Coral gardens"),Wt=se==null?void 0:se.visible;se&&(se.visible=!1),F.setRenderTarget(T);try{F.render(E,b)}finally{se&&(se.visible=!!Wt),F.clippingPlanes=Le,F.shadowMap.autoUpdate=ce}}F.setRenderTarget(Be),O.render(0)},dispose(){O==null||O.dispose(),L.materialHighPassFilter.dispose(),L.dispose(),j.dispose(),B.dispose(),o.dispose(),a.dispose(),n.dispose(),f.dispose(),T.dispose(),D.material.dispose(),D.geometry.dispose()}}}function mo(){const i=new As(new ke(1,1),.32,.38,1.09);i.bloomTintColors.forEach((t,s)=>t.setScalar([.57,.42,.21,.084,.022][s]));const e=new qs;return e.material.fragmentShader=e.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
    vec3 displayColor=gl_FragColor.rgb;
    float value=dot(displayColor,vec3(.2126,.7152,.0722));
    // Preserve the cool channel in bright yellow-green leaves and warm sand.
    // A uniform saturation lift clips their blue to zero under the midday sun.
    float foliage=smoothstep(.01,.15,displayColor.g-displayColor.b);
    float wash=smoothstep(.09,.49,value)*foliage;
    vec3 saturated=mix(vec3(value),displayColor,1.62-.25*wash);
    // Apply a gentle contrast curve, with cooler open shadows.
    vec3 graded=pow(max(saturated,vec3(0.)),vec3(1.31,1.27,1.22))*1.29;
    graded+=.067*graded*(1.-min(vec3(1.),graded))*(graded-.23);
    gl_FragColor.rgb=clamp(graded+vec3(.004,.003,.011)*pow(max(0.,1.-value),3.),0.,1.);
    #ifdef SRGB_TRANSFER`),{bloom:i,output:e}}function dn(i){const e=new Set;i.traverse(t=>{if(t instanceof vs&&e.add(t),t instanceof Ae||t instanceof qt||t instanceof ys){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof xs&&e.add(o)}}}),e.forEach(t=>t.dispose()),i.clear()}const $e=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],It="thirdspaces.radio.v1";function go(i,e,t,s,o,a=Math.random){const r=o.filter(m=>!t.includes(m)),n=r.filter(m=>!s.includes(m)),f=n.length?n:r.length?r:o,l=e==="night"?3:e==="dusk"?2:1,u=f.flatMap(m=>i[m].station===l?[m,m,m,m]:[m]);return u[Math.floor(a()*u.length)]}function vo(i){const e={channel:0,volume:50,paused:!1,last:-1,heard:[],recent:[]},t=s=>Number.isInteger(s)&&!!i[s];try{const s=JSON.parse(localStorage.getItem(It)??"{}");Number.isInteger(s.channel)&&$e[s.channel]&&(e.channel=s.channel),Number.isFinite(s.volume)&&(e.volume=Math.round(Math.min(100,Math.max(0,s.volume)))),e.paused=s.paused===!0,t(s.last)&&(e.last=s.last,e.heard=Array.isArray(s.heard)?[...new Set(s.heard.filter(t))]:[s.last],e.recent=Array.isArray(s.recent)?s.recent.filter(t).slice(-3):[s.last])}catch{}return e}function wt(i,e){const t=new Audio,s=i.createMediaElementSource(t),o=i.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0}}function mn(i,e,t){const s=e.map((z,M)=>M),o=vo(e),a=new Set;let r=-1,n=0,f,l,u,m,y=!1,w=!1,c=!1,h=!1,d=0,g=0,x=0;function k(){try{localStorage.setItem(It,JSON.stringify(o))}catch{}R.onChange()}function T(){clearTimeout(d),d=0}function b(){x=performance.now(),d=window.setTimeout(()=>v(1.6),g)}function S(z=!1){if(!(c||o.paused||w||y||g)&&!(h&&(!z||a.size))){if(!u){const M=i.getContext(),B=i.getBus("music");if(!M||!B)return;u=M.createGain(),u.gain.value=o.volume/100,u.connect(B),f=[wt(M,u),wt(M,u)]}r<0?v(.45):(h||!l||l.media.paused)&&p(.45)}}function v(z){T(),g=0;const M=r<0?o.last:r,B=s.filter(P=>!a.has(P)&&P!==M&&P!==o.last&&(!o.channel||e[P].station===o.channel));if(!B.length){n++,h=!0,R.onChange();return}r=o.channel?B.find(P=>P>M)??B[0]:go(e,t(),o.heard,o.recent,B),h=!1,k(),p(z)}function A(){if(o.paused||w){n++,y=!1,d&&(g=Math.max(1,g-(performance.now()-x)),T());for(const z of f??[])z.media.pause()}else g?b():(a.clear(),h=!1,S())}function p(z){if(!f||c||o.paused||w)return;const M=++n,B=l,P=(B==null?void 0:B.index)===r&&!B.media.ended&&!B.media.error,D=P?B:f[0]===B?f[1]:f[0],{media:L,gain:j}=D;clearTimeout(D.stop),y=!0,h=!1,!P&&(m!==D||D.index!==r||L.error||L.ended)&&(m=D,L.pause(),L.src=e[r].url,D.index=r),R.onChange(),j.gain.cancelScheduledValues(0),j.gain.value=0;const O=()=>{M===n&&(y=!1,m=void 0,a.add(r),v(.4))};L.onerror=O;let V=!1;L.ontimeupdate=()=>{const U=L.duration-L.currentTime;M!==n||y||V||L.paused||!(U>0&&U<=2.4)||(V=!0,q(j,0,U))},L.onended=()=>{M!==n||y||(n++,g=7e3,b(),R.onChange())},L.play().then(()=>{M===n&&(l=D,m=void 0,y=!1,a.clear(),B&&B!==D&&!B.media.paused&&(q(B.gain,0,z),B.stop=window.setTimeout(()=>B.media.pause(),z*1e3+30)),q(j,1,z),P||(o.last=r,o.recent=[...o.recent.slice(-2),r],o.heard.includes(r)||o.heard.push(r),o.heard.length===e.length&&(o.heard=[])),k())},U=>{M===n&&(U.name==="NotAllowedError"?(y=!1,h=!0,R.onChange()):O())})}function q(z,M,B){const P=z.gain,D=z.context.currentTime,L=P.value;P.cancelScheduledValues(D),P.setValueAtTime(L,D),P.linearRampToValueAtTime(M,D+B)}const R={onChange:()=>{},unlock:S,get channel(){return o.channel},get volume(){return o.volume},get paused(){return o.paused},get needsPlay(){return o.paused||h},get title(){var z;return((z=e[r<0?o.last:r])==null?void 0:z.title)??""},get status(){return o.paused?"Paused":h?"Audio unavailable":g?"Island sounds":y?"Tuning in…":l?o.volume===0?"Muted":"On air":"Ready"},setVolume(z){Number.isFinite(z)&&(o.volume=Math.round(Math.min(100,Math.max(0,z))),u&&u.gain.setTargetAtTime(o.volume/100,u.context.currentTime,.022),k())},channelStep(z){o.channel=(o.channel+(z<0?-1:1)+$e.length)%$e.length,R.next()},next(){a.clear(),v(.65)},toggle(){o.paused=h?!1:!o.paused,A(),k()},suspend(z){w!==z&&(w=z,A())},dispose(){c=!0,n++,T();for(const z of f??[])clearTimeout(z.stop),z.media.onended=z.media.ontimeupdate=z.media.onerror=null,z.media.pause(),z.media.removeAttribute("src"),z.media.load(),z.source.disconnect(),z.gain.disconnect();u==null||u.disconnect()}};return R}const Re={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},oe=i=>Object.hasOwn(Re,i);function He(i,e){const t=e.findIndex(m=>m[0]>=i);if(t===0)return e[0][1];const[s,o,a]=e[t-1],[r,n,f]=e[t],l=r-s,u=(i-s)/l;return o+(n-o)*u*u*(3-2*u)+l*u*(1-u)*((1-u)*a-u*f)}function yo(i,e,t,s,o){const{period:a,pace:r,stand:n,lean:f,lift:l}=Re[i],u=a*r,m=n*u,y=i==="walk"?.26:i==="run"?.49:.65,w=.25,c=w+n,h=.21+n,d=m+u*.018,g=[[0,0,u],[n,m,u],[n+.045,d,0],[h,d*.84,-.78],[.5,0,-1.64],[1-h,-d*.84,-.78],[1-n-.045,-d,0],[1-n,-m,u],[1,0,u]],x=[[0,y,0],[n,.16,0],[n+.085,.47,3],[.4,l,0],[.64,l*.62,-2.1],[1-n-.035,.115,0],[1-n,.135,1.22],[1,y,0]],k=[[0,0,0],[n*.55,.02,.4],[n,.3,2.5],[n+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-n-.02,-.21,0],[1-n*.5,0,0],[1,0,0]];return T=>{const b=(T/(Math.PI*2)+1-c)%1,S=He(b,x),v=S+o,A=t*Math.sin(v),p=e+t*Math.cos(v),q=Math.asin(He(b,g)/Math.hypot(A,p))-Math.atan2(A,p)-s;return[q-f,S,He(b,k)-q-S]}}function Se(i,e){const t=i.getObjectByName(e),s=t.getWorldQuaternion(new N),o=t.parent.getWorldQuaternion(new N).invert(),a=new N,r=new ue(0,0,0,"YXZ");return{bone:t,local(n){return a.copy(o).multiply(n).multiply(s)},rotation(n=0,f=0,l=0){return a.setFromEuler(r.set(n,f,l)).premultiply(o).multiply(s)}}}function xo(i,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",a=t?.71:e.name==="sprint"?.52:.625,r=new N().setFromAxisAngle(new G(0,0,1),-s*a);for(const n of["upperArm","lowerArm"]){const f=i.getObjectByName(n+o),l=e.tracks.find(h=>h.name===f.uuid+".quaternion");if(!l)continue;const u=f.getWorldQuaternion(new N),m=u.clone().invert().multiply(r).multiply(u),y=f.parent.getWorldQuaternion(new N),w=y.clone().invert().multiply(r.clone().invert()).multiply(y),c=new N;for(let h=0;h<l.values.length;h+=4)c.fromArray(l.values,h).multiply(m),n==="lowerArm"&&c.premultiply(w),c.normalize().toArray(l.values,h)}}}function wo(i){const e=Se(i,"shoulderR"),t=Se(i,"upperArmR"),s=Se(i,"lowerArmR"),o=new N,a=new N,r=new N,n=i.getObjectByName("CoveGuest"),f=new G(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),l=new N().setFromUnitVectors(f,new G(-.9,.4,.17).normalize()),u=new N().setFromAxisAngle(new G(0,0,1),.38).multiply(l),m=l.clone().invert(),y=new N,w=new G,c=n&&i.getObjectByName("handR")?Se(i,"handR"):void 0,h=new N,d=new N,g=new G(0,0,1),x=new G,k=new G,T=new G;let b=!1;return{restore(){b&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(a),s.bone.quaternion.copy(r),c&&c.bone.quaternion.copy(h),b=!1)},apply(S){o.copy(e.bone.quaternion),a.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const v=_.smoothstep(S,0,.3)*_.smoothstep(1.6-S,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),v),n){if(w.set(-.58+.13*Math.sin(15*S),.79,.22).normalize(),y.setFromUnitVectors(f,w),c){h.copy(c.bone.quaternion),x.crossVectors(g,f).applyQuaternion(y),k.copy(g).projectOnPlane(w).normalize();const A=Math.atan2(T.crossVectors(x,k).dot(w),x.dot(k));y.premultiply(d.setFromAxisAngle(w,A*.65)),c.bone.quaternion.slerp(c.local(d.setFromAxisAngle(f,A*.35)),v)}y.premultiply(m),t.bone.quaternion.slerp(t.local(u),v),s.bone.quaternion.slerp(s.local(y),v)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),v),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*S)),v);b=!0}}}function Ke(i,e){const t=new ot(i);t.clipAction(e).play();const s=new G,o=new G,a=new G,r=new N,n=new N,f=new ue;for(const l of[-1,1]){const u=l===1?"L":"R",m=i.getObjectByName("upperArm"+u),y=i.getObjectByName("hand"+u),w=i.getObjectByName("lowerLeg"+u),c=e.tracks.find(g=>g.name===w.uuid+".quaternion");if(c)for(let g=0;g<c.values.length;g+=4)f.setFromQuaternion(r.fromArray(c.values,g)),!(f.x>=0)&&(f.x=0,r.setFromEuler(f).toArray(c.values,g));const h=e.tracks.find(g=>g.name===m.uuid+".quaternion");if(!h)continue;const d=h.values.slice();h.times.forEach((g,x)=>{t.setTime(g),y.getWorldPosition(o),!(o.x*l>=.055)&&(m.getWorldPosition(a),s.subVectors(o,a).normalize(),o.x=.055*l,o.sub(a).normalize(),r.setFromUnitVectors(s,o),m.parent.getWorldQuaternion(n),r.multiply(n).premultiply(n.invert()).multiply(m.quaternion).normalize().toArray(d,4*x))}),h.values.set(d)}t.stopAllAction(),t.uncacheRoot(i),i.updateMatrixWorld(!0)}function bo(i){const e=i.getObjectByName("hips"),t=["L","R"].map(l=>["upperLeg","lowerLeg","foot"].map(u=>i.getObjectByName(u+l))),s=t.flat(),o=s.map(l=>l.quaternion.clone()),a=new G,r=()=>Math.min(...t.map(([,,l])=>l.getWorldPosition(a).y));let n=!1,f=0;return{restore(){n&&(s.forEach((l,u)=>l.quaternion.copy(o[u])),e.position.y=f,n=!1)},apply(l){if(l<.001)return;f=e.position.y,n=!0;const u=r();s.forEach((m,y)=>{o[y].copy(m.quaternion),m.rotateX(y%3===1?2*l:-l)}),e.position.y+=u-r()}}}function Ze(i,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],a=Array.from({length:41},(c,h)=>o*h/40),r=[];function n(c,h){const{bone:d,rotation:g}=Se(i,c),x=a.flatMap(k=>g(...h(k*2*Math.PI/o)).toArray());r.push(new ks(d.uuid+".quaternion",a,x))}const f=e==="lounge",l=e.startsWith("crouch"),u=e==="crouch",m=l&&!!i.getObjectByName("CoveGuest"),y=!!i.getObjectByName("pelvis");if(e==="idle"){n("hips",()=>[.048,.026]),n("spine",c=>[.024+.013*Math.sin(2*c),-.03,.026+.016*Math.sin(c)]),n("chest",c=>[-.045+.019*Math.sin(2*c-.4),.04*Math.sin(c),-.018]),n("head",c=>[-.087-.018*Math.sin(2*c-.65),-.053+.08*Math.sin(c-.4),-.028*Math.cos(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";n("upperLeg"+h,()=>[-.137-.057*c,.255*c,.067*c]),n("lowerLeg"+h,()=>[.153+.063*c]),n("foot"+h,()=>[-.064-.006*c,0,-.067*c]),n("shoulder"+h,d=>[0,0,c*(.026*Math.sin(2*d)-.031)]),n("upperArm"+h,d=>[.197+.059*c+.043*Math.sin(d+.5*c),-.09*c,c*(.119+.014*Math.cos(d))]),n("lowerArm"+h,d=>[-.346-.02*c+.054*Math.sin(d-.54),0,-.142*c]),n("hand"+h,d=>[.067+.04*Math.sin(d-.96),.19*c,-.122*c])}}else if(s&&oe(e)){const c=e==="walk",h=e==="sprint",d=Re[e].lean,g=c?.33:h?.81:.56;n("hips",x=>[d,-.063*Math.sin(x),.013*Math.cos(x)]),n("spine",x=>[.013*Math.cos(2*x),.053*Math.sin(x),-.014*Math.cos(x)]),n("chest",x=>[d,.12*Math.sin(x-.12)]),n("head",x=>[-d-.034,-.078*Math.sin(x-.19)]);for(const x of[-1,1]){const k=x===1?"L":"R",T=p=>i.getObjectByName(p+k).getWorldPosition(new G),b=T("lowerLeg").sub(T("upperLeg")),S=T("foot").sub(T("lowerLeg")),v=p=>Math.atan2(-p.z,-p.y),A=yo(e,b.length(),S.length(),v(b),v(S)-v(b));for(const[p,q]of["upperLeg","lowerLeg","foot"].entries())n(q+k,R=>[A(x===1?R:R+Math.PI)[p]]);n("shoulder"+k,p=>[0,.04*Math.sin(p),-.018*x*Math.cos(2*p)]),n("upperArm"+k,p=>[(c?.117:.26)+g*x*Math.sin(p-.12),0,.065*x]),n("lowerArm"+k,p=>[(c?-.35:h?-1.1:-.85)+.145*x*Math.sin(p-.56),0,-.091*x]),n("hand"+k,p=>[.07-.082*x*Math.sin(p-.85),.21*x,-.08*x])}}else if(y&&(e==="walk"||e==="run")){const c=e==="run",h=c?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],d=c?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=c?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],x=(T,b)=>{const S=b*4/Math.PI,v=Math.floor(S),A=S-v,p=T[(v+7)%8],q=T[v%8],R=T[(v+1)%8],z=T[(v+2)%8];return q+(R-q)*A*A*(3-2*A)+.5*A*(1-A)*((1-A)*(R-p)-A*(z-q))},k=c?.072:.024;n("hips",T=>[k,-.082*Math.sin(T),.018*Math.cos(T)]),n("spine",T=>[.013*Math.cos(2*T),.058*Math.sin(T),-.014*Math.cos(T)]),n("chest",T=>[c?.064:.025,.12*Math.sin(T-.12)]),n("head",T=>[-k-.034,-.078*Math.sin(T-.19)]);for(const T of[-1,1]){const b=T===1?"L":"R",S=(v,A)=>x(v,T===1?A:A+Math.PI);n("upperLeg"+b,v=>[S(h,v)-k]),n("lowerLeg"+b,v=>[S(d,v)]),n("foot"+b,v=>[S(g,v)-S(h,v)-S(d,v)]),n("shoulder"+b,v=>[0,.04*Math.sin(v),-.018*T*Math.cos(2*v)]),n("upperArm"+b,v=>[(c?.26:.117)+(c?.52:.318)*T*Math.sin(v-.12),0,.065*T]),n("lowerArm"+b,v=>[(c?-.85:-.35)+.145*T*Math.sin(v-.56),0,-.091*T]),n("hand"+b,v=>[.07-.082*T*Math.sin(v-.85),.21*T,-.08*T])}}else if(e==="walk"){n("hips",c=>[.03,-.067*Math.sin(c),.019*Math.cos(c)]),n("chest",c=>[.04,.118*Math.sin(c)]),n("head",c=>[-.06,-.036*Math.sin(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";n("upperArm"+h,k=>[.143+.29*c*Math.sin(k-.14),0,c*.036]),n("lowerArm"+h,k=>[-.31+.13*c*Math.sin(k)]);const d=k=>((1+c*Math.cos(k+.37))*.5)**4,g=k=>-.122-.405*c*Math.sin(k)-.146*d(k),x=k=>.173+.47*d(k)+.049*c*Math.sin(k-.42);n("upperLeg"+h,k=>[g(k)]),n("lowerLeg"+h,k=>[x(k)]),n("foot"+h,k=>[-.03-g(k)-x(k)+.205*d(k)-.078*c*Math.sin(k)])}}else if(e==="jump"){const c=h=>Math.sin(h/2)**2;n("chest",h=>[.08+.18*c(h)]);for(const h of[-1,1]){const d=h===1?"L":"R";n("shoulder"+d,g=>[0,0,h*.12*c(g)]),n("upperArm"+d,g=>[.08-.18*c(g),.08*h*c(g),h*(.035+.88*c(g))]),n("lowerArm"+d,g=>[-.26-.47*c(g),0,-h*.58*c(g)]),n("upperLeg"+d,g=>[-.09-(.78+.26*h)*c(g)]),n("lowerLeg"+d,g=>[.21+1.03*c(g)]),n("foot"+d,g=>[-.12+.32*c(g)])}}else if(e==="receive"){const c=h=>Math.sin(h/2)**2;n("chest",h=>[.18*c(h)]);for(const h of["L","R"])n("upperArm"+h,d=>[-.4-.66*c(d)]),n("lowerArm"+h,d=>[-.38-.51*c(d)])}else if(f||e==="sit"){const c=!!i.getObjectByName("pelvis");c&&n("spine",h=>[.025+.014*Math.sin(h)]),n("chest",h=>[(f?.1:-.06)+.023*Math.cos(h)]),n("head",h=>[f?.28:.045,.08*Math.sin(h)]);for(const h of["L","R"])n("upperLeg"+h,()=>[f?-.73:-1.48]),n("lowerLeg"+h,()=>[f?.2:1.48]),n("upperArm"+h,()=>[f?-.18:c?-.22:-.24,0,(h==="L"?-1:1)*(f?.05:.12)]),n("lowerArm"+h,d=>[f?-.31:c?-.52+.018*Math.cos(d):-.96,0,c&&!f?h==="L"?-.23:.23:0])}else{const c=h=>u?0:Math.sin(h);n("hips",h=>[l?.14:.09,-.07*c(h)]),n("chest",h=>[m?.63:l?.52:.14,.18*c(h)]),n("head",()=>[l?-.32:-.18]);for(const h of[-1,1]){const d=h===1?"L":"R";n("upperArm"+d,g=>[l?-.79+.31*h*c(g):.14+.91*h*c(g),0,l?h*.07:-h*.22]),n("lowerArm"+d,g=>[l?-.47:-1.15+.26*h*c(g)]),n("upperLeg"+d,g=>[m?-1.42-.14*h*c(g):l?-1.22-.32*h*c(g):-.34-.95*h*c(g)]),n("lowerLeg"+d,g=>[l?2.05+(u?0:.23*h*Math.cos(g)):.29+1.19*Math.max(0,h*Math.cos(g))]),n("foot"+d,g=>[l?-.94:.11+.34*h*c(g)])}}const w=new ws(e,o,r);return(l||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&Vt(i,w,t,s),w}function Vt(i,e,t,s=!1){const o=i.getObjectByProperty("isSkinnedMesh",!0),a=o.geometry.attributes.position,r=[];for(let y=0;y<a.count;y++)a.getY(y)<.09&&r.push(y);const n=new ot(i),f=new G;n.clipAction(e).play();const l=s&&oe(e.name)?80:32,u=Array.from({length:l+1},(y,w)=>e.duration*w/l),m=u.flatMap((y,w)=>{n.setTime(y),i.updateMatrixWorld(!0);let c=1/0;for(const g of r)c=Math.min(c,o.getVertexPosition(g,f).y);const h=e.name==="sprint"?.055:e.name==="run"?.025:0,d=s&&oe(e.name)?-(.25+Re[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-c+h*Math.sin(2*Math.PI*w/l+d)**2,0]});n.stopAllAction(),n.uncacheRoot(i),i.updateMatrixWorld(!0),e.tracks.push(new bs(i.getObjectByName("hips").uuid+".position",u,m))}const ko={standingHeight:1.6},{height:Mo,crouchHeight:So,radius:bt}=js,Nt=i=>new Ws.Capsule(i/2-bt,bt);Nt(Mo);Nt(So);function zo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:a}=e.skeleton,r=i.getObjectByName("hips").position.y/.266,n=.7,f=1.175,l=n+(.48-.266)*(f-n)/.303,u=d=>a[o.getX(d)>.5?s.getX(d):s.getY(d)].name;let m=0;for(let d=0;d<t.count;d++)u(d)==="head"&&(m=Math.max(m,t.getY(d)/r));const y=(ko.standingHeight-f)/(m-.569),w=new G;function c(d,g){const{x,y:k,z:T}=d.divideScalar(r);if(g==="head")return d.set(y*x,f+(k-.569)*y,y*T);const S=/Arm|hand/.test(g)?l+(k-.48)*2.42:k>=.266?n+(k-.266)*(f-n)/.303:k<=.09?(k-.001)*1.56:.089*1.56+(k-.09)*(n-.089*1.56)/.176;return d.set(1.36*x,S,1.39*T)}for(let d=0;d<t.count;d++){const g=a[s.getY(d)];if(g.name.startsWith("lowerLeg")&&t.getY(d)>r*.127){const x=a.findIndex(T=>T.name==="upperLeg"+g.name.slice(-1)),k=_.smoothstep(t.getY(d)/r,.127,.157);s.setX(d,x),o.setXY(d,k,1-k)}c(w.fromBufferAttribute(t,d),u(d)),t.setXYZ(d,w.x,w.y,w.z)}t.needsUpdate=!0;const h=a.map(d=>c(d.getWorldPosition(new G),d.name));for(const[d,g]of a.entries())g.position.copy(g.parent.worldToLocal(h[d])),g.updateWorldMatrix(!1,!1);return i.updateMatrixWorld(!0),i.traverse(d=>{d instanceof _t&&(d.skeleton.calculateInverses(),d.geometry.computeBoundingSphere(),d.geometry.computeBoundingBox())}),n}function To(i){const e=new pe(0),t=new pe(0),s=[],o=new Ne({vertexColors:!0,roughness:.78});i.traverse(c=>{c instanceof _t&&(c.material=o,c.visible=c.name!=="Distance",c.castShadow=c.receiveShadow=!0,c.boundingSphere=new Ft(new G(0,.8,0),1.42),s.push(c))});const a=s.find(c=>c.name!=="Distance"),r=a.geometry,n=r.index,f=s.find(c=>c.name==="Distance").geometry.index;a.onBeforeShadow=()=>{r.index=f},a.onAfterShadow=()=>{r.index=n};const l=r.attributes.position,u=r.attributes.uv;let m=0,y=2;for(let c=0;c<l.count;c++)u.getX(c)===1&&(m=Math.max(m,l.getY(c)),y=Math.min(y,l.getY(c)));o.onBeforeCompile=c=>{Object.assign(c.uniforms,{blink:e,grin:t,eyeHeight:{value:(m+y)/2}}),c.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
`+c.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      gloss=uv.y;
      if(uv.x==1.)transformed.y=mix(position.y,eyeHeight+.33*position.x*position.x-.008,blink*.965);
      if(uv.x==2.)transformed.y+=grin*(abs(position.x)*.23-.004);
    `),c.fragmentShader=`varying float gloss;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(gloss>.5)roughnessFactor=.28;`).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.22,.17,.14);
        if(gloss>1.5)outgoingLight+=vec3(1.4);
        #include <opaque_fragment>`)};let w=!1;return{update(c,h,d=0){e.value=1-_.smoothstep(Math.abs(c%4.3-3.8),.025,.103),t.value=h?1:0,w=d>(w?6:7);for(const g of s)g.visible=g.name==="Distance"===w,g.castShadow=g.visible&&d<12}}}function Ao(i){i.customProgramCacheKey=()=>"pocket-pier-surface-1",i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 pierSurface = uv;`),e.fragmentShader=`varying vec2 pierSurface;
`+e.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float surfaceId=floor(pierSurface.x+.5);
        bool skin=surfaceId==2.;
        bool locks=surfaceId==4.;
        bool iris=surfaceId==6.;
        if(skin) roughnessFactor=.51;
        if(locks) roughnessFactor=.42;
        if(iris) roughnessFactor=.32;
      `).replace("#include <opaque_fragment>",`
        vec3 N=normalize(normal);
        vec3 V=normalize(vViewPosition);
        float horizon=inverseTransformDirection(N,viewMatrix).y;
        float rim=pow(1.-saturate(dot(N,V)),3.);
        vec3 fill=vec3(.125,.083,.054)*(1.-.55*horizon);
        #if NUM_DIR_LIGHTS > 0
          vec3 L=directionalLights[0].direction;
          vec3 key=directionalLights[0].color*.18;
          float cosine=dot(N,L);
          // Soft diffusion at the terminator, with red travelling farther.
          if(skin){
            float wrap=max(0.,(cosine+.55)/1.55)-max(cosine,0.);
            fill+=key*vec3(.46,.39,.32)*wrap;
            fill+=key*vec3(.36,.29,.21)*rim;
          }
          // Broad sky reflection on the quiff, small catchlight on the eye.
          float halfLight=saturate(dot(N,normalize(V+L)));
          if(skin) outgoingLight+=key*(.085*pow(halfLight,14.)+.092*rim);
          if(locks) outgoingLight+=key*(.087*pow(halfLight,13.)+.08*rim);
          if(iris) outgoingLight+=key*.62*pow(halfLight,44.);
          fill*=min(1.,.24+key.r);
        #endif
        outgoingLight+=diffuseColor.rgb*fill;
        if(pierSurface.y>0.) outgoingLight*=clamp(pierSurface.y,.52,1.);
        #include <opaque_fragment>
      `)}}function qo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&Ao(t),e.boundingSphere=new Ft(new G(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,a=e.morphTargetInfluences;return{update(r,n){a[s]=1-_.smoothstep(Math.abs(r%4.3-3.8),.025,.103),a[o]=n?1:0}}}function gn(i,e,t,s=!1){const o=i.scene,a=new Lt,r=!!o.getObjectByName("CoveGuest"),n=r?o.getObjectByName("hips").position.y:zo(o),f=r?qo(o):To(o),l=wo(o),u=dt(o),m=new ot(o),y=new Map;function w(p,q){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(p)&&xo(o,q),y.set(p,m.clipAction(q))}for(const p of["idle","walk","run","jump"]){if(!e&&(p==="jump"||p==="run"))continue;if(r&&(p==="walk"||p==="jump"||(p==="run"||p==="idle")&&o.getObjectByName("pelvis"))){w(p,Ze(o,p,n,s));continue}const R=i.animations.find(z=>z.name===p).clone();R.tracks=R.tracks.filter(z=>z.name.endsWith(".quaternion"));for(const z of R.tracks)z.name=o.getObjectByName(z.name.split(".")[0]).uuid+".quaternion";p!=="jump"&&Vt(o,R,n),w(p,R)}for(const p of["sit","lounge","sprint","crouch","crouchWalk"])!e&&p!=="sit"||w(p,Ze(o,p,n,s));if((!e||r)&&w("receive",Ze(o,"receive",n)),e){const p=dt(e.scene);for(const q of["swim","treadWater","dive","glide","rise"]){const R=e.animations.find(M=>M.name.toLowerCase()===q.toLowerCase()),z=Vs(p,u,R,q);if(z.tracks=z.tracks.filter(M=>!M.name.endsWith(".position")),s&&q==="treadWater"&&Ke(o,z),w(q,z),q==="swim"){const M=z.clone();M.name="fastSwim";for(const[B,P]of["L","R"].entries())for(const[D,L,j]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const O=M.tracks.find(te=>te.name===o.getObjectByName(D+P).uuid+".quaternion");if(!O)continue;const V=new N,U=new N,K=new G;K[L]=1,O.times.forEach((te,ne)=>{const de=2*Math.PI*te/M.duration;V.fromArray(O.values,ne*4).multiply(U.setFromAxisAngle(K,j*Math.sin((D==="upperArm"?1:3)*de+B*Math.PI))).normalize().toArray(O.values,ne*4)})}s&&(Ke(o,z),Ke(o,M)),w("fastSwim",M)}}}const c=y.get("jump");c&&(c.setLoop(Ms,1).clampWhenFinished=!0);let h,d=0,g=2,x=!1;const k=new Map,T=s?bo(o):void 0;let b=0,S=0,v=1;function A(p,q,R,z){const M=oe(q),B=q==="swim"||q==="fastSwim";if(p!==h){k.clear();for(const V of y.values())V.isScheduled()&&k.set(V,V.getEffectiveWeight());const L=(h==null?void 0:h.getClip().name)??"",j=M&&oe(L)||B&&(L==="swim"||L==="fastSwim"),O=j&&h?h.time/h.getClip().duration:0;p.reset().play(),p.time=O*p.getClip().duration,b=0,S=h?j?.13:/swim|water|dive|glide|rise/i.test(q+L)?.31:q==="jump"?.075:.16:0,L==="jump"&&(M||q==="idle")&&(v=0),h=p}const P=M?R/Re[q].pace:q==="crouchWalk"?R/1.44:B?_.clamp(R/2.75,.65,1.64):1;p.timeScale=P;const D=S?_.smoothstep(b+=z,0,S):1;p.setEffectiveWeight(_.lerp(k.get(p)??0,1,D));for(const[L,j]of k)if(L!==p){if(D===1){L.stop();continue}(M&&oe(L.getClip().name)||B&&/swim/i.test(L.getClip().name))&&(L.timeScale=P*L.getClip().duration/p.getClip().duration),L.setEffectiveWeight(j*(1-D))}D===1&&k.clear()}return o.rotation.y=Math.PI,o.position.y=-n,a.add(o),{root:a,hip:n,get waving(){return g>=0&&g<1.6},get footfall(){return x},wave(p=0){(!s||!this.waving)&&(g=-p)},stopWave(){g=2,l.restore()},move(p,q,R,z=0){const M=y.get(p);if(s)A(M,p,q,R);else if(h!==M){for(const L of y.values())L!==h&&L.isScheduled()&&L.stop();if(M.reset().setEffectiveWeight(1).play(),h){const L=/^(walk|run|sprint)$/;(L.test(p)&&L.test(h.getClip().name)||/swim/i.test(p)&&/swim/i.test(h.getClip().name))&&(M.time=h.time/h.getClip().duration*M.getClip().duration),h.crossFadeTo(M,p==="jump"?.1:p==="walk"?.22:.16,!1)}h=M}s||(M.timeScale=p==="fastSwim"?1.56:p==="walk"?_.clamp(q/1.68,.66,1.22):p==="run"?_.clamp(q/3.6,.85,1.35):1),g+=R,l.restore(),T==null||T.restore();const B=M.getClip().duration,P=M.time/B;m.update(R),T&&(v+=R,p==="jump"&&M.time<.112&&T.apply(.18*Math.sin(Math.PI*M.time/.112)**2),(oe(p)||p==="idle")&&v<.22&&T.apply(.22*_.smoothstep(v,0,.052)*(1-_.smoothstep(v,.052,.22))));const D=M.time/B;x=(p==="walk"||p==="run"||p==="sprint"||p==="crouchWalk")&&Math.floor(P*2+.5)!==Math.floor((D<P?D+1:D)*2+.5),this.waving&&l.apply(g),f.update(d+=R,this.waving||p==="lounge",z)},dispose(){m.stopAllAction(),m.uncacheRoot(o),Ns.deepDispose(a)}}}const Ro=["master","sfx","music","ambient"],Co=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],Bo="island-resort-3d:audio-settings",kt=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function X(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Qe(i){return i==="master"||i==="sfx"||i==="music"||i==="ambient"}function Lo(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function _o(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function Fo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function ge(i){try{i.disconnect()}catch{}}function Mt(i){try{i.stop()}catch{}}class Po{constructor(e={}){C(this,"storageKey");C(this,"storage");C(this,"contextFactory");C(this,"autoUnlock");C(this,"gestureTarget");C(this,"settings");C(this,"ctx",null);C(this,"buses",null);C(this,"noiseBuffer",null);C(this,"noiseCursor",0);C(this,"stepCursor",0);C(this,"voices",[]);C(this,"gestureHandler",null);C(this,"nativeUnavailable",!1);C(this,"disposed",!1);this.storageKey=e.storageKey??Bo,this.storage=e.storage!==void 0?e.storage:Lo(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&_o(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=Fo(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!Qe(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)Mt(s);for(const s of t.nodes)ge(s)}if(this.voices=[],this.buses){for(const t of Ro)ge(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return Qe(e)?(this.settings[e]=X(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return Qe(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!Co.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=X(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),a=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,a),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1){return this.playSfx("footstep",{surface:e,velocity:t})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...kt},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=X(s.master,t.master)),s.sfx!==void 0&&(t.sfx=X(s.sfx,t.sfx)),s.music!==void 0&&(t.music=X(s.music,t.music)),s.ambient!==void 0&&(t.ambient=X(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=X(e.master,t.master)),e.sfx!==void 0&&(t.sfx=X(e.sfx,t.sfx)),e.music!==void 0&&(t.music=X(e.music,t.music)),e.ambient!==void 0&&(t.ambient=X(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const a of["master","sfx","music","ambient"]){const r=s[a];typeof r=="number"&&Number.isFinite(r)&&(o[a]=X(r,kt[a]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const a=e.createGain();return a.gain.value=o,a.connect(t),a};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],a=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(a,t.currentTime,.015):o.gain.value=a}catch{o.gain.value=a}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=19088743;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const a=this.ctx,r=this.buses;if(!a||!r)return;const n=r[o.bus??"sfx"],f=Math.max(e,a.currentTime),l=Math.max(.015,s),u=Math.max(20,t),m=a.createOscillator();m.type=o.type??"sine",m.frequency.setValueAtTime(u,f),o.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),f+l);const y=a.createGain(),w=Math.max(2e-4,o.gain??.15),c=Math.max(.002,Math.min(o.attack??.006,l*.4));y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(w,f+c),y.gain.exponentialRampToValueAtTime(1e-4,f+l),m.connect(y);const h=[m,y];let d=y;if(o.pan!==void 0&&typeof a.createStereoPanner=="function"){const x=a.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,o.pan)),y.connect(x),d=x,h.push(x)}d.connect(n);const g=f+l+.02;try{m.start(f),m.stop(g)}catch{for(const x of h)ge(x);return}this.voices.push({sources:[m],nodes:h,stopAt:g+.03})}noise(e,t,s={}){const o=this.ctx,a=this.buses;if(!o||!a)return;const r=a[s.bus??"sfx"],n=this.getNoiseBuffer();if(!n)return;const f=Math.max(e,o.currentTime),l=Math.max(.01,t),u=o.createBufferSource();u.buffer=n,u.loop=!1,u.playbackRate&&(u.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const m=o.createBiquadFilter();m.type=s.filter??"lowpass",m.frequency.setValueAtTime(Math.max(40,s.freq??1200),f),s.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),f+l),m.Q&&(m.Q.value=s.q??.8);const y=o.createGain(),w=Math.max(2e-4,s.gain??.15),c=Math.max(.001,Math.min(s.attack??.004,l*.5));y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(w,f+c),y.gain.exponentialRampToValueAtTime(1e-4,f+l),u.connect(m),m.connect(y);const h=[u,m,y];let d=y;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const S=o.createStereoPanner();S.pan.value=Math.max(-1,Math.min(1,s.pan)),y.connect(S),d=S,h.push(S)}d.connect(r);const g=s.playbackRate??1,x=n.length/n.sampleRate,k=Math.max(0,x-l*g-.02),T=k>.02?this.noiseCursor*.317%k:0;this.noiseCursor=(this.noiseCursor+1)%89;const b=f+l+.02;try{u.start(f,T),u.stop(b)}catch{for(const S of h)ge(S);return}this.voices.push({sources:[u],nodes:h,stopAt:b+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o){const a={bus:"sfx"};switch(e){case"uiClick":{this.tone(o,980,.06,{...a,type:"triangle",endFreq:720,gain:.16*s}),this.noise(o,.02,{...a,filter:"highpass",freq:2800,gain:.05*s});break}case"uiConfirm":{this.tone(o,784,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.065,1046.5,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.13,1318.5,.14,{...a,type:"triangle",gain:.14*s}),this.noise(o+.13,.16,{...a,filter:"highpass",freq:4200,gain:.03*s});break}case"footstep":{const r=this.stepCursor++,n=.9+this.variation(r+1.67)*.21,f=.82+this.variation(r+4.31)*.36,l=r%2?.065:-.065;s*=.88+.17*this.variation(r+2.17);const u=o+.037*f;switch(t??"sand"){case"grass":{this.noise(o,.11*f,{...a,pan:l,filter:"lowpass",freq:895*n,endFreq:415,gain:.119*s,attack:.016,playbackRate:n}),this.tone(o,126*n,.074,{...a,pan:l,endFreq:83,gain:.037*s,attack:.011}),this.noise(u,.136*f,{...a,pan:l,filter:"bandpass",freq:2770*n,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:n});break}case"wood":{this.tone(o,152*n,.196*f,{...a,pan:l,endFreq:105*n,gain:.101*s,attack:.009}),this.tone(o+.005,347*n,.093,{...a,pan:l,endFreq:283*n,gain:.042*s}),this.noise(o,.094*f,{...a,pan:l,filter:"bandpass",freq:893*n,q:1.24,gain:.096*s,playbackRate:n}),this.noise(u,.104,{...a,pan:l,filter:"lowpass",freq:570*n,gain:.084*s,playbackRate:n});break}case"stone":{this.noise(o,.062*f,{...a,pan:l,filter:"bandpass",freq:2610*n,q:.72,gain:.137*s,attack:.003,playbackRate:n}),this.tone(o,237*n,.068,{...a,pan:l,endFreq:121*n,gain:.079*s,attack:.004}),this.noise(u,.076*f,{...a,pan:l,filter:"bandpass",freq:1360*n,endFreq:630,q:.63,gain:.075*s,playbackRate:n});break}case"shallow_water":{this.noise(o,.22*f,{...a,pan:l,filter:"bandpass",freq:570*n,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:n}),this.noise(u,.16*f,{...a,pan:l,filter:"lowpass",freq:3940*n,endFreq:950,gain:.097*s,attack:.031,playbackRate:n}),this.tone(o+.083,422*n,.102,{...a,pan:l,endFreq:752*n,gain:.028*s});break}case"deep_water":{this.noise(o,.26*f,{...a,pan:l,filter:"lowpass",freq:520*n,endFreq:380,gain:.18*s,attack:.03,playbackRate:n}),this.tone(o,180*n,.16,{...a,pan:l,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.203*f,{...a,pan:l,filter:"lowpass",freq:1380*n,endFreq:314,q:.59,gain:.18*s,attack:.027*f,playbackRate:n});break}}break}case"jump":{this.tone(o,300,.18,{...a,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...a,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const r=.82+.32*this.variation(this.noiseCursor+.123);this.noise(o,.49,{...a,filter:"lowpass",freq:3220*r,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:r}),this.noise(o+.046,.33,{...a,filter:"bandpass",freq:2340*r,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(o,216*r,.23,{...a,endFreq:79,gain:.085*s});for(let n=0;n<3;n++){const f=this.variation(this.noiseCursor+n);this.tone(o+.1+n*.071+f*.05,(320+410*f)*r,.087,{...a,pan:f-.5,endFreq:635+620*f,gain:.038*s})}break}case"golfHit":{this.noise(o,.02,{...a,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...a,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...a,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...a,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...a,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...a,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...a,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...a,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const r=[1046.5,1318.5,1568,2093];for(let n=0;n<r.length;n+=1)this.tone(o+n*.055,r[n],.11,{...a,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...a,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...a,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...a,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...a,type:"sine",gain:.08*s});break}case"victory":{const r=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[n,f,l]of r)this.tone(o+n,f,l,{...a,type:"triangle",gain:.16*s}),this.tone(o+n,f/2,l,{...a,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...a,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...a,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...a,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...a,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...a,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...a,type:"sine",gain:.05*s}),this.noise(o,.2,{...a,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)Mt(r);for(const r of a.nodes)ge(r)}else this.voices[s]=a,s+=1}this.voices.length=s}}const ve=4,le=16,he=4,Ge=le*he,Do=.2,Go=30,Oo=64,St=.75,Io=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function Vo(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ye(i){return 440*2**((i-69)/12)}function zt(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Oe(i,e){const t=Vo(i.seed),s=i.scale,o=[];let a=0,r=Math.floor(t()*s.length);for(;a<e;){if(t()<i.density){let n=r+(Math.floor(t()*5)-2);t()<.18&&(n=Math.floor(t()*s.length)),n=Math.max(0,Math.min(s.length-1,n)),r=n;const f=i.minLength+Math.floor(t()*(i.maxLength-i.minLength+1)),l=Math.min(f,e-a),u=.55+t()*.35;o.push({step:a,midi:s[n],length:l,velocity:u})}a+=i.grid}return o}function xe(i,e){const t=i.barsPerLoop*i.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(a=>Object.freeze({step:a.step,midi:a.midi,length:a.length,velocity:a.velocity}));for(const a of o){const r=(a.step%t+t)%t;s[r].push(a)}return Object.freeze({...i,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(a=>Object.freeze(a)))})}function No(i){return Object.freeze([...i])}const jo=No([xe({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:he,stepsPerBar:le,stepsPerBeat:ve,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},Oe({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},Ge)),xe({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:he,stepsPerBar:le,stepsPerBeat:ve,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},Oe({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},Ge)),xe({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:he,stepsPerBar:le,stepsPerBeat:ve,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},Oe({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},Ge)),xe({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:he,stepsPerBar:le,stepsPerBeat:ve,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},Oe({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},Ge)),xe({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:he,stepsPerBar:le,stepsPerBeat:ve,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Io,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),H=jo;Object.freeze(H.map(i=>i.id));function Je(i){return{id:i.id,title:i.title,tagline:i.tagline,genre:i.genre,bpm:i.bpm,key:i.key,accent:i.accent,bus:i.bus}}function Xe(i){return H.findIndex(e=>e.id===i)}function Wo(){return H.map(Je)}function $(i){try{i.disconnect()}catch{}}function Ye(i){try{i.stop()}catch{}}function Eo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const Uo=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class Ho{constructor(e={}){C(this,"host");C(this,"contextFactory");C(this,"autoTick");C(this,"ctx",null);C(this,"ownsContext",!1);C(this,"noiseBuffer",null);C(this,"noiseBufferContext",null);C(this,"noiseCursor",0);C(this,"stationIndex",0);C(this,"playing",!1);C(this,"volume");C(this,"sessionGain",null);C(this,"sessionBus",null);C(this,"delaySend",null);C(this,"delayNodes",[]);C(this,"oceanNodes",[]);C(this,"oceanSources",[]);C(this,"voices",[]);C(this,"stepIndex",0);C(this,"nextStepTime",0);C(this,"timer",null);C(this,"listeners",new Set);C(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=zt(e.volume??St,St),e.initialStation){const t=Xe(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return Wo()}getStation(){return Je(H[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=Xe(e);if(t>=0)return H[t]}return H[this.stationIndex]}getNowPlaying(){const e=H[this.stationIndex];return{...Je(e),index:this.stationIndex,stationCount:H.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=Xe(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%H.length;this.setStation(H[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+H.length)%H.length;this.setStation(H[e].id)}return this.getNowPlaying()}setVolume(e){const t=zt(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=H[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let a=0;for(;this.nextStepTime<s+Do&&a<Oo;){const r=this.stepIndex%t.loopSteps;let n=this.nextStepTime;t.voice.swing>0&&r%2===1&&(n+=o*t.voice.swing),this.scheduleStep(t,r,Math.max(n,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,a+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Eo(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),Go))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=H[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const a=t.voice.delay;if(a){const r=e.createDelay(Math.max(1,a.time*4));r.delayTime.value=a.time;const n=e.createGain();n.gain.value=a.feedback;const f=e.createGain();f.gain.value=a.mix,r.connect(n),n.connect(r),r.connect(s),f.connect(r),this.delaySend=f,this.delayNodes=[r,n,f]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)$(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&($(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)Ye(t);for(const t of e.nodes)$(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)Ye(r);for(const r of a.nodes)$(r)}else this.voices[s]=a,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=625341585;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const a of Uo){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const n=e.createBiquadFilter();n.type=a.type,n.frequency.value=a.freq,n.Q.value=a.q;const f=e.createGain();f.gain.value=a.base;const l=e.createOscillator();l.type="sine",l.frequency.value=a.lfoRate;const u=e.createGain();u.gain.value=a.lfoDepth,l.connect(u),u.connect(f.gain),r.connect(n),n.connect(f),f.connect(t);try{r.start(o,a.offset),l.start(o)}catch{}this.oceanSources.push(r,l),this.oceanNodes.push(r,n,f,l,u)}}stopOceanBed(){for(const e of this.oceanSources)Ye(e);for(const e of this.oceanNodes)$(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const a=e.voice,r=e.stepsPerBar,n=t%r,f=e.chords.length,l=f>0?Math.floor(t/r)%f:0,u=e.chords[l]??[];e.drums.kick.includes(n)&&this.kick(s,a.kickGain),e.drums.snare.includes(n)&&this.snare(s,a.snareGain),e.drums.hat.includes(n)&&this.hat(s,a.hatGain),e.drums.shaker.includes(n)&&this.shaker(s,a.hatGain*.9),e.drums.rim.includes(n)&&this.rim(s,a.snareGain*.8),e.drums.tom.includes(n)&&this.tom(s,a.kickGain*.7);const m=e.bassRoots[l]??(u.length>0?u[0]:null);if(m!==null&&e.bassSteps.includes(n)){const w=e.bassFifthSteps.includes(n),c=m+a.bassOctaveShift+(w?7:0);this.bassTone(s,ye(c),Math.min(o*1.8,.5),a)}u.length>0&&e.compSteps.includes(n)&&this.compChord(u,s,n,a);const y=e.melodyByStep[t];if(y)for(const w of y){const c=w.length*o,h=Math.min(1.4,Math.max(a.leadDuration,c*.92));this.leadTone(s,ye(w.midi),h,w.velocity,a)}a.crackle&&(t*7+l)%5===0&&this.crackle(s)}tone(e,t,s,o,a,r={}){const n=this.ctx,f=this.sessionGain;if(!n||!f||a<=0)return;const l=Math.max(e,n.currentTime),u=Math.max(.03,s),m=n.createOscillator();m.type=o,m.frequency.setValueAtTime(Math.max(20,t),l),r.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),l+u);const y=[m],w=[m],c=n.createGain(),h=Math.max(2e-4,a),d=Math.max(.003,Math.min(r.attack??.01,u*.4));if(c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(h,l+d),c.gain.exponentialRampToValueAtTime(1e-4,l+u),r.filterFreq!==void 0){const x=n.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(r.filterFreq,l),x.Q.value=.6,m.connect(x),x.connect(c),y.push(x)}else m.connect(c);if(c.connect(f),r.sendToDelay&&this.delaySend&&c.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const x=n.createOscillator();x.type="sine",x.frequency.value=5.4;const k=n.createGain();k.gain.value=r.vibratoCents,x.connect(k),k.connect(m.detune);try{x.start(l+.04),x.stop(l+u+.02)}catch{}y.push(x,k),w.push(x)}y.push(c);const g=l+u+.02;try{m.start(l),m.stop(g)}catch{for(const x of y)$(x);return}this.voices.push({sources:w,nodes:y,stopAt:g+.05})}noiseBurst(e,t,s,o,a,r,n){const f=this.ctx,l=this.sessionGain;if(!f||!l||s<=0)return;const u=this.getNoiseBuffer(f);if(!u)return;const m=Math.max(e,f.currentTime),y=Math.max(.01,t),w=f.createBufferSource();w.buffer=u,w.loop=!1;const c=f.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(a,m),c.Q.value=r;const h=f.createGain(),d=Math.max(2e-4,s),g=Math.max(.001,Math.min(n,y*.4));h.gain.setValueAtTime(1e-4,m),h.gain.exponentialRampToValueAtTime(d,m+g),h.gain.exponentialRampToValueAtTime(1e-4,m+y),w.connect(c),c.connect(h),h.connect(l);const x=u.length/u.sampleRate,k=Math.max(0,x-y-.02),T=k>.02?this.noiseCursor*.293%k:0;this.noiseCursor=(this.noiseCursor+1)%83;const b=m+y+.02;try{w.start(m,T),w.stop(b)}catch{for(const S of[w,c,h])$(S);return}this.voices.push({sources:[w],nodes:[w,c,h],stopAt:b+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const a=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,a),r.frequency.exponentialRampToValueAtTime(46,a+.11);const n=s.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),a+.004),n.gain.exponentialRampToValueAtTime(1e-4,a+.2),r.connect(n),n.connect(o);const f=a+.22;try{r.start(a),r.stop(f)}catch{$(r),$(n);return}this.voices.push({sources:[r],nodes:[r,n],stopAt:f+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,a){this.tone(e,t,s,a.leadWave,a.leadGain*o,{attack:a.leadAttack,vibratoCents:a.leadVibrato,sendToDelay:!0,filterFreq:a.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,ye(r),o.compDuration,o);return}if(o.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,ye(e[r]),o.compDuration,o);return}const a=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*a,ye(e[r]),o.compDuration,o)}}const{smoothstep:Y}=_,{random:fe,hypot:qe,sin:we}=Math,I=(i,e)=>i+fe()*(e-i),ze=(i,e)=>qe(i.x-e.x,i.z-e.z);function be(i,e,t,s){const o=e-i.x,a=t-i.z;return s?.68*(s[0]*o+s[2]*a)/Math.max(3,qe(o,a)):0}function Ko(i,e){const t=i.createGain();t.connect(e);const s=i.createBuffer(1,i.sampleRate*4,i.sampleRate),o=s.getChannelData(0);for(let b=0;b<o.length;b++)o[b]=fe()*2-1;function a(b,S){const v=i.createBufferSource(),A=i.createBiquadFilter(),p=i.createGain(),q=i.createStereoPanner();v.buffer=s,v.loop=!0,v.playbackRate.value=S,A.type="lowpass",A.frequency.value=b,p.gain.value=0,v.connect(A).connect(p).connect(q).connect(t),v.start(0,fe()*3);let R=0,z=0;return{level(M,B=0){(Math.abs(M-R)>.001||M===0&&R!==0)&&(p.gain.setTargetAtTime(M,i.currentTime,.18),R=M),M&&Math.abs(z-B)>.025&&(q.pan.setTargetAtTime(B,i.currentTime,.09),z=B)},dispose(){v.stop(),v.disconnect(),A.disconnect(),p.disconnect(),q.disconnect()}}}const r=a(640,1),n=a(360,.817),f=a(2850,1.139),l=new Set;function u(b,S,v,A,p,q,R){const z=i.createGain(),M=i.createStereoPanner();M.pan.value=v,z.gain.setValueAtTime(0,A),z.gain.linearRampToValueAtTime(q,A+R),z.gain.exponentialRampToValueAtTime(1e-5,A+p),S.connect(z).connect(M).connect(t),l.add(b),b.onended=()=>{l.delete(b),b.disconnect(),S!==b&&S.disconnect(),z.disconnect(),M.disconnect()},"buffer"in b?b.start(A,fe()*3):b.start(A),b.stop(A+p+.005)}let m=0,y=i.currentTime+I(.55,1.7),w=-10,c=!1,h=!1,d=0,g=0;function x(b,S,v){const A=i.currentTime;if(S.x<133||S.z>-69||v.under)return;const p=(1-Y(qe(S.x-164,S.z+106),9,29))*(1-Y(S.y,1,12)),q=1-Y(qe(S.x-161,S.z+122,S.y-1),1,14);if(p&&A>=d){d=A+I(2.4,4.7);const R=i.createBufferSource(),z=i.createBiquadFilter();R.buffer=s,R.playbackRate.value=I(.75,1.05),z.type="bandpass",z.frequency.value=I(650,1050),z.Q.value=.46,R.connect(z),u(R,z,be(S,166,-106+9*we(b*.64),v.right),A,I(1.7,2.8),.071*p,.7)}if(q&&A>=g){g=A+I(2.5,6);const R=I(460,760),z=be(S,161,-122,v.right);for(let M=0;M<3;M++){const B=A+M*.134,P=i.createOscillator();P.frequency.setValueAtTime(R,B),P.frequency.exponentialRampToValueAtTime(R*1.65,B+.065),u(P,P,M===1?-z:z,B,.28,.035*q*.35**M,.007)}}}function k(b,S){const v=i.currentTime;if(!b||v<m)return;m=v+I(.09,.55);const A=fe()<.33?3:1;for(let p=0;p<A;p++){const q=i.createBufferSource(),R=i.createBiquadFilter();q.buffer=s,q.playbackRate.value=I(.78,1.24),R.type="bandpass",R.frequency.value=I(790,3900),R.Q.value=I(.65,1.76),q.connect(R),u(q,R,S+I(-.11,.11),v+p*I(.026,.078),I(.038,.19),b*I(.073,.31)/(1+p),.002)}}function T(b,S,v){const A=i.currentTime;let p=25,q=0,R=0;for(const O of S.gulls){const V=qe(O[0]-b.x,O[1]-b.z);V<p&&(p=V,q=O[0],R=O[1])}const z=p<4.8&&!c;if(c=p<4.8,!v||!z&&A<y)return;const M=p<24;if(A-w<1.2)return;w=A,y=A+(M?I(5,12):I(6,15));const B=M?be(b,q,R,S.right):I(-.64,.64),P=M?I(765,1075):I(1760,2730),D=v*(M?.047*(1-Y(p,4,25)):.024),L=M?fe()<.52?2:1:Math.floor(I(2,5));let j=A;for(let O=0;O<L;O++){const V=i.createOscillator(),U=P*I(.87,1.13),K=M?I(.32,.49):I(.1,.18);V.type=M?"triangle":"sine",V.frequency.setValueAtTime(U,j),V.frequency.exponentialRampToValueAtTime(U*I(1.16,1.43),j+K*.18),V.frequency.exponentialRampToValueAtTime(U*(M?.61:.83),j+K*.78),u(V,V,B,j,K,D*I(.72,1),K*.19),j+=K*I(.76,1.35)}}return{update(b,S,v,A,p){h&&(t.gain.setTargetAtTime(1,i.currentTime,.12),h=!1);const q=p!=null&&p.under?.09:1,R=1-Y(S.y,.5,6);r.level(R*(.132+.044*we(b*.88)+.027*Math.cos(b*1.44))*(p!=null&&p.under?.37:1));const z=p&&ze(S,p.camp)<ze(S,v)?p.camp:v,M=A?q*(1-Y(ze(S,z),2,14)):0,B=be(S,z.x,z.z,p==null?void 0:p.right);if(n.level(M*(.105+.021*we(b*4.34)+.025*we(b*1.79)),B),k(M,B),p){p.emerald&&x(b,S,p);const P=p.falls;f.level(q*(1-Y(ze(S,P),4,36))*(.159+.013*we(b*1.08)),be(S,P.x,P.z,p.right)),T(S,p,p.under?0:(1-Y(p.night,1,1.88))*(1-Y(p.rain,.05,.83)))}},hush(){h||(n.level(0),r.level(0),f.level(0),t.gain.setTargetAtTime(0,i.currentTime,.032),h=!0)},dispose(){for(const b of l)b.stop();n.dispose(),r.dispose(),f.dispose(),t.disconnect()}}}class Zo{constructor(){C(this,"wet",0);C(this,"cooldown",0);C(this,"stroke",.52)}step(e,t,s,o){this.cooldown=Math.max(0,this.cooldown-e);const a=t>this.wet;if(this.wet=t,a&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||o){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=_.clamp(1.96/s,.36,.73),"stroke"}}class vn{constructor(e=Es){C(this,"audio",new Po);C(this,"radio",new Ho({audio:this.audio,volume:.42}));C(this,"bed");C(this,"stride",0);C(this,"water",new Zo);C(this,"quiet",!1);this.fire=e}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,o,a,r,n,f,l){const u=this.audio.getContext(),m=this.audio.getBus("ambient");if(this.quiet||!u||!m)return;const y=l==="inside";if(y?this.hush():(this.bed??(this.bed=Ko(u,m)),this.bed.update(t,s,this.fire,r,l)),this.radio.isPlaying()&&ze(s,this.fire)>10&&this.radio.pause(),e<=0)return;const w=a?"wood":n??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),c=y||l&&!l.water?0:w==="deep_water"?2:w==="shallow_water"?1:0,h=this.water.step(e,c,o,!y&&!!(l!=null&&l.under));if((h==="plunge"||h==="wade")&&this.audio.splash(h==="plunge"?.86:.45),h==="stroke"&&this.audio.footstep("shallow_water",I(.31,.45)),o<.25||c===2||!y&&!l&&s.y<-.34){this.stride=0;return}f===void 0&&(this.stride+=o*e),(f??this.stride>(o>4?1.45:1.03))&&(this.stride=0,h||this.audio.footstep(w,I(.31,.39)+.13*Y(o,1,6)))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function yn(i){const[e,t,s,o]=await Promise.all([Me("sand",!0),Me("meadow",!0),Me("sandNR"),Me("meadowNR")]),a=new Ne({roughness:.81}),r=new pe(0);return a.onBeforeCompile=n=>{n.uniforms.rainfall=r,Object.assign(n.uniforms,i,{beach:{value:e},meadow:{value:t},dune:{value:s},blade:{value:o}}),n.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),n.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall;
      ${Gt}
    `+n.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${ao}
      vec3 sand=texture2D(beach,st).rgb;
      vec3 terrain=mix(sand*vec3(1.09,.83,.52),sand*vec3(.77,.55,.33),wear);
      float brush=.5+.23*sin(loc.x*.157+sin(loc.z*.16))+.19*cos(loc.z*.23+loc.x*.11);
      float bladeLight=clamp(turfRGB.g*.91+.32*brush+.32*fieldRGB.r,0.,1.);
      vec3 grass=mix(vec3(.065,.154,.058),vec3(.43,.647,.076),bladeLight);
      float gust=sin(.87*loc.x+.32*loc.z+seconds*1.52+2.1*fieldRGB.g);
      grass*=.84+.22*brush+.087*gust*gust;
      terrain=mix(terrain,grass,mask);
      float rock=cover.g;
      vec3 stone=mix(vec3(.43,.194,.132),vec3(.94,.58,.41),sand.g*.62+brush*.36);
      terrain=mix(terrain,stone,rock);
      // Warm irregular limestone flags. A second-nearest-cell distance
      // gives a narrow grout line and a small bevel at a fixed metre scale.
      float path=smoothstep(.37,.82,cover.b+.09*sin(loc.x*5.+loc.z*7.))*smoothstep(1.1,2.6,loc.y);
      if(path>.001){
        vec2 tile=loc.xz*vec2(1.34,1.73)+.027*sin(loc.zx*vec2(9.,7.));
        vec2 f=fract(tile);
        float a=8.,b=8.,hue=0.;
        vec2 facet=vec2(0.);
        for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
          vec2 offset=vec2(i,j),id=floor(tile)+offset;
          vec2 seed=fract(sin(vec2(dot(id,vec2(7.13,41.2)),dot(id,vec2(11.9,3.75))))*1352.);
          vec2 q=offset+.24+.52*seed-f;
          float r=dot(q,q);
          if(r<a){b=a;a=r;hue=seed.x;facet=q;}else b=min(b,r);
        }
        float border=sqrt(b)-sqrt(a);
        float joint=smoothstep(.022,.082,border);
        vec3 paving=mix(vec3(.60,.354,.204),vec3(.93,.727,.478),.19+.63*hue+.12*brush);
        paving*=.86+.23*sand.r+.08*fieldRGB.r+.12*facet.y;
        vec3 earth=mix(vec3(.30,.176,.073),vec3(.46,.319,.138),turfRGB.g);
        terrain=mix(terrain,mix(earth,paving,joint),path);
        nr.rg+=path*facet*.47*(1.-smoothstep(.045,.17,border));
      }
      float inland=smoothstep(2.2,4.5,loc.y)*(1.-path);
      float fleck=texture2D(meadow,loc.xz*1.78).g;
      terrain*=1.+inland*(.36*(fleck-.46)+.11*(brush-.5));
      terrain=mix(terrain,vec3(.19,.306,.074),inland*rock*.66*smoothstep(.35,.64,fieldRGB.g+.16*fleck));
      // Broad seams in the intertidal shelf. Retain pools of glossy seawater
      // above the moving swash line, even while the waves draw back.
      float shelf=1.-smoothstep(.78,1.18,length((loc.xz-vec2(161.,207.))/vec2(41.,19.)));
      float bedding=sin(loc.z*2.8+loc.x*1.13+8.*sand.r+2.3*sin(loc.x*.9));
      float seam=.45*smoothstep(.94,1.,bedding);
      vec3 lime=mix(vec3(.32,.13,.096),vec3(.83,.49,.31),sand.r*.68+fieldRGB.r*.49);
      terrain=mix(terrain,lime*(1.-.19*seam),shelf);
      film=max(film,shelf*(.34+.65*seam)*(1.-smoothstep(.24,.52,loc.y)));
      nr.rg=mix(nr.rg,.5+vec2(.03,.075)*bedding+drift*.64,shelf);
      float sheen=rainfall*smoothstep(.1,.64,loc.y)*mix(.09,.66,max(path,rock))*(.6+.4*brush);
      film=mix(film,1.,sheen);
      diffuseColor.rgb=terrain*mix(vec3(1.),vec3(.53,.61,.68),wet)*cover.a*(1.-.24*sheen);
      float depth=max(0.,-loc.y);
      float sub=1.-smoothstep(-.42,.02,loc.y);
      float caustic=poolLight(loc.xz+loc.yy*.42,seconds);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.037,.77,1.01),sub*(.66+.34*smoothstep(.1,3.,depth)));
      diffuseColor.rgb*=1.+caustic*sub*(mix(1.27,.25,max(0.,phase-1.)))*exp(-.047*depth);
    `).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(nr.b,.15,film);").replace("#include <normal_fragment_maps>",`
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film));`).replace("#include <opaque_fragment>",io)},{material:a,rainfall:r,dispose(){for(const n of[e,t,s,o])n.dispose()}}}function xn(i,e=!1){const t=new Ne({vertexColors:!0,side:st});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=i,s.vertexShader=`varying vec4 craft;
`+s.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      craft=vec4(position,uv.x);
    `),s.fragmentShader=`varying vec4 craft; uniform float craftPhase;
`+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float finish=floor(craft.w+.5);
        vec3 p=craft.xyz;
        float grain=p.z*104.+p.y*68.+2.2*sin(4.*p.x+7.*p.z)+sin(31.*p.z+3.*p.x);
        float vein=sin(grain)*.6+.4*sin(grain*2.5);
        float pattern=vein*(1.-smoothstep(.5,3.,fwidth(grain)));
        float sheen=.76;
        if(finish==1.){
          diffuseColor.rgb*=vec3(1.035,.97,.91)*(.96+.128*pattern+.067*sin(grain*.29)+.05*sin(3.3*p.x+sin(4.*p.z)));
          sheen=.51+.15*pattern;
        }else if(finish==2.){
          diffuseColor.rgb*=.975+.025*sin(5.*p.x+2.*sin(7.*p.z)+p.y*11.);
          sheen=.61+.08*pattern;
          diffuseColor.rgb*=.94+.075*smoothstep(0.,1.5,p.y);
        }else if(finish==3.){
          float ply=dot(p,vec3(197.,151.,126.));
          diffuseColor.rgb*=1.+.135*sin(ply)*(1.-smoothstep(1.,3.,fwidth(ply)));
        }else if(finish>=4.)sheen=.26+.07*pattern;
      `).replace("#include <roughnessmap_fragment>",e?"float roughnessFactor=clamp(.72+(sheen-.65)*.17,.65,.80);":"float roughnessFactor=sheen;").replace("#include <metalnessmap_fragment>","float metalnessFactor=finish==4.?.46:0.;").replace("#include <emissivemap_fragment>",`
        // Warm bounce from timber under the broad overhangs.
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.77,.49)*(mix(.212,.055,max(0.,craftPhase-1.)));
        if(finish==6.)totalEmissiveRadiance=diffuseColor.rgb*(mix(1.67,1.15,max(0.,craftPhase-1.)));
        if(finish==5.)totalEmissiveRadiance=vec3(1.,.435,.105)*(mix(.23,9.,smoothstep(.52,1.18,craftPhase)));
      `)},t}export{fn as I,rn as R,vn as S,an as a,Ks as b,mo as c,fo as d,yn as e,Hs as f,nn as g,ln as h,mn as i,hn as j,un as k,cn as l,gn as m,vt as n,pn as o,xn as p,Ie as q,dn as r,$e as s};
