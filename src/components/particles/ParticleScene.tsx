import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { makeTargets, morphWeights, particleCount, rand } from "./shapes";

const vertexShader = /* glsl */ `
attribute vec3 aScissors;
attribute vec3 aWord;
attribute vec3 aDir;
attribute float aRand;
uniform float uSeg;
uniform float uBlend;
uniform float uCloud;
uniform float uTime;
uniform float uSize;
uniform float uPixel;
uniform vec3 uChampagne;
uniform vec3 uPearl;
uniform vec3 uBlush;
uniform vec3 uGold;
uniform vec3 uShine;
uniform vec3 uBg;
uniform float uSweepWidth;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec3 from = uSeg < .5 ? position : aScissors;
  vec3 to = uSeg < .5 ? aScissors : aWord;
  vec3 p = mix(from, to, uBlend);

  // Nuvola morbida a metà di ogni passaggio
  float wob = uTime * .35 + aRand * 6.2831;
  vec3 drift = vec3(sin(wob), cos(wob * 1.3), sin(wob * .7)) * .08;
  p += (aDir * (.9 + aRand * 1.1) + drift) * uCloud;

  // Leggero movimento dei fili quando la ciocca è ferma
  float hairAmt = (1. - uSeg) * (1. - uBlend);
  p.x += sin(p.y * 1.6 + uTime * .7 + aRand * .8) * .045 * hairAmt;
  p.z += cos(p.y * 1.2 + uTime * .5) * .04 * hairAmt;

  // Colore: champagne e perla, con una sfumatura rosa cipria
  vec3 base = mix(uChampagne, uPearl, smoothstep(.55, .98, aRand));
  base = mix(base, uBlush, step(aRand, .16) * .75);

  // Scritta finale in oro, con un riflesso di luce lento che la attraversa
  float wordAmt = uSeg * uBlend * (1. - uCloud);
  float sweepX = mod(uTime * .55, uSweepWidth * 1.8) - uSweepWidth * .9;
  float band = exp(-pow((p.x - sweepX - p.y * .35) * 1.6, 2.));
  vec3 col = mix(base, uGold, wordAmt * .8);
  col = mix(col, uShine, band * wordAmt * .85);

  vec4 mv = modelViewMatrix * vec4(p, 1.);
  // Profondità: le particelle lontane sono più piccole e più chiare
  float near = clamp((p.z + 1.4) / 2.4, 0., 1.);
  col = mix(uBg, col, .62 + .38 * near);
  vColor = col;
  vAlpha = .7 + .3 * near;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * uPixel * (.55 + .55 * near) * (7.8 / -mv.z);
}`;

