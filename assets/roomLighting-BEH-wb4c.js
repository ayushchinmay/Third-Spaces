import{r as x}from"./island-loop-CBIIVFoI.js";import{r as b}from"./island-world-DLv-rQHQ.js";import"./three-renderer-GJHuazlw.js";import{V as k,dh as C,de as S,co as z,cn as _,C as P}from"./three-core-D1OQ5_LV.js";import"./records-DYqIXc_v.js";import"./island-data-DzFfbCCA.js";import"./three-addons-DznOYnwz.js";import"./activities-DP1bQgIs.js";import"./island-libraries-ChyXNCUX.js";import"./island-controls-7yKx4U9c.js";import"./islandPause-CAZYWiJ9.js";import"./framePacing-BX_vtRp0.js";/* empty css              */import"./rapier-BUx94i7T.js";function L(e){const r=new k;return e.onBeforeCompile=o=>{o.uniforms.front={value:r},o.vertexShader=`varying vec3 windowPoint;
`+o.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      windowPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),o.fragmentShader=`
      varying vec3 windowPoint;
      uniform vec4 front;
      float paneRain(vec2 st, float clock, float seed) {
        vec2 p=vec2(st.x+.16*st.y,st.y)*vec2(17.,3.);
        float col=fract(sin(floor(p.x)*117.6+seed)*4351.72);
        p.y+=col*10.+clock*(2.35+col*3.3);
        vec2 cell=fract(p);
        float strand=abs(cell.x-.2-.6*col);
        float length=.26+.22*col;
        return (1.-smoothstep(.014,.13,strand))*(1.-smoothstep(.0,length,cell.y));
      }
    `+o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 st=vec2(windowPoint.x+windowPoint.z,windowPoint.y);
      float horizon=1.-smoothstep(1.05,2.43,st.y+.04*sin(st.x*3.));
      vec3 plum=mix(vec3(.125,.132,.30),vec3(.73,.43,.48),horizon);
      vec3 veil=mix(vec3(.29,.39,.58),vec3(.85,.72,.68),horizon);
      float dayLight=.26+.74*min(1.,length(diffuseColor.rgb));
      diffuseColor.rgb=mix(diffuseColor.rgb,mix(veil,plum,front.z)*dayLight,front.y);
      if(front.x>0.){
        float streaks=paneRain(st,front.w,7.)+.56*paneRain(st*1.73,front.w*1.31,3.);
        diffuseColor.rgb+=streaks*front.x*vec3(.7,.95,1.)*dayLight;
      }`)},e.customProgramCacheKey=()=>"island-window-rain",o=>r.set(o.rain,o.cloud,o.storm,o.seconds%3600)}const f=(e,r)=>e.getObjectByName(r),B={day:[12380923,16772304,1.75,2.5,3.2],morning:[16766617,16765603,1.48,2.1,4],dusk:[16749419,16758140,1,1.3,6],night:[264e4,9417948,.5,.35,9]};function E(e,r){const o=new C,s=new S(14283007,14988419),t=new z;t.position.set(5.2,9.5,6.4),t.target.position.set(-.3,0,-.4),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.radius=4,t.shadow.normalBias=.02;const c=e==="game_zone"?10.9:e==="boardwalk_arcade"?8.7:6.5;Object.assign(t.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:1,far:24}),o.add(r,s,t,t.target);const p=x[e].lights.map(i=>{const n=new _("#"+i.color,3.2,6.5,1.7);return n.position.fromArray(i.position),o.add(n),n}),l=f(r,"Window_Sky").material,g=f(r,"Lantern_Glow").material,u=L(l),w=new P(16765870);return{scene:o,illuminate(i,n){const[m,v,y,h,d]=B[i];if(u(n),l.color.set(m),t.color.set(v),s.color.set(m).lerp(t.color,.44),s.groundColor.set(i==="night"?11239017:i==="dusk"?15702369:14267542),s.intensity=y*(1-.16*n.cloud+.16*n.flash),e==="game_zone"){const a=i==="night"?1:i==="dusk"?.48:0;s.groundColor.lerp(w,a),s.intensity+=.54*a,s.color.multiplyScalar(1+.35*a)}t.intensity=h*(1-.52*n.cloud+.34*n.flash),g.emissiveIntensity=1+d*.15;for(const a of p)a.intensity=d},dispose(){t.shadow.dispose(),b(o)}}}export{f as mesh,E as room};
