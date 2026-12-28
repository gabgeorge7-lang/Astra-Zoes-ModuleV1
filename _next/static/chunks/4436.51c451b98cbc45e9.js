"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[4436],{4436:(e,t,r)=>{r.r(t),r.d(t,{default:()=>g});var o=r(5155),a=r(6275),i=r(602),n=r(2115),l=r(5269),s=r(5860);function c({mobile:e,reduced:t,motion:r}){let{camera:o}=(0,s.D)(),a=(0,n.useRef)(new l.Pq0(0,e?.55:.35,e?7.6:9.6)),i=(0,n.useRef)(new l.Pq0(0,-.25,0)),u=(0,n.useRef)(new l.Pq0);return(0,s.F)((n,l)=>{if(t){o.position.copy(a.current),o.lookAt(i.current);return}let s=r.current.scroll,c=u.current;c.set(r.current.x*(e?.72:.5)+.08*Math.sin(.07*n.clock.elapsedTime),(e?.55:.35)+.28*r.current.y-.35*s,(e?7.6:9.6)-1.9*s);let p=1-Math.exp(-(1.8*l));o.position.x+=(c.x-o.position.x)*p,o.position.y+=(c.y-o.position.y)*p,o.position.z+=(c.z-o.position.z)*p,o.lookAt(i.current)}),null}function u({reduced:e,motion:t}){let r=(0,n.useRef)(null),a=(0,n.useRef)(null),i=(0,n.useRef)(null),[c,p]=(0,n.useState)(null);(0,n.useEffect)(()=>{let e=function(){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");if(!t)return new l.GOR(e);let r=t.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255, 244, 214, 1)"),r.addColorStop(.16,"rgba(255, 210, 122, 0.72)"),r.addColorStop(.42,"rgba(91, 63, 166, 0.22)"),r.addColorStop(1,"rgba(3, 3, 8, 0)"),t.fillStyle=r,t.fillRect(0,0,128,128);let o=new l.GOR(e);return o.colorSpace=l.er$,o}();return p(e),()=>e.dispose()},[]);let d=c?(0,o.jsx)("primitive",{object:c,attach:"map"}):null;return(0,s.F)((o,n)=>{let l=r.current;if(!l)return;let s=e?0:.55*t.current.x,c=e?-1.75:-1.75+.4*t.current.y;if(l.position.x+=(s-l.position.x)*Math.min(1,1.6*n),l.position.y+=(c-l.position.y)*Math.min(1,1.6*n),l.position.z=-(1.2*t.current.scroll),a.current&&(a.current.rotation.z+=.035*!e*n,a.current.rotation.x=Math.PI/2+(e?0:.22*Math.sin(.17*o.clock.elapsedTime))),i.current){let t=e?1:1+.045*Math.sin(.55*o.clock.elapsedTime);i.current.scale.setScalar(6.2*t),i.current.material.opacity=e?.4:.34+.035*Math.sin(.4*o.clock.elapsedTime)}}),(0,o.jsxs)("group",{ref:r,position:[0,-1.75,0],children:[(0,o.jsxs)("sprite",{ref:i,position:[0,0,0],children:[d,(0,o.jsx)("spriteMaterial",{color:"#FFD27A",transparent:!0,opacity:.4,blending:l.EZo,depthWrite:!1})]}),(0,o.jsxs)("mesh",{children:[(0,o.jsx)("sphereGeometry",{args:[.3,32,32]}),(0,o.jsx)("meshBasicMaterial",{color:"#FFD27A",toneMapped:!1})]}),(0,o.jsxs)("mesh",{ref:a,rotation:[Math.PI/2,0,0],children:[(0,o.jsx)("torusGeometry",{args:[1.12,.006,8,160]}),(0,o.jsx)("meshBasicMaterial",{color:"#9FD8FF",transparent:!0,opacity:.26})]}),(0,o.jsxs)("mesh",{rotation:[0,0,0],children:[(0,o.jsx)("torusGeometry",{args:[.62,.004,8,120]}),(0,o.jsx)("meshBasicMaterial",{color:"#F4F1FF",transparent:!0,opacity:.16})]})]})}let p=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,d=`
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uParallax;
  uniform float uOpacity;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = p * 2.03 + vec2(11.7, 9.2);
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(1.35, 1.0);
    vec2 drift = vec2(uTime * 0.008, -uTime * 0.005);

    float broad = fbm(p * 2.15 + drift);
    float fine = fbm(p * 4.4 - drift * 1.7);

    vec3 deep = vec3(0.012, 0.018, 0.062);
    vec3 blue = vec3(0.043, 0.063, 0.188);
    vec3 purple = vec3(0.196, 0.122, 0.400);

    vec3 color = mix(deep, blue, smoothstep(0.22, 0.82, broad));
    color = mix(color, purple, smoothstep(0.52, 0.96, fine) * 0.72);

    float glow = smoothstep(0.34, 0.9, broad) * 0.62;
    float edge = smoothstep(0.08, 0.72, distance(uv, vec2(0.5)));
    float alpha = glow * (1.0 - edge * 0.72) * uOpacity;

    gl_FragColor = vec4(color * (1.0 + glow * 1.6), alpha);
  }
