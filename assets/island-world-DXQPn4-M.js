var jt=Object.defineProperty;var Vt=(i,e,t)=>e in i?jt(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var C=(i,e,t)=>Vt(i,typeof e!="symbol"?e+"":e,t);import{M as Je,cq as j,g as D,cJ as L,cW as le,cs as Nt,C as et,cA as Ie,cX as Wt,D as tt,f as Et,ct as Ut,I as kt,S as Ht,cY as he,aA as Mt,a8 as rt,al as ct,cH as St,a6 as Oe,aW as Kt,cE as Zt,V as Se,G as Yt,aa as Te,cZ as $t,B as Xt,co as Qt,c_ as Jt,c$ as lt,d0 as es,ax as Tt,bc as ts,K as zt,b as Be,ag as ss,H as Ve,ak as os,an as ns,cB as as,L as At,as as is,d1 as rs,d2 as cs,b0 as ls,a7 as we,bX as hs,aB as us,cI as qt,cp as fs,cF as ps,cb as ds,cL as ms,d3 as st,cP as gs,cR as vs,d4 as ys,cD as Ct,cU as Rt}from"./three-core-e0vg-Hh4.js";import{G as xs,E as ws,R as bs,U as ks,O as Ms}from"./three-addons-tK12b8sc.js";import{h as Ss,g as Ts,_ as zs,a as As,b as qs,c as Cs,d as Rs,e as Bs,f as Ls,i as _s,u as Fs,j as ht,r as Ps}from"./activities-CEZ0zKhQ.js";import"./three-renderer-BTnpFCkx.js";import{V as Ds}from"./island-libraries-XFgpN0QS.js";/* empty css              */import{a as Gs}from"./island-data-DpNtZgO_.js";import{O as Os}from"./rapier-BUx94i7T.js";const Is={x:216,y:3.7,z:140},js=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(i=>({...i,y:Ss(i.x,i.z)+.067}));function Jo(i,e){const t=i.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),a=.28*Math.sin(4*s),r=i.x+(2.503-o)*Math.cos(t)-a*Math.sin(t),n=i.z-(2.503-o)*Math.sin(t)-a*Math.cos(t);return{x:r,z:n,y:i.y+1.67-1.8,yaw:t}}function Vs(i,e,t,s=js[i]){const o=.098*Math.sin(1.53*e+i*2.7)+.022*Math.sin(.91*e+i),a=Math.sin(o),r=Math.cos(o),n=Math.sin(s.yaw),h=Math.cos(s.yaw);return t.set(h,n*a,n*r,s.x-n*a*1.67,0,r,-a,s.y+1.67*(1-r),-n,h*a,h*r,s.z-h*a*1.67,0,0,0,1)}const ut={camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function en(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}const{sin:Ne,cos:ft,PI:Y}=Math,pt=65*Y/180,Ns=i=>L.smoothstep(i,0,1);class tn{constructor(e,t=new Map,s){C(this,"stops",[]);C(this,"active");C(this,"amount",0);C(this,"exiting",!1);C(this,"yaw",0);C(this,"pitch",0);C(this,"zoom",28);C(this,"requestedZoom",28);C(this,"frame",new Je);C(this,"rotation",new j);C(this,"target",new D);C(this,"focus",new D);this.occupants=t,this.slings=s;for(const o of e)for(const a of Object.keys(ut)){const[r,n]=ut[a];o.id.startsWith(r)&&this.stops.push({slot:o,place:a,prompt:n})}}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:a}=o,[r,n,h]=a.position,l=Math.hypot(e.x-r,e.z-h);l<s&&Math.abs(n-e.y-(a.kind==="view"?0:.45))<.64&&!this.occupants.has(a.id)&&(t=o,s=l)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);t&&(this.active=t,this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28)}clear(){this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){this.active&&(this.zoom=L.damp(this.zoom,this.requestedZoom,8,e),this.amount=L.clamp(this.amount+e*(this.exiting?-1.59:1.28),0,1),this.exiting&&this.amount===0&&this.clear())}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?L.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const a=this.seatPitch();this.pitch=s?L.clamp(this.pitch-t*o,-.65,.61):L.clamp(this.pitch-t,-pt-a,pt-a)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=L.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var T;if(!this.active)return 0;const{place:o,slot:a}=this.active,[r,n,h]=a.position,l=a.yaw,f=Ns(this.amount),d=o==="telescope",g=o==="hammock"&&a.id.startsWith("grove.rest.sling"),b=this.focus.set(r,n+.43,h),c=e.getObjectByName("Anchor_Seat"),u=c?0:.061,p=this.target.set(r+u*Ne(l),n-((c==null?void 0:c.position.y)??-.11),h+u*ft(l)),v=this.rotation;if(g){const M=Number(a.id.slice(-1));Vs(M,s,this.frame,(T=this.slings)==null?void 0:T[M]);const w=this.slings?n-this.slings[M].y:.47;p.set(-.39,w+.195,0).applyMatrix4(this.frame),v.setFromRotationMatrix(this.frame).multiply(new j().setFromEuler(new le(.89,-Y/2,0,"YXZ"))),b.set(-.27,w+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(p.y=n+.117,v.setFromEuler(new le(.74,l+Y,0,"YXZ"))):d||v.setFromAxisAngle(Nt.DEFAULT_UP,l+Y);d||(e.position.lerp(p,f),e.position.y+=.091*Math.sin(f*Y),e.quaternion.slerp(v,f));const m=!!this.slings&&!!c,x=l+this.yaw+(m?g?Y/2:Y:d?Y:g?.24:o==="fire"?.685:o==="bar"?-1.66:.86),k=this.pitch+this.seatPitch();if(v.setFromEuler(new le(k,x,0,"YXZ")),d)p.set(r+2.08*Ne(l),n+1.65,h+2.08*ft(l)),e.visible=!1,t.fov=L.lerp(t.fov,this.zoom,f);else{const M=g?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,w=b.y-n+.32,A=k>0?Math.min(M,w/Ne(k)):M;p.set(0,0,A).applyQuaternion(v).add(b),e.visible=!0}return d||(t.fov=L.lerp(t.fov,g?46:42,f)),t.position.lerp(p,f),d&&(t.position.y+=1.24*f*Math.sin(Y*f)),t.quaternion.slerp(v,f),d?f:0}}const me=(i,e,t)=>{const s=Math.min(1,Math.max(0,(t-i)/(e-i)));return s*s*(3-2*s)},{sin:$,cos:Le,exp:dt}=Math;function Ws(i){return 18-.019*i*i+2.6*$(i*.151)+1.16*$(.37*i)+.32*$(.93*i)}function Bt(i,e){const t=e-Ws(i),s=$(i*.41+e*.31)*Le(e*.52)+.56*Le(.62*i+e*.22),o=$(.14*i+.077*e)*Le(e*.19)+.4*$(.31*i-.09*e),a=dt(-((i-13)**2+(e+5)**2)/140)+.7*dt(-((i+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*me(-9,-50,t)+me(0,-8,t)*(.105*s+.8*o+2.17*a)):.126*t+.055*s*me(0,5,t)+me(4,22,t)*(1.4+.33*s+1.24*o+1.7*$(i*.082)**2)+me(15,64,t)*(3.2*$(i*.129+e*.093)+1.1*Le(e*.14))}const Lt=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],Es={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function Us([i,e,t,s]){return{x:e,z:t,r:s*Es[i]}}Lt.map(Us);const _e={x:.22,z:8.88};function Hs(i=Lt[0]){const[,e,t,s,,o]=i;return{x:e+s*(Math.cos(o)*_e.x+Math.sin(o)*_e.z),z:t+s*(Math.cos(o)*_e.z-Math.sin(o)*_e.x),r:2.78*s}}function sn(){return new xs().loadAsync(Ts)}function on(i,e,t,s){const o=i.material.clone(),a=t==="Crown",r=t==="Palm",n=a&&(e==="Bush"||e==="Shrub");n&&o.color.setRGB(.54,.66,.94),r&&o.color.multiply(new et(.83,.88,1.12)),a&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const h=t==="Sedge",l=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),l&&(o.customProgramCacheKey=()=>r?"palm-sway":n?"olive-sway":h?"meadow":a?"canopy-sway":"leaf-sway",o.onBeforeCompile=f=>{f.uniforms.gardenTime=s,f.vertexShader=`uniform float gardenTime;
`+f.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${h?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${h?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${a?".18":".38"});`),r&&(f.vertexShader=`varying vec3 palmLocal;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 palmLocal=position;`),f.fragmentShader=`varying vec3 palmLocal;
`+f.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float trunk=smoothstep(.006,.052,diffuseColor.r-diffuseColor.g);
          float t=clamp(palmLocal.y/6.12,0.,1.);
          vec2 radial=palmLocal.xz-vec2(1.64*smoothstep(0.,1.,t)+.30*sin(t*5.),.28*sin(4.*t));
          float a=atan(radial.y,radial.x);
          float fibre=sin(34.*a+2.1*sin(9.*a+6.*palmLocal.y)+sin(22.*palmLocal.y+3.*a));
          float streak=sin(63.*a+sin(11.*a+14.*palmLocal.y)+palmLocal.y*5.);
          float grain=(fibre*.59+streak*.41)*(1.-smoothstep(4.,18.,length(vViewPosition)));
          diffuseColor.rgb*=1.+trunk*(.126*grain-.11*smoothstep(.68,.94,grain));
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(r||a)&&(f.fragmentShader=f.fragmentShader.replace("#include <opaque_fragment>",`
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
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:Ks,min:mt}=Math,Zs=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function Ys(i,e=!1){const t=Zs.map(([o,a,r,n])=>{const h=i(o,a);return{x:o,z:a,r,h:e?mt(n*1.14,-h*.69):n,bottom:h}}).filter(o=>o.h>.1);function s(o,a){let r=i(o,a);if(a>7||a<-50||Math.abs(o)>29)return r;for(const n of t){const h=((o-n.x)**2+(a-n.z)**2)/n.r**2;if(h<1.69){const l=n.bottom+n.h+mt(.62,n.r*.26);r=Ks(r,L.lerp(l,r,L.smoothstep(h,.6,1.69)))}}return r}return{ground:i,reefFloor:s,gardens:t}}Ys(Bt);const $s=`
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
`,Xs=`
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
`;function nn(i,e,t){const s=e==="living"?new Ie({vertexColors:!0,roughness:.71}):new Wt({vertexColors:!0,side:e==="grass"||e==="fish"?tt:Et});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=i;const a=e==="grass"?`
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
    `);const r=e==="stone"?Xs:e==="living"?$s:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const Qs=Object.assign({"../../assets/cove/paint/cumulus.png":_s,"../../assets/cove/paint/meadow.png":Ls,"../../assets/cove/paint/meadowNR.png":Bs,"../../assets/cove/paint/sand.png":Rs,"../../assets/cove/paint/sandNR.png":Cs,"../../assets/cove/paint/splat.png":qs,"../../assets/cove/paint/teak.png":As,"../../assets/cove/paint/teakNR.png":zs});async function be(i,e=!1){const t=await new Ut().loadAsync(Qs["../../assets/cove/paint/"+i+".png"]);return t.wrapS=t.wrapT=kt,t.anisotropy=4,e&&(t.colorSpace=Ht),t}const _t=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,Js=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,eo=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,to={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function so(i){const e=new DataView(i),t=new Map,s=[],o=[],a=[];for(let r=320;r<i.byteLength;r+=10){const n=e.getUint16(r+4,!0)*2*Math.PI/65535,h=e.getInt16(r+6,!0)*Math.PI/65534;t.set(e.getUint32(r,!0),s.length/3),s.push(Math.cos(h)*Math.sin(n),Math.cos(h)*Math.cos(n),-Math.sin(h)),o.push(e.getInt8(r+8)/16,e.getInt8(r+9)/48)}for(const r of Object.values(to))for(const n of r)for(let h=1;h<n.length;h++)for(const l of[n[h-1],n[h]]){const f=t.get(l);if(f===void 0)throw Error("Missing star "+l);a.push(f)}return{positions:s,light:o,links:a,lookup:t}}function oo(i,e){return e.makeRotationFromEuler(new le(Math.PI/10,0,(i+3.1)*Math.PI/12,"XYZ"))}async function no(i,e,t,s,o=new he(new Se(0,0,0,0))){const{positions:a,light:r,links:n}=so(await(await fetch(Fs)).arrayBuffer()),h=new Je,l=new Mt,f={rotationSky:{value:h},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},d=`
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
    }`,g=new rt;g.setAttribute("position",new ct(a,3)),g.setAttribute("photometry",new ct(r,2));const b=new rt;b.setAttribute("position",g.attributes.position),b.setAttribute("photometry",g.attributes.photometry),b.setIndex(n);const c={uniforms:f,vertexShader:d,transparent:!0,blending:Kt,depthWrite:!1},u=new St(g,new Oe({...c,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),p=new Zt(b,new Oe({...c,fragmentShader:`
    varying float opacity;
    void main(){gl_FragColor=vec4(.53,.83,1.,opacity*.23);}
  `}));u.name="Island stars",p.name="Constellation guides";for(const x of[u,p])x.frustumCulled=!1,x.renderOrder=-390,i.add(x);let v=!0;function m(x){oo(x,h),l.setFromMatrix4(h).transpose(),u.visible=e.phase.value>1.21&&e.below.value===0,p.visible=u.visible&&v}return{skyInverse:l,update:m,toggle(){v=!v},dispose(){i.remove(u,p),g.dispose(),b.dispose(),u.material.dispose(),p.material.dispose()}}}const Ge=6e4,We=24*Ge,ao=[5+55/60,12,17.75,24];class an{constructor(e,t=12){this.epoch=e,this.epoch-=t*Ge}hour(e){return((e-this.epoch)%We+We)%We/Ge}skip(e){const t=this.hour(e);this.epoch=e-ao.find(s=>s>t)*Ge}}function io(){const i=new D,e=new D,t=new D,{cos:s,sin:o,PI:a}=Math,r=L.smoothstep;function n(h){const l=Math.abs(h-12),f=r(l,3.5,5.4),d=r(l,5.7,7.8),g=(h-6)*a/12,b=s(g),c=o(g);i.set(.83*b+.35*c,.79*c,(.69+.42*r(-b,0,1))*b*b-.71*c).normalize();const u=(h<12?h+24:h)-19.25,p=L.clamp(u/9.5,-.25,1.25)*a;e.set(.85*s(p)-.42*o(p),.62*o(p),.53-.24*o(p)).normalize();const v=r(l,6.15,7.2);return t.lerpVectors(i,e,v),t.y=Math.max(t.y,.075),t.normalize(),f+d}return{solar:i,lunar:e,key:t,sample:n}}async function rn(i,e,t=!1,s=!1){const o=await be("cumulus");o.wrapT=Yt;const a=io(),r=new he(new Se(0,0,0,0)),n=await no(i,e,o,a.lunar,r);let h=0;const l=new Te(new $t(405,48,24),new Oe({side:Xt,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:n.skyInverse},solar:{value:a.solar},lunar:{value:a.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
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
    }`}));l.frustumCulled=!1,l.renderOrder=-400,i.add(l);const f=new Qt,d=new Jt;f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),f.shadow.camera.updateProjectionMatrix(),f.shadow.normalBias=.025,f.shadow.bias=-21e-5,f.shadow.radius=2.65;const g=t?new lt(9227503,46,545):new es(9227503);i.fog=g,i.add(d,f,f.target);function b(w){e.phase.value=w,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][w]).normalize(),t&&w===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&w===1&&e.sunDir.value.set(.83,.24,.52).normalize(),a.solar.copy(e.sunDir.value),a.lunar.copy(e.sunDir.value),f.color.set([16769207,16758133,11193087][w]),f.intensity=[5.61,4.42,.69][w],d.color.set([9614847,11582975,9943039][w]),d.groundColor.set([7695006,8552113,11246536][w]),d.intensity=[1.01,.97,.64][w],s&&w===0&&(d.groundColor.set(14065284),d.intensity=1.28)}const c=(w,A,y)=>[w,A,y].map(S=>new et(S)),u=c(16769207,16758133,11193087),p=c(9614847,11582975,9943039),v=c(s?14065284:7695006,8552113,11246536),m=c(14276592,16764077,2705027),x=c(162730,162730,410464);function k(w,A){const y=e.phase.value;w.copy(A[0]).lerp(A[1],Math.min(1,y)).lerp(A[2],Math.max(0,y-1))}function T(w,A,y){const S=e.phase.value;return S<=1?L.lerp(w,A,S):L.lerp(A,y,S-1)}function M(w){h=w,e.phase.value=a.sample(w),e.sunDir.value.copy(a.key),k(f.color,u),k(d.color,p),k(d.groundColor,v);const A=L.smoothstep(a.solar.y,-.06,.19),y=L.smoothstep(a.lunar.y,-.05,.18);f.intensity=T(5.61,4.42,.69)*(A+y),d.intensity=T(s?1.28:1.01,.97,.64)}return b(0),{light:b,time:M,sun:f,bounce:d,weather:r.value,get phase(){return e.phase.value},toggleStars:n.toggle,quality(w){var y;f.castShadow=w>0;const A=w===3?3072:w===2?2048:1024;f.shadow.mapSize.width!==A&&((y=f.shadow.map)==null||y.dispose(),f.shadow.map=null,f.shadow.mapSize.set(A,A))},follow(w){if(n.update(h),k(g.color,e.below.value?x:m),g instanceof lt){const y=L.smoothstep(w.position.y,80,380);g.near=e.below.value?0:46+y*2400,g.far=e.below.value?63:T(612,755,534)+y*2400}else g.density=e.below.value?.027:T(.006,.008,.011);const A=f.target.position;if(A.set(Math.round(w.position.x/4)*4,0,Math.round(w.position.z/4)*4-6),t){const y=w.position.y>700,S=y?850:w.position.y>90?145:43,z=f.shadow.camera;z.right!==S&&(Object.assign(z,{left:-S,right:S,top:S,bottom:-S,far:S*5}),z.updateProjectionMatrix()),y?A.set(0,0,0):A.y=Math.round(Math.max(0,w.position.y-5)/4)*4,f.position.copy(A).addScaledVector(e.sunDir.value,S*2.4),f.shadow.normalBias=y?.52:.035;return}f.position.copy(A).addScaledVector(e.sunDir.value,88)},dispose(){n.dispose(),f.shadow.dispose(),o.dispose(),i.remove(l,f,f.target,d),l.geometry.dispose(),l.material.dispose()}}}const ro=`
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
${_t}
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
    // Short spreading rings on the near water. Hash the impact point
    // inside each cell, fading the stroke away before it reaches an edge.
    if(weather.y>0.&&sea<21.){
      vec2 grid=p*2.3;
      vec3 seed=textureLod(patterns,(floor(grid)+.5)/256.,0.).rgb;
      float age=fract(seconds*1.86+seed.b*29.);
      float radius=length(fract(grid)-.5-.34*(seed.rg-.5));
      float arc=1.-smoothstep(.009,.043,abs(radius-.29*age));
      float sparkle=arc*(1.-age)*(1.-smoothstep(10.,21.,sea))*smoothstep(.04,.32,-r.y);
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
}`;function co(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function a(n,h,l){const f=Math.floor(n),d=Math.floor(h),g=(u,p)=>o[(u&31)+32*(p&31)],b=L.smootherstep(n-f,0,1),c=L.smootherstep(h-d,0,1);return L.lerp(L.lerp(g(f%l,d%l),g((f+1)%l,d%l),b),L.lerp(g(f%l,(d+1)%l),g((f+1)%l,(d+1)%l),b),c)}for(let n=0;n<256*256;n++){const h=n%256/256,l=Math.floor(n/256)/256,f=a(h*8,l*8,8),d=a(l*16,h*16,16),g=a(h*32,l*32,32);let b=9,c=9;const u=h*11,p=l*11;for(let v=Math.floor(p)-1;v<=Math.floor(p)+1;v++)for(let m=Math.floor(u)-1;m<=Math.floor(u)+1;m++){const x=(m+11)%11+32*((v+11)%11),k=Math.hypot(m+.09+.82*o[x]-u,v+.09+.82*o[x+16]-p);k<b?(c=b,b=k):k<c&&(c=k)}s.set([255*(.64*f+.36*g),255*(.67*d+.33*g),255*(.66*f+.34*d),255*Math.min(1,c-b)],n*4)}const r=new Tt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=kt,r.magFilter=zt,r.minFilter=At,r}function cn(i,e){const t=new he(new Se(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let _=0;_<s.length;_++){const V=-Bt((_%512+.5)*236/512-118,(Math.floor(_/512)+.5)*242/512-144);s[_]=Math.round(255*L.clamp(V/22,0,1))}const o=new Tt(s,Math.sqrt(s.length),Math.sqrt(s.length),ts);o.minFilter=o.magFilter=zt,o.needsUpdate=!0;const a=new Be(1,1,{type:Ve,samples:4,depthTexture:new ss(1,1,os)}),r=new ns(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const n=new as({side:tt,fog:!1}),h=new Be(1536,1536,{generateMipmaps:!0,minFilter:At,depthBuffer:!1}),l=new et(0),f=(e==null?void 0:e.plunge)??Hs(),d=new we,g=new we(0,-6),b={value:0},c={value:1},u={value:0},p={value:0};let v;const m=e?new Se(700.5,700.5,1401,1401):new Se(118,144,236,242);let x=!1;const k=new Be(1,1,{type:Ve}),T=new is,M=new rs,w=new cs,A=new we,y=new Je,S=new Mt,z=new D,R=new D,q=new we,P=co(),O=[new us(new D(0,1,0),0)],F=new Te(new ls(2,2),new Oe({uniforms:{...i,plaza:p,scoped:b,localReef:c,rangeZ:{value:d},maskCenter:{value:g},wide:{value:+!!e},altitude:u,field:{value:m},contactMap:{value:h.texture},plunge:{value:new D(f.x,f.z,f.r)},bathymetry:{value:o},eye:{value:z},ip:{value:y},rot:{value:S},sceneMap:{value:a.texture},sceneDepth:{value:a.depthTexture},pixel:{value:A},mirror:{value:k.texture},patterns:{value:P},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:ro,depthTest:!1,depthWrite:!1}));F.frustumCulled=!1,M.add(F);const{bloom:B,output:N}=lo();let G,E=0,ue=0,te=0,X=!0,se=0,fe=0;return{weather:t.value,async prewarm(_,V,U){const H=_.getRenderTarget(),Ae=_.clippingPlanes,pe=[];try{_.setRenderTarget(a),pe.push(_.compileAsync(V,U)),_.setRenderTarget(k),_.clippingPlanes=O,T.copy(U),e&&T.layers.disable(7);const de=new qt;V.traverse(qe=>{qe.layers.test(T.layers)&&qe instanceof Te&&de.children.push(qe)}),pe.push(_.compileAsync(de,T,V))}finally{_.clippingPlanes=Ae,_.setRenderTarget(H)}await Promise.all(pe)},render(_,V,U,H,Ae=!1){var at,it;b.value=Number(Ae),_.toneMapping=hs,_.toneMappingExposure=((H==null?void 0:H.exposure)??117)/100,B.enabled=(H==null?void 0:H.bloom)??!0;const pe=_.getRenderTarget();_.getDrawingBufferSize(q);const de=c.value&&_.capabilities.maxSamples>=4&&q.x>=1440;if(de){const Ce=performance.now(),ae=Ce-E;if(E=Ce,ae>0&&ae<100&&(te+=ae,++ue===90)){const Re=te/ue;se=Re>17.1?se+1:0,fe=Re<11?fe+1:0,se>=2&&(X=!1),fe>=6&&(X=!0),te=ue=0}}const nt=de&&X?Math.min(4/3,2560/q.x,1440/q.y):Math.min(1,[1024,1440,1920][(H==null?void 0:H.quality)??2]/q.x),oe=Math.max(1,Math.round(q.x*nt)),ne=Math.max(1,Math.round(q.y*nt));if(G||(G=new ws(_,new Be(oe,ne,{type:Ve,depthBuffer:!1})),G.setPixelRatio(1),G.addPass(new bs(M,w)),G.addPass(B),G.addPass(N)),(oe!==a.width||ne!==a.height)&&G.setSize(oe,ne),a.setSize(oe,ne),k.setSize(Math.ceil(oe*.45),Math.ceil(ne*.45)),A.set(1/oe,1/ne),_.setRenderTarget(a),_.render(V,U),e&&(v??(v=V.getObjectByName("village Fountain")),p.value=+(!!(v!=null&&v.visible)&&!!((at=v.parent)!=null&&at.visible))),z.copy(U.position),S.setFromMatrix4(U.matrixWorld),y.copy(U.projectionMatrixInverse),d.set(U.near,U.far),u.value=e?L.smoothstep(z.y,220,690):0,e&&(g.set(Math.round(z.x),Math.round(z.z)),r.position.set(g.x,.18,g.y)),!Ae&&!i.below.value&&u.value<.999){T.copy(U),e&&T.layers.disable(7),T.zoom=.83,T.updateProjectionMatrix(),T.position.y*=-1,U.getWorldDirection(R),R.y*=-1,T.lookAt(R.add(T.position));const Ce=_.clippingPlanes,ae=_.shadowMap.autoUpdate;if(_.shadowMap.autoUpdate=!1,!x){for(const It of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(it=V.getObjectByName(It))==null||it.traverse(je=>{je instanceof Te&&!je.userData.submerged&&je.layers.enable(8)});x=!0}const Re=V.overrideMaterial,Gt=V.background;V.overrideMaterial=n,V.background=l,_.setRenderTarget(h);try{_.render(V,r)}finally{V.overrideMaterial=Re,V.background=Gt,_.shadowMap.autoUpdate=ae}_.shadowMap.autoUpdate=!1,_.clippingPlanes=O;const Q=V.getObjectByName("Coral gardens"),Ot=Q==null?void 0:Q.visible;Q&&(Q.visible=!1),_.setRenderTarget(k);try{_.render(V,T)}finally{Q&&(Q.visible=!!Ot),_.clippingPlanes=Ce,_.shadowMap.autoUpdate=ae}}_.setRenderTarget(pe),G.render(0)},dispose(){G==null||G.dispose(),B.materialHighPassFilter.dispose(),B.dispose(),N.dispose(),P.dispose(),o.dispose(),a.dispose(),n.dispose(),h.dispose(),k.dispose(),F.material.dispose(),F.geometry.dispose()}}}function lo(){const i=new ks(new we(1,1),.32,.38,1.09);i.bloomTintColors.forEach((t,s)=>t.setScalar([.57,.42,.21,.084,.022][s]));const e=new Ms;return e.material.fragmentShader=e.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:i,output:e}}function ln(i){const e=new Set;i.traverse(t=>{if(t instanceof fs&&e.add(t),t instanceof Te||t instanceof St||t instanceof ps){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof ds&&e.add(o)}}}),e.forEach(t=>t.dispose()),i.clear()}const Xe=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],Ft="thirdspaces.radio.v1";function ho(i,e,t,s,o,a=Math.random){const r=o.filter(d=>!t.includes(d)),n=r.filter(d=>!s.includes(d)),h=n.length?n:r.length?r:o,l=e==="night"?3:e==="dusk"?2:1,f=h.flatMap(d=>i[d].station===l?[d,d,d,d]:[d]);return f[Math.floor(a()*f.length)]}function uo(i){const e={channel:0,volume:50,paused:!1,last:-1,heard:[],recent:[]},t=s=>Number.isInteger(s)&&!!i[s];try{const s=JSON.parse(localStorage.getItem(Ft)??"{}");Number.isInteger(s.channel)&&Xe[s.channel]&&(e.channel=s.channel),Number.isFinite(s.volume)&&(e.volume=Math.round(Math.min(100,Math.max(0,s.volume)))),e.paused=s.paused===!0,t(s.last)&&(e.last=s.last,e.heard=Array.isArray(s.heard)?[...new Set(s.heard.filter(t))]:[s.last],e.recent=Array.isArray(s.recent)?s.recent.filter(t).slice(-3):[s.last])}catch{}return e}function gt(i,e){const t=new Audio,s=i.createMediaElementSource(t),o=i.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0}}function hn(i,e,t){const s=e.map((z,R)=>R),o=uo(e),a=new Set;let r=-1,n=0,h,l,f,d=!1,g=!1,b=!1,c=!1,u=0,p=0,v=0;function m(){try{localStorage.setItem(Ft,JSON.stringify(o))}catch{}S.onChange()}function x(){clearTimeout(u),u=0}function k(){v=performance.now(),u=window.setTimeout(()=>M(1.6),p)}function T(z=!1){if(!(b||o.paused||g||d||p)&&!(c&&(!z||a.size))){if(!f){const R=i.getContext(),q=i.getBus("music");if(!R||!q)return;f=R.createGain(),f.gain.value=o.volume/100,f.connect(q),h=[gt(R,f),gt(R,f)]}r<0?M(.45):(c||!l||l.media.paused)&&A(.45)}}function M(z){x(),p=0;const R=r<0?o.last:r,q=s.filter(P=>!a.has(P)&&P!==R&&P!==o.last&&(!o.channel||e[P].station===o.channel));if(!q.length){n++,c=!0,S.onChange();return}r=o.channel?q.find(P=>P>R)??q[0]:ho(e,t(),o.heard,o.recent,q),c=!1,m(),A(z)}function w(){if(o.paused||g){n++,d=!1,u&&(p=Math.max(1,p-(performance.now()-v)),x());for(const z of h??[])z.media.pause()}else p?k():(a.clear(),c=!1,T())}function A(z){if(!h||b||o.paused||g)return;const R=++n,q=l,P=(q==null?void 0:q.index)===r&&!q.media.ended&&!q.media.error,O=P?q:h[0]===q?h[1]:h[0],{media:F,gain:B}=O;clearTimeout(O.stop),d=!0,c=!1,P||(F.pause(),F.src=e[r].url,O.index=r),S.onChange(),B.gain.cancelScheduledValues(0),B.gain.value=0;const N=()=>{R===n&&(d=!1,a.add(r),M(.4))};F.onerror=N;let G=!1;F.ontimeupdate=()=>{const E=F.duration-F.currentTime;R!==n||d||G||F.paused||!(E>0&&E<=2.4)||(G=!0,y(B,0,E))},F.onended=()=>{R!==n||d||(n++,p=7e3,k(),S.onChange())},F.play().then(()=>{R===n&&(l=O,d=!1,a.clear(),q&&q!==O&&!q.media.paused&&(y(q.gain,0,z),q.stop=window.setTimeout(()=>q.media.pause(),z*1e3+30)),y(B,1,z),P||(o.last=r,o.recent=[...o.recent.slice(-2),r],o.heard.includes(r)||o.heard.push(r),o.heard.length===e.length&&(o.heard=[])),m())},E=>{R===n&&(E.name==="NotAllowedError"?(d=!1,c=!0,S.onChange()):N())})}function y(z,R,q){const P=z.gain,O=z.context.currentTime,F=P.value;P.cancelScheduledValues(O),P.setValueAtTime(F,O),P.linearRampToValueAtTime(R,O+q)}const S={onChange:()=>{},unlock:T,get channel(){return o.channel},get volume(){return o.volume},get paused(){return o.paused},get needsPlay(){return o.paused||c},get title(){var z;return((z=e[r<0?o.last:r])==null?void 0:z.title)??""},get status(){return o.paused?"Paused":c?"Audio unavailable":p?"Island sounds":d?"Tuning in…":l?o.volume===0?"Muted":"On air":"Ready"},setVolume(z){Number.isFinite(z)&&(o.volume=Math.round(Math.min(100,Math.max(0,z))),f&&f.gain.setTargetAtTime(o.volume/100,f.context.currentTime,.022),m())},channelStep(z){o.channel=(o.channel+(z<0?-1:1)+Xe.length)%Xe.length,S.next()},next(){a.clear(),M(.65)},toggle(){o.paused=c?!1:!o.paused,w(),m()},suspend(z){g!==z&&(g=z,w())},dispose(){b=!0,n++,x();for(const z of h??[])clearTimeout(z.stop),z.media.onended=z.media.ontimeupdate=z.media.onerror=null,z.media.pause(),z.media.removeAttribute("src"),z.media.load(),z.source.disconnect(),z.gain.disconnect();f==null||f.disconnect()}};return S}const ze={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},ee=i=>Object.hasOwn(ze,i);function Ee(i,e){const t=e.findIndex(d=>d[0]>=i);if(t===0)return e[0][1];const[s,o,a]=e[t-1],[r,n,h]=e[t],l=r-s,f=(i-s)/l;return o+(n-o)*f*f*(3-2*f)+l*f*(1-f)*((1-f)*a-f*h)}function fo(i,e,t,s,o){const{period:a,pace:r,stand:n,lean:h,lift:l}=ze[i],f=a*r,d=n*f,g=i==="walk"?.26:i==="run"?.49:.65,b=.25,c=b+n,u=.21+n,p=d+f*.018,v=[[0,0,f],[n,d,f],[n+.045,p,0],[u,p*.84,-.78],[.5,0,-1.64],[1-u,-p*.84,-.78],[1-n-.045,-p,0],[1-n,-d,f],[1,0,f]],m=[[0,g,0],[n,.16,0],[n+.085,.47,3],[.4,l,0],[.64,l*.62,-2.1],[1-n-.035,.115,0],[1-n,.135,1.22],[1,g,0]],x=[[0,0,0],[n*.55,.02,.4],[n,.3,2.5],[n+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-n-.02,-.21,0],[1-n*.5,0,0],[1,0,0]];return k=>{const T=(k/(Math.PI*2)+1-c)%1,M=Ee(T,m),w=M+o,A=t*Math.sin(w),y=e+t*Math.cos(w),S=Math.asin(Ee(T,v)/Math.hypot(A,y))-Math.atan2(A,y)-s;return[S-h,M,Ee(T,x)-S-M]}}function ke(i,e){const t=i.getObjectByName(e),s=t.getWorldQuaternion(new j),o=t.parent.getWorldQuaternion(new j).invert(),a=new j,r=new le(0,0,0,"YXZ");return{bone:t,local(n){return a.copy(o).multiply(n).multiply(s)},rotation(n=0,h=0,l=0){return a.setFromEuler(r.set(n,h,l)).premultiply(o).multiply(s)}}}function po(i,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",a=t?.71:e.name==="sprint"?.52:.625,r=new j().setFromAxisAngle(new D(0,0,1),-s*a);for(const n of["upperArm","lowerArm"]){const h=i.getObjectByName(n+o),l=e.tracks.find(u=>u.name===h.uuid+".quaternion");if(!l)continue;const f=h.getWorldQuaternion(new j),d=f.clone().invert().multiply(r).multiply(f),g=h.parent.getWorldQuaternion(new j),b=g.clone().invert().multiply(r.clone().invert()).multiply(g),c=new j;for(let u=0;u<l.values.length;u+=4)c.fromArray(l.values,u).multiply(d),n==="lowerArm"&&c.premultiply(b),c.normalize().toArray(l.values,u)}}}function mo(i){const e=ke(i,"shoulderR"),t=ke(i,"upperArmR"),s=ke(i,"lowerArmR"),o=new j,a=new j,r=new j,n=i.getObjectByName("CoveGuest"),h=new D(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),l=new j().setFromUnitVectors(h,new D(-.9,.4,.17).normalize()),f=new j().setFromAxisAngle(new D(0,0,1),.38).multiply(l),d=l.clone().invert(),g=new j,b=new D,c=n&&i.getObjectByName("handR")?ke(i,"handR"):void 0,u=new j,p=new j,v=new D(0,0,1),m=new D,x=new D,k=new D;let T=!1;return{restore(){T&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(a),s.bone.quaternion.copy(r),c&&c.bone.quaternion.copy(u),T=!1)},apply(M){o.copy(e.bone.quaternion),a.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const w=L.smoothstep(M,0,.3)*L.smoothstep(1.6-M,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),w),n){if(b.set(-.58+.13*Math.sin(15*M),.79,.22).normalize(),g.setFromUnitVectors(h,b),c){u.copy(c.bone.quaternion),m.crossVectors(v,h).applyQuaternion(g),x.copy(v).projectOnPlane(b).normalize();const A=Math.atan2(k.crossVectors(m,x).dot(b),m.dot(x));g.premultiply(p.setFromAxisAngle(b,A*.65)),c.bone.quaternion.slerp(c.local(p.setFromAxisAngle(h,A*.35)),w)}g.premultiply(d),t.bone.quaternion.slerp(t.local(f),w),s.bone.quaternion.slerp(s.local(g),w)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),w),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*M)),w);T=!0}}}function Ue(i,e){const t=new st(i);t.clipAction(e).play();const s=new D,o=new D,a=new D,r=new j,n=new j,h=new le;for(const l of[-1,1]){const f=l===1?"L":"R",d=i.getObjectByName("upperArm"+f),g=i.getObjectByName("hand"+f),b=i.getObjectByName("lowerLeg"+f),c=e.tracks.find(v=>v.name===b.uuid+".quaternion");if(c)for(let v=0;v<c.values.length;v+=4)h.setFromQuaternion(r.fromArray(c.values,v)),!(h.x>=0)&&(h.x=0,r.setFromEuler(h).toArray(c.values,v));const u=e.tracks.find(v=>v.name===d.uuid+".quaternion");if(!u)continue;const p=u.values.slice();u.times.forEach((v,m)=>{t.setTime(v),g.getWorldPosition(o),!(o.x*l>=.055)&&(d.getWorldPosition(a),s.subVectors(o,a).normalize(),o.x=.055*l,o.sub(a).normalize(),r.setFromUnitVectors(s,o),d.parent.getWorldQuaternion(n),r.multiply(n).premultiply(n.invert()).multiply(d.quaternion).normalize().toArray(p,4*m))}),u.values.set(p)}t.stopAllAction(),t.uncacheRoot(i),i.updateMatrixWorld(!0)}function go(i){const e=i.getObjectByName("hips"),t=["L","R"].map(l=>["upperLeg","lowerLeg","foot"].map(f=>i.getObjectByName(f+l))),s=t.flat(),o=s.map(l=>l.quaternion.clone()),a=new D,r=()=>Math.min(...t.map(([,,l])=>l.getWorldPosition(a).y));let n=!1,h=0;return{restore(){n&&(s.forEach((l,f)=>l.quaternion.copy(o[f])),e.position.y=h,n=!1)},apply(l){if(l<.001)return;h=e.position.y,n=!0;const f=r();s.forEach((d,g)=>{o[g].copy(d.quaternion),d.rotateX(g%3===1?2*l:-l)}),e.position.y+=f-r()}}}function He(i,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],a=Array.from({length:41},(c,u)=>o*u/40),r=[];function n(c,u){const{bone:p,rotation:v}=ke(i,c),m=a.flatMap(x=>v(...u(x*2*Math.PI/o)).toArray());r.push(new vs(p.uuid+".quaternion",a,m))}const h=e==="lounge",l=e.startsWith("crouch"),f=e==="crouch",d=l&&!!i.getObjectByName("CoveGuest"),g=!!i.getObjectByName("pelvis");if(e==="idle"){n("hips",()=>[.048,.026]),n("spine",c=>[.024+.013*Math.sin(2*c),-.03,.026+.016*Math.sin(c)]),n("chest",c=>[-.045+.019*Math.sin(2*c-.4),.04*Math.sin(c),-.018]),n("head",c=>[-.087-.018*Math.sin(2*c-.65),-.053+.08*Math.sin(c-.4),-.028*Math.cos(c)]);for(const c of[-1,1]){const u=c===1?"L":"R";n("upperLeg"+u,()=>[-.137-.057*c,.255*c,.067*c]),n("lowerLeg"+u,()=>[.153+.063*c]),n("foot"+u,()=>[-.064-.006*c,0,-.067*c]),n("shoulder"+u,p=>[0,0,c*(.026*Math.sin(2*p)-.031)]),n("upperArm"+u,p=>[.197+.059*c+.043*Math.sin(p+.5*c),-.09*c,c*(.119+.014*Math.cos(p))]),n("lowerArm"+u,p=>[-.346-.02*c+.054*Math.sin(p-.54),0,-.142*c]),n("hand"+u,p=>[.067+.04*Math.sin(p-.96),.19*c,-.122*c])}}else if(s&&ee(e)){const c=e==="walk",u=e==="sprint",p=ze[e].lean,v=c?.33:u?.81:.56;n("hips",m=>[p,-.063*Math.sin(m),.013*Math.cos(m)]),n("spine",m=>[.013*Math.cos(2*m),.053*Math.sin(m),-.014*Math.cos(m)]),n("chest",m=>[p,.12*Math.sin(m-.12)]),n("head",m=>[-p-.034,-.078*Math.sin(m-.19)]);for(const m of[-1,1]){const x=m===1?"L":"R",k=y=>i.getObjectByName(y+x).getWorldPosition(new D),T=k("lowerLeg").sub(k("upperLeg")),M=k("foot").sub(k("lowerLeg")),w=y=>Math.atan2(-y.z,-y.y),A=fo(e,T.length(),M.length(),w(T),w(M)-w(T));for(const[y,S]of["upperLeg","lowerLeg","foot"].entries())n(S+x,z=>[A(m===1?z:z+Math.PI)[y]]);n("shoulder"+x,y=>[0,.04*Math.sin(y),-.018*m*Math.cos(2*y)]),n("upperArm"+x,y=>[(c?.117:.26)+v*m*Math.sin(y-.12),0,.065*m]),n("lowerArm"+x,y=>[(c?-.35:u?-1.1:-.85)+.145*m*Math.sin(y-.56),0,-.091*m]),n("hand"+x,y=>[.07-.082*m*Math.sin(y-.85),.21*m,-.08*m])}}else if(g&&(e==="walk"||e==="run")){const c=e==="run",u=c?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],p=c?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],v=c?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],m=(k,T)=>{const M=T*4/Math.PI,w=Math.floor(M),A=M-w,y=k[(w+7)%8],S=k[w%8],z=k[(w+1)%8],R=k[(w+2)%8];return S+(z-S)*A*A*(3-2*A)+.5*A*(1-A)*((1-A)*(z-y)-A*(R-S))},x=c?.072:.024;n("hips",k=>[x,-.082*Math.sin(k),.018*Math.cos(k)]),n("spine",k=>[.013*Math.cos(2*k),.058*Math.sin(k),-.014*Math.cos(k)]),n("chest",k=>[c?.064:.025,.12*Math.sin(k-.12)]),n("head",k=>[-x-.034,-.078*Math.sin(k-.19)]);for(const k of[-1,1]){const T=k===1?"L":"R",M=(w,A)=>m(w,k===1?A:A+Math.PI);n("upperLeg"+T,w=>[M(u,w)-x]),n("lowerLeg"+T,w=>[M(p,w)]),n("foot"+T,w=>[M(v,w)-M(u,w)-M(p,w)]),n("shoulder"+T,w=>[0,.04*Math.sin(w),-.018*k*Math.cos(2*w)]),n("upperArm"+T,w=>[(c?.26:.117)+(c?.52:.318)*k*Math.sin(w-.12),0,.065*k]),n("lowerArm"+T,w=>[(c?-.85:-.35)+.145*k*Math.sin(w-.56),0,-.091*k]),n("hand"+T,w=>[.07-.082*k*Math.sin(w-.85),.21*k,-.08*k])}}else if(e==="walk"){n("hips",c=>[.03,-.067*Math.sin(c),.019*Math.cos(c)]),n("chest",c=>[.04,.118*Math.sin(c)]),n("head",c=>[-.06,-.036*Math.sin(c)]);for(const c of[-1,1]){const u=c===1?"L":"R";n("upperArm"+u,x=>[.143+.29*c*Math.sin(x-.14),0,c*.036]),n("lowerArm"+u,x=>[-.31+.13*c*Math.sin(x)]);const p=x=>((1+c*Math.cos(x+.37))*.5)**4,v=x=>-.122-.405*c*Math.sin(x)-.146*p(x),m=x=>.173+.47*p(x)+.049*c*Math.sin(x-.42);n("upperLeg"+u,x=>[v(x)]),n("lowerLeg"+u,x=>[m(x)]),n("foot"+u,x=>[-.03-v(x)-m(x)+.205*p(x)-.078*c*Math.sin(x)])}}else if(e==="jump"){const c=u=>Math.sin(u/2)**2;n("chest",u=>[.08+.18*c(u)]);for(const u of[-1,1]){const p=u===1?"L":"R";n("shoulder"+p,v=>[0,0,u*.12*c(v)]),n("upperArm"+p,v=>[.08-.18*c(v),.08*u*c(v),u*(.035+.88*c(v))]),n("lowerArm"+p,v=>[-.26-.47*c(v),0,-u*.58*c(v)]),n("upperLeg"+p,v=>[-.09-(.78+.26*u)*c(v)]),n("lowerLeg"+p,v=>[.21+1.03*c(v)]),n("foot"+p,v=>[-.12+.32*c(v)])}}else if(e==="receive"){const c=u=>Math.sin(u/2)**2;n("chest",u=>[.18*c(u)]);for(const u of["L","R"])n("upperArm"+u,p=>[-.4-.66*c(p)]),n("lowerArm"+u,p=>[-.38-.51*c(p)])}else if(h||e==="sit"){const c=!!i.getObjectByName("pelvis");c&&n("spine",u=>[.025+.014*Math.sin(u)]),n("chest",u=>[(h?.1:-.06)+.023*Math.cos(u)]),n("head",u=>[h?.28:.045,.08*Math.sin(u)]);for(const u of["L","R"])n("upperLeg"+u,()=>[h?-.73:-1.48]),n("lowerLeg"+u,()=>[h?.2:1.48]),n("upperArm"+u,()=>[h?-.18:c?-.22:-.24,0,(u==="L"?-1:1)*(h?.05:.12)]),n("lowerArm"+u,p=>[h?-.31:c?-.52+.018*Math.cos(p):-.96,0,c&&!h?u==="L"?-.23:.23:0])}else{const c=u=>f?0:Math.sin(u);n("hips",u=>[l?.14:.09,-.07*c(u)]),n("chest",u=>[d?.63:l?.52:.14,.18*c(u)]),n("head",()=>[l?-.32:-.18]);for(const u of[-1,1]){const p=u===1?"L":"R";n("upperArm"+p,v=>[l?-.79+.31*u*c(v):.14+.91*u*c(v),0,l?u*.07:-u*.22]),n("lowerArm"+p,v=>[l?-.47:-1.15+.26*u*c(v)]),n("upperLeg"+p,v=>[d?-1.42-.14*u*c(v):l?-1.22-.32*u*c(v):-.34-.95*u*c(v)]),n("lowerLeg"+p,v=>[l?2.05+(f?0:.23*u*Math.cos(v)):.29+1.19*Math.max(0,u*Math.cos(v))]),n("foot"+p,v=>[l?-.94:.11+.34*u*c(v)])}}const b=new ms(e,o,r);return(l||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&Pt(i,b,t,s),b}function Pt(i,e,t,s=!1){const o=i.getObjectByProperty("isSkinnedMesh",!0),a=o.geometry.attributes.position,r=[];for(let g=0;g<a.count;g++)a.getY(g)<.09&&r.push(g);const n=new st(i),h=new D;n.clipAction(e).play();const l=s&&ee(e.name)?80:32,f=Array.from({length:l+1},(g,b)=>e.duration*b/l),d=f.flatMap((g,b)=>{n.setTime(g),i.updateMatrixWorld(!0);let c=1/0;for(const v of r)c=Math.min(c,o.getVertexPosition(v,h).y);const u=e.name==="sprint"?.055:e.name==="run"?.025:0,p=s&&ee(e.name)?-(.25+ze[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-c+u*Math.sin(2*Math.PI*b/l+p)**2,0]});n.stopAllAction(),n.uncacheRoot(i),i.updateMatrixWorld(!0),e.tracks.push(new gs(i.getObjectByName("hips").uuid+".position",f,d))}const vo={standingHeight:1.6},{height:yo,crouchHeight:xo,radius:vt}=Gs,Dt=i=>new Os.Capsule(i/2-vt,vt);Dt(yo);Dt(xo);function wo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:a}=e.skeleton,r=i.getObjectByName("hips").position.y/.266,n=.7,h=1.175,l=n+(.48-.266)*(h-n)/.303,f=p=>a[o.getX(p)>.5?s.getX(p):s.getY(p)].name;let d=0;for(let p=0;p<t.count;p++)f(p)==="head"&&(d=Math.max(d,t.getY(p)/r));const g=(vo.standingHeight-h)/(d-.569),b=new D;function c(p,v){const{x:m,y:x,z:k}=p.divideScalar(r);if(v==="head")return p.set(g*m,h+(x-.569)*g,g*k);const M=/Arm|hand/.test(v)?l+(x-.48)*2.42:x>=.266?n+(x-.266)*(h-n)/.303:x<=.09?(x-.001)*1.56:.089*1.56+(x-.09)*(n-.089*1.56)/.176;return p.set(1.36*m,M,1.39*k)}for(let p=0;p<t.count;p++){const v=a[s.getY(p)];if(v.name.startsWith("lowerLeg")&&t.getY(p)>r*.127){const m=a.findIndex(k=>k.name==="upperLeg"+v.name.slice(-1)),x=L.smoothstep(t.getY(p)/r,.127,.157);s.setX(p,m),o.setXY(p,x,1-x)}c(b.fromBufferAttribute(t,p),f(p)),t.setXYZ(p,b.x,b.y,b.z)}t.needsUpdate=!0;const u=a.map(p=>c(p.getWorldPosition(new D),p.name));for(const[p,v]of a.entries())v.position.copy(v.parent.worldToLocal(u[p])),v.updateWorldMatrix(!1,!1);return i.updateMatrixWorld(!0),i.traverse(p=>{p instanceof Ct&&(p.skeleton.calculateInverses(),p.geometry.computeBoundingSphere(),p.geometry.computeBoundingBox())}),n}function bo(i){const e=new he(0),t=new he(0),s=[],o=new Ie({vertexColors:!0,roughness:.78});i.traverse(c=>{c instanceof Ct&&(c.material=o,c.visible=c.name!=="Distance",c.castShadow=c.receiveShadow=!0,c.boundingSphere=new Rt(new D(0,.8,0),1.42),s.push(c))});const a=s.find(c=>c.name!=="Distance"),r=a.geometry,n=r.index,h=s.find(c=>c.name==="Distance").geometry.index;a.onBeforeShadow=()=>{r.index=h},a.onAfterShadow=()=>{r.index=n};const l=r.attributes.position,f=r.attributes.uv;let d=0,g=2;for(let c=0;c<l.count;c++)f.getX(c)===1&&(d=Math.max(d,l.getY(c)),g=Math.min(g,l.getY(c)));o.onBeforeCompile=c=>{Object.assign(c.uniforms,{blink:e,grin:t,eyeHeight:{value:(d+g)/2}}),c.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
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
        #include <opaque_fragment>`)};let b=!1;return{update(c,u,p=0){e.value=1-L.smoothstep(Math.abs(c%4.3-3.8),.025,.103),t.value=u?1:0,b=p>(b?6:7);for(const v of s)v.visible=v.name==="Distance"===b,v.castShadow=v.visible&&p<12}}}function ko(i){i.customProgramCacheKey=()=>"pocket-pier-surface-1",i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function Mo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&ko(t),e.boundingSphere=new Rt(new D(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,a=e.morphTargetInfluences;return{update(r,n){a[s]=1-L.smoothstep(Math.abs(r%4.3-3.8),.025,.103),a[o]=n?1:0}}}function un(i,e,t,s=!1){const o=i.scene,a=new qt,r=!!o.getObjectByName("CoveGuest"),n=r?o.getObjectByName("hips").position.y:wo(o),h=r?Mo(o):bo(o),l=mo(o),f=ht(o),d=new st(o),g=new Map;function b(y,S){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(y)&&po(o,S),g.set(y,d.clipAction(S))}for(const y of["idle","walk","run","jump"]){if(!e&&(y==="jump"||y==="run"))continue;if(r&&(y==="walk"||y==="jump"||(y==="run"||y==="idle")&&o.getObjectByName("pelvis"))){b(y,He(o,y,n,s));continue}const z=i.animations.find(R=>R.name===y).clone();z.tracks=z.tracks.filter(R=>R.name.endsWith(".quaternion"));for(const R of z.tracks)R.name=o.getObjectByName(R.name.split(".")[0]).uuid+".quaternion";y!=="jump"&&Pt(o,z,n),b(y,z)}for(const y of["sit","lounge","sprint","crouch","crouchWalk"])!e&&y!=="sit"||b(y,He(o,y,n,s));if((!e||r)&&b("receive",He(o,"receive",n)),e){const y=ht(e.scene);for(const S of["swim","treadWater","dive","glide","rise"]){const z=e.animations.find(q=>q.name.toLowerCase()===S.toLowerCase()),R=Ps(y,f,z,S);if(R.tracks=R.tracks.filter(q=>!q.name.endsWith(".position")),s&&S==="treadWater"&&Ue(o,R),b(S,R),S==="swim"){const q=R.clone();q.name="fastSwim";for(const[P,O]of["L","R"].entries())for(const[F,B,N]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const G=q.tracks.find(X=>X.name===o.getObjectByName(F+O).uuid+".quaternion");if(!G)continue;const E=new j,ue=new j,te=new D;te[B]=1,G.times.forEach((X,se)=>{const fe=2*Math.PI*X/q.duration;E.fromArray(G.values,se*4).multiply(ue.setFromAxisAngle(te,N*Math.sin((F==="upperArm"?1:3)*fe+P*Math.PI))).normalize().toArray(G.values,se*4)})}s&&(Ue(o,R),Ue(o,q)),b("fastSwim",q)}}}const c=g.get("jump");c&&(c.setLoop(ys,1).clampWhenFinished=!0);let u,p=0,v=2,m=!1;const x=new Map,k=s?go(o):void 0;let T=0,M=0,w=1;function A(y,S,z,R){const q=ee(S),P=S==="swim"||S==="fastSwim";if(y!==u){x.clear();for(const E of g.values())E.isScheduled()&&x.set(E,E.getEffectiveWeight());const B=(u==null?void 0:u.getClip().name)??"",N=q&&ee(B)||P&&(B==="swim"||B==="fastSwim"),G=N&&u?u.time/u.getClip().duration:0;y.reset().play(),y.time=G*y.getClip().duration,T=0,M=u?N?.13:/swim|water|dive|glide|rise/i.test(S+B)?.31:S==="jump"?.075:.16:0,B==="jump"&&(q||S==="idle")&&(w=0),u=y}const O=q?z/ze[S].pace:S==="crouchWalk"?z/1.44:P?L.clamp(z/2.75,.65,1.64):1;y.timeScale=O;const F=M?L.smoothstep(T+=R,0,M):1;y.setEffectiveWeight(L.lerp(x.get(y)??0,1,F));for(const[B,N]of x)if(B!==y){if(F===1){B.stop();continue}(q&&ee(B.getClip().name)||P&&/swim/i.test(B.getClip().name))&&(B.timeScale=O*B.getClip().duration/y.getClip().duration),B.setEffectiveWeight(N*(1-F))}F===1&&x.clear()}return o.rotation.y=Math.PI,o.position.y=-n,a.add(o),{root:a,hip:n,get waving(){return v>=0&&v<1.6},get footfall(){return m},wave(y=0){(!s||!this.waving)&&(v=-y)},stopWave(){v=2,l.restore()},move(y,S,z,R=0){const q=g.get(y);if(s)A(q,y,S,z);else if(u!==q){for(const B of g.values())B!==u&&B.isScheduled()&&B.stop();if(q.reset().setEffectiveWeight(1).play(),u){const B=/^(walk|run|sprint)$/;(B.test(y)&&B.test(u.getClip().name)||/swim/i.test(y)&&/swim/i.test(u.getClip().name))&&(q.time=u.time/u.getClip().duration*q.getClip().duration),u.crossFadeTo(q,y==="jump"?.1:y==="walk"?.22:.16,!1)}u=q}s||(q.timeScale=y==="fastSwim"?1.56:y==="walk"?L.clamp(S/1.68,.66,1.22):y==="run"?L.clamp(S/3.6,.85,1.35):1),v+=z,l.restore(),k==null||k.restore();const P=q.getClip().duration,O=q.time/P;d.update(z),k&&(w+=z,y==="jump"&&q.time<.112&&k.apply(.18*Math.sin(Math.PI*q.time/.112)**2),(ee(y)||y==="idle")&&w<.22&&k.apply(.22*L.smoothstep(w,0,.052)*(1-L.smoothstep(w,.052,.22))));const F=q.time/P;m=(y==="walk"||y==="run"||y==="sprint"||y==="crouchWalk")&&Math.floor(O*2+.5)!==Math.floor((F<O?F+1:F)*2+.5),this.waving&&l.apply(v),h.update(p+=z,this.waving||y==="lounge",R)},dispose(){d.stopAllAction(),d.uncacheRoot(o),Ds.deepDispose(a)}}}const So=["master","sfx","music","ambient"],To=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],zo="island-resort-3d:audio-settings",yt=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function K(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Ke(i){return i==="master"||i==="sfx"||i==="music"||i==="ambient"}function Ao(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function qo(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function Co(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function ge(i){try{i.disconnect()}catch{}}function xt(i){try{i.stop()}catch{}}class Ro{constructor(e={}){C(this,"storageKey");C(this,"storage");C(this,"contextFactory");C(this,"autoUnlock");C(this,"gestureTarget");C(this,"settings");C(this,"ctx",null);C(this,"buses",null);C(this,"noiseBuffer",null);C(this,"noiseCursor",0);C(this,"stepCursor",0);C(this,"voices",[]);C(this,"gestureHandler",null);C(this,"nativeUnavailable",!1);C(this,"disposed",!1);this.storageKey=e.storageKey??zo,this.storage=e.storage!==void 0?e.storage:Ao(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&qo(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=Co(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!Ke(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)xt(s);for(const s of t.nodes)ge(s)}if(this.voices=[],this.buses){for(const t of So)ge(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return Ke(e)?(this.settings[e]=K(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return Ke(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!To.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=K(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),a=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,a),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1){return this.playSfx("footstep",{surface:e,velocity:t})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...yt},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=K(s.master,t.master)),s.sfx!==void 0&&(t.sfx=K(s.sfx,t.sfx)),s.music!==void 0&&(t.music=K(s.music,t.music)),s.ambient!==void 0&&(t.ambient=K(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=K(e.master,t.master)),e.sfx!==void 0&&(t.sfx=K(e.sfx,t.sfx)),e.music!==void 0&&(t.music=K(e.music,t.music)),e.ambient!==void 0&&(t.ambient=K(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const a of["master","sfx","music","ambient"]){const r=s[a];typeof r=="number"&&Number.isFinite(r)&&(o[a]=K(r,yt[a]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const a=e.createGain();return a.gain.value=o,a.connect(t),a};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],a=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(a,t.currentTime,.015):o.gain.value=a}catch{o.gain.value=a}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=19088743;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const a=this.ctx,r=this.buses;if(!a||!r)return;const n=r[o.bus??"sfx"],h=Math.max(e,a.currentTime),l=Math.max(.015,s),f=Math.max(20,t),d=a.createOscillator();d.type=o.type??"sine",d.frequency.setValueAtTime(f,h),o.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),h+l);const g=a.createGain(),b=Math.max(2e-4,o.gain??.15),c=Math.max(.002,Math.min(o.attack??.006,l*.4));g.gain.setValueAtTime(1e-4,h),g.gain.exponentialRampToValueAtTime(b,h+c),g.gain.exponentialRampToValueAtTime(1e-4,h+l),d.connect(g);const u=[d,g];let p=g;if(o.pan!==void 0&&typeof a.createStereoPanner=="function"){const m=a.createStereoPanner();m.pan.value=Math.max(-1,Math.min(1,o.pan)),g.connect(m),p=m,u.push(m)}p.connect(n);const v=h+l+.02;try{d.start(h),d.stop(v)}catch{for(const m of u)ge(m);return}this.voices.push({sources:[d],nodes:u,stopAt:v+.03})}noise(e,t,s={}){const o=this.ctx,a=this.buses;if(!o||!a)return;const r=a[s.bus??"sfx"],n=this.getNoiseBuffer();if(!n)return;const h=Math.max(e,o.currentTime),l=Math.max(.01,t),f=o.createBufferSource();f.buffer=n,f.loop=!1,f.playbackRate&&(f.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const d=o.createBiquadFilter();d.type=s.filter??"lowpass",d.frequency.setValueAtTime(Math.max(40,s.freq??1200),h),s.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),h+l),d.Q&&(d.Q.value=s.q??.8);const g=o.createGain(),b=Math.max(2e-4,s.gain??.15),c=Math.max(.001,Math.min(s.attack??.004,l*.5));g.gain.setValueAtTime(1e-4,h),g.gain.exponentialRampToValueAtTime(b,h+c),g.gain.exponentialRampToValueAtTime(1e-4,h+l),f.connect(d),d.connect(g);const u=[f,d,g];let p=g;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const M=o.createStereoPanner();M.pan.value=Math.max(-1,Math.min(1,s.pan)),g.connect(M),p=M,u.push(M)}p.connect(r);const v=s.playbackRate??1,m=n.length/n.sampleRate,x=Math.max(0,m-l*v-.02),k=x>.02?this.noiseCursor*.317%x:0;this.noiseCursor=(this.noiseCursor+1)%89;const T=h+l+.02;try{f.start(h,k),f.stop(T)}catch{for(const M of u)ge(M);return}this.voices.push({sources:[f],nodes:u,stopAt:T+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o){const a={bus:"sfx"};switch(e){case"uiClick":{this.tone(o,980,.06,{...a,type:"triangle",endFreq:720,gain:.16*s}),this.noise(o,.02,{...a,filter:"highpass",freq:2800,gain:.05*s});break}case"uiConfirm":{this.tone(o,784,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.065,1046.5,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.13,1318.5,.14,{...a,type:"triangle",gain:.14*s}),this.noise(o+.13,.16,{...a,filter:"highpass",freq:4200,gain:.03*s});break}case"footstep":{const r=this.stepCursor++,n=.9+this.variation(r+1.67)*.21,h=.82+this.variation(r+4.31)*.36,l=r%2?.065:-.065;s*=.88+.17*this.variation(r+2.17);const f=o+.037*h;switch(t??"sand"){case"grass":{this.noise(o,.11*h,{...a,pan:l,filter:"lowpass",freq:895*n,endFreq:415,gain:.119*s,attack:.016,playbackRate:n}),this.tone(o,126*n,.074,{...a,pan:l,endFreq:83,gain:.037*s,attack:.011}),this.noise(f,.136*h,{...a,pan:l,filter:"bandpass",freq:2770*n,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:n});break}case"wood":{this.tone(o,152*n,.196*h,{...a,pan:l,endFreq:105*n,gain:.101*s,attack:.009}),this.tone(o+.005,347*n,.093,{...a,pan:l,endFreq:283*n,gain:.042*s}),this.noise(o,.094*h,{...a,pan:l,filter:"bandpass",freq:893*n,q:1.24,gain:.096*s,playbackRate:n}),this.noise(f,.104,{...a,pan:l,filter:"lowpass",freq:570*n,gain:.084*s,playbackRate:n});break}case"stone":{this.noise(o,.062*h,{...a,pan:l,filter:"bandpass",freq:2610*n,q:.72,gain:.137*s,attack:.003,playbackRate:n}),this.tone(o,237*n,.068,{...a,pan:l,endFreq:121*n,gain:.079*s,attack:.004}),this.noise(f,.076*h,{...a,pan:l,filter:"bandpass",freq:1360*n,endFreq:630,q:.63,gain:.075*s,playbackRate:n});break}case"shallow_water":{this.noise(o,.22*h,{...a,pan:l,filter:"bandpass",freq:570*n,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:n}),this.noise(f,.16*h,{...a,pan:l,filter:"lowpass",freq:3940*n,endFreq:950,gain:.097*s,attack:.031,playbackRate:n}),this.tone(o+.083,422*n,.102,{...a,pan:l,endFreq:752*n,gain:.028*s});break}case"deep_water":{this.noise(o,.26*h,{...a,pan:l,filter:"lowpass",freq:520*n,endFreq:380,gain:.18*s,attack:.03,playbackRate:n}),this.tone(o,180*n,.16,{...a,pan:l,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.203*h,{...a,pan:l,filter:"lowpass",freq:1380*n,endFreq:314,q:.59,gain:.18*s,attack:.027*h,playbackRate:n});break}}break}case"jump":{this.tone(o,300,.18,{...a,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...a,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const r=.82+.32*this.variation(this.noiseCursor+.123);this.noise(o,.49,{...a,filter:"lowpass",freq:3220*r,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:r}),this.noise(o+.046,.33,{...a,filter:"bandpass",freq:2340*r,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(o,216*r,.23,{...a,endFreq:79,gain:.085*s});for(let n=0;n<3;n++){const h=this.variation(this.noiseCursor+n);this.tone(o+.1+n*.071+h*.05,(320+410*h)*r,.087,{...a,pan:h-.5,endFreq:635+620*h,gain:.038*s})}break}case"golfHit":{this.noise(o,.02,{...a,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...a,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...a,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...a,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...a,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...a,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...a,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...a,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const r=[1046.5,1318.5,1568,2093];for(let n=0;n<r.length;n+=1)this.tone(o+n*.055,r[n],.11,{...a,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...a,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...a,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...a,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...a,type:"sine",gain:.08*s});break}case"victory":{const r=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[n,h,l]of r)this.tone(o+n,h,l,{...a,type:"triangle",gain:.16*s}),this.tone(o+n,h/2,l,{...a,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...a,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...a,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...a,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...a,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...a,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...a,type:"sine",gain:.05*s}),this.noise(o,.2,{...a,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)xt(r);for(const r of a.nodes)ge(r)}else this.voices[s]=a,s+=1}this.voices.length=s}}const ve=4,ie=16,re=4,Fe=ie*re,Bo=.2,Lo=30,_o=64,wt=.75,Fo=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function Po(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ye(i){return 440*2**((i-69)/12)}function bt(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Pe(i,e){const t=Po(i.seed),s=i.scale,o=[];let a=0,r=Math.floor(t()*s.length);for(;a<e;){if(t()<i.density){let n=r+(Math.floor(t()*5)-2);t()<.18&&(n=Math.floor(t()*s.length)),n=Math.max(0,Math.min(s.length-1,n)),r=n;const h=i.minLength+Math.floor(t()*(i.maxLength-i.minLength+1)),l=Math.min(h,e-a),f=.55+t()*.35;o.push({step:a,midi:s[n],length:l,velocity:f})}a+=i.grid}return o}function xe(i,e){const t=i.barsPerLoop*i.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(a=>Object.freeze({step:a.step,midi:a.midi,length:a.length,velocity:a.velocity}));for(const a of o){const r=(a.step%t+t)%t;s[r].push(a)}return Object.freeze({...i,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(a=>Object.freeze(a)))})}function Do(i){return Object.freeze([...i])}const Go=Do([xe({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:re,stepsPerBar:ie,stepsPerBeat:ve,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},Pe({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},Fe)),xe({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:re,stepsPerBar:ie,stepsPerBeat:ve,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},Pe({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},Fe)),xe({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:re,stepsPerBar:ie,stepsPerBeat:ve,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},Pe({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},Fe)),xe({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:re,stepsPerBar:ie,stepsPerBeat:ve,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},Pe({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},Fe)),xe({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:re,stepsPerBar:ie,stepsPerBeat:ve,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Fo,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),W=Go;Object.freeze(W.map(i=>i.id));function Qe(i){return{id:i.id,title:i.title,tagline:i.tagline,genre:i.genre,bpm:i.bpm,key:i.key,accent:i.accent,bus:i.bus}}function Ze(i){return W.findIndex(e=>e.id===i)}function Oo(){return W.map(Qe)}function Z(i){try{i.disconnect()}catch{}}function Ye(i){try{i.stop()}catch{}}function Io(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const jo=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class Vo{constructor(e={}){C(this,"host");C(this,"contextFactory");C(this,"autoTick");C(this,"ctx",null);C(this,"ownsContext",!1);C(this,"noiseBuffer",null);C(this,"noiseBufferContext",null);C(this,"noiseCursor",0);C(this,"stationIndex",0);C(this,"playing",!1);C(this,"volume");C(this,"sessionGain",null);C(this,"sessionBus",null);C(this,"delaySend",null);C(this,"delayNodes",[]);C(this,"oceanNodes",[]);C(this,"oceanSources",[]);C(this,"voices",[]);C(this,"stepIndex",0);C(this,"nextStepTime",0);C(this,"timer",null);C(this,"listeners",new Set);C(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=bt(e.volume??wt,wt),e.initialStation){const t=Ze(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return Oo()}getStation(){return Qe(W[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=Ze(e);if(t>=0)return W[t]}return W[this.stationIndex]}getNowPlaying(){const e=W[this.stationIndex];return{...Qe(e),index:this.stationIndex,stationCount:W.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=Ze(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%W.length;this.setStation(W[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+W.length)%W.length;this.setStation(W[e].id)}return this.getNowPlaying()}setVolume(e){const t=bt(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=W[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let a=0;for(;this.nextStepTime<s+Bo&&a<_o;){const r=this.stepIndex%t.loopSteps;let n=this.nextStepTime;t.voice.swing>0&&r%2===1&&(n+=o*t.voice.swing),this.scheduleStep(t,r,Math.max(n,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,a+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Io(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),Lo))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=W[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const a=t.voice.delay;if(a){const r=e.createDelay(Math.max(1,a.time*4));r.delayTime.value=a.time;const n=e.createGain();n.gain.value=a.feedback;const h=e.createGain();h.gain.value=a.mix,r.connect(n),n.connect(r),r.connect(s),h.connect(r),this.delaySend=h,this.delayNodes=[r,n,h]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)Z(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(Z(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)Ye(t);for(const t of e.nodes)Z(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)Ye(r);for(const r of a.nodes)Z(r)}else this.voices[s]=a,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=625341585;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const a of jo){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const n=e.createBiquadFilter();n.type=a.type,n.frequency.value=a.freq,n.Q.value=a.q;const h=e.createGain();h.gain.value=a.base;const l=e.createOscillator();l.type="sine",l.frequency.value=a.lfoRate;const f=e.createGain();f.gain.value=a.lfoDepth,l.connect(f),f.connect(h.gain),r.connect(n),n.connect(h),h.connect(t);try{r.start(o,a.offset),l.start(o)}catch{}this.oceanSources.push(r,l),this.oceanNodes.push(r,n,h,l,f)}}stopOceanBed(){for(const e of this.oceanSources)Ye(e);for(const e of this.oceanNodes)Z(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const a=e.voice,r=e.stepsPerBar,n=t%r,h=e.chords.length,l=h>0?Math.floor(t/r)%h:0,f=e.chords[l]??[];e.drums.kick.includes(n)&&this.kick(s,a.kickGain),e.drums.snare.includes(n)&&this.snare(s,a.snareGain),e.drums.hat.includes(n)&&this.hat(s,a.hatGain),e.drums.shaker.includes(n)&&this.shaker(s,a.hatGain*.9),e.drums.rim.includes(n)&&this.rim(s,a.snareGain*.8),e.drums.tom.includes(n)&&this.tom(s,a.kickGain*.7);const d=e.bassRoots[l]??(f.length>0?f[0]:null);if(d!==null&&e.bassSteps.includes(n)){const b=e.bassFifthSteps.includes(n),c=d+a.bassOctaveShift+(b?7:0);this.bassTone(s,ye(c),Math.min(o*1.8,.5),a)}f.length>0&&e.compSteps.includes(n)&&this.compChord(f,s,n,a);const g=e.melodyByStep[t];if(g)for(const b of g){const c=b.length*o,u=Math.min(1.4,Math.max(a.leadDuration,c*.92));this.leadTone(s,ye(b.midi),u,b.velocity,a)}a.crackle&&(t*7+l)%5===0&&this.crackle(s)}tone(e,t,s,o,a,r={}){const n=this.ctx,h=this.sessionGain;if(!n||!h||a<=0)return;const l=Math.max(e,n.currentTime),f=Math.max(.03,s),d=n.createOscillator();d.type=o,d.frequency.setValueAtTime(Math.max(20,t),l),r.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),l+f);const g=[d],b=[d],c=n.createGain(),u=Math.max(2e-4,a),p=Math.max(.003,Math.min(r.attack??.01,f*.4));if(c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(u,l+p),c.gain.exponentialRampToValueAtTime(1e-4,l+f),r.filterFreq!==void 0){const m=n.createBiquadFilter();m.type="lowpass",m.frequency.setValueAtTime(r.filterFreq,l),m.Q.value=.6,d.connect(m),m.connect(c),g.push(m)}else d.connect(c);if(c.connect(h),r.sendToDelay&&this.delaySend&&c.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const m=n.createOscillator();m.type="sine",m.frequency.value=5.4;const x=n.createGain();x.gain.value=r.vibratoCents,m.connect(x),x.connect(d.detune);try{m.start(l+.04),m.stop(l+f+.02)}catch{}g.push(m,x),b.push(m)}g.push(c);const v=l+f+.02;try{d.start(l),d.stop(v)}catch{for(const m of g)Z(m);return}this.voices.push({sources:b,nodes:g,stopAt:v+.05})}noiseBurst(e,t,s,o,a,r,n){const h=this.ctx,l=this.sessionGain;if(!h||!l||s<=0)return;const f=this.getNoiseBuffer(h);if(!f)return;const d=Math.max(e,h.currentTime),g=Math.max(.01,t),b=h.createBufferSource();b.buffer=f,b.loop=!1;const c=h.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(a,d),c.Q.value=r;const u=h.createGain(),p=Math.max(2e-4,s),v=Math.max(.001,Math.min(n,g*.4));u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(p,d+v),u.gain.exponentialRampToValueAtTime(1e-4,d+g),b.connect(c),c.connect(u),u.connect(l);const m=f.length/f.sampleRate,x=Math.max(0,m-g-.02),k=x>.02?this.noiseCursor*.293%x:0;this.noiseCursor=(this.noiseCursor+1)%83;const T=d+g+.02;try{b.start(d,k),b.stop(T)}catch{for(const M of[b,c,u])Z(M);return}this.voices.push({sources:[b],nodes:[b,c,u],stopAt:T+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const a=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,a),r.frequency.exponentialRampToValueAtTime(46,a+.11);const n=s.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),a+.004),n.gain.exponentialRampToValueAtTime(1e-4,a+.2),r.connect(n),n.connect(o);const h=a+.22;try{r.start(a),r.stop(h)}catch{Z(r),Z(n);return}this.voices.push({sources:[r],nodes:[r,n],stopAt:h+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,a){this.tone(e,t,s,a.leadWave,a.leadGain*o,{attack:a.leadAttack,vibratoCents:a.leadVibrato,sendToDelay:!0,filterFreq:a.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,ye(r),o.compDuration,o);return}if(o.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,ye(e[r]),o.compDuration,o);return}const a=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*a,ye(e[r]),o.compDuration,o)}}const{smoothstep:J}=L,{random:ce,hypot:ot,sin:De}=Math,I=(i,e)=>i+ce()*(e-i),Me=(i,e)=>ot(i.x-e.x,i.z-e.z);function $e(i,e,t,s){const o=e-i.x,a=t-i.z;return s?.68*(s[0]*o+s[2]*a)/Math.max(3,ot(o,a)):0}function No(i,e){const t=i.createGain();t.connect(e);const s=i.createBuffer(1,i.sampleRate*4,i.sampleRate),o=s.getChannelData(0);for(let m=0;m<o.length;m++)o[m]=ce()*2-1;function a(m,x){const k=i.createBufferSource(),T=i.createBiquadFilter(),M=i.createGain(),w=i.createStereoPanner();k.buffer=s,k.loop=!0,k.playbackRate.value=x,T.type="lowpass",T.frequency.value=m,M.gain.value=0,k.connect(T).connect(M).connect(w).connect(t),k.start(0,ce()*3);let A=0,y=0;return{level(S,z=0){(Math.abs(S-A)>.001||S===0&&A!==0)&&(M.gain.setTargetAtTime(S,i.currentTime,.18),A=S),S&&Math.abs(y-z)>.025&&(w.pan.setTargetAtTime(z,i.currentTime,.09),y=z)},dispose(){k.stop(),k.disconnect(),T.disconnect(),M.disconnect(),w.disconnect()}}}const r=a(640,1),n=a(360,.817),h=a(2850,1.139),l=new Set;function f(m,x,k,T,M,w,A){const y=i.createGain(),S=i.createStereoPanner();S.pan.value=k,y.gain.setValueAtTime(0,T),y.gain.linearRampToValueAtTime(w,T+A),y.gain.exponentialRampToValueAtTime(1e-5,T+M),x.connect(y).connect(S).connect(t),l.add(m),m.onended=()=>{l.delete(m),m.disconnect(),x!==m&&x.disconnect(),y.disconnect(),S.disconnect()},"buffer"in m?m.start(T,ce()*3):m.start(T),m.stop(T+M+.005)}let d=0,g=i.currentTime+I(.55,1.7),b=-10,c=!1,u=!1;function p(m,x){const k=i.currentTime;if(!m||k<d)return;d=k+I(.09,.55);const T=ce()<.33?3:1;for(let M=0;M<T;M++){const w=i.createBufferSource(),A=i.createBiquadFilter();w.buffer=s,w.playbackRate.value=I(.78,1.24),A.type="bandpass",A.frequency.value=I(790,3900),A.Q.value=I(.65,1.76),w.connect(A),f(w,A,x+I(-.11,.11),k+M*I(.026,.078),I(.038,.19),m*I(.073,.31)/(1+M),.002)}}function v(m,x,k){const T=i.currentTime;let M=25,w=0,A=0;for(const F of x.gulls){const B=ot(F[0]-m.x,F[1]-m.z);B<M&&(M=B,w=F[0],A=F[1])}const y=M<4.8&&!c;if(c=M<4.8,!k||!y&&T<g)return;const S=M<24;if(T-b<1.2)return;b=T,g=T+(S?I(5,12):I(6,15));const z=S?$e(m,w,A,x.right):I(-.64,.64),R=S?I(765,1075):I(1760,2730),q=k*(S?.047*(1-J(M,4,25)):.024),P=S?ce()<.52?2:1:Math.floor(I(2,5));let O=T;for(let F=0;F<P;F++){const B=i.createOscillator(),N=R*I(.87,1.13),G=S?I(.32,.49):I(.1,.18);B.type=S?"triangle":"sine",B.frequency.setValueAtTime(N,O),B.frequency.exponentialRampToValueAtTime(N*I(1.16,1.43),O+G*.18),B.frequency.exponentialRampToValueAtTime(N*(S?.61:.83),O+G*.78),f(B,B,z,O,G,q*I(.72,1),G*.19),O+=G*I(.76,1.35)}}return{update(m,x,k,T,M){u&&(t.gain.setTargetAtTime(1,i.currentTime,.12),u=!1);const w=M!=null&&M.under?.09:1,A=1-J(x.y,.5,6);r.level(A*(.132+.044*De(m*.88)+.027*Math.cos(m*1.44))*(M!=null&&M.under?.37:1));const y=M&&Me(x,M.camp)<Me(x,k)?M.camp:k,S=T?w*(1-J(Me(x,y),2,14)):0,z=$e(x,y.x,y.z,M==null?void 0:M.right);if(n.level(S*(.105+.021*De(m*4.34)+.025*De(m*1.79)),z),p(S,z),M){const R=M.falls;h.level(w*(1-J(Me(x,R),4,36))*(.159+.013*De(m*1.08)),$e(x,R.x,R.z,M.right)),v(x,M,M.under?0:(1-J(M.night,1,1.88))*(1-J(M.rain,.05,.83)))}},hush(){u||(n.level(0),r.level(0),h.level(0),t.gain.setTargetAtTime(0,i.currentTime,.032),u=!0)},dispose(){for(const m of l)m.stop();n.dispose(),r.dispose(),h.dispose(),t.disconnect()}}}class Wo{constructor(){C(this,"wet",0);C(this,"cooldown",0);C(this,"stroke",.52)}step(e,t,s,o){this.cooldown=Math.max(0,this.cooldown-e);const a=t>this.wet;if(this.wet=t,a&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||o){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=L.clamp(1.96/s,.36,.73),"stroke"}}class fn{constructor(e=Is){C(this,"audio",new Ro);C(this,"radio",new Vo({audio:this.audio,volume:.42}));C(this,"bed");C(this,"stride",0);C(this,"water",new Wo);C(this,"quiet",!1);this.fire=e}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,o,a,r,n,h,l){const f=this.audio.getContext(),d=this.audio.getBus("ambient");if(this.quiet||!f||!d)return;const g=l==="inside";if(g?this.hush():(this.bed??(this.bed=No(f,d)),this.bed.update(t,s,this.fire,r,l)),this.radio.isPlaying()&&Me(s,this.fire)>10&&this.radio.pause(),e<=0)return;const b=a?"wood":n??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),c=g||l&&!l.water?0:b==="deep_water"?2:b==="shallow_water"?1:0,u=this.water.step(e,c,o,!g&&!!(l!=null&&l.under));if((u==="plunge"||u==="wade")&&this.audio.splash(u==="plunge"?.86:.45),u==="stroke"&&this.audio.footstep("shallow_water",I(.31,.45)),o<.25||c===2||!g&&!l&&s.y<-.34){this.stride=0;return}h===void 0&&(this.stride+=o*e),(h??this.stride>(o>4?1.45:1.03))&&(this.stride=0,u||this.audio.footstep(b,I(.31,.39)+.13*J(o,1,6)))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function pn(i){const[e,t,s,o]=await Promise.all([be("sand",!0),be("meadow",!0),be("sandNR"),be("meadowNR")]),a=new Ie({roughness:.81}),r=new he(0);return a.onBeforeCompile=n=>{n.uniforms.rainfall=r,Object.assign(n.uniforms,i,{beach:{value:e},meadow:{value:t},dune:{value:s},blade:{value:o}}),n.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),n.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall;
      ${_t}
    `+n.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${Js}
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
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film));`).replace("#include <opaque_fragment>",eo)},{material:a,rainfall:r,dispose(){for(const n of[e,t,s,o])n.dispose()}}}function dn(i,e=!1){const t=new Ie({vertexColors:!0,side:tt});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=i,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{an as I,tn as R,fn as S,en as a,lo as b,pn as c,io as d,Vs as e,Jo as f,on as g,nn as h,hn as i,rn as j,pt as k,sn as l,un as m,Ge as n,cn as o,dn as p,ln as r,Xe as s};
