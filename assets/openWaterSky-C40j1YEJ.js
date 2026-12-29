import{co as M,de as w,dg as z,C as m,aa as S,d1 as C,a6 as b,g as B,B as F,cJ as L}from"./three-core-Dm3gygUz.js";function _(p,v){const s=new M,l=new w(16776175,9492429,1.83);v.add(s,l);const i=p.fog=new z(13496319,.021),e={horizon:{value:i.color},sky:{value:new m},sun:{value:new B},dusk:{value:0},dark:{value:0},cloud:{value:0},wind:{value:0}},u=new S(new C(119,48,24),new b({side:F,depthWrite:!1,uniforms:e,vertexShader:`varying vec3 ray;
    void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
    uniform vec3 horizon,sky,sun;
    uniform float dusk,dark,cloud,wind;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
    }
    void main(){
      vec3 d=normalize(ray);
      vec3 col=mix(horizon,sky,smoothstep(.0,.47,d.y));
      float angle=length(d-sun);
      vec3 tint=mix(vec3(1.,.68,.27),vec3(.52,.83,1.),dark);
      vec2 uv=vec2(atan(d.z,d.x),d.y)*vec2(3.4,12.)+vec2(wind,0.);
      float cloudMask=smoothstep(.51-cloud*.26,.63,noise(uv)*.74+noise(uv*2.68)*.26)*smoothstep(.06,.16,d.y);
      vec2 cells=uv*vec2(42.,13.);
      float star=step(.983,hash(floor(cells)))*(1.-smoothstep(.01,.16,length(fract(cells)-.5)));
      col+=dark*star*vec3(.96,.93,.84);
      col+=tint*(1.-cloud)*(.64*exp(-angle*8.)+2.1*(1.-smoothstep(.054,.056,angle)));
      col=mix(col,mix(vec3(1.,.91,.81),horizon,.4+dark*.5),cloudMask*(.45+dusk*.15));
      gl_FragColor=vec4(col,1.);
    }`}));v.add(u);const t=new m;return{sky:e,dome:u,update(n,a){const{smoothstep:h}=L,o=h(n,5,7)*(1-h(n,17.6,19.62)),c=Math.max(0,1-Math.abs(n-18.32)/1.57,1-Math.abs(n-6.1)/1.42),r=a.cloud*.81+a.storm*.15;function d(f,y,k,g,x){f.set(y).lerp(t.set(k),o).lerp(t.set(g),c),f.lerp(t.set(x).multiplyScalar(.35+.65*o),r)}d(i.color,3556468,13431791,16760196,11914197),d(e.sky.value,464433,3444441,9205940,5798033),d(s.color,10600191,16774106,16760704,14413823),e.sun.value.set(1,.137+.44*o*(1-c),-.063).normalize(),e.dusk.value=c,e.dark.value=1-o,e.wind.value=a.seconds*.017,e.cloud.value=r,s.position.set(-.55,.91,-.7),s.intensity=(1.25+o*1.11)*(1-r*.57)+a.flash*.3,l.intensity=1.16+o*.76,l.color.set(9811962).lerp(t.set(16775912),o),i.density=.014+a.rain*.015}}}export{_ as s};
