import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Box, Cyl, Ball, Pic, Screen, Beam, faceTo, seeded, useCanvasTexture } from "./helpers.jsx";

/* ============================================================================
   The five furniture corners.  Each one is plain procedural geometry — to change a
   picture on the wall / monitor just swap the "media/img/…" name.
   ========================================================================== */

const GOLD = "#d9a92b";

/* ---------------------------------------------------------------- 01 WORK */
export function WorkZone() {
  return (
    <group>
      <Box p={[-2.7, 0.012, -3.2]} s={[4.2, 0.024, 2.9]} c="#efe0da" rough={1} shadow={false} />
      {/* desk */}
      <Box p={[-2.7, 1.0, -4.05]} s={[3.5, 0.1, 1.2]} c="#f5ead9" r={0.03} />
      <Box p={[-4.35, 0.5, -4.05]} s={[0.1, 1.0, 1.1]} c="#fdfdfd" />
      <Box p={[-1.55, 0.5, -4.05]} s={[1.0, 1.0, 1.1]} c="#fdfdfd" r={0.02} />
      {[0.72, 0.52, 0.32].map((y) => <Box key={y} p={[-1.55, y, -3.495]} s={[0.85, 0.16, 0.02]} c="#eceae6" />)}
      {[0.72, 0.52, 0.32].map((y) => <Box key={y + "k"} p={[-1.55, y, -3.48]} s={[0.22, 0.03, 0.03]} c="#bbb" metal={0.6} />)}
      {/* monitor */}
      <Cyl p={[-3.1, 1.12, -4.4]} r={0.2} h={0.04} c="#2b2d33" />
      <Box p={[-3.1, 1.32, -4.42]} s={[0.09, 0.4, 0.06]} c="#2b2d33" />
      <Box p={[-3.1, 1.95, -4.4]} s={[1.7, 1.0, 0.07]} c="#202228" r={0.03} />
      <Screen src="media/img/yupp-content.jpg" p={[-3.1, 1.95, -4.358]} w={1.6} h={0.9} />
      {/* ipad + keyboard + mouse + mug + plant + lamp */}
      <Box p={[-1.85, 1.07, -3.85]} s={[0.78, 0.035, 0.56]} c="#d9dbe0" r={0.025} rot={[0, -0.25, 0]} metal={0.4} rough={0.4} />
      <Screen src="media/img/cov-umg.jpg" p={[-1.85, 1.0905, -3.85]} w={0.7} h={0.48} rot={[-Math.PI / 2, 0, -0.25 + Math.PI]} />
      <Box p={[-3.0, 1.07, -3.62]} s={[0.85, 0.03, 0.28]} c="#f1f1f1" r={0.01} />
      <Ball p={[-2.25, 1.08, -3.62]} r={0.07} c="#f1f1f1" sc={[1, 0.6, 1.4]} />
      <Cyl p={[-2.2, 1.14, -4.3]} r={0.09} h={0.18} c="#ffffff" seg={20} />
      <Cyl p={[-1.45, 1.15, -4.35]} r={0.16} rb={0.12} h={0.2} c="#d9805f" />
      <Ball p={[-1.45, 1.4, -4.35]} r={0.2} c="#7fb88a" sc={[1, 1.2, 1]} />
      <Ball p={[-1.35, 1.52, -4.3]} r={0.14} c="#92c79b" />
      <group position={[-4.0, 1.05, -4.3]}>
        <Cyl p={[0, 0, 0]} r={0.14} h={0.04} c="#2b2d33" />
        <Cyl p={[0.1, 0.35, 0]} r={0.015} h={0.75} c="#2b2d33" rot={[0, 0, -0.35]} />
        <Cyl p={[0.28, 0.72, 0]} r={0.015} h={0.5} c="#2b2d33" rot={[0, 0, 1.0]} />
        <Cyl p={[0.5, 0.88, 0]} r={0.12} rb={0.05} h={0.2} c="#f0b429" rot={[0, 0, 0.9]} />
      </group>
      {/* chair */}
      <group position={[-2.7, 0, -2.75]} rotation={[0, 0.45, 0]}>
        <Cyl p={[0, 0.55, 0]} r={0.035} h={0.4} c="#444" />
        <Box p={[0, 0.8, 0]} s={[0.82, 0.14, 0.78]} c="#e56b86" r={0.06} />
        <Box p={[0, 1.27, 0.38]} s={[0.78, 0.8, 0.1]} c="#e56b86" r={0.05} />
        {[0, 1, 2, 3, 4].map((i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <group key={i}>
              <Box p={[Math.sin(a) * 0.28, 0.12, Math.cos(a) * 0.28]} s={[0.07, 0.04, 0.58]} c="#444" rot={[0, a, 0]} shadow={false} />
              <Ball p={[Math.sin(a) * 0.55, 0.06, Math.cos(a) * 0.55]} r={0.06} c="#222" />
            </group>
          );
        })}
      </group>
      {/* moodboard on the wall */}
      <Pic src="media/img/cov-yupp.jpg" p={[-4.0, 3.0, -4.66]} w={0.95} rot={[0, 0, -0.04]} />
      <Pic src="media/img/cov-wb.jpg" p={[-2.9, 2.95, -4.66]} w={0.85} rot={[0, 0, 0.03]} />
      <Pic src="media/img/cov-umg.jpg" p={[-1.85, 3.0, -4.66]} w={1.2} rot={[0, 0, -0.02]} />
      {[["#ff9bb5", -3.45, 2.2], ["#ffe27a", -2.35, 2.28], ["#9fd8d0", -1.1, 2.4]].map(([c, x, y], i) => (
        <Box key={i} p={[x, y, -4.67]} s={[0.3, 0.3, 0.01]} c={c} rot={[0, 0, (i - 1) * 0.12]} shadow={false} />
      ))}
    </group>
  );
}

