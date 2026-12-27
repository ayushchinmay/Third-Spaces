var _t=Object.defineProperty;var Pt=(i,e,t)=>e in i?_t(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var T=(i,e,t)=>Pt(i,typeof e!="symbol"?e+"":e,t);import{M as Ke,cq as O,g as P,cJ as R,cW as ie,cs as Ft,C as Ze,cA as Pe,cX as Dt,D as Ye,f as Gt,ct as Ot,I as mt,S as It,cY as re,aA as gt,a8 as et,al as tt,cH as vt,a6 as _e,aW as jt,cE as Nt,V as we,G as Vt,aa as be,cZ as Wt,B as Et,co as Ut,c_ as Ht,c$ as st,d0 as Kt,ax as yt,bc as Zt,K as xt,b as Ae,ag as Yt,H as De,ak as Xt,an as $t,cB as Qt,L as wt,as as Jt,d1 as es,d2 as ts,b0 as ss,a7 as ve,bX as os,aB as as,cI as bt,cp as ns,cF as is,cb as rs,cL as cs,d3 as Xe,cP as ls,cR as hs,d4 as us,cD as kt,cU as Mt}from"./three-core-DHNPIdLA.js";import{G as fs,E as ps,R as ds,U as ms,O as gs}from"./three-addons-D5zCd_1W.js";import{h as vs,g as ys,_ as xs,a as ws,b as bs,c as ks,d as Ms,e as Ss,f as zs,i as Ts,u as As,j as ot,r as qs}from"./activities-Dl6hVf-R.js";import"./three-renderer-BQYuIDnS.js";import{V as Cs}from"./island-libraries-B9W9mH3F.js";/* empty css              */import{a as Bs}from"./island-data-CY5_J0He.js";import{O as Rs}from"./rapier-BUx94i7T.js";const Ls={x:216,y:3.7,z:140},_s=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(i=>({...i,y:vs(i.x,i.z)+.067}));function Uo(i,e){const t=i.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),n=.28*Math.sin(4*s),r=i.x+(2.503-o)*Math.cos(t)-n*Math.sin(t),a=i.z-(2.503-o)*Math.sin(t)-n*Math.cos(t);return{x:r,z:a,y:i.y+1.67-1.8,yaw:t}}function Ps(i,e,t,s=_s[i]){const o=.098*Math.sin(1.53*e+i*2.7)+.022*Math.sin(.91*e+i),n=Math.sin(o),r=Math.cos(o),a=Math.sin(s.yaw),f=Math.cos(s.yaw);return t.set(f,a*n,a*r,s.x-a*n*1.67,0,r,-n,s.y+1.67*(1-r),-a,f*n,f*r,s.z-f*n*1.67,0,0,0,1)}const at={camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function Ho(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}const{sin:Ge,cos:nt,PI:Z}=Math,it=65*Z/180,Fs=i=>R.smoothstep(i,0,1);class Ko{constructor(e,t=new Map,s){T(this,"stops",[]);T(this,"active");T(this,"amount",0);T(this,"exiting",!1);T(this,"yaw",0);T(this,"pitch",0);T(this,"zoom",28);T(this,"requestedZoom",28);T(this,"frame",new Ke);T(this,"rotation",new O);T(this,"target",new P);T(this,"focus",new P);this.occupants=t,this.slings=s;for(const o of e)for(const n of Object.keys(at)){const[r,a]=at[n];o.id.startsWith(r)&&this.stops.push({slot:o,place:n,prompt:a})}}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:n}=o,[r,a,f]=n.position,u=Math.hypot(e.x-r,e.z-f);u<s&&Math.abs(a-e.y-(n.kind==="view"?0:.45))<.64&&!this.occupants.has(n.id)&&(t=o,s=u)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);t&&(this.active=t,this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28)}clear(){this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){this.active&&(this.zoom=R.damp(this.zoom,this.requestedZoom,8,e),this.amount=R.clamp(this.amount+e*(this.exiting?-1.59:1.28),0,1),this.exiting&&this.amount===0&&this.clear())}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?R.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const n=this.seatPitch();this.pitch=s?R.clamp(this.pitch-t*o,-.65,.61):R.clamp(this.pitch-t,-it-n,it-n)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=R.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var A;if(!this.active)return 0;const{place:o,slot:n}=this.active,[r,a,f]=n.position,u=n.yaw,l=Fs(this.amount),d=o==="telescope",m=o==="hammock"&&n.id.startsWith("grove.rest.sling"),x=this.focus.set(r,a+.43,f),c=e.getObjectByName("Anchor_Seat"),h=c?0:.061,p=this.target.set(r+h*Ge(u),a-((c==null?void 0:c.position.y)??-.11),f+h*nt(u)),g=this.rotation;if(m){const q=Number(n.id.slice(-1));Ps(q,s,this.frame,(A=this.slings)==null?void 0:A[q]);const b=this.slings?a-this.slings[q].y:.47;p.set(-.39,b+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new O().setFromEuler(new ie(.89,-Z/2,0,"YXZ"))),x.set(-.27,b+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(p.y=a+.117,g.setFromEuler(new ie(.74,u+Z,0,"YXZ"))):d||g.setFromAxisAngle(Ft.DEFAULT_UP,u+Z);d||(e.position.lerp(p,l),e.position.y+=.091*Math.sin(l*Z),e.quaternion.slerp(g,l));const y=!!this.slings&&!!c,w=u+this.yaw+(y?m?Z/2:Z:d?Z:m?.24:o==="fire"?.685:o==="bar"?-1.66:.86),k=this.pitch+this.seatPitch();if(g.setFromEuler(new ie(k,w,0,"YXZ")),d)p.set(r+2.08*Ge(u),a+1.65,f+2.08*nt(u)),e.visible=!1,t.fov=R.lerp(t.fov,this.zoom,l);else{const q=m?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,b=x.y-a+.32,C=k>0?Math.min(q,b/Ge(k)):q;p.set(0,0,C).applyQuaternion(g).add(x),e.visible=!0}return d||(t.fov=R.lerp(t.fov,m?46:42,l)),t.position.lerp(p,l),d&&(t.position.y+=1.24*l*Math.sin(Z*l)),t.quaternion.slerp(g,l),d?l:0}}const fe=(i,e,t)=>{const s=Math.min(1,Math.max(0,(t-i)/(e-i)));return s*s*(3-2*s)},{sin:Y,cos:qe,exp:rt}=Math;function Ds(i){return 18-.019*i*i+2.6*Y(i*.151)+1.16*Y(.37*i)+.32*Y(.93*i)}function St(i,e){const t=e-Ds(i),s=Y(i*.41+e*.31)*qe(e*.52)+.56*qe(.62*i+e*.22),o=Y(.14*i+.077*e)*qe(e*.19)+.4*Y(.31*i-.09*e),n=rt(-((i-13)**2+(e+5)**2)/140)+.7*rt(-((i+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*fe(-9,-50,t)+fe(0,-8,t)*(.105*s+.8*o+2.17*n)):.126*t+.055*s*fe(0,5,t)+fe(4,22,t)*(1.4+.33*s+1.24*o+1.7*Y(i*.082)**2)+fe(15,64,t)*(3.2*Y(i*.129+e*.093)+1.1*qe(e*.14))}const zt=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],Gs={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function Os([i,e,t,s]){return{x:e,z:t,r:s*Gs[i]}}zt.map(Os);const Ce={x:.22,z:8.88};function Is(i=zt[0]){const[,e,t,s,,o]=i;return{x:e+s*(Math.cos(o)*Ce.x+Math.sin(o)*Ce.z),z:t+s*(Math.cos(o)*Ce.z-Math.sin(o)*Ce.x),r:2.78*s}}function Zo(){return new fs().loadAsync(ys)}function Yo(i,e,t,s){const o=i.material.clone(),n=t==="Crown",r=t==="Palm",a=n&&(e==="Bush"||e==="Shrub");a&&o.color.setRGB(.54,.66,.94),r&&o.color.multiply(new Ze(.83,.88,1.12)),n&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const f=t==="Sedge",u=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),u&&(o.customProgramCacheKey=()=>r?"palm-sway":a?"olive-sway":f?"meadow":n?"canopy-sway":"leaf-sway",o.onBeforeCompile=l=>{l.uniforms.gardenTime=s,l.vertexShader=`uniform float gardenTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${f?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${f?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${n?".18":".38"});`),r&&(l.vertexShader=`varying vec3 palmLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 palmLocal=position;`),l.fragmentShader=`varying vec3 palmLocal;
`+l.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float trunk=smoothstep(.006,.052,diffuseColor.r-diffuseColor.g);
          float t=clamp(palmLocal.y/6.12,0.,1.);
          vec2 radial=palmLocal.xz-vec2(1.64*smoothstep(0.,1.,t)+.30*sin(t*5.),.28*sin(4.*t));
          float a=atan(radial.y,radial.x);
          float fibre=sin(34.*a+2.1*sin(9.*a+6.*palmLocal.y)+sin(22.*palmLocal.y+3.*a));
          float streak=sin(63.*a+sin(11.*a+14.*palmLocal.y)+palmLocal.y*5.);
          float grain=(fibre*.59+streak*.41)*(1.-smoothstep(4.,18.,length(vViewPosition)));
          diffuseColor.rgb*=1.+trunk*(.126*grain-.11*smoothstep(.68,.94,grain));
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(r||n)&&(l.fragmentShader=l.fragmentShader.replace("#include <opaque_fragment>",`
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
            float thickness = ${a?"(.016+.984*open*open)":"(.20+.80*open)"}*leafMask;
            float lightness=smoothstep(.025,.44,diffuseColor.g);
            vec3 spring=mix(vec3(.61,.99,1.18),vec3(.74,1.24,.88),lightness);
            outgoingLight*=mix(vec3(1.),spring,leafMask);
            vec3 glowing = mix(vec3(.07,.45,.15),vec3(${a?".65,.94,.14":".65,1.02,.16"}),open);
            outgoingLight+=sun*glowing*thickness*(transmission*.17+rim*.081);
          #endif
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:js,min:ct}=Math,Ns=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function Vs(i,e=!1){const t=Ns.map(([o,n,r,a])=>{const f=i(o,n);return{x:o,z:n,r,h:e?ct(a*1.14,-f*.69):a,bottom:f}}).filter(o=>o.h>.1);function s(o,n){let r=i(o,n);if(n>7||n<-50||Math.abs(o)>29)return r;for(const a of t){const f=((o-a.x)**2+(n-a.z)**2)/a.r**2;if(f<1.69){const u=a.bottom+a.h+ct(.62,a.r*.26);r=js(r,R.lerp(u,r,R.smoothstep(f,.6,1.69)))}}return r}return{ground:i,reefFloor:s,gardens:t}}Vs(St);const Ws=`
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
`,Es=`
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
`;function Xo(i,e,t){const s=e==="living"?new Pe({vertexColors:!0,roughness:.71}):new Dt({vertexColors:!0,side:e==="grass"||e==="fish"?Ye:Gt});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=i;const n=e==="grass"?`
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
      ${n}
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
    `);const r=e==="stone"?Es:e==="living"?Ws:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const Us=Object.assign({"../../assets/cove/paint/cumulus.png":Ts,"../../assets/cove/paint/meadow.png":zs,"../../assets/cove/paint/meadowNR.png":Ss,"../../assets/cove/paint/sand.png":Ms,"../../assets/cove/paint/sandNR.png":ks,"../../assets/cove/paint/splat.png":bs,"../../assets/cove/paint/teak.png":ws,"../../assets/cove/paint/teakNR.png":xs});async function ye(i,e=!1){const t=await new Ot().loadAsync(Us["../../assets/cove/paint/"+i+".png"]);return t.wrapS=t.wrapT=mt,t.anisotropy=4,e&&(t.colorSpace=It),t}const Tt=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,Hs=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,Ks=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,Zs={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function Ys(i){const e=new DataView(i),t=new Map,s=[],o=[],n=[];for(let r=320;r<i.byteLength;r+=10){const a=e.getUint16(r+4,!0)*2*Math.PI/65535,f=e.getInt16(r+6,!0)*Math.PI/65534;t.set(e.getUint32(r,!0),s.length/3),s.push(Math.cos(f)*Math.sin(a),Math.cos(f)*Math.cos(a),-Math.sin(f)),o.push(e.getInt8(r+8)/16,e.getInt8(r+9)/48)}for(const r of Object.values(Zs))for(const a of r)for(let f=1;f<a.length;f++)for(const u of[a[f-1],a[f]]){const l=t.get(u);if(l===void 0)throw Error("Missing star "+u);n.push(l)}return{positions:s,light:o,links:n,lookup:t}}function Xs(i,e){return e.makeRotationFromEuler(new ie(Math.PI/10,0,(i+3.1)*Math.PI/12,"XYZ"))}async function $s(i,e,t,s,o=new re(new we(0,0,0,0))){const{positions:n,light:r,links:a}=Ys(await(await fetch(As)).arrayBuffer()),f=new Ke,u=new gt,l={rotationSky:{value:f},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},d=`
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
    }`,m=new et;m.setAttribute("position",new tt(n,3)),m.setAttribute("photometry",new tt(r,2));const x=new et;x.setAttribute("position",m.attributes.position),x.setAttribute("photometry",m.attributes.photometry),x.setIndex(a);const c={uniforms:l,vertexShader:d,transparent:!0,blending:jt,depthWrite:!1},h=new vt(m,new _e({...c,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),p=new Nt(x,new _e({...c,fragmentShader:`
    varying float opacity;
    void main(){gl_FragColor=vec4(.53,.83,1.,opacity*.23);}
  `}));h.name="Island stars",p.name="Constellation guides";for(const w of[h,p])w.frustumCulled=!1,w.renderOrder=-390,i.add(w);let g=!0;function y(w){Xs(w,f),u.setFromMatrix4(f).transpose(),h.visible=e.phase.value>1.21&&e.below.value===0,p.visible=h.visible&&g}return{skyInverse:u,update:y,toggle(){g=!g},dispose(){i.remove(h,p),m.dispose(),x.dispose(),h.material.dispose(),p.material.dispose()}}}const Le=6e4,Oe=24*Le,Qs=[5+55/60,12,17.75,24];class $o{constructor(e,t=12){this.epoch=e,this.epoch-=t*Le}hour(e){return((e-this.epoch)%Oe+Oe)%Oe/Le}skip(e){const t=this.hour(e);this.epoch=e-Qs.find(s=>s>t)*Le}}function Js(){const i=new P,e=new P,t=new P,{cos:s,sin:o,PI:n}=Math,r=R.smoothstep;function a(f){const u=Math.abs(f-12),l=r(u,3.5,5.4),d=r(u,5.7,7.8),m=(f-6)*n/12,x=s(m),c=o(m);i.set(.83*x+.35*c,.79*c,(.69+.42*r(-x,0,1))*x*x-.71*c).normalize();const h=(f<12?f+24:f)-19.25,p=R.clamp(h/9.5,-.25,1.25)*n;e.set(.85*s(p)-.42*o(p),.62*o(p),.53-.24*o(p)).normalize();const g=r(u,6.15,7.2);return t.lerpVectors(i,e,g),t.y=Math.max(t.y,.075),t.normalize(),l+d}return{solar:i,lunar:e,key:t,sample:a}}async function Qo(i,e,t=!1,s=!1){const o=await ye("cumulus");o.wrapT=Vt;const n=Js(),r=new re(new we(0,0,0,0)),a=await $s(i,e,o,n.lunar,r);let f=0;const u=new be(new Wt(405,48,24),new _e({side:Et,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:a.skyInverse},solar:{value:n.solar},lunar:{value:n.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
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
    }`}));u.frustumCulled=!1,u.renderOrder=-400,i.add(u);const l=new Ut,d=new Ht;l.castShadow=!0,l.shadow.mapSize.set(2048,2048),Object.assign(l.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),l.shadow.camera.updateProjectionMatrix(),l.shadow.normalBias=.025,l.shadow.bias=-21e-5,l.shadow.radius=2.65;const m=t?new st(9227503,46,545):new Kt(9227503);i.fog=m,i.add(d,l,l.target);function x(b){e.phase.value=b,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][b]).normalize(),t&&b===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&b===1&&e.sunDir.value.set(.83,.24,.52).normalize(),n.solar.copy(e.sunDir.value),n.lunar.copy(e.sunDir.value),l.color.set([16769207,16758133,11193087][b]),l.intensity=[5.61,4.42,.69][b],d.color.set([9614847,11582975,9943039][b]),d.groundColor.set([7695006,8552113,11246536][b]),d.intensity=[1.01,.97,.64][b],s&&b===0&&(d.groundColor.set(14065284),d.intensity=1.28)}const c=(b,C,v)=>[b,C,v].map(z=>new Ze(z)),h=c(16769207,16758133,11193087),p=c(9614847,11582975,9943039),g=c(s?14065284:7695006,8552113,11246536),y=c(14276592,16764077,2705027),w=c(162730,162730,410464);function k(b,C){const v=e.phase.value;b.copy(C[0]).lerp(C[1],Math.min(1,v)).lerp(C[2],Math.max(0,v-1))}function A(b,C,v){const z=e.phase.value;return z<=1?R.lerp(b,C,z):R.lerp(C,v,z-1)}function q(b){f=b,e.phase.value=n.sample(b),e.sunDir.value.copy(n.key),k(l.color,h),k(d.color,p),k(d.groundColor,g);const C=R.smoothstep(n.solar.y,-.06,.19),v=R.smoothstep(n.lunar.y,-.05,.18);l.intensity=A(5.61,4.42,.69)*(C+v),d.intensity=A(s?1.28:1.01,.97,.64)}return x(0),{light:x,time:q,sun:l,bounce:d,weather:r.value,get phase(){return e.phase.value},toggleStars:a.toggle,quality(b){var v;l.castShadow=b>0;const C=b===3?3072:b===2?2048:1024;l.shadow.mapSize.width!==C&&((v=l.shadow.map)==null||v.dispose(),l.shadow.map=null,l.shadow.mapSize.set(C,C))},follow(b){if(a.update(f),k(m.color,e.below.value?w:y),m instanceof st){const v=R.smoothstep(b.position.y,80,380);m.near=e.below.value?0:46+v*2400,m.far=e.below.value?63:A(612,755,534)+v*2400}else m.density=e.below.value?.027:A(.006,.008,.011);const C=l.target.position;if(C.set(Math.round(b.position.x/4)*4,0,Math.round(b.position.z/4)*4-6),t){const v=b.position.y>700,z=v?850:b.position.y>90?145:43,M=l.shadow.camera;M.right!==z&&(Object.assign(M,{left:-z,right:z,top:z,bottom:-z,far:z*5}),M.updateProjectionMatrix()),v?C.set(0,0,0):C.y=Math.round(Math.max(0,b.position.y-5)/4)*4,l.position.copy(C).addScaledVector(e.sunDir.value,z*2.4),l.shadow.normalBias=v?.52:.035;return}l.position.copy(C).addScaledVector(e.sunDir.value,88)},dispose(){a.dispose(),l.shadow.dispose(),o.dispose(),i.remove(u,l,l.target,d),u.geometry.dispose(),u.material.dispose()}}}const eo=`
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
${Tt}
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
}`;function to(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function n(a,f,u){const l=Math.floor(a),d=Math.floor(f),m=(h,p)=>o[(h&31)+32*(p&31)],x=R.smootherstep(a-l,0,1),c=R.smootherstep(f-d,0,1);return R.lerp(R.lerp(m(l%u,d%u),m((l+1)%u,d%u),x),R.lerp(m(l%u,(d+1)%u),m((l+1)%u,(d+1)%u),x),c)}for(let a=0;a<256*256;a++){const f=a%256/256,u=Math.floor(a/256)/256,l=n(f*8,u*8,8),d=n(u*16,f*16,16),m=n(f*32,u*32,32);let x=9,c=9;const h=f*11,p=u*11;for(let g=Math.floor(p)-1;g<=Math.floor(p)+1;g++)for(let y=Math.floor(h)-1;y<=Math.floor(h)+1;y++){const w=(y+11)%11+32*((g+11)%11),k=Math.hypot(y+.09+.82*o[w]-h,g+.09+.82*o[w+16]-p);k<x?(c=x,x=k):k<c&&(c=k)}s.set([255*(.64*l+.36*m),255*(.67*d+.33*m),255*(.66*l+.34*d),255*Math.min(1,c-x)],a*4)}const r=new yt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=mt,r.magFilter=xt,r.minFilter=wt,r}function Jo(i,e){const t=new re(new we(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let L=0;L<s.length;L++){const j=-St((L%512+.5)*236/512-118,(Math.floor(L/512)+.5)*242/512-144);s[L]=Math.round(255*R.clamp(j/22,0,1))}const o=new yt(s,Math.sqrt(s.length),Math.sqrt(s.length),Zt);o.minFilter=o.magFilter=xt,o.needsUpdate=!0;const n=new Ae(1,1,{type:De,samples:4,depthTexture:new Yt(1,1,Xt)}),r=new $t(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const a=new Qt({side:Ye,fog:!1}),f=new Ae(1536,1536,{generateMipmaps:!0,minFilter:wt,depthBuffer:!1}),u=new Ze(0),l=(e==null?void 0:e.plunge)??Is(),d=new ve,m=new ve(0,-6),x={value:0},c={value:1},h={value:0},p={value:0};let g;const y=e?new we(700.5,700.5,1401,1401):new we(118,144,236,242);let w=!1;const k=new Ae(1,1,{type:De}),A=new Jt,q=new es,b=new ts,C=new ve,v=new Ke,z=new gt,M=new P,B=new P,S=new ve,D=to(),I=[new as(new P(0,1,0),0)],F=new be(new ss(2,2),new _e({uniforms:{...i,plaza:p,scoped:x,localReef:c,rangeZ:{value:d},maskCenter:{value:m},wide:{value:+!!e},altitude:h,field:{value:y},contactMap:{value:f.texture},plunge:{value:new P(l.x,l.z,l.r)},bathymetry:{value:o},eye:{value:M},ip:{value:v},rot:{value:z},sceneMap:{value:n.texture},sceneDepth:{value:n.depthTexture},pixel:{value:C},mirror:{value:k.texture},patterns:{value:D},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:eo,depthTest:!1,depthWrite:!1}));F.frustumCulled=!1,q.add(F);const{bloom:_,output:W}=so();let G,V=0,ce=0,J=0,X=!0,ee=0,le=0;return{weather:t.value,async prewarm(L,j,E){const U=L.getRenderTarget(),Me=L.clippingPlanes,he=[];try{L.setRenderTarget(n),he.push(L.compileAsync(j,E)),L.setRenderTarget(k),L.clippingPlanes=I,A.copy(E),e&&A.layers.disable(7);const ue=new bt;j.traverse(Se=>{Se.layers.test(A.layers)&&Se instanceof be&&ue.children.push(Se)}),he.push(L.compileAsync(ue,A,j))}finally{L.clippingPlanes=Me,L.setRenderTarget(U)}await Promise.all(he)},render(L,j,E,U,Me=!1){var Qe,Je;x.value=Number(Me),L.toneMapping=os,L.toneMappingExposure=((U==null?void 0:U.exposure)??117)/100,_.enabled=(U==null?void 0:U.bloom)??!0;const he=L.getRenderTarget();L.getDrawingBufferSize(S);const ue=c.value&&L.capabilities.maxSamples>=4&&S.x>=1440;if(ue){const ze=performance.now(),oe=ze-V;if(V=ze,oe>0&&oe<100&&(J+=oe,++ce===90)){const Te=J/ce;ee=Te>17.1?ee+1:0,le=Te<11?le+1:0,ee>=2&&(X=!1),le>=6&&(X=!0),J=ce=0}}const $e=ue&&X?Math.min(4/3,2560/S.x,1440/S.y):Math.min(1,[1024,1440,1920][(U==null?void 0:U.quality)??2]/S.x),te=Math.max(1,Math.round(S.x*$e)),se=Math.max(1,Math.round(S.y*$e));if(G||(G=new ps(L,new Ae(te,se,{type:De,depthBuffer:!1})),G.setPixelRatio(1),G.addPass(new ds(q,b)),G.addPass(_),G.addPass(W)),(te!==n.width||se!==n.height)&&G.setSize(te,se),n.setSize(te,se),k.setSize(Math.ceil(te*.45),Math.ceil(se*.45)),C.set(1/te,1/se),L.setRenderTarget(n),L.render(j,E),e&&(g??(g=j.getObjectByName("village Fountain")),p.value=+(!!(g!=null&&g.visible)&&!!((Qe=g.parent)!=null&&Qe.visible))),M.copy(E.position),z.setFromMatrix4(E.matrixWorld),v.copy(E.projectionMatrixInverse),d.set(E.near,E.far),h.value=e?R.smoothstep(M.y,220,690):0,e&&(m.set(Math.round(M.x),Math.round(M.z)),r.position.set(m.x,.18,m.y)),!Me&&!i.below.value&&h.value<.999){A.copy(E),e&&A.layers.disable(7),A.zoom=.83,A.updateProjectionMatrix(),A.position.y*=-1,E.getWorldDirection(B),B.y*=-1,A.lookAt(B.add(A.position));const ze=L.clippingPlanes,oe=L.shadowMap.autoUpdate;if(L.shadowMap.autoUpdate=!1,!w){for(const Lt of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(Je=j.getObjectByName(Lt))==null||Je.traverse(Fe=>{Fe instanceof be&&!Fe.userData.submerged&&Fe.layers.enable(8)});w=!0}const Te=j.overrideMaterial,Bt=j.background;j.overrideMaterial=a,j.background=u,L.setRenderTarget(f);try{L.render(j,r)}finally{j.overrideMaterial=Te,j.background=Bt,L.shadowMap.autoUpdate=oe}L.shadowMap.autoUpdate=!1,L.clippingPlanes=I;const $=j.getObjectByName("Coral gardens"),Rt=$==null?void 0:$.visible;$&&($.visible=!1),L.setRenderTarget(k);try{L.render(j,A)}finally{$&&($.visible=!!Rt),L.clippingPlanes=ze,L.shadowMap.autoUpdate=oe}}L.setRenderTarget(he),G.render(0)},dispose(){G==null||G.dispose(),_.materialHighPassFilter.dispose(),_.dispose(),W.dispose(),D.dispose(),o.dispose(),n.dispose(),a.dispose(),f.dispose(),k.dispose(),F.material.dispose(),F.geometry.dispose()}}}function so(){const i=new ms(new ve(1,1),.32,.38,1.09);i.bloomTintColors.forEach((t,s)=>t.setScalar([.57,.42,.21,.084,.022][s]));const e=new gs;return e.material.fragmentShader=e.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:i,output:e}}function ea(i){const e=new Set;i.traverse(t=>{if(t instanceof ns&&e.add(t),t instanceof be||t instanceof vt||t instanceof is){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof rs&&e.add(o)}}}),e.forEach(t=>t.dispose()),i.clear()}const Ue=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],At="thirdspaces.radio.v1";function oo(i,e,t,s,o,n=Math.random){const r=o.filter(d=>!t.includes(d)),a=r.filter(d=>!s.includes(d)),f=a.length?a:r.length?r:o,u=e==="night"?3:e==="dusk"?2:1,l=f.flatMap(d=>i[d].station===u?[d,d,d,d]:[d]);return l[Math.floor(n()*l.length)]}function ao(i){const e={channel:0,volume:50,paused:!1,last:-1,heard:[],recent:[]},t=s=>Number.isInteger(s)&&!!i[s];try{const s=JSON.parse(localStorage.getItem(At)??"{}");Number.isInteger(s.channel)&&Ue[s.channel]&&(e.channel=s.channel),Number.isFinite(s.volume)&&(e.volume=Math.round(Math.min(100,Math.max(0,s.volume)))),e.paused=s.paused===!0,t(s.last)&&(e.last=s.last,e.heard=Array.isArray(s.heard)?[...new Set(s.heard.filter(t))]:[s.last],e.recent=Array.isArray(s.recent)?s.recent.filter(t).slice(-3):[s.last])}catch{}return e}function lt(i,e){const t=new Audio,s=i.createMediaElementSource(t),o=i.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0}}function ta(i,e,t){const s=e.map((M,B)=>B),o=ao(e),n=new Set;let r=-1,a=0,f,u,l,d=!1,m=!1,x=!1,c=!1,h=0,p=0,g=0;function y(){try{localStorage.setItem(At,JSON.stringify(o))}catch{}z.onChange()}function w(){clearTimeout(h),h=0}function k(){g=performance.now(),h=window.setTimeout(()=>q(1.6),p)}function A(M=!1){if(!(x||o.paused||m||d||p)&&!(c&&(!M||n.size))){if(!l){const B=i.getContext(),S=i.getBus("music");if(!B||!S)return;l=B.createGain(),l.gain.value=o.volume/100,l.connect(S),f=[lt(B,l),lt(B,l)]}r<0?q(.45):(c||!u||u.media.paused)&&C(.45)}}function q(M){w(),p=0;const B=r<0?o.last:r,S=s.filter(D=>!n.has(D)&&D!==B&&D!==o.last&&(!o.channel||e[D].station===o.channel));if(!S.length){a++,c=!0,z.onChange();return}r=o.channel?S.find(D=>D>B)??S[0]:oo(e,t(),o.heard,o.recent,S),c=!1,y(),C(M)}function b(){if(o.paused||m){a++,d=!1,h&&(p=Math.max(1,p-(performance.now()-g)),w());for(const M of f??[])M.media.pause()}else p?k():(n.clear(),c=!1,A())}function C(M){if(!f||x||o.paused||m)return;const B=++a,S=u,D=(S==null?void 0:S.index)===r&&!S.media.ended&&!S.media.error,I=D?S:f[0]===S?f[1]:f[0],{media:F,gain:_}=I;clearTimeout(I.stop),d=!0,c=!1,D||(F.pause(),F.src=e[r].url,I.index=r),z.onChange(),_.gain.cancelScheduledValues(0),_.gain.value=0;const W=()=>{B===a&&(d=!1,n.add(r),q(.4))};F.onerror=W;let G=!1;F.ontimeupdate=()=>{const V=F.duration-F.currentTime;B!==a||d||G||F.paused||!(V>0&&V<=2.4)||(G=!0,v(_,0,V))},F.onended=()=>{B!==a||d||(a++,p=7e3,k(),z.onChange())},F.play().then(()=>{B===a&&(u=I,d=!1,n.clear(),S&&S!==I&&!S.media.paused&&(v(S.gain,0,M),S.stop=window.setTimeout(()=>S.media.pause(),M*1e3+30)),v(_,1,M),D||(o.last=r,o.recent=[...o.recent.slice(-2),r],o.heard.includes(r)||o.heard.push(r),o.heard.length===e.length&&(o.heard=[])),y())},V=>{B===a&&(V.name==="NotAllowedError"?(d=!1,c=!0,z.onChange()):W())})}function v(M,B,S){const D=M.gain,I=M.context.currentTime,F=D.value;D.cancelScheduledValues(I),D.setValueAtTime(F,I),D.linearRampToValueAtTime(B,I+S)}const z={onChange:()=>{},unlock:A,get channel(){return o.channel},get volume(){return o.volume},get paused(){return o.paused},get needsPlay(){return o.paused||c},get title(){var M;return((M=e[r<0?o.last:r])==null?void 0:M.title)??""},get status(){return o.paused?"Paused":c?"Audio unavailable":p?"Island sounds":d?"Tuning in…":u?o.volume===0?"Muted":"On air":"Ready"},setVolume(M){Number.isFinite(M)&&(o.volume=Math.round(Math.min(100,Math.max(0,M))),l&&l.gain.setTargetAtTime(o.volume/100,l.context.currentTime,.022),y())},channelStep(M){o.channel=(o.channel+(M<0?-1:1)+Ue.length)%Ue.length,z.next()},next(){n.clear(),q(.65)},toggle(){o.paused=c?!1:!o.paused,b(),y()},suspend(M){m!==M&&(m=M,b())},dispose(){x=!0,a++,w();for(const M of f??[])clearTimeout(M.stop),M.media.onended=M.media.ontimeupdate=M.media.onerror=null,M.media.pause(),M.media.removeAttribute("src"),M.media.load(),M.source.disconnect(),M.gain.disconnect();l==null||l.disconnect()}};return z}const ke={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},Q=i=>Object.hasOwn(ke,i);function Ie(i,e){const t=e.findIndex(d=>d[0]>=i);if(t===0)return e[0][1];const[s,o,n]=e[t-1],[r,a,f]=e[t],u=r-s,l=(i-s)/u;return o+(a-o)*l*l*(3-2*l)+u*l*(1-l)*((1-l)*n-l*f)}function no(i,e,t,s,o){const{period:n,pace:r,stand:a,lean:f,lift:u}=ke[i],l=n*r,d=a*l,m=i==="walk"?.26:i==="run"?.49:.65,x=.25,c=x+a,h=.21+a,p=d+l*.018,g=[[0,0,l],[a,d,l],[a+.045,p,0],[h,p*.84,-.78],[.5,0,-1.64],[1-h,-p*.84,-.78],[1-a-.045,-p,0],[1-a,-d,l],[1,0,l]],y=[[0,m,0],[a,.16,0],[a+.085,.47,3],[.4,u,0],[.64,u*.62,-2.1],[1-a-.035,.115,0],[1-a,.135,1.22],[1,m,0]],w=[[0,0,0],[a*.55,.02,.4],[a,.3,2.5],[a+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-a-.02,-.21,0],[1-a*.5,0,0],[1,0,0]];return k=>{const A=(k/(Math.PI*2)+1-c)%1,q=Ie(A,y),b=q+o,C=t*Math.sin(b),v=e+t*Math.cos(b),z=Math.asin(Ie(A,g)/Math.hypot(C,v))-Math.atan2(C,v)-s;return[z-f,q,Ie(A,w)-z-q]}}function xe(i,e){const t=i.getObjectByName(e),s=t.getWorldQuaternion(new O),o=t.parent.getWorldQuaternion(new O).invert(),n=new O,r=new ie(0,0,0,"YXZ");return{bone:t,local(a){return n.copy(o).multiply(a).multiply(s)},rotation(a=0,f=0,u=0){return n.setFromEuler(r.set(a,f,u)).premultiply(o).multiply(s)}}}function io(i,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",n=t?.71:e.name==="sprint"?.52:.625,r=new O().setFromAxisAngle(new P(0,0,1),-s*n);for(const a of["upperArm","lowerArm"]){const f=i.getObjectByName(a+o),u=e.tracks.find(h=>h.name===f.uuid+".quaternion");if(!u)continue;const l=f.getWorldQuaternion(new O),d=l.clone().invert().multiply(r).multiply(l),m=f.parent.getWorldQuaternion(new O),x=m.clone().invert().multiply(r.clone().invert()).multiply(m),c=new O;for(let h=0;h<u.values.length;h+=4)c.fromArray(u.values,h).multiply(d),a==="lowerArm"&&c.premultiply(x),c.normalize().toArray(u.values,h)}}}function ro(i){const e=xe(i,"shoulderR"),t=xe(i,"upperArmR"),s=xe(i,"lowerArmR"),o=new O,n=new O,r=new O,a=i.getObjectByName("CoveGuest"),f=new P(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),u=new O().setFromUnitVectors(f,new P(-.9,.4,.17).normalize()),l=new O().setFromAxisAngle(new P(0,0,1),.38).multiply(u),d=u.clone().invert(),m=new O,x=new P,c=a&&i.getObjectByName("handR")?xe(i,"handR"):void 0,h=new O,p=new O,g=new P(0,0,1),y=new P,w=new P,k=new P;let A=!1;return{restore(){A&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(n),s.bone.quaternion.copy(r),c&&c.bone.quaternion.copy(h),A=!1)},apply(q){o.copy(e.bone.quaternion),n.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const b=R.smoothstep(q,0,.3)*R.smoothstep(1.6-q,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),b),a){if(x.set(-.58+.13*Math.sin(15*q),.79,.22).normalize(),m.setFromUnitVectors(f,x),c){h.copy(c.bone.quaternion),y.crossVectors(g,f).applyQuaternion(m),w.copy(g).projectOnPlane(x).normalize();const C=Math.atan2(k.crossVectors(y,w).dot(x),y.dot(w));m.premultiply(p.setFromAxisAngle(x,C*.65)),c.bone.quaternion.slerp(c.local(p.setFromAxisAngle(f,C*.35)),b)}m.premultiply(d),t.bone.quaternion.slerp(t.local(l),b),s.bone.quaternion.slerp(s.local(m),b)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),b),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*q)),b);A=!0}}}function je(i,e){const t=new Xe(i);t.clipAction(e).play();const s=new P,o=new P,n=new P,r=new O,a=new O,f=new ie;for(const u of[-1,1]){const l=u===1?"L":"R",d=i.getObjectByName("upperArm"+l),m=i.getObjectByName("hand"+l),x=i.getObjectByName("lowerLeg"+l),c=e.tracks.find(g=>g.name===x.uuid+".quaternion");if(c)for(let g=0;g<c.values.length;g+=4)f.setFromQuaternion(r.fromArray(c.values,g)),!(f.x>=0)&&(f.x=0,r.setFromEuler(f).toArray(c.values,g));const h=e.tracks.find(g=>g.name===d.uuid+".quaternion");if(!h)continue;const p=h.values.slice();h.times.forEach((g,y)=>{t.setTime(g),m.getWorldPosition(o),!(o.x*u>=.055)&&(d.getWorldPosition(n),s.subVectors(o,n).normalize(),o.x=.055*u,o.sub(n).normalize(),r.setFromUnitVectors(s,o),d.parent.getWorldQuaternion(a),r.multiply(a).premultiply(a.invert()).multiply(d.quaternion).normalize().toArray(p,4*y))}),h.values.set(p)}t.stopAllAction(),t.uncacheRoot(i),i.updateMatrixWorld(!0)}function co(i){const e=i.getObjectByName("hips"),t=["L","R"].map(u=>["upperLeg","lowerLeg","foot"].map(l=>i.getObjectByName(l+u))),s=t.flat(),o=s.map(u=>u.quaternion.clone()),n=new P,r=()=>Math.min(...t.map(([,,u])=>u.getWorldPosition(n).y));let a=!1,f=0;return{restore(){a&&(s.forEach((u,l)=>u.quaternion.copy(o[l])),e.position.y=f,a=!1)},apply(u){if(u<.001)return;f=e.position.y,a=!0;const l=r();s.forEach((d,m)=>{o[m].copy(d.quaternion),d.rotateX(m%3===1?2*u:-u)}),e.position.y+=l-r()}}}function Ne(i,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],n=Array.from({length:41},(c,h)=>o*h/40),r=[];function a(c,h){const{bone:p,rotation:g}=xe(i,c),y=n.flatMap(w=>g(...h(w*2*Math.PI/o)).toArray());r.push(new hs(p.uuid+".quaternion",n,y))}const f=e==="lounge",u=e.startsWith("crouch"),l=e==="crouch",d=u&&!!i.getObjectByName("CoveGuest"),m=!!i.getObjectByName("pelvis");if(e==="idle"){a("hips",()=>[.048,.026]),a("spine",c=>[.024+.013*Math.sin(2*c),-.03,.026+.016*Math.sin(c)]),a("chest",c=>[-.045+.019*Math.sin(2*c-.4),.04*Math.sin(c),-.018]),a("head",c=>[-.087-.018*Math.sin(2*c-.65),-.053+.08*Math.sin(c-.4),-.028*Math.cos(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";a("upperLeg"+h,()=>[-.137-.057*c,.255*c,.067*c]),a("lowerLeg"+h,()=>[.153+.063*c]),a("foot"+h,()=>[-.064-.006*c,0,-.067*c]),a("shoulder"+h,p=>[0,0,c*(.026*Math.sin(2*p)-.031)]),a("upperArm"+h,p=>[.197+.059*c+.043*Math.sin(p+.5*c),-.09*c,c*(.119+.014*Math.cos(p))]),a("lowerArm"+h,p=>[-.346-.02*c+.054*Math.sin(p-.54),0,-.142*c]),a("hand"+h,p=>[.067+.04*Math.sin(p-.96),.19*c,-.122*c])}}else if(s&&Q(e)){const c=e==="walk",h=e==="sprint",p=ke[e].lean,g=c?.33:h?.81:.56;a("hips",y=>[p,-.063*Math.sin(y),.013*Math.cos(y)]),a("spine",y=>[.013*Math.cos(2*y),.053*Math.sin(y),-.014*Math.cos(y)]),a("chest",y=>[p,.12*Math.sin(y-.12)]),a("head",y=>[-p-.034,-.078*Math.sin(y-.19)]);for(const y of[-1,1]){const w=y===1?"L":"R",k=v=>i.getObjectByName(v+w).getWorldPosition(new P),A=k("lowerLeg").sub(k("upperLeg")),q=k("foot").sub(k("lowerLeg")),b=v=>Math.atan2(-v.z,-v.y),C=no(e,A.length(),q.length(),b(A),b(q)-b(A));for(const[v,z]of["upperLeg","lowerLeg","foot"].entries())a(z+w,M=>[C(y===1?M:M+Math.PI)[v]]);a("shoulder"+w,v=>[0,.04*Math.sin(v),-.018*y*Math.cos(2*v)]),a("upperArm"+w,v=>[(c?.117:.26)+g*y*Math.sin(v-.12),0,.065*y]),a("lowerArm"+w,v=>[(c?-.35:h?-1.1:-.85)+.145*y*Math.sin(v-.56),0,-.091*y]),a("hand"+w,v=>[.07-.082*y*Math.sin(v-.85),.21*y,-.08*y])}}else if(m&&(e==="walk"||e==="run")){const c=e==="run",h=c?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],p=c?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=c?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],y=(k,A)=>{const q=A*4/Math.PI,b=Math.floor(q),C=q-b,v=k[(b+7)%8],z=k[b%8],M=k[(b+1)%8],B=k[(b+2)%8];return z+(M-z)*C*C*(3-2*C)+.5*C*(1-C)*((1-C)*(M-v)-C*(B-z))},w=c?.072:.024;a("hips",k=>[w,-.082*Math.sin(k),.018*Math.cos(k)]),a("spine",k=>[.013*Math.cos(2*k),.058*Math.sin(k),-.014*Math.cos(k)]),a("chest",k=>[c?.064:.025,.12*Math.sin(k-.12)]),a("head",k=>[-w-.034,-.078*Math.sin(k-.19)]);for(const k of[-1,1]){const A=k===1?"L":"R",q=(b,C)=>y(b,k===1?C:C+Math.PI);a("upperLeg"+A,b=>[q(h,b)-w]),a("lowerLeg"+A,b=>[q(p,b)]),a("foot"+A,b=>[q(g,b)-q(h,b)-q(p,b)]),a("shoulder"+A,b=>[0,.04*Math.sin(b),-.018*k*Math.cos(2*b)]),a("upperArm"+A,b=>[(c?.26:.117)+(c?.52:.318)*k*Math.sin(b-.12),0,.065*k]),a("lowerArm"+A,b=>[(c?-.85:-.35)+.145*k*Math.sin(b-.56),0,-.091*k]),a("hand"+A,b=>[.07-.082*k*Math.sin(b-.85),.21*k,-.08*k])}}else if(e==="walk"){a("hips",c=>[.03,-.067*Math.sin(c),.019*Math.cos(c)]),a("chest",c=>[.04,.118*Math.sin(c)]),a("head",c=>[-.06,-.036*Math.sin(c)]);for(const c of[-1,1]){const h=c===1?"L":"R";a("upperArm"+h,w=>[.143+.29*c*Math.sin(w-.14),0,c*.036]),a("lowerArm"+h,w=>[-.31+.13*c*Math.sin(w)]);const p=w=>((1+c*Math.cos(w+.37))*.5)**4,g=w=>-.122-.405*c*Math.sin(w)-.146*p(w),y=w=>.173+.47*p(w)+.049*c*Math.sin(w-.42);a("upperLeg"+h,w=>[g(w)]),a("lowerLeg"+h,w=>[y(w)]),a("foot"+h,w=>[-.03-g(w)-y(w)+.205*p(w)-.078*c*Math.sin(w)])}}else if(e==="jump"){const c=h=>Math.sin(h/2)**2;a("chest",h=>[.08+.18*c(h)]);for(const h of[-1,1]){const p=h===1?"L":"R";a("shoulder"+p,g=>[0,0,h*.12*c(g)]),a("upperArm"+p,g=>[.08-.18*c(g),.08*h*c(g),h*(.035+.88*c(g))]),a("lowerArm"+p,g=>[-.26-.47*c(g),0,-h*.58*c(g)]),a("upperLeg"+p,g=>[-.09-(.78+.26*h)*c(g)]),a("lowerLeg"+p,g=>[.21+1.03*c(g)]),a("foot"+p,g=>[-.12+.32*c(g)])}}else if(e==="receive"){const c=h=>Math.sin(h/2)**2;a("chest",h=>[.18*c(h)]);for(const h of["L","R"])a("upperArm"+h,p=>[-.4-.66*c(p)]),a("lowerArm"+h,p=>[-.38-.51*c(p)])}else if(f||e==="sit"){const c=!!i.getObjectByName("pelvis");c&&a("spine",h=>[.025+.014*Math.sin(h)]),a("chest",h=>[(f?.1:-.06)+.023*Math.cos(h)]),a("head",h=>[f?.28:.045,.08*Math.sin(h)]);for(const h of["L","R"])a("upperLeg"+h,()=>[f?-.73:-1.48]),a("lowerLeg"+h,()=>[f?.2:1.48]),a("upperArm"+h,()=>[f?-.18:c?-.22:-.24,0,(h==="L"?-1:1)*(f?.05:.12)]),a("lowerArm"+h,p=>[f?-.31:c?-.52+.018*Math.cos(p):-.96,0,c&&!f?h==="L"?-.23:.23:0])}else{const c=h=>l?0:Math.sin(h);a("hips",h=>[u?.14:.09,-.07*c(h)]),a("chest",h=>[d?.63:u?.52:.14,.18*c(h)]),a("head",()=>[u?-.32:-.18]);for(const h of[-1,1]){const p=h===1?"L":"R";a("upperArm"+p,g=>[u?-.79+.31*h*c(g):.14+.91*h*c(g),0,u?h*.07:-h*.22]),a("lowerArm"+p,g=>[u?-.47:-1.15+.26*h*c(g)]),a("upperLeg"+p,g=>[d?-1.42-.14*h*c(g):u?-1.22-.32*h*c(g):-.34-.95*h*c(g)]),a("lowerLeg"+p,g=>[u?2.05+(l?0:.23*h*Math.cos(g)):.29+1.19*Math.max(0,h*Math.cos(g))]),a("foot"+p,g=>[u?-.94:.11+.34*h*c(g)])}}const x=new cs(e,o,r);return(u||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&qt(i,x,t,s),x}function qt(i,e,t,s=!1){const o=i.getObjectByProperty("isSkinnedMesh",!0),n=o.geometry.attributes.position,r=[];for(let m=0;m<n.count;m++)n.getY(m)<.09&&r.push(m);const a=new Xe(i),f=new P;a.clipAction(e).play();const u=s&&Q(e.name)?80:32,l=Array.from({length:u+1},(m,x)=>e.duration*x/u),d=l.flatMap((m,x)=>{a.setTime(m),i.updateMatrixWorld(!0);let c=1/0;for(const g of r)c=Math.min(c,o.getVertexPosition(g,f).y);const h=e.name==="sprint"?.055:e.name==="run"?.025:0,p=s&&Q(e.name)?-(.25+ke[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-c+h*Math.sin(2*Math.PI*x/u+p)**2,0]});a.stopAllAction(),a.uncacheRoot(i),i.updateMatrixWorld(!0),e.tracks.push(new ls(i.getObjectByName("hips").uuid+".position",l,d))}const lo={standingHeight:1.6},{height:ho,crouchHeight:uo,radius:ht}=Bs,Ct=i=>new Rs.Capsule(i/2-ht,ht);Ct(ho);Ct(uo);function fo(i){const e=i.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:n}=e.skeleton,r=i.getObjectByName("hips").position.y/.266,a=.7,f=1.175,u=a+(.48-.266)*(f-a)/.303,l=p=>n[o.getX(p)>.5?s.getX(p):s.getY(p)].name;let d=0;for(let p=0;p<t.count;p++)l(p)==="head"&&(d=Math.max(d,t.getY(p)/r));const m=(lo.standingHeight-f)/(d-.569),x=new P;function c(p,g){const{x:y,y:w,z:k}=p.divideScalar(r);if(g==="head")return p.set(m*y,f+(w-.569)*m,m*k);const q=/Arm|hand/.test(g)?u+(w-.48)*2.42:w>=.266?a+(w-.266)*(f-a)/.303:w<=.09?(w-.001)*1.56:.089*1.56+(w-.09)*(a-.089*1.56)/.176;return p.set(1.36*y,q,1.39*k)}for(let p=0;p<t.count;p++){const g=n[s.getY(p)];if(g.name.startsWith("lowerLeg")&&t.getY(p)>r*.127){const y=n.findIndex(k=>k.name==="upperLeg"+g.name.slice(-1)),w=R.smoothstep(t.getY(p)/r,.127,.157);s.setX(p,y),o.setXY(p,w,1-w)}c(x.fromBufferAttribute(t,p),l(p)),t.setXYZ(p,x.x,x.y,x.z)}t.needsUpdate=!0;const h=n.map(p=>c(p.getWorldPosition(new P),p.name));for(const[p,g]of n.entries())g.position.copy(g.parent.worldToLocal(h[p])),g.updateWorldMatrix(!1,!1);return i.updateMatrixWorld(!0),i.traverse(p=>{p instanceof kt&&(p.skeleton.calculateInverses(),p.geometry.computeBoundingSphere(),p.geometry.computeBoundingBox())}),a}function po(i){const e=new re(0),t=new re(0),s=[],o=new Pe({vertexColors:!0,roughness:.78});i.traverse(c=>{c instanceof kt&&(c.material=o,c.visible=c.name!=="Distance",c.castShadow=c.receiveShadow=!0,c.boundingSphere=new Mt(new P(0,.8,0),1.42),s.push(c))});const n=s.find(c=>c.name!=="Distance"),r=n.geometry,a=r.index,f=s.find(c=>c.name==="Distance").geometry.index;n.onBeforeShadow=()=>{r.index=f},n.onAfterShadow=()=>{r.index=a};const u=r.attributes.position,l=r.attributes.uv;let d=0,m=2;for(let c=0;c<u.count;c++)l.getX(c)===1&&(d=Math.max(d,u.getY(c)),m=Math.min(m,u.getY(c)));o.onBeforeCompile=c=>{Object.assign(c.uniforms,{blink:e,grin:t,eyeHeight:{value:(d+m)/2}}),c.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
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
        #include <opaque_fragment>`)};let x=!1;return{update(c,h,p=0){e.value=1-R.smoothstep(Math.abs(c%4.3-3.8),.025,.103),t.value=h?1:0,x=p>(x?6:7);for(const g of s)g.visible=g.name==="Distance"===x,g.castShadow=g.visible&&p<12}}}function mo(i){i.customProgramCacheKey=()=>"pocket-pier-surface-1",i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function go(i){const e=i.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&mo(t),e.boundingSphere=new Mt(new P(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,n=e.morphTargetInfluences;return{update(r,a){n[s]=1-R.smoothstep(Math.abs(r%4.3-3.8),.025,.103),n[o]=a?1:0}}}function sa(i,e,t,s=!1){const o=i.scene,n=new bt,r=!!o.getObjectByName("CoveGuest"),a=r?o.getObjectByName("hips").position.y:fo(o),f=r?go(o):po(o),u=ro(o),l=ot(o),d=new Xe(o),m=new Map;function x(v,z){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(v)&&io(o,z),m.set(v,d.clipAction(z))}for(const v of["idle","walk","run","jump"]){if(!e&&(v==="jump"||v==="run"))continue;if(r&&(v==="walk"||v==="jump"||(v==="run"||v==="idle")&&o.getObjectByName("pelvis"))){x(v,Ne(o,v,a,s));continue}const M=i.animations.find(B=>B.name===v).clone();M.tracks=M.tracks.filter(B=>B.name.endsWith(".quaternion"));for(const B of M.tracks)B.name=o.getObjectByName(B.name.split(".")[0]).uuid+".quaternion";v!=="jump"&&qt(o,M,a),x(v,M)}for(const v of["sit","lounge","sprint","crouch","crouchWalk"])!e&&v!=="sit"||x(v,Ne(o,v,a,s));if((!e||r)&&x("receive",Ne(o,"receive",a)),e){const v=ot(e.scene);for(const z of["swim","treadWater","dive","glide","rise"]){const M=e.animations.find(S=>S.name.toLowerCase()===z.toLowerCase()),B=qs(v,l,M,z);if(B.tracks=B.tracks.filter(S=>!S.name.endsWith(".position")),s&&z==="treadWater"&&je(o,B),x(z,B),z==="swim"){const S=B.clone();S.name="fastSwim";for(const[D,I]of["L","R"].entries())for(const[F,_,W]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const G=S.tracks.find(X=>X.name===o.getObjectByName(F+I).uuid+".quaternion");if(!G)continue;const V=new O,ce=new O,J=new P;J[_]=1,G.times.forEach((X,ee)=>{const le=2*Math.PI*X/S.duration;V.fromArray(G.values,ee*4).multiply(ce.setFromAxisAngle(J,W*Math.sin((F==="upperArm"?1:3)*le+D*Math.PI))).normalize().toArray(G.values,ee*4)})}s&&(je(o,B),je(o,S)),x("fastSwim",S)}}}const c=m.get("jump");c&&(c.setLoop(us,1).clampWhenFinished=!0);let h,p=0,g=2,y=!1;const w=new Map,k=s?co(o):void 0;let A=0,q=0,b=1;function C(v,z,M,B){const S=Q(z),D=z==="swim"||z==="fastSwim";if(v!==h){w.clear();for(const V of m.values())V.isScheduled()&&w.set(V,V.getEffectiveWeight());const _=(h==null?void 0:h.getClip().name)??"",W=S&&Q(_)||D&&(_==="swim"||_==="fastSwim"),G=W&&h?h.time/h.getClip().duration:0;v.reset().play(),v.time=G*v.getClip().duration,A=0,q=h?W?.13:/swim|water|dive|glide|rise/i.test(z+_)?.31:z==="jump"?.075:.16:0,_==="jump"&&(S||z==="idle")&&(b=0),h=v}const I=S?M/ke[z].pace:z==="crouchWalk"?M/1.44:D?R.clamp(M/2.75,.65,1.64):1;v.timeScale=I;const F=q?R.smoothstep(A+=B,0,q):1;v.setEffectiveWeight(R.lerp(w.get(v)??0,1,F));for(const[_,W]of w)if(_!==v){if(F===1){_.stop();continue}(S&&Q(_.getClip().name)||D&&/swim/i.test(_.getClip().name))&&(_.timeScale=I*_.getClip().duration/v.getClip().duration),_.setEffectiveWeight(W*(1-F))}F===1&&w.clear()}return o.rotation.y=Math.PI,o.position.y=-a,n.add(o),{root:n,hip:a,get waving(){return g>=0&&g<1.6},get footfall(){return y},wave(v=0){(!s||!this.waving)&&(g=-v)},stopWave(){g=2,u.restore()},move(v,z,M,B=0){const S=m.get(v);if(s)C(S,v,z,M);else if(h!==S){for(const _ of m.values())_!==h&&_.isScheduled()&&_.stop();if(S.reset().setEffectiveWeight(1).play(),h){const _=/^(walk|run|sprint)$/;(_.test(v)&&_.test(h.getClip().name)||/swim/i.test(v)&&/swim/i.test(h.getClip().name))&&(S.time=h.time/h.getClip().duration*S.getClip().duration),h.crossFadeTo(S,v==="jump"?.1:v==="walk"?.22:.16,!1)}h=S}s||(S.timeScale=v==="fastSwim"?1.56:v==="walk"?R.clamp(z/1.68,.66,1.22):v==="run"?R.clamp(z/3.6,.85,1.35):1),g+=M,u.restore(),k==null||k.restore();const D=S.getClip().duration,I=S.time/D;d.update(M),k&&(b+=M,v==="jump"&&S.time<.112&&k.apply(.18*Math.sin(Math.PI*S.time/.112)**2),(Q(v)||v==="idle")&&b<.22&&k.apply(.22*R.smoothstep(b,0,.052)*(1-R.smoothstep(b,.052,.22))));const F=S.time/D;y=(v==="walk"||v==="run"||v==="sprint"||v==="crouchWalk")&&Math.floor(I*2+.5)!==Math.floor((F<I?F+1:F)*2+.5),this.waving&&u.apply(g),f.update(p+=M,this.waving||v==="lounge",B)},dispose(){d.stopAllAction(),d.uncacheRoot(o),Cs.deepDispose(n)}}}const vo=["master","sfx","music","ambient"],yo=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],xo="island-resort-3d:audio-settings",ut=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function H(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Ve(i){return i==="master"||i==="sfx"||i==="music"||i==="ambient"}function wo(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function bo(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function ko(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function pe(i){try{i.disconnect()}catch{}}function ft(i){try{i.stop()}catch{}}class Mo{constructor(e={}){T(this,"storageKey");T(this,"storage");T(this,"contextFactory");T(this,"autoUnlock");T(this,"gestureTarget");T(this,"settings");T(this,"ctx",null);T(this,"buses",null);T(this,"noiseBuffer",null);T(this,"noiseCursor",0);T(this,"voices",[]);T(this,"gestureHandler",null);T(this,"nativeUnavailable",!1);T(this,"disposed",!1);this.storageKey=e.storageKey??xo,this.storage=e.storage!==void 0?e.storage:wo(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&bo(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=ko(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!Ve(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)ft(s);for(const s of t.nodes)pe(s)}if(this.voices=[],this.buses){for(const t of vo)pe(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return Ve(e)?(this.settings[e]=H(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return Ve(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!yo.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=H(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),n=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,n),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1){return this.playSfx("footstep",{surface:e,velocity:t})}jump(){return this.playSfx("jump")}splash(){return this.playSfx("splash")}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...ut},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=H(s.master,t.master)),s.sfx!==void 0&&(t.sfx=H(s.sfx,t.sfx)),s.music!==void 0&&(t.music=H(s.music,t.music)),s.ambient!==void 0&&(t.ambient=H(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=H(e.master,t.master)),e.sfx!==void 0&&(t.sfx=H(e.sfx,t.sfx)),e.music!==void 0&&(t.music=H(e.music,t.music)),e.ambient!==void 0&&(t.ambient=H(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const n of["master","sfx","music","ambient"]){const r=s[n];typeof r=="number"&&Number.isFinite(r)&&(o[n]=H(r,ut[n]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const n=e.createGain();return n.gain.value=o,n.connect(t),n};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],n=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(n,t.currentTime,.015):o.gain.value=n}catch{o.gain.value=n}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let n=19088743;for(let r=0;r<o.length;r+=1)n=Math.imul(n,1664525)+1013904223>>>0,o[r]=n/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const n=this.ctx,r=this.buses;if(!n||!r)return;const a=r[o.bus??"sfx"],f=Math.max(e,n.currentTime),u=Math.max(.015,s),l=Math.max(20,t),d=n.createOscillator();d.type=o.type??"sine",d.frequency.setValueAtTime(l,f),o.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),f+u);const m=n.createGain(),x=Math.max(2e-4,o.gain??.15),c=Math.max(.002,Math.min(o.attack??.006,u*.4));m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(x,f+c),m.gain.exponentialRampToValueAtTime(1e-4,f+u),d.connect(m);const h=[d,m];let p=m;if(o.pan!==void 0&&typeof n.createStereoPanner=="function"){const y=n.createStereoPanner();y.pan.value=Math.max(-1,Math.min(1,o.pan)),m.connect(y),p=y,h.push(y)}p.connect(a);const g=f+u+.02;try{d.start(f),d.stop(g)}catch{for(const y of h)pe(y);return}this.voices.push({sources:[d],nodes:h,stopAt:g+.03})}noise(e,t,s={}){const o=this.ctx,n=this.buses;if(!o||!n)return;const r=n[s.bus??"sfx"],a=this.getNoiseBuffer();if(!a)return;const f=Math.max(e,o.currentTime),u=Math.max(.01,t),l=o.createBufferSource();l.buffer=a,l.loop=!1,l.playbackRate&&(l.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const d=o.createBiquadFilter();d.type=s.filter??"lowpass",d.frequency.setValueAtTime(Math.max(40,s.freq??1200),f),s.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),f+u),d.Q&&(d.Q.value=s.q??.8);const m=o.createGain(),x=Math.max(2e-4,s.gain??.15),c=Math.max(.001,Math.min(s.attack??.004,u*.5));m.gain.setValueAtTime(1e-4,f),m.gain.exponentialRampToValueAtTime(x,f+c),m.gain.exponentialRampToValueAtTime(1e-4,f+u),l.connect(d),d.connect(m);const h=[l,d,m];let p=m;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const q=o.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,s.pan)),m.connect(q),p=q,h.push(q)}p.connect(r);const g=s.playbackRate??1,y=a.length/a.sampleRate,w=Math.max(0,y-u*g-.02),k=w>.02?this.noiseCursor*.317%w:0;this.noiseCursor=(this.noiseCursor+1)%89;const A=f+u+.02;try{l.start(f,k),l.stop(A)}catch{for(const q of h)pe(q);return}this.voices.push({sources:[l],nodes:h,stopAt:A+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o){const n={bus:"sfx"};switch(e){case"uiClick":{this.tone(o,980,.06,{...n,type:"triangle",endFreq:720,gain:.16*s}),this.noise(o,.02,{...n,filter:"highpass",freq:2800,gain:.05*s});break}case"uiConfirm":{this.tone(o,784,.08,{...n,type:"triangle",gain:.13*s}),this.tone(o+.065,1046.5,.08,{...n,type:"triangle",gain:.13*s}),this.tone(o+.13,1318.5,.14,{...n,type:"triangle",gain:.14*s}),this.noise(o+.13,.16,{...n,filter:"highpass",freq:4200,gain:.03*s});break}case"footstep":{const r=this.noiseCursor*3.17+s*11;s*=.88+.18*this.variation(r+2.17);const a=.88+this.variation(r)*.24;switch(t??"sand"){case"grass":{this.noise(o,.08,{...n,filter:"bandpass",freq:1050*a,q:.72,gain:.085*s,attack:.018,playbackRate:a}),this.tone(o,140,.05,{...n,type:"sine",endFreq:95,gain:.06*s});break}case"wood":{this.tone(o,148*a,.112,{...n,type:"sine",endFreq:86*a,gain:.082*s,attack:.014}),this.noise(o,.086,{...n,filter:"bandpass",freq:780*a,q:.84,gain:.061*s,attack:.012,playbackRate:a});break}case"stone":{this.noise(o,.074,{...n,filter:"bandpass",freq:1350*a,q:.86,gain:.079*s,attack:.009,playbackRate:a}),this.tone(o,228*a,.063,{...n,type:"sine",endFreq:131*a,gain:.056*s,attack:.009});break}case"shallow_water":{this.noise(o,.15,{...n,filter:"bandpass",freq:900,endFreq:1500,q:.9,gain:.14*s,playbackRate:a}),this.tone(o,300,.09,{...n,type:"sine",endFreq:520,gain:.05*s});break}case"deep_water":{this.noise(o,.26,{...n,filter:"lowpass",freq:520,endFreq:380,gain:.18*s,attack:.03,playbackRate:a}),this.tone(o,180,.16,{...n,type:"sine",endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.11,{...n,filter:"lowpass",freq:615*a,q:.58,gain:.112*s,attack:.021,playbackRate:a});break}}break}case"jump":{this.tone(o,300,.18,{...n,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...n,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{this.noise(o,.42,{...n,filter:"lowpass",freq:2600,endFreq:420,q:.8,gain:.26*s,attack:.008}),this.noise(o+.04,.28,{...n,filter:"bandpass",freq:1500,endFreq:900,q:.7,gain:.12*s}),this.tone(o,520,.24,{...n,type:"sine",endFreq:150,gain:.08*s});break}case"golfHit":{this.noise(o,.02,{...n,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...n,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...n,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...n,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...n,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...n,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...n,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...n,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const r=[1046.5,1318.5,1568,2093];for(let a=0;a<r.length;a+=1)this.tone(o+a*.055,r[a],.11,{...n,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...n,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...n,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...n,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...n,type:"sine",gain:.08*s});break}case"victory":{const r=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[a,f,u]of r)this.tone(o+a,f,u,{...n,type:"triangle",gain:.16*s}),this.tone(o+a,f/2,u,{...n,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...n,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...n,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...n,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...n,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...n,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...n,type:"sine",gain:.05*s}),this.noise(o,.2,{...n,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const n=this.voices[o];if(n.stopAt<=t){for(const r of n.sources)ft(r);for(const r of n.nodes)pe(r)}else this.voices[s]=n,s+=1}this.voices.length=s}}const de=4,ae=16,ne=4,Be=ae*ne,So=.2,zo=30,To=64,pt=.75,Ao=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function qo(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function me(i){return 440*2**((i-69)/12)}function dt(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function Re(i,e){const t=qo(i.seed),s=i.scale,o=[];let n=0,r=Math.floor(t()*s.length);for(;n<e;){if(t()<i.density){let a=r+(Math.floor(t()*5)-2);t()<.18&&(a=Math.floor(t()*s.length)),a=Math.max(0,Math.min(s.length-1,a)),r=a;const f=i.minLength+Math.floor(t()*(i.maxLength-i.minLength+1)),u=Math.min(f,e-n),l=.55+t()*.35;o.push({step:n,midi:s[a],length:u,velocity:l})}n+=i.grid}return o}function ge(i,e){const t=i.barsPerLoop*i.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(n=>Object.freeze({step:n.step,midi:n.midi,length:n.length,velocity:n.velocity}));for(const n of o){const r=(n.step%t+t)%t;s[r].push(n)}return Object.freeze({...i,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(n=>Object.freeze(n)))})}function Co(i){return Object.freeze([...i])}const Bo=Co([ge({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:ne,stepsPerBar:ae,stepsPerBeat:de,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},Re({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},Be)),ge({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:ne,stepsPerBar:ae,stepsPerBeat:de,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},Re({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},Be)),ge({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:ne,stepsPerBar:ae,stepsPerBeat:de,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},Re({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},Be)),ge({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:ne,stepsPerBar:ae,stepsPerBeat:de,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},Re({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},Be)),ge({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:ne,stepsPerBar:ae,stepsPerBeat:de,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Ao,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),N=Bo;Object.freeze(N.map(i=>i.id));function He(i){return{id:i.id,title:i.title,tagline:i.tagline,genre:i.genre,bpm:i.bpm,key:i.key,accent:i.accent,bus:i.bus}}function We(i){return N.findIndex(e=>e.id===i)}function Ro(){return N.map(He)}function K(i){try{i.disconnect()}catch{}}function Ee(i){try{i.stop()}catch{}}function Lo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const _o=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class Po{constructor(e={}){T(this,"host");T(this,"contextFactory");T(this,"autoTick");T(this,"ctx",null);T(this,"ownsContext",!1);T(this,"noiseBuffer",null);T(this,"noiseBufferContext",null);T(this,"noiseCursor",0);T(this,"stationIndex",0);T(this,"playing",!1);T(this,"volume");T(this,"sessionGain",null);T(this,"sessionBus",null);T(this,"delaySend",null);T(this,"delayNodes",[]);T(this,"oceanNodes",[]);T(this,"oceanSources",[]);T(this,"voices",[]);T(this,"stepIndex",0);T(this,"nextStepTime",0);T(this,"timer",null);T(this,"listeners",new Set);T(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=dt(e.volume??pt,pt),e.initialStation){const t=We(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return Ro()}getStation(){return He(N[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=We(e);if(t>=0)return N[t]}return N[this.stationIndex]}getNowPlaying(){const e=N[this.stationIndex];return{...He(e),index:this.stationIndex,stationCount:N.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=We(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%N.length;this.setStation(N[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+N.length)%N.length;this.setStation(N[e].id)}return this.getNowPlaying()}setVolume(e){const t=dt(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=N[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let n=0;for(;this.nextStepTime<s+So&&n<To;){const r=this.stepIndex%t.loopSteps;let a=this.nextStepTime;t.voice.swing>0&&r%2===1&&(a+=o*t.voice.swing),this.scheduleStep(t,r,Math.max(a,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,n+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Lo(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),zo))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=N[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const n=t.voice.delay;if(n){const r=e.createDelay(Math.max(1,n.time*4));r.delayTime.value=n.time;const a=e.createGain();a.gain.value=n.feedback;const f=e.createGain();f.gain.value=n.mix,r.connect(a),a.connect(r),r.connect(s),f.connect(r),this.delaySend=f,this.delayNodes=[r,a,f]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)K(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(K(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)Ee(t);for(const t of e.nodes)K(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const n=this.voices[o];if(n.stopAt<=t){for(const r of n.sources)Ee(r);for(const r of n.nodes)K(r)}else this.voices[s]=n,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let n=625341585;for(let r=0;r<o.length;r+=1)n=Math.imul(n,1664525)+1013904223>>>0,o[r]=n/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const n of _o){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const a=e.createBiquadFilter();a.type=n.type,a.frequency.value=n.freq,a.Q.value=n.q;const f=e.createGain();f.gain.value=n.base;const u=e.createOscillator();u.type="sine",u.frequency.value=n.lfoRate;const l=e.createGain();l.gain.value=n.lfoDepth,u.connect(l),l.connect(f.gain),r.connect(a),a.connect(f),f.connect(t);try{r.start(o,n.offset),u.start(o)}catch{}this.oceanSources.push(r,u),this.oceanNodes.push(r,a,f,u,l)}}stopOceanBed(){for(const e of this.oceanSources)Ee(e);for(const e of this.oceanNodes)K(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const n=e.voice,r=e.stepsPerBar,a=t%r,f=e.chords.length,u=f>0?Math.floor(t/r)%f:0,l=e.chords[u]??[];e.drums.kick.includes(a)&&this.kick(s,n.kickGain),e.drums.snare.includes(a)&&this.snare(s,n.snareGain),e.drums.hat.includes(a)&&this.hat(s,n.hatGain),e.drums.shaker.includes(a)&&this.shaker(s,n.hatGain*.9),e.drums.rim.includes(a)&&this.rim(s,n.snareGain*.8),e.drums.tom.includes(a)&&this.tom(s,n.kickGain*.7);const d=e.bassRoots[u]??(l.length>0?l[0]:null);if(d!==null&&e.bassSteps.includes(a)){const x=e.bassFifthSteps.includes(a),c=d+n.bassOctaveShift+(x?7:0);this.bassTone(s,me(c),Math.min(o*1.8,.5),n)}l.length>0&&e.compSteps.includes(a)&&this.compChord(l,s,a,n);const m=e.melodyByStep[t];if(m)for(const x of m){const c=x.length*o,h=Math.min(1.4,Math.max(n.leadDuration,c*.92));this.leadTone(s,me(x.midi),h,x.velocity,n)}n.crackle&&(t*7+u)%5===0&&this.crackle(s)}tone(e,t,s,o,n,r={}){const a=this.ctx,f=this.sessionGain;if(!a||!f||n<=0)return;const u=Math.max(e,a.currentTime),l=Math.max(.03,s),d=a.createOscillator();d.type=o,d.frequency.setValueAtTime(Math.max(20,t),u),r.endFreq!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),u+l);const m=[d],x=[d],c=a.createGain(),h=Math.max(2e-4,n),p=Math.max(.003,Math.min(r.attack??.01,l*.4));if(c.gain.setValueAtTime(1e-4,u),c.gain.exponentialRampToValueAtTime(h,u+p),c.gain.exponentialRampToValueAtTime(1e-4,u+l),r.filterFreq!==void 0){const y=a.createBiquadFilter();y.type="lowpass",y.frequency.setValueAtTime(r.filterFreq,u),y.Q.value=.6,d.connect(y),y.connect(c),m.push(y)}else d.connect(c);if(c.connect(f),r.sendToDelay&&this.delaySend&&c.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const y=a.createOscillator();y.type="sine",y.frequency.value=5.4;const w=a.createGain();w.gain.value=r.vibratoCents,y.connect(w),w.connect(d.detune);try{y.start(u+.04),y.stop(u+l+.02)}catch{}m.push(y,w),x.push(y)}m.push(c);const g=u+l+.02;try{d.start(u),d.stop(g)}catch{for(const y of m)K(y);return}this.voices.push({sources:x,nodes:m,stopAt:g+.05})}noiseBurst(e,t,s,o,n,r,a){const f=this.ctx,u=this.sessionGain;if(!f||!u||s<=0)return;const l=this.getNoiseBuffer(f);if(!l)return;const d=Math.max(e,f.currentTime),m=Math.max(.01,t),x=f.createBufferSource();x.buffer=l,x.loop=!1;const c=f.createBiquadFilter();c.type=o,c.frequency.setValueAtTime(n,d),c.Q.value=r;const h=f.createGain(),p=Math.max(2e-4,s),g=Math.max(.001,Math.min(a,m*.4));h.gain.setValueAtTime(1e-4,d),h.gain.exponentialRampToValueAtTime(p,d+g),h.gain.exponentialRampToValueAtTime(1e-4,d+m),x.connect(c),c.connect(h),h.connect(u);const y=l.length/l.sampleRate,w=Math.max(0,y-m-.02),k=w>.02?this.noiseCursor*.293%w:0;this.noiseCursor=(this.noiseCursor+1)%83;const A=d+m+.02;try{x.start(d,k),x.stop(A)}catch{for(const q of[x,c,h])K(q);return}this.voices.push({sources:[x],nodes:[x,c,h],stopAt:A+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const n=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,n),r.frequency.exponentialRampToValueAtTime(46,n+.11);const a=s.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),n+.004),a.gain.exponentialRampToValueAtTime(1e-4,n+.2),r.connect(a),a.connect(o);const f=n+.22;try{r.start(n),r.stop(f)}catch{K(r),K(a);return}this.voices.push({sources:[r],nodes:[r,a],stopAt:f+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,n){this.tone(e,t,s,n.leadWave,n.leadGain*o,{attack:n.leadAttack,vibratoCents:n.leadVibrato,sendToDelay:!0,filterFreq:n.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,me(r),o.compDuration,o);return}if(o.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,me(e[r]),o.compDuration,o);return}const n=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*n,me(e[r]),o.compDuration,o)}}function Fo(i,e){function t(n){const r=i.createBuffer(1,i.sampleRate*7,i.sampleRate),a=r.getChannelData(0);let f=0;for(let m=0;m<a.length;m++)n&&Math.random()<7/i.sampleRate&&(f=.84),f*=.997,a[m]=(Math.random()*2-1)*(n?.035+f:1);const u=i.createBufferSource(),l=i.createBiquadFilter(),d=i.createGain();return u.buffer=r,u.loop=!0,l.type=n?"bandpass":"lowpass",l.frequency.value=n?1800:640,d.gain.value=0,u.connect(l).connect(d).connect(e),u.start(),{level(m){d.gain.setTargetAtTime(m,i.currentTime,.24)},dispose(){u.stop(),u.disconnect(),l.disconnect(),d.disconnect()}}}const s=t(!1),o=t(!0);return{surf:s,fire:o,dispose(){s.dispose(),o.dispose()}}}class oa{constructor(e=Ls){T(this,"audio",new Mo);T(this,"radio",new Po({audio:this.audio,volume:.42}));T(this,"bed");T(this,"stride",0);T(this,"lastWet",!1);T(this,"quiet",!1);this.fire=e}unlock(){this.audio.isReady()||this.audio.unlock()}silence(e){var t,s;this.quiet=e,e&&((t=this.bed)==null||t.surf.level(0),(s=this.bed)==null||s.fire.level(0),this.radio.pause())}update(e,t,s,o,n,r,a,f){const u=this.audio.getContext(),l=this.audio.getBus("ambient");if(this.quiet||!u||!l)return;this.bed??(this.bed=Fo(u,l));const d=1-R.smoothstep(s.y,.5,6);this.bed.surf.level(d*(.14+.052*Math.sin(t*.88)+.023*Math.cos(t*1.44)));const m=Math.hypot(s.x-this.fire.x,s.z-this.fire.z);if(this.bed.fire.level(r?.56*(1-R.smoothstep(m,3,14)):0),this.radio.isPlaying()&&m>10&&this.radio.pause(),s.y<0&&!this.lastWet&&o>1&&this.audio.splash(),this.lastWet=s.y<0,o<.25||s.y<-.34){this.stride=0;return}f===void 0&&(this.stride+=o*e),(f??this.stride>(o>4?1.45:1.03))&&(this.stride=0,this.audio.footstep(n?"wood":s.y<0?"shallow_water":a??(s.y<2.9?"sand":"grass"),.27+Math.random()*.075))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function aa(i){const[e,t,s,o]=await Promise.all([ye("sand",!0),ye("meadow",!0),ye("sandNR"),ye("meadowNR")]),n=new Pe({roughness:.81}),r=new re(0);return n.onBeforeCompile=a=>{a.uniforms.rainfall=r,Object.assign(a.uniforms,i,{beach:{value:e},meadow:{value:t},dune:{value:s},blade:{value:o}}),a.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),a.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall;
      ${Tt}
    `+a.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${Hs}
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
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film));`).replace("#include <opaque_fragment>",Ks)},{material:n,rainfall:r,dispose(){for(const a of[e,t,s,o])a.dispose()}}}function na(i,e=!1){const t=new Pe({vertexColors:!0,side:Ye});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=i,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{$o as I,Ko as R,oa as S,Ho as a,so as b,aa as c,Js as d,Ps as e,Uo as f,Yo as g,Xo as h,ta as i,Qo as j,it as k,Zo as l,sa as m,Le as n,Jo as o,na as p,ea as r,Ue as s};
