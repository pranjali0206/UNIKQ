import { OrbitControls } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import type { RefObject } from 'react';
import { BufferAttribute, BufferGeometry, DoubleSide, Object3D, Quaternion, Vector3 } from 'three';
import type { Group, InstancedMesh, Mesh, MeshBasicMaterial } from 'three';
import { howItWorks } from '../data/site';
import { ConeCloth } from './cloth';
import type { ClothShape } from './cloth';
import { concreteMap, radialAlphaMap, weaveNormalMap } from './textures';

import type { SceneState } from './types';

type Props = {
  state: SceneState;
  /** False while the section is off screen: rendering and simulation pause. */
  active: boolean;
  /** Lower cloth resolution and cheaper rendering on small screens. */
  mobile: boolean;
  /** Scroll progress through the section, 0..1, read every frame. */
  scrollRef: RefObject<number>;
};

// Accent read from the design token (--color-sky), so the 3D labels follow it.
// This chunk only loads in the browser, after the page's CSS.
const SKY = getComputedStyle(document.documentElement).getPropertyValue('--color-sky').trim();
const STEEL = '#c3cad2';
const MAST_TOP = 3.75;
const ANCHORS = 6;

const shapeFor = (mobile: boolean): ClothShape => ({
  rings: mobile ? 9 : 14,
  segments: mobile ? 30 : 48,
  anchors: ANCHORS,
  ringRadius: 0.32,
  ringHeight: 3.25,
  edgeRadius: 3.2,
  edgeHeight: 1.35,
});

const anchorAngle = (a: number) => (a / ANCHORS) * Math.PI * 2;
const UP = new Vector3(0, 1, 0);

/** A cylinder from `from` to `to`. */
function Rod({
  from,
  to,
  radius,
  color = STEEL,
  metal = 0.55,
  rough = 0.4,
}: {
  from: [number, number, number];
  to: [number, number, number];
  radius: number;
  color?: string;
  metal?: number;
  rough?: number;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const a = new Vector3(...from);
    const b = new Vector3(...to);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const q = new Quaternion().setFromUnitVectors(UP, dir.normalize());
    return { position: a.add(b).multiplyScalar(0.5), quaternion: q, length: len };
  }, [from, to]);
  return (
    <mesh position={position} quaternion={quaternion} castShadow>
      <cylinderGeometry args={[radius, radius, length, 10]} />
      <meshStandardMaterial color={color} metalness={metal} roughness={rough} />
    </mesh>
  );
}

