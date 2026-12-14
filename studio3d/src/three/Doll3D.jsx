import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Box, Cyl, Ball } from "./helpers.jsx";

/* "Me" — a stylised, Sims-like young woman: long chestnut hair, cosy beige knit over a white collar,
   black pleated mini skirt, knee socks, lilac sneakers and a black backpack.
   Stands straight on the stage floor (no riser, no mic). Faces local +z. */
const SKIN = "#f1cbb2";
const HAIR = "#6a4129";
const HAIR_D = "#5a3522";
const KNIT = "#cdb08b";
const SOCK = "#202026";
const BLACK = "#1d1d24";

/* a cylinder between two points */
function Seg({ a, b, r, rb, c, seg = 16, rough = 0.8 }) {
  const { pos, quat, len } = useMemo(() => {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b);
    const d = B.clone().sub(A);
    const len = d.length();
    return {
      pos: A.clone().add(B).multiplyScalar(0.5).toArray(),
      quat: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()),
      len,
    };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat} castShadow receiveShadow>
      <cylinderGeometry args={[r, rb ?? r, len, seg]} />
      <meshStandardMaterial color={c} roughness={rough} />
    </mesh>
  );
}

/* pleated skirt: a lathe-like cone with alternating radius so it catches the light in folds */
function PleatedSkirt({ y = 0.78, h = 0.27, r0 = 0.2, r1 = 0.33, folds = 18 }) {
  const geo = useMemo(() => {
    const seg = folds * 2;
    const g = new THREE.CylinderGeometry(r0, r1, h, seg, 1, true);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), yy = p.getY(i);
      const k = Math.round((Math.atan2(z, x) / (Math.PI * 2)) * seg + seg) % seg;
      const f = k % 2 ? 0.93 : 1.04;
      const t = (yy + h / 2) / h; // 0 hem(bottom) .. 1 waist
      const s = 1 + (f - 1) * (1 - t * 0.8);
      p.setX(i, x * s);
      p.setZ(i, z * s);
    }
    g.computeVertexNormals();
    return g;
  }, [h, r0, r1, folds]);
  return (
    <mesh geometry={geo} position={[0, y, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={BLACK} roughness={0.85} side={THREE.DoubleSide} flatShading />
    </mesh>
  );
}

function Sneaker({ x }) {
  return (
    <group position={[x, 0, 0]}>
      <Box p={[0, 0.045, 0.06]} s={[0.115, 0.09, 0.27]} c="#f3f0f6" r={0.04} />
      <Box p={[0, 0.095, 0.1]} s={[0.1, 0.05, 0.16]} c="#b9a4dc" r={0.02} />
      <Box p={[0, 0.012, 0.06]} s={[0.12, 0.025, 0.28]} c="#ddd6e8" r={0.012} />
    </group>
  );
}

export default function Doll3D({ position = [0, 0, 0], scale = 1, hot }) {
  const root = useRef();
  const head = useRef();
  const hair = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    root.current.position.y = hot ? Math.abs(Math.sin(t * 2.4)) * 0.07 : 0;
    root.current.rotation.z = Math.sin(t * 0.9) * 0.012;
    head.current.rotation.z = Math.sin(t * 1.1) * 0.045 + (hot ? 0.06 : 0);
    head.current.rotation.y = Math.sin(t * 0.7) * 0.08;
    hair.current.rotation.z = Math.sin(t * 1.3) * 0.015;
  });
  const shoulder = [0.22, 1.54, 0];
  return (
    <group position={position} scale={scale}>
      <group ref={root}>
        {/* legs: bare thigh, black knee socks, sneakers */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <Seg a={[s * 0.085, 0.78, 0]} b={[s * 0.085, 0.5, 0.01]} r={0.058} rb={0.05} c={SKIN} />
            <Seg a={[s * 0.085, 0.52, 0.01]} b={[s * 0.085, 0.1, 0.0]} r={0.05} rb={0.04} c={SOCK} />
            <Ball p={[s * 0.085, 0.52, 0.01]} r={0.05} c={SOCK} />
            <Sneaker x={s * 0.085} />
          </group>
        ))}
        {/* skirt + oversized knit */}
        <PleatedSkirt />
        <Cyl p={[0, 1.04, 0]} r={0.19} rb={0.205} h={0.07} c={BLACK} seg={24} />
        <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.18, 0.225, 0.56, 28]} />
          <meshStandardMaterial color={KNIT} roughness={0.95} />
        </mesh>
        <Cyl p={[0, 1.04, 0]} r={0.228} rb={0.23} h={0.06} c="#bfa17c" seg={28} rough={1} />
        {/* shoulders + neck + white collar */}
        <Ball p={[0, 1.54, 0]} r={0.2} sc={[1.18, 0.55, 0.85]} c={KNIT} rough={0.95} />
        <Cyl p={[0, 1.66, 0]} r={0.045} h={0.14} c={SKIN} seg={14} />
        <Box p={[-0.065, 1.6, 0.09]} s={[0.12, 0.04, 0.09]} c="#fbfaf7" r={0.012} rot={[0.5, 0, 0.55]} />
        <Box p={[0.065, 1.6, 0.09]} s={[0.12, 0.04, 0.09]} c="#fbfaf7" r={0.012} rot={[0.5, 0, -0.55]} />
        <Box p={[0, 1.57, 0.2]} s={[0.1, 0.07, 0.03]} c={KNIT} r={0.01} rot={[0.1, 0, 0]} />
        {/* arms: long sleeves, hands clasped in front */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <Seg a={[s * shoulder[0], shoulder[1], 0]} b={[s * 0.26, 1.2, 0.04]} r={0.062} rb={0.068} c={KNIT} rough={0.95} />
            <Seg a={[s * 0.26, 1.2, 0.04]} b={[s * 0.08, 1.07, 0.2]} r={0.068} rb={0.062} c={KNIT} rough={0.95} />
            <Ball p={[s * 0.065, 1.065, 0.21]} r={0.04} c={SKIN} />
          </group>
        ))}

        {/* backpack on the back, strap over the shoulder */}
        <group position={[0, 1.32, -0.2]}>
          <Box p={[0, 0, 0]} s={[0.34, 0.44, 0.16]} c="#17171c" r={0.06} />
          <Box p={[0, -0.04, -0.09]} s={[0.24, 0.24, 0.05]} c="#212128" r={0.03} />
          <Box p={[0.1, 0.16, -0.095]} s={[0.012, 0.1, 0.01]} c="#8c8c96" r={0.004} />
        </group>
        <Seg a={[-0.17, 1.58, -0.04]} b={[-0.14, 1.12, -0.13]} r={0.022} c="#17171c" seg={8} />
        <Seg a={[-0.17, 1.58, -0.04]} b={[-0.13, 1.12, 0.12]} r={0.022} c="#17171c" seg={8} />

        {/* head */}
        <group ref={head} position={[0, 1.88, 0.02]}>
          <Ball r={0.15} sc={[0.95, 1.18, 1]} c={SKIN} rough={0.6} />
          <Ball p={[0, -0.1, 0.045]} r={0.1} sc={[1, 0.8, 0.9]} c={SKIN} rough={0.6} />
          {/* eyes: soft brown, upper lash line, brows */}
          {[-1, 1].map((s) => (
            <group key={s}>
              <Ball p={[s * 0.06, -0.005, 0.128]} r={0.026} sc={[1.25, 1, 0.45]} c="#fffdfa" />
              <Ball p={[s * 0.06, -0.005, 0.141]} r={0.017} sc={[1, 1.05, 0.4]} c="#4a2f22" />
              <Ball p={[s * 0.06, 0.012, 0.147]} r={0.032} sc={[1.35, 0.14, 0.3]} c="#2a1a14" rotation={[0, 0, s * -0.12]} />
              <Ball p={[s * 0.06, 0.048, 0.136]} r={0.034} sc={[1.5, 0.16, 0.3]} c="#5a3522" rotation={[0, 0, s * -0.15]} />
              <Ball p={[s * 0.1, -0.07, 0.112]} r={0.036} sc={[1.2, 0.8, 0.3]} c="#f2a99f" />
            </group>
          ))}
          <Ball p={[0, -0.05, 0.152]} r={0.014} sc={[1, 1.1, 0.8]} c="#e8b79d" />
          <Ball p={[0, -0.093, 0.138]} r={0.026} sc={[1.5, 0.5, 0.4]} c="#d97d85" />
          {/* hair: side-parted, long and loose */}
          <group ref={hair}>
            <Ball p={[0, 0.03, -0.015]} r={0.168} sc={[1.02, 1.12, 1.02]} c={HAIR} rough={0.55} />
            <mesh position={[0, 0.045, 0.012]} rotation={[0.38, 0, 0]} castShadow>
              <sphereGeometry args={[0.17, 32, 20, 0, Math.PI * 2, 0, 1.18]} />
              <meshStandardMaterial color={HAIR} roughness={0.5} />
            </mesh>
            <Ball p={[-0.075, 0.135, 0.085]} r={0.08} sc={[1.2, 0.55, 0.65]} c={HAIR_D} rough={0.5} rotation={[0, 0, 0.55]} />
            <Ball p={[0.085, 0.125, 0.085]} r={0.08} sc={[1.1, 0.5, 0.6]} c={HAIR} rough={0.5} rotation={[0, 0, -0.5]} />
            <Ball p={[0, -0.33, -0.1]} r={0.17} sc={[1.18, 2.7, 0.7]} c={HAIR} rough={0.6} />
            {[-1, 1].map((s) => (
              <group key={s}>
                <Ball p={[s * 0.165, -0.2, 0.045]} r={0.05} sc={[0.8, 3.7, 1]} c={HAIR} rough={0.55} rotation={[0, 0, s * 0.07]} />
                <Ball p={[s * 0.19, -0.37, 0.05]} r={0.04} sc={[0.8, 2.4, 0.9]} c={HAIR_D} rough={0.55} rotation={[0, 0, s * -0.22]} />
              </group>
            ))}
          </group>
        </group>
      </group>
    </group>
  );
}
