var Vt=Object.defineProperty;var jt=(i,e,t)=>e in i?Vt(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var C=(i,e,t)=>jt(i,typeof e!="symbol"?e+"":e,t);import{M as et,cq as j,g as I,cJ as _,d0 as he,cs as Nt,C as tt,cA as je,d1 as Wt,D as st,f as Et,ct as Ut,I as kt,S as Ht,d2 as ue,aA as Mt,a8 as rt,al as ct,cH as St,a6 as Ve,aW as Kt,cE as Zt,V as ze,G as Qt,aa as Ae,cX as Xt,B as Yt,co as $t,d3 as Jt,d4 as lt,d5 as es,ax as Tt,bc as ts,K as zt,b as Fe,ag as ss,H as We,ak as os,an as ns,cB as as,L as At,as as is,d6 as rs,d7 as cs,b0 as ls,a7 as ke,bX as hs,aB as us,cI as qt,cp as fs,cF as ds,cb as ps,cL as ms,d8 as ot,cP as gs,cR as vs,d9 as ys,cD as Rt,cU as Ct}from"./three-core-Csf-3qCW.js";import{G as xs,E as ws,R as bs,U as ks,O as Ms}from"./three-addons-DfpSATJE.js";import{h as Ss,g as Ts,_ as zs,a as As,b as qs,c as Rs,d as Cs,e as Bs,f as Ls,i as _s,u as Fs,j as ht,r as Ps}from"./activities-rupRWY5V.js";import"./three-renderer-COcJxUj_.js";import{V as Ds}from"./island-libraries-C_l_DVa4.js";/* empty css              */import{d as Gs}from"./island-data-Btg-3vwI.js";import{O as Os}from"./rapier-BUx94i7T.js";const Is={x:216,y:3.7,z:140},Vs=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(i=>({...i,y:Ss(i.x,i.z)+.067}));function en(i,e){const t=i.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),a=.28*Math.sin(4*s),r=i.x+(2.503-o)*Math.cos(t)-a*Math.sin(t),n=i.z-(2.503-o)*Math.sin(t)-a*Math.cos(t);return{x:r,z:n,y:i.y+1.67-1.8,yaw:t}}function js(i,e,t,s=Vs[i]){const o=.098*Math.sin(1.53*e+i*2.7)+.022*Math.sin(.91*e+i),a=Math.sin(o),r=Math.cos(o),n=Math.sin(s.yaw),u=Math.cos(s.yaw);return t.set(u,n*a,n*r,s.x-n*a*1.67,0,r,-a,s.y+1.67*(1-r),-n,u*a,u*r,s.z-u*a*1.67,0,0,0,1)}const ut={camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function tn(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}const{sin:Ee,cos:ft,PI:$}=Math,dt=65*$/180,Ns=.11,Ws=i=>_.smoothstep(i,0,1);class sn{constructor(e,t=new Map,s){C(this,"stops",[]);C(this,"active");C(this,"amount",0);C(this,"exiting",!1);C(this,"yaw",0);C(this,"pitch",0);C(this,"zoom",28);C(this,"requestedZoom",28);C(this,"frame",new et);C(this,"rotation",new j);C(this,"target",new I);C(this,"focus",new I);this.occupants=t,this.slings=s;for(const o of e)for(const a of Object.keys(ut)){const[r,n]=ut[a];o.id.startsWith(r)&&this.stops.push({slot:o,place:a,prompt:n})}}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:a}=o,[r,n,u]=a.position,l=Math.hypot(e.x-r,e.z-u);l<s&&Math.abs(n-e.y-(a.kind==="view"?0:.45))<.64&&!this.occupants.has(a.id)&&(t=o,s=l)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);t&&(this.active=t,this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28)}clear(){this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){this.active&&(this.zoom=_.damp(this.zoom,this.requestedZoom,8,e),this.amount=_.clamp(this.amount+e*(this.exiting?-1.59:1.28),0,1),this.exiting&&this.amount===0&&this.clear())}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?_.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const a=this.seatPitch();this.pitch=s?_.clamp(this.pitch-t*o,-.65,.61):_.clamp(this.pitch-t,-dt-a,dt-a)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=_.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var k;if(!this.active)return 0;const{place:o,slot:a}=this.active,[r,n,u]=a.position,l=a.yaw,f=Ws(this.amount),m=o==="telescope",v=o==="hammock"&&a.id.startsWith("grove.rest.sling"),x=this.focus.set(r,n+.43,u),c=e.getObjectByName("Anchor_Seat"),h=c?0:.061,p=this.target.set(r+h*Ee(l),n-((c==null?void 0:c.position.y)??-Ns),u+h*ft(l)),g=this.rotation;if(v){const M=Number(a.id.slice(-1));js(M,s,this.frame,(k=this.slings)==null?void 0:k[M]);const y=this.slings?n-this.slings[M].y:.47;p.set(-.39,y+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new j().setFromEuler(new he(.89,-$/2,0,"YXZ"))),x.set(-.27,y+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(p.y=n+.117,g.setFromEuler(new he(.74,l+$,0,"YXZ"))):m||g.setFromAxisAngle(Nt.DEFAULT_UP,l+$);m||(e.position.lerp(p,f),e.position.y+=.091*Math.sin(f*$),e.quaternion.slerp(g,f));const w=!!this.slings&&!!c,b=l+this.yaw+(w?v?$/2:$:m?$:v?.24:o==="fire"?.685:o==="bar"?-1.66:.86),A=this.pitch+this.seatPitch();if(g.setFromEuler(new he(A,b,0,"YXZ")),m)p.set(r+2.08*Ee(l),n+1.65,u+2.08*ft(l)),e.visible=!1,t.fov=_.lerp(t.fov,this.zoom,f);else{const M=v?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,y=x.y-n+.32,z=A>0?Math.min(M,y/Ee(A)):M;p.set(0,0,z).applyQuaternion(g).add(x),e.visible=!0}return m||(t.fov=_.lerp(t.fov,v?46:42,f)),t.position.lerp(p,f),m&&(t.position.y+=1.24*f*Math.sin($*f)),t.quaternion.slerp(g,f),m?f:0}}const me=(i,e,t)=>{const s=Math.min(1,Math.max(0,(t-i)/(e-i)));return s*s*(3-2*s)},{sin:J,cos:Pe,exp:pt}=Math;function Es(i){return 18-.019*i*i+2.6*J(i*.151)+1.16*J(.37*i)+.32*J(.93*i)}function Bt(i,e){const t=e-Es(i),s=J(i*.41+e*.31)*Pe(e*.52)+.56*Pe(.62*i+e*.22),o=J(.14*i+.077*e)*Pe(e*.19)+.4*J(.31*i-.09*e),a=pt(-((i-13)**2+(e+5)**2)/140)+.7*pt(-((i+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*me(-9,-50,t)+me(0,-8,t)*(.105*s+.8*o+2.17*a)):.126*t+.055*s*me(0,5,t)+me(4,22,t)*(1.4+.33*s+1.24*o+1.7*J(i*.082)**2)+me(15,64,t)*(3.2*J(i*.129+e*.093)+1.1*Pe(e*.14))}const Lt=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],Us={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function Hs([i,e,t,s]){return{x:e,z:t,r:s*Us[i]}}Lt.map(Hs);const De={x:.22,z:8.88};function Ks(i=Lt[0]){const[,e,t,s,,o]=i;return{x:e+s*(Math.cos(o)*De.x+Math.sin(o)*De.z),z:t+s*(Math.cos(o)*De.z-Math.sin(o)*De.x),r:2.78*s}}function on(){return new xs().loadAsync(Ts)}function nn(i,e,t,s){const o=i.material.clone(),a=t==="Crown",r=t==="Palm",n=a&&(e==="Bush"||e==="Shrub");n&&o.color.setRGB(.54,.66,.94),r&&o.color.multiply(new tt(.83,.88,1.12)),a&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const u=t==="Sedge",l=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),l&&(o.customProgramCacheKey=()=>r?"palm-sway":n?"olive-sway":u?"meadow":a?"canopy-sway":"leaf-sway",o.onBeforeCompile=f=>{f.uniforms.gardenTime=s,f.vertexShader=`uniform float gardenTime;
`+f.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${u?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${u?`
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
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:Zs,min:mt}=Math,Qs=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function Xs(i,e=!1){const t=Qs.map(([o,a,r,n])=>{const u=i(o,a);return{x:o,z:a,r,h:e?mt(n*1.14,-u*.69):n,bottom:u}}).filter(o=>o.h>.1);function s(o,a){let r=i(o,a);if(a>7||a<-50||Math.abs(o)>29)return r;for(const n of t){const u=((o-n.x)**2+(a-n.z)**2)/n.r**2;if(u<1.69){const l=n.bottom+n.h+mt(.62,n.r*.26);r=Zs(r,_.lerp(l,r,_.smoothstep(u,.6,1.69)))}}return r}return{ground:i,reefFloor:s,gardens:t}}Xs(Bt);const Ys=`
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
`,$s=`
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
`;function an(i,e,t){const s=e==="living"?new je({vertexColors:!0,roughness:.71}):new Wt({vertexColors:!0,side:e==="grass"||e==="fish"?st:Et});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=i;const a=e==="grass"?`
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
    `);const r=e==="stone"?$s:e==="living"?Ys:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const Js=Object.assign({"../../assets/cove/paint/cumulus.png":_s,"../../assets/cove/paint/meadow.png":Ls,"../../assets/cove/paint/meadowNR.png":Bs,"../../assets/cove/paint/sand.png":Cs,"../../assets/cove/paint/sandNR.png":Rs,"../../assets/cove/paint/splat.png":qs,"../../assets/cove/paint/teak.png":As,"../../assets/cove/paint/teakNR.png":zs});async function Me(i,e=!1){const t=await new Ut().loadAsync(Js["../../assets/cove/paint/"+i+".png"]);return t.wrapS=t.wrapT=kt,t.anisotropy=4,e&&(t.colorSpace=Ht),t}const _t=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,eo=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,to=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,so={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function oo(i){const e=new DataView(i),t=new Map,s=[],o=[],a=[];for(let r=320;r<i.byteLength;r+=10){const n=e.getUint16(r+4,!0)*2*Math.PI/65535,u=e.getInt16(r+6,!0)*Math.PI/65534;t.set(e.getUint32(r,!0),s.length/3),s.push(Math.cos(u)*Math.sin(n),Math.cos(u)*Math.cos(n),-Math.sin(u)),o.push(e.getInt8(r+8)/16,e.getInt8(r+9)/48)}for(const r of Object.values(so))for(const n of r)for(let u=1;u<n.length;u++)for(const l of[n[u-1],n[u]]){const f=t.get(l);if(f===void 0)throw Error("Missing star "+l);a.push(f)}return{positions:s,light:o,links:a,lookup:t}}function no(i,e){return e.makeRotationFromEuler(new he(Math.PI/10,0,(i+3.1)*Math.PI/12,"XYZ"))}async function ao(i,e,t,s,o=new ue(new ze(0,0,0,0))){const{positions:a,light:r,links:n}=oo(await(await fetch(Fs)).arrayBuffer()),u=new et,l=new Mt,f={rotationSky:{value:u},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},m=`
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
    }`,v=new rt;v.setAttribute("position",new ct(a,3)),v.setAttribute("photometry",new ct(r,2));const x=new rt;x.setAttribute("position",v.attributes.position),x.setAttribute("photometry",v.attributes.photometry),x.setIndex(n);const c={uniforms:f,vertexShader:m,transparent:!0,blending:Kt,depthWrite:!1},h=new St(v,new Ve({...c,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),p=new Zt(x,new Ve({...c,fragmentShader:`
    varying float opacity;
    void main(){gl_FragColor=vec4(.53,.83,1.,opacity*.23);}
  `}));h.name="Island stars",p.name="Constellation guides";for(const b of[h,p])b.frustumCulled=!1,b.renderOrder=-390,i.add(b);let g=!0;function w(b){no(b,u),l.setFromMatrix4(u).transpose(),h.visible=e.phase.value>1.21&&e.below.value===0,p.visible=h.visible&&g}return{skyInverse:l,update:w,toggle(){g=!g},dispose(){i.remove(h,p),v.dispose(),x.dispose(),h.material.dispose(),p.material.dispose()}}}const Ie=6e4,Ue=24*Ie,io=[5+55/60,12,17.75,24];class rn{constructor(e,t=12){this.epoch=e,this.epoch-=t*Ie}hour(e){return((e-this.epoch)%Ue+Ue)%Ue/Ie}skip(e){const t=this.hour(e);this.epoch=e-io.find(s=>s>t)*Ie}}function ro(){const i=new I,e=new I,t=new I,{cos:s,sin:o,PI:a}=Math,r=_.smoothstep;function n(u){const l=Math.abs(u-12),f=r(l,3.5,5.4),m=r(l,5.7,7.8),v=(u-6)*a/12,x=s(v),c=o(v);i.set(.83*x+.35*c,.79*c,(.69+.42*r(-x,0,1))*x*x-.71*c).normalize();const h=(u<12?u+24:u)-19.25,p=_.clamp(h/9.5,-.25,1.25)*a;e.set(.85*s(p)-.42*o(p),.62*o(p),.53-.24*o(p)).normalize();const g=r(l,6.15,7.2);return t.lerpVectors(i,e,g),t.y=Math.max(t.y,.075),t.normalize(),f+m}return{solar:i,lunar:e,key:t,sample:n}}async function cn(i,e,t=!1,s=!1){const o=await Me("cumulus");o.wrapT=Qt;const a=ro(),r=new ue(new ze(0,0,0,0)),n=await ao(i,e,o,a.lunar,r);let u=0;const l=new Ae(new Xt(405,48,24),new Ve({side:Yt,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:n.skyInverse},solar:{value:a.solar},lunar:{value:a.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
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
    }`}));l.frustumCulled=!1,l.renderOrder=-400,i.add(l);const f=new $t,m=new Jt;f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),f.shadow.camera.updateProjectionMatrix(),f.shadow.normalBias=.025,f.shadow.bias=-21e-5,f.shadow.radius=2.65;const v=t?new lt(9227503,46,545):new es(9227503);i.fog=v,i.add(m,f,f.target);function x(y){e.phase.value=y,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][y]).normalize(),t&&y===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&y===1&&e.sunDir.value.set(.83,.24,.52).normalize(),a.solar.copy(e.sunDir.value),a.lunar.copy(e.sunDir.value),f.color.set([16769207,16758133,11193087][y]),f.intensity=[5.61,4.42,.69][y],m.color.set([9614847,11582975,9943039][y]),m.groundColor.set([7695006,8552113,11246536][y]),m.intensity=[1.01,.97,.64][y],s&&y===0&&(m.groundColor.set(14065284),m.intensity=1.28)}const c=(y,z,d)=>[y,z,d].map(q=>new tt(q)),h=c(16769207,16758133,11193087),p=c(9614847,11582975,9943039),g=c(s?14065284:7695006,8552113,11246536),w=c(14276592,16764077,2705027),b=c(162730,162730,410464);function A(y,z){const d=e.phase.value;y.copy(z[0]).lerp(z[1],Math.min(1,d)).lerp(z[2],Math.max(0,d-1))}function k(y,z,d){const q=e.phase.value;return q<=1?_.lerp(y,z,q):_.lerp(z,d,q-1)}function M(y){u=y,e.phase.value=a.sample(y),e.sunDir.value.copy(a.key),A(f.color,h),A(m.color,p),A(m.groundColor,g);const z=_.smoothstep(a.solar.y,-.06,.19),d=_.smoothstep(a.lunar.y,-.05,.18);f.intensity=k(5.61,4.42,.69)*(z+d),m.intensity=k(s?1.28:1.01,.97,.64)}return x(0),{light:x,time:M,sun:f,bounce:m,weather:r.value,get phase(){return e.phase.value},toggleStars:n.toggle,quality(y){var d;f.castShadow=y>0;const z=y===3?3072:y===2?2048:1024;f.shadow.mapSize.width!==z&&((d=f.shadow.map)==null||d.dispose(),f.shadow.map=null,f.shadow.mapSize.set(z,z))},follow(y){if(n.update(u),A(v.color,e.below.value?b:w),v instanceof lt){const d=_.smoothstep(y.position.y,80,380);v.near=e.below.value?0:46+d*2400,v.far=e.below.value?63:k(612,755,534)+d*2400}else v.density=e.below.value?.027:k(.006,.008,.011);const z=f.target.position;if(z.set(Math.round(y.position.x/4)*4,0,Math.round(y.position.z/4)*4-6),t){const d=y.position.y>700,q=d?850:y.position.y>90?145:43,R=f.shadow.camera;R.right!==q&&(Object.assign(R,{left:-q,right:q,top:q,bottom:-q,far:q*5}),R.updateProjectionMatrix()),d?z.set(0,0,0):z.y=Math.round(Math.max(0,y.position.y-5)/4)*4,f.position.copy(z).addScaledVector(e.sunDir.value,q*2.4),f.shadow.normalBias=d?.52:.035;return}f.position.copy(z).addScaledVector(e.sunDir.value,88)},dispose(){n.dispose(),f.shadow.dispose(),o.dispose(),i.remove(l,f,f.target,m),l.geometry.dispose(),l.material.dispose()}}}const co=`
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
}`;function lo(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function a(n,u,l){const f=Math.floor(n),m=Math.floor(u),v=(h,p)=>o[(h&31)+32*(p&31)],x=_.smootherstep(n-f,0,1),c=_.smootherstep(u-m,0,1);return _.lerp(_.lerp(v(f%l,m%l),v((f+1)%l,m%l),x),_.lerp(v(f%l,(m+1)%l),v((f+1)%l,(m+1)%l),x),c)}for(let n=0;n<256*256;n++){const u=n%256/256,l=Math.floor(n/256)/256,f=a(u*8,l*8,8),m=a(l*16,u*16,16),v=a(u*32,l*32,32);let x=9,c=9;const h=u*11,p=l*11;for(let g=Math.floor(p)-1;g<=Math.floor(p)+1;g++)for(let w=Math.floor(h)-1;w<=Math.floor(h)+1;w++){const b=(w+11)%11+32*((g+11)%11),A=Math.hypot(w+.09+.82*o[b]-h,g+.09+.82*o[b+16]-p);A<x?(c=x,x=A):A<c&&(c=A)}s.set([255*(.64*f+.36*v),255*(.67*m+.33*v),255*(.66*f+.34*m),255*Math.min(1,c-x)],n*4)}const r=new Tt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=kt,r.magFilter=zt,r.minFilter=At,r}function ln(i,e){const t=new ue(new ze(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let P=0;P<s.length;P++){const W=-Bt((P%512+.5)*236/512-118,(Math.floor(P/512)+.5)*242/512-144);s[P]=Math.round(255*_.clamp(W/22,0,1))}const o=new Tt(s,Math.sqrt(s.length),Math.sqrt(s.length),ts);o.minFilter=o.magFilter=zt,o.needsUpdate=!0;const a=new Fe(1,1,{type:We,samples:4,depthTexture:new ss(1,1,os)}),r=new ns(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const n=new as({side:st,fog:!1}),u=new Fe(1536,1536,{generateMipmaps:!0,minFilter:At,depthBuffer:!1}),l=new tt(0),f=(e==null?void 0:e.plunge)??Ks(),m=new ke,v=new ke(0,-6),x={value:0},c={value:1},h={value:0},p={value:0};let g;const w=e?new ze(700.5,700.5,1401,1401):new ze(118,144,236,242);let b=!1;const A=new Fe(1,1,{type:We}),k=new is,M=new rs,y=new cs,z=new ke,d=new et,q=new Mt,R=new I,S=new I,T=new ke,B=lo(),F=[new us(new I(0,1,0),0)],D=new Ae(new ls(2,2),new Ve({uniforms:{...i,plaza:p,scoped:x,localReef:c,rangeZ:{value:m},maskCenter:{value:v},wide:{value:+!!e},altitude:h,field:{value:w},contactMap:{value:u.texture},plunge:{value:new I(f.x,f.z,f.r)},bathymetry:{value:o},eye:{value:R},ip:{value:d},rot:{value:q},sceneMap:{value:a.texture},sceneDepth:{value:a.depthTexture},pixel:{value:z},mirror:{value:A.texture},patterns:{value:B},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:co,depthTest:!1,depthWrite:!1}));D.frustumCulled=!1,M.add(D);const{bloom:L,output:N}=ho();let G,V=0,E=0,H=0,ee=!0,oe=0,fe=0;return{weather:t.value,async prewarm(P,W,K){const Z=P.getRenderTarget(),Ce=P.clippingPlanes,de=[];try{P.setRenderTarget(a),de.push(P.compileAsync(W,K)),P.setRenderTarget(A),P.clippingPlanes=F,k.copy(K),e&&k.layers.disable(7);const pe=new qt;W.traverse(Be=>{Be.layers.test(k.layers)&&Be instanceof Ae&&pe.children.push(Be)}),de.push(P.compileAsync(pe,k,W))}finally{P.clippingPlanes=Ce,P.setRenderTarget(Z)}await Promise.all(de)},render(P,W,K,Z,Ce=!1){var at,it;x.value=Number(Ce),P.toneMapping=hs,P.toneMappingExposure=((Z==null?void 0:Z.exposure)??117)/100,L.enabled=(Z==null?void 0:Z.bloom)??!0;const de=P.getRenderTarget();P.getDrawingBufferSize(T);const pe=c.value&&P.capabilities.maxSamples>=4&&T.x>=1440;if(pe){const Le=performance.now(),ie=Le-V;if(V=Le,ie>0&&ie<100&&(H+=ie,++E===90)){const _e=H/E;oe=_e>17.1?oe+1:0,fe=_e<11?fe+1:0,oe>=2&&(ee=!1),fe>=6&&(ee=!0),H=E=0}}const nt=pe&&ee?Math.min(4/3,2560/T.x,1440/T.y):Math.min(1,[1024,1440,1920][(Z==null?void 0:Z.quality)??2]/T.x),ne=Math.max(1,Math.round(T.x*nt)),ae=Math.max(1,Math.round(T.y*nt));if(G||(G=new ws(P,new Fe(ne,ae,{type:We,depthBuffer:!1})),G.setPixelRatio(1),G.addPass(new bs(M,y)),G.addPass(L),G.addPass(N)),(ne!==a.width||ae!==a.height)&&G.setSize(ne,ae),a.setSize(ne,ae),A.setSize(Math.ceil(ne*.45),Math.ceil(ae*.45)),z.set(1/ne,1/ae),P.setRenderTarget(a),P.render(W,K),e&&(g??(g=W.getObjectByName("village Fountain")),p.value=+(!!(g!=null&&g.visible)&&!!((at=g.parent)!=null&&at.visible))),R.copy(K.position),q.setFromMatrix4(K.matrixWorld),d.copy(K.projectionMatrixInverse),m.set(K.near,K.far),h.value=e?_.smoothstep(R.y,220,690):0,e&&(v.set(Math.round(R.x),Math.round(R.z)),r.position.set(v.x,.18,v.y)),!Ce&&!i.below.value&&h.value<.999){k.copy(K),e&&k.layers.disable(7),k.zoom=.83,k.updateProjectionMatrix(),k.position.y*=-1,K.getWorldDirection(S),S.y*=-1,k.lookAt(S.add(k.position));const Le=P.clippingPlanes,ie=P.shadowMap.autoUpdate;if(P.shadowMap.autoUpdate=!1,!b){for(const It of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(it=W.getObjectByName(It))==null||it.traverse(Ne=>{Ne instanceof Ae&&!Ne.userData.submerged&&Ne.layers.enable(8)});b=!0}const _e=W.overrideMaterial,Gt=W.background;W.overrideMaterial=n,W.background=l,P.setRenderTarget(u);try{P.render(W,r)}finally{W.overrideMaterial=_e,W.background=Gt,P.shadowMap.autoUpdate=ie}P.shadowMap.autoUpdate=!1,P.clippingPlanes=F;const te=W.getObjectByName("Coral gardens"),Ot=te==null?void 0:te.visible;te&&(te.visible=!1),P.setRenderTarget(A);try{P.render(W,k)}finally{te&&(te.visible=!!Ot),P.clippingPlanes=Le,P.shadowMap.autoUpdate=ie}}P.setRenderTarget(de),G.render(0)},dispose(){G==null||G.dispose(),L.materialHighPassFilter.dispose(),L.dispose(),N.dispose(),B.dispose(),o.dispose(),a.dispose(),n.dispose(),u.dispose(),A.dispose(),D.material.dispose(),D.geometry.dispose()}}}function ho(){const i=new ks(new ke(1,1),.32,.38,1.09);i.bloomTintColors.forEach((t,s)=>t.setScalar([.57,.42,.21,.084,.022][s]));const e=new Ms;return e.material.fragmentShader=e.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:i,output:e}}function hn(i){const e=new Set;i.traverse(t=>{if(t instanceof fs&&e.add(t),t instanceof Ae||t instanceof St||t instanceof ds){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof ps&&e.add(o)}}}),e.forEach(t=>t.dispose()),i.clear()}const $e=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],Ft="thirdspaces.radio.v1";function uo(i,e,t,s,o,a=Math.random){const r=o.filter(m=>!t.includes(m)),n=r.filter(m=>!s.includes(m)),u=n.length?n:r.length?r:o,l=e==="night"?3:e==="dusk"?2:1,f=u.flatMap(m=>i[m].station===l?[m,m,m,m]:[m]);return f[Math.floor(a()*f.length)]}function fo(i){const e={channel:0,volume:50,paused:!1,last:-1,heard:[],recent:[]},t=s=>Number.isInteger(s)&&!!i[s];try{const s=JSON.parse(localStorage.getItem(Ft)??"{}");Number.isInteger(s.channel)&&$e[s.channel]&&(e.channel=s.channel),Number.isFinite(s.volume)&&(e.volume=Math.round(Math.min(100,Math.max(0,s.volume)))),e.paused=s.paused===!0,t(s.last)&&(e.last=s.last,e.heard=Array.isArray(s.heard)?[...new Set(s.heard.filter(t))]:[s.last],e.recent=Array.isArray(s.recent)?s.recent.filter(t).slice(-3):[s.last])}catch{}return e}function gt(i,e){const t=new Audio,s=i.createMediaElementSource(t),o=i.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0}}function un(i,e,t){const s=e.map((S,T)=>T),o=fo(e),a=new Set;let r=-1,n=0,u,l,f,m,v=!1,x=!1,c=!1,h=!1,p=0,g=0,w=0;function b(){try{localStorage.setItem(Ft,JSON.stringify(o))}catch{}R.onChange()}function A(){clearTimeout(p),p=0}function k(){w=performance.now(),p=window.setTimeout(()=>y(1.6),g)}function M(S=!1){if(!(c||o.paused||x||v||g)&&!(h&&(!S||a.size))){if(!f){const T=i.getContext(),B=i.getBus("music");if(!T||!B)return;f=T.createGain(),f.gain.value=o.volume/100,f.connect(B),u=[gt(T,f),gt(T,f)]}r<0?y(.45):(h||!l||l.media.paused)&&d(.45)}}function y(S){A(),g=0;const T=r<0?o.last:r,B=s.filter(F=>!a.has(F)&&F!==T&&F!==o.last&&(!o.channel||e[F].station===o.channel));if(!B.length){n++,h=!0,R.onChange();return}r=o.channel?B.find(F=>F>T)??B[0]:uo(e,t(),o.heard,o.recent,B),h=!1,b(),d(S)}function z(){if(o.paused||x){n++,v=!1,p&&(g=Math.max(1,g-(performance.now()-w)),A());for(const S of u??[])S.media.pause()}else g?k():(a.clear(),h=!1,M())}function d(S){if(!u||c||o.paused||x)return;const T=++n,B=l,F=(B==null?void 0:B.index)===r&&!B.media.ended&&!B.media.error,D=F?B:u[0]===B?u[1]:u[0],{media:L,gain:N}=D;clearTimeout(D.stop),v=!0,h=!1,!F&&(m!==D||D.index!==r||L.error||L.ended)&&(m=D,L.pause(),L.src=e[r].url,D.index=r),R.onChange(),N.gain.cancelScheduledValues(0),N.gain.value=0;const G=()=>{T===n&&(v=!1,m=void 0,a.add(r),y(.4))};L.onerror=G;let V=!1;L.ontimeupdate=()=>{const E=L.duration-L.currentTime;T!==n||v||V||L.paused||!(E>0&&E<=2.4)||(V=!0,q(N,0,E))},L.onended=()=>{T!==n||v||(n++,g=7e3,k(),R.onChange())},L.play().then(()=>{T===n&&(l=D,m=void 0,v=!1,a.clear(),B&&B!==D&&!B.media.paused&&(q(B.gain,0,S),B.stop=window.setTimeout(()=>B.media.pause(),S*1e3+30)),q(N,1,S),F||(o.last=r,o.recent=[...o.recent.slice(-2),r],o.heard.includes(r)||o.heard.push(r),o.heard.length===e.length&&(o.heard=[])),b())},E=>{T===n&&(E.name==="NotAllowedError"?(v=!1,h=!0,R.onChange()):G())})}function q(S,T,B){const F=S.gain,D=S.context.currentTime,L=F.value;F.cancelScheduledValues(D),F.setValueAtTime(L,D),F.linearRampToValueAtTime(T,D+B)}const R={onChange:()=>{},unlock:M,get channel(){return o.channel},get volume(){return o.volume},get paused(){return o.paused},get needsPlay(){return o.paused||h},get title(){var S;return((S=e[r<0?o.last:r])==null?void 0:S.title)??""},get status(){return o.paused?"Paused":h?"Audio unavailable":g?"Island sounds":v?"Tuning in…":l?o.volume===0?"Muted":"On air":"Ready"},setVolume(S){Number.isFinite(S)&&(o.volume=Math.round(Math.min(100,Math.max(0,S))),f&&f.gain.setTargetAtTime(o.volume/100,f.context.currentTime,.022),b())},channelStep(S){o.channel=(o.channel+(S<0?-1:1)+$e.length)%$e.length,R.next()},next(){a.clear(),y(.65)},toggle(){o.paused=h?!1:!o.paused,z(),b()},suspend(S){x!==S&&(x=S,z())},dispose(){c=!0,n++,A();for(const S of u??[])clearTimeout(S.stop),S.media.onended=S.media.ontimeupdate=S.media.onerror=null,S.media.pause(),S.media.removeAttribute("src"),S.media.load(),S.source.disconnect(),S.gain.disconnect();f==null||f.disconnect()}};return R}const Re={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},se=i=>Object.hasOwn(Re,i);function He(i,e){const t=e.findIndex(m=>m[0]>=i);if(t===0)return e[0][1];const[s,o,a]=e[t-1],[r,n,u]=e[t],l=r-s,f=(i-s)/l;return o+(n-o)*f*f*(3-2*f)+l*f*(1-f)*((1-f)*a-f*u)}function po(i,e,t,s,o){const{period:a,pace:r,stand:n,lean:u,lift:l}=Re[i],f=a*r,m=n*f,v=i==="walk"?.26:i==="run"?.49:.65,x=.25,c=x+n,h=.21+n,p=m+f*.018,g=[[0,0,f],[n,m,f],[n+.045,p,0],[h,p*.84,-.78],[.5,0,-1.64],[1-h,-p*.84,-.78],[1-n-.045,-p,0],[1-n,-m,f],[1,0,f]],w=[[0,v,0],[n,.16,0],[n+.085,.47,3],[.4,l,0],[.64,l*.62,-2.1],[1-n-.035,.115,0],[1-n,.135,1.22],[1,v,0]],b=[[0,0,0],[n*.55,.02,.4],[n,.3,2.5],[n+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-n-.02,-.21,0],[1-n*.5,0,0],[1,0,0]];return A=>{const k=(A/(Math.PI*2)+1-c)%1,M=He(k,w),y=M+o,z=t*Math.sin(y),d=e+t*Math.cos(y),q=Math.asin(He(k,g)/Math.hypot(z,d))-Math.atan2(z,d)-s;return[q-u,M,He(k,b)-q-M]}}function Se(i,e){const t=i.getObjectByName(e),s=t.getWorldQuaternion(new j),o=t.parent.getWorldQuaternion(new j).invert(),a=new j,r=new he(0,0,0,"YXZ");return{bone:t,local(n){return a.copy(o).multiply(n).multiply(s)},rotation(n=0,u=0,l=0){return a.setFromEuler(r.set(n,u,l)).premultiply(o).multiply(s)}}}function mo(i,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",a=t?.71:e.name==="sprint"?.52:.625,r=new j().setFromAxisAngle(new I(0,0,1),-s*a);for(const n of["upperArm","lowerArm"]){const u=i.getObjectByName(n+o),l=e.tracks.find(h=>h.name===u.uuid+".quaternion");if(!l)continue;const f=u.getWorldQuaternion(new j),m=f.clone().invert().multiply(r).multiply(f),v=u.parent.getWorldQuaternion(new j),x=v.clone().invert().multiply(r.clone().invert()).multiply(v),c=new j;for(let h=0;h<l.values.length;h+=4)c.fromArray(l.values,h).multiply(m),n==="lowerArm"&&c.premultiply(x),c.normalize().toArray(l.values,h)}}}function go(i){const e=Se(i,"shoulderR"),t=Se(i,"upperArmR"),s=Se(i,"lowerArmR"),o=new j,a=new j,r=new j,n=i.getObjectByName("CoveGuest"),u=new I(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),l=new j().setFromUnitVectors(u,new I(-.9,.4,.17).normalize()),f=new j().setFromAxisAngle(new I(0,0,1),.38).multiply(l),m=l.clone().invert(),v=new j,x=new I,c=n&&i.getObjectByName("handR")?Se(i,"handR"):void 0,h=new j,p=new j,g=new I(0,0,1),w=new I,b=new I,A=new I;let k=!1;return{restore(){k&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(a),s.bone.quaternion.copy(r),c&&c.bone.quaternion.copy(h),k=!1)},apply(M){o.copy(e.bone.quaternion),a.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const y=_.smoothstep(M,0,.3)*_.smoothstep(1.6-M,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),y),n){if(x.set(-.58+.13*Math.sin(15*M),.79,.22).normalize(),v.setFromUnitVectors(u,x),c){h.copy(c.bone.quaternion),w.crossVectors(g,u).applyQuaternion(v),b.copy(g).projectOnPlane(x).normalize();const z=Math.atan2(A.crossVectors(w,b).dot(x),w.dot(b));v.premultiply(p.setFromAxisAngle(x,z*.65)),c.bone.quaternion.slerp(c.local(p.setFromAxisAngle(u,z*.35)),y)}v.premultiply(m),t.bone.quaternion.slerp(t.local(f),y),s.bone.quaternion.slerp(s.local(v),y)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),y),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*M)),y);k=!0}}}function Ke(i,e){const t=new ot(i);t.clipAction(e).play();const s=new I,o=new I,a=new I,r=new j,n=new j,u=new he;for(const l of[-1,1]){const f=l===1?"L":"R",m=i.getObjectByName("upperArm"+f),v=i.getObjectByName("hand"+f),x=i.getObjectByName("lowerLeg"+f),c=e.tracks.find(g=>g.name===x.uuid+".quaternion");if(c)for(let g=0;g<c.values.length;g+=4)u.setFromQuaternion(r.fromArray(c.values,g)),!(u.x>=0)&&(u.x=0,r.setFromEuler(u).toArray(c.values,g));const h=e.tracks.find(g=>g.name===m.uuid+".quaternion");if(!h)continue;const p=h.values.slice();h.times.forEach((g,w)=>{t.setTime(g),v.getWorldPosition(o),!(o.x*l>=.055)&&(m.getWorldPosition(a),s.subVectors(o,a).normalize(),o.x=.055*l,o.sub(a).normalize(),r.setFromUnitVectors(s,o),m.parent.getWorldQuaternion(n),r.multiply(n).premultiply(n.invert()).multiply(m.quaternion).normalize().toArray(p,4*w))}),h.values.set(p)}t.stopAllAction(),t.uncacheRoot(i),i.updateMatrixWorld(!0)}function vo(i){const e=i.getObjectByName("hips"),t=["L","R"].map(l=>["upperLeg","lowerLeg","foot"].map(f=>i.getObjectByName(f+l))),s=t.flat(),o=s.map(l=>l.quaternion.clone()),a=new I,r=()=>Math.min(...t.map(([,,l])=>l.getWorldPosition(a).y));let n=!1,u=0;return{restore(){n&&(s.forEach((l,f)=>l.quaternion.copy(o[f])),e.position.y=u,n=!1)},apply(l){if(l<.001)return;u=e.position.y,n=!0;const f=r();s.forEach((m,v)=>{o[v].copy(m.quaternion),m.rotateX(v%3===1?2*l:-l)}),e.position.y+=f-r()}}}function Ze(i,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],a=Array.from({length:41},(c,h)=>o*h/40),r=[];function n(c,h){const{bone:p,rotation:g}=Se(i,c),w=a.flatMap(b=>g(...h(b*2*Math.PI/o)).toArray());r.push(new vs(p.uuid+".quaternion",a,w))}const u=e==="lounge",l=e.startsWith("crouch"),f=e==="crouch",m=l&&!!i.getObjectByName("CoveGuest"),v=!!i.getObjectByName("pelvis");if(e==="idle"){n("hips",()=>[.048,.026]),n("spine",c=>[.024+.013*Math.sin(2*c),-.03,.026+.016*Math.sin(c)]),n("chest",c=>[-.045+.019*Math.sin(2*c-.4),.04*Math.sin(c),-.018]),n("head",c=>[-.087-.018*Math.sin(2*c-.65),-.053+.08*Math.sin(c-.4),-.028*Math.cos(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";n("upperLeg"+h,()=>[-.137-.057*c,.255*c,.067*c]),n("lowerLeg"+h,()=>[.153+.063*c]),n("foot"+h,()=>[-.064-.006*c,0,-.067*c]),n("shoulder"+h,p=>[0,0,c*(.026*Math.sin(2*p)-.031)]),n("upperArm"+h,p=>[.197+.059*c+.043*Math.sin(p+.5*c),-.09*c,c*(.119+.014*Math.cos(p))]),n("lowerArm"+h,p=>[-.346-.02*c+.054*Math.sin(p-.54),0,-.142*c]),n("hand"+h,p=>[.067+.04*Math.sin(p-.96),.19*c,-.122*c])}}else if(s&&se(e)){const c=e==="walk",h=e==="sprint",p=Re[e].lean,g=c?.33:h?.81:.56;n("hips",w=>[p,-.063*Math.sin(w),.013*Math.cos(w)]),n("spine",w=>[.013*Math.cos(2*w),.053*Math.sin(w),-.014*Math.cos(w)]),n("chest",w=>[p,.12*Math.sin(w-.12)]),n("head",w=>[-p-.034,-.078*Math.sin(w-.19)]);for(const w of[-1,1]){const b=w===1?"L":"R",A=d=>i.getObjectByName(d+b).getWorldPosition(new I),k=A("lowerLeg").sub(A("upperLeg")),M=A("foot").sub(A("lowerLeg")),y=d=>Math.atan2(-d.z,-d.y),z=po(e,k.length(),M.length(),y(k),y(M)-y(k));for(const[d,q]of["upperLeg","lowerLeg","foot"].entries())n(q+b,R=>[z(w===1?R:R+Math.PI)[d]]);n("shoulder"+b,d=>[0,.04*Math.sin(d),-.018*w*Math.cos(2*d)]),n("upperArm"+b,d=>[(c?.117:.26)+g*w*Math.sin(d-.12),0,.065*w]),n("lowerArm"+b,d=>[(c?-.35:h?-1.1:-.85)+.145*w*Math.sin(d-.56),0,-.091*w]),n("hand"+b,d=>[.07-.082*w*Math.sin(d-.85),.21*w,-.08*w])}}else if(v&&(e==="walk"||e==="run")){const c=e==="run",h=c?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],p=c?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=c?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],w=(A,k)=>{const M=k*4/Math.PI,y=Math.floor(M),z=M-y,d=A[(y+7)%8],q=A[y%8],R=A[(y+1)%8],S=A[(y+2)%8];return q+(R-q)*z*z*(3-2*z)+.5*z*(1-z)*((1-z)*(R-d)-z*(S-q))},b=c?.072:.024;n("hips",A=>[b,-.082*Math.sin(A),.018*Math.cos(A)]),n("spine",A=>[.013*Math.cos(2*A),.058*Math.sin(A),-.014*Math.cos(A)]),n("chest",A=>[c?.064:.025,.12*Math.sin(A-.12)]),n("head",A=>[-b-.034,-.078*Math.sin(A-.19)]);for(const A of[-1,1]){const k=A===1?"L":"R",M=(y,z)=>w(y,A===1?z:z+Math.PI);n("upperLeg"+k,y=>[M(h,y)-b]),n("lowerLeg"+k,y=>[M(p,y)]),n("foot"+k,y=>[M(g,y)-M(h,y)-M(p,y)]),n("shoulder"+k,y=>[0,.04*Math.sin(y),-.018*A*Math.cos(2*y)]),n("upperArm"+k,y=>[(c?.26:.117)+(c?.52:.318)*A*Math.sin(y-.12),0,.065*A]),n("lowerArm"+k,y=>[(c?-.85:-.35)+.145*A*Math.sin(y-.56),0,-.091*A]),n("hand"+k,y=>[.07-.082*A*Math.sin(y-.85),.21*A,-.08*A])}}else if(e==="walk"){n("hips",c=>[.03,-.067*Math.sin(c),.019*Math.cos(c)]),n("chest",c=>[.04,.118*Math.sin(c)]),n("head",c=>[-.06,-.036*Math.sin(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";n("upperArm"+h,b=>[.143+.29*c*Math.sin(b-.14),0,c*.036]),n("lowerArm"+h,b=>[-.31+.13*c*Math.sin(b)]);const p=b=>((1+c*Math.cos(b+.37))*.5)**4,g=b=>-.122-.405*c*Math.sin(b)-.146*p(b),w=b=>.173+.47*p(b)+.049*c*Math.sin(b-.42);n("upperLeg"+h,b=>[g(b)]),n("lowerLeg"+h,b=>[w(b)]),n("foot"+h,b=>[-.03-g(b)-w(b)+.205*p(b)-.078*c*Math.sin(b)])}}else if(e==="jump"){const c=h=>Math.sin(h/2)**2;n("chest",h=>[.08+.18*c(h)]);for(const h of[-1,1]){const p=h===1?"L":"R";n("shoulder"+p,g=>[0,0,h*.12*c(g)]),n("upperArm"+p,g=>[.08-.18*c(g),.08*h*c(g),h*(.035+.88*c(g))]),n("lowerArm"+p,g=>[-.26-.47*c(g),0,-h*.58*c(g)]),n("upperLeg"+p,g=>[-.09-(.78+.26*h)*c(g)]),n("lowerLeg"+p,g=>[.21+1.03*c(g)]),n("foot"+p,g=>[-.12+.32*c(g)])}}else if(e==="receive"){const c=h=>Math.sin(h/2)**2;n("chest",h=>[.18*c(h)]);for(const h of["L","R"])n("upperArm"+h,p=>[-.4-.66*c(p)]),n("lowerArm"+h,p=>[-.38-.51*c(p)])}else if(u||e==="sit"){const c=!!i.getObjectByName("pelvis");c&&n("spine",h=>[.025+.014*Math.sin(h)]),n("chest",h=>[(u?.1:-.06)+.023*Math.cos(h)]),n("head",h=>[u?.28:.045,.08*Math.sin(h)]);for(const h of["L","R"])n("upperLeg"+h,()=>[u?-.73:-1.48]),n("lowerLeg"+h,()=>[u?.2:1.48]),n("upperArm"+h,()=>[u?-.18:c?-.22:-.24,0,(h==="L"?-1:1)*(u?.05:.12)]),n("lowerArm"+h,p=>[u?-.31:c?-.52+.018*Math.cos(p):-.96,0,c&&!u?h==="L"?-.23:.23:0])}else{const c=h=>f?0:Math.sin(h);n("hips",h=>[l?.14:.09,-.07*c(h)]),n("chest",h=>[m?.63:l?.52:.14,.18*c(h)]),n("head",()=>[l?-.32:-.18]);for(const h of[-1,1]){const p=h===1?"L":"R";n("upperArm"+p,g=>[l?-.79+.31*h*c(g):.14+.91*h*c(g),0,l?h*.07:-h*.22]),n("lowerArm"+p,g=>[l?-.47:-1.15+.26*h*c(g)]),n("upperLeg"+p,g=>[m?-1.42-.14*h*c(g):l?-1.22-.32*h*c(g):-.34-.95*h*c(g)]),n("lowerLeg"+p,g=>[l?2.05+(f?0:.23*h*Math.cos(g)):.29+1.19*Math.max(0,h*Math.cos(g))]),n("foot"+p,g=>[l?-.94:.11+.34*h*c(g)])}}const x=new ms(e,o,r);return(l||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&Pt(i,x,t,s),x}function Pt(i,e,t,s=!1){const o=i.getObjectByProperty("isSkinnedMesh",!0),a=o.geometry.attributes.position,r=[];for(let v=0;v<a.count;v++)a.getY(v)<.09&&r.push(v);const n=new ot(i),u=new I;n.clipAction(e).play();const l=s&&se(e.name)?80:32,f=Array.from({length:l+1},(v,x)=>e.duration*x/l),m=f.flatMap((v,x)=>{n.setTime(v),i.updateMatrixWorld(!0);let c=1/0;for(const g of r)c=Math.min(c,o.getVertexPosition(g,u).y);const h=e.name==="sprint"?.055:e.name==="run"?.025:0,p=s&&se(e.name)?-(.25+Re[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-c+h*Math.sin(2*Math.PI*x/l+p)**2,0]});n.stopAllAction(),n.uncacheRoot(i),i.updateMatrixWorld(!0),e.tracks.push(new gs(i.getObjectByName("hips").uuid+".position",f,m))}const yo={standingHeight:1.6},{height:xo,crouchHeight:wo,radius:vt}=Gs,Dt=i=>new Os.Capsule(i/2-vt,vt);Dt(xo);Dt(wo);function bo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:a}=e.skeleton,r=i.getObjectByName("hips").position.y/.266,n=.7,u=1.175,l=n+(.48-.266)*(u-n)/.303,f=p=>a[o.getX(p)>.5?s.getX(p):s.getY(p)].name;let m=0;for(let p=0;p<t.count;p++)f(p)==="head"&&(m=Math.max(m,t.getY(p)/r));const v=(yo.standingHeight-u)/(m-.569),x=new I;function c(p,g){const{x:w,y:b,z:A}=p.divideScalar(r);if(g==="head")return p.set(v*w,u+(b-.569)*v,v*A);const M=/Arm|hand/.test(g)?l+(b-.48)*2.42:b>=.266?n+(b-.266)*(u-n)/.303:b<=.09?(b-.001)*1.56:.089*1.56+(b-.09)*(n-.089*1.56)/.176;return p.set(1.36*w,M,1.39*A)}for(let p=0;p<t.count;p++){const g=a[s.getY(p)];if(g.name.startsWith("lowerLeg")&&t.getY(p)>r*.127){const w=a.findIndex(A=>A.name==="upperLeg"+g.name.slice(-1)),b=_.smoothstep(t.getY(p)/r,.127,.157);s.setX(p,w),o.setXY(p,b,1-b)}c(x.fromBufferAttribute(t,p),f(p)),t.setXYZ(p,x.x,x.y,x.z)}t.needsUpdate=!0;const h=a.map(p=>c(p.getWorldPosition(new I),p.name));for(const[p,g]of a.entries())g.position.copy(g.parent.worldToLocal(h[p])),g.updateWorldMatrix(!1,!1);return i.updateMatrixWorld(!0),i.traverse(p=>{p instanceof Rt&&(p.skeleton.calculateInverses(),p.geometry.computeBoundingSphere(),p.geometry.computeBoundingBox())}),n}function ko(i){const e=new ue(0),t=new ue(0),s=[],o=new je({vertexColors:!0,roughness:.78});i.traverse(c=>{c instanceof Rt&&(c.material=o,c.visible=c.name!=="Distance",c.castShadow=c.receiveShadow=!0,c.boundingSphere=new Ct(new I(0,.8,0),1.42),s.push(c))});const a=s.find(c=>c.name!=="Distance"),r=a.geometry,n=r.index,u=s.find(c=>c.name==="Distance").geometry.index;a.onBeforeShadow=()=>{r.index=u},a.onAfterShadow=()=>{r.index=n};const l=r.attributes.position,f=r.attributes.uv;let m=0,v=2;for(let c=0;c<l.count;c++)f.getX(c)===1&&(m=Math.max(m,l.getY(c)),v=Math.min(v,l.getY(c)));o.onBeforeCompile=c=>{Object.assign(c.uniforms,{blink:e,grin:t,eyeHeight:{value:(m+v)/2}}),c.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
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
        #include <opaque_fragment>`)};let x=!1;return{update(c,h,p=0){e.value=1-_.smoothstep(Math.abs(c%4.3-3.8),.025,.103),t.value=h?1:0,x=p>(x?6:7);for(const g of s)g.visible=g.name==="Distance"===x,g.castShadow=g.visible&&p<12}}}function Mo(i){i.customProgramCacheKey=()=>"pocket-pier-surface-1",i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function So(i){const e=i.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&Mo(t),e.boundingSphere=new Ct(new I(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,a=e.morphTargetInfluences;return{update(r,n){a[s]=1-_.smoothstep(Math.abs(r%4.3-3.8),.025,.103),a[o]=n?1:0}}}function fn(i,e,t,s=!1){const o=i.scene,a=new qt,r=!!o.getObjectByName("CoveGuest"),n=r?o.getObjectByName("hips").position.y:bo(o),u=r?So(o):ko(o),l=go(o),f=ht(o),m=new ot(o),v=new Map;function x(d,q){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(d)&&mo(o,q),v.set(d,m.clipAction(q))}for(const d of["idle","walk","run","jump"]){if(!e&&(d==="jump"||d==="run"))continue;if(r&&(d==="walk"||d==="jump"||(d==="run"||d==="idle")&&o.getObjectByName("pelvis"))){x(d,Ze(o,d,n,s));continue}const R=i.animations.find(S=>S.name===d).clone();R.tracks=R.tracks.filter(S=>S.name.endsWith(".quaternion"));for(const S of R.tracks)S.name=o.getObjectByName(S.name.split(".")[0]).uuid+".quaternion";d!=="jump"&&Pt(o,R,n),x(d,R)}for(const d of["sit","lounge","sprint","crouch","crouchWalk"])!e&&d!=="sit"||x(d,Ze(o,d,n,s));if((!e||r)&&x("receive",Ze(o,"receive",n)),e){const d=ht(e.scene);for(const q of["swim","treadWater","dive","glide","rise"]){const R=e.animations.find(T=>T.name.toLowerCase()===q.toLowerCase()),S=Ps(d,f,R,q);if(S.tracks=S.tracks.filter(T=>!T.name.endsWith(".position")),s&&q==="treadWater"&&Ke(o,S),x(q,S),q==="swim"){const T=S.clone();T.name="fastSwim";for(const[B,F]of["L","R"].entries())for(const[D,L,N]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const G=T.tracks.find(ee=>ee.name===o.getObjectByName(D+F).uuid+".quaternion");if(!G)continue;const V=new j,E=new j,H=new I;H[L]=1,G.times.forEach((ee,oe)=>{const fe=2*Math.PI*ee/T.duration;V.fromArray(G.values,oe*4).multiply(E.setFromAxisAngle(H,N*Math.sin((D==="upperArm"?1:3)*fe+B*Math.PI))).normalize().toArray(G.values,oe*4)})}s&&(Ke(o,S),Ke(o,T)),x("fastSwim",T)}}}const c=v.get("jump");c&&(c.setLoop(ys,1).clampWhenFinished=!0);let h,p=0,g=2,w=!1;const b=new Map,A=s?vo(o):void 0;let k=0,M=0,y=1;function z(d,q,R,S){const T=se(q),B=q==="swim"||q==="fastSwim";if(d!==h){b.clear();for(const V of v.values())V.isScheduled()&&b.set(V,V.getEffectiveWeight());const L=(h==null?void 0:h.getClip().name)??"",N=T&&se(L)||B&&(L==="swim"||L==="fastSwim"),G=N&&h?h.time/h.getClip().duration:0;d.reset().play(),d.time=G*d.getClip().duration,k=0,M=h?N?.13:/swim|water|dive|glide|rise/i.test(q+L)?.31:q==="jump"?.075:.16:0,L==="jump"&&(T||q==="idle")&&(y=0),h=d}const F=T?R/Re[q].pace:q==="crouchWalk"?R/1.44:B?_.clamp(R/2.75,.65,1.64):1;d.timeScale=F;const D=M?_.smoothstep(k+=S,0,M):1;d.setEffectiveWeight(_.lerp(b.get(d)??0,1,D));for(const[L,N]of b)if(L!==d){if(D===1){L.stop();continue}(T&&se(L.getClip().name)||B&&/swim/i.test(L.getClip().name))&&(L.timeScale=F*L.getClip().duration/d.getClip().duration),L.setEffectiveWeight(N*(1-D))}D===1&&b.clear()}return o.rotation.y=Math.PI,o.position.y=-n,a.add(o),{root:a,hip:n,get waving(){return g>=0&&g<1.6},get footfall(){return w},wave(d=0){(!s||!this.waving)&&(g=-d)},stopWave(){g=2,l.restore()},move(d,q,R,S=0){const T=v.get(d);if(s)z(T,d,q,R);else if(h!==T){for(const L of v.values())L!==h&&L.isScheduled()&&L.stop();if(T.reset().setEffectiveWeight(1).play(),h){const L=/^(walk|run|sprint)$/;(L.test(d)&&L.test(h.getClip().name)||/swim/i.test(d)&&/swim/i.test(h.getClip().name))&&(T.time=h.time/h.getClip().duration*T.getClip().duration),h.crossFadeTo(T,d==="jump"?.1:d==="walk"?.22:.16,!1)}h=T}s||(T.timeScale=d==="fastSwim"?1.56:d==="walk"?_.clamp(q/1.68,.66,1.22):d==="run"?_.clamp(q/3.6,.85,1.35):1),g+=R,l.restore(),A==null||A.restore();const B=T.getClip().duration,F=T.time/B;m.update(R),A&&(y+=R,d==="jump"&&T.time<.112&&A.apply(.18*Math.sin(Math.PI*T.time/.112)**2),(se(d)||d==="idle")&&y<.22&&A.apply(.22*_.smoothstep(y,0,.052)*(1-_.smoothstep(y,.052,.22))));const D=T.time/B;w=(d==="walk"||d==="run"||d==="sprint"||d==="crouchWalk")&&Math.floor(F*2+.5)!==Math.floor((D<F?D+1:D)*2+.5),this.waving&&l.apply(g),u.update(p+=R,this.waving||d==="lounge",S)},dispose(){m.stopAllAction(),m.uncacheRoot(o),Ds.deepDispose(a)}}}const To=["master","sfx","music","ambient"],zo=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],Ao="island-resort-3d:audio-settings",yt=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function Q(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Qe(i){return i==="master"||i==="sfx"||i==="music"||i==="ambient"}function qo(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function Ro(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function Co(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function ge(i){try{i.disconnect()}catch{}}function xt(i){try{i.stop()}catch{}}class Bo{constructor(e={}){C(this,"storageKey");C(this,"storage");C(this,"contextFactory");C(this,"autoUnlock");C(this,"gestureTarget");C(this,"settings");C(this,"ctx",null);C(this,"buses",null);C(this,"noiseBuffer",null);C(this,"noiseCursor",0);C(this,"stepCursor",0);C(this,"voices",[]);C(this,"gestureHandler",null);C(this,"nativeUnavailable",!1);C(this,"disposed",!1);this.storageKey=e.storageKey??Ao,this.storage=e.storage!==void 0?e.storage:qo(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&Ro(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=Co(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!Qe(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)xt(s);for(const s of t.nodes)ge(s)}if(this.voices=[],this.buses){for(const t of To)ge(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return Qe(e)?(this.settings[e]=Q(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return Qe(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!zo.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=Q(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),a=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,a),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1){return this.playSfx("footstep",{surface:e,velocity:t})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...yt},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=Q(s.master,t.master)),s.sfx!==void 0&&(t.sfx=Q(s.sfx,t.sfx)),s.music!==void 0&&(t.music=Q(s.music,t.music)),s.ambient!==void 0&&(t.ambient=Q(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=Q(e.master,t.master)),e.sfx!==void 0&&(t.sfx=Q(e.sfx,t.sfx)),e.music!==void 0&&(t.music=Q(e.music,t.music)),e.ambient!==void 0&&(t.ambient=Q(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const a of["master","sfx","music","ambient"]){const r=s[a];typeof r=="number"&&Number.isFinite(r)&&(o[a]=Q(r,yt[a]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const a=e.createGain();return a.gain.value=o,a.connect(t),a};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],a=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(a,t.currentTime,.015):o.gain.value=a}catch{o.gain.value=a}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=19088743;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const a=this.ctx,r=this.buses;if(!a||!r)return;const n=r[o.bus??"sfx"],u=Math.max(e,a.currentTime),l=Math.max(.015,s),f=Math.max(20,t),m=a.createOscillator();m.type=o.type??"sine",m.frequency.setValueAtTime(f,u),o.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),u+l);const v=a.createGain(),x=Math.max(2e-4,o.gain??.15),c=Math.max(.002,Math.min(o.attack??.006,l*.4));v.gain.setValueAtTime(1e-4,u),v.gain.exponentialRampToValueAtTime(x,u+c),v.gain.exponentialRampToValueAtTime(1e-4,u+l),m.connect(v);const h=[m,v];let p=v;if(o.pan!==void 0&&typeof a.createStereoPanner=="function"){const w=a.createStereoPanner();w.pan.value=Math.max(-1,Math.min(1,o.pan)),v.connect(w),p=w,h.push(w)}p.connect(n);const g=u+l+.02;try{m.start(u),m.stop(g)}catch{for(const w of h)ge(w);return}this.voices.push({sources:[m],nodes:h,stopAt:g+.03})}noise(e,t,s={}){const o=this.ctx,a=this.buses;if(!o||!a)return;const r=a[s.bus??"sfx"],n=this.getNoiseBuffer();if(!n)return;const u=Math.max(e,o.currentTime),l=Math.max(.01,t),f=o.createBufferSource();f.buffer=n,f.loop=!1,f.playbackRate&&(f.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const m=o.createBiquadFilter();m.type=s.filter??"lowpass",m.frequency.setValueAtTime(Math.max(40,s.freq??1200),u),s.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),u+l),m.Q&&(m.Q.value=s.q??.8);const v=o.createGain(),x=Math.max(2e-4,s.gain??.15),c=Math.max(.001,Math.min(s.attack??.004,l*.5));v.gain.setValueAtTime(1e-4,u),v.gain.exponentialRampToValueAtTime(x,u+c),v.gain.exponentialRampToValueAtTime(1e-4,u+l),f.connect(m),m.connect(v);const h=[f,m,v];let p=v;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const M=o.createStereoPanner();M.pan.value=Math.max(-1,Math.min(1,s.pan)),v.connect(M),p=M,h.push(M)}p.connect(r);const g=s.playbackRate??1,w=n.length/n.sampleRate,b=Math.max(0,w-l*g-.02),A=b>.02?this.noiseCursor*.317%b:0;this.noiseCursor=(this.noiseCursor+1)%89;const k=u+l+.02;try{f.start(u,A),f.stop(k)}catch{for(const M of h)ge(M);return}this.voices.push({sources:[f],nodes:h,stopAt:k+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o){const a={bus:"sfx"};switch(e){case"uiClick":{this.tone(o,980,.06,{...a,type:"triangle",endFreq:720,gain:.16*s}),this.noise(o,.02,{...a,filter:"highpass",freq:2800,gain:.05*s});break}case"uiConfirm":{this.tone(o,784,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.065,1046.5,.08,{...a,type:"triangle",gain:.13*s}),this.tone(o+.13,1318.5,.14,{...a,type:"triangle",gain:.14*s}),this.noise(o+.13,.16,{...a,filter:"highpass",freq:4200,gain:.03*s});break}case"footstep":{const r=this.stepCursor++,n=.9+this.variation(r+1.67)*.21,u=.82+this.variation(r+4.31)*.36,l=r%2?.065:-.065;s*=.88+.17*this.variation(r+2.17);const f=o+.037*u;switch(t??"sand"){case"grass":{this.noise(o,.11*u,{...a,pan:l,filter:"lowpass",freq:895*n,endFreq:415,gain:.119*s,attack:.016,playbackRate:n}),this.tone(o,126*n,.074,{...a,pan:l,endFreq:83,gain:.037*s,attack:.011}),this.noise(f,.136*u,{...a,pan:l,filter:"bandpass",freq:2770*n,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:n});break}case"wood":{this.tone(o,152*n,.196*u,{...a,pan:l,endFreq:105*n,gain:.101*s,attack:.009}),this.tone(o+.005,347*n,.093,{...a,pan:l,endFreq:283*n,gain:.042*s}),this.noise(o,.094*u,{...a,pan:l,filter:"bandpass",freq:893*n,q:1.24,gain:.096*s,playbackRate:n}),this.noise(f,.104,{...a,pan:l,filter:"lowpass",freq:570*n,gain:.084*s,playbackRate:n});break}case"stone":{this.noise(o,.062*u,{...a,pan:l,filter:"bandpass",freq:2610*n,q:.72,gain:.137*s,attack:.003,playbackRate:n}),this.tone(o,237*n,.068,{...a,pan:l,endFreq:121*n,gain:.079*s,attack:.004}),this.noise(f,.076*u,{...a,pan:l,filter:"bandpass",freq:1360*n,endFreq:630,q:.63,gain:.075*s,playbackRate:n});break}case"shallow_water":{this.noise(o,.22*u,{...a,pan:l,filter:"bandpass",freq:570*n,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:n}),this.noise(f,.16*u,{...a,pan:l,filter:"lowpass",freq:3940*n,endFreq:950,gain:.097*s,attack:.031,playbackRate:n}),this.tone(o+.083,422*n,.102,{...a,pan:l,endFreq:752*n,gain:.028*s});break}case"deep_water":{this.noise(o,.26*u,{...a,pan:l,filter:"lowpass",freq:520*n,endFreq:380,gain:.18*s,attack:.03,playbackRate:n}),this.tone(o,180*n,.16,{...a,pan:l,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.203*u,{...a,pan:l,filter:"lowpass",freq:1380*n,endFreq:314,q:.59,gain:.18*s,attack:.027*u,playbackRate:n});break}}break}case"jump":{this.tone(o,300,.18,{...a,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...a,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const r=.82+.32*this.variation(this.noiseCursor+.123);this.noise(o,.49,{...a,filter:"lowpass",freq:3220*r,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:r}),this.noise(o+.046,.33,{...a,filter:"bandpass",freq:2340*r,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(o,216*r,.23,{...a,endFreq:79,gain:.085*s});for(let n=0;n<3;n++){const u=this.variation(this.noiseCursor+n);this.tone(o+.1+n*.071+u*.05,(320+410*u)*r,.087,{...a,pan:u-.5,endFreq:635+620*u,gain:.038*s})}break}case"golfHit":{this.noise(o,.02,{...a,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...a,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...a,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...a,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...a,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...a,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...a,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...a,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const r=[1046.5,1318.5,1568,2093];for(let n=0;n<r.length;n+=1)this.tone(o+n*.055,r[n],.11,{...a,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...a,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...a,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...a,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...a,type:"sine",gain:.08*s});break}case"victory":{const r=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[n,u,l]of r)this.tone(o+n,u,l,{...a,type:"triangle",gain:.16*s}),this.tone(o+n,u/2,l,{...a,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...a,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...a,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...a,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...a,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...a,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...a,type:"sine",gain:.05*s}),this.noise(o,.2,{...a,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)xt(r);for(const r of a.nodes)ge(r)}else this.voices[s]=a,s+=1}this.voices.length=s}}const ve=4,re=16,ce=4,Ge=re*ce,Lo=.2,_o=30,Fo=64,wt=.75,Po=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function Do(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ye(i){return 440*2**((i-69)/12)}function bt(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Oe(i,e){const t=Do(i.seed),s=i.scale,o=[];let a=0,r=Math.floor(t()*s.length);for(;a<e;){if(t()<i.density){let n=r+(Math.floor(t()*5)-2);t()<.18&&(n=Math.floor(t()*s.length)),n=Math.max(0,Math.min(s.length-1,n)),r=n;const u=i.minLength+Math.floor(t()*(i.maxLength-i.minLength+1)),l=Math.min(u,e-a),f=.55+t()*.35;o.push({step:a,midi:s[n],length:l,velocity:f})}a+=i.grid}return o}function xe(i,e){const t=i.barsPerLoop*i.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(a=>Object.freeze({step:a.step,midi:a.midi,length:a.length,velocity:a.velocity}));for(const a of o){const r=(a.step%t+t)%t;s[r].push(a)}return Object.freeze({...i,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(a=>Object.freeze(a)))})}function Go(i){return Object.freeze([...i])}const Oo=Go([xe({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:ce,stepsPerBar:re,stepsPerBeat:ve,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},Oe({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},Ge)),xe({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:ce,stepsPerBar:re,stepsPerBeat:ve,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},Oe({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},Ge)),xe({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:ce,stepsPerBar:re,stepsPerBeat:ve,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},Oe({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},Ge)),xe({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:ce,stepsPerBar:re,stepsPerBeat:ve,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},Oe({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},Ge)),xe({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:ce,stepsPerBar:re,stepsPerBeat:ve,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Po,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),U=Oo;Object.freeze(U.map(i=>i.id));function Je(i){return{id:i.id,title:i.title,tagline:i.tagline,genre:i.genre,bpm:i.bpm,key:i.key,accent:i.accent,bus:i.bus}}function Xe(i){return U.findIndex(e=>e.id===i)}function Io(){return U.map(Je)}function Y(i){try{i.disconnect()}catch{}}function Ye(i){try{i.stop()}catch{}}function Vo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const jo=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class No{constructor(e={}){C(this,"host");C(this,"contextFactory");C(this,"autoTick");C(this,"ctx",null);C(this,"ownsContext",!1);C(this,"noiseBuffer",null);C(this,"noiseBufferContext",null);C(this,"noiseCursor",0);C(this,"stationIndex",0);C(this,"playing",!1);C(this,"volume");C(this,"sessionGain",null);C(this,"sessionBus",null);C(this,"delaySend",null);C(this,"delayNodes",[]);C(this,"oceanNodes",[]);C(this,"oceanSources",[]);C(this,"voices",[]);C(this,"stepIndex",0);C(this,"nextStepTime",0);C(this,"timer",null);C(this,"listeners",new Set);C(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=bt(e.volume??wt,wt),e.initialStation){const t=Xe(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return Io()}getStation(){return Je(U[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=Xe(e);if(t>=0)return U[t]}return U[this.stationIndex]}getNowPlaying(){const e=U[this.stationIndex];return{...Je(e),index:this.stationIndex,stationCount:U.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=Xe(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%U.length;this.setStation(U[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+U.length)%U.length;this.setStation(U[e].id)}return this.getNowPlaying()}setVolume(e){const t=bt(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=U[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let a=0;for(;this.nextStepTime<s+Lo&&a<Fo;){const r=this.stepIndex%t.loopSteps;let n=this.nextStepTime;t.voice.swing>0&&r%2===1&&(n+=o*t.voice.swing),this.scheduleStep(t,r,Math.max(n,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,a+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Vo(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),_o))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=U[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const a=t.voice.delay;if(a){const r=e.createDelay(Math.max(1,a.time*4));r.delayTime.value=a.time;const n=e.createGain();n.gain.value=a.feedback;const u=e.createGain();u.gain.value=a.mix,r.connect(n),n.connect(r),r.connect(s),u.connect(r),this.delaySend=u,this.delayNodes=[r,n,u]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)Y(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(Y(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)Ye(t);for(const t of e.nodes)Y(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const a=this.voices[o];if(a.stopAt<=t){for(const r of a.sources)Ye(r);for(const r of a.nodes)Y(r)}else this.voices[s]=a,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let a=625341585;for(let r=0;r<o.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,o[r]=a/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const a of jo){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const n=e.createBiquadFilter();n.type=a.type,n.frequency.value=a.freq,n.Q.value=a.q;const u=e.createGain();u.gain.value=a.base;const l=e.createOscillator();l.type="sine",l.frequency.value=a.lfoRate;const f=e.createGain();f.gain.value=a.lfoDepth,l.connect(f),f.connect(u.gain),r.connect(n),n.connect(u),u.connect(t);try{r.start(o,a.offset),l.start(o)}catch{}this.oceanSources.push(r,l),this.oceanNodes.push(r,n,u,l,f)}}stopOceanBed(){for(const e of this.oceanSources)Ye(e);for(const e of this.oceanNodes)Y(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const a=e.voice,r=e.stepsPerBar,n=t%r,u=e.chords.length,l=u>0?Math.floor(t/r)%u:0,f=e.chords[l]??[];e.drums.kick.includes(n)&&this.kick(s,a.kickGain),e.drums.snare.includes(n)&&this.snare(s,a.snareGain),e.drums.hat.includes(n)&&this.hat(s,a.hatGain),e.drums.shaker.includes(n)&&this.shaker(s,a.hatGain*.9),e.drums.rim.includes(n)&&this.rim(s,a.snareGain*.8),e.drums.tom.includes(n)&&this.tom(s,a.kickGain*.7);const m=e.bassRoots[l]??(f.length>0?f[0]:null);if(m!==null&&e.bassSteps.includes(n)){const x=e.bassFifthSteps.includes(n),c=m+a.bassOctaveShift+(x?7:0);this.bassTone(s,ye(c),Math.min(o*1.8,.5),a)}f.length>0&&e.compSteps.includes(n)&&this.compChord(f,s,n,a);const v=e.melodyByStep[t];if(v)for(const x of v){const c=x.length*o,h=Math.min(1.4,Math.max(a.leadDuration,c*.92));this.leadTone(s,ye(x.midi),h,x.velocity,a)}a.crackle&&(t*7+l)%5===0&&this.crackle(s)}tone(e,t,s,o,a,r={}){const n=this.ctx,u=this.sessionGain;if(!n||!u||a<=0)return;const l=Math.max(e,n.currentTime),f=Math.max(.03,s),m=n.createOscillator();m.type=o,m.frequency.setValueAtTime(Math.max(20,t),l),r.endFreq!==void 0&&m.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),l+f);const v=[m],x=[m],c=n.createGain(),h=Math.max(2e-4,a),p=Math.max(.003,Math.min(r.attack??.01,f*.4));if(c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(h,l+p),c.gain.exponentialRampToValueAtTime(1e-4,l+f),r.filterFreq!==void 0){const w=n.createBiquadFilter();w.type="lowpass",w.frequency.setValueAtTime(r.filterFreq,l),w.Q.value=.6,m.connect(w),w.connect(c),v.push(w)}else m.connect(c);if(c.connect(u),r.sendToDelay&&this.delaySend&&c.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const w=n.createOscillator();w.type="sine",w.frequency.value=5.4;const b=n.createGain();b.gain.value=r.vibratoCents,w.connect(b),b.connect(m.detune);try{w.start(l+.04),w.stop(l+f+.02)}catch{}v.push(w,b),x.push(w)}v.push(c);const g=l+f+.02;try{m.start(l),m.stop(g)}catch{for(const w of v)Y(w);return}this.voices.push({sources:x,nodes:v,stopAt:g+.05})}noiseBurst(e,t,s,o,a,r,n){const u=this.ctx,l=this.sessionGain;if(!u||!l||s<=0)return;const f=this.getNoiseBuffer(u);if(!f)return;const m=Math.max(e,u.currentTime),v=Math.max(.01,t),x=u.createBufferSource();x.buffer=f,x.loop=!1;const c=u.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(a,m),c.Q.value=r;const h=u.createGain(),p=Math.max(2e-4,s),g=Math.max(.001,Math.min(n,v*.4));h.gain.setValueAtTime(1e-4,m),h.gain.exponentialRampToValueAtTime(p,m+g),h.gain.exponentialRampToValueAtTime(1e-4,m+v),x.connect(c),c.connect(h),h.connect(l);const w=f.length/f.sampleRate,b=Math.max(0,w-v-.02),A=b>.02?this.noiseCursor*.293%b:0;this.noiseCursor=(this.noiseCursor+1)%83;const k=m+v+.02;try{x.start(m,A),x.stop(k)}catch{for(const M of[x,c,h])Y(M);return}this.voices.push({sources:[x],nodes:[x,c,h],stopAt:k+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const a=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,a),r.frequency.exponentialRampToValueAtTime(46,a+.11);const n=s.createGain();n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),a+.004),n.gain.exponentialRampToValueAtTime(1e-4,a+.2),r.connect(n),n.connect(o);const u=a+.22;try{r.start(a),r.stop(u)}catch{Y(r),Y(n);return}this.voices.push({sources:[r],nodes:[r,n],stopAt:u+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,a){this.tone(e,t,s,a.leadWave,a.leadGain*o,{attack:a.leadAttack,vibratoCents:a.leadVibrato,sendToDelay:!0,filterFreq:a.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,ye(r),o.compDuration,o);return}if(o.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,ye(e[r]),o.compDuration,o);return}const a=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*a,ye(e[r]),o.compDuration,o)}}const{smoothstep:X}=_,{random:le,hypot:qe,sin:we}=Math,O=(i,e)=>i+le()*(e-i),Te=(i,e)=>qe(i.x-e.x,i.z-e.z);function be(i,e,t,s){const o=e-i.x,a=t-i.z;return s?.68*(s[0]*o+s[2]*a)/Math.max(3,qe(o,a)):0}function Wo(i,e){const t=i.createGain();t.connect(e);const s=i.createBuffer(1,i.sampleRate*4,i.sampleRate),o=s.getChannelData(0);for(let k=0;k<o.length;k++)o[k]=le()*2-1;function a(k,M){const y=i.createBufferSource(),z=i.createBiquadFilter(),d=i.createGain(),q=i.createStereoPanner();y.buffer=s,y.loop=!0,y.playbackRate.value=M,z.type="lowpass",z.frequency.value=k,d.gain.value=0,y.connect(z).connect(d).connect(q).connect(t),y.start(0,le()*3);let R=0,S=0;return{level(T,B=0){(Math.abs(T-R)>.001||T===0&&R!==0)&&(d.gain.setTargetAtTime(T,i.currentTime,.18),R=T),T&&Math.abs(S-B)>.025&&(q.pan.setTargetAtTime(B,i.currentTime,.09),S=B)},dispose(){y.stop(),y.disconnect(),z.disconnect(),d.disconnect(),q.disconnect()}}}const r=a(640,1),n=a(360,.817),u=a(2850,1.139),l=new Set;function f(k,M,y,z,d,q,R){const S=i.createGain(),T=i.createStereoPanner();T.pan.value=y,S.gain.setValueAtTime(0,z),S.gain.linearRampToValueAtTime(q,z+R),S.gain.exponentialRampToValueAtTime(1e-5,z+d),M.connect(S).connect(T).connect(t),l.add(k),k.onended=()=>{l.delete(k),k.disconnect(),M!==k&&M.disconnect(),S.disconnect(),T.disconnect()},"buffer"in k?k.start(z,le()*3):k.start(z),k.stop(z+d+.005)}let m=0,v=i.currentTime+O(.55,1.7),x=-10,c=!1,h=!1,p=0,g=0;function w(k,M,y){const z=i.currentTime;if(M.x<133||M.z>-69||y.under)return;const d=(1-X(qe(M.x-164,M.z+106),9,29))*(1-X(M.y,1,12)),q=1-X(qe(M.x-161,M.z+122,M.y-1),1,14);if(d&&z>=p){p=z+O(2.4,4.7);const R=i.createBufferSource(),S=i.createBiquadFilter();R.buffer=s,R.playbackRate.value=O(.75,1.05),S.type="bandpass",S.frequency.value=O(650,1050),S.Q.value=.46,R.connect(S),f(R,S,be(M,166,-106+9*we(k*.64),y.right),z,O(1.7,2.8),.071*d,.7)}if(q&&z>=g){g=z+O(2.5,6);const R=O(460,760),S=be(M,161,-122,y.right);for(let T=0;T<3;T++){const B=z+T*.134,F=i.createOscillator();F.frequency.setValueAtTime(R,B),F.frequency.exponentialRampToValueAtTime(R*1.65,B+.065),f(F,F,T===1?-S:S,B,.28,.035*q*.35**T,.007)}}}function b(k,M){const y=i.currentTime;if(!k||y<m)return;m=y+O(.09,.55);const z=le()<.33?3:1;for(let d=0;d<z;d++){const q=i.createBufferSource(),R=i.createBiquadFilter();q.buffer=s,q.playbackRate.value=O(.78,1.24),R.type="bandpass",R.frequency.value=O(790,3900),R.Q.value=O(.65,1.76),q.connect(R),f(q,R,M+O(-.11,.11),y+d*O(.026,.078),O(.038,.19),k*O(.073,.31)/(1+d),.002)}}function A(k,M,y){const z=i.currentTime;let d=25,q=0,R=0;for(const G of M.gulls){const V=qe(G[0]-k.x,G[1]-k.z);V<d&&(d=V,q=G[0],R=G[1])}const S=d<4.8&&!c;if(c=d<4.8,!y||!S&&z<v)return;const T=d<24;if(z-x<1.2)return;x=z,v=z+(T?O(5,12):O(6,15));const B=T?be(k,q,R,M.right):O(-.64,.64),F=T?O(765,1075):O(1760,2730),D=y*(T?.047*(1-X(d,4,25)):.024),L=T?le()<.52?2:1:Math.floor(O(2,5));let N=z;for(let G=0;G<L;G++){const V=i.createOscillator(),E=F*O(.87,1.13),H=T?O(.32,.49):O(.1,.18);V.type=T?"triangle":"sine",V.frequency.setValueAtTime(E,N),V.frequency.exponentialRampToValueAtTime(E*O(1.16,1.43),N+H*.18),V.frequency.exponentialRampToValueAtTime(E*(T?.61:.83),N+H*.78),f(V,V,B,N,H,D*O(.72,1),H*.19),N+=H*O(.76,1.35)}}return{update(k,M,y,z,d){h&&(t.gain.setTargetAtTime(1,i.currentTime,.12),h=!1);const q=d!=null&&d.under?.09:1,R=1-X(M.y,.5,6);r.level(R*(.132+.044*we(k*.88)+.027*Math.cos(k*1.44))*(d!=null&&d.under?.37:1));const S=d&&Te(M,d.camp)<Te(M,y)?d.camp:y,T=z?q*(1-X(Te(M,S),2,14)):0,B=be(M,S.x,S.z,d==null?void 0:d.right);if(n.level(T*(.105+.021*we(k*4.34)+.025*we(k*1.79)),B),b(T,B),d){d.emerald&&w(k,M,d);const F=d.falls;u.level(q*(1-X(Te(M,F),4,36))*(.159+.013*we(k*1.08)),be(M,F.x,F.z,d.right)),A(M,d,d.under?0:(1-X(d.night,1,1.88))*(1-X(d.rain,.05,.83)))}},hush(){h||(n.level(0),r.level(0),u.level(0),t.gain.setTargetAtTime(0,i.currentTime,.032),h=!0)},dispose(){for(const k of l)k.stop();n.dispose(),r.dispose(),u.dispose(),t.disconnect()}}}class Eo{constructor(){C(this,"wet",0);C(this,"cooldown",0);C(this,"stroke",.52)}step(e,t,s,o){this.cooldown=Math.max(0,this.cooldown-e);const a=t>this.wet;if(this.wet=t,a&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||o){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=_.clamp(1.96/s,.36,.73),"stroke"}}class dn{constructor(e=Is){C(this,"audio",new Bo);C(this,"radio",new No({audio:this.audio,volume:.42}));C(this,"bed");C(this,"stride",0);C(this,"water",new Eo);C(this,"quiet",!1);this.fire=e}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,o,a,r,n,u,l){const f=this.audio.getContext(),m=this.audio.getBus("ambient");if(this.quiet||!f||!m)return;const v=l==="inside";if(v?this.hush():(this.bed??(this.bed=Wo(f,m)),this.bed.update(t,s,this.fire,r,l)),this.radio.isPlaying()&&Te(s,this.fire)>10&&this.radio.pause(),e<=0)return;const x=a?"wood":n??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),c=v||l&&!l.water?0:x==="deep_water"?2:x==="shallow_water"?1:0,h=this.water.step(e,c,o,!v&&!!(l!=null&&l.under));if((h==="plunge"||h==="wade")&&this.audio.splash(h==="plunge"?.86:.45),h==="stroke"&&this.audio.footstep("shallow_water",O(.31,.45)),o<.25||c===2||!v&&!l&&s.y<-.34){this.stride=0;return}u===void 0&&(this.stride+=o*e),(u??this.stride>(o>4?1.45:1.03))&&(this.stride=0,h||this.audio.footstep(x,O(.31,.39)+.13*X(o,1,6)))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function pn(i){const[e,t,s,o]=await Promise.all([Me("sand",!0),Me("meadow",!0),Me("sandNR"),Me("meadowNR")]),a=new je({roughness:.81}),r=new ue(0);return a.onBeforeCompile=n=>{n.uniforms.rainfall=r,Object.assign(n.uniforms,i,{beach:{value:e},meadow:{value:t},dune:{value:s},blade:{value:o}}),n.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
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
      ${eo}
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
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film));`).replace("#include <opaque_fragment>",to)},{material:a,rainfall:r,dispose(){for(const n of[e,t,s,o])n.dispose()}}}function mn(i,e=!1){const t=new je({vertexColors:!0,side:st});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=i,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{rn as I,sn as R,dn as S,tn as a,Ns as b,ho as c,ro as d,pn as e,js as f,en as g,nn as h,un as i,an as j,cn as k,on as l,fn as m,dt as n,ln as o,mn as p,Ie as q,hn as r,$e as s};
