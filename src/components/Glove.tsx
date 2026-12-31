"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "./useReducedMotion";

const ORANGE = "#ff5a1c";
const YELLOW = "#e8f52a";

const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return x - Math.floor(x);
};

const pointer = { x: 0, y: 0 };

function Rubber({ color = ORANGE }: { color?: string }) {
  return <meshPhysicalMaterial color={color} roughness={0.32} clearcoat={1} clearcoatRoughness={0.18} />;
}

function Eye({ x }: { x: number }) {
  const pupil = useRef<THREE.Mesh>(null);
  useFrame(() => {
    pupil.current?.position.set(pointer.x * 0.055, pointer.y * 0.055, 0.1);
  });
  return (
    <group position={[x, 0.02, 0.3]}>
      <mesh>
        <sphereGeometry args={[0.15, 20, 20]} />
        <meshPhysicalMaterial color="white" roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh ref={pupil}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial color="#17166b" roughness={0.2} />
      </mesh>
    </group>
  );
}

type FingerProps = { index: number; angle: number; radius: number; length: number; still: boolean; eyes?: boolean };

function Finger({ index, angle, radius, length, still, eyes }: FingerProps) {
  const root = useRef<THREE.Group>(null);
  const middle = useRef<THREE.Group>(null);
  const tip = useRef<THREE.Group>(null);
  const spring = useRef({ size: 0, speed: 0 });
  const segment = length / 3;
  const depth = index % 2 ? -0.24 : 0.14;

  useFrame(({ clock }, rawDelta) => {
    if (!root.current || !middle.current || !tip.current) return;
    const delta = Math.min(rawDelta, 1 / 30);
    const s = spring.current;
    if (still) {
      s.size = 1;
      root.current.rotation.z = -angle;
    } else {
      s.speed += (1 - s.size) * 190 * delta;
      s.speed *= Math.exp(-9 * delta);
      s.size += s.speed * delta;
      root.current.rotation.z = THREE.MathUtils.damp(root.current.rotation.z, -angle, 7, delta);
    }
    root.current.scale.setScalar(Math.max(0.001, s.size));
    root.current.position.set(Math.sin(angle) * 0.82, Math.cos(angle) * 0.9, depth);

    const t = still ? index * 2 : clock.elapsedTime * (1.1 + noise(index) * 1.3) + index * 1.9;
    const lean = pointer.x * 0.12;
    root.current.rotation.x = Math.sin(t * 0.8) * 0.1;
    middle.current.rotation.z = Math.sin(t) * 0.2 - lean;
    middle.current.rotation.x = 0.12 + Math.sin(t * 1.3) * 0.16;
    tip.current.rotation.z = Math.sin(t + 0.9) * 0.28 - lean;
    tip.current.rotation.x = 0.14 + Math.sin(t * 1.3 + 0.7) * 0.2;
  });

  const bone = (
    <mesh position={[0, segment / 2, 0]}>
      <capsuleGeometry args={[radius, segment, 10, 24]} />
      <Rubber />
    </mesh>
  );

  return (
    <group ref={root}>
      {bone}
      <group ref={middle} position={[0, segment, 0]}>
        {bone}
        <group ref={tip} position={[0, segment, 0]}>
          {bone}
          {eyes && (
            <group position={[0, segment, 0]}>
              <Eye x={-0.13} />
              <Eye x={0.15} />
            </group>
          )}
        </group>
      </group>
    </group>
  );
}

function Hand({ fingers, still }: { fingers: number; still: boolean }) {
  const hand = useRef<THREE.Group>(null);
  const { width, height } = useThree((state) => state.viewport);
  const wide = width > height;
  const spread = Math.min(1.55, 0.72 + fingers * 0.06);
  const radius = Math.max(0.2, 0.36 - Math.max(0, fingers - 6) * 0.013);

  useFrame(({ clock }, delta) => {
    if (!hand.current || still) return;
    const t = clock.elapsedTime;
    const r = hand.current.rotation;
    r.y = THREE.MathUtils.damp(r.y, pointer.x * 0.5, 4, delta);
    r.x = THREE.MathUtils.damp(r.x, -pointer.y * 0.25, 4, delta);
    r.z = Math.sin(t * 1.4) * 0.09;
    hand.current.position.y = -1.05 + Math.sin(t * 1.1) * 0.08;
  });

  return (
    <group ref={hand} position={[wide ? width * 0.23 : 0, -1.05, 0]} scale={wide ? Math.min(1.1, width / 9.6) : Math.min(1.12, width / 6.6)}>
      <mesh scale={[1.12, 1.18, 0.66]}>
        <sphereGeometry args={[1, 48, 48]} />
        <Rubber />
      </mesh>
      {Array.from({ length: fingers }, (_, i) => (
        <Finger
          key={i}
          index={i}
          angle={-spread + (2 * spread * i) / Math.max(1, fingers - 1)}
          radius={radius}
          length={1.45 + noise(i + 3) * 0.75}
          eyes={i % 4 === 2}
          still={still}
        />
      ))}
      <mesh position={[0, -1.25, 0]}>
        <cylinderGeometry args={[0.74, 0.86, 1, 40]} />
        <Rubber />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0, -1.55 - i * 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.83 + i * 0.03, 0.17, 20, 48]} />
          <Rubber color={YELLOW} />
        </mesh>
      ))}
    </group>
  );
}

export default function Glove({ fingers, onPoke }: { fingers: number; onPoke: () => void }) {
  const still = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = 1 - (e.clientY / window.innerHeight) * 2;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (box.current) observer.observe(box.current);
    return () => {
      window.removeEventListener("pointermove", move);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={box} className="glove" onClick={onPoke} aria-hidden="true">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 10], fov: 36 }} frameloop={visible ? "always" : "never"}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 6]} intensity={1.7} />
        <directionalLight position={[-6, -1, 3]} intensity={0.9} color="#ff9ed2" />
        <Environment resolution={128} frames={1}>
          <Lightformer position={[0, 5, 4]} scale={[8, 2, 1]} intensity={3} />
          <Lightformer position={[-5, 1, 3]} rotation-y={Math.PI / 3} scale={[2, 7, 1]} intensity={2} />
          <Lightformer position={[5, -1, 2]} rotation-y={-Math.PI / 3} scale={[2, 5, 1]} intensity={1.2} color="#8fd3ff" />
        </Environment>
        <Hand fingers={fingers} still={still} />
      </Canvas>
    </div>
  );
}
