var fs=Object.defineProperty;var hs=(a,e,t)=>e in a?fs(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var q=(a,e,t)=>hs(a,typeof e!="symbol"?e+"":e,t);import{M as st,cq as J,g as E,d3 as Te,cJ as P,cs as at,C as gt,cA as nt,dd as us,D as vt,f as ds,ct as ps,I as Kt,S as ms,cX as he,aA as $t,a8 as zt,al as Tt,cH as Yt,a6 as ot,aW as gs,cE as vs,V as Ie,G as ys,aa as Ne,d1 as xs,B as ws,co as bs,de as ks,df as At,dg as Ms,ax as Zt,bc as Ss,K as Qt,b as $e,ag as zs,H as rt,ak as Ts,an as As,cB as qs,L as Xt,as as Rs,dh as Cs,di as Bs,b0 as Ls,a7 as _e,bY as Fs,aB as Ds,cI as Jt,cp as _s,cF as Ps,cb as Os,cL as Gs,dj as yt,cP as Is,cR as Ns,dk as js,cD as es,cU as ts}from"./three-core-Dm3gygUz.js";import{G as Vs,E as Es,R as Ws,U as Us,O as Hs}from"./three-addons-CBkKwNNr.js";import{h as Ks,g as $s,_ as Ys,a as Zs,b as Qs,c as Xs,d as Js,e as eo,f as to,i as so,u as oo,j as qt,r as no}from"./activities-CptmJmHL.js";import"./three-renderer-6_-WqkCS.js";import{c as io,s as ao}from"./island-controls-dFMCN8Un.js";import{V as ro}from"./island-libraries-CVOxOlcb.js";/* empty css              */import{d as co}from"./island-data-DzFfbCCA.js";import{O as lo}from"./rapier-BUx94i7T.js";import{s as fo,a as ho}from"./island-loop-Sl6z3Y2t.js";const uo={x:216,y:3.7,z:140},po=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(a=>({...a,y:Ks(a.x,a.z)+.067}));function jn(a,e){const t=a.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),n=.28*Math.sin(4*s),r=a.x+(2.503-o)*Math.cos(t)-n*Math.sin(t),i=a.z-(2.503-o)*Math.sin(t)-n*Math.cos(t);return{x:r,z:i,y:a.y+1.67-1.8,yaw:t}}function Rt(a,e,t,s=po[a],o=0,n=0){const i=(.098*Math.sin(1.53*e+a*2.7)+.022*Math.sin(.91*e+a))*(1-.92*Math.abs(n))+.136*n,f=1+.045*o,l=Math.sin(i),c=Math.cos(i),u=Math.sin(s.yaw),p=Math.cos(s.yaw);return t.set(p,u*l*f,u*c,s.x-u*l*f*1.67,0,c*f,-l,s.y+1.67*(1-c*f),-u,p*l*f,p*c,s.z-p*l*f*1.67,0,0,0,1)}const Ct={green:["green.","Sit under the mango trees"],camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function Vn(a,e){return Math.atan2(Math.sin(e-a),Math.cos(e-a))}const{sin:Re,cos:Ye,PI:re}=Math,Bt=65*re/180,Lt=.11,mo=a=>P.smoothstep(a,0,1);function go(a){const e=["upperLegL","lowerLegL","upperLegR","lowerLegR"].map(r=>a.getObjectByName(r));if(!e.every(r=>!!r))return;const t=e.map(r=>r.quaternion.clone()),s=new J,o=new E(1,0,0);let n=!1;return{restore(){n&&e.forEach((r,i)=>r.quaternion.copy(t[i])),n=!1},swing(r,i,f,l){const{smoothstep:c,lerp:u}=P,p=c(r,.245,.292);p&&(n=!0,e.forEach((y,h)=>{t[h].copy(y.quaternion);const d=r-(h<2==i>0?.027:0),m=c(d,.48,.69),g=c(d,.69,.96),v=u(.076,.68,f)+1.44*m-.22*g,b=u(-.084,-.05,f)+1.61*m-.28*g;y.quaternion.slerp(s.setFromAxisAngle(o,h%2?v-b:re+l-v),p)}))}}}class En{constructor(e,t=new Map,s){q(this,"stops",[]);q(this,"guestSeats",new Set);q(this,"active");q(this,"amount",0);q(this,"exiting",!1);q(this,"yaw",0);q(this,"pitch",0);q(this,"zoom",28);q(this,"requestedZoom",28);q(this,"legs");q(this,"side",1);q(this,"approach",0);q(this,"frame",new st);q(this,"rigid",new st);q(this,"hips",new J);q(this,"edge",new E);q(this,"orient",new Te(0,0,0,"YXZ"));q(this,"rotation",new J);q(this,"target",new E);q(this,"focus",new E);this.occupants=t,this.slings=s;for(const o of e)for(const n of Object.keys(Ct)){const[r,i]=Ct[n];o.id.startsWith(r)&&this.stops.push({slot:o,place:n,prompt:i})}}get slingMotion(){const e=this.amount;return e<.28?this.approach>.18?"walk":"idle":e<.66?"sit":"lounge"}get slingSpeed(){const e=Math.min(1,this.amount/.3);return Math.min(2.4,6*e*(1-e)*this.approach/(.3*this.duration))}get duration(){return this.exiting?1.84:2.16}canvas(e,t,s){var f,l;const o=(f=this.slings)==null?void 0:f[e];if(!o)return;const r=((l=this.active)==null?void 0:l.slot.id)==="grove.rest.sling"+e?P.smoothstep(this.amount,.29,.48):0,i=r*this.side*(1-P.smoothstep(this.amount,.55,.89));return Rt(e,t,s,o,r,i)}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:n}=o,[r,i,f]=n.position,l=Math.hypot(e.x-r,e.z-f);l<s&&Math.abs(i-e.y-(n.kind==="view"?0:.45))<.64&&!this.occupants.has(n.id)&&!this.guestSeats.has(n.id)&&(t=o,s=l)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);if(t){if(this.active=t,t.place==="hammock"&&this.slings){const{x:s,z:o,yaw:n}=this.slings[Number(t.slot.id.slice(-1))],r=(e.x-s)*Ye(n)-(e.z-o)*Re(n),i=(e.x-s)*Re(n)+(e.z-o)*Ye(n);this.side=i<0?-1:1,this.approach=Math.hypot(r+.18,i-this.side*.94)}this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28}}clear(){var e;(e=this.legs)==null||e.restore(),this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){var s;if(!this.active)return;(s=this.legs)==null||s.restore(),this.zoom=P.damp(this.zoom,this.requestedZoom,8,e);const t=this.slings&&this.active.place==="hammock"?(this.exiting?-1:1)/this.duration:this.exiting?-1.59:1.28;this.amount=P.clamp(this.amount+e*t,0,1),this.exiting&&this.amount===0&&this.clear()}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?P.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const n=this.seatPitch();this.pitch=s?P.clamp(this.pitch-t*o,-.65,.61):P.clamp(this.pitch-t,-Bt-n,Bt-n)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=P.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var B;if(!this.active)return 0;const{place:o,slot:n}=this.active,[r,i,f]=n.position,l=n.yaw,c=mo(this.amount),u=o==="telescope",p=o==="hammock"&&n.id.startsWith("grove.rest.sling"),y=this.focus.set(r,i+.43,f),h=e.getObjectByName("Anchor_Seat"),d=h?0:.061,m=this.target.set(r+d*Re(l),i-((h==null?void 0:h.position.y)??-Lt),f+d*Ye(l)),g=this.rotation;if(p&&this.slings){const R=Number(n.id.slice(-1)),w=this.slings[R];this.canvas(R,s,this.frame);const T=this.amount,x=this.side,k=P.smoothstep(T,0,.3),S=P.smoothstep(T,.28,.49),z=P.smoothstep(T,.51,.86),C=P.smoothstep(T,.71,1),A=.4*z+.49*C,G=this.edge.set(-.18,0,x*.94).applyAxisAngle(at.DEFAULT_UP,w.yaw);G.set(w.x+G.x,e.position.y,w.z+G.z),e.position.lerp(G,k);const F=x*.54*(1-z),D=-.18-.21*z,N=(D/1.66)**2,j=F/(.742-.213*N),H=i-w.y+.513*N+.234*j*j*(1-.66*N)+.1*(D/2.503)**2,se=x>0?-re:0;g.setFromAxisAngle(at.DEFAULT_UP,w.yaw+se),e.quaternion.slerp(g,P.smoothstep(T,.08,.33)),this.rigid.extractRotation(this.frame),this.hips.setFromRotationMatrix(this.rigid),g.setFromEuler(this.orient.set(A,se+(-re/2-se)*z,0,"YXZ")),this.hips.multiply(g),e.quaternion.slerp(this.hips,S),m.set(D,H,F).applyMatrix4(this.frame),G.set(0,(h==null?void 0:h.position.y)??-Lt,0).applyQuaternion(e.quaternion),m.sub(G),e.position.lerp(m,S),this.legs??(this.legs=go(e)),(B=this.legs)==null||B.swing(T,x,S,A),y.set(-.27,i-w.y+.36,F*.47).applyMatrix4(this.frame)}else if(p){const R=Number(n.id.slice(-1));Rt(R,s,this.frame);const w=.47;m.set(-.39,w+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new J().setFromEuler(new Te(.89,-re/2,0,"YXZ"))),y.set(-.27,w+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(m.y=i+.117,g.setFromEuler(new Te(.74,l+re,0,"YXZ"))):u||g.setFromAxisAngle(at.DEFAULT_UP,l+re);!u&&!(p&&this.slings)&&(e.position.lerp(m,c),e.position.y+=.091*Math.sin(c*re),e.quaternion.slerp(g,c));const v=!!this.slings&&!!h,b=l+this.yaw+(v?p?this.side>0?.49:re-.49:re:u?re:p?.24:o==="fire"?.685:o==="bar"?-1.66:.86),M=this.pitch+this.seatPitch();if(g.setFromEuler(new Te(M,b,0,"YXZ")),u)m.set(r+2.08*Re(l),i+1.65,f+2.08*Ye(l)),e.visible=!1,t.fov=P.lerp(t.fov,this.zoom,c);else{const R=p?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,w=y.y-i+.32,T=M>0?Math.min(R,w/Re(M)):R;m.set(0,0,T).applyQuaternion(g).add(y),e.visible=!0}return u||(t.fov=P.lerp(t.fov,p?46:42,c)),t.position.lerp(m,c),u&&(t.position.y+=1.24*c*Math.sin(re*c)),t.quaternion.slerp(g,c),u?c:0}}const Ce=(a,e,t)=>{const s=Math.min(1,Math.max(0,(t-a)/(e-a)));return s*s*(3-2*s)},{sin:ge,cos:Ze,exp:Ft}=Math;function vo(a){return 18-.019*a*a+2.6*ge(a*.151)+1.16*ge(.37*a)+.32*ge(.93*a)}function ss(a,e){const t=e-vo(a),s=ge(a*.41+e*.31)*Ze(e*.52)+.56*Ze(.62*a+e*.22),o=ge(.14*a+.077*e)*Ze(e*.19)+.4*ge(.31*a-.09*e),n=Ft(-((a-13)**2+(e+5)**2)/140)+.7*Ft(-((a+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*Ce(-9,-50,t)+Ce(0,-8,t)*(.105*s+.8*o+2.17*n)):.126*t+.055*s*Ce(0,5,t)+Ce(4,22,t)*(1.4+.33*s+1.24*o+1.7*ge(a*.082)**2)+Ce(15,64,t)*(3.2*ge(a*.129+e*.093)+1.1*Ze(e*.14))}const os=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],yo={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function xo([a,e,t,s]){return{x:e,z:t,r:s*yo[a]}}os.map(xo);const Qe={x:.22,z:8.88};function wo(a=os[0]){const[,e,t,s,,o]=a;return{x:e+s*(Math.cos(o)*Qe.x+Math.sin(o)*Qe.z),z:t+s*(Math.cos(o)*Qe.z-Math.sin(o)*Qe.x),r:2.78*s}}function Wn(){return new Vs().loadAsync($s)}function Un(a,e,t,s){const o=a.material.clone(),n=t==="Crown",r=t==="Palm",i=n&&(e==="Bush"||e==="Shrub");i&&o.color.setRGB(.54,.66,.94),r&&o.color.multiply(new gt(.83,.88,1.12)),n&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const f=t==="Sedge",l=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),l&&(o.customProgramCacheKey=()=>r?"palm-sway":i?"olive-sway":f?"meadow":n?"canopy-sway":"leaf-sway",o.onBeforeCompile=c=>{c.uniforms.gardenTime=s,c.vertexShader=`uniform float gardenTime;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${f?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${f?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${n?".18":".38"});`),r&&(c.vertexShader=`varying vec3 palmLocal;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 palmLocal=position;`),c.fragmentShader=`varying vec3 palmLocal;
`+c.fragmentShader.replace("#include <roughnessmap_fragment>",`
          #include <roughnessmap_fragment>
          float trunk=smoothstep(.006,.052,diffuseColor.r-diffuseColor.g);
          float t=clamp(palmLocal.y/6.12,0.,1.);
          vec2 radial=palmLocal.xz-vec2(1.64*smoothstep(0.,1.,t)+.30*sin(t*5.),.28*sin(4.*t));
          float a=atan(radial.y,radial.x);
          float fibre=sin(34.*a+2.1*sin(9.*a+6.*palmLocal.y)+sin(22.*palmLocal.y+3.*a));
          float streak=sin(63.*a+sin(11.*a+14.*palmLocal.y)+palmLocal.y*5.);
          float grain=(fibre*.59+streak*.41)*(1.-smoothstep(4.,18.,length(vViewPosition)));
          diffuseColor.rgb*=1.+trunk*(.126*grain-.11*smoothstep(.68,.94,grain));
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(r||n)&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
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
            float thickness = ${i?"(.016+.984*open*open)":"(.20+.80*open)"}*leafMask;
            float lightness=smoothstep(.025,.44,diffuseColor.g);
            vec3 spring=mix(vec3(.61,.99,1.18),vec3(.74,1.24,.88),lightness);
            outgoingLight*=mix(vec3(1.),spring,leafMask);
            vec3 glowing = mix(vec3(.07,.45,.15),vec3(${i?".65,.94,.14":".65,1.02,.16"}),open);
            outgoingLight+=sun*glowing*thickness*(transmission*.17+rim*.081);
          #endif
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:bo,min:Dt}=Math,ko=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function Mo(a,e=!1){const t=ko.map(([o,n,r,i])=>{const f=a(o,n);return{x:o,z:n,r,h:e?Dt(i*1.14,-f*.69):i,bottom:f}}).filter(o=>o.h>.1);function s(o,n){let r=a(o,n);if(n>7||n<-50||Math.abs(o)>29)return r;for(const i of t){const f=((o-i.x)**2+(n-i.z)**2)/i.r**2;if(f<1.69){const l=i.bottom+i.h+Dt(.62,i.r*.26);r=bo(r,P.lerp(l,r,P.smoothstep(f,.6,1.69)))}}return r}return{ground:a,reefFloor:s,gardens:t}}Mo(ss);const So=`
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
`,zo=`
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
`;function Hn(a,e,t){const s=e==="living"?new nt({vertexColors:!0,roughness:.71}):new us({vertexColors:!0,side:e==="grass"||e==="fish"?vt:ds});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=a;const n=e==="grass"?`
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
    `);const r=e==="stone"?zo:e==="living"?So:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const To=Object.assign({"../../assets/cove/paint/cumulus.png":so,"../../assets/cove/paint/meadow.png":to,"../../assets/cove/paint/meadowNR.png":eo,"../../assets/cove/paint/sand.png":Js,"../../assets/cove/paint/sandNR.png":Xs,"../../assets/cove/paint/splat.png":Qs,"../../assets/cove/paint/teak.png":Zs,"../../assets/cove/paint/teakNR.png":Ys});async function Pe(a,e=!1){const t=await new ps().loadAsync(To["../../assets/cove/paint/"+a+".png"]);return t.wrapS=t.wrapT=Kt,t.anisotropy=4,e&&(t.colorSpace=ms),t}const ns=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,Ao=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,qo=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,_t={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function Ro(a){const e=new DataView(a),t=new Map,s=[],o=[],n=[];for(let f=320;f<a.byteLength;f+=10){const l=e.getUint16(f+4,!0)*2*Math.PI/65535,c=e.getInt16(f+6,!0)*Math.PI/65534;t.set(e.getUint32(f,!0),s.length/3),s.push(Math.cos(c)*Math.sin(l),Math.cos(c)*Math.cos(l),-Math.sin(c)),o.push(e.getInt8(f+8)/16,e.getInt8(f+9)/48)}const r=new Map;for(const[f,l]of Object.entries(_t)){const c=n.length;for(const u of l)for(let p=1;p<u.length;p++)for(const y of[u[p-1],u[p]]){const h=t.get(y);if(h===void 0)throw Error("Missing star "+y);n.push(h)}r.set(f,{start:c,count:n.length-c})}const i=fo.map(f=>{const l=f==="Ursa Major"?"Big Dipper":f,c=Array.from(new Set(_t[l].flat()),u=>new E().fromArray(s,3*t.get(u)));return{name:f,sources:c,...r.get(l),stars:c.map(()=>new E),center:new E}});return{positions:s,light:o,links:n,lookup:t,guides:i}}const Co=Date.UTC(2e3,0,1,12),Pt=ho.map(({utc:a})=>18.697375+24.065709824279*((a-Co)/864e5));function Bo(a,e,t=0){const s=(a+12)%24-12,o=((Pt[t]??Pt[0])+1.00273790935*s)*Math.PI/12,n=Math.cos(o),r=Math.sin(o),i=Math.cos(Math.PI/10),f=Math.sin(Math.PI/10);return e.set(n,-r,0,0,i*r,i*n,-f,0,f*r,f*n,i,0,0,0,0,1)}function Lo(a,e){a.center.set(0,0,0);for(let t=0;t<a.stars.length;t++)a.center.add(a.stars[t].copy(a.sources[t]).transformDirection(e));return a.center.normalize(),a}const Fo=Math.cos(5*Math.PI/180);function Kn(a,e,t){let s,o=Fo;for(const n of a){const r=n.center.dot(e);r>o&&!n.stars.some(i=>i.y<.07||t(i))&&!t(n.center)&&(s=n,o=r)}return s}class $n{constructor(){q(this,"focus");q(this,"seconds",0)}get ready(){return this.seconds>=2.5}step(e,t){(!e||e!==this.focus)&&(this.seconds=0,this.focus=e);const s=this.ready;return e&&(this.seconds+=t),!s&&this.ready}}async function Do(a,e,t,s,o=new he(new Ie(0,0,0,0))){const{positions:n,light:r,links:i,guides:f}=Ro(await(await fetch(oo)).arrayBuffer()),l=document.createElement("canvas");l.width=256,l.height=128;const c=l.getContext("2d");c.drawImage(t.image,0,0,256,128);const u=c.getImageData(0,0,256,128).data;function p(z){const C=Math.floor((Math.atan2(z.x,-z.z)/(2*Math.PI)+.5)*256)%256,A=Math.floor((1-Math.max(0,z.y)*.78-.018)*128),G=P.smoothstep(z.z,.7,.92)*Math.max(0,e.phase.value-1),F=u[(256*A+C)*4]*(1-.92*G);return o.value.x>.34||z.dot(s)>.996||F>213}const y=new he(0),h=new st,d=new $t,m={ink:y,rotationSky:{value:h},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},g=.77,v=`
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
      cover*=1.-.92*smoothstep(.7,.92,dir.z)*max(0.,phase-1.);
      opacity=smoothstep(1.21,1.94,phase)*smoothstep(.04,.26,dir.y)*(1.-.91*cover)
        *(1.-smoothstep(.975,.999,dot(dir,moon)));
      opacity*=1.-smoothstep(.04,${g},weather.x);
      float v=photometry.x,b=clamp((photometry.y+.12)/1.8,0.,1.);
      starlight=mix(vec3(.63,.82,1.),vec3(1.,.63,.31),b);
      float brightness=clamp((6.6-v)/6.5,.0,1.);
      starlight*=(.94+7.7*brightness*brightness)*(.93+.07*sin(seconds*2.+position.y*613.));
      gl_PointSize=3.25+8.8*brightness*brightness;
    }`,b=new zt;b.setAttribute("position",new Tt(n,3)),b.setAttribute("photometry",new Tt(r,2));const M=new zt;M.setAttribute("position",b.attributes.position),M.setAttribute("photometry",b.attributes.photometry),M.setIndex(i);const B={uniforms:m,vertexShader:v,transparent:!0,blending:gs,depthWrite:!1},R=new Yt(b,new ot({...B,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),w=new vs(M,new ot({...B,fragmentShader:`
    varying float opacity;
    uniform float ink;
    void main(){gl_FragColor=vec4(.66,.93,1.,opacity*ink);}
  `}));R.name="Island stars",w.name="Constellation guides";for(const z of[R,w])z.frustumCulled=!1,z.renderOrder=-390,a.add(z);let T=!0,x=0;function k(z){if(Bo(z,h,x),d.setFromMatrix4(h).transpose(),R.visible=e.phase.value>1.21&&e.below.value===0&&o.value.x<g,R.visible)for(const C of f)Lo(C,h);w.visible=!1}function S(){if(!(!R.visible||o.value.x>.34))return f[0].stars}return{skyInverse:d,update:k,orion:S,guides:f,obscured:p,setDate(z){x=z},get visible(){return T&&R.visible&&o.value.x<.34},reveal(z,C){M.setDrawRange(z.start,z.count),y.value=.65*C,w.visible=T&&R.visible&&C>0},toggle(){T=!T},dispose(){a.remove(R,w),b.dispose(),M.dispose(),R.material.dispose(),w.material.dispose()}}}const me=6e4,Oe=2.25,je=5/Oe*me,tt=je+14*me,Ot=tt+je;class Yn{constructor(e,t=12){q(this,"epoch");const s=(t%24+24)%24;this.epoch=e-(s<5?s*me/Oe:s<19?je+(s-5)*me:tt+(s-19)*me/Oe)}hour(e){const t=(e-this.epoch)%Ot,s=t<0?t+Ot:t,o=s<je?s*Oe/me:s<tt?5+(s-je)/me:19+(s-tt)*Oe/me;return Math.round(o*1e10)/1e10%24}}function _o(){const a=new E,e=new E,t=new E,{cos:s,sin:o,PI:n}=Math,r=P.smoothstep;function i(f){const l=Math.abs(f-12),c=r(l,3.5,5.4),u=r(l,5.7,7.8),p=(f-6)*n/12,y=s(p),h=o(p);a.set(.83*y+.35*h,.79*h,(.69+.42*r(-y,0,1))*y*y-.71*h).normalize();const d=(f<12?f+24:f)-19.25,m=P.clamp(d/9.5,-.25,1.25)*n;e.set(.85*s(m)-.42*o(m),.62*o(m),.53-.24*o(m)).normalize();const g=r(l,6.15,7.2);return t.lerpVectors(a,e,g),t.y=Math.max(t.y,.075),t.normalize(),c+u}return{solar:a,lunar:e,key:t,sample:i}}async function Zn(a,e,t=!1,s=!1){const o=await Pe("cumulus");o.wrapT=ys;const n=_o(),r=new he(new Ie(0,0,0,0)),i=await Do(a,e,o,n.lunar,r);let f=0;const l=new Ne(new xs(405,48,24),new ot({defines:s?{LAGOON_SKY:1}:{},side:ws,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:i.skyInverse},solar:{value:n.solar},lunar:{value:n.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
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
        // A break in the clear-night cloud bank over the southern sea.
        // Crux culminates only nine degrees above this horizon at 18° N.
        cover*=1.-.92*smoothstep(.7,.92,r.z)*night;
        #ifdef LAGOON_SKY
          // Warm light grazes the cloudbank from below at dawn. At the
          // western crossing the low sky holds a thinner amber edge.
          float evening=gold*(1.-night);
          float sunrise=smoothstep(.05,.72,solar.x);
          float belt=exp(-abs(h-.083)*10.);
          vec3 ember=mix(vec3(1.43,.47,.12),vec3(1.22,.36,.38),sunrise);
          vec3 high=mix(vec3(.071,.115,.32),vec3(.147,.111,.35),sunrise);
          vec3 wash=mix(ember,high,smoothstep(.01,.51,h));
          wash+=vec3(1.12,.39,.09)*belt*veil;
          col=mix(col,wash,.79*evening);
          col=mix(col,vec3(.044,.263,.58),.42*(1.-gold)*smoothstep(.09,.58,h));
          col=mix(col,mix(vec3(.033,.106,.251),vec3(.006,.013,.057),
              smoothstep(.0,.5,h)),night*.56);
          float lining=pow(clamp(1.08-cloud.r,0.,1.),1.65)*smoothstep(.13,.91,cloud.g+.28*cloud.b);
          vec3 litCloud=mix(vec3(.226,.102,.192),vec3(1.75,.64,.185)+sunrise*vec3(.26,.04,.39),
            clamp(.26*cloud.b+.48*cloud.g+.28*veil+.46*lining,0.,1.));
          puff=mix(puff,litCloud,evening);
          puff+=lining*(vec3(1.2,.39,.08)*evening+.27*veil*vec3(1.,.96,.89))*(1.-night);
          puff*=1.-.28*(1.-gold);
          cover*=.85+.15*smoothstep(.21,.62,h);
          col=mix(col,vec3(.043,.283,.724),.65*(1.-gold)*smoothstep(.01,.35,h));
        #endif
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
        #ifdef LAGOON_SKY
          col+=vec3(1.38,.51,.082)*pow(s,55.)*evening*(.52+.5*belt);
          col+=vec3(3.7,2.,.84)*smoothstep(.99894,.99924,s)*evening*smoothstep(-.12,.015,solar.y);
        #endif
        float m=max(0.,dot(r,lunar));
        col+=vec3(.49,.78,1.)*(.12*pow(m,9.)+.58*pow(m,142.)+3.2*smoothstep(.99938,.99959,m))
          *night*smoothstep(-.05,.08,lunar.y)*(1.-.78*cover);
        #ifdef LAGOON_SKY
          if(night>0. && m>.88){
            float skyGlow=smoothstep(-.05,.08,lunar.y)*night*(1.-.8*cover);
            col+=skyGlow*vec3(.118,.3,.64)*(.41*pow(m,39.)+1.07*pow(m,629.));
            if(m>.99862){
              float maria=dustField((r-lunar)*113.+vec3(11.,2.,6.));
              vec3 sphere=vec3(.98,1.18,1.36)*(.88+.84*maria);
              col=mix(col,sphere,skyGlow*smoothstep(.99862,.99883,m));
            }
          }
        #endif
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
    }`}));l.frustumCulled=!1,l.renderOrder=-400,a.add(l);const c=new bs,u=new ks;c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.025,c.shadow.bias=-21e-5,c.shadow.radius=2.65;const p=t?new At(9227503,46,545):new Ms(9227503);a.fog=p,a.add(u,c,c.target);function y(w){e.phase.value=w,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][w]).normalize(),t&&w===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&w===1&&e.sunDir.value.set(.83,.24,.52).normalize(),n.solar.copy(e.sunDir.value),n.lunar.copy(e.sunDir.value),c.color.set([16769207,16758133,11193087][w]),c.intensity=[5.61,4.42,.69][w],u.color.set([9614847,11582975,9943039][w]),u.groundColor.set([7695006,8552113,11246536][w]),u.intensity=[1.01,.97,.64][w],s&&w===0&&(u.groundColor.set(14065284),u.intensity=1.28)}const h=(w,T,x)=>[w,T,x].map(k=>new gt(k)),d=s?h(16770497,16756843,11587327):h(16769207,16758133,11193087),m=s?h(11980287,12699647,10074879):h(9614847,11582975,9943039),g=s?h(15186839,16755319,11639733):h(7695006,8552113,11246536),v=s?h(12049653,16755843,3430528):h(14276592,16764077,2705027),b=h(162730,162730,410464);function M(w,T){const x=e.phase.value;w.copy(T[0]).lerp(T[1],Math.min(1,x)).lerp(T[2],Math.max(0,x-1))}function B(w,T,x){const k=e.phase.value;return k<=1?P.lerp(w,T,k):P.lerp(T,x,k-1)}function R(w){f=w,e.phase.value=n.sample(w),e.sunDir.value.copy(n.key),M(c.color,d),M(u.color,m),M(u.groundColor,g);const T=P.smoothstep(n.solar.y,-.06,.19),x=P.smoothstep(n.lunar.y,-.05,.18);c.intensity=(s?B(4.35,4.17,.84):B(5.61,4.42,.69))*(T+x),u.intensity=s?B(1.19,1.04,.68):B(1.01,.97,.64)}return y(0),{light:y,time:R,sun:c,bounce:u,weather:r.value,get phase(){return e.phase.value},toggleStars:i.toggle,orion:i.orion,starscape:i,quality(w){var x;c.castShadow=w>0;const T=w===3?3072:w===2?2048:1024;c.shadow.mapSize.width!==T&&((x=c.shadow.map)==null||x.dispose(),c.shadow.map=null,c.shadow.mapSize.set(T,T))},follow(w){if(i.update(f),M(p.color,e.below.value?b:v),p instanceof At){const x=P.smoothstep(w.position.y,80,380);p.near=e.below.value?0:(s?19:46)+x*2400,p.far=e.below.value?63:(s?B(454,385,324):B(612,755,534))+x*2400}else p.density=e.below.value?.027:B(.006,.008,.011);const T=c.target.position;if(T.set(Math.round(w.position.x/4)*4,0,Math.round(w.position.z/4)*4-6),t){const x=w.position.y>700,k=c.shadow.mapSize.width,S=x?850:w.position.y>90?145:k<=1024?16:k<=2048?30:43,z=c.shadow.camera;z.right!==S&&(Object.assign(z,{left:-S,right:S,top:S,bottom:-S,far:S*5}),z.updateProjectionMatrix()),x?T.set(0,0,0):T.y=Math.round(Math.max(0,w.position.y-5)/4)*4,c.position.copy(T).addScaledVector(e.sunDir.value,S*2.4),c.shadow.normalBias=x?.52:.035;return}c.position.copy(T).addScaledVector(e.sunDir.value,88)},dispose(){i.dispose(),c.shadow.dispose(),o.dispose(),a.remove(l,c,c.target,u),l.geometry.dispose(),l.material.dispose()}}}const Po=`
varying vec2 screen;
varying vec3 direction;
uniform sampler2D sceneMap, sceneDepth, mirror, patterns, bathymetry, contactMap;
uniform vec3 plunge;
uniform float plaza;
uniform mat4 skiffInverse;
uniform vec2 pixel,rangeZ,maskCenter;
uniform vec4 field;
uniform vec4 weather;
uniform float wide,altitude,scoped,localReef,skyOnly,surfaceDetail;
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
  return 1.-ao*(.054+.013*localReef);
}
vec3 glimmer(vec3 r,vec3 n){
  vec3 halfDir=normalize(sunDir-r);
  float glitter=max(0.,dot(halfDir,n));
  float sun=max(0.,dot(sunDir,reflect(r,n)));
  vec3 light=lit(vec3(1.24,1.19,1.),vec3(1.72,.87,.47),vec3(.35,.77,1.6));
  return light*(9.4*pow(glitter,5370.)+.26*pow(sun,85.)+.093*pow(sun,8.));
}
${ns}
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
  glass+=sun*vec3(.22,.83,.77)*(surfaceDetail>0.?surfaceDetail*poolLight(p*2.6+n.xz,seconds):0.);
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
  if(localReef>.5 && !pond){
    // Looking down a wave opens a jade window. The long path through
    // the lip of the same wave is sapphire, even above a pale sand bar.
    float ray=smoothstep(.08,.78,-dot(r,n));
    float shelf=smoothstep(.035,.62,depth);
    float sapphire=smoothstep(1.52,9.3,pool+.61*(cell.b-.5));
    vec3 jadeBed=mix(vec3(.002,.725,.49),vec3(.002,.184,.443),sapphire);
    vec3 crown=mix(vec3(.001,.137,.391),vec3(.002,.043,.217),sapphire);
    float sunlit=mix(.73,1.08,shadow)*lit(.97,.89,.22);
    vec3 body=mix(crown,jadeBed,smoothstep(.09,.77,ray))*sunlit*(.69+.64*cell.b);
    float clear=window*(1.-smoothstep(1.1,4.2,pool));
    vec3 filtered=liquid*vec3(.54,.97,1.08);
    liquid=mix(liquid,mix(body,filtered,.135+.55*clear),shelf*(1.-.62*inlet));
    // Project the moving cell boundaries onto the refracted hit, rather
    // than scrolling them on the viewing plane or over the dry foreground.
    if(surfaceDetail>0. && hit<38. && depth<6.){
      vec2 bed=eye.xz+through*r.xz-sunDir.xz*depth*.37;
      vec2 swirl=grain(bed*.13+seconds*vec2(.008,-.013)).gb-.5;
      vec2 lens=bed*.107+swirl*.071+n.xz*.033;
      float line=texture2D(patterns,lens+seconds*vec2(.004,.003)).a;
      float caustic=1.-smoothstep(.0,.119,line);
      if(surfaceDetail>.8){
        float twin=texture2D(patterns,lens.yx*1.63+swirl*.054-seconds*.009).a;
        caustic+=.19*(1.-smoothstep(.0,.108,twin));
      }
      float litBed=smoothstep(.09,.64,depth)*(1.-smoothstep(2.7,6.1,depth));
      liquid+=vec3(.196,.69,.226)*caustic*surfaceDetail*litBed*sunlit*
        (.17+.95*ray)*(.39+.92*cell.g)*(1.-.92*weather.x)*(1.-smoothstep(19.,37.,hit));
    }
  }
  vec2 uv=.5+(vec2(screen.x,1.-screen.y)-.5)*.83+n.xz*vec2(.092,.21)*(1.-fade*.74);
  vec3 reflection=skyOnly>.5
    ?mix(vec3(.53,.78,1.),vec3(.04,.1,.16),max(0.,phase-1.))
    :texture2D(mirror,clamp(uv,.002,.998)).rgb;
  // Sky reflection is filtered by the local tint at grazing incidence.
  // Narrow, shaded inlets carry the colour of their banks through the sheen.
  float enclosure=pond?.64:inlet*.84;
  float angle=clamp(1.+r.y,0.,1.);
  float bandLight=pow(max(0.,dot(normalize(vec3(r.x,.3,r.z)),normalize(vec3(sunDir.x,.3,sunDir.z)))),3.);
  float veil=angle*angle;
  float blueWater=smoothstep(4.5,12.,pool)*(1.-inlet);
  float reflected=(1.-window*.42)*clamp(.024+.22*fresnel+.145*veil+.13*n.z,0.,.72);
  reflected*=1.-.37*blueWater;
  if(localReef>.5){
    // Leave a narrow mirror at grazing angles and break up bright sky
    // reflections, so the near coral retains its local colour.
    float crest=smoothstep(.48,.96,cell.g+2.2*n.x);
    reflected*=.17+.83*crest+.32*fresnel;
    reflection*=vec3(.48,.81,1.04);
  }
  if(pond)reflected=.23+.23*veil;
  vec3 tint=mix(vec3(.68,.98,1.),vec3(.21,.64,.88),enclosure);
  liquid=mix(liquid,reflection*tint,reflected*(1.-.36*enclosure-.48*canyon));
  vec3 sheen=lit(mix(vec3(.66,1.,1.29),vec3(1.76,1.24,1.11),bandLight),vec3(1.31,.55,.31),vec3(.06,.14,.29));
  sheen*=1.-.59*localReef;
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
  // A lacy run-up stays visible over distant low-angle sand.
  if(localReef>.5&&!pond){
    float comb=contact+.072*(fray-.5)+.036*sin(p.x*.91+seconds*1.3);
    float fringe=1.-smoothstep(.023,.076+aa,abs(comb-.092));
    foam=max(foam,fringe*(.55+.75*cell.g)*(1.-smoothstep(.13,.46,bottom)));
  }
  vec3 white=vec3(1.14,1.95,2.08)*light*mix(.65,1.,shadow);
  if(localReef>.5)white=vec3(2.36,2.41,2.29)*lit(1.,.87,.14)*mix(.73,1.,shadow);
  if(pond)foam*=.19;
  liquid=mix(liquid,white,clamp(foam,0.,1.)*(1.-smoothstep(24.+19.*localReef,96.,sea)));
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
}`;function Oo(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function n(i,f,l){const c=Math.floor(i),u=Math.floor(f),p=(d,m)=>o[(d&31)+32*(m&31)],y=P.smootherstep(i-c,0,1),h=P.smootherstep(f-u,0,1);return P.lerp(P.lerp(p(c%l,u%l),p((c+1)%l,u%l),y),P.lerp(p(c%l,(u+1)%l),p((c+1)%l,(u+1)%l),y),h)}for(let i=0;i<256*256;i++){const f=i%256/256,l=Math.floor(i/256)/256,c=n(f*8,l*8,8),u=n(l*16,f*16,16),p=n(f*32,l*32,32);let y=9,h=9;const d=f*11,m=l*11;for(let g=Math.floor(m)-1;g<=Math.floor(m)+1;g++)for(let v=Math.floor(d)-1;v<=Math.floor(d)+1;v++){const b=(v+11)%11+32*((g+11)%11),M=Math.hypot(v+.09+.82*o[b]-d,g+.09+.82*o[b+16]-m);M<y?(h=y,y=M):M<h&&(h=M)}s.set([255*(.64*c+.36*p),255*(.67*u+.33*p),255*(.66*c+.34*u),255*Math.min(1,h-y)],i*4)}const r=new Zt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=Kt,r.magFilter=Qt,r.minFilter=Xt,r}function Qn(a,e){const t=new he(new Ie(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let L=0;L<s.length;L++){const $=-ss((L%512+.5)*236/512-118,(Math.floor(L/512)+.5)*242/512-144);s[L]=Math.round(255*P.clamp($/22,0,1))}const o=new Zt(s,Math.sqrt(s.length),Math.sqrt(s.length),Ss);o.minFilter=o.magFilter=Qt,o.needsUpdate=!0;const n=new $e(1,1,{type:rt,samples:4,depthTexture:new zs(1,1,Ts)}),r=new As(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const i=new qs({side:vt,fog:!1}),f=new $e(1536,1536,{generateMipmaps:!0,minFilter:Xt,depthBuffer:!1}),l=new gt(0),c=(e==null?void 0:e.plunge)??wo(),u=new _e,p=new _e(0,-6),y={value:0},h={value:0},d={value:1},m={value:0},g={value:0},v={value:1};let b;const M=e?new Ie(700.5,700.5,1401,1401):new Ie(118,144,236,242);let B=!1;const R=new $e(1,1,{type:rt}),w=new he(R.texture),T=new Rs,x=new Cs,k=new Bs,S=new _e,z=new st,C=new $t,A=new E,G=new E,F=new _e,D=Oo(),N=[new Ds(new E(0,1,0),0)],j=new Ne(new Ls(2,2),new ot({uniforms:{...a,plaza:g,surfaceDetail:v,scoped:y,localReef:d,rangeZ:{value:u},maskCenter:{value:p},wide:{value:+!!e},altitude:m,field:{value:M},contactMap:{value:f.texture},plunge:{value:new E(c.x,c.z,c.r)},bathymetry:{value:o},eye:{value:A},ip:{value:z},rot:{value:C},sceneMap:{value:n.texture},sceneDepth:{value:n.depthTexture},pixel:{value:S},mirror:w,skyOnly:h,patterns:{value:D},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:Po,depthTest:!1,depthWrite:!1}));j.frustumCulled=!1,x.add(j);const{bloom:H,output:se}=Go(!0);let Z,X=1,_=0,V=0,I=0,U=!0,O=0,W=0;return{weather:t.value,buffers:{source:n,contactMap:f,bounce:R,bloom:H},async prewarm(L,$,Q,oe){const ue=L.getRenderTarget(),Y=L.clippingPlanes,ne=[];try{if(oe&&(n.samples=Math.min(oe.samples,L.capabilities.maxSamples)),L.setRenderTarget(n),ne.push(L.compileAsync($,Q)),ne.push(L.compileAsync(x,k)),L.initTexture(D),L.initTexture(o),(oe==null?void 0:oe.reflection)!==0){L.setRenderTarget(R),L.clippingPlanes=N,T.copy(Q),e&&T.layers.disable(7);const Ae=new Jt;$.traverse(we=>{we.layers.test(T.layers)&&we instanceof Ne&&Ae.children.push(we)}),ne.push(L.compileAsync(Ae,T,$))}}finally{L.clippingPlanes=Y,L.setRenderTarget(ue)}await Promise.all(ne)},render(L,$,Q,oe,ue=!1,Y){var Mt,St;y.value=Number(ue),h.value=Number(ue||(Y==null?void 0:Y.reflection)===0),w.value=h.value?null:R.texture,L.toneMapping=Fs,L.toneMappingExposure=.98,v.value=io(Y),H.enabled=(Y==null?void 0:Y.bloom)??(oe==null?void 0:oe.bloom)??!0;const ne=L.getRenderTarget();L.getDrawingBufferSize(F);const Ae=d.value&&L.capabilities.maxSamples>=4&&F.x>=1440;if(!Y&&Ae){const He=performance.now(),be=He-_;if(_=He,be>0&&be<100&&(I+=be,++V===90)){const Ke=I/V;O=Ke>17.1?O+1:0,W=Ke<11?W+1:0,O>=2&&(U=!1),W>=6&&(U=!0),I=V=0}}const we=Ae&&U,xt=Y?ao(Y,F.x,F.y,!!we,L.getPixelRatio()):we?Math.min(4/3,2560/F.x,1440/F.y):Math.min(1,[1024,1440,1920][(oe==null?void 0:oe.quality)??2]/F.x),ve=Math.max(1,Math.round(F.x*xt)),ye=Math.max(1,Math.round(F.y*xt));Z||(Z=new Es(L,new $e(ve,ye,{type:rt,depthBuffer:!1})),Z.setPixelRatio(1),Z.addPass(new Ws(x,k)),Z.addPass(H),Z.addPass(se));const wt=ve!==n.width||ye!==n.height;wt&&Z.setSize(ve,ye);const Ue=H.enabled?(Y==null?void 0:Y.shadow)===2?.67:1:0;(wt||Ue!==X)&&(X=Ue,H.setSize(Math.max(32,Math.round(ve*Ue)),Math.max(32,Math.round(ye*Ue))));const bt=Y?Math.min(Y.samples,L.capabilities.maxSamples):4;n.samples!==bt&&(n.dispose(),n.samples=bt),n.setSize(ve,ye);const kt=(Y==null?void 0:Y.contact)??1536,it=(Y==null?void 0:Y.reflection)??.45;if(f.setSize(kt,kt),R.setSize(Math.max(1,Math.ceil(ve*it)),Math.max(1,Math.ceil(ye*it))),S.set(1/ve,1/ye),L.setRenderTarget(n),L.render($,Q),e&&(b??(b=$.getObjectByName("village Fountain")),g.value=+(!!(b!=null&&b.visible)&&!!((Mt=b.parent)!=null&&Mt.visible))),A.copy(Q.position),C.setFromMatrix4(Q.matrixWorld),z.copy(Q.projectionMatrixInverse),u.set(Q.near,Q.far),m.value=e?P.smoothstep(A.y,220,690):0,e&&(p.set(Math.round(A.x),Math.round(A.z)),r.position.set(p.x,.18,p.y)),!ue&&!a.below.value&&m.value<.999){T.copy(Q),e&&T.layers.disable(7),T.zoom=.83,T.updateProjectionMatrix(),T.position.y*=-1,Q.getWorldDirection(G),G.y*=-1,T.lookAt(G.add(T.position));const He=L.clippingPlanes,be=L.shadowMap.autoUpdate;if(L.shadowMap.autoUpdate=!1,!B){for(const le of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(St=$.getObjectByName(le))==null||St.traverse(qe=>{qe instanceof Ne&&!qe.userData.submerged&&qe.layers.enable(8)});B=!0}const Ke=$.overrideMaterial,ls=$.background;$.overrideMaterial=i,$.background=l,L.setRenderTarget(f);try{L.render($,r)}finally{$.overrideMaterial=Ke,$.background=ls,L.shadowMap.autoUpdate=be}if(it){L.shadowMap.autoUpdate=!1,L.clippingPlanes=N;const le=$.getObjectByName("Coral gardens"),qe=le==null?void 0:le.visible;le&&(le.visible=!1),L.setRenderTarget(R);try{L.render($,T)}finally{le&&(le.visible=!!qe),L.clippingPlanes=He,L.shadowMap.autoUpdate=be}}}L.setRenderTarget(ne),Z.render(0)},dispose(){Z==null||Z.dispose(),H.materialHighPassFilter.dispose(),H.dispose(),se.dispose(),D.dispose(),o.dispose(),n.dispose(),i.dispose(),f.dispose(),R.dispose(),j.material.dispose(),j.geometry.dispose()}}}function Go(a=!0){const e=new Us(new _e(1,1),a?.39:.32,a?.49:.38,a?1.57:1.09);e.bloomTintColors.forEach((s,o)=>s.setScalar([.57,.42,.21,.084,.022][o]));const t=new Hs;return a?(t.material.fragmentShader=t.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
      vec3 c=gl_FragColor.rgb;
      float y=dot(c,vec3(.2126,.7152,.0722));
      // Keep honey highlights and a cool toe without neutralising jade.
      vec3 printColor=mix(vec3(y),c,1.095-.1*smoothstep(.42,.9,y));
      gl_FragColor.rgb=clamp(printColor*vec3(1.01,1.,.996)+vec3(.004,.004,.011)*pow(1.-y,3.),0.,1.);
      #ifdef SRGB_TRANSFER`),{bloom:e,output:t}):(t.material.fragmentShader=t.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:e,output:t})}function Xn(a){const e=new Set;a.traverse(t=>{if(t instanceof _s&&e.add(t),t instanceof Ne||t instanceof Yt||t instanceof Ps){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof Os&&e.add(o)}}}),e.forEach(t=>t.dispose()),a.clear()}const Gt={morning:"morning",day:"afternoon",dusk:"sunset",night:"night"};function It(a,e){const t={morning:[],day:[],dusk:[],night:[]};if(!a||typeof a!="object")return t;const s=e.slice(0,e.lastIndexOf("/")+1);for(const o of Object.keys(Gt)){const n=Gt[o],r=a[n];if(Array.isArray(r))for(const i of new Set(r)){if(typeof i!="string"||!/^[\p{L}\p{N}][\p{L}\p{N} _'().-]*\.(mp3|ogg|m4a|wav)$/iu.test(i))continue;const f=i.slice(0,i.lastIndexOf(".")).replace(/[-_]+/g," ");t[o].push({title:f,url:s+n+"/"+encodeURIComponent(i)})}}return t}async function Io(a,e){const t=window.setTimeout(()=>e.abort(),2200);try{const s=await fetch(a,{mode:"same-origin",redirect:"error",signal:e.signal,cache:"no-cache"});return It(s.ok?await s.json():null,a)}catch{return It(null,a)}finally{clearTimeout(t)}}const No=[[38,54,57,61,64],[42,52,57,61,64],[40,55,59,62,66],[45,55,59,62,64],[35,54,57,61,62],[43,52,57,59,62],[38,54,57,59,64],[42,52,56,59,61],[43,54,57,59,62],[35,54,57,62,66],[36,52,55,59,66],[45,55,59,61,66],[40,55,59,62,66],[43,52,57,59,62],[45,55,59,62,66],[38,54,57,59,64]],jo={morning:["Morning · Tidal Strings","Morning · Open Windows"],day:["Afternoon · Veranda Bossa","Afternoon · Orange Peel"],dusk:["Sunset · Ferry Lights","Sunset · Amber Bridge"],night:["Night · Indigo Hop","Night · Soft Focus"]},Vo=(a,e)=>jo[a][e%2],ct=60/84/4,Eo=[[0,-1,2,-1,3,-1,1,4,-1,-1,2,-1,3,-1,-1,1],[0,-1,3,1,-1,-1,4,-1,2,-1,1,-1,-1,3,2,-1]];function Wo(a,e,t,s){const o=Math.floor(t/16),n=t%16,r=No[o%16],i=(e+(o>>2)+o)%2;if(o%8===7&&n>9)return;const l=(u,p,y=0)=>{for(let h=1;h<5;h++)s(u,p*(h===4?1:.84),r[h],y+(h-1)*.011)},c=o%4===3;if(a==="morning"){const u=Eo[i][n];u===0?(s("nylon",.52,r[0]+12),s("bass",.19,r[0],.016)):u>0&&s("nylon",u===4?.45:.32,r[u]+(u===4&&c?12:0),.006),n===8&&s("nylon",.31,r[0]+19),n===0&&o%4===2&&l("keys",.077);return}if(a==="day"){(n===0||n===8)&&s("bass",.37,r[0]+(n===8?7:0)),(n===0||n===3||n===6||n===(i?9:10)||n===13)&&l("nylon",n===0?.19:.138),(n===4||n===12)&&(s("brush",.14),s("rim",.13,void 0,.015)),(n===2||n===10)&&s("brush",.063),(n===(i?2:7)||n===12)&&s("keys",.25,r[i?3:4]+12,.024),n===14&&c&&s("keys",.23,r[2]+12),n===0&&o%2===0&&l("keys",.103);return}if(a==="dusk"){(n===0||n===7||n===12)&&s("bass",n===0?.41:.26,r[0]+(n===7?7:0)),(n===0||n===10)&&l("keys",n===0?.17:.118,.012),(n===0||n===10)&&s("kick",.17),(n===4||n===12)&&s("brush",.154),(n===3||n===6||n===13)&&s("nylon",.31,r[n===6?4:i?2:3]+(c?0:12));return}(n===0||n===7||n===(i?10:11))&&s("kick",n===0?.37:.26),(n===4||n===12)&&s("snare",.223,void 0,.028),n%2||s("hat",n%4?.072:.051,void 0,n%4?.038+i*.013:0),(n===0||n===7||n===12)&&s("bass",.39,r[0]+(n===7?7:0),n?.028:.007),(n===0||n===(i?9:10))&&l("keys",n===0?.224:.142,.02),(n===6&&o%2===1||n===14&&!c)&&s("keys",.146,r[i?4:2]+12,.035)}const Uo={nylon:[1.65,-.21],keys:[2.36,.23],bass:[1.27,0],brush:[.32,.22],kick:[.39,0],rim:[.105,-.22],snare:[.25,.09],hat:[.119,-.35]},{sin:ee,exp:te,PI:Nt}=Math;function Ho(a,e){const[s,o]=Uo[e],n=a.createBuffer(2,Math.floor(24e3*s),24e3),r=n.getChannelData(0),i=n.getChannelData(1);let f=7101,l=0,c=0;for(let u=0;u<r.length;u++){const p=u/24e3,y=2*Nt*p;f=Math.imul(f,1664525)+1013904223>>>0;const h=f/2147483648-1;l+=.31*(h-l);const d=h-c;c=h;let m=0;if(e==="nylon"){const v=y*261.626+.008*ee(5.36*y);m=(.61*ee(v)+.23*ee(2.002*v)*te(-1.8*p)+.16*ee(3.006*v)*te(-3.2*p)+.08*ee(5.019*v)*te(-5*p)+.04*ee(7.04*v)*te(-10*p))*te(-3.6*p),m+=(.23*l+.18*ee(184*y))*te(-68*p)}else if(e==="keys"){const v=y*261.626+.041*ee(4.03*y),b=ee(3.006*v)*te(-3.8*p)+.07*ee(7.02*v)*te(-8*p);m=(.76*ee(v+.46*b)+.124*b+.08*ee(2*v))*te(-2.15*p)*(.92+.08*ee(3.84*y))}else if(e==="bass"){const v=y*73.416;m=(.76*ee(v)+.24*ee(v*2)*te(-3*p)+.11*ee(3*v)*te(-7*p))*te(-3.8*p)}else e==="kick"?m=.91*ee(y*54+12*(1-te(-45*p)))*te(-13*p)+.12*l*te(-110*p):e==="snare"?m=(.91*l+.16*d)*te(-21*p)+.35*ee(y*179)*te(-32*p):e==="brush"?m=(.59*l+.23*d)*ee(p*Nt/s)*te(-4*p):e==="rim"?m=(.48*ee(y*594)+.34*ee(y*981)+.32*h)*te(-71*p):m=(.42*d+.32*l)*te(-49*p);m*=Math.min(1,p/(e==="bass"||e==="keys"?.009:.002),(s-p)*68),r[u]=m*(1-o)+(u>=859?.087*i[u-859]:0),i[u]=m*(1+o)+(u>=1267?.071*r[u-1267]:0)}return n}function Ko(a){const e=new Map;let t=a.currentTime+.04,s=0;return{freeze(){s=Math.max(0,a.currentTime-t)},resume(){t=a.currentTime+.022-s},voice(o,n,r){let i=0,f=0;const l=new Set;function c(){const u=a.currentTime;for(i=Math.max(i,Math.ceil((u-t)/ct));t+i*ct<u+.33;){const p=t+i*ct;Wo(o,n,i++,(y,h,d,m=0)=>{e.has(y)||e.set(y,Ho(a,y));const g=a.createBufferSource(),v=a.createGain();g.buffer=e.get(y),d!==void 0&&(g.playbackRate.value=2**((d-(y==="bass"?38:60))/12)),v.gain.value=h,g.connect(v).connect(r),l.add(g),g.onended=()=>{l.delete(g),g.disconnect(),v.disconnect()},g.start(p+m)})}f=window.setTimeout(c,115)}return c(),{dispose(){clearTimeout(f);for(const u of l)u.stop();l.clear()}}}}}const Ee=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],is=[...Ee,"Island Hours"],as="thirdspaces.radio.v1";function $o(a,e,t,s,o,n=Math.random){const r=o.filter(u=>!t.includes(u)),i=r.filter(u=>!s.includes(u)),f=i.length?i:r.length?r:o,l=e==="night"?3:e==="dusk"?2:1,c=f.flatMap(u=>a[u].station===l?[u,u,u,u]:[u]);return c[Math.floor(n()*c.length)]}function Yo(a,e){const t={channel:e?Ee.length:0,volume:50,paused:!1,last:-1,heard:[],recent:[]},s=o=>Number.isInteger(o)&&!!a[o];try{const o=JSON.parse(localStorage.getItem(as)??"{}");Number.isInteger(o.channel)&&(e?is:Ee)[o.channel]&&(t.channel=o.channel),Number.isFinite(o.volume)&&(t.volume=Math.round(Math.min(100,Math.max(0,o.volume)))),t.paused=o.paused===!0,s(o.last)&&(t.last=o.last,t.heard=Array.isArray(o.heard)?[...new Set(o.heard.filter(s))]:[o.last],t.recent=Array.isArray(o.recent)?o.recent.filter(s).slice(-3):[o.last])}catch{}return t}function jt(a,e){const t=new Audio,s=a.createMediaElementSource(t),o=a.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0,cue:void 0,voice:void 0}}function Xe(a){var e;clearTimeout(a.stop),a.media.pause(),(e=a.voice)==null||e.dispose(),a.voice=void 0}function Jn(a,e,t,s){const o=e.map((_,V)=>V),n=Yo(e,!!s),r=new Set,i=()=>n.channel===Ee.length,f=new Set;let l,c,u,p,y=0,h=0,d=0,m=!1,g=-1,v=0,b,M,B,R,w=!1,T=!1,x=!1,k=!1,S=0,z=0,C=0;function A(){try{localStorage.setItem(as,JSON.stringify(n))}catch{}X.onChange()}function G(){clearTimeout(S),clearTimeout(y),clearTimeout(h),clearTimeout(d),S=0}function F(){!c||x||T||n.paused||(c.phase!==t()?j(4):y=window.setTimeout(F,180))}function D(){C=performance.now(),S=window.setTimeout(()=>j(1.6),z)}function N(_=!1){if(!(x||n.paused||T||w||z)&&!(k&&(!_||r.size))){if(!B){const V=a.getContext(),I=a.getBus("music");if(!V||!I)return;B=V.createGain(),B.gain.value=n.volume/100,B.connect(I),b=[jt(V,B),jt(V,B)]}i()?!c||c.phase!==t()?j(M?4:.45):((M==null?void 0:M.cue)!==c||!M.voice&&M.media.paused)&&se(.45):g<0?j(.45):(k||!M||M.media.paused)&&se(.45)}}function j(_){if(G(),z=0,w=k=!1,v++,i()&&s){if(g=-1,!u){if(A(),!B||n.paused||T||x)return;w=!0,X.onChange(),p||(p=new AbortController,Io(s.manifest,p).then(Q=>{u=Q,!x&&i()&&!n.paused&&!T&&j(_)}));return}const U=t(),O=(c==null?void 0:c.phase)===U?c:void 0,W=u[U].filter(Q=>!f.has(Q.url)&&Q!==(O==null?void 0:O.track)),L=O!=null&&O.track?u[U].indexOf(O.track):-1,$=W.find(Q=>u[U].indexOf(Q)>L)??W[0];c={phase:U,take:O&&!O.track?O.take+1:0,track:$},A(),se(_);return}c=void 0;const V=g<0?n.last:g,I=o.filter(U=>!r.has(U)&&U!==V&&U!==n.last&&(!n.channel||e[U].station===n.channel));if(!I.length){v++,k=!0,X.onChange();return}g=n.channel?I.find(U=>U>V)??I[0]:$o(e,t(),n.heard,n.recent,I),k=!1,A(),se(_)}function H(){if(n.paused||T){v++,w=!1,S&&(z=Math.max(1,z-(performance.now()-C))),G(),m||(l==null||l.freeze(),m=!0);for(const _ of b??[])Xe(_);return}if(m&&(l==null||l.resume(),m=!1),z){D();return}r.clear(),k=!1,N()}function se(_){var ue,Y;if(!b||x||n.paused||T)return;const V=++v,I=M,U=(I==null?void 0:I.index)===g&&I.cue===c&&!I.media.ended&&!I.media.error,O=U?I:b[0]===I?b[1]:b[0],{media:W,gain:L}=O;if(clearTimeout(y),c&&(y=window.setTimeout(F,180)),clearTimeout(O.stop),w=!0,k=!1,c&&I&&O!==I&&O!==R&&(O.voice||!W.paused)){Z(L,0,.065),Z(I.gain,1,.065),h=window.setTimeout(()=>{V===v&&(Xe(O),se(_))},72);return}function $(){V===v&&(clearTimeout(d),M=O,R=void 0,w=!1,r.clear(),I&&I!==O&&(I.voice||!I.media.paused)&&(Z(I.gain,0,_),I.stop=window.setTimeout(()=>Xe(I),_*1e3+30)),Z(L,1,_),!U&&!c&&(n.last=g,n.recent=[...n.recent.slice(-2),g],n.heard.includes(g)||n.heard.push(g),n.heard.length===e.length&&(n.heard=[])),A())}if(L.gain.cancelScheduledValues(0),L.gain.value=0,(ue=O.voice)==null||ue.dispose(),O.voice=void 0,c&&!c.track){W.onended=W.ontimeupdate=W.onerror=null,W.pause(),O.index=-1,O.cue=c,l??(l=Ko(L.context)),O.voice=l.voice(c.phase,c.take,L),$();return}!U&&(R!==O||O.index!==g||O.cue!==c||W.error||W.ended)&&(R=O,W.pause(),W.src=((Y=c==null?void 0:c.track)==null?void 0:Y.url)??e[g].url,O.index=g,O.cue=c),W.loop=!!c&&u[c.phase].filter(ne=>!f.has(ne.url)).length===1,X.onChange();const Q=()=>{if(V===v){if(w=!1,R=void 0,c!=null&&c.track){W.pause(),f.add(c.track.url),j(_);return}r.add(g),j(.4)}};c&&(d=window.setTimeout(Q,5200)),W.onerror=Q;let oe=!1;W.ontimeupdate=()=>{const ne=W.duration-W.currentTime;if(!(V!==v||w||oe||W.paused||!(ne>0))){if(c){!W.loop&&W.duration>5&&ne<=4&&j(4);return}ne>2.4||(oe=!0,Z(L,0,ne))}},W.onended=()=>{if(!(V!==v||w)){if(c){j(.45);return}v++,z=7e3,D(),X.onChange()}},W.play().then($,ne=>{V===v&&(!c&&ne.name==="NotAllowedError"?(w=!1,k=!0,X.onChange()):Q())})}function Z(_,V,I){const U=_.gain,O=_.context.currentTime,W=U.value;if(U.cancelScheduledValues(O),U.setValueAtTime(W,O),I===4)for(let L=1;L<16;L++){const $=L*Math.PI/32,Q=V?Math.hypot(W*Math.cos($),Math.sin($)):W*Math.cos($);U.linearRampToValueAtTime(Q,O+I*L/16)}U.linearRampToValueAtTime(V,O+I)}const X={onChange:()=>{},unlock:N,get channel(){return n.channel},get volume(){return n.volume},get paused(){return n.paused},get needsPlay(){return n.paused||k},get title(){var _,V;return i()?c?((_=c.track)==null?void 0:_.title)??Vo(c.phase,c.take):"":((V=e[g<0?n.last:g])==null?void 0:V.title)??""},get status(){return n.paused?"Paused":k?"Audio unavailable":z?"Island sounds":w?"Tuning in…":M?n.volume===0?"Muted":"On air":"Ready"},setVolume(_){Number.isFinite(_)&&(n.volume=Math.round(Math.min(100,Math.max(0,_))),B&&B.gain.setTargetAtTime(n.volume/100,B.context.currentTime,.022),A())},channelStep(_){const V=s?is.length:Ee.length;n.channel=(n.channel+(_<0?-1:1)+V)%V,X.next()},next(){r.clear(),f.clear(),j(.65)},toggle(){n.paused=k?!1:!n.paused,H(),A()},suspend(_){T!==_&&(T=_,H())},dispose(){x=!0,v++,p==null||p.abort(),G();for(const _ of b??[])Xe(_),_.media.onended=_.media.ontimeupdate=_.media.onerror=null,_.media.removeAttribute("src"),_.media.load(),_.source.disconnect(),_.gain.disconnect();B==null||B.disconnect()}};return X}const We={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},xe=a=>Object.hasOwn(We,a);function lt(a,e){const t=e.findIndex(u=>u[0]>=a);if(t===0)return e[0][1];const[s,o,n]=e[t-1],[r,i,f]=e[t],l=r-s,c=(a-s)/l;return o+(i-o)*c*c*(3-2*c)+l*c*(1-c)*((1-c)*n-c*f)}function Zo(a,e,t,s,o){const{period:n,pace:r,stand:i,lean:f,lift:l}=We[a],c=n*r,u=i*c,p=a==="walk"?.26:a==="run"?.49:.65,y=.25,h=y+i,d=.21+i,m=u+c*.018,g=[[0,0,c],[i,u,c],[i+.045,m,0],[d,m*.84,-.78],[.5,0,-1.64],[1-d,-m*.84,-.78],[1-i-.045,-m,0],[1-i,-u,c],[1,0,c]],v=[[0,p,0],[i,.16,0],[i+.085,.47,3],[.4,l,0],[.64,l*.62,-2.1],[1-i-.035,.115,0],[1-i,.135,1.22],[1,p,0]],b=[[0,0,0],[i*.55,.02,.4],[i,.3,2.5],[i+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-i-.02,-.21,0],[1-i*.5,0,0],[1,0,0]];return M=>{const B=(M/(Math.PI*2)+1-h)%1,R=lt(B,v),w=R+o,T=t*Math.sin(w),x=e+t*Math.cos(w),k=Math.asin(lt(B,g)/Math.hypot(T,x))-Math.atan2(T,x)-s;return[k-f,R,lt(B,b)-k-R]}}function Ge(a,e){const t=a.getObjectByName(e),s=t.getWorldQuaternion(new J),o=t.parent.getWorldQuaternion(new J).invert(),n=new J,r=new Te(0,0,0,"YXZ");return{bone:t,local(i){return n.copy(o).multiply(i).multiply(s)},rotation(i=0,f=0,l=0){return n.setFromEuler(r.set(i,f,l)).premultiply(o).multiply(s)}}}function Qo(a,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",n=t?.71:e.name==="sprint"?.52:.625,r=new J().setFromAxisAngle(new E(0,0,1),-s*n);for(const i of["upperArm","lowerArm"]){const f=a.getObjectByName(i+o),l=e.tracks.find(d=>d.name===f.uuid+".quaternion");if(!l)continue;const c=f.getWorldQuaternion(new J),u=c.clone().invert().multiply(r).multiply(c),p=f.parent.getWorldQuaternion(new J),y=p.clone().invert().multiply(r.clone().invert()).multiply(p),h=new J;for(let d=0;d<l.values.length;d+=4)h.fromArray(l.values,d).multiply(u),i==="lowerArm"&&h.premultiply(y),h.normalize().toArray(l.values,d)}}}function Xo(a){const e=Ge(a,"shoulderR"),t=Ge(a,"upperArmR"),s=Ge(a,"lowerArmR"),o=new J,n=new J,r=new J,i=a.getObjectByName("CoveGuest"),f=new E(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),l=new J().setFromUnitVectors(f,new E(-.9,.4,.17).normalize()),c=new J().setFromAxisAngle(new E(0,0,1),.38).multiply(l),u=l.clone().invert(),p=new J,y=new E,h=i&&a.getObjectByName("handR")?Ge(a,"handR"):void 0,d=new J,m=new J,g=new E(0,0,1),v=new E,b=new E,M=new E;let B=!1;return{restore(){B&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(n),s.bone.quaternion.copy(r),h&&h.bone.quaternion.copy(d),B=!1)},apply(R){o.copy(e.bone.quaternion),n.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const w=P.smoothstep(R,0,.3)*P.smoothstep(1.6-R,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),w),i){if(y.set(-.58+.13*Math.sin(15*R),.79,.22).normalize(),p.setFromUnitVectors(f,y),h){d.copy(h.bone.quaternion),v.crossVectors(g,f).applyQuaternion(p),b.copy(g).projectOnPlane(y).normalize();const T=Math.atan2(M.crossVectors(v,b).dot(y),v.dot(b));p.premultiply(m.setFromAxisAngle(y,T*.65)),h.bone.quaternion.slerp(h.local(m.setFromAxisAngle(f,T*.35)),w)}p.premultiply(u),t.bone.quaternion.slerp(t.local(c),w),s.bone.quaternion.slerp(s.local(p),w)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),w),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*R)),w);B=!0}}}function ft(a,e){const t=new yt(a);t.clipAction(e).play();const s=new E,o=new E,n=new E,r=new J,i=new J,f=new Te;for(const l of[-1,1]){const c=l===1?"L":"R",u=a.getObjectByName("upperArm"+c),p=a.getObjectByName("hand"+c),y=a.getObjectByName("lowerLeg"+c),h=e.tracks.find(g=>g.name===y.uuid+".quaternion");if(h)for(let g=0;g<h.values.length;g+=4)f.setFromQuaternion(r.fromArray(h.values,g)),!(f.x>=0)&&(f.x=0,r.setFromEuler(f).toArray(h.values,g));const d=e.tracks.find(g=>g.name===u.uuid+".quaternion");if(!d)continue;const m=d.values.slice();d.times.forEach((g,v)=>{t.setTime(g),p.getWorldPosition(o),!(o.x*l>=.055)&&(u.getWorldPosition(n),s.subVectors(o,n).normalize(),o.x=.055*l,o.sub(n).normalize(),r.setFromUnitVectors(s,o),u.parent.getWorldQuaternion(i),r.multiply(i).premultiply(i.invert()).multiply(u.quaternion).normalize().toArray(m,4*v))}),d.values.set(m)}t.stopAllAction(),t.uncacheRoot(a),a.updateMatrixWorld(!0)}function Jo(a){const e=a.getObjectByName("hips"),t=["L","R"].map(l=>["upperLeg","lowerLeg","foot"].map(c=>a.getObjectByName(c+l))),s=t.flat(),o=s.map(l=>l.quaternion.clone()),n=new E,r=()=>Math.min(...t.map(([,,l])=>l.getWorldPosition(n).y));let i=!1,f=0;return{restore(){i&&(s.forEach((l,c)=>l.quaternion.copy(o[c])),e.position.y=f,i=!1)},apply(l){if(l<.001)return;f=e.position.y,i=!0;const c=r();s.forEach((u,p)=>{o[p].copy(u.quaternion),u.rotateX(p%3===1?2*l:-l)}),e.position.y+=c-r()}}}function ht(a,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],n=Array.from({length:41},(h,d)=>o*d/40),r=[];function i(h,d){const{bone:m,rotation:g}=Ge(a,h),v=n.flatMap(b=>g(...d(b*2*Math.PI/o)).toArray());r.push(new Ns(m.uuid+".quaternion",n,v))}const f=e==="lounge",l=e.startsWith("crouch"),c=e==="crouch",u=l&&!!a.getObjectByName("CoveGuest"),p=!!a.getObjectByName("pelvis");if(e==="idle"){i("hips",()=>[.048,.026]),i("spine",h=>[.024+.013*Math.sin(2*h),-.03,.026+.016*Math.sin(h)]),i("chest",h=>[-.045+.019*Math.sin(2*h-.4),.04*Math.sin(h),-.018]),i("head",h=>[-.087-.018*Math.sin(2*h-.65),-.053+.08*Math.sin(h-.4),-.028*Math.cos(h)]);for(const h of[-1,1]){const d=h===1?"L":"R";i("upperLeg"+d,()=>[-.137-.057*h,.255*h,.067*h]),i("lowerLeg"+d,()=>[.153+.063*h]),i("foot"+d,()=>[-.064-.006*h,0,-.067*h]),i("shoulder"+d,m=>[0,0,h*(.026*Math.sin(2*m)-.031)]),i("upperArm"+d,m=>[.197+.059*h+.043*Math.sin(m+.5*h),-.09*h,h*(.119+.014*Math.cos(m))]),i("lowerArm"+d,m=>[-.346-.02*h+.054*Math.sin(m-.54),0,-.142*h]),i("hand"+d,m=>[.067+.04*Math.sin(m-.96),.19*h,-.122*h])}}else if(s&&xe(e)){const h=e==="walk",d=e==="sprint",m=We[e].lean,g=h?.33:d?.81:.56;i("hips",v=>[m,-.063*Math.sin(v),.013*Math.cos(v)]),i("spine",v=>[.013*Math.cos(2*v),.053*Math.sin(v),-.014*Math.cos(v)]),i("chest",v=>[m,.12*Math.sin(v-.12)]),i("head",v=>[-m-.034,-.078*Math.sin(v-.19)]);for(const v of[-1,1]){const b=v===1?"L":"R",M=x=>a.getObjectByName(x+b).getWorldPosition(new E),B=M("lowerLeg").sub(M("upperLeg")),R=M("foot").sub(M("lowerLeg")),w=x=>Math.atan2(-x.z,-x.y),T=Zo(e,B.length(),R.length(),w(B),w(R)-w(B));for(const[x,k]of["upperLeg","lowerLeg","foot"].entries())i(k+b,S=>[T(v===1?S:S+Math.PI)[x]]);i("shoulder"+b,x=>[0,.04*Math.sin(x),-.018*v*Math.cos(2*x)]),i("upperArm"+b,x=>[(h?.117:.26)+g*v*Math.sin(x-.12),0,.065*v]),i("lowerArm"+b,x=>[(h?-.35:d?-1.1:-.85)+.145*v*Math.sin(x-.56),0,-.091*v]),i("hand"+b,x=>[.07-.082*v*Math.sin(x-.85),.21*v,-.08*v])}}else if(p&&(e==="walk"||e==="run")){const h=e==="run",d=h?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],m=h?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=h?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],v=(M,B)=>{const R=B*4/Math.PI,w=Math.floor(R),T=R-w,x=M[(w+7)%8],k=M[w%8],S=M[(w+1)%8],z=M[(w+2)%8];return k+(S-k)*T*T*(3-2*T)+.5*T*(1-T)*((1-T)*(S-x)-T*(z-k))},b=h?.072:.024;i("hips",M=>[b,-.082*Math.sin(M),.018*Math.cos(M)]),i("spine",M=>[.013*Math.cos(2*M),.058*Math.sin(M),-.014*Math.cos(M)]),i("chest",M=>[h?.064:.025,.12*Math.sin(M-.12)]),i("head",M=>[-b-.034,-.078*Math.sin(M-.19)]);for(const M of[-1,1]){const B=M===1?"L":"R",R=(w,T)=>v(w,M===1?T:T+Math.PI);i("upperLeg"+B,w=>[R(d,w)-b]),i("lowerLeg"+B,w=>[R(m,w)]),i("foot"+B,w=>[R(g,w)-R(d,w)-R(m,w)]),i("shoulder"+B,w=>[0,.04*Math.sin(w),-.018*M*Math.cos(2*w)]),i("upperArm"+B,w=>[(h?.26:.117)+(h?.52:.318)*M*Math.sin(w-.12),0,.065*M]),i("lowerArm"+B,w=>[(h?-.85:-.35)+.145*M*Math.sin(w-.56),0,-.091*M]),i("hand"+B,w=>[.07-.082*M*Math.sin(w-.85),.21*M,-.08*M])}}else if(e==="walk"){i("hips",h=>[.03,-.067*Math.sin(h),.019*Math.cos(h)]),i("chest",h=>[.04,.118*Math.sin(h)]),i("head",h=>[-.06,-.036*Math.sin(h)]);for(const h of[-1,1]){const d=h===1?"L":"R";i("upperArm"+d,b=>[.143+.29*h*Math.sin(b-.14),0,h*.036]),i("lowerArm"+d,b=>[-.31+.13*h*Math.sin(b)]);const m=b=>((1+h*Math.cos(b+.37))*.5)**4,g=b=>-.122-.405*h*Math.sin(b)-.146*m(b),v=b=>.173+.47*m(b)+.049*h*Math.sin(b-.42);i("upperLeg"+d,b=>[g(b)]),i("lowerLeg"+d,b=>[v(b)]),i("foot"+d,b=>[-.03-g(b)-v(b)+.205*m(b)-.078*h*Math.sin(b)])}}else if(e==="jump"){const h=d=>Math.sin(d/2)**2;i("chest",d=>[.08+.18*h(d)]);for(const d of[-1,1]){const m=d===1?"L":"R";i("shoulder"+m,g=>[0,0,d*.12*h(g)]),i("upperArm"+m,g=>[.08-.18*h(g),.08*d*h(g),d*(.035+.88*h(g))]),i("lowerArm"+m,g=>[-.26-.47*h(g),0,-d*.58*h(g)]),i("upperLeg"+m,g=>[-.09-(.78+.26*d)*h(g)]),i("lowerLeg"+m,g=>[.21+1.03*h(g)]),i("foot"+m,g=>[-.12+.32*h(g)])}}else if(e==="receive"){const h=d=>Math.sin(d/2)**2;i("chest",d=>[.18*h(d)]);for(const d of["L","R"])i("upperArm"+d,m=>[-.4-.66*h(m)]),i("lowerArm"+d,m=>[-.38-.51*h(m)])}else if(f||e==="sit"){const h=!!a.getObjectByName("pelvis");h&&i("spine",d=>[.025+.014*Math.sin(d)]),i("chest",d=>[(f?.1:-.06)+.023*Math.cos(d)]),i("head",d=>[f?.28:.045,.08*Math.sin(d)]);for(const d of["L","R"])i("upperLeg"+d,()=>[f?-.73:-1.48]),i("lowerLeg"+d,()=>[f?.2:1.48]),i("upperArm"+d,()=>[f?-.18:h?-.22:-.24,0,(d==="L"?-1:1)*(f?.05:.12)]),i("lowerArm"+d,m=>[f?-.31:h?-.52+.018*Math.cos(m):-.96,0,h&&!f?d==="L"?-.23:.23:0])}else{const h=d=>c?0:Math.sin(d);i("hips",d=>[l?.14:.09,-.07*h(d)]),i("chest",d=>[u?.63:l?.52:.14,.18*h(d)]),i("head",()=>[l?-.32:-.18]);for(const d of[-1,1]){const m=d===1?"L":"R";i("upperArm"+m,g=>[l?-.79+.31*d*h(g):.14+.91*d*h(g),0,l?d*.07:-d*.22]),i("lowerArm"+m,g=>[l?-.47:-1.15+.26*d*h(g)]),i("upperLeg"+m,g=>[u?-1.42-.14*d*h(g):l?-1.22-.32*d*h(g):-.34-.95*d*h(g)]),i("lowerLeg"+m,g=>[l?2.05+(c?0:.23*d*Math.cos(g)):.29+1.19*Math.max(0,d*Math.cos(g))]),i("foot"+m,g=>[l?-.94:.11+.34*d*h(g)])}}const y=new Gs(e,o,r);return(l||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&rs(a,y,t,s),y}function rs(a,e,t,s=!1){const o=a.getObjectByProperty("isSkinnedMesh",!0),n=o.geometry.attributes.position,r=[];for(let p=0;p<n.count;p++)n.getY(p)<.09&&r.push(p);const i=new yt(a),f=new E;i.clipAction(e).play();const l=s&&xe(e.name)?80:32,c=Array.from({length:l+1},(p,y)=>e.duration*y/l),u=c.flatMap((p,y)=>{i.setTime(p),a.updateMatrixWorld(!0);let h=1/0;for(const g of r)h=Math.min(h,o.getVertexPosition(g,f).y);const d=e.name==="sprint"?.055:e.name==="run"?.025:0,m=s&&xe(e.name)?-(.25+We[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-h+d*Math.sin(2*Math.PI*y/l+m)**2,0]});i.stopAllAction(),i.uncacheRoot(a),a.updateMatrixWorld(!0),e.tracks.push(new Is(a.getObjectByName("hips").uuid+".position",c,u))}const en={standingHeight:1.6},{height:tn,crouchHeight:sn,radius:Vt}=co,cs=a=>new lo.Capsule(a/2-Vt,Vt);cs(tn);cs(sn);function on(a){const e=a.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:n}=e.skeleton,r=a.getObjectByName("hips").position.y/.266,i=.7,f=1.175,l=i+(.48-.266)*(f-i)/.303,c=m=>n[o.getX(m)>.5?s.getX(m):s.getY(m)].name;let u=0;for(let m=0;m<t.count;m++)c(m)==="head"&&(u=Math.max(u,t.getY(m)/r));const p=(en.standingHeight-f)/(u-.569),y=new E;function h(m,g){const{x:v,y:b,z:M}=m.divideScalar(r);if(g==="head")return m.set(p*v,f+(b-.569)*p,p*M);const R=/Arm|hand/.test(g)?l+(b-.48)*2.42:b>=.266?i+(b-.266)*(f-i)/.303:b<=.09?(b-.001)*1.56:.089*1.56+(b-.09)*(i-.089*1.56)/.176;return m.set(1.36*v,R,1.39*M)}for(let m=0;m<t.count;m++){const g=n[s.getY(m)];if(g.name.startsWith("lowerLeg")&&t.getY(m)>r*.127){const v=n.findIndex(M=>M.name==="upperLeg"+g.name.slice(-1)),b=P.smoothstep(t.getY(m)/r,.127,.157);s.setX(m,v),o.setXY(m,b,1-b)}h(y.fromBufferAttribute(t,m),c(m)),t.setXYZ(m,y.x,y.y,y.z)}t.needsUpdate=!0;const d=n.map(m=>h(m.getWorldPosition(new E),m.name));for(const[m,g]of n.entries())g.position.copy(g.parent.worldToLocal(d[m])),g.updateWorldMatrix(!1,!1);return a.updateMatrixWorld(!0),a.traverse(m=>{m instanceof es&&(m.skeleton.calculateInverses(),m.geometry.computeBoundingSphere(),m.geometry.computeBoundingBox())}),i}function nn(a){const e=new he(0),t=new he(0),s=[],o=new nt({vertexColors:!0,roughness:.78});a.traverse(h=>{h instanceof es&&(h.material=o,h.visible=h.name!=="Distance",h.castShadow=h.receiveShadow=!0,h.boundingSphere=new ts(new E(0,.8,0),1.42),s.push(h))});const n=s.find(h=>h.name!=="Distance"),r=n.geometry,i=r.index,f=s.find(h=>h.name==="Distance").geometry.index;n.onBeforeShadow=()=>{r.index=f},n.onAfterShadow=()=>{r.index=i};const l=r.attributes.position,c=r.attributes.uv;let u=0,p=2;for(let h=0;h<l.count;h++)c.getX(h)===1&&(u=Math.max(u,l.getY(h)),p=Math.min(p,l.getY(h)));o.onBeforeCompile=h=>{Object.assign(h.uniforms,{blink:e,grin:t,eyeHeight:{value:(u+p)/2}}),h.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      gloss=uv.y;
      if(uv.x==1.)transformed.y=mix(position.y,eyeHeight+.33*position.x*position.x-.008,blink*.965);
      if(uv.x==2.)transformed.y+=grin*(abs(position.x)*.23-.004);
    `),h.fragmentShader=`varying float gloss;
`+h.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(gloss>.5)roughnessFactor=.28;`).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.22,.17,.14);
        if(gloss>1.5)outgoingLight+=vec3(1.4);
        #include <opaque_fragment>`)};let y=!1;return{update(h,d,m=0){e.value=1-P.smoothstep(Math.abs(h%4.3-3.8),.025,.103),t.value=d?1:0,y=m>(y?6:7);for(const g of s)g.visible=g.name==="Distance"===y,g.castShadow=g.visible&&m<12}}}function an(a){a.customProgramCacheKey=()=>"pocket-pier-surface-1",a.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function rn(a){const e=a.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&an(t),e.boundingSphere=new ts(new E(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,n=e.morphTargetInfluences;return{update(r,i){n[s]=1-P.smoothstep(Math.abs(r%4.3-3.8),.025,.103),n[o]=i?1:0}}}function ei(a,e,t,s=!1){const o=a.scene,n=new Jt,r=!!o.getObjectByName("CoveGuest"),i=r?o.getObjectByName("hips").position.y:on(o),f=r?rn(o):nn(o),l=Xo(o),c=qt(o),u=new yt(o),p=new Map;function y(x,k){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(x)&&Qo(o,k),p.set(x,u.clipAction(k))}for(const x of["idle","walk","run","jump"]){if(!e&&(x==="jump"||x==="run"))continue;if(r&&(x==="walk"||x==="jump"||(x==="run"||x==="idle")&&o.getObjectByName("pelvis"))){y(x,ht(o,x,i,s));continue}const S=a.animations.find(z=>z.name===x).clone();S.tracks=S.tracks.filter(z=>z.name.endsWith(".quaternion"));for(const z of S.tracks)z.name=o.getObjectByName(z.name.split(".")[0]).uuid+".quaternion";x!=="jump"&&rs(o,S,i),y(x,S)}for(const x of["sit","lounge","sprint","crouch","crouchWalk"])!e&&x!=="sit"||y(x,ht(o,x,i,s));if((!e||r)&&y("receive",ht(o,"receive",i)),e){const x=qt(e.scene);for(const k of["swim","treadWater","dive","glide","rise"]){const S=e.animations.find(C=>C.name.toLowerCase()===k.toLowerCase()),z=no(x,c,S,k);if(z.tracks=z.tracks.filter(C=>!C.name.endsWith(".position")),s&&k==="treadWater"&&ft(o,z),y(k,z),k==="swim"){const C=z.clone();C.name="fastSwim";for(const[A,G]of["L","R"].entries())for(const[F,D,N]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const j=C.tracks.find(X=>X.name===o.getObjectByName(F+G).uuid+".quaternion");if(!j)continue;const H=new J,se=new J,Z=new E;Z[D]=1,j.times.forEach((X,_)=>{const V=2*Math.PI*X/C.duration;H.fromArray(j.values,_*4).multiply(se.setFromAxisAngle(Z,N*Math.sin((F==="upperArm"?1:3)*V+A*Math.PI))).normalize().toArray(j.values,_*4)})}s&&(ft(o,z),ft(o,C)),y("fastSwim",C)}}}const h=p.get("jump");h&&(h.setLoop(js,1).clampWhenFinished=!0);let d,m=0,g=2,v=!1;const b=new Map,M=s?Jo(o):void 0;let B=0,R=0,w=1;function T(x,k,S,z){const C=xe(k),A=k==="swim"||k==="fastSwim";if(x!==d){b.clear();for(const H of p.values())H.isScheduled()&&b.set(H,H.getEffectiveWeight());const D=(d==null?void 0:d.getClip().name)??"",N=C&&xe(D)||A&&(D==="swim"||D==="fastSwim"),j=N&&d?d.time/d.getClip().duration:0;x.reset().play(),x.time=j*x.getClip().duration,B=0,R=d?N?.13:/swim|water|dive|glide|rise/i.test(k+D)?.31:k==="jump"?.075:.16:0,D==="jump"&&(C||k==="idle")&&(w=0),d=x}const G=C?S/We[k].pace:k==="crouchWalk"?S/1.44:A?P.clamp(S/2.75,.65,1.64):1;x.timeScale=G;const F=R?P.smoothstep(B+=z,0,R):1;x.setEffectiveWeight(P.lerp(b.get(x)??0,1,F));for(const[D,N]of b)if(D!==x){if(F===1){D.stop();continue}(C&&xe(D.getClip().name)||A&&/swim/i.test(D.getClip().name))&&(D.timeScale=G*D.getClip().duration/x.getClip().duration),D.setEffectiveWeight(N*(1-F))}F===1&&b.clear()}return o.rotation.y=Math.PI,o.position.y=-i,n.add(o),{root:n,hip:i,get waving(){return g>=0&&g<1.6},get footfall(){return v},wave(x=0){(!s||!this.waving)&&(g=-x)},stopWave(){g=2,l.restore()},move(x,k,S,z=0){const C=p.get(x);if(s)T(C,x,k,S);else if(d!==C){for(const D of p.values())D!==d&&D.isScheduled()&&D.stop();if(C.reset().setEffectiveWeight(1).play(),d){const D=/^(walk|run|sprint)$/;(D.test(x)&&D.test(d.getClip().name)||/swim/i.test(x)&&/swim/i.test(d.getClip().name))&&(C.time=d.time/d.getClip().duration*C.getClip().duration),d.crossFadeTo(C,x==="jump"?.1:x==="walk"?.22:.16,!1)}d=C}s||(C.timeScale=x==="fastSwim"?1.56:x==="walk"?P.clamp(k/1.68,.66,1.22):x==="run"?P.clamp(k/3.6,.85,1.35):1),g+=S,l.restore(),M==null||M.restore();const A=C.getClip().duration,G=C.time/A;u.update(S),M&&(w+=S,x==="jump"&&C.time<.112&&M.apply(.18*Math.sin(Math.PI*C.time/.112)**2),(xe(x)||x==="idle")&&w<.22&&M.apply(.22*P.smoothstep(w,0,.052)*(1-P.smoothstep(w,.052,.22))));const F=C.time/A;v=(x==="walk"||x==="run"||x==="sprint"||x==="crouchWalk")&&Math.floor(G*2+.5)!==Math.floor((F<G?F+1:F)*2+.5),this.waving&&l.apply(g),f.update(m+=S,this.waving||x==="lounge",z)},dispose(){u.stopAllAction(),u.uncacheRoot(o),ro.deepDispose(n)}}}const cn=["master","sfx","music","ambient"],ln=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],fn="island-resort-3d:audio-settings",Et=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function ae(a,e){return typeof a!="number"||!Number.isFinite(a)?e:a<0?0:a>1?1:a}function ut(a){return a==="master"||a==="sfx"||a==="music"||a==="ambient"}function hn(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function un(a){if(!a||typeof a!="object")return!1;const e=a;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function dn(){const a=globalThis,e=a.AudioContext??a.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function Be(a){try{a.disconnect()}catch{}}function Wt(a){try{a.stop()}catch{}}class pn{constructor(e={}){q(this,"storageKey");q(this,"storage");q(this,"contextFactory");q(this,"autoUnlock");q(this,"gestureTarget");q(this,"settings");q(this,"ctx",null);q(this,"buses",null);q(this,"noiseBuffer",null);q(this,"noiseCursor",0);q(this,"stepCursor",0);q(this,"voices",[]);q(this,"gestureHandler",null);q(this,"nativeUnavailable",!1);q(this,"disposed",!1);this.storageKey=e.storageKey??fn,this.storage=e.storage!==void 0?e.storage:hn(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&un(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=dn(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!ut(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)Wt(s);for(const s of t.nodes)Be(s)}if(this.voices=[],this.buses){for(const t of cn)Be(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return ut(e)?(this.settings[e]=ae(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return ut(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!ln.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=ae(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),n=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,n,t.speed),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1,s){return this.playSfx("footstep",{surface:e,velocity:t,speed:s})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...Et},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=ae(s.master,t.master)),s.sfx!==void 0&&(t.sfx=ae(s.sfx,t.sfx)),s.music!==void 0&&(t.music=ae(s.music,t.music)),s.ambient!==void 0&&(t.ambient=ae(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=ae(e.master,t.master)),e.sfx!==void 0&&(t.sfx=ae(e.sfx,t.sfx)),e.music!==void 0&&(t.music=ae(e.music,t.music)),e.ambient!==void 0&&(t.ambient=ae(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const n of["master","sfx","music","ambient"]){const r=s[n];typeof r=="number"&&Number.isFinite(r)&&(o[n]=ae(r,Et[n]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const n=e.createGain();return n.gain.value=o,n.connect(t),n};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],n=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(n,t.currentTime,.015):o.gain.value=n}catch{o.gain.value=n}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let n=19088743;for(let r=0;r<o.length;r+=1)n=Math.imul(n,1664525)+1013904223>>>0,o[r]=n/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const n=this.ctx,r=this.buses;if(!n||!r)return;const i=r[o.bus??"sfx"],f=Math.max(e,n.currentTime),l=Math.max(.015,s),c=Math.max(20,t),u=n.createOscillator();u.type=o.type??"sine",u.frequency.setValueAtTime(c,f),o.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),f+l);const p=n.createGain(),y=Math.max(2e-4,o.gain??.15),h=Math.max(.002,Math.min(o.attack??.006,l*.4));p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(y,f+h),p.gain.exponentialRampToValueAtTime(1e-4,f+l),u.connect(p);const d=[u,p];let m=p;if(o.pan!==void 0&&typeof n.createStereoPanner=="function"){const v=n.createStereoPanner();v.pan.value=Math.max(-1,Math.min(1,o.pan)),p.connect(v),m=v,d.push(v)}m.connect(i);const g=f+l+.02;try{u.start(f),u.stop(g)}catch{for(const v of d)Be(v);return}this.voices.push({sources:[u],nodes:d,stopAt:g+.03})}noise(e,t,s={}){const o=this.ctx,n=this.buses;if(!o||!n)return;const r=n[s.bus??"sfx"],i=this.getNoiseBuffer();if(!i)return;const f=Math.max(e,o.currentTime),l=Math.max(.01,t),c=o.createBufferSource();c.buffer=i,c.loop=!1,c.playbackRate&&(c.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const u=o.createBiquadFilter();u.type=s.filter??"lowpass",u.frequency.setValueAtTime(Math.max(40,s.freq??1200),f),s.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),f+l),u.Q&&(u.Q.value=s.q??.8);const p=o.createGain(),y=Math.max(2e-4,s.gain??.15),h=Math.max(.001,Math.min(s.attack??.004,l*.5));p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(y,f+h),p.gain.exponentialRampToValueAtTime(1e-4,f+l),c.connect(u),u.connect(p);const d=[c,u,p];let m=p;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const R=o.createStereoPanner();R.pan.value=Math.max(-1,Math.min(1,s.pan)),p.connect(R),m=R,d.push(R)}m.connect(r);const g=s.playbackRate??1,v=i.length/i.sampleRate,b=Math.max(0,v-l*g-.02),M=b>.02?this.noiseCursor*.317%b:0;this.noiseCursor=(this.noiseCursor+1)%89;const B=f+l+.02;try{c.start(f,M),c.stop(B)}catch{for(const R of d)Be(R);return}this.voices.push({sources:[c],nodes:d,stopAt:B+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o,n){const r={bus:"sfx"};switch(e){case"uiClick":{const i=.964+.072*this.variation(this.noiseCursor+1.561);this.tone(o,428*i,.093,{...r,endFreq:362*i,gain:.118*s}),this.tone(o,827*i,.054,{...r,endFreq:785*i,gain:.052*s}),this.noise(o,.041,{...r,filter:"bandpass",freq:1692*i,q:1.32,gain:.138*s});break}case"uiConfirm":{const i=.978+.044*this.variation(this.noiseCursor+.567);this.noise(o,.034,{...r,filter:"bandpass",freq:2380*i,gain:.106*s}),this.tone(o,1012*i,.241,{...r,gain:.078*s}),this.tone(o,1734*i,.172,{...r,gain:.043*s}),this.tone(o,2830*i,.091,{...r,gain:.018*s}),this.tone(o+.057,1031*i,.126,{...r,gain:.034*s});break}case"footstep":{const i=this.stepCursor++,f=ae(((n??2.6)-.65)/5.35,.36),l=.908+this.variation(i+1.67)*.125+f*.098,c=(.89+this.variation(i+4.31)*.22)*(1.13-.34*f),u=i%2?.065:-.065;s*=.88+.17*this.variation(i+2.17),n!==void 0&&(s*=t==="stone"?2:t==="wood"?2.25:t==="grass"?2.8:2.6);const p=o+.042*c;switch(t??"sand"){case"grass":{this.noise(o,.11*c,{...r,pan:u,filter:"lowpass",freq:(865+330*f)*l,endFreq:415,gain:.119*s,attack:.016,playbackRate:l}),this.tone(o,126*l,.074,{...r,pan:u,endFreq:83,gain:.037*s,attack:.011}),this.noise(p,.136*c,{...r,pan:u,filter:"bandpass",freq:2770*l,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:l});break}case"wood":{this.tone(o,152*l,.196*c,{...r,pan:u,endFreq:105*l,gain:.101*s,attack:.009}),this.tone(o+.005,347*l,.093,{...r,pan:u,endFreq:283*l,gain:.042*s}),this.noise(o,.094*c,{...r,pan:u,filter:"bandpass",freq:893*l,q:1.24,gain:.096*s,playbackRate:l}),this.noise(p,.104*c,{...r,pan:u,filter:"lowpass",freq:570*l,gain:.084*s,playbackRate:l}),this.tone(p,523*l,.104*c,{...r,pan:u,endFreq:465*l,gain:(.011+.025*f)*s});break}case"stone":{this.noise(o,.062*c,{...r,pan:u,filter:"bandpass",freq:2610*l,q:.72,gain:.137*s,attack:.003,playbackRate:l}),this.tone(o,237*l,.068,{...r,pan:u,endFreq:121*l,gain:.079*s,attack:.004}),this.noise(p,.096*c,{...r,pan:u,filter:"bandpass",freq:(1260+680*f)*l,endFreq:630,q:.63,gain:.082*s,playbackRate:l});break}case"shallow_water":{this.noise(o,.22*c,{...r,pan:u,filter:"bandpass",freq:570*l,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:l}),this.noise(p,.16*c,{...r,pan:u,filter:"lowpass",freq:3940*l,endFreq:950,gain:.097*s,attack:.031,playbackRate:l}),this.tone(o+.083,422*l,.102,{...r,pan:u,endFreq:752*l,gain:.028*s});break}case"deep_water":{this.noise(o,.26*c,{...r,pan:u,filter:"lowpass",freq:520*l,endFreq:380,gain:.18*s,attack:.03,playbackRate:l}),this.tone(o,180*l,.16,{...r,pan:u,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.229*c,{...r,pan:u,filter:"lowpass",freq:(1130+1180*f)*l,endFreq:314,q:.71,gain:.194*s,attack:.031*c,playbackRate:l});break}}break}case"jump":{this.tone(o,300,.18,{...r,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...r,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const i=.82+.32*this.variation(this.noiseCursor+.123);this.noise(o,.49,{...r,filter:"lowpass",freq:3220*i,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:i}),this.noise(o+.046,.33,{...r,filter:"bandpass",freq:2340*i,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(o,216*i,.23,{...r,endFreq:79,gain:.085*s});for(let f=0;f<3;f++){const l=this.variation(this.noiseCursor+f);this.tone(o+.1+f*.071+l*.05,(320+410*l)*i,.087,{...r,pan:l-.5,endFreq:635+620*l,gain:.038*s})}break}case"golfHit":{this.noise(o,.02,{...r,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...r,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...r,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...r,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...r,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...r,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...r,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...r,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const i=[1046.5,1318.5,1568,2093];for(let f=0;f<i.length;f+=1)this.tone(o+f*.055,i[f],.11,{...r,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...r,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...r,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...r,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...r,type:"sine",gain:.08*s});break}case"victory":{const i=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[f,l,c]of i)this.tone(o+f,l,c,{...r,type:"triangle",gain:.16*s}),this.tone(o+f,l/2,c,{...r,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...r,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...r,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...r,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...r,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...r,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...r,type:"sine",gain:.05*s}),this.noise(o,.2,{...r,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const n=this.voices[o];if(n.stopAt<=t){for(const r of n.sources)Wt(r);for(const r of n.nodes)Be(r)}else this.voices[s]=n,s+=1}this.voices.length=s}}const Le=4,ke=16,Me=4,Je=ke*Me,mn=.2,gn=30,vn=64,Ut=.75,yn=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function xn(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Fe(a){return 440*2**((a-69)/12)}function Ht(a,e){return typeof a!="number"||!Number.isFinite(a)?e:a<0?0:a>1?1:a}function et(a,e){const t=xn(a.seed),s=a.scale,o=[];let n=0,r=Math.floor(t()*s.length);for(;n<e;){if(t()<a.density){let i=r+(Math.floor(t()*5)-2);t()<.18&&(i=Math.floor(t()*s.length)),i=Math.max(0,Math.min(s.length-1,i)),r=i;const f=a.minLength+Math.floor(t()*(a.maxLength-a.minLength+1)),l=Math.min(f,e-n),c=.55+t()*.35;o.push({step:n,midi:s[i],length:l,velocity:c})}n+=a.grid}return o}function De(a,e){const t=a.barsPerLoop*a.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(n=>Object.freeze({step:n.step,midi:n.midi,length:n.length,velocity:n.velocity}));for(const n of o){const r=(n.step%t+t)%t;s[r].push(n)}return Object.freeze({...a,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(n=>Object.freeze(n)))})}function wn(a){return Object.freeze([...a])}const bn=wn([De({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},et({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},Je)),De({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},et({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},Je)),De({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},et({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},Je)),De({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},et({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},Je)),De({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:yn,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),ie=bn;Object.freeze(ie.map(a=>a.id));function mt(a){return{id:a.id,title:a.title,tagline:a.tagline,genre:a.genre,bpm:a.bpm,key:a.key,accent:a.accent,bus:a.bus}}function dt(a){return ie.findIndex(e=>e.id===a)}function kn(){return ie.map(mt)}function fe(a){try{a.disconnect()}catch{}}function pt(a){try{a.stop()}catch{}}function Mn(){const a=globalThis,e=a.AudioContext??a.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const Sn=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class zn{constructor(e={}){q(this,"host");q(this,"contextFactory");q(this,"autoTick");q(this,"ctx",null);q(this,"ownsContext",!1);q(this,"noiseBuffer",null);q(this,"noiseBufferContext",null);q(this,"noiseCursor",0);q(this,"stationIndex",0);q(this,"playing",!1);q(this,"volume");q(this,"sessionGain",null);q(this,"sessionBus",null);q(this,"delaySend",null);q(this,"delayNodes",[]);q(this,"oceanNodes",[]);q(this,"oceanSources",[]);q(this,"voices",[]);q(this,"stepIndex",0);q(this,"nextStepTime",0);q(this,"timer",null);q(this,"listeners",new Set);q(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=Ht(e.volume??Ut,Ut),e.initialStation){const t=dt(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return kn()}getStation(){return mt(ie[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=dt(e);if(t>=0)return ie[t]}return ie[this.stationIndex]}getNowPlaying(){const e=ie[this.stationIndex];return{...mt(e),index:this.stationIndex,stationCount:ie.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=dt(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%ie.length;this.setStation(ie[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+ie.length)%ie.length;this.setStation(ie[e].id)}return this.getNowPlaying()}setVolume(e){const t=Ht(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=ie[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let n=0;for(;this.nextStepTime<s+mn&&n<vn;){const r=this.stepIndex%t.loopSteps;let i=this.nextStepTime;t.voice.swing>0&&r%2===1&&(i+=o*t.voice.swing),this.scheduleStep(t,r,Math.max(i,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,n+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Mn(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),gn))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=ie[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const n=t.voice.delay;if(n){const r=e.createDelay(Math.max(1,n.time*4));r.delayTime.value=n.time;const i=e.createGain();i.gain.value=n.feedback;const f=e.createGain();f.gain.value=n.mix,r.connect(i),i.connect(r),r.connect(s),f.connect(r),this.delaySend=f,this.delayNodes=[r,i,f]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)fe(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(fe(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)pt(t);for(const t of e.nodes)fe(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const n=this.voices[o];if(n.stopAt<=t){for(const r of n.sources)pt(r);for(const r of n.nodes)fe(r)}else this.voices[s]=n,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let n=625341585;for(let r=0;r<o.length;r+=1)n=Math.imul(n,1664525)+1013904223>>>0,o[r]=n/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const n of Sn){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const i=e.createBiquadFilter();i.type=n.type,i.frequency.value=n.freq,i.Q.value=n.q;const f=e.createGain();f.gain.value=n.base;const l=e.createOscillator();l.type="sine",l.frequency.value=n.lfoRate;const c=e.createGain();c.gain.value=n.lfoDepth,l.connect(c),c.connect(f.gain),r.connect(i),i.connect(f),f.connect(t);try{r.start(o,n.offset),l.start(o)}catch{}this.oceanSources.push(r,l),this.oceanNodes.push(r,i,f,l,c)}}stopOceanBed(){for(const e of this.oceanSources)pt(e);for(const e of this.oceanNodes)fe(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const n=e.voice,r=e.stepsPerBar,i=t%r,f=e.chords.length,l=f>0?Math.floor(t/r)%f:0,c=e.chords[l]??[];e.drums.kick.includes(i)&&this.kick(s,n.kickGain),e.drums.snare.includes(i)&&this.snare(s,n.snareGain),e.drums.hat.includes(i)&&this.hat(s,n.hatGain),e.drums.shaker.includes(i)&&this.shaker(s,n.hatGain*.9),e.drums.rim.includes(i)&&this.rim(s,n.snareGain*.8),e.drums.tom.includes(i)&&this.tom(s,n.kickGain*.7);const u=e.bassRoots[l]??(c.length>0?c[0]:null);if(u!==null&&e.bassSteps.includes(i)){const y=e.bassFifthSteps.includes(i),h=u+n.bassOctaveShift+(y?7:0);this.bassTone(s,Fe(h),Math.min(o*1.8,.5),n)}c.length>0&&e.compSteps.includes(i)&&this.compChord(c,s,i,n);const p=e.melodyByStep[t];if(p)for(const y of p){const h=y.length*o,d=Math.min(1.4,Math.max(n.leadDuration,h*.92));this.leadTone(s,Fe(y.midi),d,y.velocity,n)}n.crackle&&(t*7+l)%5===0&&this.crackle(s)}tone(e,t,s,o,n,r={}){const i=this.ctx,f=this.sessionGain;if(!i||!f||n<=0)return;const l=Math.max(e,i.currentTime),c=Math.max(.03,s),u=i.createOscillator();u.type=o,u.frequency.setValueAtTime(Math.max(20,t),l),r.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),l+c);const p=[u],y=[u],h=i.createGain(),d=Math.max(2e-4,n),m=Math.max(.003,Math.min(r.attack??.01,c*.4));if(h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(d,l+m),h.gain.exponentialRampToValueAtTime(1e-4,l+c),r.filterFreq!==void 0){const v=i.createBiquadFilter();v.type="lowpass",v.frequency.setValueAtTime(r.filterFreq,l),v.Q.value=.6,u.connect(v),v.connect(h),p.push(v)}else u.connect(h);if(h.connect(f),r.sendToDelay&&this.delaySend&&h.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const v=i.createOscillator();v.type="sine",v.frequency.value=5.4;const b=i.createGain();b.gain.value=r.vibratoCents,v.connect(b),b.connect(u.detune);try{v.start(l+.04),v.stop(l+c+.02)}catch{}p.push(v,b),y.push(v)}p.push(h);const g=l+c+.02;try{u.start(l),u.stop(g)}catch{for(const v of p)fe(v);return}this.voices.push({sources:y,nodes:p,stopAt:g+.05})}noiseBurst(e,t,s,o,n,r,i){const f=this.ctx,l=this.sessionGain;if(!f||!l||s<=0)return;const c=this.getNoiseBuffer(f);if(!c)return;const u=Math.max(e,f.currentTime),p=Math.max(.01,t),y=f.createBufferSource();y.buffer=c,y.loop=!1;const h=f.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(n,u),h.Q.value=r;const d=f.createGain(),m=Math.max(2e-4,s),g=Math.max(.001,Math.min(i,p*.4));d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(m,u+g),d.gain.exponentialRampToValueAtTime(1e-4,u+p),y.connect(h),h.connect(d),d.connect(l);const v=c.length/c.sampleRate,b=Math.max(0,v-p-.02),M=b>.02?this.noiseCursor*.293%b:0;this.noiseCursor=(this.noiseCursor+1)%83;const B=u+p+.02;try{y.start(u,M),y.stop(B)}catch{for(const R of[y,h,d])fe(R);return}this.voices.push({sources:[y],nodes:[y,h,d],stopAt:B+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const n=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,n),r.frequency.exponentialRampToValueAtTime(46,n+.11);const i=s.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),n+.004),i.gain.exponentialRampToValueAtTime(1e-4,n+.2),r.connect(i),i.connect(o);const f=n+.22;try{r.start(n),r.stop(f)}catch{fe(r),fe(i);return}this.voices.push({sources:[r],nodes:[r,i],stopAt:f+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,n){this.tone(e,t,s,n.leadWave,n.leadGain*o,{attack:n.leadAttack,vibratoCents:n.leadVibrato,sendToDelay:!0,filterFreq:n.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,Fe(r),o.compDuration,o);return}if(o.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,Fe(e[r]),o.compDuration,o);return}const n=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*n,Fe(e[r]),o.compDuration,o)}}const{smoothstep:ce}=P,{random:Se,hypot:Ve,sin:pe}=Math,K=(a,e)=>a+Se()*(e-a),ze=(a,e)=>Ve(a.x-e.x,a.z-e.z);function de(a,e,t,s){const o=e-a.x,n=t-a.z;return s?.68*(s[0]*o+s[2]*n)/Math.max(3,Ve(o,n)):0}function Tn(a,{ground:e,palms:t}){let s,o=324;for(const f of t){const l=(a.x-f.x)**2+(a.z-f.z)**2;l<o&&(s=f,o=l)}let n=0,r=0,i=0;for(let f=0;f<8;f++){const l=Math.cos(f*Math.PI/4),c=pe(f*Math.PI/4);for(const u of[4,11,22]){if(e(a.x+l*u,a.z+c*u)>.14)continue;const p=4/u;n+=l*p,r+=c*p,i+=p;break}}return{palm:s,x:a.x+n*4,z:a.z+r*4,waves:ce(i,0,1.2)}}function An(a,e,t){const s=a.createGain(),o=a.createBiquadFilter();s.gain.value=0,o.type="lowpass",o.frequency.value=2800,e.connect(s).connect(o);for(const[n,r]of[[.024,-.52],[.043,.45]]){const i=a.createDelay(.05),f=a.createStereoPanner();i.delayTime.value=n,f.pan.value=r,o.connect(i).connect(f).connect(t)}return n=>s.gain.setTargetAtTime(n?.092:0,a.currentTime,.035)}function qn(a,e){const t=a.createGain();t.connect(e);const s=a.createBuffer(1,a.sampleRate*4,a.sampleRate),o=s.getChannelData(0);for(let k=0;k<o.length;k++)o[k]=Se()*2-1;function n(k,S){const z=a.createBufferSource(),C=a.createBiquadFilter(),A=a.createGain(),G=a.createStereoPanner();z.buffer=s,z.loop=!0,z.playbackRate.value=S,C.type="lowpass",C.frequency.value=k,A.gain.value=0,z.connect(C).connect(A).connect(G).connect(t),z.start(0,Se()*3);let F=0,D=0;return{level(N,j=0){(Math.abs(N-F)>.001||N===0&&F!==0)&&(A.gain.setTargetAtTime(N,a.currentTime,.18),F=N),N&&Math.abs(D-j)>.025&&(G.pan.setTargetAtTime(j,a.currentTime,.09),D=j)},dispose(){z.stop(),z.disconnect(),C.disconnect(),A.disconnect(),G.disconnect()}}}const r=n(640,1),i=n(360,.817),f=n(2850,1.139);let l,c,u=0,p=0,y=0;const h=new Set;function d(k,S,z,C,A,G,F){const D=a.createGain(),N=a.createStereoPanner();N.pan.value=z,D.gain.setValueAtTime(0,C),D.gain.linearRampToValueAtTime(G,C+F),D.gain.exponentialRampToValueAtTime(1e-5,C+A),S.connect(D).connect(N).connect(t),h.add(k),k.onended=()=>{h.delete(k),k.disconnect(),S!==k&&S.disconnect(),D.disconnect(),N.disconnect()},"buffer"in k?k.start(C,Se()*3):k.start(C),k.stop(C+A+.005)}let m=0,g=a.currentTime+K(.55,1.7),v=-10,b=!1,M=!1,B=0,R=0;function w(k,S,z){const C=a.currentTime;if(S.x<133||S.z>-69||z.under)return;const A=(1-ce(Ve(S.x-164,S.z+106),9,29))*(1-ce(S.y,1,12)),G=1-ce(Ve(S.x-161,S.z+122,S.y-1),1,14);if(A&&C>=B){B=C+K(2.4,4.7);const F=a.createBufferSource(),D=a.createBiquadFilter();F.buffer=s,F.playbackRate.value=K(.75,1.05),D.type="bandpass",D.frequency.value=K(650,1050),D.Q.value=.46,F.connect(D),d(F,D,de(S,166,-106+9*pe(k*.64),z.right),C,K(1.7,2.8),.071*A,.7)}if(G&&C>=R){R=C+K(2.5,6);const F=K(460,760),D=de(S,161,-122,z.right);for(let N=0;N<3;N++){const j=C+N*.134,H=a.createOscillator();H.frequency.setValueAtTime(F,j),H.frequency.exponentialRampToValueAtTime(F*1.65,j+.065),d(H,H,N===1?-D:D,j,.28,.035*G*.35**N,.007)}}}function T(k,S){const z=a.currentTime;if(!k||z<m)return;m=z+K(.09,.55);const C=Se()<.33?3:1;for(let A=0;A<C;A++){const G=a.createBufferSource(),F=a.createBiquadFilter();G.buffer=s,G.playbackRate.value=K(.78,1.24),F.type="bandpass",F.frequency.value=K(790,3900),F.Q.value=K(.65,1.76),G.connect(F),d(G,F,S+K(-.11,.11),z+A*K(.026,.078),K(.038,.19),k*K(.073,.31)/(1+A),.002)}}function x(k,S,z){const C=a.currentTime;let A=25,G=0,F=0;for(const V of S.gulls){const I=Ve(V[0]-k.x,V[1]-k.z);I<A&&(A=I,G=V[0],F=V[1])}const D=A<4.8&&!b;if(b=A<4.8,!z||!D&&C<g)return;const N=A<24;if(C-v<1.2)return;v=C,g=C+(N?K(5,12):K(6,15));const j=c==null?void 0:c.palm,H=N?de(k,G,F,S.right):j?de(k,j.x,j.z,S.right):K(-.64,.64),se=N?K(765,1075):K(1760,2730),Z=z*(N?.047*(1-ce(A,4,25)):.024),X=N?Se()<.52?2:1:Math.floor(K(2,5));let _=C;for(let V=0;V<X;V++){const I=a.createOscillator(),U=se*K(.87,1.13),O=N?K(.32,.49):K(.1,.18);I.type=N?"triangle":"sine",I.frequency.setValueAtTime(U,_),I.frequency.exponentialRampToValueAtTime(U*K(1.16,1.43),_+O*.18),I.frequency.exponentialRampToValueAtTime(U*(N?.61:.83),_+O*.78),d(I,I,H,_,O,Z*K(.72,1),O*.19),_+=O*K(.76,1.35)}}return{update(k,S,z,C,A,G){M&&(t.gain.setTargetAtTime(1,a.currentTime,.12),M=!1);const F=A!=null&&A.under?.09:1;G&&(!c||a.currentTime>=u&&Math.abs(p-S.x)+Math.abs(y-S.z)>1)&&(c=Tn(S,G),p=S.x,y=S.z,u=a.currentTime+.32);const D=(1-ce(S.y,.5,7))*((c==null?void 0:c.waves)===void 0?1:.24+.76*c.waves),N=c?de(S,c.x,c.z,A==null?void 0:A.right)*.73:0;r.level(D*(.132+.044*pe(k*.88)+.027*Math.cos(k*1.44))*(A!=null&&A.under?.37:1),N);const j=c==null?void 0:c.palm;if(j&&A&&!A.under){l??(l=n(3760,.883));const X=.73+.21*pe(.77*k)+.14*pe(2.45*k)+A.rain*.43;l.level((1-ce(ze(S,j),2,18))*.042*X,de(S,j.x,j.z,A.right))}else l==null||l.level(0);const H=A&&ze(S,A.camp)<ze(S,z)?A.camp:z,se=C?F*(1-ce(ze(S,H),2,14)):0,Z=de(S,H.x,H.z,A==null?void 0:A.right);if(i.level(se*(.105+.021*pe(k*4.34)+.025*pe(k*1.79)),Z),T(se,Z),A){A.emerald&&w(k,S,A);const X=A.falls;f.level(F*(1-ce(ze(S,X),4,36))*(.159+.013*pe(k*1.08)),de(S,X.x,X.z,A.right)),x(S,A,A.under?0:(1-ce(A.night,1,1.88))*(1-ce(A.rain,.05,.83)))}},hush(){M||(i.level(0),r.level(0),f.level(0),l==null||l.level(0),t.gain.setTargetAtTime(0,a.currentTime,.032),M=!0)},dispose(){for(const k of h)k.stop();i.dispose(),r.dispose(),f.dispose(),l==null||l.dispose(),t.disconnect()}}}class Rn{constructor(){q(this,"wet",0);q(this,"cooldown",0);q(this,"stroke",.52)}step(e,t,s,o){this.cooldown=Math.max(0,this.cooldown-e);const n=t>this.wet;if(this.wet=t,n&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||o){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=P.clamp(1.96/s,.36,.73),"stroke"}}class ti{constructor(e=uo){q(this,"audio",new pn);q(this,"radio",new zn({audio:this.audio,volume:.42}));q(this,"bed");q(this,"stride",0);q(this,"water",new Rn);q(this,"quiet",!1);q(this,"habitat");q(this,"inside",!1);q(this,"reflection");this.fire=e}coast(e,t){this.habitat={ground:e,palms:t}}menus(e){const t=".island-dials,.island-radio,.island-guide,.lagoon-pause,.glass-book,.island-help,.graphics-hint";let s=-1/0;function o(i){return i.target instanceof Element&&i.target.closest(t)?i.target.closest("button,input,select"):null}const n=(i,f)=>{document.hidden||performance.now()-s<64||this.audio.playSfx(i?"uiConfirm":"uiClick",{velocity:f})&&(s=performance.now())},r={signal:e,capture:!0};document.addEventListener("click",i=>{const f=o(i);f!=null&&f.matches("button:enabled")&&n(!f.matches(".close,.prev,.next,.step,[role=tab],nav button"),.63)},r),document.addEventListener("focusin",i=>{var f;(f=o(i))!=null&&f.matches(":focus-visible")&&n(!1,.29)},r),document.addEventListener("change",i=>{o(i)&&n(!1,.54)},r),document.addEventListener("beforetoggle",i=>{i.target instanceof HTMLDialogElement&&i.target.matches(t)&&n(!i.target.open,.54)},r)}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,o,n,r,i,f,l){var m;const c=this.audio.getContext(),u=this.audio.getBus("ambient");if(this.quiet||!c||!u)return;const p=l==="inside";if(this.inside!==p&&(this.inside=p,typeof c.createDelay=="function"&&(this.reflection??(this.reflection=An(c,this.audio.getBus("sfx"),this.audio.getBus("master")))),(m=this.reflection)==null||m.call(this,p)),p?this.hush():(this.bed??(this.bed=qn(c,u)),this.bed.update(t,s,this.fire,r,l,this.habitat)),this.radio.isPlaying()&&ze(s,this.fire)>10&&this.radio.pause(),e<=0)return;const y=n?"wood":i??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),h=p||l&&!l.water?0:y==="deep_water"?2:y==="shallow_water"?1:0,d=this.water.step(e,h,o,!p&&!!(l!=null&&l.under));if((d==="plunge"||d==="wade")&&this.audio.splash(d==="plunge"?.86:.45),d==="stroke"&&this.audio.footstep("shallow_water",K(.31,.45)),o<.25||h===2||!p&&!l&&s.y<-.34){this.stride=0;return}f===void 0&&(this.stride+=o*e),(f??this.stride>(o>4?1.45:1.03))&&(this.stride=0,d||this.audio.footstep(y,K(.31,.39)+.13*ce(o,1,6),o))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function si(a,e=new he(1)){const[t,s,o,n]=await Promise.all([Pe("sand",!0),Pe("meadow",!0),Pe("sandNR"),Pe("meadowNR")]),r=new nt({roughness:.81}),i=new he(0);return r.onBeforeCompile=f=>{f.uniforms.rainfall=i,f.uniforms.surfaceDetail=e,Object.assign(f.uniforms,a,{beach:{value:t},meadow:{value:s},dune:{value:o},blade:{value:n}}),f.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),f.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall,surfaceDetail;
      ${ns}
    `+f.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${Ao}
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
      float caustic=0.;
      if(surfaceDetail>.0 && sub>.0 && depth<19.){
        caustic=poolLight(loc.xz+loc.yy*.42,seconds)*surfaceDetail;
      }
      float intertidal=(1.-smoothstep(.07,.66,loc.y+.19*(sand.b-.5)))*surfaceDetail;
      vec3 patina=vec3(.52,.74,.42);
      diffuseColor.rgb*=mix(vec3(1.),patina,intertidal*rock*(.26+.73*turfRGB.g));
      diffuseColor.rgb+=vec3(.035,.051,.044)*intertidal*(1.-sub)*sand.r;
      float shell=1.-smoothstep(.045,.18,abs(loc.y-.35+.22*(sand.r-.5)));
      diffuseColor.rgb*=1.+shell*surfaceDetail*(.12+.35*(sand.g-.5))*(1.-mask);
      diffuseColor.rgb*=mix(vec3(1.),vec3(.037,.77,1.01),sub*(.66+.34*smoothstep(.1,3.,depth)));
      diffuseColor.rgb*=1.+caustic*sub*(mix(1.27,.25,max(0.,phase-1.)))*exp(-.047*depth);
    `).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(nr.b,.15,film);").replace("#include <normal_fragment_maps>",`
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film)*surfaceDetail);`).replace("#include <opaque_fragment>",qo)},{material:r,rainfall:i,dispose(){for(const f of[t,s,o,n])f.dispose()}}}function oi(a,e=!1){const t=new nt({vertexColors:!0,side:vt});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=a,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{Yn as I,En as R,$n as S,Vn as a,is as b,Go as c,_o as d,si as e,Kn as f,Rt as g,jn as h,Jn as i,Un as j,Ot as k,Wn as l,ei as m,Hn as n,ti as o,oi as p,Zn as q,Xn as r,Lt as s,Qn as t,Bt as u};