`;function h({position:e,rotation:t,scale:r,opacity:a,reduced:i,motion:c}){let u=(0,n.useRef)(null),m=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uParallax:{value:new l.I9Y},uOpacity:{value:a}},vertexShader:p,fragmentShader:d,transparent:!0,depthWrite:!1,side:l.$EB,blending:l.EZo,toneMapped:!1}),[a]);return(0,n.useEffect)(()=>()=>m.dispose(),[m]),(0,s.F)((t,r)=>{let o=u.current;if(!o)return;let a=i?0:2.4*c.current.x,n=i?0:1.5*c.current.y;o.position.x+=(a-o.position.x)*Math.min(1,1.2*r),o.position.y+=(n-o.position.y)*Math.min(1,1.2*r),o.position.z=e[2]-2.5*c.current.scroll,i||(m.uniforms.uTime.value=t.clock.elapsedTime,m.uniforms.uParallax.value.set(c.current.x,c.current.y))}),(0,o.jsx)("group",{ref:u,position:e,rotation:t,scale:r,children:(0,o.jsxs)("mesh",{frustumCulled:!1,children:[(0,o.jsx)("planeGeometry",{args:[1,1]}),(0,o.jsx)("primitive",{object:m,attach:"material"})]})})}function m({mobile:e,reduced:t,motion:r}){let a=(0,n.useMemo)(()=>e?[{key:"near",position:[0,0,-42],scale:[88,62,1],opacity:.52,rotation:[0,.18,0]},{key:"far",position:[0,0,-86],scale:[130,88,1],opacity:.34,rotation:[0,-.24,0]}]:[{key:"near",position:[0,0,-42],scale:[92,66,1],opacity:.56,rotation:[0,.18,0]},{key:"far",position:[0,0,-88],scale:[142,96,1],opacity:.36,rotation:[0,-.24,0]}],[e]);return(0,o.jsx)("group",{children:a.map(e=>(0,o.jsx)(h,{position:e.position,rotation:e.rotation,scale:e.scale,opacity:e.opacity,reduced:t,motion:r},e.key))})}function f(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),r=new l.GOR(e);if(!t)return r;let o=t.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255, 255, 255, 1)"),o.addColorStop(.18,"rgba(255, 232, 190, 0.95)"),o.addColorStop(.45,"rgba(255, 210, 122, 0.34)"),o.addColorStop(1,"rgba(255, 210, 122, 0)"),t.fillStyle=o,t.fillRect(0,0,64,64),r.colorSpace=l.er$,r}function v({mobile:e,reduced:t,motion:r}){let a=(0,n.useRef)(null),i=(0,n.useRef)([]),c=(0,n.useRef)(0),u=(0,n.useRef)(0),p=(0,n.useRef)(e?2.2:3.2),d=(0,n.useMemo)(f,[]);return(0,n.useEffect)(()=>{let t=a.current;if(!t)return;let r=[],o=e?3:5;for(let e=0;e<o;e+=1){let e=new l.bdM(1,1),o=new l.BKk({uniforms:{uOpacity:{value:0},uColor:{value:new l.Q1f(0xfff0d8)}},vertexShader:`
          varying vec2 vUv;

          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          varying vec2 vUv;
          uniform float uOpacity;
          uniform vec3 uColor;

          void main() {
            float x = vUv.x;
            float along = smoothstep(0.0, 0.12, x) * smoothstep(1.0, 0.82, x);
            float across = 1.0 - smoothstep(0.32, 0.5, abs(vUv.y - 0.5) * 2.0);
            float head = pow(x, 1.8);
            float alpha = along * across * (0.22 + 0.9 * head) * uOpacity;

            gl_FragColor = vec4(uColor * alpha * 1.9, alpha);
          }
        `,transparent:!0,depthWrite:!1,side:l.$EB,blending:l.EZo,toneMapped:!1}),a=new l.eaF(e,o);a.visible=!1;let i=new l.RoJ({map:d,color:0xffe7bd,transparent:!0,opacity:0,blending:l.EZo,depthWrite:!1}),n=new l.kxk(i);n.visible=!1,t.add(a),t.add(n),r.push({mesh:a,head:n,material:o,headMaterial:i,start:new l.Pq0,end:new l.Pq0,direction:new l.Pq0(0,0,-1),life:1,elapsed:0,length:8})}return i.current=r,u.current=0,p.current=e?2.2:3.2,()=>{r.forEach(e=>{e.mesh.geometry.dispose(),e.material.dispose(),e.headMaterial.dispose(),t.remove(e.mesh),t.remove(e.head)}),i.current=[]}},[e,d]),(0,n.useEffect)(()=>{t&&i.current.forEach(e=>{e.mesh.visible=!1,e.head.visible=!1})},[t]),(0,s.F)((o,n)=>{if(t)return;a.current&&(a.current.visible=!0);let s=i.current;if(0===s.length)return;if(u.current+=n,u.current>=p.current){u.current=0,p.current=e?1.6+2.1*Math.random():2.2+2.8*Math.random();let t=s[c.current%s.length];c.current+=1;let r=new l.Pq0((Math.random()-.42)*38,16+20*Math.random(),-24-40*Math.random()),o=new l.Pq0(r.x+30+34*Math.random(),-24-22*Math.random(),-10-24*Math.random()),a=o.clone().sub(r).normalize();t.start.copy(r),t.end.copy(o),t.direction.copy(a),t.life=.9+.7*Math.random(),t.elapsed=0,t.length=6+9*Math.random(),t.mesh.quaternion.setFromUnitVectors(new l.Pq0(1,0,0),a),t.mesh.scale.set(t.length,.055+.055*Math.random(),1),t.material.uniforms.uColor.value.setHex(.32>Math.random()?0xffd9a0:0xfff4e4),t.mesh.visible=!0,t.head.visible=!0}let d=new l.Pq0;s.forEach(e=>{let t;if(!e.mesh.visible)return;e.elapsed+=n;let r=Math.min(1,e.elapsed/e.life);if(r>=1){e.mesh.visible=!1,e.head.visible=!1;return}d.lerpVectors(e.start,e.end,r*r*(3-2*r)),e.mesh.position.copy(d).addScaledVector(e.direction,-(.5*e.length)),e.head.position.copy(d);let o=Math.min(1,e.elapsed/.16)*(1-(t=Math.min(1,Math.max(0,(r-.72)/.28)))*t*(3-2*t))*.95;e.material.uniforms.uOpacity.value=o,e.headMaterial.opacity=o,e.head.scale.setScalar(1.35+(1-r)*1.9)}),r.current.scroll>.96&&(u.current=Math.min(u.current,.4*p.current))}),(0,o.jsx)("group",{ref:a})}function x({mobile:e,reduced:t,motion:r}){let a=(0,n.useRef)(null),{size:i,viewport:c}=(0,s.D)(),u=e?58:42,p=e?1300:2600,{positions:d,sizes:h,phases:m,colors:f}=(0,n.useMemo)(()=>{let e=new Float32Array(3*p),t=new Float32Array(p),r=new Float32Array(p),o=new Float32Array(3*p);for(let a=0;a<p;a+=1){let i,n,l,s=26+70*Math.random(),c=Math.random()*Math.PI*2,u=2*Math.random()-1,p=Math.sqrt(Math.max(0,1-u*u));e[3*a]=s*p*Math.cos(c),e[3*a+1]=s*u*.8,e[3*a+2]=-14-s*p*Math.sin(c)*.6,t[a]=.075+Math.random()*Math.random()*.24,r[a]=Math.random()*Math.PI*2;let d=Math.random();d<.12?(i=1,n=.82,l=.48):(d<.3?(i=.62,n=.8):(i=.96,n=.95),l=1);let h=.72+.78*Math.random();o[3*a]=i*h,o[3*a+1]=n*h,o[3*a+2]=l*h}return{positions:e,sizes:t,phases:r,colors:o}},[p]),v=(0,n.useMemo)(()=>{let e=new l.LoY;return e.setAttribute("position",new l.THS(d,3)),e.setAttribute("aSize",new l.THS(h,1)),e.setAttribute("aPhase",new l.THS(m,1)),e.setAttribute("aColor",new l.THS(f,3)),e.boundingSphere??=new l.iyt(new l.Pq0(0,0,-40),120),e},[f,m,d,h]),g=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uParallax:{value:new l.I9Y},uScale:{value:1}},vertexShader:`
          uniform float uTime;
          uniform vec2 uParallax;
          uniform float uScale;

          attribute float aSize;
          attribute float aPhase;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec3 p = position;
            p.x += uParallax.x * 1.4;
            p.y += uParallax.y * 1.0;

            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
            float twinkle = 0.74 + 0.26 * sin(uTime * 0.85 + aPhase);
            twinkle *= 0.94 + 0.06 * sin(uTime * 0.23 + aPhase * 1.7);

            vColor = aColor;
            vAlpha = twinkle;
            gl_PointSize = aSize * uScale / max(1.0, -mvPosition.z);
            gl_Position = projectionMatrix * mvPosition;
          }
        `,fragmentShader:`
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec2 pointUv = gl_PointCoord - 0.5;
            float distanceToCenter = length(pointUv);
            float alpha = smoothstep(0.5, 0.02, distanceToCenter) * vAlpha;

            if (alpha < 0.008) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.25 + 1.6 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,blending:l.EZo}),[]);return(0,n.useEffect)(()=>{let e=()=>{let e=i.height*c.dpr;g.uniforms.uScale.value=.5*e/Math.tan(u*Math.PI/360)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[u,g,i.height,c.dpr]),(0,n.useEffect)(()=>()=>{v.dispose(),g.dispose()},[v,g]),(0,s.F)((e,o)=>{let i=t?0:r.current.x,n=t?0:r.current.y,l=a.current;l&&(l.position.x+=(.9*i-l.position.x)*Math.min(1,2.2*o),l.position.y+=(.65*n-l.position.y)*Math.min(1,2.2*o),l.position.z=-(1.8*r.current.scroll),g.uniforms.uTime.value=t?0:e.clock.elapsedTime,g.uniforms.uParallax.value.set(t?0:r.current.x,t?0:r.current.y))}),(0,o.jsx)("group",{ref:a,children:(0,o.jsx)("points",{geometry:v,material:g})})}function g({reduced:e,motion:t}){let[r,s]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let e=window.matchMedia("(max-width: 720px)"),t=()=>s(e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),(0,o.jsxs)(a.Hl,{camera:{position:[0,.4,r?7.6:9.6],fov:r?58:42,near:.1,far:240},dpr:r?[1,1.5]:[1,1.75],gl:{alpha:!0,antialias:!0,powerPreference:"high-performance",toneMapping:l.FV,toneMappingExposure:1.08,outputColorSpace:l.er$},children:[(0,o.jsx)("fog",{attach:"fog",args:["#030308",30,130]}),(0,o.jsxs)(n.Suspense,{fallback:null,children:[(0,o.jsx)(m,{mobile:r,reduced:e,motion:t}),(0,o.jsx)(x,{mobile:r,reduced:e,motion:t}),(0,o.jsx)(u,{reduced:e,motion:t}),(0,o.jsx)(v,{mobile:r,reduced:e,motion:t}),(0,o.jsx)(c,{mobile:r,reduced:e,motion:t})]}),(0,o.jsxs)(i.s0,{children:[(0,o.jsx)(i.mK,{luminanceThreshold:.92,luminanceSmoothing:.35,radius:.75,height:r?280:520}),!r&&(0,o.jsx)(i.Jp,{}),(0,o.jsx)(i.fE,{offset:1.15,darkness:.9})]})]})}}}]);