/* ------------------------------------------------------ 02 UNIVERSITY (left wall) */
function Books({ z0, z1, y, x = -4.4 }) {
  const items = useMemo(() => {
    const rnd = seeded(Math.floor(y * 100) + 3);
    const cols = ["#d9534f", "#2f6f8f", "#e8b44c", "#4f9d7b", "#7d5ba6", "#f0f0f0", "#222", "#e58fa8", "#3b5998"];
    const out = [];
    let z = z0 + 0.05;
    while (z < z1 - 0.2) {
      const w = 0.07 + rnd() * 0.12;
      const h = 0.34 + rnd() * 0.24;
      out.push({ z: z + w / 2, w, h, c: cols[Math.floor(rnd() * cols.length)], tilt: rnd() > 0.93 ? 0.25 : 0 });
      z += w + 0.01;
      if (rnd() > 0.9) z += 0.45;
    }
    return out;
  }, [z0, z1, y]);
  return items.map((b, i) => <Box key={i} p={[x, y + b.h / 2, b.z]} s={[0.38, b.h, b.w]} c={b.c} rot={[b.tilt, 0, 0]} rough={0.6} />);
}

export function UniversityZone() {
  const stripes = useCanvasTexture(256, 64, (ctx, w, h) => {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#fff";
    for (let x = -h; x < w; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + 24, h);
      ctx.lineTo(x + 24 + h * 0.6, 0);
      ctx.lineTo(x + h * 0.6, 0);
      ctx.fill();
    }
  }, []);
  const board = useCanvasTexture(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#2f64c8";
    ctx.lineWidth = 4;
    ctx.fillStyle = "#2f64c8";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("STRATEGY", 28, 46);
    [[30, 80], [200, 80], [370, 80]].forEach(([x, y]) => ctx.strokeRect(x, y, 110, 60));
    ctx.strokeStyle = "#d9344a";
    [[140, 110, 200], [310, 110, 370]].forEach(([a, b, c]) => {
      ctx.beginPath();
      ctx.moveTo(a, b);
      ctx.lineTo(c, b);
      ctx.stroke();
    });
    ctx.strokeStyle = "#2a9d6f";
    ctx.beginPath();
    for (let i = 0; i < 9; i++) ctx.lineTo(30 + i * 52, 220 - Math.sin(i * 0.8) * 30 - i * 6);
    ctx.stroke();
    [["#ffe27a", 420, 20], ["#ff9bb5", 455, 40]].forEach(([c, x, y]) => {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, 36, 36);
    });
  }, []);
  return (
    <group>
      <Box p={[-3.2, 0.012, 2.6]} s={[3.2, 0.024, 4.3]} c="#bcc9d0" rough={1} shadow={false} />
      {/* bookshelf */}
      <Box p={[-4.62, 1.6, 2.9]} s={[0.06, 3.0, 2.3]} c="#f5f1ea" />
      {[1.76, 4.04].map((z) => <Box key={z} p={[-4.4, 1.6, z]} s={[0.5, 3.1, 0.08]} c="#faf7f1" />)}
      {[0.1, 0.9, 1.55, 2.2, 2.85].map((y) => <Box key={y} p={[-4.4, y, 2.9]} s={[0.5, 0.07, 2.3]} c="#faf7f1" />)}
      {[0.12, 0.92, 1.57, 2.22].map((y) => <Books key={y} z0={1.8} z1={4.0} y={y + 0.035} />)}
      <Box p={[-4.36, 2.97, 2.5]} s={[0.3, 0.2, 0.3]} c="#e8c27a" r={0.04} />
      {/* whiteboard */}
      <Box p={[-4.66, 2.45, -0.45]} s={[0.07, 1.6, 2.6]} c="#d0d4d8" />
      <mesh position={[-4.62, 2.45, -0.45]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[2.45, 1.45]} />
        <meshStandardMaterial map={board} roughness={0.35} />
      </mesh>
      <Box p={[-4.55, 1.62, -0.45]} s={[0.12, 0.05, 1.0]} c="#c9cdd2" />
      {/* study table */}
      <group position={[-3.15, 0, 0.9]} rotation={[0, 0.12, 0]}>
        <Box p={[0, 0.88, 0]} s={[1.2, 0.08, 2.0]} c="#f5ead9" r={0.03} />
        {[[-0.5, -0.9], [0.5, -0.9], [-0.5, 0.9], [0.5, 0.9]].map(([x, z], i) => <Cyl key={i} p={[x, 0.42, z]} r={0.04} h={0.84} c="#ddd" seg={10} />)}
        {/* laptop */}
        <Box p={[0.05, 0.945, 0.35]} s={[0.62, 0.025, 0.42]} c="#cfd2d8" metal={0.4} r={0.01} />
        <group position={[0.05, 0.96, 0.15]} rotation={[-0.25, 0, 0]}>
          <Box p={[0, 0.2, 0]} s={[0.62, 0.4, 0.02]} c="#cfd2d8" metal={0.4} />
          <Screen src="media/img/roti.jpg" p={[0, 0.2, 0.0115]} w={0.56} h={0.34} />
        </group>
        {/* books + notebook */}
        <Box p={[-0.2, 0.95, -0.55]} s={[0.4, 0.06, 0.3]} c="#d9534f" rot={[0, 0.2, 0]} />
        <Box p={[-0.2, 1.0, -0.55]} s={[0.38, 0.05, 0.28]} c="#2f6f8f" rot={[0, 0.05, 0]} />
        <Box p={[-0.2, 1.045, -0.55]} s={[0.36, 0.04, 0.26]} c="#f2f2f2" rot={[0, 0.4, 0]} />
        {/* clapperboard */}
        <group position={[0.1, 0.92, -0.78]} rotation={[0, 0.2, 0]}>
          <Box p={[0, 0.27, 0]} s={[0.7, 0.5, 0.04]} c="#17171c" />
          <Box p={[0.05, 0.28, 0.025]} s={[0.55, 0.06, 0.005]} c="#fff" shadow={false} />
          <Box p={[0.05, 0.16, 0.025]} s={[0.55, 0.06, 0.005]} c="#fff" shadow={false} />
          <mesh position={[0, 0.58, 0.035]} rotation={[0.45, 0, 0]} castShadow>
            <boxGeometry args={[0.7, 0.12, 0.04]} />
            <meshStandardMaterial map={stripes} roughness={0.6} />
          </mesh>
          <Box p={[0, 0.54, 0]} s={[0.7, 0.1, 0.04]} c="#17171c" shadow={false} />
          <mesh position={[0, 0.54, 0.032]}>
            <boxGeometry args={[0.7, 0.1, 0.01]} />
            <meshStandardMaterial map={stripes} roughness={0.6} />
          </mesh>
        </group>
      </group>
      {/* stool */}
      <Cyl p={[-2.4, 0.5, 1.8]} r={0.3} h={0.1} c="#6aa6a1" />
      {[0, 1, 2].map((i) => <Cyl key={i} p={[-2.4 + Math.cos(i * 2.1) * 0.18, 0.24, 1.8 + Math.sin(i * 2.1) * 0.18]} r={0.025} h={0.48} c="#333" seg={8} />)}
      {/* floor lamp */}
      <group position={[-4.1, 0, 4.4]}>
        <Cyl p={[0, 0.03, 0]} r={0.22} h={0.06} c="#2b2d33" />
        <Cyl p={[0, 1.05, 0]} r={0.018} h={2.0} c="#2b2d33" seg={8} />
        <Cyl p={[0, 2.1, 0]} r={0.22} rb={0.3} h={0.38} c="#fff3dc" open rough={0.9} />
        <Ball p={[0, 2.05, 0]} r={0.12} c="#fff7e0" rough={0.4} />
      </group>
    </group>
  );
}

