"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[7551],{7551:(e,t,o)=>{o.r(t),o.d(t,{default:()=>p});var i=o(5155),a=o(6275),r=o(602),n=o(2115);function l(){return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)("ambientLight",{intensity:.45}),(0,i.jsx)("directionalLight",{position:[4,6,5],intensity:1.1,color:"#f4f1ff"}),(0,i.jsx)("pointLight",{position:[0,2,3],intensity:80,distance:18,color:"#ffd27a"}),(0,i.jsx)("pointLight",{position:[-3,-1,-2],intensity:40,distance:16,color:"#5b3fa6"})]})}var s=o(5860),c=o(5269);function u(){let e=(0,n.useRef)(null),t=(0,n.useMemo)(()=>new c.BKk({uniforms:{uTime:{value:0}},vertexShader:`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uTime;
          varying vec2 vUv;

          float hash(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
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
            for (int i = 0; i < 5; i++) {
              value += amplitude * noise(p);
              p = p * 2.03 + vec2(17.1, 9.2);
              amplitude *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 uv = vUv;
            vec2 p = (uv - 0.5) * vec2(14.0, 9.0);
            float t = uTime * 0.012;
            float n = fbm(p + vec2(t, -t * 0.7));
            float n2 = fbm(p * 2.1 - vec2(t * 1.4, t * 0.5));

            vec3 deep = vec3(0.004, 0.007, 0.030);
            vec3 blue = vec3(0.030, 0.060, 0.220);
            vec3 purple = vec3(0.180, 0.100, 0.550);
            vec3 gold = vec3(1.0, 0.80, 0.50);

            vec3 color = mix(deep, blue, smoothstep(0.25, 0.75, n));
            color = mix(color, purple, smoothstep(0.45, 0.90, n2) * 0.9);

            float haze = fbm(p * 0.65 - vec2(t * 0.6, t * 0.3));
            color *= mix(0.35, 1.0, smoothstep(0.25, 0.85, haze));

            float glow = exp(-length((uv - vec2(0.50, 0.45)) * vec2(1.0, 0.9)) * 2.6);
            color += gold * glow * 0.16;

            float band = smoothstep(0.48, 0.52, sin((uv.y - 0.5) * 9.0 + n * 4.0 + t * 2.0));
            color += vec3(0.30, 0.20, 0.60) * band * 0.05;

            float vignette = smoothstep(1.0, 0.42, length((uv - 0.5) * vec2(1.0, 0.9)));
            color *= mix(0.45, 1.0, vignette);

            gl_FragColor = vec4(color, 1.0);
          }
        `,side:c.$EB,depthWrite:!1,depthTest:!0}),[]);return(0,s.F)(t=>{e.current.uniforms.uTime.value=t.clock.elapsedTime}),(0,i.jsxs)("mesh",{position:[0,0,-45],children:[(0,i.jsx)("planeGeometry",{args:[140,90]}),(0,i.jsx)("primitive",{object:t,attach:"material",ref:e})]})}function f(){let e=(0,s.D)(e=>e.camera),t=(0,n.useRef)(new c.Pq0(0,1.2,-10)),o=(0,n.useRef)(new c.Pq0),i=(0,n.useRef)(new c.Pq0);return(0,s.F)(a=>{let r=a.clock.elapsedTime%34/34,n=r<.5?2*r:2-2*r;o.current.set(6*Math.sin(n*Math.PI),1.8+1.2*Math.sin(n*Math.PI*2),18-38*n),e.position.lerp(o.current,.035),i.current.set(0,1.2+.5*Math.sin(n*Math.PI*2),e.position.z-20),t.current.lerp(i.current,.04),e.lookAt(t.current)}),null}function v({count:e=900}){let t=(0,n.useRef)(null),o=(0,n.useRef)(null),{positions:a,colors:r,sizes:l}=(0,n.useMemo)(()=>{let t,o=(t=5929502,()=>{t|=0;let e=Math.imul((t=t+0x6d2b79f5|0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}),i=new Float32Array(3*e),a=new Float32Array(3*e),r=new Float32Array(e),n=[new c.Q1f("#8b6cff"),new c.Q1f("#6f4bd8"),new c.Q1f("#4f8cff"),new c.Q1f("#ffcf8a"),new c.Q1f("#f4f1ff")];for(let t=0;t<e;t+=1){let e=o()*Math.PI*2,l=Math.acos(2*o()-1),s=20*Math.pow(o(),.55),c=-30+42*o();i[3*t]=s*Math.sin(l)*Math.cos(e)*1.8,i[3*t+1]=s*Math.cos(l)*.72,i[3*t+2]=c;let u=n[Math.floor(o()*n.length)],f=.55+.75*o();a[3*t]=u.r*f,a[3*t+1]=u.g*f,a[3*t+2]=u.b*f,r[t]=.6+2.8*Math.pow(o(),2.4),o()>.995&&(r[t]=5+3*o())}return{positions:i,colors:a,sizes:r}},[e]),u=(0,n.useMemo)(()=>new c.BKk({uniforms:{uTime:{value:0},uPixelRatio:{value:1},uMap:{value:function(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d");if(!t)return new c.GOR(e);let o=t.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.22,"rgba(255,255,255,0.85)"),o.addColorStop(.55,"rgba(255,255,255,0.22)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,64,64);let i=new c.GOR(e);return i.colorSpace=c.er$,i}()}},vertexShader:`
          uniform float uTime;
          uniform float uPixelRatio;
          attribute float aSize;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vColor = aColor;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = aSize * uPixelRatio * (220.0 / max(1.0, -mvPosition.z));
            gl_Position = projectionMatrix * mvPosition;
            vAlpha = smoothstep(0.0, 1.0, clamp(-mvPosition.z / 55.0, 0.0, 1.0));
          }
        `,fragmentShader:`
          uniform sampler2D uMap;
          uniform float uTime;
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 texel = texture2D(uMap, gl_PointCoord);
            if (texel.a < 0.012) discard;
            gl_FragColor = vec4(vColor, texel.a * vAlpha * 0.8);
          }
        `,transparent:!0,blending:c.EZo,depthWrite:!1,depthTest:!0}),[]);return(0,s.F)((e,i)=>{let a=t.current;if(!a)return;let r=e.clock.elapsedTime;a.rotation.y+=.006*i,a.rotation.x=.035*Math.sin(.045*r),a.position.x=1.4*Math.sin(.031*r),o.current.uniforms.uTime.value=r,o.current.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}),(0,i.jsx)("group",{ref:t,children:(0,i.jsxs)("points",{children:[(0,i.jsxs)("bufferGeometry",{children:[(0,i.jsx)("bufferAttribute",{attach:"attributes-position",args:[a,3]}),(0,i.jsx)("bufferAttribute",{attach:"attributes-aColor",args:[r,3]}),(0,i.jsx)("bufferAttribute",{attach:"attributes-aSize",args:[l,1]})]}),(0,i.jsx)("primitive",{object:u,attach:"material",ref:o})]})})}function h({count:e=3500}){let t=(0,n.useRef)(null),o=(0,n.useRef)({x:0,y:0}),a=(0,n.useMemo)(()=>{let t=new Float32Array(3*e);for(let o=0;o<e;o+=1){let e=14+24*Math.random(),i=Math.random()*Math.PI*2,a=Math.acos(2*Math.random()-1);t[3*o]=e*Math.sin(a)*Math.cos(i),t[3*o+1]=e*Math.cos(a)*.55,t[3*o+2]=e*Math.sin(a)*Math.sin(i)}return t},[]);return(0,s.F)((e,i)=>{let a=t.current;a&&(a.rotation.y+=.012*i,a.position.x+=(o.current.x-a.position.x)*.035,a.position.y+=(o.current.y-a.position.y)*.035)}),(0,i.jsx)("group",{ref:t,children:(0,i.jsxs)("points",{children:[(0,i.jsx)("bufferGeometry",{children:(0,i.jsx)("bufferAttribute",{attach:"attributes-position",args:[a,3]})}),(0,i.jsx)("pointsMaterial",{color:"#f4f1ff",size:.055,sizeAttenuation:!0,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1})]})})}function p(){let[e,t]=(0,n.useState)(!1),o=(0,n.useRef)(null);return(0,n.useEffect)(()=>{let e=window.matchMedia("(max-width: 720px)"),o=()=>t(e.matches);return o(),e.addEventListener("change",o),()=>e.removeEventListener("change",o)},[]),(0,n.useEffect)(()=>{let e=o.current;if(!e)return;let t=0,i=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))};i();let a=new ResizeObserver(i);return a.observe(e),()=>{cancelAnimationFrame(t),a.disconnect()}},[]),(0,i.jsx)("div",{ref:o,className:"universe-canvas",children:(0,i.jsxs)(a.Hl,{camera:{position:[0,1.8,7],fov:42},dpr:e?[1,1.75]:[1,2],gl:{antialias:!0,powerPreference:"high-performance"},children:[(0,i.jsx)("color",{attach:"background",args:["#030308"]}),(0,i.jsx)("fog",{attach:"fog",args:["#030308",12,30]}),(0,i.jsx)(l,{}),(0,i.jsx)(h,{count:e?1400:3500}),(0,i.jsx)(u,{}),(0,i.jsx)(v,{count:e?450:800}),(0,i.jsx)(f,{}),(0,i.jsx)(r.s0,{children:(0,i.jsx)(r.mK,{luminanceThreshold:.65,luminanceSmoothing:.2,height:320})})]})})}}}]);