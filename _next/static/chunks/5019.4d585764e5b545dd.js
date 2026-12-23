"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[5019],{5019:(e,t,a)=>{a.r(t),a.d(t,{default:()=>I});var r=a(5155),o=a(6275),i=a(602),n=a(2115),l=a(5269),s=a(5860);function c({startTime:e,reduced:t}){let a=(0,s.D)(e=>e.camera);return(0,s.F)(()=>{let r,o=t?3.6:Math.max(0,(performance.now()-e)/1e3);if(t){a.position.set(0,1.2,8),a.fov=42,a.updateProjectionMatrix(),a.lookAt(0,.4,0);return}let i=(r=Math.min(1,o/3.4))<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2;a.position.set(0,1.7-.8*i,12-6.8*i),a.fov=42+12*i,a.updateProjectionMatrix(),a.lookAt(0,.75-.5*i,0)}),null}var u=a(8930),f=a(6619);let d=(0,f.h)("/scene1/models/glowing-sun-star.glb");function p(e){if(!(e instanceof l._4j))return e;let t=e.clone();return t.emissive=new l.Q1f(0xffb347),t.emissiveIntensity=2.4,t.metalness=0,t.roughness=1,t}function m(){let e=(0,u.p)(d),t=(0,n.useMemo)(()=>{let t=e.scene.clone(!0);return t.traverse(e=>{e.isMesh&&(e.material=Array.isArray(e.material)?e.material.map(p):p(e.material))}),t},[e]);return(0,r.jsx)("primitive",{object:t,scale:1.8})}function h(e,t){let a=43758.5453123*Math.sin(127.1*e+311.7*t);return a-Math.floor(a)}function v(e,t,a=5){let r=0,o=.5,i=1;for(let n=0;n<a;n+=1)r+=o*function(e,t){let a=Math.floor(e),r=Math.floor(t),o=e-a,i=t-r,n=o*o*(3-2*o),l=i*i*(3-2*i),s=h(a,r),c=h(a+1,r),u=h(a,r+1);return s+(c-s)*n+(u-s)*l+(s-c-u+h(a+1,r+1))*n*l}(e*i,t*i),i*=2.03,o*=.5;return r}function x(e,t,a){let r=document.createElement("canvas");r.width=e,r.height=t;let o=r.getContext("2d");if(!o)return new l.GOR(r);a(o);let i=new l.GOR(r);return i.colorSpace=l.er$,i.needsUpdate=!0,i}function g(){return"u"<typeof document?new l.gPd:x(64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.95)"),t.addColorStop(.45,"rgba(255,255,255,0.34)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64)})}function b(){if("u"<typeof document)return new l.gPd;let e=document.createElement("canvas");e.width=128,e.height=32;let t=e.getContext("2d");if(!t)return new l.GOR(e);let a=t.createLinearGradient(0,0,128,0);a.addColorStop(0,"rgba(255,210,122,0)"),a.addColorStop(.42,"rgba(159,216,255,0.07)"),a.addColorStop(.76,"rgba(255,210,122,0.5)"),a.addColorStop(.92,"rgba(255,244,214,0.95)"),a.addColorStop(1,"rgba(255,255,255,1)"),t.fillStyle=a,t.fillRect(0,0,128,32);let r=t.createRadialGradient(122,16,0,122,16,18);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.34,"rgba(255,244,214,0.82)"),r.addColorStop(1,"rgba(255,210,122,0)"),t.fillStyle=r,t.fillRect(104,0,24,32);let o=new l.GOR(e);return o.colorSpace=l.er$,o.needsUpdate=!0,o}function M({startTime:e,reduced:t}){let a=(0,n.useRef)(null),o=(0,n.useRef)(null),i=(0,n.useRef)(null),c=(0,n.useRef)(null),u=(0,n.useMemo)(()=>new l.RoJ({map:"u"<typeof document?new l.gPd:x(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,250,235,1)"),t.addColorStop(.1,"rgba(255,210,122,0.95)"),t.addColorStop(.28,"rgba(255,180,120,0.42)"),t.addColorStop(.5,"rgba(159,216,255,0.16)"),t.addColorStop(.75,"rgba(91,63,166,0.06)"),t.addColorStop(1,"rgba(3,3,8,0)"),e.fillStyle=t,e.fillRect(0,0,128,128)}),color:"#ffc98a",transparent:!0,opacity:.62,blending:l.EZo,depthWrite:!1,toneMapped:!1}),[]),f=(0,n.useMemo)(()=>new l.RoJ({map:g(),color:"#fff6e6",transparent:!0,opacity:.95,blending:l.EZo,depthWrite:!1,toneMapped:!1}),[]);return(0,s.F)(()=>{let r,n=t?3.6:Math.max(0,(performance.now()-e)/1e3),l=(r=Math.min(1,Math.max(0,n/3.1)))<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,s=1+.018*Math.sin(1.7*n)*l;a.current&&a.current.scale.setScalar((.06+.94*l)*s),o.current&&o.current.scale.setScalar(7+7*l),i.current&&i.current.scale.setScalar(1.8+1.6*l),c.current&&(c.current.intensity=24+400*l)}),(0,r.jsxs)("group",{ref:a,children:[(0,r.jsx)(n.Suspense,{fallback:(0,r.jsxs)("mesh",{children:[(0,r.jsx)("sphereGeometry",{args:[1,32,24]}),(0,r.jsx)("meshBasicMaterial",{color:"#ffd27a",toneMapped:!1})]}),children:(0,r.jsx)(m,{})}),(0,r.jsx)("sprite",{ref:o,scale:[7,7,1],children:(0,r.jsx)("primitive",{object:u,attach:"material"})}),(0,r.jsx)("sprite",{ref:i,scale:[1.8,1.8,1],children:(0,r.jsx)("primitive",{object:f,attach:"material"})}),(0,r.jsx)("pointLight",{ref:c,color:"#ffd27a",intensity:24,distance:0,decay:2})]})}function j(){let e=(0,n.useRef)(null),t=(0,n.useMemo)(()=>(function(){let e;if("u"<typeof document)return new l.gPd;let t=document.createElement("canvas");t.width=2048,t.height=1024;let a=t.getContext("2d");if(!a)return new l.GOR(t);a.fillStyle="#030308",a.fillRect(0,0,2048,1024);let r=(e=335073,()=>{e|=0;let t=Math.imul((e=e+0x6d2b79f5|0)^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/0x100000000}),o=["255,255,255","186,214,255","150,176,255","255,224,188","220,205,255"];for(let e=0;e<22e3;e+=1){let e=2048*r(),t=512+1024*Math.sin(e/2048*Math.PI*2.4)*.1,i=1024*(.1+.11*r()),n=t+(r()+r()-1)/2*i,l=Math.abs(n-t)/i;if(l>1)continue;let s=Math.pow(1-l,2.2)*(.24+.76*r()),c=.985>r()?.6+1.35*r():2.2,u=o[Math.floor(r()*o.length)];a.fillStyle=`rgba(${u},${s.toFixed(3)})`,a.fillRect(e,n,c,c)}for(let e=0;e<90;e+=1){let e=2048*r(),t=512+1024*Math.sin(e/2048*Math.PI*2.4)*.1+(r()-.5)*1024*.18,o=18+54*r(),i=a.createRadialGradient(e,t,0,e,t,o);i.addColorStop(0,"rgba(255,255,255,0.5)"),i.addColorStop(.25,"rgba(190,215,255,0.16)"),i.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=i,a.fillRect(e-o,t-o,2*o,2*o)}for(let e=0;e<64;e+=1){let e=2048*r(),t=512+1024*Math.sin(e/2048*Math.PI*2.4)*.1+(r()-.5)*1024*.3,o=28+130*r(),i=a.createRadialGradient(e,t,0,e,t,o);i.addColorStop(0,`rgba(2,3,10,${.22+.38*r()})`),i.addColorStop(1,"rgba(2,3,10,0)"),a.fillStyle=i,a.fillRect(e-o,t-o,2*o,2*o)}let i=new l.GOR(t);return i.colorSpace=l.er$,i.needsUpdate=!0,i})(),[]),a=(0,n.useMemo)(()=>g(),[]),o=(0,n.useMemo)(()=>{let e,t=new Float32Array(2700),a=new Float32Array(2700),r=(e=0x9e3779b9,()=>{e|=0;let t=Math.imul((e=e+0x6d2b79f5|0)^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/0x100000000}),o=[new l.Q1f("#ffffff"),new l.Q1f("#b9d4ff"),new l.Q1f("#96b0ff"),new l.Q1f("#ffe0bc"),new l.Q1f("#dccdff")];for(let e=0;e<900;e+=1){let i=100+70*r(),n=r()*Math.PI*2,l=Math.acos(2*r()-1),s=Math.sin(l);t[3*e]=s*Math.cos(n)*i,t[3*e+1]=Math.cos(l)*i*.8,t[3*e+2]=s*Math.sin(n)*i;let c=o[Math.floor(r()*o.length)],u=.45+.8*r();a[3*e]=c.r*u,a[3*e+1]=c.g*u,a[3*e+2]=c.b*u}return{positions:t,colors:a}},[]);return(0,s.F)((t,a)=>{e.current&&(e.current.rotation.y+=.004*a)}),(0,r.jsxs)("group",{ref:e,children:[(0,r.jsxs)("mesh",{renderOrder:-10,children:[(0,r.jsx)("sphereGeometry",{args:[170,64,32]}),(0,r.jsx)("meshBasicMaterial",{map:t,side:l.hsX,depthWrite:!1,fog:!1,toneMapped:!1})]}),(0,r.jsxs)("points",{children:[(0,r.jsxs)("bufferGeometry",{children:[(0,r.jsx)("bufferAttribute",{attach:"attributes-position",args:[o.positions,3]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-color",args:[o.colors,3]})]}),(0,r.jsx)("pointsMaterial",{map:a,size:4,sizeAttenuation:!0,transparent:!0,opacity:.9,vertexColors:!0,depthWrite:!1,blending:l.EZo,toneMapped:!1})]})]})}let w=e=>Math.min(1,Math.max(0,e));function y(e,t,a){return new l.BKk({uniforms:{uTime:{value:0},uOpacity:{value:e},uTint:{value:new l.Q1f(t)},uGlow:{value:a}},vertexShader:`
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
        float dust = fbm(p * 1.37 + vec2(4.0, -2.0) + t * 0.6);
        float dustMask = smoothstep(0.52, 0.88, dust);

        vec3 color = mix(
          vec3(0.006, 0.010, 0.035),
          vec3(0.012, 0.045, 0.16),
          smoothstep(0.2, 0.8, n)
        );
        color = mix(
          color,
          vec3(0.015, 0.09, 0.11),
          smoothstep(0.55, 0.95, n2) * 0.55
        );
        color = mix(color, uTint * 0.55, smoothstep(0.45, 0.95, n2) * 0.9);
        color *= mix(0.55, 1.15, smoothstep(0.2, 0.9, haze));
        color *= 1.0 - 0.55 * dustMask * smoothstep(0.15, 0.8, n);

        float glow = exp(-length((uv - vec2(0.5, 0.46)) * vec2(1.0, 0.9)) * 2.2);
        color += vec3(1.0, 0.82, 0.55) * glow * uGlow;

        float vignette = 1.0 - smoothstep(0.45, 1.05, length((uv - vec2(0.5)) * vec2(1.0, 0.9)));
        color *= mix(0.55, 1.0, vignette);

        float cloud = smoothstep(0.18, 0.85, n * 0.7 + n2 * 0.3);
        gl_FragColor = vec4(color, uOpacity * (0.2 + 0.52 * cloud));
      }
    `,transparent:!0,depthWrite:!1,side:l.$EB})}function S({startTime:e,reduced:t,mobile:a}){let o=(0,n.useMemo)(()=>[y(0,"#6f4bd8",.18),y(0,"#4f8cff",.1)],[]);return(0,s.F)(()=>{let a=t?3.6:Math.max(0,(performance.now()-e)/1e3),r=t?1:w((a-.9)/2.6),i=t?1:w((a-1.3)/2.4);o[0].uniforms.uTime.value=.045*a,o[0].uniforms.uOpacity.value=r,o[1].uniforms.uTime.value=.035*a,o[1].uniforms.uOpacity.value=i}),(0,r.jsxs)("group",{children:[(0,r.jsxs)("mesh",{position:[0,0,-46],children:[(0,r.jsx)("planeGeometry",{args:[170,110]}),(0,r.jsx)("primitive",{object:o[0],attach:"material"})]}),!a&&(0,r.jsxs)("mesh",{position:[18,-14,-64],rotation:[0,.6,.15],children:[(0,r.jsx)("planeGeometry",{args:[150,100]}),(0,r.jsx)("primitive",{object:o[1],attach:"material"})]})]})}let C=(0,f.h)("/scene1/models/planet-earth-globe.glb"),R=(0,f.h)("/scene1/models/ringed-gas-giant-planet.glb");function P(){let e=(0,n.useMemo)(()=>new l.BKk({vertexShader:`
          varying vec3 vNormal;
          varying vec3 vView;

          void main() {
            vNormal = normalize(normalMatrix * normal);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            vView = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,fragmentShader:`
          varying vec3 vNormal;
          varying vec3 vView;

          void main() {
            float fresnel = pow(
              1.0 - abs(dot(normalize(vNormal), normalize(vView))),
              2.4
            );
            gl_FragColor = vec4(
              vec3(0.36, 0.68, 1.0) * fresnel * 1.6,
              fresnel * 0.62
            );
          }
        `,transparent:!0,blending:l.EZo,depthWrite:!1,side:l.hB5}),[]);return(0,r.jsx)("primitive",{object:e,attach:"material"})}function A({mobile:e}){let t=(0,u.p)(C),a=(0,n.useRef)(null),o=(0,n.useRef)(null),i=(0,n.useMemo)(()=>(function(){if("u"<typeof document)return new l.gPd;let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");if(!t)return new l.GOR(e);let a=t.createImageData(512,256);for(let e=0;e<256;e+=1)for(let t=0;t<512;t+=1){let r=t/512*5.2,o=e/256*5.2,i=Math.round(236*function(e){let t=Math.min(1,Math.max(0,(e-.5)/.24));return t*t*(3-2*t)}(Math.max(v(.72*r,.72*o,4),.88*v(1.9*r+4,1.9*o-2,4)))),n=(512*e+t)*4;a.data[n]=255,a.data[n+1]=255,a.data[n+2]=255,a.data[n+3]=i}t.putImageData(a,0,0);let r=new l.GOR(e);return r.colorSpace=l.er$,r.needsUpdate=!0,r})(),[]);return(0,s.F)((e,t)=>{a.current&&(a.current.rotation.y+=.035*t),o.current&&(o.current.rotation.y+=.06*t)}),(0,r.jsxs)("group",{ref:a,position:e?[6,3.2,-22]:[-9,3.2,-24],scale:e?1.5:1.9,children:[(0,r.jsx)("primitive",{object:t.scene}),(0,r.jsx)("group",{ref:o,scale:1.035,children:(0,r.jsxs)("mesh",{children:[(0,r.jsx)("sphereGeometry",{args:[1,64,32]}),(0,r.jsx)("meshStandardMaterial",{map:i,transparent:!0,opacity:.72,depthWrite:!1,roughness:1,metalness:0})]})}),(0,r.jsxs)("mesh",{scale:1.09,renderOrder:2,children:[(0,r.jsx)("sphereGeometry",{args:[1,64,32]}),(0,r.jsx)(P,{})]})]})}function G(){let e=(0,n.useMemo)(()=>new l.BKk({uniforms:{uInner:{value:1.55},uOuter:{value:2.9}},vertexShader:`
          varying float vRadius;

          void main() {
            vRadius = length(position.xy);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,fragmentShader:`
          uniform float uInner;
          uniform float uOuter;
          varying float vRadius;

          void main() {
            float t = clamp(
              (vRadius - uInner) / max(0.001, uOuter - uInner),
              0.0,
              1.0
            );
            float bands = 0.62 + 0.38 * sin(t * 92.0 + sin(t * 27.0) * 3.0);
            float gap = smoothstep(0.38, 0.42, t) * (1.0 - smoothstep(0.6, 0.64, t));
            float edge = smoothstep(0.0, 0.045, t) * (1.0 - smoothstep(0.955, 1.0, t));
            float alpha = edge * gap * (0.55 + 0.45 * bands);
            vec3 color = mix(
              vec3(0.46, 0.38, 0.29),
              vec3(0.86, 0.77, 0.62),
              bands
            );
            gl_FragColor = vec4(color, alpha * 0.92);
          }
        `,transparent:!0,side:l.$EB,depthWrite:!1}),[]);return(0,r.jsx)("primitive",{object:e,attach:"material"})}function E({mobile:e}){let t=(0,u.p)(R),a=(0,n.useRef)(null);return(0,s.F)((e,t)=>{a.current&&(a.current.rotation.y+=.025*t)}),(0,r.jsx)("group",{position:e?[-6.5,-3.2,-24]:[10,-3.4,-28],scale:e?2.2:3.4,children:(0,r.jsxs)("group",{rotation:[.35,0,.18],children:[(0,r.jsx)("group",{ref:a,children:(0,r.jsx)("primitive",{object:t.scene})}),(0,r.jsxs)("mesh",{rotation:[-Math.PI/2,0,0],children:[(0,r.jsx)("ringGeometry",{args:[1.55,2.9,128,1]}),(0,r.jsx)(G,{})]})]})})}function F({mobile:e}){return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(A,{mobile:e}),(0,r.jsx)(E,{mobile:e})]})}let O=new l.Pq0(-16,8,-26),z=new l.Pq0(-3,12,-22),k=new l.Pq0(14,-7,-18);function T({startTime:e,reduced:t}){let a=(0,n.useRef)(null),o=(0,n.useMemo)(()=>new l.RoJ({map:b(),color:"#ffe9c4",transparent:!0,blending:l.EZo,depthWrite:!1,toneMapped:!1}),[]),i=(0,n.useMemo)(()=>new l.RoJ({map:g(),color:"#ffffff",transparent:!0,blending:l.EZo,depthWrite:!1,toneMapped:!1}),[]),c=(0,n.useMemo)(()=>new l.RoJ({map:b(),color:"#9fd8ff",transparent:!0,opacity:.32,blending:l.EZo,depthWrite:!1,toneMapped:!1}),[]);return(0,s.F)(()=>{if(!a.current)return;if(t){a.current.visible=!1;return}let r=(Math.max(0,(performance.now()-e)/1e3)-1.95)/.95;if(r<=0||r>=1){a.current.visible=!1;return}a.current.visible=!0;let n=r*r,l=1-n,s=l*l*O.x+2*l*n*z.x+n*n*k.x,u=l*l*O.y+2*l*n*z.y+n*n*k.y,f=l*l*O.z+2*l*n*z.z+n*n*k.z,d=2*l*(z.x-O.x)+2*n*(k.x-z.x),p=2*l*(z.y-O.y)+2*n*(k.y-z.y);a.current.position.set(s,u,f),a.current.rotation.z=Math.atan2(p,d);let m=Math.min(1,r/.12)*Math.min(1,(1-r)/.18);o.opacity=.95*m,c.opacity=.34*m,i.opacity=m}),(0,r.jsxs)("group",{ref:a,visible:!1,children:[(0,r.jsx)("sprite",{position:[-5.5,0,0],scale:[11,1.2,1],children:(0,r.jsx)("primitive",{object:o,attach:"material"})}),(0,r.jsx)("sprite",{position:[-7.5,0,0],scale:[17,2.6,1],children:(0,r.jsx)("primitive",{object:c,attach:"material"})}),(0,r.jsx)("sprite",{scale:[2,2,1],children:(0,r.jsx)("primitive",{object:i,attach:"material"})})]})}function _({startTime:e,reduced:t,count:a}){let o=(0,n.useRef)(null),i=(0,n.useMemo)(()=>{let e,t=(e=335073,()=>{e|=0;let t=Math.imul((e=e+0x6d2b79f5|0)^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/0x100000000}),r=new Float32Array(3*a),o=new Float32Array(3*a),i=new Float32Array(a),n=new Float32Array(a),s=new Float32Array(a),c=new Float32Array(a),u=new Float32Array(3*a),f=[new l.Q1f("#f4f1ff"),new l.Q1f("#9fd8ff"),new l.Q1f("#8b6cff"),new l.Q1f("#6f4bd8"),new l.Q1f("#ffd27a")];for(let e=0;e<a;e+=1){let a=t()*Math.PI*2,l=Math.acos(2*t()-1),d=Math.sin(l),p=d*Math.cos(a),m=.72*Math.cos(l),h=d*Math.sin(a),v=Math.hypot(p,m,h)||1;o[3*e]=p/v,o[3*e+1]=m/v,o[3*e+2]=h/v;let x=2.5+4.5*t();i[e]=x,n[e]=24+32*Math.pow(t(),.7),s[e]=.55*t(),c[e]=.65+1.9*Math.pow(t(),2.4),t()>.992&&(c[e]=3.6);let g=f[Math.floor(t()*f.length)],b=.55+.7*t();u[3*e]=g.r*b,u[3*e+1]=g.g*b,u[3*e+2]=g.b*b,r[3*e]=o[3*e]*x,r[3*e+1]=o[3*e+1]*x,r[3*e+2]=o[3*e+2]*x}return{positions:r,dirs:o,starts:i,ends:n,delays:s,sizes:c,colors:u}},[a]),c=(0,n.useMemo)(()=>new l.BKk({uniforms:{uProgress:{value:0},uPixelRatio:{value:1},uMap:{value:g()}},vertexShader:`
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
        `,transparent:!0,blending:l.EZo,depthWrite:!1,depthTest:!0,toneMapped:!1}),[]);return(0,s.F)(()=>{if(!o.current)return;let a=t?3.6:Math.max(0,(performance.now()-e)/1e3),r=t?1:Math.min(1,a/3.8);o.current.uniforms.uProgress.value=r,o.current.uniforms.uPixelRatio.value=Math.min(window.devicePixelRatio||1,2)}),(0,r.jsxs)("points",{frustumCulled:!1,children:[(0,r.jsxs)("bufferGeometry",{children:[(0,r.jsx)("bufferAttribute",{attach:"attributes-position",args:[i.positions,3]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aDir",args:[i.dirs,3]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aStart",args:[i.starts,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aEnd",args:[i.ends,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aDelay",args:[i.delays,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aSize",args:[i.sizes,1]}),(0,r.jsx)("bufferAttribute",{attach:"attributes-aColor",args:[i.colors,3]})]}),(0,r.jsx)("primitive",{object:c,attach:"material",ref:o})]})}function I({startTime:e,reduced:t}){let[a,s]=(0,n.useState)(!1);return(0,n.useEffect)(()=>{let e=window.matchMedia("(max-width: 720px)"),t=()=>s(e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),(0,r.jsxs)(o.Hl,{camera:{position:[0,1.6,11],fov:42,far:500},dpr:a?[1,1.75]:[1,2],gl:{antialias:!0,alpha:!1,powerPreference:"high-performance",toneMapping:l.FV,toneMappingExposure:1.12,outputColorSpace:l.er$},children:[(0,r.jsx)("color",{attach:"background",args:["#030308"]}),(0,r.jsx)("ambientLight",{intensity:.12,color:"#2a3b6b"}),(0,r.jsx)(c,{startTime:e,reduced:t}),(0,r.jsx)(j,{}),(0,r.jsx)(M,{startTime:e,reduced:t}),(0,r.jsx)(n.Suspense,{fallback:null,children:(0,r.jsx)(F,{mobile:a})}),(0,r.jsx)(_,{startTime:e,reduced:t,count:a?1100:2600}),(0,r.jsx)(S,{startTime:e,reduced:t,mobile:a}),(0,r.jsx)(T,{startTime:e,reduced:t}),(0,r.jsxs)(i.s0,{children:[(0,r.jsx)(i.mK,{luminanceThreshold:.82,luminanceSmoothing:.25,height:a?260:480,radius:.6}),!a&&(0,r.jsx)(i.Jp,{}),(0,r.jsx)(i.fE,{offset:1,darkness:.65})]})]})}}}]);