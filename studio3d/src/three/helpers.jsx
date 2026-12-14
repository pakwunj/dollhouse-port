import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBox, useTexture } from "@react-three/drei";

/* Tiny building blocks so the zones below read like a shopping list of furniture. */

// deterministic pseudo-random so the scene looks the same on every load
export const seeded = (seed = 1) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

export function Box({ p = [0, 0, 0], s = [1, 1, 1], c = "#fff", r = 0, rot, rough = 0.75, metal = 0, emissive, ei = 0, shadow = true, children, ...rest }) {
  const mat = <meshStandardMaterial color={c} roughness={rough} metalness={metal} emissive={emissive} emissiveIntensity={ei} />;
  if (r > 0)
    return (
      <RoundedBox args={s} radius={Math.min(r, Math.min(...s) / 2 - 0.002)} smoothness={3} position={p} rotation={rot} castShadow={shadow} receiveShadow {...rest}>
        {mat}
        {children}
      </RoundedBox>
    );
  return (
    <mesh position={p} rotation={rot} castShadow={shadow} receiveShadow {...rest}>
      <boxGeometry args={s} />
      {mat}
      {children}
    </mesh>
  );
}

export function Cyl({ p = [0, 0, 0], r = 0.5, rb, h = 1, c = "#fff", seg = 28, rot, rough = 0.7, metal = 0, open = false, shadow = true, ...rest }) {
  return (
    <mesh position={p} rotation={rot} castShadow={shadow} receiveShadow {...rest}>
      <cylinderGeometry args={[r, rb ?? r, h, seg, 1, open]} />
      <meshStandardMaterial color={c} roughness={rough} metalness={metal} />
    </mesh>
  );
}

export function Ball({ p = [0, 0, 0], r = 0.5, c = "#fff", sc = [1, 1, 1], rough = 0.7, metal = 0, ...rest }) {
  return (
    <mesh position={p} scale={sc} castShadow receiveShadow {...rest}>
      <sphereGeometry args={[r, 28, 20]} />
      <meshStandardMaterial color={c} roughness={rough} metalness={metal} />
    </mesh>
  );
}

// paint a texture with the 2D canvas API
export function useCanvasTexture(w, h, draw, deps = []) {
  return useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
    // eslint-disable-next-line
  }, deps);
}

// A framed picture made from one of YOUR images (media/img/…), keeps its aspect ratio.
export function Pic({ src, p, w = 1, rot, frame = "#ffffff", fw = 0.06, depth = 0.05 }) {
  const tex = useTexture(src);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  const aspect = tex.image ? tex.image.width / tex.image.height : 1.3;
  const h = w / aspect;
  return (
    <group position={p} rotation={rot}>
      <Box s={[w + fw * 2, h + fw * 2, depth]} c={frame} rough={0.5} />
      <mesh position={[0, 0, depth / 2 + 0.002]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

// an emissive screen plane showing one of your images
export function Screen({ src, p, w, h, rot }) {
  const tex = useTexture(src);
  useMemo(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
  }, [tex]);
  return (
    <mesh position={p} rotation={rot}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

// angle (around Y) that makes an object whose "front" is +Z look at a point
export const faceTo = (from, to) => Math.atan2(to[0] - from[0], to[2] - from[2]);

// a soft additive light beam (cone) pointing from `from` to `to`
export function Beam({ from, to, radius = 0.8, opacity = 0.13, color = "#fff2d0" }) {
  const { pos, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir.clone().normalize());
    return { pos: a.clone().add(b).multiplyScalar(0.5), quat: q, len };
  }, [from, to]);
  const grad = useCanvasTexture(8, 64, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(1, "rgba(255,255,255,0.05)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  return (
    <mesh position={pos} quaternion={quat} renderOrder={5}>
      <cylinderGeometry args={[0.08, radius, len, 32, 1, true]} />
      <meshBasicMaterial color={color} alphaMap={grad} transparent opacity={opacity} depthWrite={false} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} toneMapped={false} />
    </mesh>
  );
}

// a group that points its +Z axis at a world position (stage lights, cameras)
export function LookAt({ at, p, children }) {
  const ref = useRef();
  useLayoutEffect(() => {
    ref.current.parent.updateWorldMatrix(true, false);
    ref.current.updateWorldMatrix(true, false);
    ref.current.lookAt(new THREE.Vector3(...at));
  }, [at]);
  return <group ref={ref} position={p}>{children}</group>;
}
