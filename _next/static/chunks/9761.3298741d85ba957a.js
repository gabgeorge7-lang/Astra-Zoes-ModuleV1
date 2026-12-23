"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[9761],{9761:(e,t,a)=>{a.r(t),a.d(t,{default:()=>w});var o=a(5155),r=a(6275),i=a(602),n=a(2115),l=a(5269),s=a(5860);function u({mobile:e,reduced:t,motion:a}){let{camera:o}=(0,s.D)(),r=(0,n.useRef)(new l.Pq0(0,e?.55:.35,e?11:12)),i=(0,n.useRef)(new l.Pq0(0,.15,0));return(0,s.F)((n,s)=>{if(t){o.position.copy(r.current),o.lookAt(i.current);return}let u=.06*Math.sin(.06*n.clock.elapsedTime),c=new l.Pq0(.55*a.current.pointerX+u,(e?.55:.35)+.28*a.current.pointerY,e?11:12),h=1-Math.exp(-(1.8*s));o.position.x+=(c.x-o.position.x)*h,o.position.y+=(c.y-o.position.y)*h,o.position.z+=(c.z-o.position.z)*h,o.lookAt(i.current)}),null}let c={desktop:{canvasWidth:1800,canvasHeight:1e3,lines:["Siapkah Anda","Mencapai Potensial","Terbaik yang","Anda Punya?"],fontSize:150,lineHeight:188,textWidth:14,textHeight:5},mobile:{canvasWidth:1400,canvasHeight:1400,lines:["Siapkah Anda","Mencapai","Potensial Terbaik","yang Anda","Punya?"],fontSize:150,lineHeight:215,textWidth:10,textHeight:8}},h=(e,t,a)=>{let o=Math.min(1,Math.max(0,(a-e)/(t-e)));return o*o*(3-2*o)};function p(){let e=document.createElement("canvas");e.width=256,e.height=256;let t=e.getContext("2d"),a=new l.GOR(e);if(!t)return a;let o=t.createRadialGradient(128,128,0,128,128,128);return o.addColorStop(0,"rgba(255, 250, 232, 1)"),o.addColorStop(.12,"rgba(255, 210, 122, 0.92)"),o.addColorStop(.34,"rgba(255, 190, 110, 0.34)"),o.addColorStop(.68,"rgba(91, 63, 166, 0.12)"),o.addColorStop(1,"rgba(3, 3, 8, 0)"),t.fillStyle=o,t.fillRect(0,0,256,256),a.colorSpace=l.er$,a}function d({mobile:e,reduced:t,motion:a,onReady:r}){let{camera:i,size:u,viewport:m}=(0,s.D)(),f=(0,n.useRef)(null),v=(0,n.useRef)(null),g=(0,n.useRef)(null),x=(0,n.useRef)(r),[M,y]=(0,n.useState)(null),w=(0,n.useMemo)(()=>Array.from({length:e?64:110},()=>{let e,t=0,a=0,o=0;do t=Math.cos(Math.random()*Math.PI*2)*(9+13*Math.random()),a=-4.5+9.5*Math.random(),o=(Math.random()-.5)*8;while(8.5>Math.abs(t)&&3.8>Math.abs(a)&&5>Math.abs(o));let r=Math.random();return e=r<.14?[1,.82,.48]:r<.34?[.66,.8,1]:[.96,.95,1],{base:new l.Pq0(t,a,o),offset:new l.Pq0,phase:Math.random()*Math.PI*2,size:.055+.12*Math.random(),color:e}}),[e]),b=(0,n.useMemo)(()=>{let e=new Float32Array(3*w.length),t=new Float32Array(3*w.length),a=new Float32Array(w.length),o=new Float32Array(w.length);w.forEach((r,i)=>{e[3*i]=r.base.x,e[3*i+1]=r.base.y,e[3*i+2]=r.base.z,t[3*i]=r.color[0],t[3*i+1]=r.color[1],t[3*i+2]=r.color[2],a[i]=r.size,o[i]=r.phase});let r=new l.LoY;return r.setAttribute("position",new l.THS(e,3)),r.setAttribute("aColor",new l.THS(t,3)),r.setAttribute("aSize",new l.THS(a,1)),r.setAttribute("aPhase",new l.THS(o,1)),r.boundingSphere=new l.iyt(new l.Pq0(0,0,0),90),{geometry:r,positions:e}},[w]),P=(0,n.useMemo)(()=>{let e=[],t=new Set;return w.forEach((a,o)=>{w.map((e,t)=>({index:t,distance:e.base.distanceTo(a.base)})).filter(e=>e.index!==o).sort((e,t)=>e.distance-t.distance).slice(0,2).forEach(({index:a,distance:r})=>{if(r>9)return;let i=o<a?`${o}:${a}`:`${a}:${o}`;t.has(i)||(t.add(i),e.push([o,a]))})}),e},[w]),S=(0,n.useMemo)(()=>{let e=new l.LoY;return e.setAttribute("position",new l.THS(new Float32Array(6*P.length),3)),e.boundingSphere=new l.iyt(new l.Pq0(0,0,0),100),e},[P.length]),C=(0,n.useMemo)(()=>new l.mrM({color:0xffd27a,transparent:!0,opacity:.16,blending:l.EZo,depthWrite:!1}),[]),A=(0,n.useMemo)(()=>{if(!M)return null;let e=new l.LoY;return e.setAttribute("position",new l.THS(M.initial.slice(),3)),e.setAttribute("aColor",new l.THS(M.colors,3)),e.setAttribute("aSize",new l.THS(M.sizes,1)),e.setAttribute("aPhase",new l.THS(M.phases,1)),e.boundingSphere=new l.iyt(new l.Pq0(0,0,0),60),e},[M]),T=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uPixelRatio:{value:1}},vertexShader:`
          uniform float uTime;
          uniform float uPixelRatio;

          attribute float aSize;
          attribute float aPhase;
          attribute vec3 aColor;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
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
            float alpha = smoothstep(0.5, 0.02, distanceToCenter) * vAlpha;

            if (alpha < 0.01) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.4 + 1.8 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,blending:l.EZo}),[]),j=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uParallax:{value:new l.I9Y},uScale:{value:1}},vertexShader:`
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
            float alpha = smoothstep(0.5, 0.02, distanceToCenter) * vAlpha;

            if (alpha < 0.01) {
              discard;
            }

            gl_FragColor = vec4(
              vColor * (1.3 + 1.7 * (1.0 - distanceToCenter)),
              alpha
            );
          }
        `,transparent:!0,depthWrite:!1,blending:l.EZo}),[]),F=(0,n.useMemo)(p,[]),E=(0,n.useMemo)(()=>new l.tBo,[]),k=(0,n.useMemo)(()=>new l.Zcv(new l.Pq0(0,0,1),0),[]),z=(0,n.useMemo)(()=>new l.Pq0,[]),H=(0,n.useMemo)(()=>new l.I9Y,[]),R=(0,n.useMemo)(()=>new l.Pq0,[]);return(0,n.useEffect)(()=>{x.current=r},[r]),(0,n.useEffect)(()=>{let t=!1;return(async()=>{try{await document.fonts.load('400 150px "Cormorant Garamond"'),await document.fonts.ready}catch{}if(!t)try{let a=function(e){if("u"<typeof document)throw Error("createTextPointData is client-only.");let t=c[e?"mobile":"desktop"],a=document.createElement("canvas");a.width=t.canvasWidth,a.height=t.canvasHeight;let o=a.getContext("2d",{willReadFrequently:!0});if(!o)throw Error("Canvas 2D is not available.");o.clearRect(0,0,a.width,a.height),o.fillStyle="#ffffff",o.textAlign="center",o.textBaseline="middle",o.font=`400 ${t.fontSize}px "Cormorant Garamond", "Playfair Display", Georgia, serif`;let r=t.lines.length*t.lineHeight,i=(a.height-r)/2+.2*t.fontSize;t.lines.forEach((e,r)=>{o.fillText(e,a.width/2,i+r*t.lineHeight)});let n=o.getImageData(0,0,a.width,a.height).data,l=e?5:4,s=[];for(let e=0;e<a.height;e+=l)for(let t=0;t<a.width;t+=l)n[(e*a.width+t)*4+3]>140&&s.push({x:t+(Math.random()-.5)*l*.9,y:e+(Math.random()-.5)*l*.9});if(0===s.length)throw Error("The headline produced no visible pixels.");let u=((e,t)=>{if(e.length<=t)return e;let a=new Set;for(let o=0;o<t;o+=1)a.add(Math.floor(o/t*e.length));return e.filter((e,t)=>a.has(t))})(s,e?9e3:15e3),h=u.length,p=new Float32Array(3*h),d=new Float32Array(3*h),m=new Float32Array(3*h),f=new Float32Array(h),v=new Float32Array(h),g=new Float32Array(h);for(let e=0;e<h;e+=1){let o,r,i,n=u[e],l=n.x/a.width,s=n.y/a.height,c=(l-.5)*t.textWidth,h=(.5-s)*t.textHeight,x=(Math.random()-.5)*.32;d[3*e]=c+(Math.random()-.5)*.035,d[3*e+1]=h+(Math.random()-.5)*.035,d[3*e+2]=x;let M=Math.random()*Math.PI*2,y=11+17*Math.random();p[3*e]=Math.cos(M)*y,p[3*e+1]=Math.sin(M)*y*.62,p[3*e+2]=(Math.random()-.5)*30;let w=Math.random();w<.58?(o=.98,r=.96,i=1):w<.82?(o=1,r=.82,i=.52):(o=.78,r=.68,i=1);let b=.86+.24*Math.random();m[3*e]=o*b,m[3*e+1]=r*b,m[3*e+2]=i*b,f[e]=1.35+2.3*Math.pow(Math.random(),1.6),.045>Math.random()&&(f[e]=4.6),v[e]=Math.random()*Math.PI*2;let P=h/t.textHeight;g[e]=.04+.52*(.5-.5*P)+.025*Math.random()}return{count:h,initial:p,targets:d,colors:m,sizes:f,phases:v,delays:g,textWidth:t.textWidth,textHeight:t.textHeight}}(e);if(t)return;y(a),window.__scene5PointCount=a.count,x.current()}catch(e){console.error("Scene 5: gagal membuat titik tulisan.",e),t||x.current()}})(),()=>{t=!0}},[e]),(0,n.useEffect)(()=>{if(!A||!M)return;let e=window.setInterval(()=>{let e=A.getAttribute("position").array,t=1/0,o=1/0,r=1/0,n=-1/0,s=-1/0,u=-1/0;for(let a=0;a<M.count;a+=1){let i=e[3*a],l=e[3*a+1],c=e[3*a+2];t=Math.min(t,i),o=Math.min(o,l),r=Math.min(r,c),n=Math.max(n,i),s=Math.max(s,l),u=Math.max(u,c)}window.__scene5Text={count:M.count,positionCount:e.length/3,bounds:[t,o,r,n,s,u],groupScale:f.current?.scale.toArray(),groupPosition:f.current?.position.toArray(),pixelRatio:T.uniforms.uPixelRatio.value,assembly:a.current.assembly,samples:[0,Math.floor(M.count/2),M.count-1].map(t=>{let a=new l.Pq0(e[3*t],e[3*t+1],e[3*t+2]).applyMatrix4(f.current.matrixWorld),o=a.project(i);return{local:[a.x,a.y,a.z],ndc:[o.x,o.y,o.z]}}),camera:{position:i.position.toArray(),aspect:i.aspect,fov:i.fov}}},200);return()=>window.clearInterval(e)},[A,M]),(0,n.useEffect)(()=>()=>{A?.dispose(),T.dispose()},[A,T]),(0,n.useEffect)(()=>()=>{b.geometry.dispose(),j.dispose(),S.dispose(),C.dispose(),F.dispose()},[b.geometry,j,S,C,F]),(0,s.F)((o,r)=>{let n=t?0:o.clock.elapsedTime,s=!t&&a.current.pointerActive,c=t?1:a.current.assembly;H.set(a.current.pointerX,a.current.pointerY),E.setFromCamera(H,i);let p=s&&null!==E.ray.intersectPlane(k,z);for(let e=0;e<w.length;e+=1){let t=w[e];if(R.set(0,0,0),p){let e=z.x-t.base.x,a=z.y-t.base.y,o=z.z-t.base.z,r=Math.sqrt(e*e+a*a+o*o);if(r<8.5&&r>1e-4){let t=1-r/8.5,i=t*t*2.4;R.set(e/r,a/r,o/r).multiplyScalar(i)}}t.offset.lerp(R,1-Math.exp(-(2.4*r)));let a=.4*Math.sin(.32*n+t.phase),o=.3*Math.cos(.24*n+1.3*t.phase),i=.25*Math.sin(.19*n+.7*t.phase);b.positions[3*e]=t.base.x+t.offset.x+a,b.positions[3*e+1]=t.base.y+t.offset.y+o,b.positions[3*e+2]=t.base.z+t.offset.z+i}b.geometry.attributes.position.needsUpdate=!0;let d=S.getAttribute("position").array,x=0;if(P.forEach(([e,t])=>{d[x]=b.positions[3*e],d[x+1]=b.positions[3*e+1],d[x+2]=b.positions[3*e+2],d[x+3]=b.positions[3*t],d[x+4]=b.positions[3*t+1],d[x+5]=b.positions[3*t+2],x+=6}),S.getAttribute("position").needsUpdate=!0,C.opacity+=((s?.58:.16)-C.opacity)*(1-Math.exp(-(2.2*r))),A&&M){let e=A.getAttribute("position"),t=e.array;for(let e=0;e<M.count;e+=1){let a=h(M.delays[e],Math.min(1,M.delays[e]+.28),c),o=M.initial[3*e],r=M.initial[3*e+1],i=M.initial[3*e+2],l=M.targets[3*e],s=M.targets[3*e+1],u=M.targets[3*e+2],p=o+(l-o)*a,d=r+(s-r)*a,m=i+(u-i)*a;a>.98&&(p+=.012*Math.sin(.7*n+M.phases[e]),d+=.01*Math.cos(.6*n+1.3*M.phases[e]),m+=.008*Math.sin(.5*n+.7*M.phases[e])),t[3*e]=p,t[3*e+1]=d,t[3*e+2]=m}e.needsUpdate=!0}if(f.current&&M){let t=u.width/u.height,a=2*(e?11:12)*Math.tan((e?52:42)*Math.PI/360),o=.96*Math.min(1,a*t/M.textWidth,a/M.textHeight),i=f.current.scale.x,n=l.cj9.lerp(i,o,1-Math.exp(-(2.5*r)));f.current.scale.setScalar(n),f.current.position.y=e?1.15:1}if(j&&(j.uniforms.uTime.value=n,j.uniforms.uParallax.value.set(t?0:a.current.pointerX,t?0:a.current.pointerY),j.uniforms.uScale.value=u.height*m.dpr*.5/Math.tan((e?52:42)*Math.PI/360)),T&&(T.uniforms.uTime.value=n,T.uniforms.uPixelRatio.value=m.dpr),g.current&&(g.current.opacity=t?.34:.34+.025*Math.sin(.65*n)),v.current){let e=t?1:1+.045*Math.sin(.85*n);v.current.scale.setScalar(e),v.current.rotation.y=t?0:v.current.rotation.y+.04*r}f.current&&(f.current.rotation.y=t?0:.012*Math.sin(.08*n))}),(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)("group",{ref:f,position:[0,e?1.15:1,0],children:A?(0,o.jsx)("points",{geometry:A,material:T,frustumCulled:!1}):null}),(0,o.jsx)("points",{geometry:b.geometry,material:j,frustumCulled:!1}),(0,o.jsx)("lineSegments",{geometry:S,material:C,frustumCulled:!1}),(0,o.jsxs)("group",{ref:v,position:[0,e?5:4,e?1.1:1.2],children:[(0,o.jsxs)("sprite",{scale:[2.9,2.9,1],children:[(0,o.jsx)("primitive",{object:F,attach:"map"}),(0,o.jsx)("spriteMaterial",{ref:g,color:"#FFD27A",transparent:!0,opacity:.34,blending:l.EZo,depthWrite:!1})]}),(0,o.jsxs)("mesh",{children:[(0,o.jsx)("sphereGeometry",{args:[.15,32,32]}),(0,o.jsx)("meshBasicMaterial",{color:"#FFD27A",toneMapped:!1})]}),(0,o.jsxs)("mesh",{rotation:[Math.PI/2,0,0],children:[(0,o.jsx)("torusGeometry",{args:[1.12,.006,8,180]}),(0,o.jsx)("meshBasicMaterial",{color:"#9FD8FF",transparent:!0,opacity:.24})]}),(0,o.jsxs)("mesh",{rotation:[Math.PI/2,0,.6],children:[(0,o.jsx)("torusGeometry",{args:[.72,.004,8,140]}),(0,o.jsx)("meshBasicMaterial",{color:"#F4F1FF",transparent:!0,opacity:.16})]})]})]})}let m=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,f=`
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
    vec2 parallax = uParallax * 0.6;

    float broad = fbm(p * 2.15 + drift + parallax);
    float fine = fbm(p * 4.4 - drift * 1.7 - parallax * 1.4);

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
`;function v({position:e,rotation:t,scale:a,opacity:r,reduced:i,motion:u}){let c=(0,n.useRef)(null),h=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uParallax:{value:new l.I9Y},uOpacity:{value:r}},vertexShader:m,fragmentShader:f,transparent:!0,depthWrite:!1,side:l.$EB,blending:l.EZo,toneMapped:!1}),[r]);return(0,n.useEffect)(()=>()=>h.dispose(),[h]),(0,s.F)((t,a)=>{let o=c.current;if(!o)return;let r=i?0:2.4*u.current.pointerX,n=i?0:1.5*u.current.pointerY;o.position.x+=(r-o.position.x)*Math.min(1,1.2*a),o.position.y+=(n-o.position.y)*Math.min(1,1.2*a),o.position.z=e[2]-2.5*u.current.scroll,i||(h.uniforms.uTime.value=t.clock.elapsedTime,h.uniforms.uParallax.value.set(u.current.pointerX,u.current.pointerY))}),(0,o.jsx)("group",{ref:c,position:e,rotation:t,scale:a,children:(0,o.jsxs)("mesh",{frustumCulled:!1,children:[(0,o.jsx)("planeGeometry",{args:[1,1]}),(0,o.jsx)("primitive",{object:h,attach:"material"})]})})}function g({mobile:e,reduced:t,motion:a}){let r=(0,n.useMemo)(()=>e?[{key:"near",position:[0,0,-42],scale:[88,62,1],opacity:.52,rotation:[0,.18,0]},{key:"far",position:[0,0,-86],scale:[130,88,1],opacity:.34,rotation:[0,-.24,0]}]:[{key:"near",position:[0,0,-42],scale:[92,66,1],opacity:.56,rotation:[0,.18,0]},{key:"far",position:[0,0,-88],scale:[142,96,1],opacity:.36,rotation:[0,-.24,0]}],[e]);return(0,o.jsx)("group",{children:r.map(e=>(0,o.jsx)(v,{position:e.position,rotation:e.rotation,scale:e.scale,opacity:e.opacity,reduced:t,motion:a},e.key))})}function x(){let e=document.createElement("canvas");e.width=64,e.height=64;let t=e.getContext("2d"),a=new l.GOR(e);if(!t)return a;let o=t.createRadialGradient(32,32,0,32,32,32);return o.addColorStop(0,"rgba(255, 255, 255, 1)"),o.addColorStop(.18,"rgba(255, 232, 190, 0.95)"),o.addColorStop(.45,"rgba(255, 210, 122, 0.34)"),o.addColorStop(1,"rgba(255, 210, 122, 0)"),t.fillStyle=o,t.fillRect(0,0,64,64),a.colorSpace=l.er$,a}function M({mobile:e,reduced:t,motion:a}){let r=(0,n.useRef)(null),i=(0,n.useRef)([]),u=(0,n.useRef)(0),c=(0,n.useRef)(0),h=(0,n.useRef)(2.4),p=(0,n.useMemo)(x,[]);return(0,n.useEffect)(()=>{let t=r.current;if(!t)return;let a=[],o=e?2:4;for(let e=0;e<o;e+=1){let e=new l.bdM(1,1),o=new l.BKk({uniforms:{uOpacity:{value:0},uColor:{value:new l.Q1f(0xfff0d8)}},vertexShader:`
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
        `,transparent:!0,depthWrite:!1,side:l.$EB,blending:l.EZo,toneMapped:!1}),r=new l.eaF(e,o);r.visible=!1;let i=new l.RoJ({map:p,color:0xffe7bd,transparent:!0,opacity:0,blending:l.EZo,depthWrite:!1}),n=new l.kxk(i);n.visible=!1,t.add(r),t.add(n),a.push({mesh:r,head:n,material:o,headMaterial:i,start:new l.Pq0,end:new l.Pq0,direction:new l.Pq0(0,0,-1),life:1,elapsed:0,length:8})}return i.current=a,c.current=0,h.current=2+3*Math.random(),()=>{a.forEach(e=>{e.mesh.geometry.dispose(),e.material.dispose(),e.headMaterial.dispose(),t.remove(e.mesh),t.remove(e.head)}),i.current=[]}},[e,p]),(0,n.useEffect)(()=>{t&&i.current.forEach(e=>{e.mesh.visible=!1,e.head.visible=!1})},[t]),(0,s.F)((e,o)=>{if(t)return;r.current&&(r.current.visible=!0);let n=i.current;if(0===n.length)return;if(c.current+=o,c.current>=h.current){c.current=0,h.current=2+3*Math.random();let e=n[u.current%n.length];u.current+=1;let t=new l.Pq0((Math.random()-.42)*38,16+20*Math.random(),-24-40*Math.random()),a=new l.Pq0(t.x+30+34*Math.random(),-24-22*Math.random(),-10-24*Math.random()),o=a.clone().sub(t).normalize();e.start.copy(t),e.end.copy(a),e.direction.copy(o),e.life=.9+.7*Math.random(),e.elapsed=0,e.length=6+9*Math.random(),e.mesh.quaternion.setFromUnitVectors(new l.Pq0(1,0,0),o),e.mesh.scale.set(e.length,.055+.055*Math.random(),1),e.material.uniforms.uColor.value.setHex(.32>Math.random()?0xffd9a0:0xfff4e4),e.mesh.visible=!0,e.head.visible=!0}let s=new l.Pq0;n.forEach(e=>{let t;if(!e.mesh.visible)return;e.elapsed+=o;let a=Math.min(1,e.elapsed/e.life);if(a>=1){e.mesh.visible=!1,e.head.visible=!1;return}s.lerpVectors(e.start,e.end,a*a*(3-2*a)),e.mesh.position.copy(s).addScaledVector(e.direction,-(.5*e.length)),e.head.position.copy(s);let r=Math.min(1,e.elapsed/.16)*(1-(t=Math.min(1,Math.max(0,(a-.72)/.28)))*t*(3-2*t))*.95;e.material.uniforms.uOpacity.value=r,e.headMaterial.opacity=r,e.head.scale.setScalar(1.35+(1-a)*1.9)}),a.current.scroll>.96&&(c.current=Math.min(c.current,.4*h.current))}),(0,o.jsx)("group",{ref:r})}function y({mobile:e,reduced:t,motion:a}){let r=(0,n.useRef)(null),{size:i,viewport:u}=(0,s.D)(),c=e?52:42,h=e?1e3:1900,{positions:p,sizes:d,phases:m,colors:f}=(0,n.useMemo)(()=>{let e=new Float32Array(3*h),t=new Float32Array(h),a=new Float32Array(h),o=new Float32Array(3*h);for(let r=0;r<h;r+=1){let i,n,l,s=30+72*Math.random(),u=Math.random()*Math.PI*2,c=2*Math.random()-1,h=Math.sqrt(Math.max(0,1-c*c));e[3*r]=s*h*Math.cos(u),e[3*r+1]=s*c*.8,e[3*r+2]=-34-s*h*Math.sin(u)*.6,t[r]=.06+Math.random()*Math.random()*.28,a[r]=Math.random()*Math.PI*2;let p=Math.random();p<.1?(i=1,n=.82,l=.48):(p<.32?(i=.62,n=.8):(i=.96,n=.95),l=1);let d=.68+.8*Math.random();o[3*r]=i*d,o[3*r+1]=n*d,o[3*r+2]=l*d}return{positions:e,sizes:t,phases:a,colors:o}},[h]),v=(0,n.useMemo)(()=>{let e=new l.LoY;return e.setAttribute("position",new l.THS(p,3)),e.setAttribute("aSize",new l.THS(d,1)),e.setAttribute("aPhase",new l.THS(m,1)),e.setAttribute("aColor",new l.THS(f,3)),e.boundingSphere??=new l.iyt(new l.Pq0(0,0,-70),140),e},[f,m,p,d]),g=(0,n.useMemo)(()=>new l.BKk({uniforms:{uTime:{value:0},uParallax:{value:new l.I9Y},uScale:{value:1}},vertexShader:`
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
            p.x += uParallax.x * 0.9;
            p.y += uParallax.y * 0.65;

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
        `,transparent:!0,depthWrite:!1,blending:l.EZo}),[]);return(0,n.useEffect)(()=>{let e=()=>{let e=i.height*u.dpr;g.uniforms.uScale.value=.5*e/Math.tan(c*Math.PI/360)};return e(),window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[c,g,i.height,u.dpr]),(0,n.useEffect)(()=>()=>{v.dispose(),g.dispose()},[v,g]),(0,s.F)((e,o)=>{let i=t?0:a.current.pointerX,n=t?0:a.current.pointerY,l=r.current;l&&(l.position.x+=(.9*i-l.position.x)*Math.min(1,2.2*o),l.position.y+=(.65*n-l.position.y)*Math.min(1,2.2*o),l.position.z=-(1.8*a.current.scroll),g.uniforms.uTime.value=t?0:e.clock.elapsedTime,g.uniforms.uParallax.value.set(t?0:a.current.pointerX,t?0:a.current.pointerY))}),(0,o.jsx)("group",{ref:r,children:(0,o.jsx)("points",{geometry:v,material:g})})}function w({mobile:e,reduced:t,motion:a,onReady:s}){return(0,o.jsxs)(r.Hl,{camera:{position:[0,e?.55:.35,e?11:12],fov:e?52:42,near:.1,far:240},dpr:e?[1,1.5]:[1,1.75],gl:{alpha:!0,antialias:!0,powerPreference:"high-performance",toneMapping:l.FV,toneMappingExposure:1.08,outputColorSpace:l.er$},children:[(0,o.jsx)("fog",{attach:"fog",args:["#030308",40,220]}),(0,o.jsxs)(n.Suspense,{fallback:null,children:[(0,o.jsx)(g,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(y,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(d,{mobile:e,reduced:t,motion:a,onReady:s}),(0,o.jsx)(M,{mobile:e,reduced:t,motion:a}),(0,o.jsx)(u,{mobile:e,reduced:t,motion:a})]}),(0,o.jsxs)(i.s0,{children:[(0,o.jsx)(i.mK,{luminanceThreshold:.84,luminanceSmoothing:.38,radius:.78,height:e?300:620}),!e&&(0,o.jsx)(i.Jp,{}),(0,o.jsx)(i.fE,{offset:1.18,darkness:.9})]})]})}}}]);