function Structure({ shape }: { shape: ClothShape }) {
  const posts = Array.from({ length: ANCHORS }, (_, a) => {
    const ang = anchorAngle(a);
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const R = shape.edgeRadius;
    return {
      top: [c * R, shape.edgeHeight + 0.08, s * R] as [number, number, number],
      foot: [c * R * 1.03, 0, s * R * 1.03] as [number, number, number],
      ground: [c * (R + 1.15), 0.02, s * (R + 1.15)] as [number, number, number],
    };
  });
  const hangers = Array.from({ length: 6 }, (_, k) => {
    const ang = (k / 6) * Math.PI * 2 + 0.26;
    return [
      Math.cos(ang) * shape.ringRadius,
      shape.ringHeight,
      Math.sin(ang) * shape.ringRadius,
    ] as [number, number, number];
  });

  return (
    <group>
      {/* Mast, cap and base plate */}
      <Rod from={[0, 0, 0]} to={[0, MAST_TOP, 0]} radius={0.075} />
      <mesh position={[0, MAST_TOP + 0.06, 0]} castShadow>
        <coneGeometry args={[0.09, 0.14, 12]} />
        <meshStandardMaterial color={STEEL} metalness={0.55} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
        <boxGeometry args={[0.45, 0.04, 0.45]} />
        <meshStandardMaterial color="#6d747c" metalness={0.6} roughness={0.5} />
      </mesh>

      {/* High point ring and its hangers from the mast top */}
      <mesh position={[0, shape.ringHeight, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[shape.ringRadius, 0.035, 10, 40]} />
        <meshStandardMaterial color={STEEL} metalness={0.6} roughness={0.35} />
      </mesh>
      {hangers.map((h, k) => (
        <Rod key={k} from={[0, MAST_TOP, 0]} to={h} radius={0.01} color="#9aa3ad" />
      ))}

      {/* Perimeter posts, tension cables and base plates */}
      {posts.map((p, a) => (
        <group key={a}>
          <Rod from={p.foot} to={p.top} radius={0.05} />
          <Rod from={p.top} to={p.ground} radius={0.012} color="#9aa3ad" rough={0.5} />
          <mesh position={[p.foot[0], 0.02, p.foot[2]]} receiveShadow>
            <boxGeometry args={[0.3, 0.04, 0.3]} />
            <meshStandardMaterial color="#6d747c" metalness={0.6} roughness={0.5} />
          </mesh>
          <mesh position={[p.ground[0], 0.03, p.ground[2]]}>
            <boxGeometry args={[0.16, 0.06, 0.16]} />
            <meshStandardMaterial color="#6d747c" metalness={0.6} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Ground() {
  const map = useMemo(() => concreteMap(), []);
  const alpha = useMemo(() => radialAlphaMap(), []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[7, 64]} />
      <meshStandardMaterial map={map} alphaMap={alpha} transparent roughness={0.95} />
    </mesh>
  );
}

type Arrow = { seed: number; x: number; z: number };

/** Rain arrows falling onto the canopy, or uplift arrows rising under the +x side. */
function Arrows({ kind, on }: { kind: 'rain' | 'uplift'; on: boolean }) {
  const arrows = useMemo<Arrow[]>(
    () =>
      Array.from({ length: kind === 'rain' ? 9 : 5 }, (_, k) => {
        const ang = (k / (kind === 'rain' ? 9 : 5)) * Math.PI * 2;
        const r = 0.9 + (k % 3) * 0.7;
        return {
          seed: k * 0.37,
          x: kind === 'rain' ? Math.cos(ang) * r : 1.3 + (k % 3) * 0.55,
          z: kind === 'rain' ? Math.sin(ang) * r : (k - 2) * 0.6,
        };
      }),
    [kind],
  );
  const groups = useRef<Array<Group | null>>([]);
  const materials = useRef<Array<MeshBasicMaterial | null>>([]);
  const level = useRef(0);

  useFrame((s, delta) => {
    level.current += ((on ? 1 : 0) - level.current) * Math.min(1, delta * 4);
    const t = s.clock.elapsedTime;
    arrows.forEach((a, k) => {
      const g = groups.current[k];
      if (!g) return;
      const phase = (t * 0.6 + a.seed) % 1;
      g.position.set(a.x, kind === 'rain' ? 5.6 - phase * 1.6 : 0.2 + phase * 1.0, a.z);
      g.visible = level.current > 0.02;
    });
    for (const m of materials.current) if (m) m.opacity = level.current * 0.9;
  });

  const dir = kind === 'rain' ? Math.PI : 0;
  return (
    <group>
      {arrows.map((_, k) => (
        <group
          key={k}
          ref={(g) => {
            groups.current[k] = g;
          }}
          rotation={[dir, 0, 0]}
        >
          <mesh>
            <cylinderGeometry args={[0.018, 0.018, 0.5, 6]} />
            <meshBasicMaterial
              ref={(m) => {
                materials.current[k * 2] = m;
              }}
              color={SKY}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <coneGeometry args={[0.07, 0.16, 10]} />
            <meshBasicMaterial
              ref={(m) => {
                materials.current[k * 2 + 1] = m;
              }}
              color={SKY}
              transparent
              opacity={0}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

const PULSES_PER_PATH = 3;

/**
 * Sky light pulses along the load path, in sequence: up the membrane to the
 * ring, around the ring, down the mast, then out along the cables into the ground.
 */
function LoadPath({ cloth, shape, on }: { cloth: ConeCloth; shape: ClothShape; on: boolean }) {
  const meshRef = useRef<InstancedMesh>(null);
  const total = (ANCHORS * 2 + 2) * PULSES_PER_PATH;
  const dummy = useMemo(() => new Object3D(), []);
  const level = useRef(0);
  const tmp = useMemo<[number, number, number]>(() => [0, 0, 0], []);
  const tmp2 = useMemo<[number, number, number]>(() => [0, 0, 0], []);

  useFrame((s, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    level.current += ((on ? 1 : 0) - level.current) * Math.min(1, delta * 4);
    const t = s.clock.elapsedTime / 3.2;
    let n = 0;
    const place = (x: number, y: number, z: number, scale: number) => {
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scale * level.current);
      dummy.updateMatrix();
      mesh.setMatrixAt(n++, dummy.matrix);
    };
    const step = shape.segments / ANCHORS;
    const span = (from: number, to: number, p: number) =>
      p < from || p > to ? -1 : (p - from) / (to - from);

    for (let k = 0; k < PULSES_PER_PATH; k++) {
      const p = (t + k * 0.06) % 1;
      const size = 1 - k * 0.22;

      // 1. Membrane: edge anchor up the meridian to the ring.
      const m = span(0, 0.34, p);
      for (let a = 0; a < ANCHORS; a++) {
        if (m < 0) {
          place(0, 0, 0, 0);
          continue;
        }
        const f = (1 - m) * shape.rings;
        const i0 = Math.floor(f);
        const i1 = Math.min(shape.rings, i0 + 1);
        const w = f - i0;
        cloth.vertex(i0, a * step, tmp);
        cloth.vertex(i1, a * step, tmp2);
        place(
          tmp[0] + (tmp2[0] - tmp[0]) * w,
          tmp[1] + (tmp2[1] - tmp[1]) * w + 0.04,
          tmp[2] + (tmp2[2] - tmp[2]) * w,
          size,
        );
      }

      // 2. Around the ring (two pulses, opposite directions).
      const r = span(0.34, 0.46, p);
      for (const sign of [1, -1]) {
        if (r < 0) place(0, 0, 0, 0);
        else {
          const ang = sign * r * Math.PI;
          place(
            Math.cos(ang) * shape.ringRadius,
            shape.ringHeight,
            Math.sin(ang) * shape.ringRadius,
            size,
          );
        }
      }

      // 3. Down the mast (uses the first cable slot, whose window comes later).
      // 4. Out along each post's cable into the ground.
      const c = span(0.62, 1, p);
      const mast = span(0.46, 0.62, p);
      for (let a = 0; a < ANCHORS; a++) {
        const ang = anchorAngle(a);
        const R = shape.edgeRadius;
        if (a === 0 && mast >= 0) {
          place(0, shape.ringHeight - mast * shape.ringHeight, 0, size * 1.2);
          continue;
        }
        if (c < 0) {
          place(0, 0, 0, 0);
          continue;
        }
        const x0 = Math.cos(ang) * R;
        const z0 = Math.sin(ang) * R;
        const x1 = Math.cos(ang) * (R + 1.15);
        const z1 = Math.sin(ang) * (R + 1.15);
        const y0 = shape.edgeHeight + 0.08;
        place(x0 + (x1 - x0) * c, y0 - y0 * c, z0 + (z1 - z0) * c, size);
      }
    }
    while (n < total) {
      dummy.scale.setScalar(0);
      dummy.updateMatrix();
      mesh.setMatrixAt(n++, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.visible = level.current > 0.01;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, total]} frustumCulled={false}>
      <sphereGeometry args={[0.075, 12, 12]} />
      <meshBasicMaterial color={SKY} toneMapped={false} />
    </instancedMesh>
  );
}

type LabelKey = 'membrane' | 'mast' | 'cables' | 'ring';
const LABEL_KEYS: LabelKey[] = ['membrane', 'mast', 'cables', 'ring'];

/** Group-local anchor point of each label. */
function labelPoints(shape: ClothShape): Record<LabelKey, Vector3> {
  const ang = anchorAngle(1);
  const R = shape.edgeRadius;
  return {
    membrane: new Vector3(0, 2.55, R * 0.5),
    mast: new Vector3(0.05, 0.75, 0),
    cables: new Vector3(Math.cos(ang) * (R + 0.7), 0.75, Math.sin(ang) * (R + 0.7)),
    ring: new Vector3(0, shape.ringHeight + 0.55, 0),
  };
}

function Canopy({
  state,
  mobile,
  scrollRef,
  labelRefs,
}: Omit<Props, 'active'> & { labelRefs: RefObject<Array<HTMLSpanElement | null>> }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const shape = useMemo(() => shapeFor(mobile), [mobile]);
  // Pre-stress settles before the first frame is shown.
  const cloth = useMemo(() => new ConeCloth(shape).settle(), [shape]);
  const points = useMemo(() => labelPoints(shape), [shape]);
  const tmp = useMemo(() => new Vector3(), []);
  const meshRef = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);
  const acc = useRef(0);
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const geometry = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(cloth.positions, 3));
    g.setAttribute('uv', new BufferAttribute(cloth.uvs, 2));
    g.setIndex(new BufferAttribute(cloth.indices, 1));
    g.computeVertexNormals();
    return g;
  }, [cloth]);
  const normalMap = useMemo(() => weaveNormalMap(), []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((s, delta) => {
    const st = stateRef.current;
    const STEP = 1 / 60;
    acc.current = Math.min(acc.current + delta, STEP * 3);
    while (acc.current >= STEP) {
      cloth.step(STEP, {
        time: s.clock.elapsedTime,
        weight: st.rain ? 2.6 : 1,
        wind: st.wind,
        uplift: st.uplift,
      });
      acc.current -= STEP;
    }
    const g = meshRef.current?.geometry;
    if (g) {
      g.attributes.position.needsUpdate = true;
      g.computeVertexNormals();
      g.computeBoundingSphere();
    }

    // Project each label's anchor to screen space and move its DOM element there.
    const group = groupRef.current;
    if (group) {
      group.updateMatrixWorld();
      LABEL_KEYS.forEach((key, k) => {
        const el = labelRefs.current?.[k];
        if (!el) return;
        tmp.copy(points[key]).applyMatrix4(group.matrixWorld).project(camera);
        const x = ((tmp.x + 1) / 2) * size.width;
        const y = ((1 - tmp.y) / 2) * size.height;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`;
      });
    }

    // Scroll turns the model through about 40 degrees.
    if (groupRef.current) {
      const target = -0.35 + (scrollRef.current ?? 0) * 0.7;
      groupRef.current.rotation.y +=
        (target - groupRef.current.rotation.y) * Math.min(1, delta * 4);
    }
  });

  return (
    <group ref={groupRef} rotation={[0, -0.35, 0]}>
      <mesh ref={meshRef} geometry={geometry} castShadow>
        <meshStandardMaterial
          color="#fbfaf7"
          roughness={0.82}
          metalness={0}
          side={DoubleSide}
          normalMap={normalMap}
          normalScale={[0.35, 0.35]}
          emissive="#2b3440"
          emissiveIntensity={0.3}
        />
      </mesh>
      <Structure shape={shape} />
      <Arrows kind="rain" on={state.rain} />
      <Arrows kind="uplift" on={state.uplift} />
      <LoadPath cloth={cloth} shape={shape} on={state.loadPath} />
    </group>
  );
}

/** Lets vertical swipes scroll the page on touch screens; horizontal drags still orbit. */
function TouchScrollFix() {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const id = window.setTimeout(() => {
      gl.domElement.style.touchAction = 'pan-y';
    }, 0);
    return () => window.clearTimeout(id);
  }, [gl]);
  return null;
}

export default function TensileScene({ state, active, mobile, scrollRef }: Props) {
  const labelRefs = useRef<Array<HTMLSpanElement | null>>([]);
  return (
    <div className="absolute inset-0">
      <Canvas
        shadows="percentage"
        dpr={[1, 1.75]}
        frameloop={active ? 'always' : 'never'}
        camera={{ position: [7.7, 3.7, 7.7], fov: mobile ? 44 : 38, near: 0.1, far: 60 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
        aria-hidden="true"
      >
        <fog attach="fog" args={['#0b2545', 15, 30]} />
        <hemisphereLight args={['#9db8d9', '#3a2f2a', 0.7]} />
        <directionalLight
          color="#ffd3a1"
          intensity={2.2}
          position={[6, 4.5, 2.5]}
          castShadow
          shadow-mapSize={[mobile ? 512 : 1024, mobile ? 512 : 1024]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-radius={4}
          shadow-bias={-0.0005}
        />
        <directionalLight color="#6f9bd1" intensity={0.6} position={[-5, 3, -4]} />
        <Canopy state={state} mobile={mobile} scrollRef={scrollRef} labelRefs={labelRefs} />
        <Ground />
        <OrbitControls
          makeDefault
          target={[0, 1.7, 0]}
          enableZoom={false}
          enablePan={false}
          enableDamping
          minPolarAngle={0.85}
          maxPolarAngle={1.42}
          minAzimuthAngle={Math.PI / 4 - 0.7}
          maxAzimuthAngle={Math.PI / 4 + 0.7}
        />
        <TouchScrollFix />
      </Canvas>
      {/* Labels: DOM overlay, positioned from the camera every frame. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {LABEL_KEYS.map((key, k) => (
          <span
            key={key}
            ref={(el) => {
              labelRefs.current[k] = el;
            }}
            className="border-sky/60 bg-navy/85 text-paper absolute top-0 left-0 rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap shadow-[0_6px_20px_-8px_rgb(0_0_0/0.6)] transition-opacity duration-500"
            style={{ opacity: state.loadPath ? 1 : 0, transform: 'translate3d(-999px, -999px, 0)' }}
          >
            {howItWorks.labels[key]}
          </span>
        ))}
      </div>
    </div>
  );
}
