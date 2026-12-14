import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Cyl, Ball } from "./helpers.jsx";
import * as THREE from "three";

/* "Me" — a little stylised figurine on a velvet round stage. */
const SKIN = "#f3cfb2";
const HAIR = "#2a1a16";
const BLACK = "#1d1d24";
const PINK = "#f08aa8";

export default function Doll3D({ position = [0, 0, 0], hot }) {
  const root = useRef();
  const arm = useRef();
  const head = useRef();
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    root.current.position.y = 0.2 + Math.abs(Math.sin(t * 2)) * (hot ? 0.09 : 0.035);
    arm.current.rotation.z = -2.45 + Math.sin(t * 4) * (hot ? 0.45 : 0.18);
    head.current.rotation.z = Math.sin(t * 1.3) * 0.06;
  });
  return (
    <group position={position}>
      {/* round velvet stage + gold rim */}
      <Cyl p={[0, 0.09, 0]} r={1.25} h={0.18} c="#b3243f" rough={0.9} />
      <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.25, 0.035, 12, 64]} />
        <meshStandardMaterial color="#e8c27a" metalness={0.8} roughness={0.3} />
      </mesh>
      <Cyl p={[0, 0.04, 0]} r={1.5} h={0.08} c="#7d1630" rough={0.9} />

      {/* microphone stand */}
      <group position={[0.62, 0.18, 0.42]} rotation={[0, -0.5, 0]}>
        <Cyl p={[0, 0.02, 0]} r={0.22} h={0.04} c="#202126" metal={0.5} rough={0.3} />
        <Cyl p={[0, 0.85, 0]} r={0.016} h={1.7} c="#2b2d33" metal={0.7} rough={0.3} seg={10} />
        <Cyl p={[-0.1, 1.72, 0]} r={0.014} h={0.28} c="#2b2d33" metal={0.7} rot={[0, 0, 1.2]} seg={10} />
        <Ball p={[-0.24, 1.78, 0]} r={0.065} c="#9aa0aa" metal={0.8} rough={0.25} />
      </group>
      <group ref={root} scale={1.15}>
        {/* shoes + legs */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <Ball p={[s * 0.14, 0.08, 0.05]} r={0.13} sc={[0.9, 0.6, 1.3]} c={BLACK} />
            <Cyl p={[s * 0.14, 0.38, 0]} r={0.055} h={0.5} c={SKIN} seg={14} />
          </group>
        ))}
        {/* skirt */}
        <Cyl p={[0, 0.78, 0]} r={0.2} rb={0.46} h={0.55} c={BLACK} rough={0.8} />
        <mesh position={[0, 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.455, 0.03, 10, 40]} />
          <meshStandardMaterial color={PINK} roughness={0.6} />
        </mesh>
        {/* top */}
        <Cyl p={[0, 1.18, 0]} r={0.2} rb={0.22} h={0.42} c="#26262e" seg={24} />
        <Box p={[0, 1.34, 0.17]} s={[0.22, 0.08, 0.03]} c="#fff" r={0.02} />
        {/* arms */}
        <Cyl p={[-0.27, 1.14, 0]} r={0.05} h={0.42} c={SKIN} seg={14} rot={[0, 0, 0.35]} />
        <group ref={arm} position={[0.24, 1.3, 0]} rotation={[0, 0, -2.45]}>
          <Cyl p={[0, -0.2, 0]} r={0.05} h={0.42} c={SKIN} seg={14} />
          <Ball p={[0, -0.43, 0]} r={0.06} c={SKIN} />
        </group>
        {/* head */}
        <group ref={head} position={[0, 1.78, 0]}>
          <Ball r={0.42} c={SKIN} rough={0.55} />
          {/* hair: back + cap + side locks */}
          <Ball p={[0, 0.03, -0.06]} r={0.45} c={HAIR} rough={0.5} />
          <mesh castShadow position={[0, 0.02, 0.01]} rotation={[0.35, 0, 0]}>
            <sphereGeometry args={[0.445, 32, 20, 0, Math.PI * 2, 0, 1.2]} />
            <meshStandardMaterial color={HAIR} roughness={0.5} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s}>
              <Ball p={[s * 0.41, -0.22, 0]} r={0.12} sc={[0.8, 2.1, 0.9]} c={HAIR} rough={0.5} />
            </group>
          ))}
          {/* face */}
          {[-1, 1].map((s) => (
            <group key={s}>
              <Ball p={[s * 0.15, -0.02, 0.38]} r={0.045} sc={[0.8, 1.2, 0.5]} c="#15151a" />
              <Ball p={[s * 0.25, -0.15, 0.34]} r={0.07} sc={[1.2, 0.7, 0.3]} c="#f4a3b5" />
            </group>
          ))}
          <Ball p={[0, -0.17, 0.39]} r={0.03} sc={[1.5, 0.7, 0.4]} c="#d6455f" />
          {/* bow */}
          <group position={[0.27, 0.38, 0.1]} rotation={[0, 0, -0.4]}>
            <Ball p={[0.1, 0, 0]} r={0.09} sc={[1.2, 0.8, 0.6]} c={PINK} />
            <Ball p={[-0.1, 0, 0]} r={0.09} sc={[1.2, 0.8, 0.6]} c={PINK} />
            <Ball r={0.04} c="#d9567c" />
          </group>
        </group>
      </group>
    </group>
  );
}
