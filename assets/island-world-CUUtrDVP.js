var ps=Object.defineProperty;var gs=(a,e,t)=>e in a?ps(a,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[e]=t;var B=(a,e,t)=>gs(a,typeof e!="symbol"?e+"":e,t);import{g as W,cJ as _,M as nt,cq as Y,d3 as Te,cs as ht,C as xt,cA as at,dd as vs,D as wt,f as ys,ct as xs,I as Qt,S as ws,cX as fe,aA as Jt,a8 as qt,al as Bt,cH as es,a6 as it,aW as bs,cE as ks,V as je,G as Ms,aa as Ne,d1 as Ss,B as As,co as Ts,de as zs,df as Rt,dg as Cs,ax as ts,bc as qs,K as ss,b as Ye,ag as Bs,H as ft,ak as Rs,an as Fs,cB as Ds,L as os,as as Ls,dh as Ps,di as _s,b0 as Gs,a7 as Ge,bY as Os,aB as Is,cI as ns,cp as Es,cF as js,cb as Ns,cL as Vs,dj as bt,cP as Ws,cR as Xs,dk as Us,cD as is,cU as as}from"./three-core-D1OQ5_LV.js";import{G as Hs,E as Ks,R as $s,U as Ys,O as Zs}from"./three-addons-DznOYnwz.js";import{h as Qs,g as Js,_ as eo,a as to,b as so,c as oo,d as no,e as io,f as ao,i as ro,u as co,w as lo,j as Ft,r as ho}from"./activities-DP1bQgIs.js";import"./three-renderer-GJHuazlw.js";import{c as fo,s as uo}from"./island-controls-ULs5p3tt.js";import{V as mo}from"./island-libraries-ChyXNCUX.js";/* empty css              */import{d as po}from"./island-data-DzFfbCCA.js";import{O as go}from"./rapier-BUx94i7T.js";import{s as vo,a as yo}from"./island-loop-7pwNhV69.js";const me=6e4,Oe=2.25,Ve=5/Oe*me,ot=Ve+14*me,Dt=ot+Ve;class Zn{constructor(e,t=12){B(this,"epoch");const s=(t%24+24)%24;this.epoch=e-(s<5?s*me/Oe:s<19?Ve+(s-5)*me:ot+(s-19)*me/Oe)}hour(e){const t=(e-this.epoch)%Dt,s=t<0?t+Dt:t,o=s<Ve?s*Oe/me:s<ot?5+(s-Ve)/me:19+(s-ot)*Oe/me;return Math.round(o*1e10)/1e10%24}}function xo(){const a=new W,e=new W,t=new W,{cos:s,sin:o,PI:r}=Math,n=_.smoothstep;function i(l){const c=Math.abs(l-12),u=n(c,3.5,5.4),f=n(c,5.7,7.8),m=(l-6)*r/12,w=s(m),h=o(m);a.set(.83*w+.35*h,.79*h,(.69+.42*n(-w,0,1))*w*w-.71*h).normalize();const d=(l<12?l+24:l)-19.25,p=_.clamp(d/9.5,-.25,1.25)*r;e.set(.85*s(p)-.42*o(p),.62*o(p),.53-.24*o(p)).normalize();const g=n(c,6.15,7.2);return t.lerpVectors(a,e,g),t.y=Math.max(t.y,.075),t.normalize(),u+f}return{solar:a,lunar:e,key:t,sample:i}}const wo={x:216,y:3.7,z:140},bo=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(a=>({...a,y:Qs(a.x,a.z)+.067}));function Qn(a,e){const t=a.yaw+(e<0?Math.PI:0),s=1.8/6.12,o=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),r=.28*Math.sin(4*s),n=a.x+(2.503-o)*Math.cos(t)-r*Math.sin(t),i=a.z-(2.503-o)*Math.sin(t)-r*Math.cos(t);return{x:n,z:i,y:a.y+1.67-1.8,yaw:t}}function Lt(a,e,t,s=bo[a],o=0,r=0){const i=(.098*Math.sin(1.53*e+a*2.7)+.022*Math.sin(.91*e+a))*(1-.92*Math.abs(r))+.136*r,l=1+.045*o,c=Math.sin(i),u=Math.cos(i),f=Math.sin(s.yaw),m=Math.cos(s.yaw);return t.set(m,f*c*l,f*u,s.x-f*c*l*1.67,0,u*l,-c,s.y+1.67*(1-u*l),-f,m*c*l,m*u,s.z-m*c*l*1.67,0,0,0,1)}const Pt={green:["green.","Sit under the mango trees"],camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function Jn(a,e){return Math.atan2(Math.sin(e-a),Math.cos(e-a))}const{sin:Be,cos:Ze,PI:re}=Math,_t=65*re/180,Gt=.11,ko=a=>_.smoothstep(a,0,1);function Mo(a){const e=["upperLegL","lowerLegL","upperLegR","lowerLegR"].map(n=>a.getObjectByName(n));if(!e.every(n=>!!n))return;const t=e.map(n=>n.quaternion.clone()),s=new Y,o=new W(1,0,0);let r=!1;return{restore(){r&&e.forEach((n,i)=>n.quaternion.copy(t[i])),r=!1},swing(n,i,l,c){const{smoothstep:u,lerp:f}=_,m=u(n,.245,.292);m&&(r=!0,e.forEach((w,h)=>{t[h].copy(w.quaternion);const d=n-(h<2==i>0?.027:0),p=u(d,.48,.69),g=u(d,.69,.96),x=f(.076,.68,l)+1.44*p-.22*g,b=f(-.084,-.05,l)+1.61*p-.28*g;w.quaternion.slerp(s.setFromAxisAngle(o,h%2?x-b:re+c-x),m)}))}}}class ei{constructor(e,t=new Map,s){B(this,"stops",[]);B(this,"guestSeats",new Set);B(this,"claim");B(this,"active");B(this,"amount",0);B(this,"exiting",!1);B(this,"yaw",0);B(this,"pitch",0);B(this,"zoom",28);B(this,"requestedZoom",28);B(this,"legs");B(this,"side",1);B(this,"approach",0);B(this,"frame",new nt);B(this,"rigid",new nt);B(this,"hips",new Y);B(this,"edge",new W);B(this,"orient",new Te(0,0,0,"YXZ"));B(this,"rotation",new Y);B(this,"target",new W);B(this,"focus",new W);this.occupants=t,this.slings=s;for(const o of e)for(const r of Object.keys(Pt)){const[n,i]=Pt[r];o.id.startsWith(n)&&this.stops.push({slot:o,place:r,prompt:i})}}get slingMotion(){const e=this.amount;return e<.28?this.approach>.18?"walk":"idle":e<.66?"sit":"lounge"}get slingSpeed(){const e=Math.min(1,this.amount/.3);return Math.min(2.4,6*e*(1-e)*this.approach/(.3*this.duration))}get duration(){return this.exiting?1.84:2.16}canvas(e,t,s){var l,c;const o=(l=this.slings)==null?void 0:l[e];if(!o)return;const n=((c=this.active)==null?void 0:c.slot.id)==="grove.rest.sling"+e?_.smoothstep(this.amount,.29,.48):0,i=n*this.side*(1-_.smoothstep(this.amount,.55,.89));return Lt(e,t,s,o,n,i)}nearest(e){let t,s=1.59;for(const o of this.stops){const{slot:r}=o,[n,i,l]=r.position,c=Math.hypot(e.x-n,e.z-l);c<s&&Math.abs(i-e.y-(r.kind==="view"?0:.45))<.64&&!this.occupants.has(r.id)&&!this.guestSeats.has(r.id)&&(t=o,s=c)}return t}interact(e){var s;if(this.active){this.exiting=!0;return}const t=this.nearest(e);t&&((s=this.claim)!=null&&s.call(this,t.slot.id,()=>this.active||this.nearest(e)!==t?!1:(this.sit(t,e),!0))||this.sit(t,e))}sit(e,t){if(this.active=e,e.place==="hammock"&&this.slings){const{x:s,z:o,yaw:r}=this.slings[Number(e.slot.id.slice(-1))],n=(t.x-s)*Ze(r)-(t.z-o)*Be(r),i=(t.x-s)*Be(r)+(t.z-o)*Ze(r);this.side=i<0?-1:1,this.approach=Math.hypot(n+.18,i-this.side*.94)}this.occupants.set(e.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28}clear(){var e;(e=this.legs)==null||e.restore(),this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){var s;if(!this.active)return;(s=this.legs)==null||s.restore(),this.zoom=_.damp(this.zoom,this.requestedZoom,8,e);const t=this.slings&&this.active.place==="hammock"?(this.exiting?-1:1)/this.duration:this.exiting?-1.59:1.28;this.amount=_.clamp(this.amount+e*t,0,1),this.exiting&&this.amount===0&&this.clear()}turn(e,t){var n;const s=((n=this.active)==null?void 0:n.place)==="telescope",o=s?this.zoom/52:1;this.yaw=s?_.clamp(this.yaw-e*o,-1.15,1.15):this.yaw-e;const r=this.seatPitch();this.pitch=s?_.clamp(this.pitch-t*o,-.65,.61):_.clamp(this.pitch-t,-_t-r,_t-r)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=_.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var R;if(!this.active)return 0;const{place:o,slot:r}=this.active,[n,i,l]=r.position,c=r.yaw,u=ko(this.amount),f=o==="telescope",m=o==="hammock"&&r.id.startsWith("grove.rest.sling"),w=this.focus.set(n,i+.43,l),h=e.getObjectByName("Anchor_Seat"),d=h?0:.061,p=this.target.set(n+d*Be(c),i-((h==null?void 0:h.position.y)??-Gt),l+d*Ze(c)),g=this.rotation;if(m&&this.slings){const z=Number(r.id.slice(-1)),v=this.slings[z];this.canvas(z,s,this.frame);const A=this.amount,y=this.side,M=_.smoothstep(A,0,.3),S=_.smoothstep(A,.28,.49),T=_.smoothstep(A,.51,.86),C=_.smoothstep(A,.71,1),q=.4*T+.49*C,G=this.edge.set(-.18,0,y*.94).applyAxisAngle(ht.DEFAULT_UP,v.yaw);G.set(v.x+G.x,e.position.y,v.z+G.z),e.position.lerp(G,M);const L=y*.54*(1-T),F=-.18-.21*T,O=(F/1.66)**2,I=L/(.742-.213*O),H=i-v.y+.513*O+.234*I*I*(1-.66*O)+.1*(F/2.503)**2,K=y>0?-re:0;g.setFromAxisAngle(ht.DEFAULT_UP,v.yaw+K),e.quaternion.slerp(g,_.smoothstep(A,.08,.33)),this.rigid.extractRotation(this.frame),this.hips.setFromRotationMatrix(this.rigid),g.setFromEuler(this.orient.set(q,K+(-re/2-K)*T,0,"YXZ")),this.hips.multiply(g),e.quaternion.slerp(this.hips,S),p.set(F,H,L).applyMatrix4(this.frame),G.set(0,(h==null?void 0:h.position.y)??-Gt,0).applyQuaternion(e.quaternion),p.sub(G),e.position.lerp(p,S),this.legs??(this.legs=Mo(e)),(R=this.legs)==null||R.swing(A,y,S,q),w.set(-.27,i-v.y+.36,L*.47).applyMatrix4(this.frame)}else if(m){const z=Number(r.id.slice(-1));Lt(z,s,this.frame);const v=.47;p.set(-.39,v+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new Y().setFromEuler(new Te(.89,-re/2,0,"YXZ"))),w.set(-.27,v+.328,0).applyMatrix4(this.frame)}else o==="sunbed"?(p.y=i+.117,g.setFromEuler(new Te(.74,c+re,0,"YXZ"))):f||g.setFromAxisAngle(ht.DEFAULT_UP,c+re);!f&&!(m&&this.slings)&&(e.position.lerp(p,u),e.position.y+=.091*Math.sin(u*re),e.quaternion.slerp(g,u));const x=!!this.slings&&!!h,b=c+this.yaw+(x?m?this.side>0?.49:re-.49:re:f?re:m?.24:o==="fire"?.685:o==="bar"?-1.66:.86),k=this.pitch+this.seatPitch();if(g.setFromEuler(new Te(k,b,0,"YXZ")),f)p.set(n+2.08*Be(c),i+1.65,l+2.08*Ze(c)),e.visible=!1,t.fov=_.lerp(t.fov,this.zoom,u);else{const z=m?3.24:o==="fire"?3.29:o==="bar"?2.85:2.86,v=w.y-i+.32,A=k>0?Math.min(z,v/Be(k)):z;p.set(0,0,A).applyQuaternion(g).add(w),e.visible=!0}return f||(t.fov=_.lerp(t.fov,m?46:42,u)),t.position.lerp(p,u),f&&(t.position.y+=1.24*u*Math.sin(re*u)),t.quaternion.slerp(g,u),f?u:0}}const Re=(a,e,t)=>{const s=Math.min(1,Math.max(0,(t-a)/(e-a)));return s*s*(3-2*s)},{sin:pe,cos:Qe,exp:Ot}=Math;function So(a){return 18-.019*a*a+2.6*pe(a*.151)+1.16*pe(.37*a)+.32*pe(.93*a)}function rs(a,e){const t=e-So(a),s=pe(a*.41+e*.31)*Qe(e*.52)+.56*Qe(.62*a+e*.22),o=pe(.14*a+.077*e)*Qe(e*.19)+.4*pe(.31*a-.09*e),r=Ot(-((a-13)**2+(e+5)**2)/140)+.7*Ot(-((a+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*Re(-9,-50,t)+Re(0,-8,t)*(.105*s+.8*o+2.17*r)):.126*t+.055*s*Re(0,5,t)+Re(4,22,t)*(1.4+.33*s+1.24*o+1.7*pe(a*.082)**2)+Re(15,64,t)*(3.2*pe(a*.129+e*.093)+1.1*Qe(e*.14))}const cs=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],Ao={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function To([a,e,t,s]){return{x:e,z:t,r:s*Ao[a]}}cs.map(To);const Je={x:.22,z:8.88};function zo(a=cs[0]){const[,e,t,s,,o]=a;return{x:e+s*(Math.cos(o)*Je.x+Math.sin(o)*Je.z),z:t+s*(Math.cos(o)*Je.z-Math.sin(o)*Je.x),r:2.78*s}}function ti(){return new Hs().loadAsync(Js)}function si(a,e,t,s){const o=a.material.clone(),r=t==="Crown",n=t==="Palm",i=r&&(e==="Bush"||e==="Shrub");i&&o.color.setRGB(.54,.66,.94),n&&o.color.multiply(new xt(.83,.88,1.12)),r&&(o.transparent=!1,o.alphaTest=.31,o.depthWrite=!0,o.map.anisotropy=4);const l=t==="Sedge",c=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(o.flatShading=!0,o.roughness=.83),c&&(o.customProgramCacheKey=()=>n?"palm-sway":i?"olive-sway":l?"meadow":r?"canopy-sway":"leaf-sway",o.onBeforeCompile=u=>{u.uniforms.gardenTime=s,u.vertexShader=`uniform float gardenTime;
`+u.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${l?"smoothstep(.0,.32,position.y)*.104":n?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${l?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${r?".18":".38"});`),n&&(u.vertexShader=`varying vec3 palmLocal;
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
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(n||r)&&(u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`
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
            float leafMask = ${n?"smoothstep(.006,.057,diffuseColor.g-diffuseColor.r*.80)":"1."};
            float open = smoothstep(.045,.55,diffuseColor.g);
            float thickness = ${i?"(.016+.984*open*open)":"(.20+.80*open)"}*leafMask;
            float lightness=smoothstep(.025,.44,diffuseColor.g);
            vec3 spring=mix(vec3(.61,.99,1.18),vec3(.74,1.24,.88),lightness);
            outgoingLight*=mix(vec3(1.),spring,leafMask);
            vec3 glowing = mix(vec3(.07,.45,.15),vec3(${i?".65,.94,.14":".65,1.02,.16"}),open);
            outgoingLight+=sun*glowing*thickness*(transmission*.17+rim*.081);
          #endif
          #include <opaque_fragment>`))},o.roughness=.95),o}const{max:Co,min:It}=Math,qo=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function Bo(a,e=!1){const t=qo.map(([o,r,n,i])=>{const l=a(o,r);return{x:o,z:r,r:n,h:e?It(i*1.14,-l*.69):i,bottom:l}}).filter(o=>o.h>.1);function s(o,r){let n=a(o,r);if(r>7||r<-50||Math.abs(o)>29)return n;for(const i of t){const l=((o-i.x)**2+(r-i.z)**2)/i.r**2;if(l<1.69){const c=i.bottom+i.h+It(.62,i.r*.26);n=Co(n,_.lerp(c,n,_.smoothstep(l,.6,1.69)))}}return n}return{ground:a,reefFloor:s,gardens:t}}Bo(rs);const Ro=`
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
`,Fo=`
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
`;function oi(a,e,t){const s=e==="living"?new at({vertexColors:!0,roughness:.71}):new vs({vertexColors:!0,side:e==="grass"||e==="fish"?wt:ys});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=o=>{o.uniforms.uTide=a;const r=e==="grass"?`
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
      ${r}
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
    `);const n=e==="stone"?Fo:e==="living"?Ro:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;o.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${n}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const Do=Object.assign({"../../assets/cove/paint/cumulus.png":ro,"../../assets/cove/paint/meadow.png":ao,"../../assets/cove/paint/meadowNR.png":io,"../../assets/cove/paint/sand.png":no,"../../assets/cove/paint/sandNR.png":oo,"../../assets/cove/paint/splat.png":so,"../../assets/cove/paint/teak.png":to,"../../assets/cove/paint/teakNR.png":eo});async function Ie(a,e=!1){const t=await new xs().loadAsync(Do["../../assets/cove/paint/"+a+".png"]);return t.wrapS=t.wrapT=Qt,t.anisotropy=4,e&&(t.colorSpace=ws),t}const ls=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,Lo=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,Po=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,Et={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function _o(a){const e=new DataView(a),t=new Map,s=[],o=[],r=[];for(let l=320;l<a.byteLength;l+=10){const c=e.getUint16(l+4,!0)*2*Math.PI/65535,u=e.getInt16(l+6,!0)*Math.PI/65534;t.set(e.getUint32(l,!0),s.length/3),s.push(Math.cos(u)*Math.sin(c),Math.cos(u)*Math.cos(c),-Math.sin(u)),o.push(e.getInt8(l+8)/16,e.getInt8(l+9)/48)}const n=new Map;for(const[l,c]of Object.entries(Et)){const u=r.length;for(const f of c)for(let m=1;m<f.length;m++)for(const w of[f[m-1],f[m]]){const h=t.get(w);if(h===void 0)throw Error("Missing star "+w);r.push(h)}n.set(l,{start:u,count:r.length-u})}const i=vo.map(l=>{const c=l==="Ursa Major"?"Big Dipper":l,u=Array.from(new Set(Et[c].flat()),f=>new W().fromArray(s,3*t.get(f)));return{name:l,sources:u,...n.get(c),stars:u.map(()=>new W),center:new W}});return{positions:s,light:o,links:r,lookup:t,guides:i}}const Go=Date.UTC(2e3,0,1,12),jt=yo.map(({utc:a})=>18.697375+24.065709824279*((a-Go)/864e5));function Oo(a,e,t=0){const s=(a+12)%24-12,o=((jt[t]??jt[0])+1.00273790935*s)*Math.PI/12,r=Math.cos(o),n=Math.sin(o),i=Math.cos(Math.PI/10),l=Math.sin(Math.PI/10);return e.set(r,-n,0,0,i*n,i*r,-l,0,l*n,l*r,i,0,0,0,0,1)}function Io(a,e){a.center.set(0,0,0);for(let t=0;t<a.stars.length;t++)a.center.add(a.stars[t].copy(a.sources[t]).transformDirection(e));return a.center.normalize(),a}const Eo=Math.cos(5*Math.PI/180);function ni(a,e,t){let s,o=Eo;for(const r of a){const n=r.center.dot(e);n>o&&!r.stars.some(i=>i.y<.07||t(i))&&!t(r.center)&&(s=r,o=n)}return s}class ii{constructor(){B(this,"focus");B(this,"seconds",0)}get ready(){return this.seconds>=2.5}step(e,t){(!e||e!==this.focus)&&(this.seconds=0,this.focus=e);const s=this.ready;return e&&(this.seconds+=t),!s&&this.ready}}async function jo(a,e,t,s,o=new fe(new je(0,0,0,0))){const{positions:r,light:n,links:i,guides:l}=_o(await(await fetch(co)).arrayBuffer()),c=document.createElement("canvas");c.width=256,c.height=128;const u=c.getContext("2d");u.drawImage(t.image,0,0,256,128);const f=u.getImageData(0,0,256,128).data;function m(T){const C=Math.floor((Math.atan2(T.x,-T.z)/(2*Math.PI)+.5)*256)%256,q=Math.floor((1-Math.max(0,T.y)*.78-.018)*128),G=_.smoothstep(T.z,.7,.92)*Math.max(0,e.phase.value-1),L=f[(256*q+C)*4]*(1-.92*G);return o.value.x>.34||T.dot(s)>.996||L>213}const w=new fe(0),h=new nt,d=new Jt,p={ink:w,rotationSky:{value:h},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:o},g=.77,x=`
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
    }`,b=new qt;b.setAttribute("position",new Bt(r,3)),b.setAttribute("photometry",new Bt(n,2));const k=new qt;k.setAttribute("position",b.attributes.position),k.setAttribute("photometry",b.attributes.photometry),k.setIndex(i);const R={uniforms:p,vertexShader:x,transparent:!0,blending:bs,depthWrite:!1},z=new es(b,new it({...R,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),v=new ks(k,new it({...R,fragmentShader:`
    varying float opacity;
    uniform float ink;
    void main(){gl_FragColor=vec4(.66,.93,1.,opacity*ink);}
  `}));z.name="Island stars",v.name="Constellation guides";for(const T of[z,v])T.frustumCulled=!1,T.renderOrder=-390,a.add(T);let A=!0,y=0;function M(T){if(Oo(T,h,y),d.setFromMatrix4(h).transpose(),z.visible=e.phase.value>1.21&&e.below.value===0&&o.value.x<g,z.visible)for(const C of l)Io(C,h);v.visible=!1}function S(){if(!(!z.visible||o.value.x>.34))return l[0].stars}return{skyInverse:d,update:M,orion:S,guides:l,obscured:m,setDate(T){y=T},get visible(){return A&&z.visible&&o.value.x<.34},reveal(T,C){k.setDrawRange(T.start,T.count),w.value=.65*C,v.visible=A&&z.visible&&C>0},toggle(){A=!A},dispose(){a.remove(z,v),b.dispose(),k.dispose(),z.material.dispose(),v.material.dispose()}}}async function ai(a,e,t=!1,s=!1){const o=await Ie("cumulus");o.wrapT=Ms;const r=xo(),n=new fe(new je(0,0,0,0)),i=await jo(a,e,o,r.lunar,n);let l=0;const c=new Ne(new Ss(405,48,24),new it({defines:s?{LAGOON_SKY:1}:{},side:As,depthWrite:!1,uniforms:{...e,weather:n,skyInverse:{value:i.skyInverse},solar:{value:r.solar},lunar:{value:r.lunar},clouds:{value:o}},vertexShader:`varying vec3 ray;void main(){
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
    }`}));c.frustumCulled=!1,c.renderOrder=-400,a.add(c);const u=new Ts,f=new zs;u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),u.shadow.camera.updateProjectionMatrix(),u.shadow.normalBias=.025,u.shadow.bias=-21e-5,u.shadow.radius=2.65;const m=t?new Rt(9227503,46,545):new Cs(9227503);a.fog=m,a.add(f,u,u.target);function w(v){e.phase.value=v,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][v]).normalize(),t&&v===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&v===1&&e.sunDir.value.set(.83,.24,.52).normalize(),r.solar.copy(e.sunDir.value),r.lunar.copy(e.sunDir.value),u.color.set([16769207,16758133,11193087][v]),u.intensity=[5.61,4.42,.69][v],f.color.set([9614847,11582975,9943039][v]),f.groundColor.set([7695006,8552113,11246536][v]),f.intensity=[1.01,.97,.64][v],s&&v===0&&(f.groundColor.set(14065284),f.intensity=1.28)}const h=(v,A,y)=>[v,A,y].map(M=>new xt(M)),d=s?h(16770497,16756843,11587327):h(16769207,16758133,11193087),p=s?h(11980287,12699647,10074879):h(9614847,11582975,9943039),g=s?h(15186839,16755319,11639733):h(7695006,8552113,11246536),x=s?h(12049653,16755843,3430528):h(14276592,16764077,2705027),b=h(162730,162730,410464);function k(v,A){const y=e.phase.value;v.copy(A[0]).lerp(A[1],Math.min(1,y)).lerp(A[2],Math.max(0,y-1))}function R(v,A,y){const M=e.phase.value;return M<=1?_.lerp(v,A,M):_.lerp(A,y,M-1)}function z(v){l=v,e.phase.value=r.sample(v),e.sunDir.value.copy(r.key),k(u.color,d),k(f.color,p),k(f.groundColor,g);const A=_.smoothstep(r.solar.y,-.06,.19),y=_.smoothstep(r.lunar.y,-.05,.18);u.intensity=(s?R(4.35,4.17,.84):R(5.61,4.42,.69))*(A+y),f.intensity=s?R(1.19,1.04,.68):R(1.01,.97,.64)}return w(0),{light:w,time:z,sun:u,bounce:f,weather:n.value,get phase(){return e.phase.value},toggleStars:i.toggle,orion:i.orion,starscape:i,quality(v){var y;s&&(c.renderOrder=v===1?400:-400),u.castShadow=v>0;const A=v===3?3072:v===2?2048:1024;u.shadow.mapSize.width!==A&&((y=u.shadow.map)==null||y.dispose(),u.shadow.map=null,u.shadow.mapSize.set(A,A))},follow(v){if(i.update(l),k(m.color,e.below.value?b:x),m instanceof Rt){const y=_.smoothstep(v.position.y,80,380);m.near=e.below.value?0:(s?19:46)+y*2400,m.far=e.below.value?63:(s?R(454,385,324):R(612,755,534))+y*2400}else m.density=e.below.value?.027:R(.006,.008,.011);const A=u.target.position;if(A.set(Math.round(v.position.x/4)*4,0,Math.round(v.position.z/4)*4-6),t){const y=v.position.y>700,M=u.shadow.mapSize.width,S=y?850:v.position.y>90?145:M<=1024?16:M<=2048?30:43,T=u.shadow.camera;T.right!==S&&(Object.assign(T,{left:-S,right:S,top:S,bottom:-S,far:S*5}),T.updateProjectionMatrix()),y?A.set(0,0,0):A.y=Math.round(Math.max(0,v.position.y-5)/4)*4,u.position.copy(A).addScaledVector(e.sunDir.value,S*2.4),u.shadow.normalBias=y?.52:.035;return}u.position.copy(A).addScaledVector(e.sunDir.value,88)},dispose(){i.dispose(),u.shadow.dispose(),o.dispose(),a.remove(c,u,u.target,f),c.geometry.dispose(),c.material.dispose()}}}const No=`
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
  // Low uses four quarter turns spanning the same depth footprint. Keep
  // the strength and the sample pattern stable in motion and at night.
  bool lightPass=surfaceDetail==0.;
  vec2 axis=vec2(.74,.66);
  for(int i=0;i<8;i++){
    if(lightPass && i==4)break;
    float radius=lightPass?.021+.036*float(i):.012+.018*float(i);
    vec2 off=axis*radius*vec2(pixel.x/pixel.y,1.)/max(d,1.);
    float diff=d-zAt(screen+off);
    ao+=smoothstep(.014,.16,diff)*(1.-smoothstep(.23,1.,diff));
    axis=lightPass?vec2(-axis.y,axis.x):mat2(-.737,.676,-.676,-.737)*axis;
  }
  if(lightPass)ao*=2.;
  return 1.-ao*(.054+.013*localReef);
}
vec3 glimmer(vec3 r,vec3 n){
  vec3 halfDir=normalize(sunDir-r);
  float glitter=max(0.,dot(halfDir,n));
  float sun=max(0.,dot(sunDir,reflect(r,n)));
  vec3 light=lit(vec3(1.24,1.19,1.),vec3(1.72,.87,.47),vec3(.35,.77,1.6));
  return light*(9.4*pow(glitter,5370.)+.26*pow(sun,85.)+.093*pow(sun,8.));
}
${ls}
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
  float light=lit(1.,.61,.158);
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
  vec3 sheen=lit(mix(vec3(.66,1.,1.29),vec3(1.76,1.24,1.11),bandLight),vec3(1.31,.55,.31),vec3(.07,.21,.39));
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
  // Neither wave sample can displace the surface by more than .087 m.
  // Skip both on land, except underwater where dive() also needs sea.
  if(sea>0. && sea<90. && abs(r.y)>.012 && (below>.5 || (sea-hit)*abs(r.y)<.09)){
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
}`;function Vo(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),o=Array.from({length:1024},t);function r(i,l,c){const u=Math.floor(i),f=Math.floor(l),m=(d,p)=>o[(d&31)+32*(p&31)],w=_.smootherstep(i-u,0,1),h=_.smootherstep(l-f,0,1);return _.lerp(_.lerp(m(u%c,f%c),m((u+1)%c,f%c),w),_.lerp(m(u%c,(f+1)%c),m((u+1)%c,(f+1)%c),w),h)}for(let i=0;i<256*256;i++){const l=i%256/256,c=Math.floor(i/256)/256,u=r(l*8,c*8,8),f=r(c*16,l*16,16),m=r(l*32,c*32,32);let w=9,h=9;const d=l*11,p=c*11;for(let g=Math.floor(p)-1;g<=Math.floor(p)+1;g++)for(let x=Math.floor(d)-1;x<=Math.floor(d)+1;x++){const b=(x+11)%11+32*((g+11)%11),k=Math.hypot(x+.09+.82*o[b]-d,g+.09+.82*o[b+16]-p);k<w?(h=w,w=k):k<h&&(h=k)}s.set([255*(.64*u+.36*m),255*(.67*f+.33*m),255*(.66*u+.34*f),255*Math.min(1,h-w)],i*4)}const n=new ts(s,256,256);return n.generateMipmaps=n.needsUpdate=!0,n.wrapS=n.wrapT=Qt,n.magFilter=ss,n.minFilter=os,n}function ri(a,e){const t=new fe(new je(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let P=0;P<s.length;P++){const U=-rs((P%512+.5)*236/512-118,(Math.floor(P/512)+.5)*242/512-144);s[P]=Math.round(255*_.clamp(U/22,0,1))}const o=new ts(s,Math.sqrt(s.length),Math.sqrt(s.length),qs);o.minFilter=o.magFilter=ss,o.needsUpdate=!0;const r=new Ye(1,1,{type:ft,samples:4,depthTexture:new Bs(1,1,Rs)}),n=new Fs(-32,32,32,-32,.01,.45);n.position.set(0,.18,-6),n.up.set(0,0,-1),n.lookAt(0,0,-6),n.layers.set(8);const i=new Ds({side:wt,fog:!1}),l=new Ye(1536,1536,{generateMipmaps:!0,minFilter:os,depthBuffer:!1}),c=new xt(0),u=(e==null?void 0:e.plunge)??zo(),f=new Ge,m=new Ge(0,-6),w={value:0},h={value:0},d={value:1},p={value:0},g={value:0},x={value:1};let b,k;const R=e?new je(700.5,700.5,1401,1401):new je(118,144,236,242);let z=!1;const v=new Ye(1,1,{type:ft}),A=new fe(v.texture),y=new Ls,M=new Ps,S=new _s,T=new Ge,C=new nt,q=new Jt,G=new W,L=new W,F=new Ge,O=Vo(),I=[new Is(new W(0,1,0),0)],H=new Ne(new Gs(2,2),new it({uniforms:{...a,plaza:g,surfaceDetail:x,scoped:w,localReef:d,rangeZ:{value:f},maskCenter:{value:m},wide:{value:+!!e},altitude:p,field:{value:R},contactMap:{value:l.texture},plunge:{value:new W(u.x,u.z,u.r)},bathymetry:{value:o},eye:{value:G},ip:{value:C},rot:{value:q},sceneMap:{value:r.texture},sceneDepth:{value:r.depthTexture},pixel:{value:T},mirror:A,skyOnly:h,patterns:{value:O},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:No,depthTest:!1,depthWrite:!1}));H.frustumCulled=!1,M.add(H);const{bloom:K,output:te}=Wo(!0);let D,V=1,E=0,ee=0,j=0,N=!0,se=0,le=0;return{weather:t.value,buffers:{source:r,contactMap:l,bounce:v,bloom:K},async prewarm(P,U,oe,Z){const ie=P.getRenderTarget(),$=P.clippingPlanes,xe=[];try{if(Z&&(r.samples=Math.min(Z.samples,P.capabilities.maxSamples)),P.setRenderTarget(r),xe.push(P.compileAsync(U,oe)),xe.push(P.compileAsync(M,S)),P.initTexture(O),P.initTexture(o),(Z==null?void 0:Z.reflection)!==0){P.setRenderTarget(v),P.clippingPlanes=I,y.copy(oe),e&&y.layers.disable(7);const ze=new ns;U.traverse(we=>{we.layers.test(y.layers)&&we instanceof Ne&&ze.children.push(we)}),xe.push(P.compileAsync(ze,y,U))}}finally{P.clippingPlanes=$,P.setRenderTarget(ie)}await Promise.all(xe)},render(P,U,oe,Z,ie=!1,$){var Tt,zt;w.value=Number(ie),h.value=Number(ie||($==null?void 0:$.reflection)===0),A.value=h.value?null:v.texture,P.toneMapping=Os,P.toneMappingExposure=.98,x.value=fo($),K.enabled=($==null?void 0:$.bloom)??(Z==null?void 0:Z.bloom)??!0;const xe=P.getRenderTarget();P.getDrawingBufferSize(F);const ze=d.value&&P.capabilities.maxSamples>=4&&F.x>=1440;if(!$&&ze){const $e=performance.now(),Ce=$e-E;if(E=$e,Ce>0&&Ce<100&&(j+=Ce,++ee===90)){const qe=j/ee;se=qe>17.1?se+1:0,le=qe<11?le+1:0,se>=2&&(N=!1),le>=6&&(N=!0),j=ee=0}}const we=ze&&N,kt=$?uo($,F.x,F.y,!!we,P.getPixelRatio()):we?Math.min(4/3,2560/F.x,1440/F.y):Math.min(1,[1024,1440,1920][(Z==null?void 0:Z.quality)??2]/F.x),ge=Math.max(1,Math.round(F.x*kt)),ve=Math.max(1,Math.round(F.y*kt));D||(D=new Ks(P,new Ye(ge,ve,{type:ft,depthBuffer:!1})),D.setPixelRatio(1),D.addPass(new $s(M,S)),D.addPass(K),D.addPass(te));const Mt=ge!==r.width||ve!==r.height;Mt&&D.setSize(ge,ve);const Ke=K.enabled?($==null?void 0:$.shadow)===2?.67:1:0;(Mt||Ke!==V)&&(V=Ke,K.setSize(Math.max(32,Math.round(ge*Ke)),Math.max(32,Math.round(ve*Ke))));const St=$?Math.min($.samples,P.capabilities.maxSamples):4;r.samples!==St&&(r.dispose(),r.samples=St),r.setSize(ge,ve);const At=($==null?void 0:$.contact)??1536,rt=($==null?void 0:$.reflection)??.45;if(l.setSize(At,At),v.setSize(Math.max(1,Math.ceil(ge*rt)),Math.max(1,Math.ceil(ve*rt))),T.set(1/ge,1/ve),P.setRenderTarget(r),P.render(U,oe),e&&(b===void 0&&(b=U.getObjectByName("village Fountain")??null),g.value=+(!!(b!=null&&b.visible)&&!!((Tt=b.parent)!=null&&Tt.visible))),G.copy(oe.position),q.setFromMatrix4(oe.matrixWorld),C.copy(oe.projectionMatrixInverse),f.set(oe.near,oe.far),p.value=e?_.smoothstep(G.y,220,690):0,e&&(m.set(Math.round(G.x),Math.round(G.z)),n.position.set(m.x,.18,m.y)),!ie&&!a.below.value&&p.value<.999){y.copy(oe),e&&y.layers.disable(7),y.zoom=.83,y.updateProjectionMatrix(),y.position.y*=-1,oe.getWorldDirection(L),L.y*=-1,y.lookAt(L.add(y.position));const $e=P.clippingPlanes,Ce=P.shadowMap.autoUpdate;if(P.shadowMap.autoUpdate=!1,!z){for(const ct of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(zt=U.getObjectByName(ct))==null||zt.traverse(lt=>{lt instanceof Ne&&!lt.userData.submerged&&lt.layers.enable(8)});z=!0}const qe=U.overrideMaterial,Ct=U.background,ms=U.matrixWorldAutoUpdate;$&&(U.matrixWorldAutoUpdate=!1);try{if(U.overrideMaterial=i,U.background=c,P.setRenderTarget(l),P.render(U,n),U.overrideMaterial=qe,U.background=Ct,rt){P.clippingPlanes=I,k??(k=U.getObjectByName("Coral gardens"));const ct=k==null?void 0:k.visible;k&&(k.visible=!1);try{P.setRenderTarget(v),P.render(U,y)}finally{k&&(k.visible=!!ct)}}}finally{U.matrixWorldAutoUpdate=ms,U.overrideMaterial=qe,U.background=Ct,P.clippingPlanes=$e,P.shadowMap.autoUpdate=Ce}}P.setRenderTarget(xe),D.render(0)},dispose(){D==null||D.dispose(),K.materialHighPassFilter.dispose(),K.dispose(),te.dispose(),O.dispose(),o.dispose(),r.dispose(),i.dispose(),l.dispose(),v.dispose(),H.material.dispose(),H.geometry.dispose()}}}function Wo(a=!0){const e=new Ys(new Ge(1,1),a?.39:.32,a?.49:.38,a?1.57:1.09);e.bloomTintColors.forEach((s,o)=>s.setScalar([.57,.42,.21,.084,.022][o]));const t=new Zs;return a?(t.material.fragmentShader=t.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:e,output:t})}function ci(a){const e=new Set;a.traverse(t=>{if(t instanceof Es&&e.add(t),t instanceof Ne||t instanceof es||t instanceof js){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const o of Object.values(s))o instanceof Ns&&e.add(o)}}}),e.forEach(t=>t.dispose()),a.clear()}const Nt={morning:"morning",day:"afternoon",dusk:"sunset",night:"night"};function Vt(a,e){const t={morning:[],day:[],dusk:[],night:[]};if(!a||typeof a!="object")return t;const s=e.slice(0,e.lastIndexOf("/")+1);for(const o of Object.keys(Nt)){const r=Nt[o],n=a[r];if(Array.isArray(n))for(const i of new Set(n)){if(typeof i!="string"||!/^[\p{L}\p{N}][\p{L}\p{N} _'().-]*\.(mp3|ogg|m4a|wav)$/iu.test(i))continue;const l=i.slice(0,i.lastIndexOf(".")).replace(/[-_]+/g," ");t[o].push({title:l,url:s+r+"/"+encodeURIComponent(i)})}}return t}async function Xo(a,e){const t=window.setTimeout(()=>e.abort(),2200);try{const s=await fetch(a,{mode:"same-origin",redirect:"error",signal:e.signal,cache:"no-cache"});return Vt(s.ok?await s.json():null,a)}catch{return Vt(null,a)}finally{clearTimeout(t)}}const Wt={D6:[38,54,57,59,64],D9:[38,54,57,60,64],Dm:[38,53,57,60,64],Fsm:[42,52,57,61,68],Em:[40,55,59,62,66],A9:[33,55,59,61,64],A6:[33,52,57,59,66],Am:[33,55,59,60,64],Bm:[35,54,57,62,66],G6:[43,52,57,59,62],G9:[43,53,57,59,62],Gm:[43,53,58,62,69],C6:[36,52,55,57,62],C9:[36,52,55,58,62],Cm:[36,51,55,58,62],F6:[41,53,57,62,67],F9:[41,51,55,57,60],Fm:[41,51,56,60,67],Bb:[34,53,57,62,65],Bb9:[34,53,56,60,62],Bbm:[34,53,56,61,65],Eb:[39,55,58,62,65],Eb9:[39,55,58,61,65],Ab:[32,55,58,60,63],Db:[37,53,56,60,63],Ab9:[32,54,58,60,63],Gb:[42,53,58,61,68],E6:[40,52,56,61,66],E9:[40,54,56,59,62],Csm:[37,52,56,59,63],B9:[35,54,57,61,63],B6:[35,54,56,61,63],Fs9:[42,52,56,58,61],B7:[35,51,57,60,66],A7:[33,55,58,61,64],G7:[43,53,56,59,62]},Uo={morning:"Morning",day:"Afternoon",dusk:"Sunset",night:"Night"},Xe={morning:[{title:"Tidal Strings",key:"D major",bpm:88,swing:.03,changes:[["D6","Fsm","G6","A9","Bm","Em","A9","D6"],["G6","A9","Fsm","Bm","Em","G6","A9","A9"]],comp:"nylon",strings:["0.2.3.1.0..42.1.","0..13.2.0.4..2.1"],bass:["1.......5.......","1.............+."],rhythm:{},lead:"nylon",trim:.51,melody:[[[2,69],[6,73],[10,74],[17,73],[22,69],[28,68]],[[0,67],[5,71],[11,74],[19,76],[24,73]],[[3,71],[6,74],[12,69],[18,71],[21,73],[27,69]],[[1,64],[4,66],[10,69],[16,66],[22,62]]]},{title:"Porch Swing",key:"G major",bpm:104,swing:.09,changes:[["G6","C6","Bm","Em","C6","Am","D9","G6"],["Em","B7","Em","A9","Am","C6","D9","D9"]],comp:"nylon",strings:["0...x.3.1.2.","0.1.3...u..2"],bass:["1...........","1.......5..."],rhythm:{brush:["....X.......","........x..."]},lead:"keys",trim:.51,melody:[[[0,71],[5,69],[8,67],[14,64],[16,67],[20,72]],[[1,74],[4,71],[6,66],[12,67],[20,71]],[[2,67],[4,71],[8,76],[14,75],[18,71]],[[0,69],[6,66],[8,64],[12,62],[16,67]]]},{title:"Shell Collectors",key:"A major",bpm:96,swing:.16,changes:[["A6","Csm","D6","Dm","A6","Fsm","Bm","E9"],["D6","E9","A6","Fs9","Bm","E9","Csm","Fsm"]],comp:"nylon",strings:["0..2..x...3..1..","0.1..3..2..u..1."],bass:["1......5....8...","1.........5....."],rhythm:{rim:["............x...","....x..........."],brush:["..x.......x.....","......x.......x."]},lead:"nylon",trim:.58,melody:[[[0,64],[3,69],[7,71],[12,73],[19,68],[26,71]],[[2,69],[6,66],[9,64],[18,65],[24,69],[27,72]],[[0,74],[7,73],[10,69],[16,68],[19,66],[25,64]],[[3,71],[6,74],[12,73],[19,71],[25,68]]]}],day:[{title:"Veranda Bossa",key:"F major",bpm:104,swing:.015,changes:[["F6","Dm","Gm","C9","Am","D9","Gm","C9"],["Bb","Bbm","Am","Dm","Gm","G9","Gm","C9"]],comp:"nylon",strings:["x..u..x...u..x..","x..x..u..x...u.."],bass:["1.......5.....8.","1......15......."],rhythm:{brush:["..x...X...x...X.","..x...X...x...X."],rim:["....X.......x...","....x.......X..."]},lead:"keys",trim:.66,melody:[[[2,69],[5,72],[10,76],[15,74],[21,72],[27,69]],[[1,70],[6,69],[9,67],[17,64],[21,67],[28,70]],[[2,74],[8,72],[11,69],[19,68],[22,65],[27,61]],[[0,67],[6,70],[10,74],[16,72],[26,64]]]},{title:"Lime & Soda",key:"C major",bpm:114,swing:.06,changes:[["Dm","G9","C6","A7","Dm","G9","Em","A9"],["F6","Fm","Em","Am","D9","D9","Dm","G9"]],comp:"keys",strings:["..x..u..x..u....","x....u.x....x..u"],bass:["1.....5.8.......","1.......5..8..+."],rhythm:{kick:["x.......x.......","x.......x......."],hat:["..x...X...x...X.","..x...X...x...X."],rim:["...x..X.....x...","....x.....X..x.."]},lead:"nylon",trim:.51,melody:[[[0,65],[3,69],[8,72],[11,76],[18,74],[21,71],[25,69],[30,67]],[[2,64],[7,67],[12,72],[18,70],[23,69],[26,67]],[[0,72],[4,69],[7,67],[12,65],[20,68],[23,72],[28,75]],[[1,69],[4,72],[10,76],[18,74],[22,71],[27,67]]]},{title:"Two Market Boats",key:"B-flat major",bpm:98,swing:.02,changes:[["Bb","Gm","Cm","F9","Dm","G7","Cm","F9"],["Eb","F9","Dm","Gm","C9","Cm","F9","Bb"]],comp:"nylon",strings:["0..x..u.0..x..2.","0.x..u..0.x..u.."],bass:["1..........5....","1.....8.5......."],rhythm:{brush:["....X.....x.....","..x.....x...X..."],rim:["......x.....X...","...x......X....."],hat:["..x.......x.....","......x.......x."]},lead:"keys",trim:.53,melody:[[[3,65],[6,62],[10,65],[14,69],[20,70],[26,74]],[[0,72],[3,70],[8,67],[18,65],[21,63],[28,60]],[[1,67],[5,70],[9,74],[17,72],[20,69],[26,65]],[[2,63],[8,67],[12,69],[19,70],[24,65]]]}],dusk:[{title:"Ferry Lights",key:"E major",bpm:80,swing:.04,changes:[["E6","B6","Csm","A6","Fsm","B9","A6","E6"],["Csm","Fs9","B6","E9","A6","Fsm","B9","B9"]],comp:"keys",strings:["x.........u.....","x......2....3..."],bass:["1......5....8...","1...........5..."],rhythm:{kick:["x.........x.....","x..............."],brush:["....X.......x...","....x.......X..."]},lead:"nylon",trim:.72,melody:[[[2,68],[5,71],[9,76],[14,75],[20,71],[27,66]],[[1,64],[4,68],[10,71],[19,73],[24,69]],[[4,73],[8,76],[13,75],[18,73],[20,70],[27,68]],[[3,66],[7,68],[12,71],[20,68],[26,64]]]},{title:"Ochre Sails",key:"B-flat major",bpm:77,swing:0,changes:[["Eb","Dm","Cm","Bb","Eb","F9","Gm","F9"],["Gm","F6","Eb","Dm","Cm","F9","Bb","Bb9"]],comp:"nylon",strings:["0.2.3.0.4.2.","0.1.3.u...2."],bass:["1...........","1.....5....."],rhythm:{brush:["......X.....","......x...x."]},lead:"keys",trim:.56,melody:[[[0,70],[4,74],[8,77],[14,76],[18,72]],[[2,67],[6,70],[10,72],[16,69],[20,65]],[[2,74],[6,70],[10,69],[12,67],[18,65],[20,62]],[[0,63],[4,67],[8,70],[16,69],[20,65]]]},{title:"Last Picnic",key:"A minor",bpm:90,swing:.11,changes:[["Am","Em","F6","C6","Dm","Am","F6","E9"],["C6","G6","Am","Em","F6","Dm","B7","E9"]],comp:"keys",strings:["x.....3..u...2..","..u...x.....u..."],bass:["1.........5.....","1.....5.......+."],rhythm:{rim:["............x...","....x.......x..."],kick:["X...............","X......x........"],brush:["......x.......x.","..x.......x....."]},lead:"nylon",trim:.61,melody:[[[0,69],[3,72],[7,71],[11,67],[18,64],[22,66],[25,67]],[[2,69],[9,65],[12,64],[16,62],[21,64],[27,67]],[[0,72],[4,76],[7,74],[14,71],[19,69],[22,67]],[[0,65],[4,69],[8,72],[14,71],[19,68],[25,64]]]}],night:[{title:"Indigo Hop",key:"C minor",bpm:78,swing:.29,changes:[["Cm","Fm","Bb9","Eb","Ab","Dm","G7","G7"],["Fm","Bb9","Eb","Ab","Db","Fm","G7","Cm"]],comp:"keys",strings:["x........u......","..u....x....u..."],bass:["1......5....8...","1.........5...+."],rhythm:{kick:["X......x..X.....","X.....x....X...."],snare:["....X.......X...","....X.......X..x"],hat:["x.X.x.X.x.X.x.X.","x.X.x...x.X.x.x."]},lead:"keys",trim:.67,melody:[[[1,67],[6,70],[10,74],[18,72],[24,68]],[[3,65],[6,68],[13,72],[21,70],[28,67]],[[0,68],[7,72],[10,75],[16,77],[22,72],[27,68]],[[3,62],[6,65],[10,68],[18,67],[25,63]]]},{title:"Moon Ferry",key:"F-sharp minor",bpm:72,swing:.18,changes:[["Fsm","Bm","E9","A6","D6","Csm","Bm","Csm"],["D6","E6","Csm","Fsm","Bm","E9","A6","Csm"]],comp:"keys",strings:["x.....u.........","...u....x....u.."],bass:["1.....8...5.....","1........5......"],rhythm:{kick:["X....x........x.","X.....x....X...."],snare:["........X.......","........X....x.."],hat:["..x..xX...x...X.","..X...x...x...Xx"],brush:["....x.......x...","............x..."]},lead:"nylon",trim:.64,melody:[[[2,61],[5,64],[11,68],[17,66],[22,62],[28,61]],[[0,59],[6,64],[10,68],[17,69],[25,64]],[[3,66],[6,69],[10,73],[13,76],[18,75],[25,71]],[[2,62],[7,66],[11,69],[19,68],[26,64]]]},{title:"Blue Shutters",key:"A-flat major",bpm:85,swing:.38,changes:[["Ab","Cm","Fm","Eb9","Db","Bbm","Eb9","Ab"],["Bbm","Eb9","Ab","Ab9","Db","Gb","Fm","Eb9"]],comp:"keys",strings:["..x....u..2.....","x.....u.......3."],bass:["1.......5..8....","1..5......8...+."],rhythm:{kick:["X.....x.X....x..","X..x......X....."],rim:["....X.......X...","....X.......X..."],snare:["............x...","....x..........."],hat:["x.X...x.x.X...x.","x.X...X.x.X..xx."]},lead:"keys",trim:.58,melody:[[[3,72],[6,75],[12,70],[18,67],[22,70],[28,74]],[[2,72],[5,68],[10,67],[14,65],[19,67],[26,61]],[[2,65],[4,68],[11,72],[16,73],[23,70],[27,67]],[[3,61],[8,65],[14,68],[20,67],[26,63]]]}]},Ho=(a,e)=>Uo[a]+" · "+Xe[a][e].title,Ko=a=>a.strings[0].length*15/a.bpm,be=[0,0,1,1,0],$o=[[0,1,0,3],[2,2,3,3]],Yo=a=>8*be.length*Ko(a),Zo={kick:.28,brush:.13,rim:.112,hat:.061,snare:.203};function Qo(a,e,t){const s=a.strings[0].length,o=Math.floor(e/s),r=e%s,n=o>>3,i=o%8;if(n>=be.length)return;const l=a.changes[be[n]],c=Wt[l[i]],u=n===be.length-1,f=n===1||n===3,m=(o+(n===1||n===4?1:0))%2,w=r%4>=2?a.swing*15/a.bpm:0,h=a.trim*(f?.89:1)*(.97+.03*Math.sin(o*11+r*3.1)),d=.003*Math.sin(7*o+r*5),p=(z,v,A,y=0)=>t(z,h*v,A,w+y+.003+d),g=(z,v)=>{for(let A=1;A<5;A++){const y=z?5-A:A;p(a.comp,v*(y===4?1:.84),c[y],(A-1)*(a.comp==="keys"?.005:.012))}};if(u&&i===7){r===0&&(p("bass",.26,c[0]),g(!1,.14));return}if(i===7&&r>s-5)return;const x=a.bass[m][r];if(x!=="."){const z=x==="+"?Wt[l[(i+1)%8]][0]-1:c[0]+(x==="5"?7:x==="8"?12:0);p("bass",(r===0?.37:.275)*(a.rhythm.kick?1:.84),z,.008)}const b=a.strings[m][r];if(b==="x"||b==="u")g(b==="u",b==="x"?.171:.127);else if(b!=="."){const z=b==="0"?c[0]+12:c[Number(b)];p(a.comp,b==="0"?.404:.287,z,.009)}if(!f||i>=4)for(const z in a.rhythm){const v=z,A=a.rhythm[v][m][r];A!=="."&&p(v,Zo[v]*(A==="X"?1:.61),void 0,v==="snare"?.023:.004)}if(n===3&&i<4&&r===0&&b==="."&&g(!0,.086),f&&i<2||u&&i===6&&r>=s/2)return;const k=i%2*s+r,R=$o[be[n]][i>>1];for(const[z,v]of a.melody[R]){if(k!==z)continue;const A=i>=4||be[n]===1&&i%4>=2;let y=v;if(A){let S=1/0;for(let T=1;T<5;T++){const C=c[T]+12*Math.round((v-c[T])/12);Math.abs(v-C)<S&&(y=C,S=Math.abs(v-C))}}const M=n===3?a.lead==="nylon"?"keys":"nylon":a.lead;p(M,M==="keys"?.29:.385,y,.014+(i+r)%4*.004)}}const Jo={nylon:[1.9,-.21],keys:[2.36,.23],bass:[1.27,0],brush:[.32,.22],kick:[.39,0],rim:[.105,-.22],snare:[.25,.09],hat:[.119,-.35]},{sin:Q,exp:J,PI:Xt}=Math;function en(a,e){const[s,o]=Jo[e],r=a.createBuffer(2,Math.floor(24e3*s),24e3),n=r.getChannelData(0),i=r.getChannelData(1);let l=7101,c=0,u=0;for(let f=0;f<n.length;f++){const m=f/24e3,w=2*Xt*m;l=Math.imul(l,1664525)+1013904223>>>0;const h=l/2147483648-1;c+=.31*(h-c);const d=h-u;u=h;let p=0;if(e==="nylon"){const x=w*261.626+.01*Q(5.36*w)+.16*(1-J(-25*m));p=(.61*Q(x)+.23*Q(2.002*x)*J(-1.8*m)+.16*Q(3.006*x)*J(-3.2*m)+.08*Q(5.019*x)*J(-5*m)+.04*Q(7.04*x)*J(-10*m))*J(-2.97*m),p+=(.176*c+.14*Q(184*w))*J(-68*m)+.036*Q(1.004*x)*J(-1.8*m)}else if(e==="keys"){const x=w*261.626+.041*Q(4.03*w),b=Q(3.006*x)*J(-3.8*m)+.07*Q(7.02*x)*J(-8*m);p=(.76*Q(x+.46*b)+.124*b+.08*Q(2*x))*J(-1.92*m)*(.92+.08*Q(3.84*w))}else if(e==="bass"){const x=w*73.416;p=(.76*Q(x)+.24*Q(x*2)*J(-3*m)+.11*Q(3*x)*J(-7*m))*J(-3.8*m)}else e==="kick"?p=.91*Q(w*54+12*(1-J(-45*m)))*J(-13*m)+.12*c*J(-110*m):e==="snare"?p=(.91*c+.16*d)*J(-21*m)+.35*Q(w*179)*J(-32*m):e==="brush"?p=(.59*c+.23*d)*Q(m*Xt/s)*J(-4*m):e==="rim"?p=(.48*Q(w*594)+.34*Q(w*981)+.32*h)*J(-71*m):p=(.42*d+.32*c)*J(-49*m);p*=Math.min(1,m/(e==="bass"||e==="keys"?.009:.002),(s-m)*68),n[f]=p*(1-o)+(f>=859?.087*i[f-859]:0),i[f]=p*(1+o)+(f>=1267?.071*n[f-1267]:0)}return r}const tn={sunshine:0,overcast:.1,tropical_rain:.53,monsoon_storm:1};function sn(a,e){const t=new Map;function s(o,r,n,i){const l=Xe[o][r],c=15/l.bpm,u=new Set,f=e?a.createBiquadFilter():void 0;f&&(f.type="highshelf",f.frequency.value=1650,f.connect(n));let m=0,w=-1;function h(d,p){const g=e?tn[e()]:0;for(g!==w&&(f&&(w<0?f.gain.setValueAtTime(-4.8*g,d):f.gain.setTargetAtTime(-4.8*g,d,.72)),w=g),m=Math.max(m,Math.ceil((d-i)/c));i+m*c<p;){const x=i+m*c;Qo(l,m++,(b,k,R,z=0)=>{t.has(b)||t.set(b,en(a,b));const v=a.createBufferSource(),A=a.createGain();v.buffer=t.get(b),R!==void 0&&(v.playbackRate.value=2**((R-(b==="bass"?38:60))/12));const y=b==="bass"?.06:R===void 0?.31:.15;A.gain.value=k*(1-w*y),v.connect(A).connect(f??n),u.add(v),v.onended=()=>{u.delete(v),v.disconnect(),A.disconnect()},v.start(x+z)})}}return{schedule:h,get elapsed(){return Math.max(0,a.currentTime-i)},get remaining(){return Yo(l)+i-a.currentTime},dispose(){for(const d of u)d.stop();u.clear(),f==null||f.disconnect()}}}return{part:s,voice(o,r,n,i){const l=s(o,r,n,a.currentTime+.04-i);let c=0;function u(){const f=a.currentTime;l.schedule(f,f+.35),c=window.setTimeout(u,120)}return u(),{get elapsed(){return l.elapsed},get remaining(){return l.remaining},dispose(){clearTimeout(c),l.dispose()}}}}}const Ue=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],hs=[...Ue,"Island Hours"],fs="thirdspaces.radio.v1";function on(a,e,t,s,o,r=Math.random){const n=o.filter(f=>!t.includes(f)),i=n.filter(f=>!s.includes(f)),l=i.length?i:n.length?n:o,c=e==="night"?3:e==="dusk"?2:1,u=l.flatMap(f=>a[f].station===c?[f,f,f,f]:[f]);return u[Math.floor(r()*u.length)]}function nn(a,e,t=Math.random){const s=Xe[a].map((i,l)=>l),o=e.at(-1);e.length===s.length&&(e.length=0);const r=s.filter(i=>i!==o&&!e.includes(i)),n=r[Math.floor(t()*r.length)];return e.push(n),n}function an(a,e){var r;const t={morning:[],day:[],dusk:[],night:[]},s={channel:e?Ue.length:0,volume:50,paused:!1,last:-1,heard:[],recent:[],takes:t},o=n=>Number.isInteger(n)&&!!a[n];try{const n=JSON.parse(localStorage.getItem(fs)??"{}");Number.isInteger(n.channel)&&(e?hs:Ue)[n.channel]&&(s.channel=n.channel),Number.isFinite(n.volume)&&(s.volume=Math.round(Math.min(100,Math.max(0,n.volume)))),s.paused=n.paused===!0;for(const i of Object.keys(t)){const l=(r=n.takes)==null?void 0:r[i];Array.isArray(l)&&l.length<=Xe[i].length&&(t[i]=[...new Set(l.filter(c=>Number.isInteger(c)&&Xe[i][c]))])}o(n.last)&&(s.last=n.last,s.heard=Array.isArray(n.heard)?[...new Set(n.heard.filter(o))]:[n.last],s.recent=Array.isArray(n.recent)?n.recent.filter(o).slice(-3):[n.last])}catch{}return s}function Ut(a,e){const t=new Audio,s=a.createMediaElementSource(t),o=a.createGain();return s.connect(o).connect(e),{media:t,source:s,gain:o,index:-1,stop:0,cue:void 0,voice:void 0}}function et(a){var e;clearTimeout(a.stop),a.media.pause(),a.cue&&a.voice&&(a.cue.offset=a.voice.elapsed),(e=a.voice)==null||e.dispose(),a.voice=void 0}function Fe(a,e,t,s=a.context.currentTime){const o=a.gain,r=o.value;if(o.cancelScheduledValues(s),o.setValueAtTime(r,s),t===4)for(let n=1;n<16;n++){const i=n*Math.PI/32,l=e?Math.hypot(r*Math.cos(i),Math.sin(i)):r*Math.cos(i);o.linearRampToValueAtTime(l,s+t*n/16)}o.linearRampToValueAtTime(e,s+t)}function li(a,e,t,s){const o=lo(),r=e.map((D,V)=>V),n=an(e,!!s),i=new Set,l=()=>n.channel===Ue.length,c=new Set;let u,f,m,w,h=0,d=0,p=0,g=-1,x=0,b,k,R,z,v=!1,A=!1,y=!1,M=!1,S=0,T=0,C=0;function q(){try{localStorage.setItem(fs,JSON.stringify(n))}catch{}te.onChange()}function G(){clearTimeout(S),clearTimeout(h),clearTimeout(d),clearTimeout(p),S=0}function L(){!f||y||A||n.paused||(f.phase!==t()||!v&&(k!=null&&k.voice)&&k.voice.remaining<=4?I(4):h=window.setTimeout(L,180))}function F(){C=performance.now(),S=window.setTimeout(()=>I(1.6),T)}function O(D=!1){if(!(y||n.paused||A||v||T)&&!(M&&(!D||i.size))){if(!R){const V=a.getContext(),E=a.getBus("music");if(!V||!E)return;R=V.createGain(),R.gain.value=n.volume/100,o.connect(V,R,E),b=[Ut(V,R),Ut(V,R)]}l()?!f||f.phase!==t()?I(k?4:.45):((k==null?void 0:k.cue)!==f||!k.voice&&k.media.paused)&&K(.45):g<0?I(.45):(M||!k||k.media.paused)&&K(.45)}}function I(D){var ee;if(G(),T=0,v=M=!1,x++,l()&&s){g=-1;const j=((ee=globalThis.navigator)==null?void 0:ee.onLine)===!1;if(!m&&!j){if(q(),!R||n.paused||A||y)return;v=!0,te.onChange(),w||(w=new AbortController,Xo(s.manifest,w).then(Z=>{m=Z,!y&&l()&&!n.paused&&!A&&I(D)}));return}const N=t(),se=(f==null?void 0:f.phase)===N?f:void 0,le=j?[]:(m==null?void 0:m[N])??[],P=le.filter(Z=>!c.has(Z.url)&&Z!==(se==null?void 0:se.track)),U=se!=null&&se.track?le.indexOf(se.track):-1,oe=P.find(Z=>le.indexOf(Z)>U)??P[0];f={phase:N,take:oe?0:nn(N,n.takes[N]),offset:0,track:oe},q(),K(D);return}f=void 0;const V=g<0?n.last:g,E=r.filter(j=>!i.has(j)&&j!==V&&j!==n.last&&(!n.channel||e[j].station===n.channel));if(!E.length){x++,M=!0,te.onChange();return}g=n.channel?E.find(j=>j>V)??E[0]:on(e,t(),n.heard,n.recent,E),M=!1,q(),K(D)}function H(){if(n.paused||A){x++,v=!1,S&&(T=Math.max(1,T-(performance.now()-C))),G();for(const D of b??[])et(D);return}if(T){F();return}i.clear(),M=!1,O()}function K(D){var oe,Z;if(!b||y||n.paused||A)return;const V=++x,E=k,ee=(E==null?void 0:E.index)===g&&E.cue===f&&!E.media.ended&&!E.media.error,j=ee?E:b[0]===E?b[1]:b[0],{media:N,gain:se}=j;if(clearTimeout(h),f&&(h=window.setTimeout(L,180)),clearTimeout(j.stop),v=!0,M=!1,f&&E&&j!==E&&j!==z&&(j.voice||!N.paused)){Fe(se,0,.065),Fe(E.gain,1,.065),d=window.setTimeout(()=>{V===x&&(et(j),K(D))},72);return}function le(){V===x&&(clearTimeout(p),k=j,z=void 0,v=!1,i.clear(),E&&E!==j&&(E.voice||!E.media.paused)&&(Fe(E.gain,0,D),E.stop=window.setTimeout(()=>et(E),D*1e3+30)),Fe(se,1,D),!ee&&!f&&(n.last=g,n.recent=[...n.recent.slice(-2),g],n.heard.includes(g)||n.heard.push(g),n.heard.length===e.length&&(n.heard=[])),q())}if(se.gain.cancelScheduledValues(0),se.gain.value=0,(oe=j.voice)==null||oe.dispose(),j.voice=void 0,f&&!f.track){N.onended=N.ontimeupdate=N.onerror=null,N.pause(),j.index=-1,j.cue=f,u??(u=sn(se.context,s==null?void 0:s.weather)),j.voice=u.voice(f.phase,f.take,se,f.offset),le();return}!ee&&(z!==j||j.index!==g||j.cue!==f||N.error||N.ended)&&(z=j,N.pause(),N.src=((Z=f==null?void 0:f.track)==null?void 0:Z.url)??e[g].url,j.index=g,j.cue=f),N.loop=!!f&&m[f.phase].filter(ie=>!c.has(ie.url)).length===1,te.onChange();const P=()=>{if(V===x){if(v=!1,z=void 0,f!=null&&f.track){N.pause(),c.add(f.track.url),I(D);return}i.add(g),I(.4)}};f&&(p=window.setTimeout(P,5200)),N.onerror=P;let U=!1;N.ontimeupdate=()=>{const ie=N.duration-N.currentTime;if(!(V!==x||v||U||N.paused||!(ie>0))){if(f){!N.loop&&N.duration>5&&ie<=4&&I(4);return}ie>2.4||(U=!0,Fe(se,0,ie))}},N.onended=()=>{if(!(V!==x||v)){if(f){I(.45);return}x++,T=7e3,F(),te.onChange()}},N.play().then(le,ie=>{V===x&&(!f&&ie.name==="NotAllowedError"?(v=!1,M=!0,te.onChange()):P())})}const te={submerged:D=>o.update(D),onChange:()=>{},unlock:O,get channel(){return n.channel},get volume(){return n.volume},get paused(){return n.paused},get needsPlay(){return n.paused||M},get title(){var D,V;return l()?f?((D=f.track)==null?void 0:D.title)??Ho(f.phase,f.take):"":((V=e[g<0?n.last:g])==null?void 0:V.title)??""},get status(){return n.paused?"Paused":M?"Audio unavailable":T?"Island sounds":v?"Tuning in…":k?n.volume===0?"Muted":"On air":"Ready"},setVolume(D){Number.isFinite(D)&&(n.volume=Math.round(Math.min(100,Math.max(0,D))),R&&R.gain.setTargetAtTime(n.volume/100,R.context.currentTime,.022),q())},channelStep(D){const V=s?hs.length:Ue.length;n.channel=(n.channel+(D<0?-1:1)+V)%V,te.next()},next(){i.clear(),c.clear(),I(l()?4:.65)},toggle(){n.paused=M?!1:!n.paused,H(),q()},suspend(D){A!==D&&(A=D,H())},dispose(){y=!0,x++,w==null||w.abort(),G();for(const D of b??[])et(D),D.media.onended=D.media.ontimeupdate=D.media.onerror=null,D.media.removeAttribute("src"),D.media.load(),D.source.disconnect(),D.gain.disconnect();o.dispose(),R==null||R.disconnect()}};return te}const He={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},ye=a=>Object.hasOwn(He,a);function ut(a,e){const t=e.findIndex(f=>f[0]>=a);if(t===0)return e[0][1];const[s,o,r]=e[t-1],[n,i,l]=e[t],c=n-s,u=(a-s)/c;return o+(i-o)*u*u*(3-2*u)+c*u*(1-u)*((1-u)*r-u*l)}function rn(a,e,t,s,o){const{period:r,pace:n,stand:i,lean:l,lift:c}=He[a],u=r*n,f=i*u,m=a==="walk"?.26:a==="run"?.49:.65,w=.25,h=w+i,d=.21+i,p=f+u*.018,g=[[0,0,u],[i,f,u],[i+.045,p,0],[d,p*.84,-.78],[.5,0,-1.64],[1-d,-p*.84,-.78],[1-i-.045,-p,0],[1-i,-f,u],[1,0,u]],x=[[0,m,0],[i,.16,0],[i+.085,.47,3],[.4,c,0],[.64,c*.62,-2.1],[1-i-.035,.115,0],[1-i,.135,1.22],[1,m,0]],b=[[0,0,0],[i*.55,.02,.4],[i,.3,2.5],[i+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-i-.02,-.21,0],[1-i*.5,0,0],[1,0,0]];return k=>{const R=(k/(Math.PI*2)+1-h)%1,z=ut(R,x),v=z+o,A=t*Math.sin(v),y=e+t*Math.cos(v),M=Math.asin(ut(R,g)/Math.hypot(A,y))-Math.atan2(A,y)-s;return[M-l,z,ut(R,b)-M-z]}}function Ee(a,e){const t=a.getObjectByName(e),s=t.getWorldQuaternion(new Y),o=t.parent.getWorldQuaternion(new Y).invert(),r=new Y,n=new Te(0,0,0,"YXZ");return{bone:t,local(i){return r.copy(o).multiply(i).multiply(s)},rotation(i=0,l=0,c=0){return r.setFromEuler(n.set(i,l,c)).premultiply(o).multiply(s)}}}function cn(a,e){const t=e.name==="sit";for(const s of[-1,1]){const o=s===1?"L":"R",r=t?.71:e.name==="sprint"?.52:.625,n=new Y().setFromAxisAngle(new W(0,0,1),-s*r);for(const i of["upperArm","lowerArm"]){const l=a.getObjectByName(i+o),c=e.tracks.find(d=>d.name===l.uuid+".quaternion");if(!c)continue;const u=l.getWorldQuaternion(new Y),f=u.clone().invert().multiply(n).multiply(u),m=l.parent.getWorldQuaternion(new Y),w=m.clone().invert().multiply(n.clone().invert()).multiply(m),h=new Y;for(let d=0;d<c.values.length;d+=4)h.fromArray(c.values,d).multiply(f),i==="lowerArm"&&h.premultiply(w),h.normalize().toArray(c.values,d)}}}function ln(a){const e=Ee(a,"shoulderR"),t=Ee(a,"upperArmR"),s=Ee(a,"lowerArmR"),o=new Y,r=new Y,n=new Y,i=a.getObjectByName("CoveGuest"),l=new W(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),c=new Y().setFromUnitVectors(l,new W(-.9,.4,.17).normalize()),u=new Y().setFromAxisAngle(new W(0,0,1),.38).multiply(c),f=c.clone().invert(),m=new Y,w=new W,h=i&&a.getObjectByName("handR")?Ee(a,"handR"):void 0,d=new Y,p=new Y,g=new W(0,0,1),x=new W,b=new W,k=new W;let R=!1;return{restore(){R&&(e.bone.quaternion.copy(o),t.bone.quaternion.copy(r),s.bone.quaternion.copy(n),h&&h.bone.quaternion.copy(d),R=!1)},apply(z){o.copy(e.bone.quaternion),r.copy(t.bone.quaternion),n.copy(s.bone.quaternion);const v=_.smoothstep(z,0,.3)*_.smoothstep(1.6-z,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),v),i){if(w.set(-.58+.13*Math.sin(15*z),.79,.22).normalize(),m.setFromUnitVectors(l,w),h){d.copy(h.bone.quaternion),x.crossVectors(g,l).applyQuaternion(m),b.copy(g).projectOnPlane(w).normalize();const A=Math.atan2(k.crossVectors(x,b).dot(w),x.dot(b));m.premultiply(p.setFromAxisAngle(w,A*.65)),h.bone.quaternion.slerp(h.local(p.setFromAxisAngle(l,A*.35)),v)}m.premultiply(f),t.bone.quaternion.slerp(t.local(u),v),s.bone.quaternion.slerp(s.local(m),v)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),v),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*z)),v);R=!0}}}function dt(a,e){const t=new bt(a);t.clipAction(e).play();const s=new W,o=new W,r=new W,n=new Y,i=new Y,l=new Te;for(const c of[-1,1]){const u=c===1?"L":"R",f=a.getObjectByName("upperArm"+u),m=a.getObjectByName("hand"+u),w=a.getObjectByName("lowerLeg"+u),h=e.tracks.find(g=>g.name===w.uuid+".quaternion");if(h)for(let g=0;g<h.values.length;g+=4)l.setFromQuaternion(n.fromArray(h.values,g)),!(l.x>=0)&&(l.x=0,n.setFromEuler(l).toArray(h.values,g));const d=e.tracks.find(g=>g.name===f.uuid+".quaternion");if(!d)continue;const p=d.values.slice();d.times.forEach((g,x)=>{t.setTime(g),m.getWorldPosition(o),!(o.x*c>=.055)&&(f.getWorldPosition(r),s.subVectors(o,r).normalize(),o.x=.055*c,o.sub(r).normalize(),n.setFromUnitVectors(s,o),f.parent.getWorldQuaternion(i),n.multiply(i).premultiply(i.invert()).multiply(f.quaternion).normalize().toArray(p,4*x))}),d.values.set(p)}t.stopAllAction(),t.uncacheRoot(a),a.updateMatrixWorld(!0)}function hn(a){const e=a.getObjectByName("hips"),t=["L","R"].map(c=>["upperLeg","lowerLeg","foot"].map(u=>a.getObjectByName(u+c))),s=t.flat(),o=s.map(c=>c.quaternion.clone()),r=new W,n=()=>Math.min(...t.map(([,,c])=>c.getWorldPosition(r).y));let i=!1,l=0;return{restore(){i&&(s.forEach((c,u)=>c.quaternion.copy(o[u])),e.position.y=l,i=!1)},apply(c){if(c<.001)return;l=e.position.y,i=!0;const u=n();s.forEach((f,m)=>{o[m].copy(f.quaternion),f.rotateX(m%3===1?2*c:-c)}),e.position.y+=u-n()}}}function mt(a,e,t,s=!1){const o={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],r=Array.from({length:41},(h,d)=>o*d/40),n=[];function i(h,d){const{bone:p,rotation:g}=Ee(a,h),x=r.flatMap(b=>g(...d(b*2*Math.PI/o)).toArray());n.push(new Xs(p.uuid+".quaternion",r,x))}const l=e==="lounge",c=e.startsWith("crouch"),u=e==="crouch",f=c&&!!a.getObjectByName("CoveGuest"),m=!!a.getObjectByName("pelvis");if(e==="idle"){i("hips",()=>[.048,.026]),i("spine",h=>[.024+.013*Math.sin(2*h),-.03,.026+.016*Math.sin(h)]),i("chest",h=>[-.045+.019*Math.sin(2*h-.4),.04*Math.sin(h),-.018]),i("head",h=>[-.087-.018*Math.sin(2*h-.65),-.053+.08*Math.sin(h-.4),-.028*Math.cos(h)]);for(const h of[-1,1]){const d=h===1?"L":"R";i("upperLeg"+d,()=>[-.137-.057*h,.255*h,.067*h]),i("lowerLeg"+d,()=>[.153+.063*h]),i("foot"+d,()=>[-.064-.006*h,0,-.067*h]),i("shoulder"+d,p=>[0,0,h*(.026*Math.sin(2*p)-.031)]),i("upperArm"+d,p=>[.197+.059*h+.043*Math.sin(p+.5*h),-.09*h,h*(.119+.014*Math.cos(p))]),i("lowerArm"+d,p=>[-.346-.02*h+.054*Math.sin(p-.54),0,-.142*h]),i("hand"+d,p=>[.067+.04*Math.sin(p-.96),.19*h,-.122*h])}}else if(s&&ye(e)){const h=e==="walk",d=e==="sprint",p=He[e].lean,g=h?.33:d?.81:.56;i("hips",x=>[p,-.063*Math.sin(x),.013*Math.cos(x)]),i("spine",x=>[.013*Math.cos(2*x),.053*Math.sin(x),-.014*Math.cos(x)]),i("chest",x=>[p,.12*Math.sin(x-.12)]),i("head",x=>[-p-.034,-.078*Math.sin(x-.19)]);for(const x of[-1,1]){const b=x===1?"L":"R",k=y=>a.getObjectByName(y+b).getWorldPosition(new W),R=k("lowerLeg").sub(k("upperLeg")),z=k("foot").sub(k("lowerLeg")),v=y=>Math.atan2(-y.z,-y.y),A=rn(e,R.length(),z.length(),v(R),v(z)-v(R));for(const[y,M]of["upperLeg","lowerLeg","foot"].entries())i(M+b,S=>[A(x===1?S:S+Math.PI)[y]]);i("shoulder"+b,y=>[0,.04*Math.sin(y),-.018*x*Math.cos(2*y)]),i("upperArm"+b,y=>[(h?.117:.26)+g*x*Math.sin(y-.12),0,.065*x]),i("lowerArm"+b,y=>[(h?-.35:d?-1.1:-.85)+.145*x*Math.sin(y-.56),0,-.091*x]),i("hand"+b,y=>[.07-.082*x*Math.sin(y-.85),.21*x,-.08*x])}}else if(m&&(e==="walk"||e==="run")){const h=e==="run",d=h?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],p=h?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=h?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],x=(k,R)=>{const z=R*4/Math.PI,v=Math.floor(z),A=z-v,y=k[(v+7)%8],M=k[v%8],S=k[(v+1)%8],T=k[(v+2)%8];return M+(S-M)*A*A*(3-2*A)+.5*A*(1-A)*((1-A)*(S-y)-A*(T-M))},b=h?.072:.024;i("hips",k=>[b,-.082*Math.sin(k),.018*Math.cos(k)]),i("spine",k=>[.013*Math.cos(2*k),.058*Math.sin(k),-.014*Math.cos(k)]),i("chest",k=>[h?.064:.025,.12*Math.sin(k-.12)]),i("head",k=>[-b-.034,-.078*Math.sin(k-.19)]);for(const k of[-1,1]){const R=k===1?"L":"R",z=(v,A)=>x(v,k===1?A:A+Math.PI);i("upperLeg"+R,v=>[z(d,v)-b]),i("lowerLeg"+R,v=>[z(p,v)]),i("foot"+R,v=>[z(g,v)-z(d,v)-z(p,v)]),i("shoulder"+R,v=>[0,.04*Math.sin(v),-.018*k*Math.cos(2*v)]),i("upperArm"+R,v=>[(h?.26:.117)+(h?.52:.318)*k*Math.sin(v-.12),0,.065*k]),i("lowerArm"+R,v=>[(h?-.85:-.35)+.145*k*Math.sin(v-.56),0,-.091*k]),i("hand"+R,v=>[.07-.082*k*Math.sin(v-.85),.21*k,-.08*k])}}else if(e==="walk"){i("hips",h=>[.03,-.067*Math.sin(h),.019*Math.cos(h)]),i("chest",h=>[.04,.118*Math.sin(h)]),i("head",h=>[-.06,-.036*Math.sin(h)]);for(const h of[-1,1]){const d=h===1?"L":"R";i("upperArm"+d,b=>[.143+.29*h*Math.sin(b-.14),0,h*.036]),i("lowerArm"+d,b=>[-.31+.13*h*Math.sin(b)]);const p=b=>((1+h*Math.cos(b+.37))*.5)**4,g=b=>-.122-.405*h*Math.sin(b)-.146*p(b),x=b=>.173+.47*p(b)+.049*h*Math.sin(b-.42);i("upperLeg"+d,b=>[g(b)]),i("lowerLeg"+d,b=>[x(b)]),i("foot"+d,b=>[-.03-g(b)-x(b)+.205*p(b)-.078*h*Math.sin(b)])}}else if(e==="jump"){const h=d=>Math.sin(d/2)**2;i("chest",d=>[.08+.18*h(d)]);for(const d of[-1,1]){const p=d===1?"L":"R";i("shoulder"+p,g=>[0,0,d*.12*h(g)]),i("upperArm"+p,g=>[.08-.18*h(g),.08*d*h(g),d*(.035+.88*h(g))]),i("lowerArm"+p,g=>[-.26-.47*h(g),0,-d*.58*h(g)]),i("upperLeg"+p,g=>[-.09-(.78+.26*d)*h(g)]),i("lowerLeg"+p,g=>[.21+1.03*h(g)]),i("foot"+p,g=>[-.12+.32*h(g)])}}else if(e==="receive"){const h=d=>Math.sin(d/2)**2;i("chest",d=>[.18*h(d)]);for(const d of["L","R"])i("upperArm"+d,p=>[-.4-.66*h(p)]),i("lowerArm"+d,p=>[-.38-.51*h(p)])}else if(l||e==="sit"){const h=!!a.getObjectByName("pelvis");h&&i("spine",d=>[.025+.014*Math.sin(d)]),i("chest",d=>[(l?.1:-.06)+.023*Math.cos(d)]),i("head",d=>[l?.28:.045,.08*Math.sin(d)]);for(const d of["L","R"])i("upperLeg"+d,()=>[l?-.73:-1.48]),i("lowerLeg"+d,()=>[l?.2:1.48]),i("upperArm"+d,()=>[l?-.18:h?-.22:-.24,0,(d==="L"?-1:1)*(l?.05:.12)]),i("lowerArm"+d,p=>[l?-.31:h?-.52+.018*Math.cos(p):-.96,0,h&&!l?d==="L"?-.23:.23:0])}else{const h=d=>u?0:Math.sin(d);i("hips",d=>[c?.14:.09,-.07*h(d)]),i("chest",d=>[f?.63:c?.52:.14,.18*h(d)]),i("head",()=>[c?-.32:-.18]);for(const d of[-1,1]){const p=d===1?"L":"R";i("upperArm"+p,g=>[c?-.79+.31*d*h(g):.14+.91*d*h(g),0,c?d*.07:-d*.22]),i("lowerArm"+p,g=>[c?-.47:-1.15+.26*d*h(g)]),i("upperLeg"+p,g=>[f?-1.42-.14*d*h(g):c?-1.22-.32*d*h(g):-.34-.95*d*h(g)]),i("lowerLeg"+p,g=>[c?2.05+(u?0:.23*d*Math.cos(g)):.29+1.19*Math.max(0,d*Math.cos(g))]),i("foot"+p,g=>[c?-.94:.11+.34*d*h(g)])}}const w=new Vs(e,o,n);return(c||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&us(a,w,t,s),w}function us(a,e,t,s=!1){const o=a.getObjectByProperty("isSkinnedMesh",!0),r=o.geometry.attributes.position,n=[];for(let m=0;m<r.count;m++)r.getY(m)<.09&&n.push(m);const i=new bt(a),l=new W;i.clipAction(e).play();const c=s&&ye(e.name)?80:32,u=Array.from({length:c+1},(m,w)=>e.duration*w/c),f=u.flatMap((m,w)=>{i.setTime(m),a.updateMatrixWorld(!0);let h=1/0;for(const g of n)h=Math.min(h,o.getVertexPosition(g,l).y);const d=e.name==="sprint"?.055:e.name==="run"?.025:0,p=s&&ye(e.name)?-(.25+He[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-h+d*Math.sin(2*Math.PI*w/c+p)**2,0]});i.stopAllAction(),i.uncacheRoot(a),a.updateMatrixWorld(!0),e.tracks.push(new Ws(a.getObjectByName("hips").uuid+".position",u,f))}const fn={standingHeight:1.6},{height:un,crouchHeight:dn,radius:Ht}=po,ds=a=>new go.Capsule(a/2-Ht,Ht);ds(un);ds(dn);function mn(a){const e=a.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:o}=e.geometry.attributes,{bones:r}=e.skeleton,n=a.getObjectByName("hips").position.y/.266,i=.7,l=1.175,c=i+(.48-.266)*(l-i)/.303,u=p=>r[o.getX(p)>.5?s.getX(p):s.getY(p)].name;let f=0;for(let p=0;p<t.count;p++)u(p)==="head"&&(f=Math.max(f,t.getY(p)/n));const m=(fn.standingHeight-l)/(f-.569),w=new W;function h(p,g){const{x,y:b,z:k}=p.divideScalar(n);if(g==="head")return p.set(m*x,l+(b-.569)*m,m*k);const z=/Arm|hand/.test(g)?c+(b-.48)*2.42:b>=.266?i+(b-.266)*(l-i)/.303:b<=.09?(b-.001)*1.56:.089*1.56+(b-.09)*(i-.089*1.56)/.176;return p.set(1.36*x,z,1.39*k)}for(let p=0;p<t.count;p++){const g=r[s.getY(p)];if(g.name.startsWith("lowerLeg")&&t.getY(p)>n*.127){const x=r.findIndex(k=>k.name==="upperLeg"+g.name.slice(-1)),b=_.smoothstep(t.getY(p)/n,.127,.157);s.setX(p,x),o.setXY(p,b,1-b)}h(w.fromBufferAttribute(t,p),u(p)),t.setXYZ(p,w.x,w.y,w.z)}t.needsUpdate=!0;const d=r.map(p=>h(p.getWorldPosition(new W),p.name));for(const[p,g]of r.entries())g.position.copy(g.parent.worldToLocal(d[p])),g.updateWorldMatrix(!1,!1);return a.updateMatrixWorld(!0),a.traverse(p=>{p instanceof is&&(p.skeleton.calculateInverses(),p.geometry.computeBoundingSphere(),p.geometry.computeBoundingBox())}),i}function pn(a){const e=new fe(0),t=new fe(0),s=[],o=new at({vertexColors:!0,roughness:.78});a.traverse(h=>{h instanceof is&&(h.material=o,h.visible=h.name!=="Distance",h.castShadow=h.receiveShadow=!0,h.boundingSphere=new as(new W(0,.8,0),1.42),s.push(h))});const r=s.find(h=>h.name!=="Distance"),n=r.geometry,i=n.index,l=s.find(h=>h.name==="Distance").geometry.index;r.onBeforeShadow=()=>{n.index=l},r.onAfterShadow=()=>{n.index=i};const c=n.attributes.position,u=n.attributes.uv;let f=0,m=2;for(let h=0;h<c.count;h++)u.getX(h)===1&&(f=Math.max(f,c.getY(h)),m=Math.min(m,c.getY(h)));o.onBeforeCompile=h=>{Object.assign(h.uniforms,{blink:e,grin:t,eyeHeight:{value:(f+m)/2}}),h.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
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
        #include <opaque_fragment>`)};let w=!1;return{update(h,d,p=0){e.value=1-_.smoothstep(Math.abs(h%4.3-3.8),.025,.103),t.value=d?1:0,w=p>(w?6:7);for(const g of s)g.visible=g.name==="Distance"===w,g.castShadow=g.visible&&p<12}}}function gn(a){a.customProgramCacheKey=()=>"pocket-pier-surface-1",a.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function vn(a){const e=a.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&gn(t),e.boundingSphere=new as(new W(0,.78,0),1.34);const{Blink:s,Smile:o}=e.morphTargetDictionary,r=e.morphTargetInfluences;return{update(n,i){r[s]=1-_.smoothstep(Math.abs(n%4.3-3.8),.025,.103),r[o]=i?1:0}}}function hi(a,e,t,s=!1){const o=a.scene,r=new ns,n=!!o.getObjectByName("CoveGuest"),i=n?o.getObjectByName("hips").position.y:mn(o),l=n?vn(o):pn(o),c=ln(o),u=Ft(o),f=new bt(o),m=new Map;function w(y,M){n&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(y)&&cn(o,M),m.set(y,f.clipAction(M))}for(const y of["idle","walk","run","jump"]){if(!e&&(y==="jump"||y==="run"))continue;if(n&&(y==="walk"||y==="jump"||(y==="run"||y==="idle")&&o.getObjectByName("pelvis"))){w(y,mt(o,y,i,s));continue}const S=a.animations.find(T=>T.name===y).clone();S.tracks=S.tracks.filter(T=>T.name.endsWith(".quaternion"));for(const T of S.tracks)T.name=o.getObjectByName(T.name.split(".")[0]).uuid+".quaternion";y!=="jump"&&us(o,S,i),w(y,S)}for(const y of["sit","lounge","sprint","crouch","crouchWalk"])!e&&y!=="sit"||w(y,mt(o,y,i,s));if((!e||n)&&w("receive",mt(o,"receive",i)),e){const y=Ft(e.scene);for(const M of["swim","treadWater","dive","glide","rise"]){const S=e.animations.find(C=>C.name.toLowerCase()===M.toLowerCase()),T=ho(y,u,S,M);if(T.tracks=T.tracks.filter(C=>!C.name.endsWith(".position")),s&&M==="treadWater"&&dt(o,T),w(M,T),M==="swim"){const C=T.clone();C.name="fastSwim";for(const[q,G]of["L","R"].entries())for(const[L,F,O]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const I=C.tracks.find(D=>D.name===o.getObjectByName(L+G).uuid+".quaternion");if(!I)continue;const H=new Y,K=new Y,te=new W;te[F]=1,I.times.forEach((D,V)=>{const E=2*Math.PI*D/C.duration;H.fromArray(I.values,V*4).multiply(K.setFromAxisAngle(te,O*Math.sin((L==="upperArm"?1:3)*E+q*Math.PI))).normalize().toArray(I.values,V*4)})}s&&(dt(o,T),dt(o,C)),w("fastSwim",C)}}}const h=m.get("jump");h&&(h.setLoop(Us,1).clampWhenFinished=!0);let d,p=0,g=2,x=!1;const b=new Map,k=s?hn(o):void 0;let R=0,z=0,v=1;function A(y,M,S,T){const C=ye(M),q=M==="swim"||M==="fastSwim";if(y!==d){b.clear();for(const H of m.values())H.isScheduled()&&b.set(H,H.getEffectiveWeight());const F=(d==null?void 0:d.getClip().name)??"",O=C&&ye(F)||q&&(F==="swim"||F==="fastSwim"),I=O&&d?d.time/d.getClip().duration:0;y.reset().play(),y.time=I*y.getClip().duration,R=0,z=d?O?.13:/swim|water|dive|glide|rise/i.test(M+F)?.31:M==="jump"?.075:.16:0,F==="jump"&&(C||M==="idle")&&(v=0),d=y}const G=C?S/He[M].pace:M==="crouchWalk"?S/1.44:q?_.clamp(S/2.75,.65,1.64):1;y.timeScale=G;const L=z?_.smoothstep(R+=T,0,z):1;y.setEffectiveWeight(_.lerp(b.get(y)??0,1,L));for(const[F,O]of b)if(F!==y){if(L===1){F.stop();continue}(C&&ye(F.getClip().name)||q&&/swim/i.test(F.getClip().name))&&(F.timeScale=G*F.getClip().duration/y.getClip().duration),F.setEffectiveWeight(O*(1-L))}L===1&&b.clear()}return o.rotation.y=Math.PI,o.position.y=-i,r.add(o),{root:r,hip:i,get waving(){return g>=0&&g<1.6},get waveAge(){return g},get footfall(){return x},wave(y=0){(!s||!this.waving)&&(g=-y)},stopWave(){g=2,c.restore()},move(y,M,S,T=0){const C=m.get(y);if(s)A(C,y,M,S);else if(d!==C){for(const F of m.values())F!==d&&F.isScheduled()&&F.stop();if(C.reset().setEffectiveWeight(1).play(),d){const F=/^(walk|run|sprint)$/;(F.test(y)&&F.test(d.getClip().name)||/swim/i.test(y)&&/swim/i.test(d.getClip().name))&&(C.time=d.time/d.getClip().duration*C.getClip().duration),d.crossFadeTo(C,y==="jump"?.1:y==="walk"?.22:.16,!1)}d=C}s||(C.timeScale=y==="fastSwim"?1.56:y==="walk"?_.clamp(M/1.68,.66,1.22):y==="run"?_.clamp(M/3.6,.85,1.35):1),g+=S,c.restore(),k==null||k.restore();const q=C.getClip().duration,G=C.time/q;f.update(S),k&&(v+=S,y==="jump"&&C.time<.112&&k.apply(.18*Math.sin(Math.PI*C.time/.112)**2),(ye(y)||y==="idle")&&v<.22&&k.apply(.22*_.smoothstep(v,0,.052)*(1-_.smoothstep(v,.052,.22))));const L=C.time/q;x=(y==="walk"||y==="run"||y==="sprint"||y==="crouchWalk")&&Math.floor(G*2+.5)!==Math.floor((L<G?L+1:L)*2+.5),this.waving&&c.apply(g),l.update(p+=S,this.waving||y==="lounge",T)},dispose(){f.stopAllAction(),f.uncacheRoot(o),mo.deepDispose(r)}}}const yn=["master","sfx","music","ambient"],xn=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],wn="island-resort-3d:audio-settings",Kt=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function ae(a,e){return typeof a!="number"||!Number.isFinite(a)?e:a<0?0:a>1?1:a}function pt(a){return a==="master"||a==="sfx"||a==="music"||a==="ambient"}function bn(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function kn(a){if(!a||typeof a!="object")return!1;const e=a;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function Mn(){const a=globalThis,e=a.AudioContext??a.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function De(a){try{a.disconnect()}catch{}}function $t(a){try{a.stop()}catch{}}class Sn{constructor(e={}){B(this,"storageKey");B(this,"storage");B(this,"contextFactory");B(this,"autoUnlock");B(this,"gestureTarget");B(this,"settings");B(this,"ctx",null);B(this,"buses",null);B(this,"noiseBuffer",null);B(this,"noiseCursor",0);B(this,"stepCursor",0);B(this,"voices",[]);B(this,"gestureHandler",null);B(this,"nativeUnavailable",!1);B(this,"disposed",!1);this.storageKey=e.storageKey??wn,this.storage=e.storage!==void 0?e.storage:bn(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&kn(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=Mn(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!pt(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)$t(s);for(const s of t.nodes)De(s)}if(this.voices=[],this.buses){for(const t of yn)De(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return pt(e)?(this.settings[e]=ae(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return pt(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!xn.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=ae(t.velocity??1,1),o=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),r=this.ctx.currentTime+.002+o;return this.renderSfx(e,t.surface,s,r,t.speed),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1,s){return this.playSfx("footstep",{surface:e,velocity:t,speed:s})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...Kt},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=ae(s.master,t.master)),s.sfx!==void 0&&(t.sfx=ae(s.sfx,t.sfx)),s.music!==void 0&&(t.music=ae(s.music,t.music)),s.ambient!==void 0&&(t.ambient=ae(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=ae(e.master,t.master)),e.sfx!==void 0&&(t.sfx=ae(e.sfx,t.sfx)),e.music!==void 0&&(t.music=ae(e.music,t.music)),e.ambient!==void 0&&(t.ambient=ae(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,o={};for(const r of["master","sfx","music","ambient"]){const n=s[r];typeof n=="number"&&Number.isFinite(n)&&(o[r]=ae(n,Kt[r]))}return typeof s.muted=="boolean"&&(o.muted=s.muted),o}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=o=>{const r=e.createGain();return r.gain.value=o,r.connect(t),r};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const o=s[e],r=e==="master"?this.effectiveMaster():this.settings[e];try{typeof o.gain.setTargetAtTime=="function"?o.gain.setTargetAtTime(r,t.currentTime,.015):o.gain.value=r}catch{o.gain.value=r}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let r=19088743;for(let n=0;n<o.length;n+=1)r=Math.imul(r,1664525)+1013904223>>>0,o[n]=r/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,o={}){const r=this.ctx,n=this.buses;if(!r||!n)return;const i=n[o.bus??"sfx"],l=Math.max(e,r.currentTime),c=Math.max(.015,s),u=Math.max(20,t),f=r.createOscillator();f.type=o.type??"sine",f.frequency.setValueAtTime(u,l),o.endFreq!==void 0&&f.frequency.exponentialRampToValueAtTime(Math.max(20,o.endFreq),l+c);const m=r.createGain(),w=Math.max(2e-4,o.gain??.15),h=Math.max(.002,Math.min(o.attack??.006,c*.4));m.gain.setValueAtTime(1e-4,l),m.gain.exponentialRampToValueAtTime(w,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+c),f.connect(m);const d=[f,m];let p=m;if(o.pan!==void 0&&typeof r.createStereoPanner=="function"){const x=r.createStereoPanner();x.pan.value=Math.max(-1,Math.min(1,o.pan)),m.connect(x),p=x,d.push(x)}p.connect(i);const g=l+c+.02;try{f.start(l),f.stop(g)}catch{for(const x of d)De(x);return}this.voices.push({sources:[f],nodes:d,stopAt:g+.03})}noise(e,t,s={}){const o=this.ctx,r=this.buses;if(!o||!r)return;const n=r[s.bus??"sfx"],i=this.getNoiseBuffer();if(!i)return;const l=Math.max(e,o.currentTime),c=Math.max(.01,t),u=o.createBufferSource();u.buffer=i,u.loop=!1,u.playbackRate&&(u.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const f=o.createBiquadFilter();f.type=s.filter??"lowpass",f.frequency.setValueAtTime(Math.max(40,s.freq??1200),l),s.endFreq!==void 0&&f.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),l+c),f.Q&&(f.Q.value=s.q??.8);const m=o.createGain(),w=Math.max(2e-4,s.gain??.15),h=Math.max(.001,Math.min(s.attack??.004,c*.5));m.gain.setValueAtTime(1e-4,l),m.gain.exponentialRampToValueAtTime(w,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+c),u.connect(f),f.connect(m);const d=[u,f,m];let p=m;if(s.pan!==void 0&&typeof o.createStereoPanner=="function"){const z=o.createStereoPanner();z.pan.value=Math.max(-1,Math.min(1,s.pan)),m.connect(z),p=z,d.push(z)}p.connect(n);const g=s.playbackRate??1,x=i.length/i.sampleRate,b=Math.max(0,x-c*g-.02),k=b>.02?this.noiseCursor*.317%b:0;this.noiseCursor=(this.noiseCursor+1)%89;const R=l+c+.02;try{u.start(l,k),u.stop(R)}catch{for(const z of d)De(z);return}this.voices.push({sources:[u],nodes:d,stopAt:R+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,o,r){const n={bus:"sfx"};switch(e){case"uiClick":{const i=.964+.072*this.variation(this.noiseCursor+1.561);this.tone(o,428*i,.093,{...n,endFreq:362*i,gain:.118*s}),this.tone(o,827*i,.054,{...n,endFreq:785*i,gain:.052*s}),this.noise(o,.041,{...n,filter:"bandpass",freq:1692*i,q:1.32,gain:.138*s});break}case"uiConfirm":{const i=.978+.044*this.variation(this.noiseCursor+.567);this.noise(o,.034,{...n,filter:"bandpass",freq:2380*i,gain:.106*s}),this.tone(o,1012*i,.241,{...n,gain:.078*s}),this.tone(o,1734*i,.172,{...n,gain:.043*s}),this.tone(o,2830*i,.091,{...n,gain:.018*s}),this.tone(o+.057,1031*i,.126,{...n,gain:.034*s});break}case"footstep":{const i=this.stepCursor++,l=ae(((r??2.6)-.65)/5.35,.36),c=.908+this.variation(i+1.67)*.125+l*.098,u=(.89+this.variation(i+4.31)*.22)*(1.13-.34*l),f=i%2?.065:-.065;s*=.88+.17*this.variation(i+2.17),r!==void 0&&(s*=t==="stone"?2:t==="wood"?2.25:t==="grass"?2.8:2.6);const m=o+.042*u;switch(t??"sand"){case"grass":{this.noise(o,.11*u,{...n,pan:f,filter:"lowpass",freq:(865+330*l)*c,endFreq:415,gain:.119*s,attack:.016,playbackRate:c}),this.tone(o,126*c,.074,{...n,pan:f,endFreq:83,gain:.037*s,attack:.011}),this.noise(m,.136*u,{...n,pan:f,filter:"bandpass",freq:2770*c,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:c});break}case"wood":{this.tone(o,152*c,.196*u,{...n,pan:f,endFreq:105*c,gain:.101*s,attack:.009}),this.tone(o+.005,347*c,.093,{...n,pan:f,endFreq:283*c,gain:.042*s}),this.noise(o,.094*u,{...n,pan:f,filter:"bandpass",freq:893*c,q:1.24,gain:.096*s,playbackRate:c}),this.noise(m,.104*u,{...n,pan:f,filter:"lowpass",freq:570*c,gain:.084*s,playbackRate:c}),this.tone(m,523*c,.104*u,{...n,pan:f,endFreq:465*c,gain:(.011+.025*l)*s});break}case"stone":{this.noise(o,.062*u,{...n,pan:f,filter:"bandpass",freq:2610*c,q:.72,gain:.137*s,attack:.003,playbackRate:c}),this.tone(o,237*c,.068,{...n,pan:f,endFreq:121*c,gain:.079*s,attack:.004}),this.noise(m,.096*u,{...n,pan:f,filter:"bandpass",freq:(1260+680*l)*c,endFreq:630,q:.63,gain:.082*s,playbackRate:c});break}case"shallow_water":{this.noise(o,.22*u,{...n,pan:f,filter:"bandpass",freq:570*c,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:c}),this.noise(m,.16*u,{...n,pan:f,filter:"lowpass",freq:3940*c,endFreq:950,gain:.097*s,attack:.031,playbackRate:c}),this.tone(o+.083,422*c,.102,{...n,pan:f,endFreq:752*c,gain:.028*s});break}case"deep_water":{this.noise(o,.26*u,{...n,pan:f,filter:"lowpass",freq:520*c,endFreq:380,gain:.18*s,attack:.03,playbackRate:c}),this.tone(o,180*c,.16,{...n,pan:f,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(o,.229*u,{...n,pan:f,filter:"lowpass",freq:(1130+1180*l)*c,endFreq:314,q:.71,gain:.194*s,attack:.031*u,playbackRate:c});break}}break}case"jump":{this.tone(o,300,.18,{...n,type:"triangle",endFreq:700,gain:.2*s}),this.tone(o,600,.1,{...n,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const i=.82+.32*this.variation(this.noiseCursor+.123);this.noise(o,.49,{...n,filter:"lowpass",freq:3220*i,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:i}),this.noise(o+.046,.33,{...n,filter:"bandpass",freq:2340*i,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(o,216*i,.23,{...n,endFreq:79,gain:.085*s});for(let l=0;l<3;l++){const c=this.variation(this.noiseCursor+l);this.tone(o+.1+l*.071+c*.05,(320+410*c)*i,.087,{...n,pan:c-.5,endFreq:635+620*c,gain:.038*s})}break}case"golfHit":{this.noise(o,.02,{...n,filter:"highpass",freq:1800,gain:.18*s}),this.tone(o,1400,.035,{...n,type:"square",endFreq:500,gain:.09*s}),this.tone(o,480,.11,{...n,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(o,250,.13,{...n,type:"sine",endFreq:150,gain:.26*s}),this.noise(o,.06,{...n,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(o,1250,.045,{...n,type:"triangle",endFreq:950,gain:.16*s}),this.tone(o,1900,.04,{...n,type:"sine",endFreq:1500,gain:.1*s}),this.noise(o,.025,{...n,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const i=[1046.5,1318.5,1568,2093];for(let l=0;l<i.length;l+=1)this.tone(o+l*.055,i[l],.11,{...n,type:"triangle",gain:.12*s});this.noise(o+.16,.12,{...n,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(o,420,.08,{...n,type:"sine",endFreq:880,gain:.2*s}),this.tone(o+.07,880,.1,{...n,type:"triangle",endFreq:560,gain:.12*s}),this.tone(o+.15,1568,.14,{...n,type:"sine",gain:.08*s});break}case"victory":{const i=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[l,c,u]of i)this.tone(o+l,c,u,{...n,type:"triangle",gain:.16*s}),this.tone(o+l,c/2,u,{...n,type:"sine",gain:.07*s});this.tone(o+.5,1568,.5,{...n,type:"sine",gain:.05*s}),this.tone(o+.5,783.99,.5,{...n,type:"triangle",gain:.07*s}),this.noise(o+.5,.45,{...n,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(o,1568,.3,{...n,type:"sine",gain:.14*s}),this.tone(o,2093,.24,{...n,type:"sine",gain:.09*s}),this.tone(o+.05,2637,.18,{...n,type:"sine",gain:.05*s}),this.noise(o,.2,{...n,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const r=this.voices[o];if(r.stopAt<=t){for(const n of r.sources)$t(n);for(const n of r.nodes)De(n)}else this.voices[s]=r,s+=1}this.voices.length=s}}const Le=4,ke=16,Me=4,tt=ke*Me,An=.2,Tn=30,zn=64,Yt=.75,Cn=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function qn(a){let e=a>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Pe(a){return 440*2**((a-69)/12)}function Zt(a,e){return typeof a!="number"||!Number.isFinite(a)?e:a<0?0:a>1?1:a}function st(a,e){const t=qn(a.seed),s=a.scale,o=[];let r=0,n=Math.floor(t()*s.length);for(;r<e;){if(t()<a.density){let i=n+(Math.floor(t()*5)-2);t()<.18&&(i=Math.floor(t()*s.length)),i=Math.max(0,Math.min(s.length-1,i)),n=i;const l=a.minLength+Math.floor(t()*(a.maxLength-a.minLength+1)),c=Math.min(l,e-r),u=.55+t()*.35;o.push({step:r,midi:s[i],length:c,velocity:u})}r+=a.grid}return o}function _e(a,e){const t=a.barsPerLoop*a.stepsPerBar,s=Array.from({length:t},()=>[]),o=e.map(r=>Object.freeze({step:r.step,midi:r.midi,length:r.length,velocity:r.velocity}));for(const r of o){const n=(r.step%t+t)%t;s[n].push(r)}return Object.freeze({...a,loopSteps:t,melody:Object.freeze(o),melodyByStep:Object.freeze(s.map(r=>Object.freeze(r)))})}function Bn(a){return Object.freeze([...a])}const Rn=Bn([_e({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},st({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},tt)),_e({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},st({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},tt)),_e({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},st({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},tt)),_e({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},st({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},tt)),_e({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:Me,stepsPerBar:ke,stepsPerBeat:Le,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Cn,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),ne=Rn;Object.freeze(ne.map(a=>a.id));function yt(a){return{id:a.id,title:a.title,tagline:a.tagline,genre:a.genre,bpm:a.bpm,key:a.key,accent:a.accent,bus:a.bus}}function gt(a){return ne.findIndex(e=>e.id===a)}function Fn(){return ne.map(yt)}function he(a){try{a.disconnect()}catch{}}function vt(a){try{a.stop()}catch{}}function Dn(){const a=globalThis,e=a.AudioContext??a.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const Ln=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class Pn{constructor(e={}){B(this,"host");B(this,"contextFactory");B(this,"autoTick");B(this,"ctx",null);B(this,"ownsContext",!1);B(this,"noiseBuffer",null);B(this,"noiseBufferContext",null);B(this,"noiseCursor",0);B(this,"stationIndex",0);B(this,"playing",!1);B(this,"volume");B(this,"sessionGain",null);B(this,"sessionBus",null);B(this,"delaySend",null);B(this,"delayNodes",[]);B(this,"oceanNodes",[]);B(this,"oceanSources",[]);B(this,"voices",[]);B(this,"stepIndex",0);B(this,"nextStepTime",0);B(this,"timer",null);B(this,"listeners",new Set);B(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=Zt(e.volume??Yt,Yt),e.initialStation){const t=gt(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return Fn()}getStation(){return yt(ne[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=gt(e);if(t>=0)return ne[t]}return ne[this.stationIndex]}getNowPlaying(){const e=ne[this.stationIndex];return{...yt(e),index:this.stationIndex,stationCount:ne.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=gt(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%ne.length;this.setStation(ne[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+ne.length)%ne.length;this.setStation(ne[e].id)}return this.getNowPlaying()}setVolume(e){const t=Zt(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const o=this.sessionGain.gain;typeof o.setTargetAtTime=="function"?o.setTargetAtTime(t,s.currentTime,.02):o.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=ne[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,o=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let r=0;for(;this.nextStepTime<s+An&&r<zn;){const n=this.stepIndex%t.loopSteps;let i=this.nextStepTime;t.voice.swing>0&&n%2===1&&(i+=o*t.voice.swing),this.scheduleStep(t,n,Math.max(i,s+.001),o),this.stepIndex+=1,this.nextStepTime+=o,r+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Dn(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),Tn))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=ne[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const o=this.resolveBus(e,t.bus);s.connect(o),this.sessionGain=s,this.sessionBus=o;const r=t.voice.delay;if(r){const n=e.createDelay(Math.max(1,r.time*4));n.delayTime.value=r.time;const i=e.createGain();i.gain.value=r.feedback;const l=e.createGain();l.gain.value=r.mix,n.connect(i),i.connect(n),n.connect(s),l.connect(n),this.delaySend=l,this.delayNodes=[n,i,l]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)he(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(he(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)vt(t);for(const t of e.nodes)he(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let o=0;o<this.voices.length;o+=1){const r=this.voices[o];if(r.stopAt<=t){for(const n of r.sources)vt(n);for(const n of r.nodes)he(n)}else this.voices[s]=r,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),o=s.getChannelData(0);let r=625341585;for(let n=0;n<o.length;n+=1)r=Math.imul(r,1664525)+1013904223>>>0,o[n]=r/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const o=e.currentTime;for(const r of Ln){const n=e.createBufferSource();n.buffer=s,n.loop=!0;const i=e.createBiquadFilter();i.type=r.type,i.frequency.value=r.freq,i.Q.value=r.q;const l=e.createGain();l.gain.value=r.base;const c=e.createOscillator();c.type="sine",c.frequency.value=r.lfoRate;const u=e.createGain();u.gain.value=r.lfoDepth,c.connect(u),u.connect(l.gain),n.connect(i),i.connect(l),l.connect(t);try{n.start(o,r.offset),c.start(o)}catch{}this.oceanSources.push(n,c),this.oceanNodes.push(n,i,l,c,u)}}stopOceanBed(){for(const e of this.oceanSources)vt(e);for(const e of this.oceanNodes)he(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,o){const r=e.voice,n=e.stepsPerBar,i=t%n,l=e.chords.length,c=l>0?Math.floor(t/n)%l:0,u=e.chords[c]??[];e.drums.kick.includes(i)&&this.kick(s,r.kickGain),e.drums.snare.includes(i)&&this.snare(s,r.snareGain),e.drums.hat.includes(i)&&this.hat(s,r.hatGain),e.drums.shaker.includes(i)&&this.shaker(s,r.hatGain*.9),e.drums.rim.includes(i)&&this.rim(s,r.snareGain*.8),e.drums.tom.includes(i)&&this.tom(s,r.kickGain*.7);const f=e.bassRoots[c]??(u.length>0?u[0]:null);if(f!==null&&e.bassSteps.includes(i)){const w=e.bassFifthSteps.includes(i),h=f+r.bassOctaveShift+(w?7:0);this.bassTone(s,Pe(h),Math.min(o*1.8,.5),r)}u.length>0&&e.compSteps.includes(i)&&this.compChord(u,s,i,r);const m=e.melodyByStep[t];if(m)for(const w of m){const h=w.length*o,d=Math.min(1.4,Math.max(r.leadDuration,h*.92));this.leadTone(s,Pe(w.midi),d,w.velocity,r)}r.crackle&&(t*7+c)%5===0&&this.crackle(s)}tone(e,t,s,o,r,n={}){const i=this.ctx,l=this.sessionGain;if(!i||!l||r<=0)return;const c=Math.max(e,i.currentTime),u=Math.max(.03,s),f=i.createOscillator();f.type=o,f.frequency.setValueAtTime(Math.max(20,t),c),n.endFreq!==void 0&&f.frequency.exponentialRampToValueAtTime(Math.max(20,n.endFreq),c+u);const m=[f],w=[f],h=i.createGain(),d=Math.max(2e-4,r),p=Math.max(.003,Math.min(n.attack??.01,u*.4));if(h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(d,c+p),h.gain.exponentialRampToValueAtTime(1e-4,c+u),n.filterFreq!==void 0){const x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(n.filterFreq,c),x.Q.value=.6,f.connect(x),x.connect(h),m.push(x)}else f.connect(h);if(h.connect(l),n.sendToDelay&&this.delaySend&&h.connect(this.delaySend),n.vibratoCents&&n.vibratoCents>0){const x=i.createOscillator();x.type="sine",x.frequency.value=5.4;const b=i.createGain();b.gain.value=n.vibratoCents,x.connect(b),b.connect(f.detune);try{x.start(c+.04),x.stop(c+u+.02)}catch{}m.push(x,b),w.push(x)}m.push(h);const g=c+u+.02;try{f.start(c),f.stop(g)}catch{for(const x of m)he(x);return}this.voices.push({sources:w,nodes:m,stopAt:g+.05})}noiseBurst(e,t,s,o,r,n,i){const l=this.ctx,c=this.sessionGain;if(!l||!c||s<=0)return;const u=this.getNoiseBuffer(l);if(!u)return;const f=Math.max(e,l.currentTime),m=Math.max(.01,t),w=l.createBufferSource();w.buffer=u,w.loop=!1;const h=l.createBiquadFilter();h.type=o,h.frequency.setValueAtTime(r,f),h.Q.value=n;const d=l.createGain(),p=Math.max(2e-4,s),g=Math.max(.001,Math.min(i,m*.4));d.gain.setValueAtTime(1e-4,f),d.gain.exponentialRampToValueAtTime(p,f+g),d.gain.exponentialRampToValueAtTime(1e-4,f+m),w.connect(h),h.connect(d),d.connect(c);const x=u.length/u.sampleRate,b=Math.max(0,x-m-.02),k=b>.02?this.noiseCursor*.293%b:0;this.noiseCursor=(this.noiseCursor+1)%83;const R=f+m+.02;try{w.start(f,k),w.stop(R)}catch{for(const z of[w,h,d])he(z);return}this.voices.push({sources:[w],nodes:[w,h,d],stopAt:R+.05})}kick(e,t){const s=this.ctx,o=this.sessionGain;if(!s||!o||t<=0)return;const r=Math.max(e,s.currentTime),n=s.createOscillator();n.type="sine",n.frequency.setValueAtTime(150,r),n.frequency.exponentialRampToValueAtTime(46,r+.11);const i=s.createGain();i.gain.setValueAtTime(1e-4,r),i.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),r+.004),i.gain.exponentialRampToValueAtTime(1e-4,r+.2),n.connect(i),i.connect(o);const l=r+.22;try{n.start(r),n.stop(l)}catch{he(n),he(i);return}this.voices.push({sources:[n],nodes:[n,i],stopAt:l+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,o){this.tone(e,t,s,o.bassWave,o.bassGain,{attack:.012,filterFreq:o.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,o){this.tone(e,t,s,o.compWave,o.compGain,{attack:o.compMode==="pad"?.09:.008,filterFreq:o.compMode==="pad"?1400:2200})}leadTone(e,t,s,o,r){this.tone(e,t,s,r.leadWave,r.leadGain*o,{attack:r.leadAttack,vibratoCents:r.leadVibrato,sendToDelay:!0,filterFreq:r.leadWave==="square"?3e3:void 0})}compChord(e,t,s,o){if(o.compMode==="arp"){const n=e[s%e.length]+12;this.compTone(t,Pe(n),o.compDuration,o);return}if(o.compMode==="pad"){for(let n=0;n<e.length;n+=1)this.compTone(t+n*.014,Pe(e[n]),o.compDuration,o);return}const r=.011;for(let n=0;n<e.length;n+=1)this.compTone(t+n*r,Pe(e[n]),o.compDuration,o)}}const{smoothstep:ce}=_,{random:Se,hypot:We,sin:de}=Math,X=(a,e)=>a+Se()*(e-a),Ae=(a,e)=>We(a.x-e.x,a.z-e.z);function ue(a,e,t,s){const o=e-a.x,r=t-a.z;return s?.68*(s[0]*o+s[2]*r)/Math.max(3,We(o,r)):0}function _n(a,{ground:e,palms:t}){let s,o=324;for(const l of t){const c=(a.x-l.x)**2+(a.z-l.z)**2;c<o&&(s=l,o=c)}let r=0,n=0,i=0;for(let l=0;l<8;l++){const c=Math.cos(l*Math.PI/4),u=de(l*Math.PI/4);for(const f of[4,11,22]){if(e(a.x+c*f,a.z+u*f)>.14)continue;const m=4/f;r+=c*m,n+=u*m,i+=m;break}}return{palm:s,x:a.x+r*4,z:a.z+n*4,waves:ce(i,0,1.2)}}function Gn(a,e,t){const s=a.createGain(),o=a.createBiquadFilter();s.gain.value=0,o.type="lowpass",o.frequency.value=2800,e.connect(s).connect(o);for(const[r,n]of[[.024,-.52],[.043,.45]]){const i=a.createDelay(.05),l=a.createStereoPanner();i.delayTime.value=r,l.pan.value=n,o.connect(i).connect(l).connect(t)}return r=>s.gain.setTargetAtTime(r?.092:0,a.currentTime,.035)}function On(a,e){const t=a.createGain();t.connect(e);const s=a.createBuffer(1,a.sampleRate*4,a.sampleRate),o=s.getChannelData(0);for(let M=0;M<o.length;M++)o[M]=Se()*2-1;function r(M,S){const T=a.createBufferSource(),C=a.createBiquadFilter(),q=a.createGain(),G=a.createStereoPanner();T.buffer=s,T.loop=!0,T.playbackRate.value=S,C.type="lowpass",C.frequency.value=M,q.gain.value=0,T.connect(C).connect(q).connect(G).connect(t),T.start(0,Se()*3);let L=0,F=0;return{level(O,I=0){(Math.abs(O-L)>.001||O===0&&L!==0)&&(q.gain.setTargetAtTime(O,a.currentTime,.18),L=O),O&&Math.abs(F-I)>.025&&(G.pan.setTargetAtTime(I,a.currentTime,.09),F=I)},dispose(){T.stop(),T.disconnect(),C.disconnect(),q.disconnect(),G.disconnect()}}}const n=r(640,1),i=r(360,.817),l=r(2850,1.139);let c,u,f=0,m=0,w=0;const h=new Set;function d(M,S,T,C,q,G,L){const F=a.createGain(),O=a.createStereoPanner();O.pan.value=T,F.gain.setValueAtTime(0,C),F.gain.linearRampToValueAtTime(G,C+L),F.gain.exponentialRampToValueAtTime(1e-5,C+q),S.connect(F).connect(O).connect(t),h.add(M),M.onended=()=>{h.delete(M),M.disconnect(),S!==M&&S.disconnect(),F.disconnect(),O.disconnect()},"buffer"in M?M.start(C,Se()*3):M.start(C),M.stop(C+q+.005)}let p=0,g=a.currentTime+X(.55,1.7),x=-10,b=!1,k=!1,R=0,z=0;function v(M,S,T){const C=a.currentTime;if(S.x<133||S.z>-69||T.under)return;const q=(1-ce(We(S.x-164,S.z+106),9,29))*(1-ce(S.y,1,12)),G=1-ce(We(S.x-161,S.z+122,S.y-1),1,14);if(q&&C>=R){R=C+X(2.4,4.7);const L=a.createBufferSource(),F=a.createBiquadFilter();L.buffer=s,L.playbackRate.value=X(.75,1.05),F.type="bandpass",F.frequency.value=X(650,1050),F.Q.value=.46,L.connect(F),d(L,F,ue(S,166,-106+9*de(M*.64),T.right),C,X(1.7,2.8),.071*q,.7)}if(G&&C>=z){z=C+X(2.5,6);const L=X(460,760),F=ue(S,161,-122,T.right);for(let O=0;O<3;O++){const I=C+O*.134,H=a.createOscillator();H.frequency.setValueAtTime(L,I),H.frequency.exponentialRampToValueAtTime(L*1.65,I+.065),d(H,H,O===1?-F:F,I,.28,.035*G*.35**O,.007)}}}function A(M,S){const T=a.currentTime;if(!M||T<p)return;p=T+X(.09,.55);const C=Se()<.33?3:1;for(let q=0;q<C;q++){const G=a.createBufferSource(),L=a.createBiquadFilter();G.buffer=s,G.playbackRate.value=X(.78,1.24),L.type="bandpass",L.frequency.value=X(790,3900),L.Q.value=X(.65,1.76),G.connect(L),d(G,L,S+X(-.11,.11),T+q*X(.026,.078),X(.038,.19),M*X(.073,.31)/(1+q),.002)}}function y(M,S,T){const C=a.currentTime;let q=25,G=0,L=0;for(const E of S.gulls){const ee=We(E[0]-M.x,E[1]-M.z);ee<q&&(q=ee,G=E[0],L=E[1])}const F=q<4.8&&!b;if(b=q<4.8,!T||!F&&C<g)return;const O=q<24;if(C-x<1.2)return;x=C,g=C+(O?X(5,12):X(6,15));const I=u==null?void 0:u.palm,H=O?ue(M,G,L,S.right):I?ue(M,I.x,I.z,S.right):X(-.64,.64),K=O?X(765,1075):X(1760,2730),te=T*(O?.047*(1-ce(q,4,25)):.024),D=O?Se()<.52?2:1:Math.floor(X(2,5));let V=C;for(let E=0;E<D;E++){const ee=a.createOscillator(),j=K*X(.87,1.13),N=O?X(.32,.49):X(.1,.18);ee.type=O?"triangle":"sine",ee.frequency.setValueAtTime(j,V),ee.frequency.exponentialRampToValueAtTime(j*X(1.16,1.43),V+N*.18),ee.frequency.exponentialRampToValueAtTime(j*(O?.61:.83),V+N*.78),d(ee,ee,H,V,N,te*X(.72,1),N*.19),V+=N*X(.76,1.35)}}return{update(M,S,T,C,q,G){k&&(t.gain.setTargetAtTime(1,a.currentTime,.12),k=!1);const L=q!=null&&q.under?.09:1;G&&(!u||a.currentTime>=f&&Math.abs(m-S.x)+Math.abs(w-S.z)>1)&&(u=_n(S,G),m=S.x,w=S.z,f=a.currentTime+.32);const F=(1-ce(S.y,.5,7))*((u==null?void 0:u.waves)===void 0?1:.24+.76*u.waves),O=u?ue(S,u.x,u.z,q==null?void 0:q.right)*.73:0;n.level(F*(.132+.044*de(M*.88)+.027*Math.cos(M*1.44))*(q!=null&&q.under?.37:1),O);const I=u==null?void 0:u.palm;if(I&&q&&!q.under){c??(c=r(3760,.883));const D=.73+.21*de(.77*M)+.14*de(2.45*M)+q.rain*.43;c.level((1-ce(Ae(S,I),2,18))*.042*D,ue(S,I.x,I.z,q.right))}else c==null||c.level(0);const H=q&&Ae(S,q.camp)<Ae(S,T)?q.camp:T,K=C?L*(1-ce(Ae(S,H),2,14)):0,te=ue(S,H.x,H.z,q==null?void 0:q.right);if(i.level(K*(.105+.021*de(M*4.34)+.025*de(M*1.79)),te),A(K,te),q){q.emerald&&v(M,S,q);const D=q.falls;l.level(L*(1-ce(Ae(S,D),4,36))*(.159+.013*de(M*1.08)),ue(S,D.x,D.z,q.right)),y(S,q,q.under?0:(1-ce(q.night,1,1.88))*(1-ce(q.rain,.05,.83)))}},hush(){k||(i.level(0),n.level(0),l.level(0),c==null||c.level(0),t.gain.setTargetAtTime(0,a.currentTime,.032),k=!0)},dispose(){for(const M of h)M.stop();i.dispose(),n.dispose(),l.dispose(),c==null||c.dispose(),t.disconnect()}}}class In{constructor(){B(this,"wet",0);B(this,"cooldown",0);B(this,"stroke",.52)}step(e,t,s,o){this.cooldown=Math.max(0,this.cooldown-e);const r=t>this.wet;if(this.wet=t,r&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||o){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=_.clamp(1.96/s,.36,.73),"stroke"}}class fi{constructor(e=wo){B(this,"audio",new Sn);B(this,"radio",new Pn({audio:this.audio,volume:.42}));B(this,"bed");B(this,"stride",0);B(this,"water",new In);B(this,"quiet",!1);B(this,"habitat");B(this,"inside",!1);B(this,"reflection");this.fire=e}coast(e,t){this.habitat={ground:e,palms:t}}menus(e){const t=".island-dials,.island-radio,.island-guide,.lagoon-pause,.glass-book,.island-help,.graphics-hint";let s=-1/0;function o(i){return i.target instanceof Element&&i.target.closest(t)?i.target.closest("button,input,select"):null}const r=(i,l)=>{document.hidden||performance.now()-s<64||this.audio.playSfx(i?"uiConfirm":"uiClick",{velocity:l})&&(s=performance.now())},n={signal:e,capture:!0};document.addEventListener("click",i=>{const l=o(i);l!=null&&l.matches("button:enabled")&&r(!l.matches(".close,.prev,.next,.step,[role=tab],nav button"),.63)},n),document.addEventListener("focusin",i=>{var l;(l=o(i))!=null&&l.matches(":focus-visible")&&r(!1,.29)},n),document.addEventListener("change",i=>{o(i)&&r(!1,.54)},n),document.addEventListener("beforetoggle",i=>{i.target instanceof HTMLDialogElement&&i.target.matches(t)&&r(!i.target.open,.54)},n)}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,o,r,n,i,l,c){var p;const u=this.audio.getContext(),f=this.audio.getBus("ambient");if(this.quiet||!u||!f)return;const m=c==="inside";if(this.inside!==m&&(this.inside=m,typeof u.createDelay=="function"&&(this.reflection??(this.reflection=Gn(u,this.audio.getBus("sfx"),this.audio.getBus("master")))),(p=this.reflection)==null||p.call(this,m)),m?this.hush():(this.bed??(this.bed=On(u,f)),this.bed.update(t,s,this.fire,n,c,this.habitat)),this.radio.isPlaying()&&Ae(s,this.fire)>10&&this.radio.pause(),e<=0)return;const w=r?"wood":i??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),h=m||c&&!c.water?0:w==="deep_water"?2:w==="shallow_water"?1:0,d=this.water.step(e,h,o,!m&&!!(c!=null&&c.under));if((d==="plunge"||d==="wade")&&this.audio.splash(d==="plunge"?.86:.45),d==="stroke"&&this.audio.footstep("shallow_water",X(.31,.45)),o<.25||h===2||!m&&!c&&s.y<-.34){this.stride=0;return}l===void 0&&(this.stride+=o*e),(l??this.stride>(o>4?1.45:1.03))&&(this.stride=0,d||this.audio.footstep(w,X(.31,.39)+.13*ce(o,1,6),o))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function ui(a,e=new fe(1)){const[t,s,o,r]=await Promise.all([Ie("sand",!0),Ie("meadow",!0),Ie("sandNR"),Ie("meadowNR")]),n=new at({roughness:.81}),i=new fe(0);return n.onBeforeCompile=l=>{l.uniforms.rainfall=i,l.uniforms.surfaceDetail=e,Object.assign(l.uniforms,a,{beach:{value:t},meadow:{value:s},dune:{value:o},blade:{value:r}}),l.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+l.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),l.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall,surfaceDetail;
      ${ls}
    `+l.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${Lo}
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
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film)*surfaceDetail);`).replace("#include <opaque_fragment>",Po)},{material:n,rainfall:i,dispose(){for(const l of[t,s,o,r])l.dispose()}}}function di(a,e=!1){const t=new at({vertexColors:!0,side:wt});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=a,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{Zn as I,ei as R,ii as S,Jn as a,hs as b,Wo as c,xo as d,ui as e,ni as f,Lt as g,me as h,li as i,Qn as j,si as k,ti as l,hi as m,Oe as n,Dt as o,di as p,oi as q,ci as r,Gt as s,fi as t,ai as u,ri as v,_t as w};