const fragmentShader = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - .5);
  if (d > .5) discard;
  float a = smoothstep(.5, .18, d) * vAlpha;
  gl_FragColor = vec4(vColor, a);
}`;

const hex = (value: string) => {
  const c = new THREE.Color();
  c.setStyle(value, THREE.NoColorSpace);
  return new THREE.Vector3(c.r, c.g, c.b);
};

type Props = { progress: RefObject<number>; onReady: () => void };

function Particles({ progress, onReady }: Props) {
  const { size, viewport, gl, invalidate } = useThree();
  const mobile = size.width < 700;
  const count = particleCount(mobile);
  const H = viewport.height;
  const W = viewport.width;
  // Area utile per la forma (sopra ai testi dell'hero)
  const areaH = H * (mobile ? 0.42 : 0.47);
  const areaW = W * 0.9;
  const centerY = H * (mobile ? 0.18 : 0.115);
  const fitW = Math.round(areaW * 20) / 20;
  const fitH = Math.round(areaH * 20) / 20;

  const data = useMemo(() => {
    const targets = makeTargets(count, { width: fitW, height: fitH });
    const dirs = new Float32Array(count * 3);
    const rnd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // direzione casuale su una sfera, per la nuvola
      const u = rand(i * 0.71 + 3) * 2 - 1;
      const th = rand(i * 1.93 + 7) * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      dirs[i * 3] = r * Math.cos(th) * 1.3;
      dirs[i * 3 + 1] = r * Math.sin(th) * 0.9;
      dirs[i * 3 + 2] = u * 1.1;
      rnd[i] = rand(i * 2.17 + 11);
    }
    return { ...targets, dirs, rnd };
  }, [count, fitW, fitH]);

  const smooth = useRef(progress.current ?? 0);
  const readyOnce = useRef(false);
  const uniforms = useMemo(
    () => ({
      uSeg: { value: 0 },
      uBlend: { value: 0 },
      uCloud: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: mobile ? 3.4 : 4.4 },
      uPixel: { value: Math.min(gl.getPixelRatio(), 2) },
      uChampagne: { value: hex("#B89B72") },
      uPearl: { value: hex("#D9CFC1") },
      uBlush: { value: hex("#D9A9A0") },
      uGold: { value: hex("#9A7A45") },
      uShine: { value: hex("#E6C88C") },
      uBg: { value: hex("#FAF7F2") },
      uSweepWidth: { value: Math.max(3, fitW) },
    }),
    [mobile, gl, fitW],
  );

  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  // Finché nessuno interagisce la scena resta ferma (risparmia processore e batteria):
  // al primo scroll, tocco, movimento del mouse o tasto parte l'animazione continua.
  const live = useRef(false);
  useEffect(() => {
    const wake = () => {
      live.current = true;
      invalidate();
    };
    const events = ["scroll", "pointermove", "touchstart", "wheel", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, wake, { passive: true }));
    return () => events.forEach((e) => window.removeEventListener(e, wake));
  }, [invalidate]);
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    // R3F può copiare l'oggetto uniforms: aggiorniamo sempre quelli del materiale vero.
    const u = (material.current?.uniforms ?? uniforms) as typeof uniforms;
    smooth.current = THREE.MathUtils.lerp(
      smooth.current,
      progress.current ?? 0,
      1 - Math.exp(-5 * dt),
    );
    const w = morphWeights(smooth.current);
    u.uSeg.value = w.segment;
    u.uBlend.value = w.blend;
    u.uCloud.value = w.cloud;
    u.uTime.value += dt;
    if (points.current) {
      const t = u.uTime.value;
      points.current.rotation.y =
        Math.sin(t * 0.18) * 0.12 * (1 - w.segment * w.blend * 0.6) + state.pointer.x * 0.06;
      points.current.rotation.x = state.pointer.y * -0.03;
    }
    if (!readyOnce.current) {
      readyOnce.current = true;
      onReady();
    }
    if (live.current || Math.abs(smooth.current - (progress.current ?? 0)) > 1e-4) invalidate();
  });

  return (
    <points ref={points} key={`${count}-${fitW}-${fitH}`} position={[0, centerY, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.hair, 3]} />
        <bufferAttribute attach="attributes-aScissors" args={[data.scissors, 3]} />
        <bufferAttribute attach="attributes-aWord" args={[data.word, 3]} />
        <bufferAttribute attach="attributes-aDir" args={[data.dirs, 3]} />
        <bufferAttribute attach="attributes-aRand" args={[data.rnd, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export default function ParticleScene({
  progress,
  active,
}: {
  progress: RefObject<number>;
  active: boolean;
}) {
  const [ready, setReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let alive = true;
    // La scena 3D parte quando il browser è libero, dopo il primo disegno della pagina.
    const idle = (fn: () => void) =>
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(fn, { timeout: 2000 })
        : setTimeout(fn, 300);
    const done = () => idle(() => alive && setFontsReady(true));
    Promise.all([document.fonts.load('600 230px "Cormorant Garamond"'), document.fonts.ready]).then(
      done,
      done,
    );
    return () => {
      alive = false;
    };
  }, []);
  return (
    <div className="scene" data-scene-ready={ready ? "true" : undefined} aria-hidden="true">
      {fontsReady && (
        <Canvas
          frameloop={active ? "demand" : "never"}
          camera={{ position: [0, 0, 7.8], fov: 45 }}
          dpr={[1, 2]}
          gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
        >
          <Particles progress={progress} onReady={() => setReady(true)} />
        </Canvas>
      )}
    </div>
  );
}
