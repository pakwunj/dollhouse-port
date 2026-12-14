import * as THREE from "three";
import { Box, Cyl, Ball, seeded, useCanvasTexture } from "./helpers.jsx";

/* The cutaway room: wood floor slab, two cream walls, window, red valance and baseboards. */

const WALL = "#f4efe7";
const RED = "#b3243f";

function FloorBoards() {
  const tex = useCanvasTexture(1024, 1024, (ctx, w, h) => {
    const rnd = seeded(7);
    const tones = ["#efd8b2", "#e8cfa3", "#f2dfbf", "#e3c898", "#ecd3a9"];
    const n = 20;
    const pw = w / n;
    for (let i = 0; i < n; i++) {
      let y = -rnd() * h * 0.5;
      while (y < h) {
        const len = h * (0.3 + rnd() * 0.5);
        ctx.fillStyle = tones[Math.floor(rnd() * tones.length)];
        ctx.fillRect(i * pw, y, pw, len);
        ctx.strokeStyle = "rgba(120,80,40,.07)";
        ctx.lineWidth = 1;
        for (let g = 0; g < 4; g++) {
          const gx = i * pw + 6 + rnd() * (pw - 12);
          ctx.beginPath();
          ctx.moveTo(gx, y);
          ctx.lineTo(gx + (rnd() - 0.5) * 6, y + len);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(90,60,30,.28)";
        ctx.fillRect(i * pw, y, pw, 2);
        y += len;
      }
      ctx.fillStyle = "rgba(90,60,30,.22)";
      ctx.fillRect(i * pw, 0, 2, h);
    }
  }, []);
  return (
    <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[10, 10]} />
      <meshStandardMaterial map={tex} roughness={0.55} />
    </mesh>
  );
}

function Window() {
  const sky = useCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#bfe0ff");
    g.addColorStop(1, "#fff6e6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,.9)";
    [[60, 70, 40], [100, 80, 34], [190, 120, 36], [160, 130, 28]].forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
    });
    ctx.fillStyle = "#e9d9c4";
    for (let i = 0; i < 6; i++) ctx.fillRect(i * 44, 190 + (i % 3) * 14, 36, 80);
  }, []);
  // window sits on the LEFT wall (x = -4.7), looking into the room (+x)
  return (
    <group position={[-4.69, 2.35, -2.9]} rotation={[0, Math.PI / 2, 0]}>
      <Box s={[2.1, 1.9, 0.08]} c="#ffffff" rough={0.4} />
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[1.86, 1.66]} />
        <meshBasicMaterial map={sky} toneMapped={false} />
      </mesh>
      <Box p={[0, 0, 0.07]} s={[0.07, 1.7, 0.05]} c="#fff" />
      <Box p={[0, 0, 0.07]} s={[1.9, 0.07, 0.05]} c="#fff" />
      <Box p={[0, -1.02, 0.12]} s={[2.4, 0.08, 0.3]} c="#fff" />
    </group>
  );
}

// scalloped red valance along the top of a wall (theatre touch)
function Valance({ length, position, rotation }) {
  const n = Math.round(length / 0.62);
  const step = length / n;
  return (
    <group position={position} rotation={rotation}>
      <Box s={[length, 0.32, 0.4]} c={RED} rough={0.9} />
      <Box p={[0, -0.14, 0.2]} s={[length, 0.025, 0.02]} c="#e8c27a" metal={0.6} rough={0.35} />
      {Array.from({ length: n }, (_, i) => (
        <Ball key={i} p={[-length / 2 + step * (i + 0.5), -0.18, 0.02]} r={step * 0.5} sc={[1, 0.62, 0.55]} c={RED} rough={0.9} />
      ))}
    </group>
  );
}

export default function Room() {
  return (
    <group>
      {/* floor slab + plinth */}
      <Box p={[0, -0.25, 0]} s={[10, 0.5, 10]} c="#fbf8f2" rough={0.9} />
      <Box p={[0, -0.66, 0]} s={[9.5, 0.32, 9.5]} c="#e9e3d8" rough={0.9} />
      <FloorBoards />

      {/* back wall (z=-5) and left wall (x=-5) */}
      <Box p={[0, 2.1, -4.85]} s={[10, 4.2, 0.3]} c={WALL} rough={0.95} />
      <Box p={[-4.85, 2.1, 0.15]} s={[0.3, 4.2, 9.7]} c={WALL} rough={0.95} />
      {/* skirting boards */}
      <Box p={[0.15, 0.14, -4.66]} s={[9.7, 0.28, 0.08]} c="#fff" rough={0.5} />
      <Box p={[-4.66, 0.14, 0.15]} s={[0.08, 0.28, 9.7]} c="#fff" rough={0.5} />
      {/* top caps */}
      <Box p={[0, 4.22, -4.85]} s={[10.04, 0.06, 0.34]} c="#ffffff" />
      <Box p={[-4.85, 4.22, 0.15]} s={[0.34, 0.06, 9.74]} c="#ffffff" />

      <Window />
      <Valance length={9.2} position={[0.2, 3.85, -4.45]} />
      <Valance length={9.2} position={[-4.45, 3.85, 0.2]} rotation={[0, Math.PI / 2, 0]} />
    </group>
  );
}
