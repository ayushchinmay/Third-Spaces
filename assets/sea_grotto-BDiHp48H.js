import{w as re}from"./island-controls-dFMCN8Un.js";import{r as ce,d as le}from"./island-world-CLlicyvg.js";import{G as de,H as fe,I as L,K as _}from"./island-loop-Sl6z3Y2t.js";import{d as J}from"./island-data-DzFfbCCA.js";import{w as W}from"./cozyCraft-AQDi3Bv3.js";import{g as H,aa as R,cA as I,D as Z,d4 as Q,d1 as F,d7 as U,cI as me,d9 as ee,d6 as te,cB as pe,C as Y,a8 as se,al as O,cZ as he,d2 as ue,d5 as ve,dh as we,co as ge,de as ye,cn as E,da as xe,a6 as $,aW as oe,b0 as be,M as ke,cH as Me,d8 as qe}from"./three-core-Dm3gygUz.js";import"./islandPause-CAZYWiJ9.js";import"./framePacing-BX_vtRp0.js";import"./three-addons-CBkKwNNr.js";import"./three-renderer-6_-WqkCS.js";import"./activities-CptmJmHL.js";import"./island-libraries-CVOxOlcb.js";/* empty css              */import"./rapier-BUx94i7T.js";import"./gardenReach-hzSyCtVZ.js";const{PI:ae,sin:S,cos:G}=Math,V=2*ae,j=new H,D=new H(.92,6.84,-2.35),X=new H(3.5,.54,-2.19),ie=[new H(X.x,X.z,1.17),new H(-4.02,-1.24,.67),new H(-1.55,4.09,.47)],ne=[[L-.34,-.49,3374713,.11,0],[L-.16,-.09,8558724,.1,0],[L,.002,14331257,.069,0],[5.46,0,15122317,.23,0],[6.85,0,13213812,.39,0],[8.53,0,10843985,.16,0],[_+.2,0,6768182,.21,0],[_+.48,1.32,11962461,.35,0],[_+.13,1.68,14132594,.19,0],[_+.36,1.79,8411209,.3,0],[_+.6,3.04,12884589,.54,0],[_+.15,3.45,8411465,.42,0],[8.7,4.84,10052940,.49,.05],[7.1,5.71,7754049,.58,.17],[6.8,6.03,5520953,.48,.2],[4.84,6.31,6638399,.49,.63],[3.23,6.74,9924690,.25,1],[3.03,7.04,15121796,.22,1],[3.26,8.12,16770977,.28,1]];function ze(){const u=[],g=[],o=new H,b=new Y,v=48;function M(a,f,d){const[k,q,C,p,z]=ne[f],w=a*V/v,x=.55*S(7*w+f*.22)+.28*G(17*w+f*1.14)+.17*S(w*21+f*1.6),h=k+p*x,e=f>6?.28*S(4*w+f*.86)+.15*G(13*w-.62*f):0;o.set(h*S(w)+z*D.x,q+e,h*G(w)+z*D.z),u.push(o.x,o.y,o.z),b.setHex(C).multiplyScalar(d),g.push(b.r,b.g,b.b)}for(let a=0;a<ne.length-1;a++)for(let f=0;f<v;f++){if(a>=6&&a<10&&(f<1||f>=v-1))continue;const d=a<6?.95+.027*S(f*74.37):.93+.07*S(f*74.37+Math.floor(a/3)*.82);M(f,a,d),M(f,a+1,d),M(f+1,a,d),M(f+1,a,d),M(f,a+1,d),M(f+1,a+1,d)}const y=new se;return y.setAttribute("position",new O(u,3)),y.setAttribute("color",new O(g,3)),y.computeVertexNormals(),y}function Se(u){let g=237105;const o=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296,b=new R(ze(),new I({side:Z,vertexColors:!0,roughness:.96}));b.name="Honey limestone • cenote and tide shelf",b.receiveShadow=!0,u.add(b);const v=W(u),M=W(u),y=W(u);function a(e,n,s,t,i,l,c){v.part(new ee().scale(t,i,l).rotateY(o()*V),e,n,s,c)}function f(e,n,s,t,i,l,c){const r=new te().scale(t*.25,t*.54,t*.097);r.translate(0,t*.46,0).rotateX(l).rotateY(i),M.part(r,e,n,s,c)}function d(e,n,s,t){for(let i=0;i<10;i++)f(e,n,s,t*(.6+o()*.66),i*2.4,.32+o()*.98,i%3===0?8300632:4356442)}function k(e,n,s,t){const i=o()*.47-.23,l=new he(Array.from({length:7},(r,m)=>new H(e+.086*S(m*1.4),n-t*m/6,s+i*m/6)));M.part(new ue(l,14,.016,4),0,0,0,4610861);const c=Math.ceil(t*6.7);for(let r=1;r<=c;r++){const m=l.getPoint(r/c);f(m.x,m.y,m.z,.15+.2*o(),r*2.32,ae*.71,r%2?5672009:8888907)}}for(let e=0;e<44;e++){const n=.236+(V-.472)*e/43+.065*S(e*2.27),s=S(n),t=G(n),i=.48+o()*.69,l=.38+o()**2*1.67;if(a(9.99*s,.24*l,9.99*t,i,l,.84,o()<.5?11172180:12949608),e%2===0){const r=l*.33;a(9.61*s,r*.45,9.61*t,.61,r*.62,.61,8546378),d(9.34*s,r*.72,9.34*t,.46+o()*.52)}const c=9.09+o()*.12;a(c*s,.03,c*t,.2+o()*.14,.11+o()*.15,.21,11636839),e%7===2&&(a(10.26*s,1.68,10.26*t,1.24,2.91,1.24,10187345),a(10.28*s,3.93,10.28*t,1.5,1.31,1.49,9725255))}for(let e=0;e<91;e++){const n=o()*V,s=4.75+o()*.28,t=.044+o()**3*.18;a(s*S(n),-.023,s*G(n),t,t*.62,t*.79,e%3?11438951:15190689)}for(let e=0;e<86;e++){const n=o()*V,s=S(n),t=G(n),i=e%3?5.02+o()**2*.81:8.72-o()*1.28,l=i*s,c=i*t;for(let r=0;r<3+e%5;r++){const m=.018+o()**2*.049,T=o()-.5,A=(i<6?1:-1)*o()*.26;v.part(new Q().scale(m,m*.29,m*.73),l+T*t+A*s,.002,c-T*s+A*t,[15124637,12226405,14462074,16768427][r%4])}if(e%4===0)for(let r=0;r<3;r++){const m=i+r*.12;v.part(new F(1,10,4).scale(.12+o()*.22,.007,.041).rotateY(n),m*s,.001,m*t,r%2?14596749:14068344)}e%6===0&&i<6.3&&(a(l,-.058,c,.197,.143,.165,10191199),d(l,.015,c,.17+o()*.19))}for(let e=0;e<56;e++){const n=e*V/56,s=3.37+o()*.44,t=s*S(n)+D.x,i=s*G(n)+D.z,l=.23+o()**3*1.14;v.part(new U(.21+o()*.29,.04,l,6),t,6.92-l/2,i,8610639),e%3===0&&d(t,6.91,i,.75),e%4===0&&k(t,7.23,i,1.22+o()*2.07)}for(let e=0;e<16;e++){const n=e*V/16+.12*S(7.84*e);k(8.13*S(n),6.68,8.13*G(n),2.49+o()*1.46)}for(const e of[-1,1]){for(let n=0;n<4;n++)a(e*2.16,1.28,10.31+n*2.41,1.04,2.48,2.14,12489573);for(let n=0;n<4;n++)k(e*(.87+o()*.42),5.45,9.08+o()*.32,2.56+o());d(e*1.39,-.03,9.24,.95)}v.slat(0,-.189,13.17,3.22,.36,8.32,15056261),a(0,4.24,12,3.35,1.56,6,9727311),a(1.68,1.22,16,1.94,3.21,1.59,13210208),d(.12,-.04,15.1,1.56);const q=de;for(let e=0;e<3;e++)v.slat(q.front-.078-e*.17,J.seat-.027,0,.157,.054,2.02,e%2?11958083:13339732);for(const e of[-1,1]){v.slat(q.x,.169,e*.79,.431,.321,.09,7357999),v.slat(q.x-.243,.39,e*.79,.091,.78,.09,7688251);for(let n=0;n<3;n++)v.round(q.front-.078-n*.17,J.seat+.002,e*.79,.011,.006,9589553)}for(const e of[.557,.719])v.slat(q.x-.208,e,0,.061,.134,1.97,12025937);for(const e of[-1,1])d(-8.92,-.03,e*1.26,.67);function C(e,n,s){a(e,-.235,n,.87*s,.29*s+.13,.69*s,5928812);for(let t=0;t<7;t++){const i=t*2.4,l=(.09+o()*.19)*s;a(e+.62*s*S(i),-.139,n+.55*s*G(i),l,l*.71,l,4022879)}for(let t=0;t<10;t++){const i=t*2.4,l=s*(t===0?1.18:.32+o()*.6)+.112,c=.163*l**.58,r=t===0?0:.4+o()*.56,m=t===0?.14:.2+o()*.76,T=e+s*.42*S(i)*r,A=n+s*.32*G(i)*r,P=l*.79;for(const K of[!1,!0]){const N=K?new ve(c,l-P,6).translate(0,(l+P)/2,0):new U(c,c*.86,P,6).translate(0,P/2,0);N.rotateX(m).rotateY(i),y.part(N,T,-.135,A,K?11534315:t%3?5426107:4425134)}}}for(const e of ie)C(e.x,e.y,e.z);const p=v.finish(j,"Water-worn buttresses • driftwood reflection bench"),z=M.finish(j,"Skylight roots and sword ferns",new I({vertexColors:!0,roughness:.88,side:Z}));p.layers.enable(0),z.layers.enable(0);const w=new I({vertexColors:!0,roughness:.26,emissive:2275766});y.finish(j,"Tide crystals",w).layers.enable(0);const h=fe.map(({site:e,x:n,z:s})=>{const t=new me,i=W(t);if(t.name=e===6?"Moon pearl":"Worn sea glass",t.position.set(n,0,s),e===6){i.part(new F(1,18,9).scale(.274,.072,.228),0,.028,.047,15241832);for(let m=-6;m<=6;m++){const T=m*.186,A=.54-.019*Math.abs(m),P=new F(1,10,7).scale(.063,A*.5,.039).translate(0,A*.5,0).rotateZ(T);i.part(P,0,.043,-.18,m%2?16232079:16767922,.28),i.part(P.clone(),0,.043,-.18,16756616,1.55)}const r=new R(new F(.135,32,20),new I({color:16772307,roughness:.17,emissive:14400665,emissiveIntensity:.52}));r.position.set(0,.209,.046),t.add(r),t.rotation.y=-.89}else{i.part(new ee().scale(.29,.142,.28),0,.029,0,5607043);for(let r=0;r<9;r++){const m=r*2.4,T=.07+.09*o();i.part(new Q(1,1).scale(T,T*.53,T*.83),.154*S(m),.069+(r>5?.067:0),.166*G(m),[10682333,4770260,15335167][r%3],m,.23)}}i.finish(j,"Shared reef cache",new I({vertexColors:!0,roughness:.36,emissive:e===6?13398094:2656377,emissiveIntensity:.31})).layers.enable(0);const c=new R(new te(1),new pe({color:new Y(4.2,3.8,1.66)}));return c.scale.set(.042,.095,.042),c.position.y=.68,t.add(c),u.add(t),{group:t,star:c,site:e}});return{wall:b,gemMaterial:w,finds:h}}function Ce(){const u=new Set;let g=.43,o=0,b;function v(){for(const y of u)y.stop(),y.disconnect();u.clear(),g=.43}function M(y,a,f,d){if(!f||a.aborted){u.size&&v();return}if(b||(b=a,a.addEventListener("abort",v,{once:!0})),g-=d,g>0)return;const k=y.audio.getContext(),q=y.audio.getBus("sfx");if(!k||!q)return;const C=++o,p=k.currentTime,z=495+179*Math.cos(C*4.73),w=.54*Math.sin(C*3.85);for(let x=0;x<3;x++){const h=k.createOscillator(),e=k.createGain(),n=k.createStereoPanner(),s=p+x*.168,t=s+.19+x*.11;h.frequency.setValueAtTime(z,s),h.frequency.exponentialRampToValueAtTime(z*2.42,s+.081),e.gain.setValueAtTime(0,s),e.gain.linearRampToValueAtTime(.035*.37**x,s+.007),e.gain.exponentialRampToValueAtTime(1e-4,t),n.pan.value=x%2?-w:w,h.connect(e).connect(n).connect(q),u.add(h),h.onended=()=>{u.delete(h),h.disconnect(),e.disconnect(),n.disconnect()},h.start(s),h.stop(t+.016)}g=C%7===0?.33:2.91+1.32*Math.sin(C*2.43)}return{sound:M,quiet:v,dispose(){b==null||b.removeEventListener("abort",v),v()}}}const{sin:B,cos:He,PI:Te}=Math,Ge=`
  varying vec3 p;
  void main(){
    vec4 world=modelMatrix*vec4(position,1.);
    p=world.xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
  }`;function Pe(u){const g={poolDetail:re(u),time:{value:0},night:{value:0},beam:{value:1},warm:{value:0},beds:{value:ie}},o=new R(new xe(L,128),new $({uniforms:g,vertexShader:Ge,fragmentShader:`
      varying vec3 p;
      uniform float time, night, beam, warm, poolDetail;
      uniform vec3 beds[3];
      // Two wave trains distort the reflected skylight and the caustic net
      // together. The reflection shifts with the viewer across the shelf.
      void main(){
        float t=time;
        float radius=length(p.xz);
        vec2 wave=vec2(sin(p.z*7.1+t*1.17+p.x*2.1)+sin(p.x*11.7-t*.87),
                       cos(p.x*3.72-t*1.34+p.z*7.8)+sin(p.z*13.8+t*1.61));
        vec2 q=p.xz+.034*wave;
        vec3 v=normalize(cameraPosition-p);
        vec3 reflected=reflect(-v,normalize(vec3(.021*wave.x,1.,.029*wave.y)));
        vec2 sky=q+reflected.xz*6.84/max(.07,reflected.y);
        float aperture=1.-smoothstep(2.3,3.45,length(sky-vec2(.92,-2.35)));
        float caustic=0.;
        if(poolDetail>0.){
          vec3 w=vec3(q.x*4.8,q.y*5.2,(q.x+q.y)*3.3);
          w+=sin(w.yzx+t*.43)+.59*cos(w.zxy-t*.71);
          float line=abs(dot(sin(w),vec3(.59,.55,.4)));
          caustic=poolDetail*(1.-smoothstep(.015,.09+min(.28,fwidth(line)),line));
        }
        float pool=exp(-.14*dot(q+vec2(.7,.14),q+vec2(.7,.14)));
        float bright=pool*(.45+beam*.55);
        float bank=smoothstep(3.34,4.85,radius);
        float ring=1.-smoothstep(.012,.049,abs(length(q)-4.52+.057*wave.y));
        float shimmer=smoothstep(1.71,1.95,wave.y)*smoothstep(-.5,.72,wave.x);
        vec3 salt=mix(vec3(.051,.29,.27),vec3(.25,1.12,1.02),bright);
        salt=mix(salt,vec3(.19,.52,.43),bank);
        salt+=vec3(.19,.22,.12)*warm*bright;
        vec3 blue=mix(vec3(.013,.047,.081),vec3(.02,.48,.57),bright);
        vec3 color=mix(salt,blue,night);
        color+=vec3(.34,.91,.84)*(caustic*(.04+.15*bright)+ring*(.14+.27*night));
        color+=vec3(.32,.49,.53)*(.35+.09*night)*pow(1.-max(.0,v.y),3.);
        color+=mix(vec3(1.,.87,.59),vec3(.4,.66,1.),night)*aperture*(.67+.29*beam);
        // The same footprint that anchors a stone also casts a small
        // turquoise reflection across the nearest ripples after dusk.
        float foot=8.;
        for(int i=0;i<3;i++){
          vec2 d=(q-beds[i].xy)/beds[i].z;
          foot=min(foot,length(d*vec2(1.,1.18)));
        }
        float contact=1.-smoothstep(.48,1.03,foot);
        float echo=1.-smoothstep(.46,1.8,foot);
        color+=vec3(.08,.42,.34)*night*echo*(.9+.37*wave.x);
        color*=1.-.79*contact;
        color*=1.-.68*smoothstep(4.28,4.78,radius);
        float colonies=smoothstep(-.48,.81,sin(4.1*q.x)+cos(6.3*q.y)+.25*wave.x);
        float film=1.-smoothstep(.06,.38,abs(length(q)-4.39+.02*wave.x));
        color+=vec3(.05,.61,.37)*film*colonies*smoothstep(0.,.74,night)*(.81+.26*wave.y);
        color+=vec3(.84,1.,.98)*shimmer*(.77+bright)*(1.-contact);
        gl_FragColor=vec4(color,1.);
      }`}));o.rotation.x=-Te/2,o.position.y=-.13,o.name="Cenote • reflected skylight",u.add(o);const b=new $({uniforms:g,side:Z,transparent:!0,depthWrite:!1,blending:oe,vertexShader:`
      varying vec2 v;
      varying float d;
      void main(){
        v=uv;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        d=-mv.z;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec2 v;
      varying float d;
      uniform float night,beam,warm;
      void main(){
        float fade=sin(v.x*3.141593);
        float a=fade*fade*smoothstep(0.,.18,v.y)*(1.-smoothstep(.89,1.,v.y));
        vec3 sun=mix(vec3(1.,.88,.55),vec3(1.,.55,.31),warm);
        vec3 col=mix(sun,vec3(.37,.67,1.),night);
        gl_FragColor=vec4(col,a*beam*(.112+.092*v.y)*smoothstep(.4,2.4,d));
      }`}),v=[[-1.38,.12,.57],[-.57,-.29,1.26],[.23,.55,.31],[.74,-.47,.56],[1.49,-.73,.22]].map(([p,z,w])=>{const x=new be(w*2,7.02),h=x.attributes.position;for(let n=0;n<4;n++)h.setX(n,h.getX(n)*(h.getY(n)>0?.61:1.07));const e=new R(x,b);return e.position.copy(D).add(new H(p-.93,-3.45,z+1.06)),e.name="Skylight shaft",u.add(e),e}),M=new H(1.86,6.92,-2.12).normalize(),y=new H,a=new H,f=new ke;for(const p of v)p.onBeforeRender=(z,w,x)=>{a.subVectors(x.position,p.position),y.crossVectors(M,a),!(y.lengthSq()<1e-4)&&(y.normalize(),a.crossVectors(y,M),p.quaternion.setFromRotationMatrix(f.makeBasis(y,M,a)),p.updateMatrixWorld())};const d=[],k=[];for(let p=0;p<680;p++){const z=p<508,w=p*2.39996,x=z?4.32+.31*B(p*8.76)+.061*B(p*3.27):2.16*B(p*4.37);d.push(x*B(w),z?-.102+.026*B(p*6.17):.37+p%103*.055,x*He(w)-(z?0:.83)),k.push(p*37.49,z?1:0)}const q=new se;q.setAttribute("position",new O(d,3)),q.setAttribute("seed",new O(k,2));const C=new Me(q,new $({uniforms:g,transparent:!0,depthWrite:!1,blending:oe,vertexShader:`
      attribute vec2 seed;
      uniform float time,night,beam;
      varying vec3 tint;
      void main(){
        vec3 q=position;
        float f=time*.74+seed.x;
        float twinkle=.53+.47*cos(1.21*f);
        if(seed.y>.5){
          q.y+=.019*sin(f);
          tint=vec3(.28,2.77,1.86)*twinkle*smoothstep(0.,.77,night);
        }else{
          q.y+=.23*sin(f);
          q.xz+=.36*vec2(cos(f*.54),sin(f*.71));
          tint=mix(vec3(1.27,1.04,.62),vec3(.4,.76,1.),night)*twinkle*beam;
        }
        vec4 mv=modelViewMatrix*vec4(q,1.);
        gl_PointSize=clamp((23.+16.*twinkle)/max(1.,-mv.z),1.5,14.);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){
        float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(tint,1.-smoothstep(.045,.49,d));
      }`}));return C.name="Suspended pollen and luminous algae",u.add(C),g}function $e(u){const g=new we,o=Ce(),b=le(),{wall:v,gemMaterial:M,finds:y}=Se(g),a=Pe(g),f=new Y;g.background=f;const d=new ge,k=new ye(16774872,9557186);d.position.set(3.83,14,-4.35),d.castShadow=!0,d.shadow.mapSize.set(1536,1536),d.shadow.radius=3,d.shadow.normalBias=.025,Object.assign(d.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:27});const q=new E(7402213,16,15,1.48);q.position.set(0,.65,0);const C=new E(5629919,2,7,1.72);C.position.copy(X),C.position.y+=.65;const p=new E(16767384,6,6,1.48);p.position.set(0,1.7,10),g.add(d,k,q,C,p);const z=[{id:"grotto:cenote",kind:"landmark",label:"Emerald pool",point:new H(0,-.106,0),limit:20},{id:"grotto:crystal",kind:"landmark",label:"Tide crystals",point:X,limit:20},{id:"grotto:skylight",kind:"landmark",label:"Grotto skylight",point:D,limit:20}],w=new qe,x=new H,h=new Y;function e(s,t){return x.subVectors(t,s),w.far=x.length()-.03,w.set(s,x.normalize()),!w.intersectObject(v,!1).length}function n(s,t){const i=b.sample(s.hour),l=Math.min(1,i),c=i-l,r=(1-.71*u.cloud)*(1-.39*c),m=s.store.reefTaken;a.time.value+=t,a.warm.value=l,a.night.value=c,a.beam.value=r,f.setHex(16773048).lerp(h.setHex(16756333),l).lerp(h.setHex(11849946),u.cloud).lerp(h.setHex(4483743),c).multiplyScalar(2.24+u.flash*.41),d.color.setHex(16773581).lerp(h.setHex(16759944),l).lerp(h.setHex(9291775),c),d.intensity=(2.66-1.51*c)*r,k.color.setHex(16774116).lerp(h.setHex(9025260),c),k.groundColor.setHex(11524299).lerp(h.setHex(4292509),c),k.intensity=(1.97-c*.98)*(1-u.cloud*.17+u.flash*.14),M.emissiveIntensity=.17+c*1.35,C.intensity=1.12+c*9.1,q.intensity=12+10*c,p.intensity=7-4*c;for(const{site:T,group:A,star:P}of y)A.visible=!m.includes(T),P.position.y=.66+.049*B(a.time.value*2.1+T),P.rotation.y=a.time.value*1.88}return{scene:g,subjects:z,clear:e,update:n,sound:o.sound,quiet:o.quiet,dispose(){o.dispose(),d.shadow.dispose(),ce(g)}}}export{$e as seaGrotto};
