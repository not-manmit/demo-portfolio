import { useEffect, useRef } from 'react';
import { Renderer, Camera, Geometry, Program, Mesh } from 'ogl';

const ParticleField = ({ mouseRef }) => {
  const containerRef = useRef(null);
  
  useEffect(() => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const renderer = new Renderer({ 
      alpha: true, 
      antialias: true,
      dpr: Math.min(window.devicePixelRatio, 2)
    });
    const gl = renderer.gl;
    container.appendChild(gl.canvas);
    gl.clearColor(0, 0, 0, 0);
    
    let width = container.clientWidth;
    let height = container.clientHeight;
    gl.canvas.width = width * Math.min(window.devicePixelRatio, 2);
    gl.canvas.height = height * Math.min(window.devicePixelRatio, 2);
    gl.canvas.style.width = `${width}px`;
    gl.canvas.style.height = `${height}px`;
    gl.viewport(0, 0, width, height);
    
    const camera = new Camera(gl);
    camera.position.set(0, 0, 5);
    
    const geometry = new Geometry(gl, {
      position: { size: 2, data: new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]) },
      uv: { size: 2, data: new Float32Array([0, 0, 0, 1, 1, 1, 1, 0]) },
    });
    
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2;
      speeds[i] = 0.02 + Math.random() * 0.03;
      sizes[i] = 0.5 + Math.random() * 1.5;
    }
    
    const program = new Program(gl, {
      vertex: `
        attribute vec2 position;
        attribute vec2 uv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uResolution;
        
        varying vec2 vUv;
        varying float vAlpha;
        
        void main() {
          vUv = uv;
          vec3 pos = position;
          float angle = uTime * 0.1;
          float s = sin(angle);
          float c = cos(angle);
          mat2 rot = mat2(c, -s, s, c);
          pos.xy *= rot;
          pos.x += sin(uTime * 0.2 + uv.y * 3.14159) * 0.3;
          pos.y += cos(uTime * 0.15 + uv.x * 3.14159) * 0.3;
          
          vec2 mouseEffect = (uMouse - 0.5) * 0.5;
          pos.x += mouseEffect.x * 0.2;
          pos.y += mouseEffect.y * 0.2;
          
          gl_Position = vec4(pos, 1.0);
          vAlpha = 0.3 + 0.7 * sin(uTime * speeds + uv.x * 6.28318);
        }
      `,
      fragment: `
        precision highp float;
        uniform float uTime;
        varying vec2 vUv;
        varying float vAlpha;
        
        void main() {
          float dist = length(vUv - 0.5);
          float alpha = smoothstep(0.5, 0.0, dist) * vAlpha * 0.6;
          vec3 color = mix(
            vec3(0.39, 0.40, 0.95),
            vec3(0.02, 0.71, 0.83),
            sin(uTime * 0.1 + vUv.x * 3.14159) * 0.5 + 0.5
          );
          gl_FragColor = vec4(color, alpha);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: [0.5, 0.5] },
        uResolution: { value: [width, height] },
      },
      transparent: true,
      depthTest: false,
    });
    
    const meshes = [];
    for (let i = 0; i < particleCount; i++) {
      const mesh = new Mesh(gl, { geometry, program });
      mesh.position.set(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2]
      );
      mesh.scale.set(sizes[i], sizes[i], 1);
      mesh.userData.speed = speeds[i];
      meshes.push(mesh);
      mesh.setParent(container);
    }
    
    let animationId;
    const clock = { start: Date.now() };
    
    const update = () => {
      const elapsed = (Date.now() - clock.start) / 1000;
      program.uniforms.uTime.value = elapsed;
      
      if (mouseRef?.current) {
        const mouseX = mouseRef.current.x / window.innerWidth;
        const mouseY = 1 - mouseRef.current.y / window.innerHeight;
        program.uniforms.uMouse.value = [mouseX, mouseY];
      }
      
      meshes.forEach((mesh, i) => {
        mesh.rotation.z += 0.002;
        mesh.position.y += Math.sin(elapsed + i) * 0.002;
      });
      
      renderer.render({ scene: container, camera });
      animationId = requestAnimationFrame(update);
    };
    
    update();
    
    const handleResize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      gl.canvas.width = width * Math.min(window.devicePixelRatio, 2);
      gl.canvas.height = height * Math.min(window.devicePixelRatio, 2);
      gl.canvas.style.width = `${width}px`;
      gl.canvas.style.height = `${height}px`;
      gl.viewport(0, 0, width, height);
      program.uniforms.uResolution.value = [width, height];
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(gl.canvas)) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [mouseRef]);
  
  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default ParticleField;