/* ------------------------------------------------------- 03 CREATIVE (cinema corner) */
function Softbox({ p, target }) {
  const ry = faceTo(p, target);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return <Cyl key={i} p={[Math.sin(a) * 0.32, 0.75, Math.cos(a) * 0.32]} r={0.028} h={1.55} c="#2b2d33" seg={8} rot={[Math.cos(a) * 0.1, 0, -Math.sin(a) * 0.1]} />;
      })}
      <Cyl p={[0, 1.7, 0]} r={0.03} h={0.7} c="#2b2d33" seg={10} />
      <group position={[0, 2.35, 0.05]} rotation={[0.14, 0, 0]}>
        <Box s={[0.95, 0.95, 0.12]} c="#26272c" r={0.03} />
        <Box p={[0, 0, 0.18]} s={[0.84, 0.84, 0.22]} c="#33353b" r={0.03} />
        <mesh position={[0, 0, 0.3]}>
          <planeGeometry args={[0.78, 0.78]} />
          <meshBasicMaterial color="#fff8e6" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export function CreativeZone() {
  const cam = [2.5, 0, -2.3];
  return (
    <group>
      <Cyl p={[2.9, 0.012, -2.7]} r={1.9} h={0.024} c="#c9d6d4" rough={1} shadow={false} seg={48} />
      {/* wall screen */}
      <Box p={[3.1, 2.65, -4.66]} s={[3.0, 1.75, 0.1]} c="#16171b" r={0.03} />
      <Screen src="media/img/symphony.jpg" p={[3.1, 2.65, -4.605]} w={2.8} h={1.55} />
      <Box p={[3.1, 1.6, -4.5]} s={[3.0, 0.1, 0.4]} c="#16171b" />
      {/* tripod + cinema camera */}
      <group position={cam} rotation={[0, faceTo(cam, [0.6, 0, 1.2]), 0]}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2 + 0.5;
          return <Cyl key={i} p={[Math.sin(a) * 0.32, 0.8, Math.cos(a) * 0.32]} r={0.025} h={1.75} c="#2b2d33" seg={8} rot={[Math.cos(a) * 0.34, 0, -Math.sin(a) * 0.34]} />;
        })}
        <Cyl p={[0, 1.65, 0]} r={0.09} h={0.12} c="#3a3c42" seg={16} />
        <Box p={[0, 2.0, -0.02]} s={[0.5, 0.42, 0.86]} c="#2a2c32" r={0.05} />
        <Box p={[0, 2.28, -0.1]} s={[0.44, 0.1, 0.5]} c="#3a3c42" r={0.03} />
        <Cyl p={[0, 2.0, 0.6]} r={0.17} h={0.38} c="#17181c" rot={[Math.PI / 2, 0, 0]} />
        <Cyl p={[0, 2.0, 0.82]} r={0.21} h={0.1} c="#0e0f12" rot={[Math.PI / 2, 0, 0]} />
        <Ball p={[0.1, 2.2, 0.28]} r={0.025} c="#ff3b3b" />
        <Box p={[-0.32, 2.0, -0.08]} s={[0.22, 0.34, 0.3]} c="#e0b84c" r={0.03} />
      </group>
      <Softbox p={[4.3, 0, -1.2]} target={[2.9, 1.2, -2.7]} />
      <Softbox p={[1.35, 0, -3.5]} target={[2.9, 1.2, -2.2]} />
      {/* film reels on a crate */}
      <Box p={[3.9, 0.3, -3.85]} s={[1.1, 0.6, 0.8]} c="#c79a63" r={0.03} />
      {[[3.9, 0.95, -3.55, 0], [3.7, 0.69, -3.45, 0.5]].map(([x, y, z, tilt], i) => (
        <group key={i} position={[x, y, z]} rotation={[Math.PI / 2 - 0.15, 0, tilt]}>
          <Cyl r={0.42} h={0.07} c="#2a2b30" seg={36} />
          <Cyl r={0.09} h={0.1} c="#e8c27a" seg={20} metal={0.6} />
          {[0, 1, 2, 3, 4].map((k) => <Cyl key={k} p={[Math.sin((k / 5) * 6.28) * 0.24, 0.04, Math.cos((k / 5) * 6.28) * 0.24]} r={0.09} h={0.02} c="#e9e4d8" seg={16} />)}
        </group>
      ))}
      {/* popcorn bucket */}
      <group position={[1.5, 0, -1.7]}>
        <Cyl p={[0, 0.3, 0]} r={0.28} rb={0.2} h={0.6} c="#e8454f" />
        {[0, 1, 2, 3].map((i) => <Box key={i} p={[0, 0.3, 0]} s={[0.46, 0.6, 0.01]} c="#fff" rot={[0, i * 0.8, 0]} shadow={false} />)}
        {[[0, 0.66, 0], [0.1, 0.7, 0.08], [-0.1, 0.68, -0.07], [0.04, 0.74, -0.06]].map(([x, y, z], i) => <Ball key={i} p={[x, y, z]} r={0.12} c="#fff2c2" />)}
      </group>
    </group>
  );
}

