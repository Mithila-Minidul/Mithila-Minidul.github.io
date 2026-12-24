import { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { CanvasTexture, SRGBColorSpace } from 'three';
import { Environment, Lightformer } from '@react-three/drei';
import GlassShapes from './GlassShapes';

const isLowPowerDevice = () => {
  const device = navigator as Navigator & { deviceMemory?: number };
  return (
    window.matchMedia('(max-width: 760px)').matches ||
    (device.deviceMemory !== undefined && device.deviceMemory <= 4) ||
    device.hardwareConcurrency <= 4
  );
};

// paints the same pastel glows as the page background, so glass never samples "nothing"
function Backdrop() {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#f5f5f7';
    ctx.fillRect(0, 0, 512, 512);
    const glow = (x: number, y: number, rx: number, ry: number, hex: string) => {
      ctx.save();
      ctx.translate(x * 512, y * 512);
      ctx.scale(rx * 512, ry * 512);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, hex);
      g.addColorStop(0.7, hex + '00');
      ctx.fillStyle = g;
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();
    };
    glow(0.85, 0.08, 0.6, 0.5, '#ffd9c9');
    glow(0.1, 0.3, 0.55, 0.55, '#d9e2ff');
    glow(0.7, 0.95, 0.5, 0.5, '#cdf2e4');
    const texture = new CanvasTexture(c);
    texture.colorSpace = SRGBColorSpace;
    scene.background = texture;
    return () => {
      scene.background = null;
      texture.dispose();
    };
  }, [scene]);
  return null;
}

const SCENE_FPS = 30;
const FRAME_INTERVAL = 1000 / SCENE_FPS;

function FrameTicker({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (!active) return;

    let raf = 0;
    let previous = 0;
    const tick = (time: number) => {
      if (time - previous >= FRAME_INTERVAL) {
        previous = time;
        invalidate();
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, invalidate]);

  return null;
}

function RenderStaticFrame({ enabled }: { enabled: boolean }) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    if (enabled) invalidate();
  }, [enabled, invalidate]);

  return null;
}

export default function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [scrolling, setScrolling] = useState(false);
  const [lowPower, setLowPower] = useState(() => typeof window !== 'undefined' && isLowPowerDevice());
  const [reduceMotion, setReduceMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportPreference = window.matchMedia('(max-width: 760px)');
    const updateMotionPreference = () => setReduceMotion(motionPreference.matches);
    const updateDeviceProfile = () => setLowPower(isLowPowerDevice());
    motionPreference.addEventListener('change', updateMotionPreference);
    viewportPreference.addEventListener('change', updateDeviceProfile);

    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.02 });
    const element = ref.current;
    if (element) io.observe(element);

    let scrollTimer = 0;
    const handleScroll = () => {
      setScrolling(true);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => setScrolling(false), 140);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      motionPreference.removeEventListener('change', updateMotionPreference);
      viewportPreference.removeEventListener('change', updateDeviceProfile);
      io.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(scrollTimer);
    };
  }, []);

  const animating = visible && !scrolling && !reduceMotion;

  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
      <Canvas
        flat
        dpr={1}
        gl={{
          alpha: false,
          antialias: !lowPower,
          stencil: false,
          powerPreference: lowPower ? 'low-power' : 'high-performance',
        }}
        frameloop="demand"
        camera={{ position: [0, 0, 7], fov: 35 }}
        onCreated={({ gl }) => {
          // One shared half-resolution transmission buffer instead of a full
          // render pass per glass mesh; the refractive blur hides the lower res.
          gl.transmissionResolutionScale = 0.5;
        }}
      >
        <FrameTicker active={animating} />
        <Backdrop />
        <RenderStaticFrame enabled={visible && reduceMotion} />
        <Environment resolution={lowPower ? 128 : 192}>
          <Lightformer form="rect" intensity={3} position={[0, 5, -5]} scale={[10, 4, 1]} />
          <Lightformer form="ring" intensity={2} position={[-5, 1, 2]} scale={4} />
          <Lightformer form="rect" intensity={1.5} position={[5, -2, 3]} scale={[6, 6, 1]} color="#ffd9c9" />
        </Environment>
        <GlassShapes reduceMotion={reduceMotion} lowPower={lowPower} />
      </Canvas>
    </div>
  );
}