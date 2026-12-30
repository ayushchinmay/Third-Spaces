var ds=Object.defineProperty;var ps=(i,e,t)=>e in i?ds(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var B=(i,e,t)=>ps(i,typeof e!="symbol"?e+"":e,t);import{g as W,cJ as P,M as it,cq as Y,d3 as ze,cs as lt,C as yt,cA as rt,dd as ms,D as xt,f as gs,ct as vs,I as Yt,S as ys,cX as fe,aA as Zt,a8 as zt,al as Ct,cH as Qt,a6 as at,aW as xs,cE as ws,V as je,G as bs,aa as Ne,d1 as ks,B as Ms,co as Ss,de as As,df as qt,dg as Ts,ax as Jt,bc as zs,K as es,b as Ze,ag as Cs,H as ht,ak as qs,an as Bs,cB as Rs,L as ts,as as Fs,dh as Ds,di as Ls,b0 as _s,a7 as Pe,bY as Gs,aB as Ps,cI as ss,cp as Os,cF as Is,cb as Es,cL as js,dj as wt,cP as Ns,cR as Vs,dk as Ws,cD as ns,cU as os}from"./three-core-D1OQ5_LV.js";import{G as Xs,E as Us,R as Hs,U as Ks,O as $s}from"./three-addons-DznOYnwz.js";import{h as Ys,g as Zs,_ as Qs,a as Js,b as en,c as tn,d as sn,e as nn,f as on,i as an,u as rn,j as Bt,r as cn}from"./activities-CvSgI8nf.js";import"./three-renderer-GJHuazlw.js";import{c as ln,s as hn}from"./island-controls-ULs5p3tt.js";import{V as fn}from"./island-libraries-ChyXNCUX.js";/* empty css              */import{d as un}from"./island-data-DzFfbCCA.js";import{O as dn}from"./rapier-BUx94i7T.js";import{s as pn,a as mn}from"./island-loop-piXeusFX.js";const pe=6e4,Oe=2.25,Ve=5/Oe*pe,ot=Ve+14*pe,Rt=ot+Ve;class Ko{constructor(e,t=12){B(this,"epoch");const s=(t%24+24)%24;this.epoch=e-(s<5?s*pe/Oe:s<19?Ve+(s-5)*pe:ot+(s-19)*pe/Oe)}hour(e){const t=(e-this.epoch)%Rt,s=t<0?t+Rt:t,n=s<Ve?s*Oe/pe:s<ot?5+(s-Ve)/pe:19+(s-ot)*Oe/pe;return Math.round(n*1e10)/1e10%24}}function gn(){const i=new W,e=new W,t=new W,{cos:s,sin:n,PI:a}=Math,r=P.smoothstep;function o(h){const l=Math.abs(h-12),c=r(l,3.5,5.4),u=r(l,5.7,7.8),p=(h-6)*a/12,b=s(p),f=n(p);i.set(.83*b+.35*f,.79*f,(.69+.42*r(-b,0,1))*b*b-.71*f).normalize();const d=(h<12?h+24:h)-19.25,m=P.clamp(d/9.5,-.25,1.25)*a;e.set(.85*s(m)-.42*n(m),.62*n(m),.53-.24*n(m)).normalize();const g=r(l,6.15,7.2);return t.lerpVectors(i,e,g),t.y=Math.max(t.y,.075),t.normalize(),c+u}return{solar:i,lunar:e,key:t,sample:o}}const vn={x:216,y:3.7,z:140},yn=[{x:-122,z:179,yaw:.26},{x:-115.7,z:181.3,yaw:-.56}].map(i=>({...i,y:Ys(i.x,i.z)+.067}));function $o(i,e){const t=i.yaw+(e<0?Math.PI:0),s=1.8/6.12,n=1.64*s*s*(3-2*s)+.3*Math.sin(s*5),a=.28*Math.sin(4*s),r=i.x+(2.503-n)*Math.cos(t)-a*Math.sin(t),o=i.z-(2.503-n)*Math.sin(t)-a*Math.cos(t);return{x:r,z:o,y:i.y+1.67-1.8,yaw:t}}function Ft(i,e,t,s=yn[i],n=0,a=0){const o=(.098*Math.sin(1.53*e+i*2.7)+.022*Math.sin(.91*e+i))*(1-.92*Math.abs(a))+.136*a,h=1+.045*n,l=Math.sin(o),c=Math.cos(o),u=Math.sin(s.yaw),p=Math.cos(s.yaw);return t.set(p,u*l*h,u*c,s.x-u*l*h*1.67,0,c*h,-l,s.y+1.67*(1-c*h),-u,p*l*h,p*c,s.z-p*l*h*1.67,0,0,0,1)}const Dt={green:["green.","Sit under the mango trees"],camp:["camp.log","Sit by the campfire"],pier:["pier.horizon","Sit at the end of the pier"],sunset:["highland.sunset","Sit at the sunset overlook"],sunbed:["beach.bed","Relax on the lounger"],cafe:["coast.cafe.table-","Sit at the café"],pond:["pond.landing.bench","Sit by the pond"],bar:["bar.papaya.stool","Sit at Papaya"],fire:["bonfire.cove.log","Sit by the fire"],hammock:["grove.rest.sling","Rest in the hammock"],telescope:["lookout.sunset.scope","Use the telescope"]};function Yo(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}const{sin:Be,cos:Qe,PI:ae}=Math,Lt=65*ae/180,_t=.11,xn=i=>P.smoothstep(i,0,1);function wn(i){const e=["upperLegL","lowerLegL","upperLegR","lowerLegR"].map(r=>i.getObjectByName(r));if(!e.every(r=>!!r))return;const t=e.map(r=>r.quaternion.clone()),s=new Y,n=new W(1,0,0);let a=!1;return{restore(){a&&e.forEach((r,o)=>r.quaternion.copy(t[o])),a=!1},swing(r,o,h,l){const{smoothstep:c,lerp:u}=P,p=c(r,.245,.292);p&&(a=!0,e.forEach((b,f)=>{t[f].copy(b.quaternion);const d=r-(f<2==o>0?.027:0),m=c(d,.48,.69),g=c(d,.69,.96),w=u(.076,.68,h)+1.44*m-.22*g,y=u(-.084,-.05,h)+1.61*m-.28*g;b.quaternion.slerp(s.setFromAxisAngle(n,f%2?w-y:ae+l-w),p)}))}}}class Zo{constructor(e,t=new Map,s){B(this,"stops",[]);B(this,"guestSeats",new Set);B(this,"active");B(this,"amount",0);B(this,"exiting",!1);B(this,"yaw",0);B(this,"pitch",0);B(this,"zoom",28);B(this,"requestedZoom",28);B(this,"legs");B(this,"side",1);B(this,"approach",0);B(this,"frame",new it);B(this,"rigid",new it);B(this,"hips",new Y);B(this,"edge",new W);B(this,"orient",new ze(0,0,0,"YXZ"));B(this,"rotation",new Y);B(this,"target",new W);B(this,"focus",new W);this.occupants=t,this.slings=s;for(const n of e)for(const a of Object.keys(Dt)){const[r,o]=Dt[a];n.id.startsWith(r)&&this.stops.push({slot:n,place:a,prompt:o})}}get slingMotion(){const e=this.amount;return e<.28?this.approach>.18?"walk":"idle":e<.66?"sit":"lounge"}get slingSpeed(){const e=Math.min(1,this.amount/.3);return Math.min(2.4,6*e*(1-e)*this.approach/(.3*this.duration))}get duration(){return this.exiting?1.84:2.16}canvas(e,t,s){var h,l;const n=(h=this.slings)==null?void 0:h[e];if(!n)return;const r=((l=this.active)==null?void 0:l.slot.id)==="grove.rest.sling"+e?P.smoothstep(this.amount,.29,.48):0,o=r*this.side*(1-P.smoothstep(this.amount,.55,.89));return Ft(e,t,s,n,r,o)}nearest(e){let t,s=1.59;for(const n of this.stops){const{slot:a}=n,[r,o,h]=a.position,l=Math.hypot(e.x-r,e.z-h);l<s&&Math.abs(o-e.y-(a.kind==="view"?0:.45))<.64&&!this.occupants.has(a.id)&&!this.guestSeats.has(a.id)&&(t=n,s=l)}return t}interact(e){if(this.active){this.exiting=!0;return}const t=this.nearest(e);if(t){if(this.active=t,t.place==="hammock"&&this.slings){const{x:s,z:n,yaw:a}=this.slings[Number(t.slot.id.slice(-1))],r=(e.x-s)*Qe(a)-(e.z-n)*Be(a),o=(e.x-s)*Be(a)+(e.z-n)*Qe(a);this.side=o<0?-1:1,this.approach=Math.hypot(r+.18,o-this.side*.94)}this.occupants.set(t.slot.id,"player"),this.amount=0,this.exiting=!1,this.yaw=0,this.pitch=0,this.zoom=this.requestedZoom=28}}clear(){var e;(e=this.legs)==null||e.restore(),this.active&&this.occupants.delete(this.active.slot.id),this.active=void 0,this.amount=0,this.exiting=!1}advance(e){var s;if(!this.active)return;(s=this.legs)==null||s.restore(),this.zoom=P.damp(this.zoom,this.requestedZoom,8,e);const t=this.slings&&this.active.place==="hammock"?(this.exiting?-1:1)/this.duration:this.exiting?-1.59:1.28;this.amount=P.clamp(this.amount+e*t,0,1),this.exiting&&this.amount===0&&this.clear()}turn(e,t){var r;const s=((r=this.active)==null?void 0:r.place)==="telescope",n=s?this.zoom/52:1;this.yaw=s?P.clamp(this.yaw-e*n,-1.15,1.15):this.yaw-e;const a=this.seatPitch();this.pitch=s?P.clamp(this.pitch-t*n,-.65,.61):P.clamp(this.pitch-t,-Lt-a,Lt-a)}seatPitch(){var e;switch((e=this.active)==null?void 0:e.place){case"telescope":return-.222;case"hammock":return-.32;case"fire":return-.216;case"bar":return-.27;default:return-.21}}magnify(e){this.requestedZoom=P.clamp(this.requestedZoom+e,8,42)}apply(e,t,s){var R;if(!this.active)return 0;const{place:n,slot:a}=this.active,[r,o,h]=a.position,l=a.yaw,c=xn(this.amount),u=n==="telescope",p=n==="hammock"&&a.id.startsWith("grove.rest.sling"),b=this.focus.set(r,o+.43,h),f=e.getObjectByName("Anchor_Seat"),d=f?0:.061,m=this.target.set(r+d*Be(l),o-((f==null?void 0:f.position.y)??-_t),h+d*Qe(l)),g=this.rotation;if(p&&this.slings){const S=Number(a.id.slice(-1)),v=this.slings[S];this.canvas(S,s,this.frame);const M=this.amount,x=this.side,T=P.smoothstep(M,0,.3),A=P.smoothstep(M,.28,.49),z=P.smoothstep(M,.51,.86),C=P.smoothstep(M,.71,1),q=.4*z+.49*C,O=this.edge.set(-.18,0,x*.94).applyAxisAngle(lt.DEFAULT_UP,v.yaw);O.set(v.x+O.x,e.position.y,v.z+O.z),e.position.lerp(O,T);const F=x*.54*(1-z),D=-.18-.21*z,_=(D/1.66)**2,N=F/(.742-.213*_),X=o-v.y+.513*_+.234*N*N*(1-.66*_)+.1*(D/2.503)**2,Z=x>0?-ae:0;g.setFromAxisAngle(lt.DEFAULT_UP,v.yaw+Z),e.quaternion.slerp(g,P.smoothstep(M,.08,.33)),this.rigid.extractRotation(this.frame),this.hips.setFromRotationMatrix(this.rigid),g.setFromEuler(this.orient.set(q,Z+(-ae/2-Z)*z,0,"YXZ")),this.hips.multiply(g),e.quaternion.slerp(this.hips,A),m.set(D,X,F).applyMatrix4(this.frame),O.set(0,(f==null?void 0:f.position.y)??-_t,0).applyQuaternion(e.quaternion),m.sub(O),e.position.lerp(m,A),this.legs??(this.legs=wn(e)),(R=this.legs)==null||R.swing(M,x,A,q),b.set(-.27,o-v.y+.36,F*.47).applyMatrix4(this.frame)}else if(p){const S=Number(a.id.slice(-1));Ft(S,s,this.frame);const v=.47;m.set(-.39,v+.195,0).applyMatrix4(this.frame),g.setFromRotationMatrix(this.frame).multiply(new Y().setFromEuler(new ze(.89,-ae/2,0,"YXZ"))),b.set(-.27,v+.328,0).applyMatrix4(this.frame)}else n==="sunbed"?(m.y=o+.117,g.setFromEuler(new ze(.74,l+ae,0,"YXZ"))):u||g.setFromAxisAngle(lt.DEFAULT_UP,l+ae);!u&&!(p&&this.slings)&&(e.position.lerp(m,c),e.position.y+=.091*Math.sin(c*ae),e.quaternion.slerp(g,c));const w=!!this.slings&&!!f,y=l+this.yaw+(w?p?this.side>0?.49:ae-.49:ae:u?ae:p?.24:n==="fire"?.685:n==="bar"?-1.66:.86),k=this.pitch+this.seatPitch();if(g.setFromEuler(new ze(k,y,0,"YXZ")),u)m.set(r+2.08*Be(l),o+1.65,h+2.08*Qe(l)),e.visible=!1,t.fov=P.lerp(t.fov,this.zoom,c);else{const S=p?3.24:n==="fire"?3.29:n==="bar"?2.85:2.86,v=b.y-o+.32,M=k>0?Math.min(S,v/Be(k)):S;m.set(0,0,M).applyQuaternion(g).add(b),e.visible=!0}return u||(t.fov=P.lerp(t.fov,p?46:42,c)),t.position.lerp(m,c),u&&(t.position.y+=1.24*c*Math.sin(ae*c)),t.quaternion.slerp(g,c),u?c:0}}const Re=(i,e,t)=>{const s=Math.min(1,Math.max(0,(t-i)/(e-i)));return s*s*(3-2*s)},{sin:me,cos:Je,exp:Gt}=Math;function bn(i){return 18-.019*i*i+2.6*me(i*.151)+1.16*me(.37*i)+.32*me(.93*i)}function is(i,e){const t=e-bn(i),s=me(i*.41+e*.31)*Je(e*.52)+.56*Je(.62*i+e*.22),n=me(.14*i+.077*e)*Je(e*.19)+.4*me(.31*i-.09*e),a=Gt(-((i-13)**2+(e+5)**2)/140)+.7*Gt(-((i+17)**2+(e+12)**2)/92);return t<0?Math.max(-22,.19*t-5*Re(-9,-50,t)+Re(0,-8,t)*(.105*s+.8*n+2.17*a)):.126*t+.055*s*Re(0,5,t)+Re(4,22,t)*(1.4+.33*s+1.24*n+1.7*me(i*.082)**2)+Re(15,64,t)*(3.2*me(i*.129+e*.093)+1.1*Je(e*.14))}const as=[["Spillway",-31,-24,1.22,1.13,.55],["Reef",-30,-4,.95,.77,1.39],["Gallery",-40,-9,1.31,1.16,.91],["Beacon",-51,1,1.12,1.33,1.36],["Obelisk",-43,-23,1.66,1.84,.47],["Gallery",-54,-34,1.81,1.32,1.61],["Beacon",-41,-47,1.08,1.17,.03],["Reef",-27,-42,.99,1.04,.56],["Obelisk",-22,-47,1.14,.88,1.24],["Reef",27,1,.86,.79,-.71],["Beacon",35,-8,1.1,.92,-.88],["Gallery",47,-16,1.45,1.15,-.36],["Obelisk",37,-27,1.48,1.17,-.31],["Beacon",51,-39,1.41,1.46,-1.12],["Reef",32,-33,1.06,.93,-2.43],["Reef",39,-46,1.46,1.2,.39],["Reef",23,-65,1.13,.69,-.99],["Obelisk",18,-68,.72,.92,1.78],["Beacon",35,-89,1.66,1.27,-2.48],["Reef",-5,-100,1.65,.95,-1.31],["Beacon",-9,-105,1.18,1.04,-.38],["Obelisk",-20,-113,1.11,1.17,.13],["Gallery",-49,-105,1.67,.86,.35],["Obelisk",-57,-110,1.47,1.81,-.04],["Obelisk",10,-164,1.18,1.77,-1.66],["Gallery",17,-159,1.65,1.03,-.91]],kn={Beacon:8.2,Gallery:9.32,Obelisk:5.86,Reef:8.1,Spillway:9.62};function Mn([i,e,t,s]){return{x:e,z:t,r:s*kn[i]}}as.map(Mn);const et={x:.22,z:8.88};function Sn(i=as[0]){const[,e,t,s,,n]=i;return{x:e+s*(Math.cos(n)*et.x+Math.sin(n)*et.z),z:t+s*(Math.cos(n)*et.z-Math.sin(n)*et.x),r:2.78*s}}function Qo(){return new Xs().loadAsync(Zs)}function Jo(i,e,t,s){const n=i.material.clone(),a=t==="Crown",r=t==="Palm",o=a&&(e==="Bush"||e==="Shrub");o&&n.color.setRGB(.54,.66,.94),r&&n.color.multiply(new yt(.83,.88,1.12)),a&&(n.transparent=!1,n.alphaTest=.31,n.depthWrite=!0,n.map.anisotropy=4);const h=t==="Sedge",l=t!=="Cliff"&&t!=="Trunk";return t==="Cliff"&&(n.flatShading=!0,n.roughness=.83),l&&(n.customProgramCacheKey=()=>r?"palm-sway":o?"olive-sway":h?"meadow":a?"canopy-sway":"leaf-sway",n.onBeforeCompile=c=>{c.uniforms.gardenTime=s,c.vertexShader=`uniform float gardenTime;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec3 planted=(instanceMatrix*vec4(position,1.)).xyz;
        float breeze=sin(gardenTime*1.43+planted.x*.86+planted.z*.61)
                   +.33*sin(gardenTime*2.24+planted.z*2.71+planted.x*1.89);
        float flex=${h?"smoothstep(.0,.32,position.y)*.104":r?"smoothstep(3.6,6.3,position.y)*.143":"min(.106,.089*max(0.,position.y))"};
        transformed+=vec3(.8,.24,.39)*flex*breeze;
        ${h?`
        vec2 sweep=vec2(.74,.46)*flex*(.61+sin(.37*planted.x+.62*planted.z+gardenTime*2.1));
        transformed.xz+=vec2(dot(instanceMatrix[0].xz,sweep),dot(instanceMatrix[2].xz,sweep))
          /max(.15,dot(instanceMatrix[0].xz,instanceMatrix[0].xz));`:""}`),c.fragmentShader=c.fragmentShader.replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        vec3 up=mat3(viewMatrix)*vec3(0.,1.,0.);
        normal=normalize(normal*faceDirection+up*${a?".18":".38"});`),r&&(c.vertexShader=`varying vec3 palmLocal;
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
          roughnessFactor=mix(roughnessFactor,.78+.125*grain,trunk);`)),(r||a)&&(c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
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
            float thickness = ${o?"(.016+.984*open*open)":"(.20+.80*open)"}*leafMask;
            float lightness=smoothstep(.025,.44,diffuseColor.g);
            vec3 spring=mix(vec3(.61,.99,1.18),vec3(.74,1.24,.88),lightness);
            outgoingLight*=mix(vec3(1.),spring,leafMask);
            vec3 glowing = mix(vec3(.07,.45,.15),vec3(${o?".65,.94,.14":".65,1.02,.16"}),open);
            outgoingLight+=sun*glowing*thickness*(transmission*.17+rim*.081);
          #endif
          #include <opaque_fragment>`))},n.roughness=.95),n}const{max:An,min:Pt}=Math,Tn=[[-3,5.3,.96,.52],[2.6,3,1.2,.71],[5.2,4,.87,.41],[-7,1.6,1.35,.97],[-10,-1,1.65,1.23],[7,-.8,1.64,.98],[-3.6,-3.8,1.57,1.27],[3.1,-5.2,1.34,.88],[-11.4,-7.3,2.36,2.14],[12.6,-6.4,1.93,1.14],[-3.35,-11.8,1.82,1.85],[3.45,-11,1.64,2.38],[-6.2,-13.1,2.53,3.93],[6.3,-13.73,2.15,3.75],[-3.4,-16.9,1.57,1.66],[3.28,-16,1.94,2.64],[9,-17.5,3.36,6.11],[-8,-18.1,3.02,4.5],[-14,-14.8,3.7,3.86],[15,-13,2.83,3.48],[-19,-19,4.1,4.3],[20,-20.8,4.5,5.7],[-3.8,-23.8,2.54,3.83],[3.77,-22,2.16,2.85],[8.1,-24.4,3.2,4.54],[-11.4,-23,3.78,6.5],[14,-28,5.2,8.9],[-15,-29,4.7,7.6],[4.7,-32,3.35,4.7],[-5.4,-31,3.8,5.8],[-18,-38,6.7,8],[-10,-40,4.6,4.8],[9,-37,5.4,6.8],[20,-41,6.5,6.3]];function zn(i,e=!1){const t=Tn.map(([n,a,r,o])=>{const h=i(n,a);return{x:n,z:a,r,h:e?Pt(o*1.14,-h*.69):o,bottom:h}}).filter(n=>n.h>.1);function s(n,a){let r=i(n,a);if(a>7||a<-50||Math.abs(n)>29)return r;for(const o of t){const h=((n-o.x)**2+(a-o.z)**2)/o.r**2;if(h<1.69){const l=o.bottom+o.h+Pt(.62,o.r*.26);r=An(r,P.lerp(l,r,P.smoothstep(h,.6,1.69)))}}return r}return{ground:i,reefFloor:s,gardens:t}}zn(is);const Cn=`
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
`,qn=`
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
`;function ei(i,e,t){const s=e==="living"?new rt({vertexColors:!0,roughness:.71}):new ms({vertexColors:!0,side:e==="grass"||e==="fish"?xt:gs});return s.customProgramCacheKey=()=>"garden-"+e,s.onBeforeCompile=n=>{n.uniforms.uTide=i;const a=e==="grass"?`
      float phase = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z;
      transformed.x += (sin(phase + uTide * 1.42 + position.y * 2.5) * .121 + .07) * max(position.y,0.);
      transformed.z += cos(position.x * 4. + uTide * 1.08 + phase) * .076 * max(position.y,0.);
    `:e==="fish"?`
      float tail = smoothstep(-.04,.56,-position.x);
      float phase = uTide * 10.0 + float(gl_InstanceID)*2.3;
      transformed.z += (.135 * tail + .011) * sin(phase + position.x * 4.);
      transformed.y += .017 * sin(phase * .4);
    `:"";n.vertexShader=`uniform float uTide;
      varying vec3 reefPos;
      varying float glow;
      varying float ripple;
      `+n.vertexShader.replace("#include <begin_vertex>",`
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
    `);const r=e==="stone"?qn:e==="living"?Cn:`totalEmissiveRadiance += diffuseColor.rgb * (${e==="grass"?".075+.21*glow":".32"});`;n.fragmentShader=`uniform sampler2D reefTile; uniform float uTide; varying vec3 reefPos; varying float glow; varying float ripple;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        ${r}
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.22,.41,.49) * ripple * ripple;
      `)},s}const Bn=Object.assign({"../../assets/cove/paint/cumulus.png":an,"../../assets/cove/paint/meadow.png":on,"../../assets/cove/paint/meadowNR.png":nn,"../../assets/cove/paint/sand.png":sn,"../../assets/cove/paint/sandNR.png":tn,"../../assets/cove/paint/splat.png":en,"../../assets/cove/paint/teak.png":Js,"../../assets/cove/paint/teakNR.png":Qs});async function Ie(i,e=!1){const t=await new vs().loadAsync(Bn["../../assets/cove/paint/"+i+".png"]);return t.wrapS=t.wrapT=Yt,t.anisotropy=4,e&&(t.colorSpace=ys),t}const rs=`
float poolLight(vec2 p,float t) {
  p=mat2(.8,-.6,.6,.8)*p*1.89;
  p+=.34*sin(p.yx*1.86+t*.73)+.19*cos(p.xy*3.1-t*.37);
  vec3 q=vec3(dot(p,vec2(.8,.65)),p.y,p.x)+vec3(t*.23,-t*.37,t*.33);
  vec3 r=sin(q)+.54*cos(q.zxy*1.68)+.22*sin(q.yzx*3.31);
  float a=abs(dot(r,r.yzx)+.58);
  float caustic=exp(-8.*a)+.23*exp(-2.1*a);
  float finer=abs(dot(sin(p*4.1+.67*cos(p.yx*4.8-t*.6)),vec2(1.,.93)));
  return caustic*(.76+.38*sin(p.x*1.7+p.y+t*.53))+.32*exp(-10.*finer);
}`,Rn=`
      float swash=.046*sin(dot(loc.xz,vec2(.77,.84))+seconds*1.36)
        +.041*cos(loc.z*1.85-loc.x*.35+seconds*1.52);
      float wet=1.-smoothstep(.045,.265,loc.y-swash*.65);
      float film=wet*smoothstep(-.09,.018,loc.y);
      vec3 nr=mix(texture2D(dune,st).rgb,texture2D(blade,grassUV).rgb,mask);
      vec2 drift=texture2D(dune,st.yx*vec2(1.48,1.81)+.051*sin(loc.xz)).gr-.5;
      nr.rg+=drift*(1.-mask)*(.51-.38*wet);
`,Fn=`
        float angle=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        vec3 skylight=phase>1.5?vec3(.05,.12,.27):phase>.5?vec3(1.65,.67,.34):vec3(.44,.92,1.5);
        outgoingLight=mix(outgoingLight,skylight,film*(.068+.76*pow(angle,3.)));
        #include <opaque_fragment>`,Ot={Orion:[[27989,26207,25336,25930,26311,26727,27989],[25930,24436,27366,26727],[26311,26241]],"Big Dipper":[[54061,53910,58001,59774,54061],[59774,62956,65378,67301]],"Little Dipper":[[11767,85822,82080,77055,72607,75097,79822,77055]],Cassiopeia:[[746,3179,4427,6686,8886]],Cygnus:[[102098,100453,98110,95947],[97165,100453,102488]],Lyra:[[91262,91971,92791,93194,92420,91971]],Crux:[[60718,61084],[59747,62434]],Leo:[[47908,48455,50335,50583,49583,49669,54879,57632,54872,54879],[50583,54872]],Scorpius:[[78820,78401,78265],[78401,80112,80763,81266,82396,82514,86228,87073,85927,85696]],"Canis Major":[[30324,32349,34045],[32349,33579,34444,35904],[33579,30122]],Gemini:[[36850,32246,30343,29655],[37826,35550,34088,31681],[36850,37826]],Auriga:[[24608,28360,28380,25428,23015,24608]],Taurus:[[25428,20889,20455,20205,20894,21421,26451]],Andromeda:[[677,3092,5447,9640]],Pegasus:[[677,113881,113963,1067,677],[113963,112029,109427,107315]],"Corona Borealis":[[75312,75695,76267,76952,77512,78159,78493]],Boötes:[[69673,71053,71075,73555,74666,72105,69673]],Sagittarius:[[89931,90496,92041,92855,93506,90185,89931,88635,90185],[92855,94141,93864,93506]],Delphinus:[[101421,101769,101958,102532,102281,101769]],Perseus:[[13268,14328,15863,17358,18532,18246],[15863,14576,14354]],Aries:[[9884,8903,8832]],Triangulum:[[8796,10064,10670,8796]]};function Dn(i){const e=new DataView(i),t=new Map,s=[],n=[],a=[];for(let h=320;h<i.byteLength;h+=10){const l=e.getUint16(h+4,!0)*2*Math.PI/65535,c=e.getInt16(h+6,!0)*Math.PI/65534;t.set(e.getUint32(h,!0),s.length/3),s.push(Math.cos(c)*Math.sin(l),Math.cos(c)*Math.cos(l),-Math.sin(c)),n.push(e.getInt8(h+8)/16,e.getInt8(h+9)/48)}const r=new Map;for(const[h,l]of Object.entries(Ot)){const c=a.length;for(const u of l)for(let p=1;p<u.length;p++)for(const b of[u[p-1],u[p]]){const f=t.get(b);if(f===void 0)throw Error("Missing star "+b);a.push(f)}r.set(h,{start:c,count:a.length-c})}const o=pn.map(h=>{const l=h==="Ursa Major"?"Big Dipper":h,c=Array.from(new Set(Ot[l].flat()),u=>new W().fromArray(s,3*t.get(u)));return{name:h,sources:c,...r.get(l),stars:c.map(()=>new W),center:new W}});return{positions:s,light:n,links:a,lookup:t,guides:o}}const Ln=Date.UTC(2e3,0,1,12),It=mn.map(({utc:i})=>18.697375+24.065709824279*((i-Ln)/864e5));function _n(i,e,t=0){const s=(i+12)%24-12,n=((It[t]??It[0])+1.00273790935*s)*Math.PI/12,a=Math.cos(n),r=Math.sin(n),o=Math.cos(Math.PI/10),h=Math.sin(Math.PI/10);return e.set(a,-r,0,0,o*r,o*a,-h,0,h*r,h*a,o,0,0,0,0,1)}function Gn(i,e){i.center.set(0,0,0);for(let t=0;t<i.stars.length;t++)i.center.add(i.stars[t].copy(i.sources[t]).transformDirection(e));return i.center.normalize(),i}const Pn=Math.cos(5*Math.PI/180);function ti(i,e,t){let s,n=Pn;for(const a of i){const r=a.center.dot(e);r>n&&!a.stars.some(o=>o.y<.07||t(o))&&!t(a.center)&&(s=a,n=r)}return s}class si{constructor(){B(this,"focus");B(this,"seconds",0)}get ready(){return this.seconds>=2.5}step(e,t){(!e||e!==this.focus)&&(this.seconds=0,this.focus=e);const s=this.ready;return e&&(this.seconds+=t),!s&&this.ready}}async function On(i,e,t,s,n=new fe(new je(0,0,0,0))){const{positions:a,light:r,links:o,guides:h}=Dn(await(await fetch(rn)).arrayBuffer()),l=document.createElement("canvas");l.width=256,l.height=128;const c=l.getContext("2d");c.drawImage(t.image,0,0,256,128);const u=c.getImageData(0,0,256,128).data;function p(z){const C=Math.floor((Math.atan2(z.x,-z.z)/(2*Math.PI)+.5)*256)%256,q=Math.floor((1-Math.max(0,z.y)*.78-.018)*128),O=P.smoothstep(z.z,.7,.92)*Math.max(0,e.phase.value-1),F=u[(256*q+C)*4]*(1-.92*O);return n.value.x>.34||z.dot(s)>.996||F>213}const b=new fe(0),f=new it,d=new Zt,m={ink:b,rotationSky:{value:f},clouds:{value:t},moon:{value:s},phase:e.phase,seconds:e.seconds,weather:n},g=.77,w=`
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
    }`,y=new zt;y.setAttribute("position",new Ct(a,3)),y.setAttribute("photometry",new Ct(r,2));const k=new zt;k.setAttribute("position",y.attributes.position),k.setAttribute("photometry",y.attributes.photometry),k.setIndex(o);const R={uniforms:m,vertexShader:w,transparent:!0,blending:xs,depthWrite:!1},S=new Qt(y,new at({...R,fragmentShader:`
    varying vec3 starlight;
    varying float opacity;
    void main(){
      float r=length(gl_PointCoord-.5);
      float core=1.-smoothstep(.05,.282,r);
      gl_FragColor=vec4(starlight,opacity*(core+.2*(1.-smoothstep(.03,.5,r))));
    }`})),v=new ws(k,new at({...R,fragmentShader:`
    varying float opacity;
    uniform float ink;
    void main(){gl_FragColor=vec4(.66,.93,1.,opacity*ink);}
  `}));S.name="Island stars",v.name="Constellation guides";for(const z of[S,v])z.frustumCulled=!1,z.renderOrder=-390,i.add(z);let M=!0,x=0;function T(z){if(_n(z,f,x),d.setFromMatrix4(f).transpose(),S.visible=e.phase.value>1.21&&e.below.value===0&&n.value.x<g,S.visible)for(const C of h)Gn(C,f);v.visible=!1}function A(){if(!(!S.visible||n.value.x>.34))return h[0].stars}return{skyInverse:d,update:T,orion:A,guides:h,obscured:p,setDate(z){x=z},get visible(){return M&&S.visible&&n.value.x<.34},reveal(z,C){k.setDrawRange(z.start,z.count),b.value=.65*C,v.visible=M&&S.visible&&C>0},toggle(){M=!M},dispose(){i.remove(S,v),y.dispose(),k.dispose(),S.material.dispose(),v.material.dispose()}}}async function ni(i,e,t=!1,s=!1){const n=await Ie("cumulus");n.wrapT=bs;const a=gn(),r=new fe(new je(0,0,0,0)),o=await On(i,e,n,a.lunar,r);let h=0;const l=new Ne(new ks(405,48,24),new at({defines:s?{LAGOON_SKY:1}:{},side:Ms,depthWrite:!1,uniforms:{...e,weather:r,skyInverse:{value:o.skyInverse},solar:{value:a.solar},lunar:{value:a.lunar},clouds:{value:n}},vertexShader:`varying vec3 ray;void main(){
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
    }`}));l.frustumCulled=!1,l.renderOrder=-400,i.add(l);const c=new Ss,u=new As;c.castShadow=!0,c.shadow.mapSize.set(2048,2048),Object.assign(c.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:165}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.025,c.shadow.bias=-21e-5,c.shadow.radius=2.65;const p=t?new qt(9227503,46,545):new Ts(9227503);i.fog=p,i.add(u,c,c.target);function b(v){e.phase.value=v,e.sunDir.value.set(...[[.49,.83,-.386],[.37,.18,-.93],[-.42,.39,-.84]][v]).normalize(),t&&v===0&&e.sunDir.value.set(.35,.79,-.71).normalize(),t&&v===1&&e.sunDir.value.set(.83,.24,.52).normalize(),a.solar.copy(e.sunDir.value),a.lunar.copy(e.sunDir.value),c.color.set([16769207,16758133,11193087][v]),c.intensity=[5.61,4.42,.69][v],u.color.set([9614847,11582975,9943039][v]),u.groundColor.set([7695006,8552113,11246536][v]),u.intensity=[1.01,.97,.64][v],s&&v===0&&(u.groundColor.set(14065284),u.intensity=1.28)}const f=(v,M,x)=>[v,M,x].map(T=>new yt(T)),d=s?f(16770497,16756843,11587327):f(16769207,16758133,11193087),m=s?f(11980287,12699647,10074879):f(9614847,11582975,9943039),g=s?f(15186839,16755319,11639733):f(7695006,8552113,11246536),w=s?f(12049653,16755843,3430528):f(14276592,16764077,2705027),y=f(162730,162730,410464);function k(v,M){const x=e.phase.value;v.copy(M[0]).lerp(M[1],Math.min(1,x)).lerp(M[2],Math.max(0,x-1))}function R(v,M,x){const T=e.phase.value;return T<=1?P.lerp(v,M,T):P.lerp(M,x,T-1)}function S(v){h=v,e.phase.value=a.sample(v),e.sunDir.value.copy(a.key),k(c.color,d),k(u.color,m),k(u.groundColor,g);const M=P.smoothstep(a.solar.y,-.06,.19),x=P.smoothstep(a.lunar.y,-.05,.18);c.intensity=(s?R(4.35,4.17,.84):R(5.61,4.42,.69))*(M+x),u.intensity=s?R(1.19,1.04,.68):R(1.01,.97,.64)}return b(0),{light:b,time:S,sun:c,bounce:u,weather:r.value,get phase(){return e.phase.value},toggleStars:o.toggle,orion:o.orion,starscape:o,quality(v){var x;c.castShadow=v>0;const M=v===3?3072:v===2?2048:1024;c.shadow.mapSize.width!==M&&((x=c.shadow.map)==null||x.dispose(),c.shadow.map=null,c.shadow.mapSize.set(M,M))},follow(v){if(o.update(h),k(p.color,e.below.value?y:w),p instanceof qt){const x=P.smoothstep(v.position.y,80,380);p.near=e.below.value?0:(s?19:46)+x*2400,p.far=e.below.value?63:(s?R(454,385,324):R(612,755,534))+x*2400}else p.density=e.below.value?.027:R(.006,.008,.011);const M=c.target.position;if(M.set(Math.round(v.position.x/4)*4,0,Math.round(v.position.z/4)*4-6),t){const x=v.position.y>700,T=c.shadow.mapSize.width,A=x?850:v.position.y>90?145:T<=1024?16:T<=2048?30:43,z=c.shadow.camera;z.right!==A&&(Object.assign(z,{left:-A,right:A,top:A,bottom:-A,far:A*5}),z.updateProjectionMatrix()),x?M.set(0,0,0):M.y=Math.round(Math.max(0,v.position.y-5)/4)*4,c.position.copy(M).addScaledVector(e.sunDir.value,A*2.4),c.shadow.normalBias=x?.52:.035;return}c.position.copy(M).addScaledVector(e.sunDir.value,88)},dispose(){o.dispose(),c.shadow.dispose(),n.dispose(),i.remove(l,c,c.target,u),l.geometry.dispose(),l.material.dispose()}}}const In=`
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
${rs}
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
}`;function En(){let e=4781;const t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=new Uint8Array(256*256*4),n=Array.from({length:1024},t);function a(o,h,l){const c=Math.floor(o),u=Math.floor(h),p=(d,m)=>n[(d&31)+32*(m&31)],b=P.smootherstep(o-c,0,1),f=P.smootherstep(h-u,0,1);return P.lerp(P.lerp(p(c%l,u%l),p((c+1)%l,u%l),b),P.lerp(p(c%l,(u+1)%l),p((c+1)%l,(u+1)%l),b),f)}for(let o=0;o<256*256;o++){const h=o%256/256,l=Math.floor(o/256)/256,c=a(h*8,l*8,8),u=a(l*16,h*16,16),p=a(h*32,l*32,32);let b=9,f=9;const d=h*11,m=l*11;for(let g=Math.floor(m)-1;g<=Math.floor(m)+1;g++)for(let w=Math.floor(d)-1;w<=Math.floor(d)+1;w++){const y=(w+11)%11+32*((g+11)%11),k=Math.hypot(w+.09+.82*n[y]-d,g+.09+.82*n[y+16]-m);k<b?(f=b,b=k):k<f&&(f=k)}s.set([255*(.64*c+.36*p),255*(.67*u+.33*p),255*(.66*c+.34*u),255*Math.min(1,f-b)],o*4)}const r=new Jt(s,256,256);return r.generateMipmaps=r.needsUpdate=!0,r.wrapS=r.wrapT=Yt,r.magFilter=es,r.minFilter=ts,r}function oi(i,e){const t=new fe(new je(0,0,0,0)),s=(e==null?void 0:e.depth)??new Uint8Array(512*512);if(!e)for(let G=0;G<s.length;G++){const K=-is((G%512+.5)*236/512-118,(Math.floor(G/512)+.5)*242/512-144);s[G]=Math.round(255*P.clamp(K/22,0,1))}const n=new Jt(s,Math.sqrt(s.length),Math.sqrt(s.length),zs);n.minFilter=n.magFilter=es,n.needsUpdate=!0;const a=new Ze(1,1,{type:ht,samples:4,depthTexture:new Cs(1,1,qs)}),r=new Bs(-32,32,32,-32,.01,.45);r.position.set(0,.18,-6),r.up.set(0,0,-1),r.lookAt(0,0,-6),r.layers.set(8);const o=new Rs({side:xt,fog:!1}),h=new Ze(1536,1536,{generateMipmaps:!0,minFilter:ts,depthBuffer:!1}),l=new yt(0),c=(e==null?void 0:e.plunge)??Sn(),u=new Pe,p=new Pe(0,-6),b={value:0},f={value:0},d={value:1},m={value:0},g={value:0},w={value:1};let y;const k=e?new je(700.5,700.5,1401,1401):new je(118,144,236,242);let R=!1;const S=new Ze(1,1,{type:ht}),v=new fe(S.texture),M=new Fs,x=new Ds,T=new Ls,A=new Pe,z=new it,C=new Zt,q=new W,O=new W,F=new Pe,D=En(),_=[new Ps(new W(0,1,0),0)],N=new Ne(new _s(2,2),new at({uniforms:{...i,plaza:g,surfaceDetail:w,scoped:b,localReef:d,rangeZ:{value:u},maskCenter:{value:p},wide:{value:+!!e},altitude:m,field:{value:k},contactMap:{value:h.texture},plunge:{value:new W(c.x,c.z,c.r)},bathymetry:{value:n},eye:{value:q},ip:{value:z},rot:{value:C},sceneMap:{value:a.texture},sceneDepth:{value:a.depthTexture},pixel:{value:A},mirror:v,skyOnly:f,patterns:{value:D},weather:t},vertexShader:`varying vec2 screen; varying vec3 direction;
    uniform mat4 ip; uniform mat3 rot;
    void main(){screen=uv;direction=rot*(ip*vec4(position.xy,1.,1.)).xyz;
      gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:In,depthTest:!1,depthWrite:!1}));N.frustumCulled=!1,x.add(N);const{bloom:X,output:Z}=jn(!0);let L,j=1,E=0,te=0,I=0,V=!0,H=0,ce=0;return{weather:t.value,buffers:{source:a,contactMap:h,bounce:S,bloom:X},async prewarm(G,K,se,Q){const oe=G.getRenderTarget(),$=G.clippingPlanes,xe=[];try{if(Q&&(a.samples=Math.min(Q.samples,G.capabilities.maxSamples)),G.setRenderTarget(a),xe.push(G.compileAsync(K,se)),xe.push(G.compileAsync(x,T)),G.initTexture(D),G.initTexture(n),(Q==null?void 0:Q.reflection)!==0){G.setRenderTarget(S),G.clippingPlanes=_,M.copy(se),e&&M.layers.disable(7);const Ce=new ss;K.traverse(we=>{we.layers.test(M.layers)&&we instanceof Ne&&Ce.children.push(we)}),xe.push(G.compileAsync(Ce,M,K))}}finally{G.clippingPlanes=$,G.setRenderTarget(oe)}await Promise.all(xe)},render(G,K,se,Q,oe=!1,$){var At,Tt;b.value=Number(oe),f.value=Number(oe||($==null?void 0:$.reflection)===0),v.value=f.value?null:S.texture,G.toneMapping=Gs,G.toneMappingExposure=.98,w.value=ln($),X.enabled=($==null?void 0:$.bloom)??(Q==null?void 0:Q.bloom)??!0;const xe=G.getRenderTarget();G.getDrawingBufferSize(F);const Ce=d.value&&G.capabilities.maxSamples>=4&&F.x>=1440;if(!$&&Ce){const $e=performance.now(),be=$e-E;if(E=$e,be>0&&be<100&&(I+=be,++te===90)){const Ye=I/te;H=Ye>17.1?H+1:0,ce=Ye<11?ce+1:0,H>=2&&(V=!1),ce>=6&&(V=!0),I=te=0}}const we=Ce&&V,bt=$?hn($,F.x,F.y,!!we,G.getPixelRatio()):we?Math.min(4/3,2560/F.x,1440/F.y):Math.min(1,[1024,1440,1920][(Q==null?void 0:Q.quality)??2]/F.x),ge=Math.max(1,Math.round(F.x*bt)),ve=Math.max(1,Math.round(F.y*bt));L||(L=new Us(G,new Ze(ge,ve,{type:ht,depthBuffer:!1})),L.setPixelRatio(1),L.addPass(new Hs(x,T)),L.addPass(X),L.addPass(Z));const kt=ge!==a.width||ve!==a.height;kt&&L.setSize(ge,ve);const Ke=X.enabled?($==null?void 0:$.shadow)===2?.67:1:0;(kt||Ke!==j)&&(j=Ke,X.setSize(Math.max(32,Math.round(ge*Ke)),Math.max(32,Math.round(ve*Ke))));const Mt=$?Math.min($.samples,G.capabilities.maxSamples):4;a.samples!==Mt&&(a.dispose(),a.samples=Mt),a.setSize(ge,ve);const St=($==null?void 0:$.contact)??1536,ct=($==null?void 0:$.reflection)??.45;if(h.setSize(St,St),S.setSize(Math.max(1,Math.ceil(ge*ct)),Math.max(1,Math.ceil(ve*ct))),A.set(1/ge,1/ve),G.setRenderTarget(a),G.render(K,se),e&&(y??(y=K.getObjectByName("village Fountain")),g.value=+(!!(y!=null&&y.visible)&&!!((At=y.parent)!=null&&At.visible))),q.copy(se.position),C.setFromMatrix4(se.matrixWorld),z.copy(se.projectionMatrixInverse),u.set(se.near,se.far),m.value=e?P.smoothstep(q.y,220,690):0,e&&(p.set(Math.round(q.x),Math.round(q.z)),r.position.set(p.x,.18,p.y)),!oe&&!i.below.value&&m.value<.999){M.copy(se),e&&M.layers.disable(7),M.zoom=.83,M.updateProjectionMatrix(),M.position.y*=-1,se.getWorldDirection(O),O.y*=-1,M.lookAt(O.add(M.position));const $e=G.clippingPlanes,be=G.shadowMap.autoUpdate;if(G.shadowMap.autoUpdate=!1,!R){for(const le of["Backwaters","Apricot headlands","Pier","Skiff","Replacement skiff","Lotus pond","Water garden","Beach ledges","Intertidal limestone","Stone_Cliff","Boulder_Cliff"])(Tt=K.getObjectByName(le))==null||Tt.traverse(qe=>{qe instanceof Ne&&!qe.userData.submerged&&qe.layers.enable(8)});R=!0}const Ye=K.overrideMaterial,us=K.background;K.overrideMaterial=o,K.background=l,G.setRenderTarget(h);try{G.render(K,r)}finally{K.overrideMaterial=Ye,K.background=us,G.shadowMap.autoUpdate=be}if(ct){G.shadowMap.autoUpdate=!1,G.clippingPlanes=_;const le=K.getObjectByName("Coral gardens"),qe=le==null?void 0:le.visible;le&&(le.visible=!1),G.setRenderTarget(S);try{G.render(K,M)}finally{le&&(le.visible=!!qe),G.clippingPlanes=$e,G.shadowMap.autoUpdate=be}}}G.setRenderTarget(xe),L.render(0)},dispose(){L==null||L.dispose(),X.materialHighPassFilter.dispose(),X.dispose(),Z.dispose(),D.dispose(),n.dispose(),a.dispose(),o.dispose(),h.dispose(),S.dispose(),N.material.dispose(),N.geometry.dispose()}}}function jn(i=!0){const e=new Ks(new Pe(1,1),i?.39:.32,i?.49:.38,i?1.57:1.09);e.bloomTintColors.forEach((s,n)=>s.setScalar([.57,.42,.21,.084,.022][n]));const t=new $s;return i?(t.material.fragmentShader=t.material.fragmentShader.replace("#ifdef SRGB_TRANSFER",`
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
    #ifdef SRGB_TRANSFER`),{bloom:e,output:t})}function ii(i){const e=new Set;i.traverse(t=>{if(t instanceof Os&&e.add(t),t instanceof Ne||t instanceof Qt||t instanceof Is){e.add(t.geometry);for(const s of Array.isArray(t.material)?t.material:[t.material]){e.add(s);for(const n of Object.values(s))n instanceof Es&&e.add(n)}}}),e.forEach(t=>t.dispose()),i.clear()}const Et={morning:"morning",day:"afternoon",dusk:"sunset",night:"night"};function jt(i,e){const t={morning:[],day:[],dusk:[],night:[]};if(!i||typeof i!="object")return t;const s=e.slice(0,e.lastIndexOf("/")+1);for(const n of Object.keys(Et)){const a=Et[n],r=i[a];if(Array.isArray(r))for(const o of new Set(r)){if(typeof o!="string"||!/^[\p{L}\p{N}][\p{L}\p{N} _'().-]*\.(mp3|ogg|m4a|wav)$/iu.test(o))continue;const h=o.slice(0,o.lastIndexOf(".")).replace(/[-_]+/g," ");t[n].push({title:h,url:s+a+"/"+encodeURIComponent(o)})}}return t}async function Nn(i,e){const t=window.setTimeout(()=>e.abort(),2200);try{const s=await fetch(i,{mode:"same-origin",redirect:"error",signal:e.signal,cache:"no-cache"});return jt(s.ok?await s.json():null,i)}catch{return jt(null,i)}finally{clearTimeout(t)}}const Nt={D6:[38,54,57,59,64],D9:[38,54,57,60,64],Dm:[38,53,57,60,64],Fsm:[42,52,57,61,68],Em:[40,55,59,62,66],A9:[33,55,59,61,64],A6:[33,52,57,59,66],Am:[33,55,59,60,64],Bm:[35,54,57,62,66],G6:[43,52,57,59,62],G9:[43,53,57,59,62],Gm:[43,53,58,62,69],C6:[36,52,55,57,62],C9:[36,52,55,58,62],Cm:[36,51,55,58,62],F6:[41,53,57,62,67],F9:[41,51,55,57,60],Fm:[41,51,56,60,67],Bb:[34,53,57,62,65],Bb9:[34,53,56,60,62],Bbm:[34,53,56,61,65],Eb:[39,55,58,62,65],Eb9:[39,55,58,61,65],Ab:[32,55,58,60,63],Db:[37,53,56,60,63],Ab9:[32,54,58,60,63],Gb:[42,53,58,61,68],E6:[40,52,56,61,66],E9:[40,54,56,59,62],Csm:[37,52,56,59,63],B9:[35,54,57,61,63],B6:[35,54,56,61,63],Fs9:[42,52,56,58,61],B7:[35,51,57,60,66],A7:[33,55,58,61,64],G7:[43,53,56,59,62]},Vn={morning:"Morning",day:"Afternoon",dusk:"Sunset",night:"Night"},Xe={morning:[{title:"Tidal Strings",key:"D major",bpm:88,swing:.03,changes:[["D6","Fsm","G6","A9","Bm","Em","A9","D6"],["G6","A9","Fsm","Bm","Em","G6","A9","A9"]],comp:"nylon",strings:["0.2.3.1.0..42.1.","0..13.2.0.4..2.1"],bass:["1.......5.......","1.............+."],rhythm:{},lead:"nylon",trim:.51,melody:[[[2,69],[6,73],[10,74],[17,73],[22,69],[28,68]],[[0,67],[5,71],[11,74],[19,76],[24,73]],[[3,71],[6,74],[12,69],[18,71],[21,73],[27,69]],[[1,64],[4,66],[10,69],[16,66],[22,62]]]},{title:"Porch Swing",key:"G major",bpm:104,swing:.09,changes:[["G6","C6","Bm","Em","C6","Am","D9","G6"],["Em","B7","Em","A9","Am","C6","D9","D9"]],comp:"nylon",strings:["0...x.3.1.2.","0.1.3...u..2"],bass:["1...........","1.......5..."],rhythm:{brush:["....X.......","........x..."]},lead:"keys",trim:.51,melody:[[[0,71],[5,69],[8,67],[14,64],[16,67],[20,72]],[[1,74],[4,71],[6,66],[12,67],[20,71]],[[2,67],[4,71],[8,76],[14,75],[18,71]],[[0,69],[6,66],[8,64],[12,62],[16,67]]]},{title:"Shell Collectors",key:"A major",bpm:96,swing:.16,changes:[["A6","Csm","D6","Dm","A6","Fsm","Bm","E9"],["D6","E9","A6","Fs9","Bm","E9","Csm","Fsm"]],comp:"nylon",strings:["0..2..x...3..1..","0.1..3..2..u..1."],bass:["1......5....8...","1.........5....."],rhythm:{rim:["............x...","....x..........."],brush:["..x.......x.....","......x.......x."]},lead:"nylon",trim:.58,melody:[[[0,64],[3,69],[7,71],[12,73],[19,68],[26,71]],[[2,69],[6,66],[9,64],[18,65],[24,69],[27,72]],[[0,74],[7,73],[10,69],[16,68],[19,66],[25,64]],[[3,71],[6,74],[12,73],[19,71],[25,68]]]}],day:[{title:"Veranda Bossa",key:"F major",bpm:104,swing:.015,changes:[["F6","Dm","Gm","C9","Am","D9","Gm","C9"],["Bb","Bbm","Am","Dm","Gm","G9","Gm","C9"]],comp:"nylon",strings:["x..u..x...u..x..","x..x..u..x...u.."],bass:["1.......5.....8.","1......15......."],rhythm:{brush:["..x...X...x...X.","..x...X...x...X."],rim:["....X.......x...","....x.......X..."]},lead:"keys",trim:.66,melody:[[[2,69],[5,72],[10,76],[15,74],[21,72],[27,69]],[[1,70],[6,69],[9,67],[17,64],[21,67],[28,70]],[[2,74],[8,72],[11,69],[19,68],[22,65],[27,61]],[[0,67],[6,70],[10,74],[16,72],[26,64]]]},{title:"Lime & Soda",key:"C major",bpm:114,swing:.06,changes:[["Dm","G9","C6","A7","Dm","G9","Em","A9"],["F6","Fm","Em","Am","D9","D9","Dm","G9"]],comp:"keys",strings:["..x..u..x..u....","x....u.x....x..u"],bass:["1.....5.8.......","1.......5..8..+."],rhythm:{kick:["x.......x.......","x.......x......."],hat:["..x...X...x...X.","..x...X...x...X."],rim:["...x..X.....x...","....x.....X..x.."]},lead:"nylon",trim:.51,melody:[[[0,65],[3,69],[8,72],[11,76],[18,74],[21,71],[25,69],[30,67]],[[2,64],[7,67],[12,72],[18,70],[23,69],[26,67]],[[0,72],[4,69],[7,67],[12,65],[20,68],[23,72],[28,75]],[[1,69],[4,72],[10,76],[18,74],[22,71],[27,67]]]},{title:"Two Market Boats",key:"B-flat major",bpm:98,swing:.02,changes:[["Bb","Gm","Cm","F9","Dm","G7","Cm","F9"],["Eb","F9","Dm","Gm","C9","Cm","F9","Bb"]],comp:"nylon",strings:["0..x..u.0..x..2.","0.x..u..0.x..u.."],bass:["1..........5....","1.....8.5......."],rhythm:{brush:["....X.....x.....","..x.....x...X..."],rim:["......x.....X...","...x......X....."],hat:["..x.......x.....","......x.......x."]},lead:"keys",trim:.53,melody:[[[3,65],[6,62],[10,65],[14,69],[20,70],[26,74]],[[0,72],[3,70],[8,67],[18,65],[21,63],[28,60]],[[1,67],[5,70],[9,74],[17,72],[20,69],[26,65]],[[2,63],[8,67],[12,69],[19,70],[24,65]]]}],dusk:[{title:"Ferry Lights",key:"E major",bpm:80,swing:.04,changes:[["E6","B6","Csm","A6","Fsm","B9","A6","E6"],["Csm","Fs9","B6","E9","A6","Fsm","B9","B9"]],comp:"keys",strings:["x.........u.....","x......2....3..."],bass:["1......5....8...","1...........5..."],rhythm:{kick:["x.........x.....","x..............."],brush:["....X.......x...","....x.......X..."]},lead:"nylon",trim:.72,melody:[[[2,68],[5,71],[9,76],[14,75],[20,71],[27,66]],[[1,64],[4,68],[10,71],[19,73],[24,69]],[[4,73],[8,76],[13,75],[18,73],[20,70],[27,68]],[[3,66],[7,68],[12,71],[20,68],[26,64]]]},{title:"Ochre Sails",key:"B-flat major",bpm:77,swing:0,changes:[["Eb","Dm","Cm","Bb","Eb","F9","Gm","F9"],["Gm","F6","Eb","Dm","Cm","F9","Bb","Bb9"]],comp:"nylon",strings:["0.2.3.0.4.2.","0.1.3.u...2."],bass:["1...........","1.....5....."],rhythm:{brush:["......X.....","......x...x."]},lead:"keys",trim:.56,melody:[[[0,70],[4,74],[8,77],[14,76],[18,72]],[[2,67],[6,70],[10,72],[16,69],[20,65]],[[2,74],[6,70],[10,69],[12,67],[18,65],[20,62]],[[0,63],[4,67],[8,70],[16,69],[20,65]]]},{title:"Last Picnic",key:"A minor",bpm:90,swing:.11,changes:[["Am","Em","F6","C6","Dm","Am","F6","E9"],["C6","G6","Am","Em","F6","Dm","B7","E9"]],comp:"keys",strings:["x.....3..u...2..","..u...x.....u..."],bass:["1.........5.....","1.....5.......+."],rhythm:{rim:["............x...","....x.......x..."],kick:["X...............","X......x........"],brush:["......x.......x.","..x.......x....."]},lead:"nylon",trim:.61,melody:[[[0,69],[3,72],[7,71],[11,67],[18,64],[22,66],[25,67]],[[2,69],[9,65],[12,64],[16,62],[21,64],[27,67]],[[0,72],[4,76],[7,74],[14,71],[19,69],[22,67]],[[0,65],[4,69],[8,72],[14,71],[19,68],[25,64]]]}],night:[{title:"Indigo Hop",key:"C minor",bpm:78,swing:.29,changes:[["Cm","Fm","Bb9","Eb","Ab","Dm","G7","G7"],["Fm","Bb9","Eb","Ab","Db","Fm","G7","Cm"]],comp:"keys",strings:["x........u......","..u....x....u..."],bass:["1......5....8...","1.........5...+."],rhythm:{kick:["X......x..X.....","X.....x....X...."],snare:["....X.......X...","....X.......X..x"],hat:["x.X.x.X.x.X.x.X.","x.X.x...x.X.x.x."]},lead:"keys",trim:.67,melody:[[[1,67],[6,70],[10,74],[18,72],[24,68]],[[3,65],[6,68],[13,72],[21,70],[28,67]],[[0,68],[7,72],[10,75],[16,77],[22,72],[27,68]],[[3,62],[6,65],[10,68],[18,67],[25,63]]]},{title:"Moon Ferry",key:"F-sharp minor",bpm:72,swing:.18,changes:[["Fsm","Bm","E9","A6","D6","Csm","Bm","Csm"],["D6","E6","Csm","Fsm","Bm","E9","A6","Csm"]],comp:"keys",strings:["x.....u.........","...u....x....u.."],bass:["1.....8...5.....","1........5......"],rhythm:{kick:["X....x........x.","X.....x....X...."],snare:["........X.......","........X....x.."],hat:["..x..xX...x...X.","..X...x...x...Xx"],brush:["....x.......x...","............x..."]},lead:"nylon",trim:.64,melody:[[[2,61],[5,64],[11,68],[17,66],[22,62],[28,61]],[[0,59],[6,64],[10,68],[17,69],[25,64]],[[3,66],[6,69],[10,73],[13,76],[18,75],[25,71]],[[2,62],[7,66],[11,69],[19,68],[26,64]]]},{title:"Blue Shutters",key:"A-flat major",bpm:85,swing:.38,changes:[["Ab","Cm","Fm","Eb9","Db","Bbm","Eb9","Ab"],["Bbm","Eb9","Ab","Ab9","Db","Gb","Fm","Eb9"]],comp:"keys",strings:["..x....u..2.....","x.....u.......3."],bass:["1.......5..8....","1..5......8...+."],rhythm:{kick:["X.....x.X....x..","X..x......X....."],rim:["....X.......X...","....X.......X..."],snare:["............x...","....x..........."],hat:["x.X...x.x.X...x.","x.X...X.x.X..xx."]},lead:"keys",trim:.58,melody:[[[3,72],[6,75],[12,70],[18,67],[22,70],[28,74]],[[2,72],[5,68],[10,67],[14,65],[19,67],[26,61]],[[2,65],[4,68],[11,72],[16,73],[23,70],[27,67]],[[3,61],[8,65],[14,68],[20,67],[26,63]]]}]},Wn=(i,e)=>Vn[i]+" · "+Xe[i][e].title,Xn=i=>i.strings[0].length*15/i.bpm,ke=[0,0,1,1,0],Un=[[0,1,0,3],[2,2,3,3]],Hn=i=>8*ke.length*Xn(i),Kn={kick:.28,brush:.13,rim:.112,hat:.061,snare:.203};function $n(i,e,t){const s=i.strings[0].length,n=Math.floor(e/s),a=e%s,r=n>>3,o=n%8;if(r>=ke.length)return;const h=i.changes[ke[r]],l=Nt[h[o]],c=r===ke.length-1,u=r===1||r===3,p=(n+(r===1||r===4?1:0))%2,b=a%4>=2?i.swing*15/i.bpm:0,f=i.trim*(u?.89:1)*(.97+.03*Math.sin(n*11+a*3.1)),d=.003*Math.sin(7*n+a*5),m=(S,v,M,x=0)=>t(S,f*v,M,b+x+.003+d),g=(S,v)=>{for(let M=1;M<5;M++){const x=S?5-M:M;m(i.comp,v*(x===4?1:.84),l[x],(M-1)*(i.comp==="keys"?.005:.012))}};if(c&&o===7){a===0&&(m("bass",.26,l[0]),g(!1,.14));return}if(o===7&&a>s-5)return;const w=i.bass[p][a];if(w!=="."){const S=w==="+"?Nt[h[(o+1)%8]][0]-1:l[0]+(w==="5"?7:w==="8"?12:0);m("bass",(a===0?.37:.275)*(i.rhythm.kick?1:.84),S,.008)}const y=i.strings[p][a];if(y==="x"||y==="u")g(y==="u",y==="x"?.171:.127);else if(y!=="."){const S=y==="0"?l[0]+12:l[Number(y)];m(i.comp,y==="0"?.404:.287,S,.009)}if(!u||o>=4)for(const S in i.rhythm){const v=S,M=i.rhythm[v][p][a];M!=="."&&m(v,Kn[v]*(M==="X"?1:.61),void 0,v==="snare"?.023:.004)}if(r===3&&o<4&&a===0&&y==="."&&g(!0,.086),u&&o<2||c&&o===6&&a>=s/2)return;const k=o%2*s+a,R=Un[ke[r]][o>>1];for(const[S,v]of i.melody[R]){if(k!==S)continue;const M=o>=4||ke[r]===1&&o%4>=2;let x=v;if(M){let A=1/0;for(let z=1;z<5;z++){const C=l[z]+12*Math.round((v-l[z])/12);Math.abs(v-C)<A&&(x=C,A=Math.abs(v-C))}}const T=r===3?i.lead==="nylon"?"keys":"nylon":i.lead;m(T,T==="keys"?.29:.385,x,.014+(o+a)%4*.004)}}const Yn={nylon:[1.9,-.21],keys:[2.36,.23],bass:[1.27,0],brush:[.32,.22],kick:[.39,0],rim:[.105,-.22],snare:[.25,.09],hat:[.119,-.35]},{sin:J,exp:ee,PI:Vt}=Math;function Zn(i,e){const[s,n]=Yn[e],a=i.createBuffer(2,Math.floor(24e3*s),24e3),r=a.getChannelData(0),o=a.getChannelData(1);let h=7101,l=0,c=0;for(let u=0;u<r.length;u++){const p=u/24e3,b=2*Vt*p;h=Math.imul(h,1664525)+1013904223>>>0;const f=h/2147483648-1;l+=.31*(f-l);const d=f-c;c=f;let m=0;if(e==="nylon"){const w=b*261.626+.01*J(5.36*b)+.16*(1-ee(-25*p));m=(.61*J(w)+.23*J(2.002*w)*ee(-1.8*p)+.16*J(3.006*w)*ee(-3.2*p)+.08*J(5.019*w)*ee(-5*p)+.04*J(7.04*w)*ee(-10*p))*ee(-2.97*p),m+=(.176*l+.14*J(184*b))*ee(-68*p)+.036*J(1.004*w)*ee(-1.8*p)}else if(e==="keys"){const w=b*261.626+.041*J(4.03*b),y=J(3.006*w)*ee(-3.8*p)+.07*J(7.02*w)*ee(-8*p);m=(.76*J(w+.46*y)+.124*y+.08*J(2*w))*ee(-1.92*p)*(.92+.08*J(3.84*b))}else if(e==="bass"){const w=b*73.416;m=(.76*J(w)+.24*J(w*2)*ee(-3*p)+.11*J(3*w)*ee(-7*p))*ee(-3.8*p)}else e==="kick"?m=.91*J(b*54+12*(1-ee(-45*p)))*ee(-13*p)+.12*l*ee(-110*p):e==="snare"?m=(.91*l+.16*d)*ee(-21*p)+.35*J(b*179)*ee(-32*p):e==="brush"?m=(.59*l+.23*d)*J(p*Vt/s)*ee(-4*p):e==="rim"?m=(.48*J(b*594)+.34*J(b*981)+.32*f)*ee(-71*p):m=(.42*d+.32*l)*ee(-49*p);m*=Math.min(1,p/(e==="bass"||e==="keys"?.009:.002),(s-p)*68),r[u]=m*(1-n)+(u>=859?.087*o[u-859]:0),o[u]=m*(1+n)+(u>=1267?.071*r[u-1267]:0)}return a}const Qn={sunshine:0,overcast:.1,tropical_rain:.53,monsoon_storm:1};function Jn(i,e){const t=new Map;function s(n,a,r,o){const h=Xe[n][a],l=15/h.bpm,c=new Set,u=e?i.createBiquadFilter():void 0;u&&(u.type="highshelf",u.frequency.value=1650,u.connect(r));let p=0,b=-1;function f(d,m){const g=e?Qn[e()]:0;for(g!==b&&(u&&(b<0?u.gain.setValueAtTime(-4.8*g,d):u.gain.setTargetAtTime(-4.8*g,d,.72)),b=g),p=Math.max(p,Math.ceil((d-o)/l));o+p*l<m;){const w=o+p*l;$n(h,p++,(y,k,R,S=0)=>{t.has(y)||t.set(y,Zn(i,y));const v=i.createBufferSource(),M=i.createGain();v.buffer=t.get(y),R!==void 0&&(v.playbackRate.value=2**((R-(y==="bass"?38:60))/12));const x=y==="bass"?.06:R===void 0?.31:.15;M.gain.value=k*(1-b*x),v.connect(M).connect(u??r),c.add(v),v.onended=()=>{c.delete(v),v.disconnect(),M.disconnect()},v.start(w+S)})}}return{schedule:f,get elapsed(){return Math.max(0,i.currentTime-o)},get remaining(){return Hn(h)+o-i.currentTime},dispose(){for(const d of c)d.stop();c.clear(),u==null||u.disconnect()}}}return{part:s,voice(n,a,r,o){const h=s(n,a,r,i.currentTime+.04-o);let l=0;function c(){const u=i.currentTime;h.schedule(u,u+.35),l=window.setTimeout(c,120)}return c(),{get elapsed(){return h.elapsed},get remaining(){return h.remaining},dispose(){clearTimeout(l),h.dispose()}}}}}const Ue=["Island Mix","Palm Breeze","Café Jazz","Moonlit Tide"],cs=[...Ue,"Island Hours"],ls="thirdspaces.radio.v1";function eo(i,e,t,s,n,a=Math.random){const r=n.filter(u=>!t.includes(u)),o=r.filter(u=>!s.includes(u)),h=o.length?o:r.length?r:n,l=e==="night"?3:e==="dusk"?2:1,c=h.flatMap(u=>i[u].station===l?[u,u,u,u]:[u]);return c[Math.floor(a()*c.length)]}function to(i,e,t=Math.random){const s=Xe[i].map((o,h)=>h),n=e.at(-1);e.length===s.length&&(e.length=0);const a=s.filter(o=>o!==n&&!e.includes(o)),r=a[Math.floor(t()*a.length)];return e.push(r),r}function so(i,e){var a;const t={morning:[],day:[],dusk:[],night:[]},s={channel:e?Ue.length:0,volume:50,paused:!1,last:-1,heard:[],recent:[],takes:t},n=r=>Number.isInteger(r)&&!!i[r];try{const r=JSON.parse(localStorage.getItem(ls)??"{}");Number.isInteger(r.channel)&&(e?cs:Ue)[r.channel]&&(s.channel=r.channel),Number.isFinite(r.volume)&&(s.volume=Math.round(Math.min(100,Math.max(0,r.volume)))),s.paused=r.paused===!0;for(const o of Object.keys(t)){const h=(a=r.takes)==null?void 0:a[o];Array.isArray(h)&&h.length<=Xe[o].length&&(t[o]=[...new Set(h.filter(l=>Number.isInteger(l)&&Xe[o][l]))])}n(r.last)&&(s.last=r.last,s.heard=Array.isArray(r.heard)?[...new Set(r.heard.filter(n))]:[r.last],s.recent=Array.isArray(r.recent)?r.recent.filter(n).slice(-3):[r.last])}catch{}return s}function Wt(i,e){const t=new Audio,s=i.createMediaElementSource(t),n=i.createGain();return s.connect(n).connect(e),{media:t,source:s,gain:n,index:-1,stop:0,cue:void 0,voice:void 0}}function tt(i){var e;clearTimeout(i.stop),i.media.pause(),i.cue&&i.voice&&(i.cue.offset=i.voice.elapsed),(e=i.voice)==null||e.dispose(),i.voice=void 0}function Fe(i,e,t,s=i.context.currentTime){const n=i.gain,a=n.value;if(n.cancelScheduledValues(s),n.setValueAtTime(a,s),t===4)for(let r=1;r<16;r++){const o=r*Math.PI/32,h=e?Math.hypot(a*Math.cos(o),Math.sin(o)):a*Math.cos(o);n.linearRampToValueAtTime(h,s+t*r/16)}n.linearRampToValueAtTime(e,s+t)}function ai(i,e,t,s){const n=e.map((L,j)=>j),a=so(e,!!s),r=new Set,o=()=>a.channel===Ue.length,h=new Set;let l,c,u,p,b=0,f=0,d=0,m=-1,g=0,w,y,k,R,S=!1,v=!1,M=!1,x=!1,T=0,A=0,z=0;function C(){try{localStorage.setItem(ls,JSON.stringify(a))}catch{}Z.onChange()}function q(){clearTimeout(T),clearTimeout(b),clearTimeout(f),clearTimeout(d),T=0}function O(){!c||M||v||a.paused||(c.phase!==t()||!S&&(y!=null&&y.voice)&&y.voice.remaining<=4?_(4):b=window.setTimeout(O,180))}function F(){z=performance.now(),T=window.setTimeout(()=>_(1.6),A)}function D(L=!1){if(!(M||a.paused||v||S||A)&&!(x&&(!L||r.size))){if(!k){const j=i.getContext(),E=i.getBus("music");if(!j||!E)return;k=j.createGain(),k.gain.value=a.volume/100,k.connect(E),w=[Wt(j,k),Wt(j,k)]}o()?!c||c.phase!==t()?_(y?4:.45):((y==null?void 0:y.cue)!==c||!y.voice&&y.media.paused)&&X(.45):m<0?_(.45):(x||!y||y.media.paused)&&X(.45)}}function _(L){var te;if(q(),A=0,S=x=!1,g++,o()&&s){m=-1;const I=((te=globalThis.navigator)==null?void 0:te.onLine)===!1;if(!u&&!I){if(C(),!k||a.paused||v||M)return;S=!0,Z.onChange(),p||(p=new AbortController,Nn(s.manifest,p).then(Q=>{u=Q,!M&&o()&&!a.paused&&!v&&_(L)}));return}const V=t(),H=(c==null?void 0:c.phase)===V?c:void 0,ce=I?[]:(u==null?void 0:u[V])??[],G=ce.filter(Q=>!h.has(Q.url)&&Q!==(H==null?void 0:H.track)),K=H!=null&&H.track?ce.indexOf(H.track):-1,se=G.find(Q=>ce.indexOf(Q)>K)??G[0];c={phase:V,take:se?0:to(V,a.takes[V]),offset:0,track:se},C(),X(L);return}c=void 0;const j=m<0?a.last:m,E=n.filter(I=>!r.has(I)&&I!==j&&I!==a.last&&(!a.channel||e[I].station===a.channel));if(!E.length){g++,x=!0,Z.onChange();return}m=a.channel?E.find(I=>I>j)??E[0]:eo(e,t(),a.heard,a.recent,E),x=!1,C(),X(L)}function N(){if(a.paused||v){g++,S=!1,T&&(A=Math.max(1,A-(performance.now()-z))),q();for(const L of w??[])tt(L);return}if(A){F();return}r.clear(),x=!1,D()}function X(L){var se,Q;if(!w||M||a.paused||v)return;const j=++g,E=y,te=(E==null?void 0:E.index)===m&&E.cue===c&&!E.media.ended&&!E.media.error,I=te?E:w[0]===E?w[1]:w[0],{media:V,gain:H}=I;if(clearTimeout(b),c&&(b=window.setTimeout(O,180)),clearTimeout(I.stop),S=!0,x=!1,c&&E&&I!==E&&I!==R&&(I.voice||!V.paused)){Fe(H,0,.065),Fe(E.gain,1,.065),f=window.setTimeout(()=>{j===g&&(tt(I),X(L))},72);return}function ce(){j===g&&(clearTimeout(d),y=I,R=void 0,S=!1,r.clear(),E&&E!==I&&(E.voice||!E.media.paused)&&(Fe(E.gain,0,L),E.stop=window.setTimeout(()=>tt(E),L*1e3+30)),Fe(H,1,L),!te&&!c&&(a.last=m,a.recent=[...a.recent.slice(-2),m],a.heard.includes(m)||a.heard.push(m),a.heard.length===e.length&&(a.heard=[])),C())}if(H.gain.cancelScheduledValues(0),H.gain.value=0,(se=I.voice)==null||se.dispose(),I.voice=void 0,c&&!c.track){V.onended=V.ontimeupdate=V.onerror=null,V.pause(),I.index=-1,I.cue=c,l??(l=Jn(H.context,s==null?void 0:s.weather)),I.voice=l.voice(c.phase,c.take,H,c.offset),ce();return}!te&&(R!==I||I.index!==m||I.cue!==c||V.error||V.ended)&&(R=I,V.pause(),V.src=((Q=c==null?void 0:c.track)==null?void 0:Q.url)??e[m].url,I.index=m,I.cue=c),V.loop=!!c&&u[c.phase].filter(oe=>!h.has(oe.url)).length===1,Z.onChange();const G=()=>{if(j===g){if(S=!1,R=void 0,c!=null&&c.track){V.pause(),h.add(c.track.url),_(L);return}r.add(m),_(.4)}};c&&(d=window.setTimeout(G,5200)),V.onerror=G;let K=!1;V.ontimeupdate=()=>{const oe=V.duration-V.currentTime;if(!(j!==g||S||K||V.paused||!(oe>0))){if(c){!V.loop&&V.duration>5&&oe<=4&&_(4);return}oe>2.4||(K=!0,Fe(H,0,oe))}},V.onended=()=>{if(!(j!==g||S)){if(c){_(.45);return}g++,A=7e3,F(),Z.onChange()}},V.play().then(ce,oe=>{j===g&&(!c&&oe.name==="NotAllowedError"?(S=!1,x=!0,Z.onChange()):G())})}const Z={onChange:()=>{},unlock:D,get channel(){return a.channel},get volume(){return a.volume},get paused(){return a.paused},get needsPlay(){return a.paused||x},get title(){var L,j;return o()?c?((L=c.track)==null?void 0:L.title)??Wn(c.phase,c.take):"":((j=e[m<0?a.last:m])==null?void 0:j.title)??""},get status(){return a.paused?"Paused":x?"Audio unavailable":A?"Island sounds":S?"Tuning in…":y?a.volume===0?"Muted":"On air":"Ready"},setVolume(L){Number.isFinite(L)&&(a.volume=Math.round(Math.min(100,Math.max(0,L))),k&&k.gain.setTargetAtTime(a.volume/100,k.context.currentTime,.022),C())},channelStep(L){const j=s?cs.length:Ue.length;a.channel=(a.channel+(L<0?-1:1)+j)%j,Z.next()},next(){r.clear(),h.clear(),_(o()?4:.65)},toggle(){a.paused=x?!1:!a.paused,N(),C()},suspend(L){v!==L&&(v=L,N())},dispose(){M=!0,g++,p==null||p.abort(),q();for(const L of w??[])tt(L),L.media.onended=L.media.ontimeupdate=L.media.onerror=null,L.media.removeAttribute("src"),L.media.load(),L.source.disconnect(),L.gain.disconnect();k==null||k.disconnect()}};return Z}const He={walk:{period:.96,pace:1.68,stand:.125,lean:.024,lift:.78},run:{period:.73,pace:3.6,stand:.081,lean:.072,lift:1.31},sprint:{period:.54,pace:7.35,stand:.056,lean:.11,lift:1.75}},ye=i=>Object.hasOwn(He,i);function ft(i,e){const t=e.findIndex(u=>u[0]>=i);if(t===0)return e[0][1];const[s,n,a]=e[t-1],[r,o,h]=e[t],l=r-s,c=(i-s)/l;return n+(o-n)*c*c*(3-2*c)+l*c*(1-c)*((1-c)*a-c*h)}function no(i,e,t,s,n){const{period:a,pace:r,stand:o,lean:h,lift:l}=He[i],c=a*r,u=o*c,p=i==="walk"?.26:i==="run"?.49:.65,b=.25,f=b+o,d=.21+o,m=u+c*.018,g=[[0,0,c],[o,u,c],[o+.045,m,0],[d,m*.84,-.78],[.5,0,-1.64],[1-d,-m*.84,-.78],[1-o-.045,-m,0],[1-o,-u,c],[1,0,c]],w=[[0,p,0],[o,.16,0],[o+.085,.47,3],[.4,l,0],[.64,l*.62,-2.1],[1-o-.035,.115,0],[1-o,.135,1.22],[1,p,0]],y=[[0,0,0],[o*.55,.02,.4],[o,.3,2.5],[o+.12,.55,0],[.49,.29,-1.7],[.67,-.04,-.7],[1-o-.02,-.21,0],[1-o*.5,0,0],[1,0,0]];return k=>{const R=(k/(Math.PI*2)+1-f)%1,S=ft(R,w),v=S+n,M=t*Math.sin(v),x=e+t*Math.cos(v),T=Math.asin(ft(R,g)/Math.hypot(M,x))-Math.atan2(M,x)-s;return[T-h,S,ft(R,y)-T-S]}}function Ee(i,e){const t=i.getObjectByName(e),s=t.getWorldQuaternion(new Y),n=t.parent.getWorldQuaternion(new Y).invert(),a=new Y,r=new ze(0,0,0,"YXZ");return{bone:t,local(o){return a.copy(n).multiply(o).multiply(s)},rotation(o=0,h=0,l=0){return a.setFromEuler(r.set(o,h,l)).premultiply(n).multiply(s)}}}function oo(i,e){const t=e.name==="sit";for(const s of[-1,1]){const n=s===1?"L":"R",a=t?.71:e.name==="sprint"?.52:.625,r=new Y().setFromAxisAngle(new W(0,0,1),-s*a);for(const o of["upperArm","lowerArm"]){const h=i.getObjectByName(o+n),l=e.tracks.find(d=>d.name===h.uuid+".quaternion");if(!l)continue;const c=h.getWorldQuaternion(new Y),u=c.clone().invert().multiply(r).multiply(c),p=h.parent.getWorldQuaternion(new Y),b=p.clone().invert().multiply(r.clone().invert()).multiply(p),f=new Y;for(let d=0;d<l.values.length;d+=4)f.fromArray(l.values,d).multiply(u),o==="lowerArm"&&f.premultiply(b),f.normalize().toArray(l.values,d)}}}function io(i){const e=Ee(i,"shoulderR"),t=Ee(i,"upperArmR"),s=Ee(i,"lowerArmR"),n=new Y,a=new Y,r=new Y,o=i.getObjectByName("CoveGuest"),h=new W(-Math.cos(35*Math.PI/180),-Math.sin(35*Math.PI/180),0),l=new Y().setFromUnitVectors(h,new W(-.9,.4,.17).normalize()),c=new Y().setFromAxisAngle(new W(0,0,1),.38).multiply(l),u=l.clone().invert(),p=new Y,b=new W,f=o&&i.getObjectByName("handR")?Ee(i,"handR"):void 0,d=new Y,m=new Y,g=new W(0,0,1),w=new W,y=new W,k=new W;let R=!1;return{restore(){R&&(e.bone.quaternion.copy(n),t.bone.quaternion.copy(a),s.bone.quaternion.copy(r),f&&f.bone.quaternion.copy(d),R=!1)},apply(S){n.copy(e.bone.quaternion),a.copy(t.bone.quaternion),r.copy(s.bone.quaternion);const v=P.smoothstep(S,0,.3)*P.smoothstep(1.6-S,0,.32);if(e.bone.quaternion.slerp(e.rotation(0,0,-.38),v),o){if(b.set(-.58+.13*Math.sin(15*S),.79,.22).normalize(),p.setFromUnitVectors(h,b),f){d.copy(f.bone.quaternion),w.crossVectors(g,h).applyQuaternion(p),y.copy(g).projectOnPlane(b).normalize();const M=Math.atan2(k.crossVectors(w,y).dot(b),w.dot(y));p.premultiply(m.setFromAxisAngle(b,M*.65)),f.bone.quaternion.slerp(f.local(m.setFromAxisAngle(h,M*.35)),v)}p.premultiply(u),t.bone.quaternion.slerp(t.local(c),v),s.bone.quaternion.slerp(s.local(p),v)}else t.bone.quaternion.slerp(t.rotation(-.16,.1,-1.84),v),s.bone.quaternion.slerp(s.rotation(-.08,0,-.72-.37*Math.sin(15*S)),v);R=!0}}}function ut(i,e){const t=new wt(i);t.clipAction(e).play();const s=new W,n=new W,a=new W,r=new Y,o=new Y,h=new ze;for(const l of[-1,1]){const c=l===1?"L":"R",u=i.getObjectByName("upperArm"+c),p=i.getObjectByName("hand"+c),b=i.getObjectByName("lowerLeg"+c),f=e.tracks.find(g=>g.name===b.uuid+".quaternion");if(f)for(let g=0;g<f.values.length;g+=4)h.setFromQuaternion(r.fromArray(f.values,g)),!(h.x>=0)&&(h.x=0,r.setFromEuler(h).toArray(f.values,g));const d=e.tracks.find(g=>g.name===u.uuid+".quaternion");if(!d)continue;const m=d.values.slice();d.times.forEach((g,w)=>{t.setTime(g),p.getWorldPosition(n),!(n.x*l>=.055)&&(u.getWorldPosition(a),s.subVectors(n,a).normalize(),n.x=.055*l,n.sub(a).normalize(),r.setFromUnitVectors(s,n),u.parent.getWorldQuaternion(o),r.multiply(o).premultiply(o.invert()).multiply(u.quaternion).normalize().toArray(m,4*w))}),d.values.set(m)}t.stopAllAction(),t.uncacheRoot(i),i.updateMatrixWorld(!0)}function ao(i){const e=i.getObjectByName("hips"),t=["L","R"].map(l=>["upperLeg","lowerLeg","foot"].map(c=>i.getObjectByName(c+l))),s=t.flat(),n=s.map(l=>l.quaternion.clone()),a=new W,r=()=>Math.min(...t.map(([,,l])=>l.getWorldPosition(a).y));let o=!1,h=0;return{restore(){o&&(s.forEach((l,c)=>l.quaternion.copy(n[c])),e.position.y=h,o=!1)},apply(l){if(l<.001)return;h=e.position.y,o=!0;const c=r();s.forEach((u,p)=>{n[p].copy(u.quaternion),u.rotateX(p%3===1?2*l:-l)}),e.position.y+=c-r()}}}function dt(i,e,t,s=!1){const n={idle:5.2,walk:.96,run:.73,receive:2.34,jump:.76,sit:3.6,lounge:4,sprint:.54,crouch:2.2,crouchWalk:1.02}[e],a=Array.from({length:41},(f,d)=>n*d/40),r=[];function o(f,d){const{bone:m,rotation:g}=Ee(i,f),w=a.flatMap(y=>g(...d(y*2*Math.PI/n)).toArray());r.push(new Vs(m.uuid+".quaternion",a,w))}const h=e==="lounge",l=e.startsWith("crouch"),c=e==="crouch",u=l&&!!i.getObjectByName("CoveGuest"),p=!!i.getObjectByName("pelvis");if(e==="idle"){o("hips",()=>[.048,.026]),o("spine",f=>[.024+.013*Math.sin(2*f),-.03,.026+.016*Math.sin(f)]),o("chest",f=>[-.045+.019*Math.sin(2*f-.4),.04*Math.sin(f),-.018]),o("head",f=>[-.087-.018*Math.sin(2*f-.65),-.053+.08*Math.sin(f-.4),-.028*Math.cos(f)]);for(const f of[-1,1]){const d=f===1?"L":"R";o("upperLeg"+d,()=>[-.137-.057*f,.255*f,.067*f]),o("lowerLeg"+d,()=>[.153+.063*f]),o("foot"+d,()=>[-.064-.006*f,0,-.067*f]),o("shoulder"+d,m=>[0,0,f*(.026*Math.sin(2*m)-.031)]),o("upperArm"+d,m=>[.197+.059*f+.043*Math.sin(m+.5*f),-.09*f,f*(.119+.014*Math.cos(m))]),o("lowerArm"+d,m=>[-.346-.02*f+.054*Math.sin(m-.54),0,-.142*f]),o("hand"+d,m=>[.067+.04*Math.sin(m-.96),.19*f,-.122*f])}}else if(s&&ye(e)){const f=e==="walk",d=e==="sprint",m=He[e].lean,g=f?.33:d?.81:.56;o("hips",w=>[m,-.063*Math.sin(w),.013*Math.cos(w)]),o("spine",w=>[.013*Math.cos(2*w),.053*Math.sin(w),-.014*Math.cos(w)]),o("chest",w=>[m,.12*Math.sin(w-.12)]),o("head",w=>[-m-.034,-.078*Math.sin(w-.19)]);for(const w of[-1,1]){const y=w===1?"L":"R",k=x=>i.getObjectByName(x+y).getWorldPosition(new W),R=k("lowerLeg").sub(k("upperLeg")),S=k("foot").sub(k("lowerLeg")),v=x=>Math.atan2(-x.z,-x.y),M=no(e,R.length(),S.length(),v(R),v(S)-v(R));for(const[x,T]of["upperLeg","lowerLeg","foot"].entries())o(T+y,A=>[M(w===1?A:A+Math.PI)[x]]);o("shoulder"+y,x=>[0,.04*Math.sin(x),-.018*w*Math.cos(2*x)]),o("upperArm"+y,x=>[(f?.117:.26)+g*w*Math.sin(x-.12),0,.065*w]),o("lowerArm"+y,x=>[(f?-.35:d?-1.1:-.85)+.145*w*Math.sin(x-.56),0,-.091*w]),o("hand"+y,x=>[.07-.082*w*Math.sin(x-.85),.21*w,-.08*w])}}else if(p&&(e==="walk"||e==="run")){const f=e==="run",d=f?[-.63,-.72,-.52,-.36,-.19,.12,.26,-.18]:[-.38,-.475,-.406,-.3,-.17,.018,.195,-.045],m=f?[.91,.52,.241,.39,.51,.48,.69,1.18]:[.545,.31,.128,.235,.287,.208,.19,.546],g=f?[.245,.016,-.082,0,.055,.33,.67,.61]:[.125,-.032,-.113,0,0,.042,.24,.305],w=(k,R)=>{const S=R*4/Math.PI,v=Math.floor(S),M=S-v,x=k[(v+7)%8],T=k[v%8],A=k[(v+1)%8],z=k[(v+2)%8];return T+(A-T)*M*M*(3-2*M)+.5*M*(1-M)*((1-M)*(A-x)-M*(z-T))},y=f?.072:.024;o("hips",k=>[y,-.082*Math.sin(k),.018*Math.cos(k)]),o("spine",k=>[.013*Math.cos(2*k),.058*Math.sin(k),-.014*Math.cos(k)]),o("chest",k=>[f?.064:.025,.12*Math.sin(k-.12)]),o("head",k=>[-y-.034,-.078*Math.sin(k-.19)]);for(const k of[-1,1]){const R=k===1?"L":"R",S=(v,M)=>w(v,k===1?M:M+Math.PI);o("upperLeg"+R,v=>[S(d,v)-y]),o("lowerLeg"+R,v=>[S(m,v)]),o("foot"+R,v=>[S(g,v)-S(d,v)-S(m,v)]),o("shoulder"+R,v=>[0,.04*Math.sin(v),-.018*k*Math.cos(2*v)]),o("upperArm"+R,v=>[(f?.26:.117)+(f?.52:.318)*k*Math.sin(v-.12),0,.065*k]),o("lowerArm"+R,v=>[(f?-.85:-.35)+.145*k*Math.sin(v-.56),0,-.091*k]),o("hand"+R,v=>[.07-.082*k*Math.sin(v-.85),.21*k,-.08*k])}}else if(e==="walk"){o("hips",f=>[.03,-.067*Math.sin(f),.019*Math.cos(f)]),o("chest",f=>[.04,.118*Math.sin(f)]),o("head",f=>[-.06,-.036*Math.sin(f)]);for(const f of[-1,1]){const d=f===1?"L":"R";o("upperArm"+d,y=>[.143+.29*f*Math.sin(y-.14),0,f*.036]),o("lowerArm"+d,y=>[-.31+.13*f*Math.sin(y)]);const m=y=>((1+f*Math.cos(y+.37))*.5)**4,g=y=>-.122-.405*f*Math.sin(y)-.146*m(y),w=y=>.173+.47*m(y)+.049*f*Math.sin(y-.42);o("upperLeg"+d,y=>[g(y)]),o("lowerLeg"+d,y=>[w(y)]),o("foot"+d,y=>[-.03-g(y)-w(y)+.205*m(y)-.078*f*Math.sin(y)])}}else if(e==="jump"){const f=d=>Math.sin(d/2)**2;o("chest",d=>[.08+.18*f(d)]);for(const d of[-1,1]){const m=d===1?"L":"R";o("shoulder"+m,g=>[0,0,d*.12*f(g)]),o("upperArm"+m,g=>[.08-.18*f(g),.08*d*f(g),d*(.035+.88*f(g))]),o("lowerArm"+m,g=>[-.26-.47*f(g),0,-d*.58*f(g)]),o("upperLeg"+m,g=>[-.09-(.78+.26*d)*f(g)]),o("lowerLeg"+m,g=>[.21+1.03*f(g)]),o("foot"+m,g=>[-.12+.32*f(g)])}}else if(e==="receive"){const f=d=>Math.sin(d/2)**2;o("chest",d=>[.18*f(d)]);for(const d of["L","R"])o("upperArm"+d,m=>[-.4-.66*f(m)]),o("lowerArm"+d,m=>[-.38-.51*f(m)])}else if(h||e==="sit"){const f=!!i.getObjectByName("pelvis");f&&o("spine",d=>[.025+.014*Math.sin(d)]),o("chest",d=>[(h?.1:-.06)+.023*Math.cos(d)]),o("head",d=>[h?.28:.045,.08*Math.sin(d)]);for(const d of["L","R"])o("upperLeg"+d,()=>[h?-.73:-1.48]),o("lowerLeg"+d,()=>[h?.2:1.48]),o("upperArm"+d,()=>[h?-.18:f?-.22:-.24,0,(d==="L"?-1:1)*(h?.05:.12)]),o("lowerArm"+d,m=>[h?-.31:f?-.52+.018*Math.cos(m):-.96,0,f&&!h?d==="L"?-.23:.23:0])}else{const f=d=>c?0:Math.sin(d);o("hips",d=>[l?.14:.09,-.07*f(d)]),o("chest",d=>[u?.63:l?.52:.14,.18*f(d)]),o("head",()=>[l?-.32:-.18]);for(const d of[-1,1]){const m=d===1?"L":"R";o("upperArm"+m,g=>[l?-.79+.31*d*f(g):.14+.91*d*f(g),0,l?d*.07:-d*.22]),o("lowerArm"+m,g=>[l?-.47:-1.15+.26*d*f(g)]),o("upperLeg"+m,g=>[u?-1.42-.14*d*f(g):l?-1.22-.32*d*f(g):-.34-.95*d*f(g)]),o("lowerLeg"+m,g=>[l?2.05+(c?0:.23*d*Math.cos(g)):.29+1.19*Math.max(0,d*Math.cos(g))]),o("foot"+m,g=>[l?-.94:.11+.34*d*f(g)])}}const b=new js(e,n,r);return(l||e==="sprint"||e==="run"||e==="walk"||e==="idle")&&hs(i,b,t,s),b}function hs(i,e,t,s=!1){const n=i.getObjectByProperty("isSkinnedMesh",!0),a=n.geometry.attributes.position,r=[];for(let p=0;p<a.count;p++)a.getY(p)<.09&&r.push(p);const o=new wt(i),h=new W;o.clipAction(e).play();const l=s&&ye(e.name)?80:32,c=Array.from({length:l+1},(p,b)=>e.duration*b/l),u=c.flatMap((p,b)=>{o.setTime(p),i.updateMatrixWorld(!0);let f=1/0;for(const g of r)f=Math.min(f,n.getVertexPosition(g,h).y);const d=e.name==="sprint"?.055:e.name==="run"?.025:0,m=s&&ye(e.name)?-(.25+He[e.name].stand)*Math.PI*2:e.name==="run"?Math.PI/2:0;return[0,t-f+d*Math.sin(2*Math.PI*b/l+m)**2,0]});o.stopAllAction(),o.uncacheRoot(i),i.updateMatrixWorld(!0),e.tracks.push(new Ns(i.getObjectByName("hips").uuid+".position",c,u))}const ro={standingHeight:1.6},{height:co,crouchHeight:lo,radius:Xt}=un,fs=i=>new dn.Capsule(i/2-Xt,Xt);fs(co);fs(lo);function ho(i){const e=i.getObjectByProperty("isSkinnedMesh",!0),{position:t,skinIndex:s,skinWeight:n}=e.geometry.attributes,{bones:a}=e.skeleton,r=i.getObjectByName("hips").position.y/.266,o=.7,h=1.175,l=o+(.48-.266)*(h-o)/.303,c=m=>a[n.getX(m)>.5?s.getX(m):s.getY(m)].name;let u=0;for(let m=0;m<t.count;m++)c(m)==="head"&&(u=Math.max(u,t.getY(m)/r));const p=(ro.standingHeight-h)/(u-.569),b=new W;function f(m,g){const{x:w,y,z:k}=m.divideScalar(r);if(g==="head")return m.set(p*w,h+(y-.569)*p,p*k);const S=/Arm|hand/.test(g)?l+(y-.48)*2.42:y>=.266?o+(y-.266)*(h-o)/.303:y<=.09?(y-.001)*1.56:.089*1.56+(y-.09)*(o-.089*1.56)/.176;return m.set(1.36*w,S,1.39*k)}for(let m=0;m<t.count;m++){const g=a[s.getY(m)];if(g.name.startsWith("lowerLeg")&&t.getY(m)>r*.127){const w=a.findIndex(k=>k.name==="upperLeg"+g.name.slice(-1)),y=P.smoothstep(t.getY(m)/r,.127,.157);s.setX(m,w),n.setXY(m,y,1-y)}f(b.fromBufferAttribute(t,m),c(m)),t.setXYZ(m,b.x,b.y,b.z)}t.needsUpdate=!0;const d=a.map(m=>f(m.getWorldPosition(new W),m.name));for(const[m,g]of a.entries())g.position.copy(g.parent.worldToLocal(d[m])),g.updateWorldMatrix(!1,!1);return i.updateMatrixWorld(!0),i.traverse(m=>{m instanceof ns&&(m.skeleton.calculateInverses(),m.geometry.computeBoundingSphere(),m.geometry.computeBoundingBox())}),o}function fo(i){const e=new fe(0),t=new fe(0),s=[],n=new rt({vertexColors:!0,roughness:.78});i.traverse(f=>{f instanceof ns&&(f.material=n,f.visible=f.name!=="Distance",f.castShadow=f.receiveShadow=!0,f.boundingSphere=new os(new W(0,.8,0),1.42),s.push(f))});const a=s.find(f=>f.name!=="Distance"),r=a.geometry,o=r.index,h=s.find(f=>f.name==="Distance").geometry.index;a.onBeforeShadow=()=>{r.index=h},a.onAfterShadow=()=>{r.index=o};const l=r.attributes.position,c=r.attributes.uv;let u=0,p=2;for(let f=0;f<l.count;f++)c.getX(f)===1&&(u=Math.max(u,l.getY(f)),p=Math.min(p,l.getY(f)));n.onBeforeCompile=f=>{Object.assign(f.uniforms,{blink:e,grin:t,eyeHeight:{value:(u+p)/2}}),f.vertexShader=`uniform float blink,grin,eyeHeight; varying float gloss;
`+f.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      gloss=uv.y;
      if(uv.x==1.)transformed.y=mix(position.y,eyeHeight+.33*position.x*position.x-.008,blink*.965);
      if(uv.x==2.)transformed.y+=grin*(abs(position.x)*.23-.004);
    `),f.fragmentShader=`varying float gloss;
`+f.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if(gloss>.5)roughnessFactor=.28;`).replace("#include <opaque_fragment>",`
        outgoingLight+=diffuseColor.rgb*vec3(.22,.17,.14);
        if(gloss>1.5)outgoingLight+=vec3(1.4);
        #include <opaque_fragment>`)};let b=!1;return{update(f,d,m=0){e.value=1-P.smoothstep(Math.abs(f%4.3-3.8),.025,.103),t.value=d?1:0,b=m>(b?6:7);for(const g of s)g.visible=g.name==="Distance"===b,g.castShadow=g.visible&&m<12}}}function uo(i){i.customProgramCacheKey=()=>"pocket-pier-surface-1",i.onBeforeCompile=e=>{e.vertexShader=`varying vec2 pierSurface;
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
      `)}}function po(i){const e=i.getObjectByProperty("isSkinnedMesh",!0);e.castShadow=e.receiveShadow=!0;const t=e.material;e.userData.pierSurface&&uo(t),e.boundingSphere=new os(new W(0,.78,0),1.34);const{Blink:s,Smile:n}=e.morphTargetDictionary,a=e.morphTargetInfluences;return{update(r,o){a[s]=1-P.smoothstep(Math.abs(r%4.3-3.8),.025,.103),a[n]=o?1:0}}}function ri(i,e,t,s=!1){const n=i.scene,a=new ss,r=!!n.getObjectByName("CoveGuest"),o=r?n.getObjectByName("hips").position.y:ho(n),h=r?po(n):fo(n),l=io(n),c=Bt(n),u=new wt(n),p=new Map;function b(x,T){r&&!["swim","fastSwim","treadWater","glide","dive","rise"].includes(x)&&oo(n,T),p.set(x,u.clipAction(T))}for(const x of["idle","walk","run","jump"]){if(!e&&(x==="jump"||x==="run"))continue;if(r&&(x==="walk"||x==="jump"||(x==="run"||x==="idle")&&n.getObjectByName("pelvis"))){b(x,dt(n,x,o,s));continue}const A=i.animations.find(z=>z.name===x).clone();A.tracks=A.tracks.filter(z=>z.name.endsWith(".quaternion"));for(const z of A.tracks)z.name=n.getObjectByName(z.name.split(".")[0]).uuid+".quaternion";x!=="jump"&&hs(n,A,o),b(x,A)}for(const x of["sit","lounge","sprint","crouch","crouchWalk"])!e&&x!=="sit"||b(x,dt(n,x,o,s));if((!e||r)&&b("receive",dt(n,"receive",o)),e){const x=Bt(e.scene);for(const T of["swim","treadWater","dive","glide","rise"]){const A=e.animations.find(C=>C.name.toLowerCase()===T.toLowerCase()),z=cn(x,c,A,T);if(z.tracks=z.tracks.filter(C=>!C.name.endsWith(".position")),s&&T==="treadWater"&&ut(n,z),b(T,z),T==="swim"){const C=z.clone();C.name="fastSwim";for(const[q,O]of["L","R"].entries())for(const[F,D,_]of[["upperLeg","x",.32],["lowerLeg","x",.21],["upperArm","z",.22]]){const N=C.tracks.find(j=>j.name===n.getObjectByName(F+O).uuid+".quaternion");if(!N)continue;const X=new Y,Z=new Y,L=new W;L[D]=1,N.times.forEach((j,E)=>{const te=2*Math.PI*j/C.duration;X.fromArray(N.values,E*4).multiply(Z.setFromAxisAngle(L,_*Math.sin((F==="upperArm"?1:3)*te+q*Math.PI))).normalize().toArray(N.values,E*4)})}s&&(ut(n,z),ut(n,C)),b("fastSwim",C)}}}const f=p.get("jump");f&&(f.setLoop(Ws,1).clampWhenFinished=!0);let d,m=0,g=2,w=!1;const y=new Map,k=s?ao(n):void 0;let R=0,S=0,v=1;function M(x,T,A,z){const C=ye(T),q=T==="swim"||T==="fastSwim";if(x!==d){y.clear();for(const X of p.values())X.isScheduled()&&y.set(X,X.getEffectiveWeight());const D=(d==null?void 0:d.getClip().name)??"",_=C&&ye(D)||q&&(D==="swim"||D==="fastSwim"),N=_&&d?d.time/d.getClip().duration:0;x.reset().play(),x.time=N*x.getClip().duration,R=0,S=d?_?.13:/swim|water|dive|glide|rise/i.test(T+D)?.31:T==="jump"?.075:.16:0,D==="jump"&&(C||T==="idle")&&(v=0),d=x}const O=C?A/He[T].pace:T==="crouchWalk"?A/1.44:q?P.clamp(A/2.75,.65,1.64):1;x.timeScale=O;const F=S?P.smoothstep(R+=z,0,S):1;x.setEffectiveWeight(P.lerp(y.get(x)??0,1,F));for(const[D,_]of y)if(D!==x){if(F===1){D.stop();continue}(C&&ye(D.getClip().name)||q&&/swim/i.test(D.getClip().name))&&(D.timeScale=O*D.getClip().duration/x.getClip().duration),D.setEffectiveWeight(_*(1-F))}F===1&&y.clear()}return n.rotation.y=Math.PI,n.position.y=-o,a.add(n),{root:a,hip:o,get waving(){return g>=0&&g<1.6},get footfall(){return w},wave(x=0){(!s||!this.waving)&&(g=-x)},stopWave(){g=2,l.restore()},move(x,T,A,z=0){const C=p.get(x);if(s)M(C,x,T,A);else if(d!==C){for(const D of p.values())D!==d&&D.isScheduled()&&D.stop();if(C.reset().setEffectiveWeight(1).play(),d){const D=/^(walk|run|sprint)$/;(D.test(x)&&D.test(d.getClip().name)||/swim/i.test(x)&&/swim/i.test(d.getClip().name))&&(C.time=d.time/d.getClip().duration*C.getClip().duration),d.crossFadeTo(C,x==="jump"?.1:x==="walk"?.22:.16,!1)}d=C}s||(C.timeScale=x==="fastSwim"?1.56:x==="walk"?P.clamp(T/1.68,.66,1.22):x==="run"?P.clamp(T/3.6,.85,1.35):1),g+=A,l.restore(),k==null||k.restore();const q=C.getClip().duration,O=C.time/q;u.update(A),k&&(v+=A,x==="jump"&&C.time<.112&&k.apply(.18*Math.sin(Math.PI*C.time/.112)**2),(ye(x)||x==="idle")&&v<.22&&k.apply(.22*P.smoothstep(v,0,.052)*(1-P.smoothstep(v,.052,.22))));const F=C.time/q;w=(x==="walk"||x==="run"||x==="sprint"||x==="crouchWalk")&&Math.floor(O*2+.5)!==Math.floor((F<O?F+1:F)*2+.5),this.waving&&l.apply(g),h.update(m+=A,this.waving||x==="lounge",z)},dispose(){u.stopAllAction(),u.uncacheRoot(n),fn.deepDispose(a)}}}const mo=["master","sfx","music","ambient"],go=["uiClick","uiConfirm","footstep","jump","splash","golfHit","paddleHit","puckHit","ringPickup","fishBite","victory","shellCollect"],vo="island-resort-3d:audio-settings",Ut=Object.freeze({master:.85,sfx:.9,music:.6,ambient:.65,muted:!1});function ie(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function pt(i){return i==="master"||i==="sfx"||i==="music"||i==="ambient"}function yo(){if(typeof window>"u"||typeof document>"u")return null;try{if(typeof localStorage<"u"&&localStorage)return localStorage}catch{}return null}function xo(i){if(!i||typeof i!="object")return!1;const e=i;return typeof e.addEventListener=="function"&&typeof e.removeEventListener=="function"}function wo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}function De(i){try{i.disconnect()}catch{}}function Ht(i){try{i.stop()}catch{}}class bo{constructor(e={}){B(this,"storageKey");B(this,"storage");B(this,"contextFactory");B(this,"autoUnlock");B(this,"gestureTarget");B(this,"settings");B(this,"ctx",null);B(this,"buses",null);B(this,"noiseBuffer",null);B(this,"noiseCursor",0);B(this,"stepCursor",0);B(this,"voices",[]);B(this,"gestureHandler",null);B(this,"nativeUnavailable",!1);B(this,"disposed",!1);this.storageKey=e.storageKey??vo,this.storage=e.storage!==void 0?e.storage:yo(),this.contextFactory=e.contextFactory,this.autoUnlock=e.autoUnlock!==!1,e.gestureTarget!==void 0?this.gestureTarget=e.gestureTarget:typeof window<"u"&&xo(window)?this.gestureTarget=window:this.gestureTarget=null,this.settings=this.loadSettings(e.settings),this.autoUnlock&&this.installGestureListeners()}unlock(){if(this.disposed)return!1;const e=this.ensureContext();return e?(this.resumeContext(e),this.removeGestureListeners(),!0):!1}ensureContext(){if(this.disposed)return null;if(this.ctx&&this.ctx.state!=="closed")return this.ctx;if(!this.contextFactory&&this.nativeUnavailable)return null;let e=null;if(this.contextFactory)try{e=this.contextFactory()}catch{e=null}else e=wo(),e||(this.nativeUnavailable=!0);if(!e)return null;try{this.buildBuses(e)}catch{try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return null}return this.ctx=e,this.removeGestureListeners(),e}getContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getContextState(){return this.ctx?this.ctx.state:this.disposed||!this.contextFactory&&this.nativeUnavailable?"unavailable":"uninitialized"}isReady(){return this.ctx!==null&&this.ctx.state!=="closed"}getBus(e){return!this.buses||!pt(e)?null:this.buses[e]}dispose(){if(this.disposed)return;this.disposed=!0,this.removeGestureListeners();for(const t of this.voices){for(const s of t.sources)Ht(s);for(const s of t.nodes)De(s)}if(this.voices=[],this.buses){for(const t of mo)De(this.buses[t]);this.buses=null}const e=this.ctx;if(this.ctx=null,this.noiseBuffer=null,e&&e.state!=="closed")try{const t=e.close();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}setVolume(e,t){return pt(e)?(this.settings[e]=ie(t,this.settings[e]),this.applyGain(e),this.persistSettings(),this.settings[e]):0}getVolume(e){return pt(e)?this.settings[e]:0}setMasterVolume(e){return this.setVolume("master",e)}setSfxVolume(e){return this.setVolume("sfx",e)}setMusicVolume(e){return this.setVolume("music",e)}setAmbientVolume(e){return this.setVolume("ambient",e)}setMuted(e){const t=!!e;this.settings.muted!==t&&(this.settings.muted=t,this.applyGain("master"),this.persistSettings())}toggleMuted(){return this.setMuted(!this.settings.muted),this.settings.muted}isMuted(){return this.settings.muted}getSettings(){return{...this.settings}}playSfx(e,t={}){if(this.disposed||!this.ctx||!this.buses||!go.includes(e)||this.ctx.state==="closed")return!1;this.pruneVoices();const s=ie(t.velocity??1,1),n=Math.max(0,Number.isFinite(t.delay)?t.delay??0:0),a=this.ctx.currentTime+.002+n;return this.renderSfx(e,t.surface,s,a,t.speed),!0}uiClick(){return this.playSfx("uiClick")}uiConfirm(){return this.playSfx("uiConfirm")}footstep(e="sand",t=1,s){return this.playSfx("footstep",{surface:e,velocity:t,speed:s})}jump(){return this.playSfx("jump")}splash(e=1){return this.playSfx("splash",{velocity:e})}golfHit(){return this.playSfx("golfHit")}paddleHit(){return this.playSfx("paddleHit")}puckHit(){return this.playSfx("puckHit")}ringPickup(){return this.playSfx("ringPickup")}fishBite(){return this.playSfx("fishBite")}victory(){return this.playSfx("victory")}shellCollect(){return this.playSfx("shellCollect")}loadSettings(e){const t={...Ut},s=this.readStoredSettings();return s&&(s.master!==void 0&&(t.master=ie(s.master,t.master)),s.sfx!==void 0&&(t.sfx=ie(s.sfx,t.sfx)),s.music!==void 0&&(t.music=ie(s.music,t.music)),s.ambient!==void 0&&(t.ambient=ie(s.ambient,t.ambient)),typeof s.muted=="boolean"&&(t.muted=s.muted)),e&&(e.master!==void 0&&(t.master=ie(e.master,t.master)),e.sfx!==void 0&&(t.sfx=ie(e.sfx,t.sfx)),e.music!==void 0&&(t.music=ie(e.music,t.music)),e.ambient!==void 0&&(t.ambient=ie(e.ambient,t.ambient)),typeof e.muted=="boolean"&&(t.muted=e.muted)),t}readStoredSettings(){if(!this.storage)return null;let e=null;try{e=this.storage.getItem(this.storageKey)}catch{return null}if(!e)return null;try{const t=JSON.parse(e);if(!t||typeof t!="object")return null;const s=t,n={};for(const a of["master","sfx","music","ambient"]){const r=s[a];typeof r=="number"&&Number.isFinite(r)&&(n[a]=ie(r,Ut[a]))}return typeof s.muted=="boolean"&&(n.muted=s.muted),n}catch{return null}}persistSettings(){if(this.storage)try{this.storage.setItem(this.storageKey,JSON.stringify(this.settings))}catch{}}installGestureListeners(){const e=this.gestureTarget;if(!e||this.gestureHandler||this.disposed)return;const t=()=>{this.unlock()&&this.removeGestureListeners()};this.gestureHandler=t;try{e.addEventListener("pointerdown",t,{passive:!0}),e.addEventListener("keydown",t,{passive:!0}),e.addEventListener("touchstart",t,{passive:!0})}catch{this.gestureHandler=null}}removeGestureListeners(){const e=this.gestureTarget,t=this.gestureHandler;if(!(!e||!t)){this.gestureHandler=null;try{e.removeEventListener("pointerdown",t),e.removeEventListener("keydown",t),e.removeEventListener("touchstart",t)}catch{}}}resumeContext(e){if(!(e.state!=="suspended"||typeof e.resume!="function"))try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}effectiveMaster(){return this.settings.muted?0:this.settings.master}buildBuses(e){const t=e.createGain();t.gain.value=this.effectiveMaster(),t.connect(e.destination);const s=n=>{const a=e.createGain();return a.gain.value=n,a.connect(t),a};this.buses={master:t,sfx:s(this.settings.sfx),music:s(this.settings.music),ambient:s(this.settings.ambient)}}applyGain(e){const t=this.ctx,s=this.buses;if(!t||!s)return;const n=s[e],a=e==="master"?this.effectiveMaster():this.settings[e];try{typeof n.gain.setTargetAtTime=="function"?n.gain.setTargetAtTime(a,t.currentTime,.015):n.gain.value=a}catch{n.gain.value=a}}getNoiseBuffer(){const e=this.ctx;if(!e)return null;if(this.noiseBuffer)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),n=s.getChannelData(0);let a=19088743;for(let r=0;r<n.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,n[r]=a/2147483648-1;return this.noiseBuffer=s,s}catch{return null}}tone(e,t,s,n={}){const a=this.ctx,r=this.buses;if(!a||!r)return;const o=r[n.bus??"sfx"],h=Math.max(e,a.currentTime),l=Math.max(.015,s),c=Math.max(20,t),u=a.createOscillator();u.type=n.type??"sine",u.frequency.setValueAtTime(c,h),n.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,n.endFreq),h+l);const p=a.createGain(),b=Math.max(2e-4,n.gain??.15),f=Math.max(.002,Math.min(n.attack??.006,l*.4));p.gain.setValueAtTime(1e-4,h),p.gain.exponentialRampToValueAtTime(b,h+f),p.gain.exponentialRampToValueAtTime(1e-4,h+l),u.connect(p);const d=[u,p];let m=p;if(n.pan!==void 0&&typeof a.createStereoPanner=="function"){const w=a.createStereoPanner();w.pan.value=Math.max(-1,Math.min(1,n.pan)),p.connect(w),m=w,d.push(w)}m.connect(o);const g=h+l+.02;try{u.start(h),u.stop(g)}catch{for(const w of d)De(w);return}this.voices.push({sources:[u],nodes:d,stopAt:g+.03})}noise(e,t,s={}){const n=this.ctx,a=this.buses;if(!n||!a)return;const r=a[s.bus??"sfx"],o=this.getNoiseBuffer();if(!o)return;const h=Math.max(e,n.currentTime),l=Math.max(.01,t),c=n.createBufferSource();c.buffer=o,c.loop=!1,c.playbackRate&&(c.playbackRate.value=Math.max(.25,Math.min(4,s.playbackRate??1)));const u=n.createBiquadFilter();u.type=s.filter??"lowpass",u.frequency.setValueAtTime(Math.max(40,s.freq??1200),h),s.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(40,s.endFreq),h+l),u.Q&&(u.Q.value=s.q??.8);const p=n.createGain(),b=Math.max(2e-4,s.gain??.15),f=Math.max(.001,Math.min(s.attack??.004,l*.5));p.gain.setValueAtTime(1e-4,h),p.gain.exponentialRampToValueAtTime(b,h+f),p.gain.exponentialRampToValueAtTime(1e-4,h+l),c.connect(u),u.connect(p);const d=[c,u,p];let m=p;if(s.pan!==void 0&&typeof n.createStereoPanner=="function"){const S=n.createStereoPanner();S.pan.value=Math.max(-1,Math.min(1,s.pan)),p.connect(S),m=S,d.push(S)}m.connect(r);const g=s.playbackRate??1,w=o.length/o.sampleRate,y=Math.max(0,w-l*g-.02),k=y>.02?this.noiseCursor*.317%y:0;this.noiseCursor=(this.noiseCursor+1)%89;const R=h+l+.02;try{c.start(h,k),c.stop(R)}catch{for(const S of d)De(S);return}this.voices.push({sources:[c],nodes:d,stopAt:R+.03})}variation(e){const t=Math.sin(e*12.9898)*43758.5453;return t-Math.floor(t)}renderSfx(e,t,s,n,a){const r={bus:"sfx"};switch(e){case"uiClick":{const o=.964+.072*this.variation(this.noiseCursor+1.561);this.tone(n,428*o,.093,{...r,endFreq:362*o,gain:.118*s}),this.tone(n,827*o,.054,{...r,endFreq:785*o,gain:.052*s}),this.noise(n,.041,{...r,filter:"bandpass",freq:1692*o,q:1.32,gain:.138*s});break}case"uiConfirm":{const o=.978+.044*this.variation(this.noiseCursor+.567);this.noise(n,.034,{...r,filter:"bandpass",freq:2380*o,gain:.106*s}),this.tone(n,1012*o,.241,{...r,gain:.078*s}),this.tone(n,1734*o,.172,{...r,gain:.043*s}),this.tone(n,2830*o,.091,{...r,gain:.018*s}),this.tone(n+.057,1031*o,.126,{...r,gain:.034*s});break}case"footstep":{const o=this.stepCursor++,h=ie(((a??2.6)-.65)/5.35,.36),l=.908+this.variation(o+1.67)*.125+h*.098,c=(.89+this.variation(o+4.31)*.22)*(1.13-.34*h),u=o%2?.065:-.065;s*=.88+.17*this.variation(o+2.17),a!==void 0&&(s*=t==="stone"?2:t==="wood"?2.25:t==="grass"?2.8:2.6);const p=n+.042*c;switch(t??"sand"){case"grass":{this.noise(n,.11*c,{...r,pan:u,filter:"lowpass",freq:(865+330*h)*l,endFreq:415,gain:.119*s,attack:.016,playbackRate:l}),this.tone(n,126*l,.074,{...r,pan:u,endFreq:83,gain:.037*s,attack:.011}),this.noise(p,.136*c,{...r,pan:u,filter:"bandpass",freq:2770*l,endFreq:1540,q:.62,gain:.056*s,attack:.024,playbackRate:l});break}case"wood":{this.tone(n,152*l,.196*c,{...r,pan:u,endFreq:105*l,gain:.101*s,attack:.009}),this.tone(n+.005,347*l,.093,{...r,pan:u,endFreq:283*l,gain:.042*s}),this.noise(n,.094*c,{...r,pan:u,filter:"bandpass",freq:893*l,q:1.24,gain:.096*s,playbackRate:l}),this.noise(p,.104*c,{...r,pan:u,filter:"lowpass",freq:570*l,gain:.084*s,playbackRate:l}),this.tone(p,523*l,.104*c,{...r,pan:u,endFreq:465*l,gain:(.011+.025*h)*s});break}case"stone":{this.noise(n,.062*c,{...r,pan:u,filter:"bandpass",freq:2610*l,q:.72,gain:.137*s,attack:.003,playbackRate:l}),this.tone(n,237*l,.068,{...r,pan:u,endFreq:121*l,gain:.079*s,attack:.004}),this.noise(p,.096*c,{...r,pan:u,filter:"bandpass",freq:(1260+680*h)*l,endFreq:630,q:.63,gain:.082*s,playbackRate:l});break}case"shallow_water":{this.noise(n,.22*c,{...r,pan:u,filter:"bandpass",freq:570*l,endFreq:2480,q:.69,gain:.17*s,attack:.017,playbackRate:l}),this.noise(p,.16*c,{...r,pan:u,filter:"lowpass",freq:3940*l,endFreq:950,gain:.097*s,attack:.031,playbackRate:l}),this.tone(n+.083,422*l,.102,{...r,pan:u,endFreq:752*l,gain:.028*s});break}case"deep_water":{this.noise(n,.26*c,{...r,pan:u,filter:"lowpass",freq:520*l,endFreq:380,gain:.18*s,attack:.03,playbackRate:l}),this.tone(n,180*l,.16,{...r,pan:u,endFreq:120,gain:.07*s});break}case"sand":default:{this.noise(n,.229*c,{...r,pan:u,filter:"lowpass",freq:(1130+1180*h)*l,endFreq:314,q:.71,gain:.194*s,attack:.031*c,playbackRate:l});break}}break}case"jump":{this.tone(n,300,.18,{...r,type:"triangle",endFreq:700,gain:.2*s}),this.tone(n,600,.1,{...r,type:"sine",endFreq:900,gain:.06*s});break}case"splash":{const o=.82+.32*this.variation(this.noiseCursor+.123);this.noise(n,.49,{...r,filter:"lowpass",freq:3220*o,endFreq:380,q:.8,gain:.33*s,attack:.013,playbackRate:o}),this.noise(n+.046,.33,{...r,filter:"bandpass",freq:2340*o,endFreq:880,q:.7,gain:.19*s,attack:.036}),this.tone(n,216*o,.23,{...r,endFreq:79,gain:.085*s});for(let h=0;h<3;h++){const l=this.variation(this.noiseCursor+h);this.tone(n+.1+h*.071+l*.05,(320+410*l)*o,.087,{...r,pan:l-.5,endFreq:635+620*l,gain:.038*s})}break}case"golfHit":{this.noise(n,.02,{...r,filter:"highpass",freq:1800,gain:.18*s}),this.tone(n,1400,.035,{...r,type:"square",endFreq:500,gain:.09*s}),this.tone(n,480,.11,{...r,type:"triangle",endFreq:260,gain:.2*s});break}case"paddleHit":{this.tone(n,250,.13,{...r,type:"sine",endFreq:150,gain:.26*s}),this.noise(n,.06,{...r,filter:"bandpass",freq:700,q:1.4,gain:.14*s});break}case"puckHit":{this.tone(n,1250,.045,{...r,type:"triangle",endFreq:950,gain:.16*s}),this.tone(n,1900,.04,{...r,type:"sine",endFreq:1500,gain:.1*s}),this.noise(n,.025,{...r,filter:"highpass",freq:3e3,gain:.1*s});break}case"ringPickup":{const o=[1046.5,1318.5,1568,2093];for(let h=0;h<o.length;h+=1)this.tone(n+h*.055,o[h],.11,{...r,type:"triangle",gain:.12*s});this.noise(n+.16,.12,{...r,filter:"highpass",freq:5200,gain:.035*s});break}case"fishBite":{this.tone(n,420,.08,{...r,type:"sine",endFreq:880,gain:.2*s}),this.tone(n+.07,880,.1,{...r,type:"triangle",endFreq:560,gain:.12*s}),this.tone(n+.15,1568,.14,{...r,type:"sine",gain:.08*s});break}case"victory":{const o=[[0,523.25,.16],[.11,659.25,.16],[.22,783.99,.16],[.34,1046.5,.18],[.5,1318.5,.5]];for(const[h,l,c]of o)this.tone(n+h,l,c,{...r,type:"triangle",gain:.16*s}),this.tone(n+h,l/2,c,{...r,type:"sine",gain:.07*s});this.tone(n+.5,1568,.5,{...r,type:"sine",gain:.05*s}),this.tone(n+.5,783.99,.5,{...r,type:"triangle",gain:.07*s}),this.noise(n+.5,.45,{...r,filter:"highpass",freq:4800,gain:.04*s});break}case"shellCollect":{this.tone(n,1568,.3,{...r,type:"sine",gain:.14*s}),this.tone(n,2093,.24,{...r,type:"sine",gain:.09*s}),this.tone(n+.05,2637,.18,{...r,type:"sine",gain:.05*s}),this.noise(n,.2,{...r,filter:"highpass",freq:4200,gain:.04*s});break}}}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let n=0;n<this.voices.length;n+=1){const a=this.voices[n];if(a.stopAt<=t){for(const r of a.sources)Ht(r);for(const r of a.nodes)De(r)}else this.voices[s]=a,s+=1}this.voices.length=s}}const Le=4,Me=16,Se=4,st=Me*Se,ko=.2,Mo=30,So=64,Kt=.75,Ao=Object.freeze({kick:Object.freeze([]),snare:Object.freeze([]),hat:Object.freeze([]),shaker:Object.freeze([]),rim:Object.freeze([]),tom:Object.freeze([])});function To(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function _e(i){return 440*2**((i-69)/12)}function $t(i,e){return typeof i!="number"||!Number.isFinite(i)?e:i<0?0:i>1?1:i}function nt(i,e){const t=To(i.seed),s=i.scale,n=[];let a=0,r=Math.floor(t()*s.length);for(;a<e;){if(t()<i.density){let o=r+(Math.floor(t()*5)-2);t()<.18&&(o=Math.floor(t()*s.length)),o=Math.max(0,Math.min(s.length-1,o)),r=o;const h=i.minLength+Math.floor(t()*(i.maxLength-i.minLength+1)),l=Math.min(h,e-a),c=.55+t()*.35;n.push({step:a,midi:s[o],length:l,velocity:c})}a+=i.grid}return n}function Ge(i,e){const t=i.barsPerLoop*i.stepsPerBar,s=Array.from({length:t},()=>[]),n=e.map(a=>Object.freeze({step:a.step,midi:a.midi,length:a.length,velocity:a.velocity}));for(const a of n){const r=(a.step%t+t)%t;s[r].push(a)}return Object.freeze({...i,loopSteps:t,melody:Object.freeze(n),melodyByStep:Object.freeze(s.map(a=>Object.freeze(a)))})}function zo(i){return Object.freeze([...i])}const Co=zo([Ge({id:"sunset_bossa",title:"Sunset Bossa",tagline:"Warm nylon bossa for golden-hour boardwalk strolls.",genre:"Bossa Nova",bpm:104,key:"D Major",accent:"#ff9f5a",bus:"music",barsPerLoop:Se,stepsPerBar:Me,stepsPerBeat:Le,bassRoots:[50,47,43,45],chords:[[57,61,64,66],[59,62,66,69],[55,59,62,66],[55,59,61,64]],bassSteps:[0,6,10],bassFifthSteps:[14],compSteps:[0,3,6,10,13],drums:{kick:[0,8,11],snare:[],hat:[],shaker:[0,2,4,6,8,10,12,14],rim:[4,7,12,15],tom:[]},voice:{leadWave:"triangle",leadGain:.11,leadDuration:.42,leadAttack:.008,leadVibrato:0,compWave:"triangle",compGain:.05,compMode:"pluck",compDuration:.36,bassWave:"sine",bassGain:.16,bassOctaveShift:-12,kickGain:.18,snareGain:.045,hatGain:.022,swing:.12,crackle:!1},oceanBed:!1},nt({seed:101,scale:[62,64,66,69,71,74,76,78,81,83],grid:2,density:.62,minLength:2,maxLength:5},st)),Ge({id:"beach_lofi",title:"Beach Lo-Fi",tagline:"Salt-haze pads, lazy swing and soft vinyl crackle.",genre:"Lo-Fi Chillhop",bpm:78,key:"F Major",accent:"#7fd6c2",bus:"music",barsPerLoop:Se,stepsPerBar:Me,stepsPerBeat:Le,bassRoots:[41,40,38,36],chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60,64],[48,52,55,59,62]],bassSteps:[0,10,14],bassFifthSteps:[7],compSteps:[0,10],drums:{kick:[0,7,10],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[]},voice:{leadWave:"sine",leadGain:.1,leadDuration:.55,leadAttack:.02,leadVibrato:10,compWave:"triangle",compGain:.05,compMode:"pad",compDuration:1.15,bassWave:"sine",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.05,hatGain:.022,swing:.22,crackle:!0},oceanBed:!1},nt({seed:202,scale:[65,67,69,72,74,77,79,81,84,86],grid:2,density:.45,minLength:2,maxLength:5},st)),Ge({id:"surf_lounge",title:"Surf Lounge",tagline:"Twangy tremolo lead, rolling toms and a touch of echo.",genre:"Surf Rock Lounge",bpm:118,key:"E Minor",accent:"#f4c542",bus:"music",barsPerLoop:Se,stepsPerBar:Me,stepsPerBeat:Le,bassRoots:[40,36,43,38],chords:[[52,55,59,64],[48,52,55,59],[50,55,59,62],[50,54,57,62]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[2,6,10,14],compSteps:[4,12],drums:{kick:[0,8],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[14,15]},voice:{leadWave:"triangle",leadGain:.12,leadDuration:.3,leadAttack:.006,leadVibrato:14,compWave:"triangle",compGain:.035,compMode:"pluck",compDuration:.18,bassWave:"triangle",bassGain:.15,bassOctaveShift:0,kickGain:.2,snareGain:.06,hatGain:.028,swing:0,delay:{time:.255,feedback:.3,mix:.22},crackle:!1},oceanBed:!1},nt({seed:303,scale:[64,67,69,71,74,76,79,81,83,86],grid:2,density:.72,minLength:1,maxLength:3},st)),Ge({id:"arcade_synth",title:"Arcade Synth",tagline:"Neon square-wave arps and a four-on-the-floor pulse.",genre:"Synthwave Arcade",bpm:132,key:"A Minor",accent:"#b48cff",bus:"music",barsPerLoop:Se,stepsPerBar:Me,stepsPerBeat:Le,bassRoots:[45,41,48,43],chords:[[57,60,64,69],[53,57,60,65],[55,60,64,67],[55,59,62,67]],bassSteps:[0,2,4,6,8,10,12,14],bassFifthSteps:[6,14],compSteps:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],drums:{kick:[0,4,8,12],snare:[4,12],hat:[0,2,4,6,8,10,12,14],shaker:[],rim:[],tom:[15]},voice:{leadWave:"square",leadGain:.08,leadDuration:.16,leadAttack:.004,leadVibrato:0,compWave:"square",compGain:.04,compMode:"arp",compDuration:.11,bassWave:"sawtooth",bassGain:.085,bassOctaveShift:0,kickGain:.24,snareGain:.06,hatGain:.03,swing:0,crackle:!1},oceanBed:!1},nt({seed:404,scale:[69,72,74,76,79,81,84,86,88],grid:1,density:.5,minLength:1,maxLength:2},st)),Ge({id:"ocean_waves",title:"Ocean Waves Only",tagline:"Slow rolling surf and shoreline foam — no beat, just tide.",genre:"Ambient Surf",bpm:0,key:"Nature",accent:"#5cc8ff",bus:"ambient",barsPerLoop:Se,stepsPerBar:Me,stepsPerBeat:Le,bassRoots:[],chords:[],bassSteps:[],bassFifthSteps:[],compSteps:[],drums:Ao,voice:{leadWave:"sine",leadGain:0,leadDuration:.2,leadAttack:.01,leadVibrato:0,compWave:"sine",compGain:0,compMode:"pad",compDuration:.5,bassWave:"sine",bassGain:0,bassOctaveShift:0,kickGain:0,snareGain:0,hatGain:0,swing:0,crackle:!1},oceanBed:!0},[])]),ne=Co;Object.freeze(ne.map(i=>i.id));function vt(i){return{id:i.id,title:i.title,tagline:i.tagline,genre:i.genre,bpm:i.bpm,key:i.key,accent:i.accent,bus:i.bus}}function mt(i){return ne.findIndex(e=>e.id===i)}function qo(){return ne.map(vt)}function he(i){try{i.disconnect()}catch{}}function gt(i){try{i.stop()}catch{}}function Bo(){const i=globalThis,e=i.AudioContext??i.webkitAudioContext;if(typeof e!="function")return null;try{return new e({latencyHint:"interactive"})}catch{try{return new e}catch{return null}}}const Ro=[{type:"lowpass",freq:380,q:.5,lfoRate:.085,lfoDepth:.11,base:.16,offset:0},{type:"bandpass",freq:950,q:.6,lfoRate:.11,lfoDepth:.075,base:.09,offset:.6},{type:"highpass",freq:2300,q:.4,lfoRate:.145,lfoDepth:.03,base:.045,offset:1.1}];class Fo{constructor(e={}){B(this,"host");B(this,"contextFactory");B(this,"autoTick");B(this,"ctx",null);B(this,"ownsContext",!1);B(this,"noiseBuffer",null);B(this,"noiseBufferContext",null);B(this,"noiseCursor",0);B(this,"stationIndex",0);B(this,"playing",!1);B(this,"volume");B(this,"sessionGain",null);B(this,"sessionBus",null);B(this,"delaySend",null);B(this,"delayNodes",[]);B(this,"oceanNodes",[]);B(this,"oceanSources",[]);B(this,"voices",[]);B(this,"stepIndex",0);B(this,"nextStepTime",0);B(this,"timer",null);B(this,"listeners",new Set);B(this,"disposed",!1);if(this.host=e.audio??null,this.contextFactory=e.contextFactory,this.autoTick=e.autoTick!==!1,this.volume=$t(e.volume??Kt,Kt),e.initialStation){const t=mt(e.initialStation);t>=0&&(this.stationIndex=t)}}getStations(){return qo()}getStation(){return vt(ne[this.stationIndex])}getStationDefinition(e){if(e!==void 0){const t=mt(e);if(t>=0)return ne[t]}return ne[this.stationIndex]}getNowPlaying(){const e=ne[this.stationIndex];return{...vt(e),index:this.stationIndex,stationCount:ne.length,state:this.playing?"playing":"paused",isPlaying:this.playing,volume:this.volume}}isPlaying(){return this.playing}getVolume(){return this.volume}getAudioContext(){return this.ctx&&this.ctx.state!=="closed"?this.ctx:null}getOutputBus(){return this.sessionBus}play(){if(this.disposed)return!1;if(this.playing)return!0;this.playing=!0;const e=this.acquireContext();return e&&(this.startSession(e),this.autoTick&&this.startTimer()),this.emitChange(),!0}pause(){this.disposed||!this.playing&&!this.sessionGain&&!this.timer||(this.playing=!1,this.stopTimer(),this.stopSession(),this.emitChange())}toggle(){return this.playing?(this.pause(),!1):this.play()}setStation(e){if(this.disposed)return!1;const t=mt(e);if(t<0)return!1;if(t===this.stationIndex)return!0;if(this.stationIndex=t,this.playing){const s=this.ctx&&this.ctx.state!=="closed"?this.ctx:this.acquireContext();s&&this.startSession(s)}return this.emitChange(),!0}nextStation(){if(!this.disposed){const e=(this.stationIndex+1)%ne.length;this.setStation(ne[e].id)}return this.getNowPlaying()}prevStation(){if(!this.disposed){const e=(this.stationIndex-1+ne.length)%ne.length;this.setStation(ne[e].id)}return this.getNowPlaying()}setVolume(e){const t=$t(e,this.volume);if(t===this.volume)return this.volume;this.volume=t;const s=this.ctx;if(this.sessionGain&&s)try{const n=this.sessionGain.gain;typeof n.setTargetAtTime=="function"?n.setTargetAtTime(t,s.currentTime,.02):n.value=t}catch{this.sessionGain.gain.value=t}return this.emitChange(),this.volume}onChange(e){return typeof e!="function"?()=>{}:(this.listeners.add(e),()=>{this.listeners.delete(e)})}update(){const e=this.ctx;if(this.disposed||!this.playing||!e||e.state==="closed")return;this.pruneVoices();const t=ne[this.stationIndex];if(t.oceanBed||t.bpm<=0)return;const s=e.currentTime,n=60/t.bpm/t.stepsPerBeat;this.nextStepTime<s-.35&&(this.nextStepTime=s+.04);let a=0;for(;this.nextStepTime<s+ko&&a<So;){const r=this.stepIndex%t.loopSteps;let o=this.nextStepTime;t.voice.swing>0&&r%2===1&&(o+=n*t.voice.swing),this.scheduleStep(t,r,Math.max(o,s+.001),n),this.stepIndex+=1,this.nextStepTime+=n,a+=1}}dispose(){if(this.disposed)return;this.disposed=!0,this.playing=!1,this.stopTimer(),this.stopSession(),this.listeners.clear(),this.voices=[];const e=this.ctx,t=this.ownsContext;if(this.ctx=null,this.ownsContext=!1,this.noiseBuffer=null,this.noiseBufferContext=null,e&&t&&e.state!=="closed")try{const s=e.close();s&&typeof s.catch=="function"&&s.catch(()=>{})}catch{}}emitChange(){if(this.listeners.size===0)return;const e=this.getNowPlaying();for(const t of[...this.listeners])try{t(e)}catch(s){console.error("[RadioPlayer] onChange listener threw:",s)}}acquireContext(){let e=null;if(this.host)e=this.host.getContext()??this.host.ensureContext();else if(this.ctx&&this.ctx.state!=="closed")e=this.ctx;else if(this.contextFactory){try{e=this.contextFactory()}catch{e=null}e&&(this.ownsContext=!0)}else e=Bo(),e&&(this.ownsContext=!0);if(!e||e.state==="closed")return null;if(this.ctx!==e&&(this.voices=[],this.noiseBuffer=null,this.noiseBufferContext=null),this.ctx=e,e.state==="suspended"&&typeof e.resume=="function")try{const t=e.resume();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}return e}startTimer(){this.timer===null&&typeof setInterval=="function"&&(this.timer=setInterval(()=>this.update(),Mo))}stopTimer(){this.timer!==null&&(typeof clearInterval=="function"&&clearInterval(this.timer),this.timer=null)}resolveBus(e,t){if(this.host){const s=this.host.getBus(t);if(s)return s}return e.destination}startSession(e){this.stopSession(),this.ctx=e;const t=ne[this.stationIndex],s=e.createGain();s.gain.value=this.volume;const n=this.resolveBus(e,t.bus);s.connect(n),this.sessionGain=s,this.sessionBus=n;const a=t.voice.delay;if(a){const r=e.createDelay(Math.max(1,a.time*4));r.delayTime.value=a.time;const o=e.createGain();o.gain.value=a.feedback;const h=e.createGain();h.gain.value=a.mix,r.connect(o),o.connect(r),r.connect(s),h.connect(r),this.delaySend=h,this.delayNodes=[r,o,h]}t.oceanBed?this.startOceanBed(e,s):(this.stepIndex=0,this.nextStepTime=e.currentTime+.06)}stopSession(){this.stopVoices(),this.stopOceanBed();for(const e of this.delayNodes)he(e);this.delayNodes=[],this.delaySend=null,this.sessionGain&&(he(this.sessionGain),this.sessionGain=null),this.sessionBus=null}stopVoices(){for(const e of this.voices){for(const t of e.sources)gt(t);for(const t of e.nodes)he(t)}this.voices=[]}pruneVoices(){const e=this.ctx;if(!e||this.voices.length===0)return;const t=e.currentTime;let s=0;for(let n=0;n<this.voices.length;n+=1){const a=this.voices[n];if(a.stopAt<=t){for(const r of a.sources)gt(r);for(const r of a.nodes)he(r)}else this.voices[s]=a,s+=1}this.voices.length=s}getNoiseBuffer(e){if(this.noiseBuffer&&this.noiseBufferContext===e)return this.noiseBuffer;try{const t=Math.floor(e.sampleRate*2),s=e.createBuffer(1,t,e.sampleRate),n=s.getChannelData(0);let a=625341585;for(let r=0;r<n.length;r+=1)a=Math.imul(a,1664525)+1013904223>>>0,n[r]=a/2147483648-1;return this.noiseBuffer=s,this.noiseBufferContext=e,s}catch{return null}}startOceanBed(e,t){const s=this.getNoiseBuffer(e);if(!s)return;const n=e.currentTime;for(const a of Ro){const r=e.createBufferSource();r.buffer=s,r.loop=!0;const o=e.createBiquadFilter();o.type=a.type,o.frequency.value=a.freq,o.Q.value=a.q;const h=e.createGain();h.gain.value=a.base;const l=e.createOscillator();l.type="sine",l.frequency.value=a.lfoRate;const c=e.createGain();c.gain.value=a.lfoDepth,l.connect(c),c.connect(h.gain),r.connect(o),o.connect(h),h.connect(t);try{r.start(n,a.offset),l.start(n)}catch{}this.oceanSources.push(r,l),this.oceanNodes.push(r,o,h,l,c)}}stopOceanBed(){for(const e of this.oceanSources)gt(e);for(const e of this.oceanNodes)he(e);this.oceanSources=[],this.oceanNodes=[]}scheduleStep(e,t,s,n){const a=e.voice,r=e.stepsPerBar,o=t%r,h=e.chords.length,l=h>0?Math.floor(t/r)%h:0,c=e.chords[l]??[];e.drums.kick.includes(o)&&this.kick(s,a.kickGain),e.drums.snare.includes(o)&&this.snare(s,a.snareGain),e.drums.hat.includes(o)&&this.hat(s,a.hatGain),e.drums.shaker.includes(o)&&this.shaker(s,a.hatGain*.9),e.drums.rim.includes(o)&&this.rim(s,a.snareGain*.8),e.drums.tom.includes(o)&&this.tom(s,a.kickGain*.7);const u=e.bassRoots[l]??(c.length>0?c[0]:null);if(u!==null&&e.bassSteps.includes(o)){const b=e.bassFifthSteps.includes(o),f=u+a.bassOctaveShift+(b?7:0);this.bassTone(s,_e(f),Math.min(n*1.8,.5),a)}c.length>0&&e.compSteps.includes(o)&&this.compChord(c,s,o,a);const p=e.melodyByStep[t];if(p)for(const b of p){const f=b.length*n,d=Math.min(1.4,Math.max(a.leadDuration,f*.92));this.leadTone(s,_e(b.midi),d,b.velocity,a)}a.crackle&&(t*7+l)%5===0&&this.crackle(s)}tone(e,t,s,n,a,r={}){const o=this.ctx,h=this.sessionGain;if(!o||!h||a<=0)return;const l=Math.max(e,o.currentTime),c=Math.max(.03,s),u=o.createOscillator();u.type=n,u.frequency.setValueAtTime(Math.max(20,t),l),r.endFreq!==void 0&&u.frequency.exponentialRampToValueAtTime(Math.max(20,r.endFreq),l+c);const p=[u],b=[u],f=o.createGain(),d=Math.max(2e-4,a),m=Math.max(.003,Math.min(r.attack??.01,c*.4));if(f.gain.setValueAtTime(1e-4,l),f.gain.exponentialRampToValueAtTime(d,l+m),f.gain.exponentialRampToValueAtTime(1e-4,l+c),r.filterFreq!==void 0){const w=o.createBiquadFilter();w.type="lowpass",w.frequency.setValueAtTime(r.filterFreq,l),w.Q.value=.6,u.connect(w),w.connect(f),p.push(w)}else u.connect(f);if(f.connect(h),r.sendToDelay&&this.delaySend&&f.connect(this.delaySend),r.vibratoCents&&r.vibratoCents>0){const w=o.createOscillator();w.type="sine",w.frequency.value=5.4;const y=o.createGain();y.gain.value=r.vibratoCents,w.connect(y),y.connect(u.detune);try{w.start(l+.04),w.stop(l+c+.02)}catch{}p.push(w,y),b.push(w)}p.push(f);const g=l+c+.02;try{u.start(l),u.stop(g)}catch{for(const w of p)he(w);return}this.voices.push({sources:b,nodes:p,stopAt:g+.05})}noiseBurst(e,t,s,n,a,r,o){const h=this.ctx,l=this.sessionGain;if(!h||!l||s<=0)return;const c=this.getNoiseBuffer(h);if(!c)return;const u=Math.max(e,h.currentTime),p=Math.max(.01,t),b=h.createBufferSource();b.buffer=c,b.loop=!1;const f=h.createBiquadFilter();f.type=n,f.frequency.setValueAtTime(a,u),f.Q.value=r;const d=h.createGain(),m=Math.max(2e-4,s),g=Math.max(.001,Math.min(o,p*.4));d.gain.setValueAtTime(1e-4,u),d.gain.exponentialRampToValueAtTime(m,u+g),d.gain.exponentialRampToValueAtTime(1e-4,u+p),b.connect(f),f.connect(d),d.connect(l);const w=c.length/c.sampleRate,y=Math.max(0,w-p-.02),k=y>.02?this.noiseCursor*.293%y:0;this.noiseCursor=(this.noiseCursor+1)%83;const R=u+p+.02;try{b.start(u,k),b.stop(R)}catch{for(const S of[b,f,d])he(S);return}this.voices.push({sources:[b],nodes:[b,f,d],stopAt:R+.05})}kick(e,t){const s=this.ctx,n=this.sessionGain;if(!s||!n||t<=0)return;const a=Math.max(e,s.currentTime),r=s.createOscillator();r.type="sine",r.frequency.setValueAtTime(150,a),r.frequency.exponentialRampToValueAtTime(46,a+.11);const o=s.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(Math.max(2e-4,t),a+.004),o.gain.exponentialRampToValueAtTime(1e-4,a+.2),r.connect(o),o.connect(n);const h=a+.22;try{r.start(a),r.stop(h)}catch{he(r),he(o);return}this.voices.push({sources:[r],nodes:[r,o],stopAt:h+.05})}snare(e,t){t<=0||(this.tone(e,190,.12,"triangle",t*.7,{endFreq:120,attack:.004}),this.noiseBurst(e,.14,t,"bandpass",1900,.9,.003))}hat(e,t){t<=0||this.noiseBurst(e,.045,t,"highpass",7200,1.2,.002)}shaker(e,t){t<=0||this.noiseBurst(e,.075,t,"bandpass",5200,1.6,.012)}rim(e,t){t<=0||(this.tone(e,1650,.035,"square",t*.6,{endFreq:1300}),this.noiseBurst(e,.02,t*.7,"highpass",2800,1,.001))}tom(e,t){t<=0||this.tone(e,150,.16,"sine",t,{endFreq:88,attack:.003})}crackle(e){this.noiseBurst(e,.012,.022,"highpass",2400,1,.001)}bassTone(e,t,s,n){this.tone(e,t,s,n.bassWave,n.bassGain,{attack:.012,filterFreq:n.bassWave==="sawtooth"?520:void 0})}compTone(e,t,s,n){this.tone(e,t,s,n.compWave,n.compGain,{attack:n.compMode==="pad"?.09:.008,filterFreq:n.compMode==="pad"?1400:2200})}leadTone(e,t,s,n,a){this.tone(e,t,s,a.leadWave,a.leadGain*n,{attack:a.leadAttack,vibratoCents:a.leadVibrato,sendToDelay:!0,filterFreq:a.leadWave==="square"?3e3:void 0})}compChord(e,t,s,n){if(n.compMode==="arp"){const r=e[s%e.length]+12;this.compTone(t,_e(r),n.compDuration,n);return}if(n.compMode==="pad"){for(let r=0;r<e.length;r+=1)this.compTone(t+r*.014,_e(e[r]),n.compDuration,n);return}const a=.011;for(let r=0;r<e.length;r+=1)this.compTone(t+r*a,_e(e[r]),n.compDuration,n)}}const{smoothstep:re}=P,{random:Ae,hypot:We,sin:de}=Math,U=(i,e)=>i+Ae()*(e-i),Te=(i,e)=>We(i.x-e.x,i.z-e.z);function ue(i,e,t,s){const n=e-i.x,a=t-i.z;return s?.68*(s[0]*n+s[2]*a)/Math.max(3,We(n,a)):0}function Do(i,{ground:e,palms:t}){let s,n=324;for(const h of t){const l=(i.x-h.x)**2+(i.z-h.z)**2;l<n&&(s=h,n=l)}let a=0,r=0,o=0;for(let h=0;h<8;h++){const l=Math.cos(h*Math.PI/4),c=de(h*Math.PI/4);for(const u of[4,11,22]){if(e(i.x+l*u,i.z+c*u)>.14)continue;const p=4/u;a+=l*p,r+=c*p,o+=p;break}}return{palm:s,x:i.x+a*4,z:i.z+r*4,waves:re(o,0,1.2)}}function Lo(i,e,t){const s=i.createGain(),n=i.createBiquadFilter();s.gain.value=0,n.type="lowpass",n.frequency.value=2800,e.connect(s).connect(n);for(const[a,r]of[[.024,-.52],[.043,.45]]){const o=i.createDelay(.05),h=i.createStereoPanner();o.delayTime.value=a,h.pan.value=r,n.connect(o).connect(h).connect(t)}return a=>s.gain.setTargetAtTime(a?.092:0,i.currentTime,.035)}function _o(i,e){const t=i.createGain();t.connect(e);const s=i.createBuffer(1,i.sampleRate*4,i.sampleRate),n=s.getChannelData(0);for(let T=0;T<n.length;T++)n[T]=Ae()*2-1;function a(T,A){const z=i.createBufferSource(),C=i.createBiquadFilter(),q=i.createGain(),O=i.createStereoPanner();z.buffer=s,z.loop=!0,z.playbackRate.value=A,C.type="lowpass",C.frequency.value=T,q.gain.value=0,z.connect(C).connect(q).connect(O).connect(t),z.start(0,Ae()*3);let F=0,D=0;return{level(_,N=0){(Math.abs(_-F)>.001||_===0&&F!==0)&&(q.gain.setTargetAtTime(_,i.currentTime,.18),F=_),_&&Math.abs(D-N)>.025&&(O.pan.setTargetAtTime(N,i.currentTime,.09),D=N)},dispose(){z.stop(),z.disconnect(),C.disconnect(),q.disconnect(),O.disconnect()}}}const r=a(640,1),o=a(360,.817),h=a(2850,1.139);let l,c,u=0,p=0,b=0;const f=new Set;function d(T,A,z,C,q,O,F){const D=i.createGain(),_=i.createStereoPanner();_.pan.value=z,D.gain.setValueAtTime(0,C),D.gain.linearRampToValueAtTime(O,C+F),D.gain.exponentialRampToValueAtTime(1e-5,C+q),A.connect(D).connect(_).connect(t),f.add(T),T.onended=()=>{f.delete(T),T.disconnect(),A!==T&&A.disconnect(),D.disconnect(),_.disconnect()},"buffer"in T?T.start(C,Ae()*3):T.start(C),T.stop(C+q+.005)}let m=0,g=i.currentTime+U(.55,1.7),w=-10,y=!1,k=!1,R=0,S=0;function v(T,A,z){const C=i.currentTime;if(A.x<133||A.z>-69||z.under)return;const q=(1-re(We(A.x-164,A.z+106),9,29))*(1-re(A.y,1,12)),O=1-re(We(A.x-161,A.z+122,A.y-1),1,14);if(q&&C>=R){R=C+U(2.4,4.7);const F=i.createBufferSource(),D=i.createBiquadFilter();F.buffer=s,F.playbackRate.value=U(.75,1.05),D.type="bandpass",D.frequency.value=U(650,1050),D.Q.value=.46,F.connect(D),d(F,D,ue(A,166,-106+9*de(T*.64),z.right),C,U(1.7,2.8),.071*q,.7)}if(O&&C>=S){S=C+U(2.5,6);const F=U(460,760),D=ue(A,161,-122,z.right);for(let _=0;_<3;_++){const N=C+_*.134,X=i.createOscillator();X.frequency.setValueAtTime(F,N),X.frequency.exponentialRampToValueAtTime(F*1.65,N+.065),d(X,X,_===1?-D:D,N,.28,.035*O*.35**_,.007)}}}function M(T,A){const z=i.currentTime;if(!T||z<m)return;m=z+U(.09,.55);const C=Ae()<.33?3:1;for(let q=0;q<C;q++){const O=i.createBufferSource(),F=i.createBiquadFilter();O.buffer=s,O.playbackRate.value=U(.78,1.24),F.type="bandpass",F.frequency.value=U(790,3900),F.Q.value=U(.65,1.76),O.connect(F),d(O,F,A+U(-.11,.11),z+q*U(.026,.078),U(.038,.19),T*U(.073,.31)/(1+q),.002)}}function x(T,A,z){const C=i.currentTime;let q=25,O=0,F=0;for(const te of A.gulls){const I=We(te[0]-T.x,te[1]-T.z);I<q&&(q=I,O=te[0],F=te[1])}const D=q<4.8&&!y;if(y=q<4.8,!z||!D&&C<g)return;const _=q<24;if(C-w<1.2)return;w=C,g=C+(_?U(5,12):U(6,15));const N=c==null?void 0:c.palm,X=_?ue(T,O,F,A.right):N?ue(T,N.x,N.z,A.right):U(-.64,.64),Z=_?U(765,1075):U(1760,2730),L=z*(_?.047*(1-re(q,4,25)):.024),j=_?Ae()<.52?2:1:Math.floor(U(2,5));let E=C;for(let te=0;te<j;te++){const I=i.createOscillator(),V=Z*U(.87,1.13),H=_?U(.32,.49):U(.1,.18);I.type=_?"triangle":"sine",I.frequency.setValueAtTime(V,E),I.frequency.exponentialRampToValueAtTime(V*U(1.16,1.43),E+H*.18),I.frequency.exponentialRampToValueAtTime(V*(_?.61:.83),E+H*.78),d(I,I,X,E,H,L*U(.72,1),H*.19),E+=H*U(.76,1.35)}}return{update(T,A,z,C,q,O){k&&(t.gain.setTargetAtTime(1,i.currentTime,.12),k=!1);const F=q!=null&&q.under?.09:1;O&&(!c||i.currentTime>=u&&Math.abs(p-A.x)+Math.abs(b-A.z)>1)&&(c=Do(A,O),p=A.x,b=A.z,u=i.currentTime+.32);const D=(1-re(A.y,.5,7))*((c==null?void 0:c.waves)===void 0?1:.24+.76*c.waves),_=c?ue(A,c.x,c.z,q==null?void 0:q.right)*.73:0;r.level(D*(.132+.044*de(T*.88)+.027*Math.cos(T*1.44))*(q!=null&&q.under?.37:1),_);const N=c==null?void 0:c.palm;if(N&&q&&!q.under){l??(l=a(3760,.883));const j=.73+.21*de(.77*T)+.14*de(2.45*T)+q.rain*.43;l.level((1-re(Te(A,N),2,18))*.042*j,ue(A,N.x,N.z,q.right))}else l==null||l.level(0);const X=q&&Te(A,q.camp)<Te(A,z)?q.camp:z,Z=C?F*(1-re(Te(A,X),2,14)):0,L=ue(A,X.x,X.z,q==null?void 0:q.right);if(o.level(Z*(.105+.021*de(T*4.34)+.025*de(T*1.79)),L),M(Z,L),q){q.emerald&&v(T,A,q);const j=q.falls;h.level(F*(1-re(Te(A,j),4,36))*(.159+.013*de(T*1.08)),ue(A,j.x,j.z,q.right)),x(A,q,q.under?0:(1-re(q.night,1,1.88))*(1-re(q.rain,.05,.83)))}},hush(){k||(o.level(0),r.level(0),h.level(0),l==null||l.level(0),t.gain.setTargetAtTime(0,i.currentTime,.032),k=!0)},dispose(){for(const T of f)T.stop();o.dispose(),r.dispose(),h.dispose(),l==null||l.dispose(),t.disconnect()}}}class Go{constructor(){B(this,"wet",0);B(this,"cooldown",0);B(this,"stroke",.52)}step(e,t,s,n){this.cooldown=Math.max(0,this.cooldown-e);const a=t>this.wet;if(this.wet=t,a&&!this.cooldown)return this.cooldown=.38,this.stroke=.47,t===2?"plunge":"wade";if(t!==2||s<.32||n){this.stroke=.45;return}if(this.stroke-=e,this.stroke<=0)return this.stroke=P.clamp(1.96/s,.36,.73),"stroke"}}class ci{constructor(e=vn){B(this,"audio",new bo);B(this,"radio",new Fo({audio:this.audio,volume:.42}));B(this,"bed");B(this,"stride",0);B(this,"water",new Go);B(this,"quiet",!1);B(this,"habitat");B(this,"inside",!1);B(this,"reflection");this.fire=e}coast(e,t){this.habitat={ground:e,palms:t}}menus(e){const t=".island-dials,.island-radio,.island-guide,.lagoon-pause,.glass-book,.island-help,.graphics-hint";let s=-1/0;function n(o){return o.target instanceof Element&&o.target.closest(t)?o.target.closest("button,input,select"):null}const a=(o,h)=>{document.hidden||performance.now()-s<64||this.audio.playSfx(o?"uiConfirm":"uiClick",{velocity:h})&&(s=performance.now())},r={signal:e,capture:!0};document.addEventListener("click",o=>{const h=n(o);h!=null&&h.matches("button:enabled")&&a(!h.matches(".close,.prev,.next,.step,[role=tab],nav button"),.63)},r),document.addEventListener("focusin",o=>{var h;(h=n(o))!=null&&h.matches(":focus-visible")&&a(!1,.29)},r),document.addEventListener("change",o=>{n(o)&&a(!1,.54)},r),document.addEventListener("beforetoggle",o=>{o.target instanceof HTMLDialogElement&&o.target.matches(t)&&a(!o.target.open,.54)},r)}unlock(){this.audio.isReady()||this.audio.unlock()}hush(){var e;(e=this.bed)==null||e.hush()}silence(e){this.quiet=e,e&&(this.hush(),this.radio.pause())}update(e,t,s,n,a,r,o,h,l){var m;const c=this.audio.getContext(),u=this.audio.getBus("ambient");if(this.quiet||!c||!u)return;const p=l==="inside";if(this.inside!==p&&(this.inside=p,typeof c.createDelay=="function"&&(this.reflection??(this.reflection=Lo(c,this.audio.getBus("sfx"),this.audio.getBus("master")))),(m=this.reflection)==null||m.call(this,p)),p?this.hush():(this.bed??(this.bed=_o(c,u)),this.bed.update(t,s,this.fire,r,l,this.habitat)),this.radio.isPlaying()&&Te(s,this.fire)>10&&this.radio.pause(),e<=0)return;const b=a?"wood":o??(s.y<0?"shallow_water":s.y<2.9?"sand":"grass"),f=p||l&&!l.water?0:b==="deep_water"?2:b==="shallow_water"?1:0,d=this.water.step(e,f,n,!p&&!!(l!=null&&l.under));if((d==="plunge"||d==="wade")&&this.audio.splash(d==="plunge"?.86:.45),d==="stroke"&&this.audio.footstep("shallow_water",U(.31,.45)),n<.25||f===2||!p&&!l&&s.y<-.34){this.stride=0;return}h===void 0&&(this.stride+=n*e),(h??this.stride>(n>4?1.45:1.03))&&(this.stride=0,d||this.audio.footstep(b,U(.31,.39)+.13*re(n,1,6),n))}dispose(){var e;(e=this.bed)==null||e.dispose(),this.radio.dispose(),this.audio.dispose()}}async function li(i,e=new fe(1)){const[t,s,n,a]=await Promise.all([Ie("sand",!0),Ie("meadow",!0),Ie("sandNR"),Ie("meadowNR")]),r=new rt({roughness:.81}),o=new fe(0);return r.onBeforeCompile=h=>{h.uniforms.rainfall=o,h.uniforms.surfaceDetail=e,Object.assign(h.uniforms,i,{beach:{value:t},meadow:{value:s},dune:{value:n},blade:{value:a}}),h.vertexShader=`attribute vec4 splat; varying vec4 cover; varying vec3 loc;
`+h.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      loc=position;cover=splat;`),h.fragmentShader=`
      varying vec3 loc;
      varying vec4 cover;
      uniform sampler2D beach,meadow,dune,blade;
      uniform float seconds,phase,rainfall,surfaceDetail;
      ${rs}
    `+h.fragmentShader.replace("#include <map_fragment>",`
      vec2 st=loc.xz*.127;
      vec2 grassUV=loc.xz*.27;
      vec3 fieldRGB=texture2D(meadow,mat2(.51,.86,-.86,.51)*grassUV*.28).rgb;
      vec3 turfRGB=mix(texture2D(meadow,grassUV).rgb,fieldRGB,.14+.54*smoothstep(14.,83.,length(vViewPosition)));
      float wear=smoothstep(.19,.89,cover.b+.29*(turfRGB.r-.27));
      float mask=smoothstep(.11,.88,cover.r+.54*(turfRGB.r-.25))*(1.-wear);
      ${Rn}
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
        normal=normalize(normal+mat3(viewMatrix)*vec3(nr.r-.5,0.,nr.g-.5)*(1.22-.97*film)*surfaceDetail);`).replace("#include <opaque_fragment>",Fn)},{material:r,rainfall:o,dispose(){for(const h of[t,s,n,a])h.dispose()}}}function hi(i,e=!1){const t=new rt({vertexColors:!0,side:xt});return t.customProgramCacheKey=()=>e?"pier-satin":"craft",t.onBeforeCompile=s=>{s.uniforms.craftPhase=i,s.vertexShader=`varying vec4 craft;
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
      `)},t}export{Ko as I,Zo as R,si as S,Yo as a,cs as b,jn as c,gn as d,li as e,ti as f,Ft as g,pe as h,ai as i,$o as j,Jo as k,Qo as l,ri as m,Oe as n,Rt as o,hi as p,ei as q,ii as r,_t as s,ci as t,ni as u,oi as v,Lt as w};