/* ------------------------------------------------- 04 LANGUAGE & GLOBAL (lounge) */
function Globe() {
  const ref = useRef();
  const map = useCanvasTexture(1024, 512, (ctx, w, h) => {
    ctx.fillStyle = "#7fb9de";
    ctx.fillRect(0, 0, w, h);
    const rnd = seeded(11);
    ctx.fillStyle = "#a6d58f";
    const land = [[0.2, 0.35, 0.1, 0.16], [0.28, 0.65, 0.05, 0.14], [0.52, 0.3, 0.07, 0.1], [0.55, 0.58, 0.06, 0.16], [0.72, 0.33, 0.12, 0.12], [0.84, 0.72, 0.05, 0.06]];
    land.forEach(([x, y, rw, rh]) => {
      for (let k = 0; k < 9; k++) {
        ctx.beginPath();
        ctx.ellipse((x + (rnd() - 0.5) * rw) * w, (y + (rnd() - 0.5) * rh) * h, rw * w * (0.4 + rnd() * 0.5), rh * h * (0.4 + rnd() * 0.6), rnd() * 3, 0, 7);
        ctx.fill();
      }
    });
    ctx.strokeStyle = "rgba(255,255,255,.35)";
    for (let i = 1; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(0, (i * h) / 8);
      ctx.lineTo(w, (i * h) / 8);
      ctx.stroke();
    }
  }, []);
  useFrame((_, dt) => (ref.current.rotation.y += dt * 0.35));
  return (
    <group position={[2.7, 0, 2.2]}>
      <Cyl p={[0, 0.05, 0]} r={0.36} h={0.1} c="#3a2d26" />
      <Cyl p={[0, 0.5, 0]} r={0.035} h={0.9} c="#3a2d26" seg={10} />
      <group position={[0, 1.38, 0]} rotation={[0, 0, 0.4]}>
        <mesh ref={ref} castShadow>
          <sphereGeometry args={[0.52, 40, 28]} />
          <meshStandardMaterial map={map} roughness={0.45} />
        </mesh>
        <mesh rotation={[0, 0, 0]} castShadow>
          <torusGeometry args={[0.58, 0.022, 10, 48, Math.PI]} />
          <meshStandardMaterial color="#e8c27a" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

function Suitcase({ p, rot, c, s = [0.78, 1.0, 0.4] }) {
  return (
    <group position={p} rotation={rot}>
      <Box p={[0, s[1] / 2 + 0.07, 0]} s={s} c={c} r={0.07} rough={0.5} />
      {[-0.22, 0.22].map((x) => <Box key={x} p={[x * (s[0] / 0.78), s[1] / 2 + 0.07, s[2] / 2 + 0.005]} s={[0.05, s[1] * 0.94, 0.01]} c="#f1ece4" shadow={false} />)}
      <Box p={[0, s[1] + 0.2, 0]} s={[0.3, 0.05, 0.05]} c="#2b2d33" />
      {[-0.07, 0.07].map((x) => <Cyl key={x} p={[x * 2, s[1] + 0.14, 0]} r={0.012} h={0.14} c="#2b2d33" seg={8} />)}
      {[-0.28, 0.28].map((x) => <Ball key={x} p={[x, 0.04, s[2] / 2 - 0.05]} r={0.05} c="#222" />)}
      <Box p={[0.18, s[1] * 0.62, s[2] / 2 + 0.012]} s={[0.16, 0.12, 0.005]} c="#ffd24d" shadow={false} rot={[0, 0, 0.2]} />
      <Box p={[-0.12, s[1] * 0.35, s[2] / 2 + 0.012]} s={[0.13, 0.13, 0.005]} c="#5fb3c9" shadow={false} rot={[0, 0, -0.3]} />
    </group>
  );
}

export function LanguageZone() {
  const chairAt = [3.9, 0, 3.7];
  return (
    <group>
      <Cyl p={[3.1, 0.012, 3.0]} r={2.0} h={0.024} c="#e0b09c" rough={1} shadow={false} seg={48} />
      <Cyl p={[3.1, 0.026, 3.0]} r={1.4} h={0.024} c="#f2dcc9" rough={1} shadow={false} seg={48} />
      <Globe />
      {/* armchair */}
      <group position={chairAt} rotation={[0, faceTo(chairAt, [1.0, 0, 1.4]), 0]}>
        <Box p={[0, 0.4, 0]} s={[1.25, 0.5, 1.05]} c="#4d8f8a" r={0.12} />
        <Box p={[0, 0.82, -0.42]} s={[1.25, 0.95, 0.3]} c="#4d8f8a" r={0.12} />
        {[-0.56, 0.56].map((x) => <Box key={x} p={[x, 0.62, 0]} s={[0.2, 0.55, 1.05]} c="#437d79" r={0.09} />)}
        <Box p={[0, 0.7, 0.05]} s={[0.9, 0.16, 0.8]} c="#5ba39d" r={0.07} />
        <Box p={[0.3, 0.92, -0.18]} s={[0.4, 0.4, 0.12]} c="#f0a8b8" r={0.05} rot={[0.3, 0.2, 0.3]} />
        {[[-0.5, -0.45], [0.5, -0.45], [-0.5, 0.45], [0.5, 0.45]].map(([x, z], i) => <Cyl key={i} p={[x, 0.08, z]} r={0.04} rb={0.03} h={0.16} c="#8b6a4a" seg={8} />)}
      </group>
      {/* side table with books + plant */}
      <Cyl p={[4.55, 0.55, 2.55]} r={0.032} h={1.1} c="#8b6a4a" seg={8} />
      <Cyl p={[4.55, 1.1, 2.55]} r={0.32} h={0.05} c="#f5ead9" />
      <Box p={[4.55, 1.16, 2.55]} s={[0.4, 0.06, 0.3]} c="#d9534f" rot={[0, 0.3, 0]} />
      <Box p={[4.55, 1.215, 2.55]} s={[0.36, 0.05, 0.27]} c="#e8c27a" rot={[0, 0.1, 0]} />
      {/* luggage */}
      <Suitcase p={[4.45, 0, 1.75]} rot={[0, -0.5, 0]} c="#e5574a" />
      <Suitcase p={[3.7, 0, 1.1]} rot={[0, -0.9, 0]} c="#f2b84b" s={[0.62, 0.78, 0.34]} />
      {/* books on the floor + plant */}
      {[0.07, 0.17, 0.27].map((y, i) => <Box key={i} p={[1.95, y - 0.02, 3.95]} s={[0.7 - i * 0.06, 0.1, 0.5]} c={["#3b5998", "#f0f0f0", "#d9534f"][i]} rot={[0, i * 0.35, 0]} />)}
      <Cyl p={[1.65, 0.28, 4.45]} r={0.26} rb={0.19} h={0.56} c="#f3ece0" />
      {[[0, 0.9, 0], [-0.18, 0.75, 0.1], [0.2, 0.8, -0.05], [0.05, 1.1, 0.05]].map(([x, y, z], i) => <Ball key={i} p={[1.65 + x, y, 4.45 + z]} r={0.22} sc={[0.7, 1.4, 0.7]} c="#6fae7a" />)}
    </group>
  );
}

/* -------------------------------------------------------------- 05 ACHIEVEMENTS */
function Trophy({ p, s = 1 }) {
  const geo = useMemo(() => {
    const pts = [[0, 0], [0.34, 0], [0.34, 0.07], [0.24, 0.12], [0.24, 0.2], [0.07, 0.26], [0.07, 0.5], [0.2, 0.56], [0.28, 0.75], [0.34, 1.0], [0.3, 1.0], [0.24, 0.78], [0.0, 0.62]];
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 32);
  }, []);
  return (
    <group position={p} scale={s}>
      <mesh geometry={geo} castShadow>
        <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.22} />
      </mesh>
      {[-1, 1].map((d) => (
        <mesh key={d} position={[d * 0.34, 0.8, 0]} rotation={[0, 0, d > 0 ? -Math.PI / 2 : Math.PI / 2]} castShadow>
          <torusGeometry args={[0.13, 0.025, 10, 20, Math.PI]} />
          <meshStandardMaterial color={GOLD} metalness={0.95} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

export function AchievementsZone() {
  return (
    <group>
      {/* pedestal steps */}
      <Box p={[0.1, 0.18, -4.1]} s={[3.4, 0.36, 1.2]} c="#faf7f2" r={0.04} />
      <Box p={[0.1, 0.5, -4.2]} s={[2.5, 0.28, 0.9]} c="#f1ebe2" r={0.04} />
      <Box p={[0.1, 0.18, -3.48]} s={[3.4, 0.04, 0.03]} c={GOLD} metal={0.8} rough={0.3} shadow={false} />
      <Trophy p={[0.1, 0.64, -4.15]} s={1.0} />
      <Trophy p={[-0.8, 0.64, -4.15]} s={0.62} />
      <Trophy p={[1.0, 0.64, -4.15]} s={0.74} />
      {/* medals */}
      {[[-1.4, 0.18, -3.7, "#e8c27a"], [1.55, 0.18, -3.75, "#c0c4cc"]].map(([x, y, z, c], i) => (
        <mesh key={i} position={[x, y + 0.2, z]} rotation={[-0.1, 0, 0]} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.04, 28]} />
          <meshStandardMaterial color={c} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
      {/* framed certificates */}
      <Pic src="media/img/ach-german.jpg" p={[-1.0, 2.35, -4.66]} w={1.6} frame="#2b2d33" rot={[0, 0, 0.015]} />
      <Pic src="media/img/ach-scholar.jpg" p={[1.2, 2.35, -4.66]} w={1.6} frame="#2b2d33" rot={[0, 0, -0.015]} />
      <Pic src="media/img/ach-cert.jpg" p={[0.1, 3.05, -4.66]} w={0.7} frame={GOLD} fw={0.05} />
      {/* spotlights from the wall */}
      {[-1.3, 1.5].map((x, i) => (
        <group key={i}>
          <Cyl p={[x, 3.65, -4.35]} r={0.1} rb={0.15} h={0.32} c="#1c1d21" rot={[0.5, 0, 0]} seg={20} />
          <Box p={[x, 3.75, -4.58]} s={[0.1, 0.1, 0.25]} c="#1c1d21" />
          <Beam from={[x, 3.55, -4.2]} to={[0.1 + (i ? 0.5 : -0.5), 0.7, -4.0]} radius={0.85} opacity={0.11} />
        </group>
      ))}
    </group>
  );
}
