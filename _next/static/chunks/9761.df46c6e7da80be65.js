"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9761],{9761:(e,t,a)=>{a.r(t),a.d(t,{default:()=>y});var o=a(5155),r=a(602),i=a(6275),n=a(2115),l=a(5860),s=a(5269);function u({mobile:e,reduced:t,motion:a}){let{camera:o}=(0,l.D)(),r=(0,n.useMemo)(()=>new s.Pq0(0,e?.55:.35,e?11:12),[e]),i=(0,n.useMemo)(()=>new s.Pq0,[]),c=(0,n.useMemo)(()=>new s.Pq0,[]);return(0,l.F)((e,n)=>{let l=t?0:a.current.pointerX,s=t?0:a.current.pointerY,u=t?0:-.8*a.current.scroll;if(c.set(.55*l,.38*s,u),i.copy(r).add(c),t){o.position.copy(i),o.lookAt(0,.15,0);return}let h=1-Math.exp(-(.85*n));o.position.lerp(i,h),o.lookAt(0,.15+.25*s,0)}),null}let c={desktop:{canvasWidth:1800,canvasHeight:1e3,lines:["Siapkah Anda","Mencapai Potensial","Terbaik yang","Anda Punya?"],fontSize:150,lineHeight:188,textWidth:14,textHeight:5},mobile:{canvasWidth:1400,canvasHeight:1400,lines:["Siapkah Anda","Mencapai","Potensial Terbaik","yang Anda","Punya?"],fontSize:150,lineHeight:215,textWidth:10,textHeight:8}};function h(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),a=new s.GOR(e);if(!t)return a;let o=t.createRadialGradient(128,128,0,128,128,128);return o.addColorStop(0,"rgba(255, 250, 232, 1)"),o.addColorStop(.12,"rgba(255, 210, 122, 0.92)"),o.addColorStop(.34,"rgba(255, 190, 110, 0.34)"),o.addColorStop(.68,"rgba(91, 63, 166, 0.12)"),o.addColorStop(1,"rgba(3, 3, 8, 0)"),t.fillStyle=o,t.fillRect(0,0,256,256),a.colorSpace=s.er$,a}function m({mobile:e,reduced:t,motion:a}){let{camera:r,size:i,viewport:u}=(0,l.D)(),d=(0,n.useRef)(null),p=(0,n.useRef)(null),f=(0,n.useRef)(null),[v,g]=(0,n.useState)(null),y=(0,n.useMemo)(()=>Array.from({length:e?48:110},()=>{let e,t=0,a=0,o=0;do t=Math.cos(Math.random()*Math.PI*2)*(9+13*Math.random()),a=-6+12*Math.random(),o=(Math.random()-.5)*16;while(8.5>Math.abs(t)&&4.2>Math.abs(a)&&5>Math.abs(o));let r=Math.random();return e=r<.14?[1,.82,.48]:r<.34?[.66,.8,1]:[.96,.95,1],{base:new s.Pq0(t,a,o),offset:new s.Pq0,phase:Math.random()*Math.PI*2,size:.055+.12*Math.random(),color:e}}),[e]),x=(0,n.useMemo)(()=>{let e=new s.LoY,t=new Float32Array(3*y.length),a=new Float32Array(3*y.length),o=new Float32Array(y.length),r=new Float32Array(y.length);return y.forEach((e,i)=>{t[3*i]=e.base.x,t[3*i+1]=e.base.y,t[3*i+2]=e.base.z,a[3*i]=e.color[0],a[3*i+1]=e.color[1],a[3*i+2]=e.color[2],o[i]=e.size,r[i]=e.phase}),e.setAttribute("position",new s.THS(t,3)),e.setAttribute("aColor",new s.THS(a,3)),e.setAttribute("aSize",new s.THS(o,1)),e.setAttribute("aPhase",new s.THS(r,1)),e.boundingSphere=new s.iyt(new s.Pq0(0,0,0),60),{geometry:e,positions:t,colors:a,sizes:o,phases:r}},[y]),M=(0,n.useMemo)(()=>{let e=new Set;return y.forEach((t,a)=>{y.map((e,t)=>({index:t,distance:e.base.distanceTo(y[a].base)})).filter(e=>e.index!==a).sort((e,t)=>e.distance-t.distance).slice(0,2).forEach(({index:t,distance:o})=>{if(o>9)return;let r=a<t?`${a}-${t}`:`${t}-${a}`;e.add(r)})}),Array.from(e).map(e=>{let[t,a]=e.split("-").map(Number);return[t,a]})},[y]),w=(0,n.useMemo)(()=>{let e=new s.LoY;return e.setAttribute("position",new s.THS(new Float32Array(6*M.length),3)),e.boundingSphere=new s.iyt(new s.Pq0(0,0,0),100),e},[M.length]),b=(0,n.useMemo)(()=>new s.mrM({color:"#FFD27A",transparent:!0,opacity:.16,blending:s.EZo,depthWrite:!1,toneMapped:!1}),[]);(0,n.useEffect)(()=>{let t=!1;return(async()=>{try{await document.fonts.load('400 150px "Cormorant Garamond"'),await document.fonts.ready}catch{}if(!t)try{g(function(e){if("u"<typeof document)throw Error("createTextPointData is client-only.");let t=c[e?"mobile":"desktop"],a=document.createElement("canvas");a.width=t.canvasWidth,a.height=t.canvasHeight;let o=a.getContext("2d",{willReadFrequently:!0});if(!o)throw Error("Canvas 2D is not available.");o.clearRect(0,0,a.width,a.height),o.fillStyle="#ffffff",o.textAlign="center",o.textBaseline="middle",o.font=`400 ${t.fontSize}px "Cormorant Garamond", "Playfair Display", Georgia, serif`;let r=t.lines.length*t.lineHeight,i=(a.height-r)/2+.2*t.fontSize;t.lines.forEach((e,r)=>{o.fillText(e,a.width/2,i+r*t.lineHeight)});let n=o.getImageData(0,0,a.width,a.height).data,l=e?5:4,s=[];for(let e=0;e<a.height;e+=l)for(let t=0;t<a.width;t+=l)n[(e*a.width+t)*4+3]>140&&s.push({x:t+(Math.random()-.5)*l*.9,y:e+(Math.random()-.5)*l*.9});if(0===s.length)throw Error("The headline produced no visible pixels.");let u=((e,t)=>{if(e.length<=t)return e;let a=new Set;for(let o=0;o<t;o+=1)a.add(Math.floor(o/t*e.length));return e.filter((e,t)=>a.has(t))})(s,e?7e3:15e3),h=u.length,m=new Float32Array(3*h),d=new Float32Array(3*h),p=new Float32Array(3*h),f=new Float32Array(h),v=new Float32Array(h),g=new Float32Array(h);for(let e=0;e<h;e+=1){let o,r,i,n=u[e],l=n.x/a.width,s=n.y/a.height,c=(l-.5)*t.textWidth,h=(.5-s)*t.textHeight,y=(Math.random()-.5)*.32;d[3*e]=c+(Math.random()-.5)*.035,d[3*e+1]=h+(Math.random()-.5)*.035,d[3*e+2]=y;let x=Math.random()*Math.PI*2,M=11+17*Math.random();m[3*e]=Math.cos(x)*M,m[3*e+1]=Math.sin(x)*M*.62,m[3*e+2]=(Math.random()-.5)*30;let w=Math.random();w<.58?(o=.98,r=.96,i=1):w<.82?(o=1,r=.82,i=.52):(o=.78,r=.68,i=1);let b=.86+.24*Math.random();p[3*e]=o*b,p[3*e+1]=r*b,p[3*e+2]=i*b,f[e]=2+3.4*Math.pow(Math.random(),1.6),.05>Math.random()&&(f[e]=7),v[e]=Math.random()*Math.PI*2;let S=h/t.textHeight;g[e]=.04+.52*(.5-.5*S)+.025*Math.random()}return{count:h,initial:m,targets:d,colors:p,sizes:f,phases:v,delays:g,textWidth:t.textWidth,textHeight:t.textHeight}}(e))}catch(e){console.error("Scene 5: gagal membuat titik tulisan.",e)}})(),()=>{t=!0}},[e]);let S=(0,n.useMemo)(()=>{if(!v)return null;let e=new s.LoY;return e.setAttribute("position",new s.THS(v.targets,3)),e.setAttribute("aInitial",new s.THS(v.initial,3)),e.setAttribute("aColor",new s.THS(v.colors,3)),e.setAttribute("aSize",new s.THS(v.sizes,1)),e.setAttribute("aPhase",new s.THS(v.phases,1)),e.setAttribute("aDelay",new s.THS(v.delays,1)),e.boundingSphere=new s.iyt(new s.Pq0(0,0,0),60),e},[v]),P=(0,n.useMemo)(()=>new s.BKk({uniforms:{uTime:{value:0},uAssembly:{value:0},uPixelRatio:{value:1}},vertexShader:`
          uniform float uTime;
          uniform float uAssembly;
          uniform float uPixelRatio;

          attribute vec3 aInitial;
          attribute float aSize;
          attribute float aPhase;
          attribute float aDelay;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            float local = smoothstep(aDelay, aDelay + 0.28, uAssembly);
            vec3 p = mix(aInitial, position, local);
            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

            float twinkle = 0.82 + 0.18 * sin(uTime * 1.3 + aPhase);
            vColor = aColor;
            vAlpha = twinkle;

            gl_PointSize = aSize * uPixelRatio;
            gl_Position = projectionMatrix * mvPosition;
          }
        `,fragmentShader:`
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec2 pointUv = gl_PointCoord - 0.5;
            float distanceToCenter = length(pointUv);
            float alpha = (1.0 - smoothstep(0.25, 0.5, distanceToCenter)) * vAlpha;

            if (alpha < 0.01) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.4 + 1.8 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,blending:s.EZo,toneMapped:!1}),[]),A=(0,n.useMemo)(()=>new s.BKk({uniforms:{uTime:{value:0},uParallax:{value:new s.I9Y},uScale:{value:1}},vertexShader:`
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
            p.x += uParallax.x * 0.4;
            p.y += uParallax.y * 0.28;

            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
            float twinkle = 0.76 + 0.24 * sin(uTime * 1.15 + aPhase);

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
            float alpha = (1.0 - smoothstep(0.25, 0.5, distanceToCenter)) * vAlpha;

            if (alpha < 0.01) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.3 + 1.7 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,blending:s.EZo,toneMapped:!1}),[]),C=(0,n.useMemo)(h,[]);(0,n.useEffect)(()=>()=>{S?.dispose(),P.dispose(),x.geometry.dispose(),A.dispose(),w.dispose(),b.dispose(),C.dispose()},[S,P,x.geometry,A,w,b,C]);let T=(0,n.useMemo)(()=>new s.I9Y,[]),F=(0,n.useMemo)(()=>new s.tBo,[]),j=(0,n.useMemo)(()=>new s.Zcv(new s.Pq0(0,0,1),0),[]),E=(0,n.useMemo)(()=>new s.Pq0,[]),H=(0,n.useMemo)(()=>new s.Pq0,[]);return(0,l.F)((o,n)=>{let l=t?0:o.clock.elapsedTime,c=!t&&a.current.pointerActive,h=t?1:a.current.assembly;T.set(a.current.pointerX,a.current.pointerY),F.setFromCamera(T,r);let m=c&&null!==F.ray.intersectPlane(j,E);for(let e=0;e<y.length;e+=1){let t=y[e];if(m){let e=E.x-t.base.x,a=E.y-t.base.y,o=E.z-t.base.z,r=Math.sqrt(e*e+a*a+o*o);if(r<8.5&&r>1e-4){let t=1-r/8.5,i=t*t*2.4;H.set(e/r,a/r,o/r).multiplyScalar(i)}}t.offset.lerp(H,1-Math.exp(-(2.4*n)));let a=.4*Math.sin(.32*l+t.phase),o=.3*Math.cos(.24*l+1.3*t.phase),r=.25*Math.sin(.19*l+.7*t.phase);x.positions[3*e]=t.base.x+t.offset.x+a,x.positions[3*e+1]=t.base.y+t.offset.y+o,x.positions[3*e+2]=t.base.z+t.offset.z+r}x.geometry.attributes.position.needsUpdate=!0;let g=w.getAttribute("position").array,S=0;if(M.forEach(([e,t])=>{g[S]=x.positions[3*e],g[S+1]=x.positions[3*e+1],g[S+2]=x.positions[3*e+2],g[S+3]=x.positions[3*t],g[S+4]=x.positions[3*t+1],g[S+5]=x.positions[3*t+2],S+=6}),w.getAttribute("position").needsUpdate=!0,b.opacity+=((c?.58:.16)-b.opacity)*(1-Math.exp(-(2.2*n))),P&&v){P.uniforms.uTime.value=l,P.uniforms.uAssembly.value=h,P.uniforms.uPixelRatio.value=u.dpr;let a=i.width/i.height,o=2*(e?11:12)*Math.tan((e?52:42)*Math.PI/360),r=e?.9:.94,c=Math.min(o*a/v.textWidth,o/v.textHeight)*r,m=d.current?.scale.x??1,p=s.cj9.lerp(m,c,1-Math.exp(-(2.5*n)));d.current&&(d.current.scale.setScalar(p),d.current.position.y=e?1.15:1,d.current.rotation.y=t?0:.012*Math.sin(.08*l))}if(A&&(A.uniforms.uTime.value=l,A.uniforms.uParallax.value.set(t?0:a.current.pointerX,t?0:a.current.pointerY),A.uniforms.uScale.value=i.height*u.dpr*.5/Math.tan((e?52:42)*Math.PI/360)),f.current&&(f.current.opacity=t?.34:.34+.025*Math.sin(.65*l)),p.current){let e=t?1:1+.045*Math.sin(.85*l);p.current.scale.setScalar(e),p.current.rotation.y=t?0:p.current.rotation.y+.04*n}}),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("group",{ref:d,position:[0,e?1.15:1,0],children:S?(0,o.jsx)("points",{geometry:S,material:P,frustumCulled:!1}):null}),(0,o.jsx)("points",{geometry:x.geometry,material:A,frustumCulled:!1}),(0,o.jsx)("lineSegments",{geometry:w,material:b,frustumCulled:!1}),(0,o.jsxs)("group",{ref:p,position:[0,e?4.8:4.2,e?1.2:1.1],children:[(0,o.jsx)("sprite",{scale:[e?3.2:2.9,e?3.2:2.9,1],children:(0,o.jsx)("spriteMaterial",{ref:f,map:C,color:"#FFD27A",transparent:!0,opacity:.34,blending:s.EZo,depthWrite:!1,toneMapped:!1})}),(0,o.jsxs)("mesh",{children:[(0,o.jsx)("sphereGeometry",{args:[.15,32,32]}),(0,o.jsx)("meshBasicMaterial",{color:"#FFD27A",toneMapped:!1})]}),(0,o.jsxs)("mesh",{rotation:[Math.PI/2,0,0],children:[(0,o.jsx)("torusGeometry",{args:[1.12,.006,8,180]}),(0,o.jsx)("meshBasicMaterial",{color:"#9FD8FF",transparent:!0,opacity:.24})]}),(0,o.jsxs)("mesh",{rotation:[Math.PI/2,0,.6],children:[(0,o.jsx)("torusGeometry",{args:[.72,.004,8,140]}),(0,o.jsx)("meshBasicMaterial",{color:"#F4F1FF",transparent:!0,opacity:.16})]})]})]})}function d(e){return new s.BKk({uniforms:{uTime:{value:0},uParallax:{value:new s.I9Y},uFrequency:{value:e},uOpacity:{value:.48}},vertexShader:`
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;

      uniform float uTime;
      uniform vec2 uParallax;
      uniform float uFrequency;
      uniform float uOpacity;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);

        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));

        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbm(vec2 p) {
        float value = 0.0;
        float amplitude = 0.55;

        for (int i = 0; i < 4; i++) {
          value += amplitude * noise(p);
          p = p * 2.03 + vec2(17.0, 9.0);
          amplitude *= 0.5;
        }

        return value;
      }

      void main() {
        vec2 uv = vUv - 0.5;
        vec2 p = uv * uFrequency + uParallax * 0.18;

        float cloud = fbm(p * 1.7 + vec2(uTime * 0.012, -uTime * 0.008));
        float fine = fbm(p * 3.6 - vec2(uTime * 0.018, uTime * 0.011));
        float density = smoothstep(0.28, 0.86, cloud * 0.78 + fine * 0.34);

        vec3 deep = vec3(0.012, 0.025, 0.09);
        vec3 nebula = vec3(0.27, 0.16, 0.54);
        vec3 gold = vec3(0.82, 0.6, 0.34);

        vec3 color = mix(deep, nebula, smoothstep(0.18, 0.78, density));
        color = mix(color, gold, smoothstep(0.62, 0.96, fine) * 0.12);

        float edge = smoothstep(0.0, 0.42, length(uv * vec2(1.15, 1.0)));
        float alpha = density * (1.0 - edge) * uOpacity;

        gl_FragColor = vec4(color, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:s.EZo,toneMapped:!1})}function p({mobile:e,reduced:t,motion:a}){let r=(0,n.useMemo)(()=>d(2.6),[]),i=(0,n.useMemo)(()=>d(4.2),[]),u=(0,n.useMemo)(()=>new s.I9Y,[]),c=(0,n.useRef)(0);return(0,n.useEffect)(()=>()=>{r.dispose(),i.dispose()},[r,i]),(0,l.F)((o,n)=>{c.current=t?0:c.current+Math.min(n,.1),u.set(t?0:a.current.pointerX,t?0:a.current.pointerY),r.uniforms.uTime.value=c.current,i.uniforms.uTime.value=c.current,r.uniforms.uParallax.value.copy(u),i.uniforms.uParallax.value.copy(u),r.uniforms.uOpacity.value=t?.42:e?.44:.5,i.uniforms.uOpacity.value=t?.28:e?.3:.34}),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)("mesh",{position:[0,0,-42],scale:[e?120:100,e?92:76,1],children:[(0,o.jsx)("planeGeometry",{args:[1,1]}),(0,o.jsx)("primitive",{object:r,attach:"material"})]}),(0,o.jsxs)("mesh",{position:[0,0,-88],scale:[e?150:140,e?112:106,1],children:[(0,o.jsx)("planeGeometry",{args:[1,1]}),(0,o.jsx)("primitive",{object:i,attach:"material"})]})]})}function f(){let e=document.createElement("canvas");e.width=128,e.height=32;let t=e.getContext("2d"),a=new s.GOR(e);if(!t)return a;t.clearRect(0,0,128,32),t.shadowColor="rgba(255, 220, 150, 0.9)",t.shadowBlur=12;let o=t.createLinearGradient(0,0,128,0);o.addColorStop(0,"rgba(255, 220, 150, 0)"),o.addColorStop(.55,"rgba(255, 220, 150, 0.18)"),o.addColorStop(.84,"rgba(255, 242, 205, 0.72)"),o.addColorStop(1,"rgba(255, 255, 245, 1)"),t.fillStyle=o,t.fillRect(0,11,128,10);let r=t.createRadialGradient(112,16,0,112,16,16);return r.addColorStop(0,"rgba(255, 255, 245, 1)"),r.addColorStop(.35,"rgba(255, 240, 190, 0.9)"),r.addColorStop(1,"rgba(255, 220, 150, 0)"),t.fillStyle=r,t.fillRect(96,0,32,32),a.colorSpace=s.er$,a.minFilter=s.k6q,a.magFilter=s.k6q,a}function v({mobile:e,reduced:t}){let a=(0,n.useRef)([]),r=(0,n.useMemo)(()=>Array.from({length:e?2:5},()=>({active:!1,life:0,maxLife:1,position:new s.Pq0,velocity:new s.Pq0,length:4.5})),[e]),i=(0,n.useMemo)(f,[]);return(0,n.useEffect)(()=>{if(t)return;let e=[],a=()=>{let e=r.findIndex(e=>!e.active);if(-1===e)return;let t=r[e];t.active=!0,t.life=0,t.maxLife=.85+.7*Math.random(),t.position.set((Math.random()-.5)*16,5+5*Math.random(),-10-4*Math.random());let a=(Math.random()-.5)*.9,o=17+11*Math.random();t.velocity.set(Math.sin(a)*o,-Math.cos(a)*o,0).normalize().multiplyScalar(o),t.length=3.4+2.2*Math.random()};e.push(window.setInterval(a,2e3+3e3*Math.random()));let o=window.setTimeout(a,1200);return()=>{e.forEach(e=>window.clearInterval(e)),window.clearTimeout(o)}},[r,t]),(0,l.F)((e,o)=>{t||r.forEach((e,t)=>{let r=a.current[t];if(!r)return;if(!e.active){r.visible=!1;return}e.life+=o;let i=e.life/e.maxLife;if(i>=1){e.active=!1,r.visible=!1;return}e.position.addScaledVector(e.velocity,o),r.position.copy(e.position);let n=Math.atan2(-e.velocity.y,e.velocity.x);r.rotation.set(0,n,0),r.scale.set(e.length,.16,1),r.material.opacity=(1-i)*.8,r.visible=!0})}),(0,o.jsx)(o.Fragment,{children:r.map((e,t)=>(0,o.jsxs)("mesh",{ref:e=>{a.current[t]=e},visible:!1,children:[(0,o.jsx)("planeGeometry",{args:[1,1]}),(0,o.jsx)("meshBasicMaterial",{map:i,transparent:!0,opacity:0,blending:s.EZo,depthWrite:!1,toneMapped:!1,side:s.$EB})]},t))})}function g({mobile:e,reduced:t,motion:a}){let{size:r,viewport:i}=(0,l.D)(),u=(0,n.useRef)(null),c=(0,n.useRef)(0),{positions:h,colors:m,sizes:d,phases:p}=(0,n.useMemo)(()=>{let t=e?1100:2600,a=new Float32Array(3*t),o=new Float32Array(3*t),r=new Float32Array(t),i=new Float32Array(t);for(let e=0;e<t;e+=1){let t,n,l,s=(Math.random()-.5)*34,u=Math.cos(Math.random()*Math.PI*2)*(28+42*Math.random()),c=-12+28*Math.random();a[3*e]=u,a[3*e+1]=s,a[3*e+2]=c;let h=Math.random();h<.12?(t=1,n=.78,l=.42):(h<.3?(t=.66,n=.76):(t=.96,n=.96),l=1);let m=.62+.5*Math.random();o[3*e]=t*m,o[3*e+1]=n*m,o[3*e+2]=l*m,r[e]=.018+.075*Math.pow(Math.random(),2),i[e]=Math.random()*Math.PI*2}return{positions:a,colors:o,sizes:r,phases:i}},[e]),f=(0,n.useMemo)(()=>{let e=new s.LoY;return e.setAttribute("position",new s.THS(h,3)),e.setAttribute("aColor",new s.THS(m,3)),e.setAttribute("aSize",new s.THS(d,1)),e.setAttribute("aPhase",new s.THS(p,1)),e.boundingSphere=new s.iyt(new s.Pq0(0,0,0),100),e},[h,m,d,p]),v=(0,n.useMemo)(()=>new s.BKk({uniforms:{uTime:{value:0},uScale:{value:1},uParallax:{value:new s.I9Y}},vertexShader:`
          uniform float uTime;
          uniform float uScale;
          uniform vec2 uParallax;

          attribute float aSize;
          attribute float aPhase;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec3 p = position;
            p.x += uParallax.x * 0.75;
            p.y += uParallax.y * 0.5;

            vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
            float twinkle = 0.55 + 0.45 * sin(uTime * 1.1 + aPhase);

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
            float alpha = (1.0 - smoothstep(0.25, 0.5, distanceToCenter)) * vAlpha;

            if (alpha < 0.01) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.2 + 1.8 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,depthTest:!0,blending:s.EZo,toneMapped:!1}),[]);return(0,n.useEffect)(()=>()=>v.dispose(),[v]),(0,l.F)((o,n)=>{c.current=t?0:c.current+Math.min(n,.1),v.uniforms.uTime.value=c.current,v.uniforms.uScale.value=r.height*i.dpr*.5/Math.tan((e?52:42)*Math.PI/360),v.uniforms.uParallax.value.set(t?0:a.current.pointerX,t?0:a.current.pointerY),u.current&&(u.current.position.x=t?0:1.4*a.current.pointerX+2*a.current.scroll,u.current.position.y=t?0:1.1*a.current.pointerY)}),(0,o.jsx)("group",{ref:u,children:(0,o.jsx)("points",{geometry:f,material:v,frustumCulled:!1})})}function y({mobile:e,reduced:t,motion:a}){let[l,s]=(0,n.useState)(()=>e?1.5:1.75);return(0,n.useEffect)(()=>{t||s(e?1.5:1.75)},[e,t]),(0,n.useEffect)(()=>{if(t)return;let e=0,a=window.setTimeout(()=>{let t=0,a=performance.now(),o=r=>{t+=1;let i=r-a;i>=2e3&&(1e3*t/i<48&&s(e=>Math.max(1,e-.25)),a=r,t=0),e=requestAnimationFrame(o)};e=requestAnimationFrame(o)},2500);return()=>{window.clearTimeout(a),cancelAnimationFrame(e)}},[e,t]),(0,o.jsxs)(i.Hl,{camera:{position:[0,e?.55:.35,e?11:12],fov:e?52:42,near:.1,far:200},dpr:[1,l],frameloop:t?"demand":"always",gl:{antialias:!e,powerPreference:"high-performance"},children:[(0,o.jsx)("color",{attach:"background",args:["#030308"]}),(0,o.jsx)(p,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(g,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(m,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(v,{mobile:e,reduced:t}),(0,o.jsx)(u,{mobile:e,reduced:t,motion:a}),(0,o.jsxs)(r.s0,{children:[(0,o.jsx)(r.mK,{mipmapBlur:!0,luminanceThreshold:.12,luminanceSmoothing:.55,height:e?240:320,width:e?240:320}),(0,o.jsx)(r.fE,{eskil:!1,offset:.95,darkness:.72})]})]})}}}]);