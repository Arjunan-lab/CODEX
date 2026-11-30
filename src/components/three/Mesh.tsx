import { useEffect, useRef } from 'react';
import * as THREE from 'three';
// The still supplies the first frame. Displace its UVs smoothly around the pointer.
export default function Mesh() {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('webgl2', {
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
      if (!context) return;
      renderer = new THREE.WebGLRenderer({
        canvas,
        context,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    const scene = new THREE.Scene(),
      camera = new THREE.Camera();
    let disposed = false,
      loaded = false,
      visible = false,
      frame = 0;
    const mouse = new THREE.Vector2(0.74, 0.55);
    const uniforms = {
      imageMap: { value: null as THREE.Texture | null },
      pointer: { value: mouse.clone() },
      aspect: { value: 1 },
      phase: { value: 0 },
    };
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader:
        'varying vec2 pos;void main(){pos=uv;gl_Position=vec4(position,1.);}',
      fragmentShader: `
 uniform sampler2D imageMap; uniform vec2 pointer;uniform float aspect;uniform float phase;varying vec2 pos;
 void main(){vec2 uv=pos;vec2 d=uv-pointer;float w=exp(-13.*dot(d,d));uv+=vec2(sin(phase+uv.y*5.),cos(phase*.8+uv.x*5.))*.0035*w;
 uv=(uv-.5)*vec2(min(1.,aspect/1.5),min(1.,1.5/aspect))+.5;
 gl_FragColor=texture2D(imageMap,clamp(uv,0.,1.));}`,
    });
    scene.add(new THREE.Mesh(geometry, material));
    el.appendChild(renderer.domElement);
    let previous = 0;
    function draw(time: number) {
      if (disposed || !visible || document.hidden || !loaded) {
        frame = 0;
        return;
      }
      if (time - previous >= 32) {
        uniforms.phase.value += 0.016;
        uniforms.pointer.value.lerp(mouse, 0.07);
        renderer.render(scene, camera);
        previous = time;
      }
      frame = requestAnimationFrame(draw);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      if (visible && !document.hidden && loaded && !disposed)
        frame = requestAnimationFrame(draw);
    }
    const tex = new THREE.TextureLoader().load('/assets/reel/mesh.webp', () => {
      if (disposed) return;
      loaded = true;
      uniforms.imageMap.value = tex;
      sync();
    });
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(el);
    const resize = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      if (height) {
        uniforms.aspect.value = width / height;
        renderer.setSize(width, height);
      }
    });
    resize.observe(el);
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mouse.set(
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height,
      );
    };
    el.parentElement?.addEventListener('pointermove', move);
    document.addEventListener('visibilitychange', sync);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      resize.disconnect();
      el.parentElement?.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', sync);
      geometry.dispose();
      material.dispose();
      tex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="mesh-layer" ref={mount} aria-hidden="true" />;
}
