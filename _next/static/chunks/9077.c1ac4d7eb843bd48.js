"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9077],{9077:(e,t,a)=>{a.r(t),a.d(t,{default:()=>j});var r=a(5155),o=a(6275),i=a(602),n=a(2115),l=a(5860);function s({startTime:e,reduced:t}){let a=(0,l.D)(e=>e.camera);return(0,l.F)(()=>{let r,o=t?3.6:Math.max(0,(performance.now()-e)/1e3);if(t){a.position.set(0,1.2,8),a.fov=42,a.updateProjectionMatrix(),a.lookAt(0,.4,0);return}let i=(r=Math.min(1,o/3.4))<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;a.position.set(0,1.7-.8*i,12-6.8*i),a.fov=42+12*i,a.updateProjectionMatrix(),a.lookAt(0,.75-.5*i,0)}),null}var c=a(5269);function u(e,t,a){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");if(!o)return new c.GOR(r);a(o);let i=new c.GOR(r);return i.colorSpace=c.er$,i.needsUpdate=!0,i}function f(){return"u"<typeof document?new c.gPd:u(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.95)"),t.addColorStop(.45,"rgba(255,255,255,0.34)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}function d({startTime:e,reduced:t}){let a=(0,n.useRef)(null),o=(0,n.useRef)(null),i=(0,n.useRef)(null),s=(0,n.useRef)(null),f=(0,n.useRef)(null),p=(0,n.useMemo)(()=>new c.RoJ({map:"u"<typeof document?new c.gPd:u(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,250,235,1)"),t.addColorStop(.1,"rgba(255,210,122,0.95)"),t.addColorStop(.28,"rgba(255,180,120,0.42)"),t.addColorStop(.5,"rgba(159,216,255,0.16)"),t.addColorStop(.75,"rgba(91,63,166,0.06)"),t.addColorStop(1,"rgba(3,3,8,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}),color:"#ffd27a",transparent:!0,opacity:.62,blending:c.EZo,depthWrite:!1,toneMapped:!1}),[]);return(0,l.F)((r,n)=>{let l=t?3.6:Math.max(0,(performance.now()-e)/1e3),c=1-Math.pow(1-Math.min(1,Math.max(0,l/3.1)),3),u=1+.018*Math.sin(1.7*l)*c;a.current&&a.current.scale.setScalar((.06+.94*c)*u),o.current&&o.current.scale.setScalar(2+5*c),i.current&&(i.current.intensity=8+90*c),s.current&&(s.current.rotation.z+=.12*n),f.current&&(f.current.rotation.z-=.08*n)}),(0,r.jsxs)("group",{ref:a,children:[(0,r.jsxs)("mesh",{children:[(0,r.jsx)("sphereGeometry",{args:[1,32,24]}),(0,r.jsx)("meshBasicMaterial",{color:"#ffd27a",toneMapped:!1})]}),(0,r.jsxs)("mesh",{scale:.42,children:[(0,r.jsx)("sphereGeometry",{args:[1,24,18]}),(0,r.jsx)("meshBasicMaterial",{color:"#fff8e8",toneMapped:!1})]}),(0,r.jsxs)("mesh",{ref:s,rotation:[1.2,.3,0],children:[(0,r.jsx)("torusGeometry",{args:[1.9,.008,8,128]}),(0,r.jsx)("meshBasicMaterial",{color:"#9fd8ff",transparent:!0,opacity:.34,blending:c.EZo,depthWrite:!1,toneMapped:!1})]}),(0,r.jsxs)("mesh",{ref:f,rotation:[.9,-.5,.4],children:[(0,r.jsx)("torusGeometry",{args:[2.5,.005,6,128]}),(0,r.jsx)("meshBasicMaterial",{color:"#ffd27a",transparent:!0,opacity:.16,blending:c.EZo,depthWrite:!1,toneMapped:!1})]}),(0,r.jsx)("sprite",{ref:o,scale:[8,8,1],children:(0,r.jsx)("primitive",{object:p,attach:"material"})}),(0,r.jsx)("pointLight",{ref:i,color:"#ffd27a",intensity:8,distance:45,decay:2})]})}let p=e=>Math.min(1,Math.max(0,e));function m(e,t,a){return new c.BKk({uniforms:{uTime:{value:0},uOpacity:{value:e},uTint:{value:new c.Q1f(t)},uGlow:{value:a}},vertexShader:`
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uTint;
      uniform float uGlow;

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
        vec2 p = (uv - 0.5) * vec2(16.0, 10.0);
        float t = uTime * 0.08;

        float n = fbm(p + vec2(t, -t * 0.7));
        float n2 = fbm(p * 1.9 - vec2(t * 1.3, t * 0.6) + 7.0);
        float haze = fbm(p * 0.7 + vec2(-t * 0.5, t * 0.3));

        vec3 color = mix(
          vec3(0.006, 0.010, 0.035),
          vec3(0.02, 0.08, 0.26),
          smoothstep(0.2, 0.8, n)
        );
        color = mix(color, uTint * 0.9, smoothstep(0.45, 0.95, n2) * 0.9);
        color *= mix(0.55, 1.15, smoothstep(0.2, 0.9, haze));

        float glow = exp(-length((uv - vec2(0.5, 0.46)) * vec2(1.0, 0.9)) * 2.2);
        color += vec3(1.0, 0.82, 0.55) * glow * uGlow;

        float vignette = 1.0 - smoothstep(0.45, 1.05, length((uv - 0.5) * vec2(1.0, 0.9)));
        color *= mix(0.55, 1.0, vignette);

        float cloud = smoothstep(0.18, 0.85, n * 0.7 + n2 * 0.3);
        gl_FragColor = vec4(color, uOpacity * (0.35 + 0.65 * cloud));
      }
    `,transparent:!0,depthWrite:!1,side:c.$EB})}function h({startTime:e,reduced:t,mobile:a}){let o=(0,n.useMemo)(()=>[m(0,"#6f4bd8",.18),m(0,"#4f8cff",.1)],[]);return(0,l.F)(()=>{let a=t?3.6:Math.max(0,(performance.now()-e)/1e3),r=t?1:p((a-.9)/2.6),i=t?1:p((a-1.3)/2.4);o[0].uniforms.uTime.value=.045*a,o[0].uniforms.uOpacity.value=r,o[1].uniforms.uTime.value=.035*a,o[1].uniforms.uOpacity.value=i}),(0,r.jsxs)("group",{children:[(0,r.jsxs)("mesh",{position:[0,0,-46],children:[(0,r.jsx)("planeGeometry",{args:[170,110]}),(0,r.jsx)("primitive",{object:o[0],attach:"material"})]}),!a&&(0,r.jsxs)("mesh",{position:[18,-14,-64],rotation:[0,.6,.15],children:[(0,r.jsx)("planeGeometry",{args:[150,100]}),(0,r.jsx)("primitive",{object:o[1],attach:"material"})]})]})}let v=new c.Pq0(-16,8,-26),x=new c.Pq0(-3,12,-22),g=new c.Pq0(14,-7,-18);function b({startTime:e,reduced:t}){let a=(0,n.useRef)(null),o=(0,n.useMemo)(()=>new c.RoJ({map:function(){if("u"<typeof document)return new c.gPd;let e=document.createElement("canvas");e.width=128,e.height=32;let t=e.getContext("2d");if(!t)return new c.GOR(e);let a=t.createLinearGradient(0,0,128,0);a.addColorStop(0,"rgba(255,210,122,0)"),a.addColorStop(.42,"rgba(159,216,255,0.07)"),a.addColorStop(.76,"rgba(255,210,122,0.5)"),a.addColorStop(.92,"rgba(255,244,214,0.95)"),a.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=a,t.fillRect(0,0,128,32);let r=t.createRadialGradient(122,16,0,122,16,18);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.34,"rgba(255,244,214,0.82)"),r.addColorStop(1,"rgba(255,210,122,0)"),t.fillStyle=r,t.fillRect(104,0,24,32);let o=new c.GOR(e);return o.colorSpace=c.er$,o.needsUpdate=!0,o}(),color:"#ffe9c4",transparent:!0,blending:c.EZo,depthWrite:!1,toneMapped:!1}),[]),i=(0,n.useMemo)(()=>new c.RoJ({map:f(),color:"#ffffff",transparent:!0,blending:c.EZo,depthWrite:!1,toneMapped:!1}),[]);return(0,l.F)(()=>{if(!a.current)return;if(t){a.current.visible=!1;return}let r=(Math.max(0,(performance.now()-e)/1e3)-1.95)/.95;if(r<=0||r>=1){a.current.visible=!1;return}a.current.visible=!0;let n=r*r,l=1-n,s=l*l*v.x+2*l*n*x.x+n*n*g.x,c=l*l*v.y+2*l*n*x.y+n*n*g.y,u=l*l*v.z+2*l*n*x.z+n*n*g.z,f=2*l*(x.x-v.x)+2*n*(g.x-x.x),d=2*l*(x.y-v.y)+2*n*(g.y-x.y);a.current.position.set(s,c,u),a.current.rotation.z=Math.atan2(d,f);let p=Math.min(1,r/.12)*Math.min(1,(1-r)/.18);o.opacity=.95*p,i.opacity=p}),(0,r.jsxs)("group",{ref:a,visible:!1,children:[(0,r.jsx)("sprite",{position:[-5.5,0,0],scale:[11,1.2,1],children:(0,r.jsx)("primitive",{object:o,attach:"material"})}),(0,r.jsx)("sprite",{scale:[1.6,1.6,1],children:(0,r.jsx)("primitive",{object:i,attach:"material"})})]})}function M({startTime:e,reduced:t,count:a}){let o=(0,n.useRef)(null),i=(0,n.useMemo)(()=>{let e,t=(e=335073,()=>{e|=0;let t=Math.imul((e=e+0x6d2b79f5|0)^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/0x100000000}),r=new Float32Array(3*a),o=new Float32Array(3*a),i=new Float32Array(a),n=new Float32Array(a),l=new Float32Array(a),s=new Float32Array(a),u=new Float32Array(3*a),f=[new c.Q1f("#f4f1ff"),new c.Q1f("#9fd8ff"),new c.Q1f("#8b6cff"),new c.Q1f("#6f4bd8"),new c.Q1f("#ffd27a")];for(let e=0;e<a;e+=1){let a=t()*Math.PI*2,c=Math.acos(2*t()-1),d=Math.sin(c),p=d*Math.cos(a),m=.72*Math.cos(c),h=d*Math.sin(a),v=Math.hypot(p,m,h)||1;o[3*e]=p/v,o[3*e+1]=m/v,o[3*e+2]=h/v;let x=2.5+4.5*t();i[e]=x,n[e]=24+32*Math.pow(t(),.7),l[e]=.55*t(),s[e]=.65+1.9*Math.pow(t(),2.4),t()>.992&&(s[e]=3.6);let g=f[Math.floor(t()*f.length)],b=.55+.7*t();u[3*e]=g.r*b,u[3*e+1]=g.g*b,u[3*e+2]=g.b*b,r[3*e]=o[3*e]*x,r[3*e+1]=o[3*e+1]*x,r[3*e+2]=o[3*e+2]*x}return{positions:r,dirs:o,starts:i,ends:n,delays:l,sizes:s,colors:u}},[a]),s=(0,n.useMemo)(()=>new c.BKk({uniforms:{uProgress:{value:0},uPixelRatio:{value:1},uMap:{value:f()}},vertexShader:`
          uniform float uProgress;
          uniform float uPixelRatio;

          attribute vec3 aDir;
          attribute float aStart;
          attribute float aEnd;
          attribute float aDelay;
          attribute float aSize;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          float easeOutCubic(float value) {
            return 1.0 - pow(1.0 - value, 3.0);
          }

          void main() {
            float local = clamp(
              (uProgress - aDelay) / max(0.001, 0.95 - aDelay),
              0.0,
              1.0
            );
            local = easeOutCubic(local);

            float radius = mix(aStart, aEnd, local);
            vec3 position = aDir * radius;
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);

            gl_Position = projectionMatrix * mvPosition;
            gl_PointSize = aSize * uPixelRatio * (220.0 / max(1.0, -mvPosition.z));

            vColor = aColor;
            float appear = 0.35 + 0.65 * smoothstep(0.0, 0.1, local);
            float fade = mix(0.7, 1.0, smoothstep(0.0, 0.45, uProgress));
            vAlpha = appear * fade;
          }
        `,fragmentShader:`
          uniform sampler2D uMap;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 texel = texture2D(uMap, gl_PointCoord);
            if (texel.a < 0.01) discard;
            gl_FragColor = vec4(vColor, texel.a * vAlpha);
          }
        `,transparent:!0,blending:c.EZo,depthWrite:!1,depthTest:!0,toneMapped:!1}),[]);return(0,l.F)(()=>{if(!o.current)return;let a=t?3.6:Math.max(0,(performance.now()-e)/1e3),r=t?1:Math.min(1,a/3.8);o.current.uniforms.uProgress.value=r,o.current.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}),(0,r.jsxs)("points",{frustumCulled:!1,children:[(0,r.jsxs)("bufferGeometry",{children:[(0,r.jsx)("bufferAttribute",{attach:"attributes-position",args:[i.positions,3]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aDir",args:[i.dirs,3]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aStart",args:[i.starts,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aEnd",args:[i.ends,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aDelay",args:[i.delays,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aSize",args:[i.sizes,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aColor",args:[i.colors,3]})]}),(0,r.jsx)("primitive",{object:s,attach:"material",ref:o})]})}function j({startTime:e,reduced:t}){let[a,l]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let e=window.matchMedia("(max-width: 720px)"),t=()=>l(e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),(0,r.jsxs)(o.Hl,{camera:{position:[0,1.6,11],fov:42},dpr:a?[1,1.75]:[1,2],gl:{antialias:!0,alpha:!1,powerPreference:"high-performance"},children:[(0,r.jsx)("color",{attach:"background",args:["#030308"]}),(0,r.jsx)(s,{startTime:e,reduced:t}),(0,r.jsx)(d,{startTime:e,reduced:t}),(0,r.jsx)(M,{startTime:e,reduced:t,count:a?1100:2600}),(0,r.jsx)(h,{startTime:e,reduced:t,mobile:a}),(0,r.jsx)(b,{startTime:e,reduced:t}),(0,r.jsx)(i.s0,{children:(0,r.jsx)(i.mK,{luminanceThreshold:.86,luminanceSmoothing:.2,height:a?240:420})})]})}}}]);