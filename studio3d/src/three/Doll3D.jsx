import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Box, Cyl, Ball } from "./helpers.jsx";
import * as THREE from "three";

/* "Me" — a little stylised figurine on a velvet round stage. */
const SKIN = "#f6d8c2";
const HAIR = "#2b1a14";
const WHITE = "#f7f6f1";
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
        {/* uniform: long black skirt, brown belt, white blouse with buttons */}
        <Cyl p={[0, 0.74, 0]} r={0.21} rb={0.47} h={0.62} c={BLACK} rough={0.85} />
        <mesh position={[0, 1.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.215, 0.028, 10, 40]} />
          <meshStandardMaterial color="#6b4630" roughness={0.6} />
        </mesh>
        <Box p={[0, 1.04, 0.215]} s={[0.07, 0.06, 0.02]} c="#d9b25f" r={0.01} metal={0.8} />
        <Cyl p={[0, 1.24, 0]} r={0.2} rb={0.22} h={0.42} c={WHITE} seg={24} rough={0.7} />
        {[1.12, 1.24, 1.36].map((y) => (
          <Ball key={y} p={[0, y, 0.215]} r={0.016} c="#b9b4aa" />
        ))}
        {/* collar */}
        <Box p={[-0.07, 1.43, 0.17]} s={[0.12, 0.07, 0.03]} c={WHITE} r={0.015} rot={[0, 0, 0.5]} />
        <Box p={[0.07, 1.43, 0.17]} s={[0.12, 0.07, 0.03]} c={WHITE} r={0.015} rot={[0, 0, -0.5]} />
        {/* headphones resting round the neck */}
        <mesh position={[0, 1.4, 0.0]} rotation={[-Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[0.2, 0.028, 10, 36]} />
          <meshStandardMaterial color="#202126" roughness={0.45} />
        </mesh>
        {[-1, 1].map((sd) => (
          <Cyl key={sd} p={[sd * 0.19, 1.28, 0.21]} r={0.055} h={0.06} c="#2b2d33" rot={[Math.PI / 2, 0, 0]} />
        ))}
        {/* arms */}
        <Cyl p={[-0.27, 1.14, 0]} r={0.05} h={0.42} c={SKIN} seg={14} rot={[0, 0, 0.35]} />
        <Cyl p={[-0.22, 1.3, 0]} r={0.062} h={0.16} c={WHITE} seg={14} rot={[0, 0, 0.35]} />
        <group ref={arm} position={[0.24, 1.3, 0]} rotation={[0, 0, -2.45]}>
          <Cyl p={[0, -0.2, 0]} r={0.05} h={0.42} c={SKIN} seg={14} />
          <Cyl p={[0, -0.07, 0]} r={0.064} h={0.16} c={WHITE} seg={14} />
          <Ball p={[0, -0.43, 0]} r={0.06} c={SKIN} />
        </group>
        {/* head */}
        <group ref={head} position={[0, 1.78, 0]}>
          <Ball r={0.42} c={SKIN} rough={0.55} />
          {/* hair: long, straight, centre-parted */}
          <Ball p={[0, 0.03, -0.06]} r={0.45} c={HAIR} rough={0.5} />
          <Ball p={[0, -0.55, -0.2]} r={0.4} sc={[1.05, 2.1, 0.55]} c={HAIR} rough={0.55} />
          <mesh castShadow position={[0, 0.02, 0.01]} rotation={[0.35, 0, 0]}>
            <sphereGeometry args={[0.445, 32, 20, 0, Math.PI * 2, 0, 1.2]} />
            <meshStandardMaterial color={HAIR} roughness={0.5} />
          </mesh>
          {/* curtain fringe swept either side of the parting */}
          {[-1, 1].map((s2) => (
            <Ball key={s2} p={[s2 * 0.2, 0.17, 0.3]} r={0.2} sc={[1.15, 0.42, 0.42]} c={HAIR} rough={0.5} rotation={[0, 0, s2 * -0.32]} />
          ))}
          {/* long front locks falling over the shoulders */}
          {[-1, 1].map((s2) => (
            <Ball key={s2} p={[s2 * 0.4, -0.62, 0.08]} r={0.12} sc={[0.75, 4.1, 0.8]} c={HAIR} rough={0.55} />
          ))}
          {/* face */}
          {[-1, 1].map((sd) => (
            <group key={sd}>
              <Ball p={[sd * 0.15, -0.03, 0.385]} r={0.05} sc={[0.85, 1.15, 0.45]} c="#15151a" />
              <Ball p={[sd * 0.155, 0.005, 0.402]} r={0.014} c="#fff" />
              <Ball p={[sd * 0.15, 0.045, 0.375]} r={0.05} sc={[1.35, 0.2, 0.4]} c="#3a2620" rotation={[0, 0, sd * -0.2]} />
              <Ball p={[sd * 0.25, -0.16, 0.34]} r={0.07} sc={[1.2, 0.7, 0.3]} c="#f4b0b8" />
            </group>
          ))}
          <Ball p={[0, -0.18, 0.395]} r={0.032} sc={[1.6, 0.55, 0.4]} c="#d65b6e" />
        </group>
      </group>
    </group>
  );
}
