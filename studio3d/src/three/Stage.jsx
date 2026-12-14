import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl, Beam, LookAt, seeded, useCanvasTexture } from "./helpers.jsx";

/* ============================================================================
   The theatre stage: round black riser with a gold rim, parquet floor with a star
   inlay, a curved dusty-rose fluted backdrop with arched "dusk" windows, red velvet
   drapes + pelmet, and rigging spotlights.   θ is the angle around the stage:
   x = r·sin θ,  z = r·cos θ   (θ = 45° is the side the camera looks from).
   ========================================================================== */
export const R = 5.2; // stage radius
const H = 5.0; // backdrop height
const A0 = THREE.MathUtils.degToRad(128); // backdrop arc start
const AL = THREE.MathUtils.degToRad(194); // backdrop arc length
const GOLD = "#d9a93f";
const ROSE = "#dcb0a9";
const CREAM = "#f6ead9";
const VELVET = "#a3223f";
const rad = THREE.MathUtils.degToRad;
const polar = (deg, r, y = 0) => [r * Math.sin(rad(deg)), y, r * Math.cos(rad(deg))];
export { polar };

function Floor() {
  const tex = useCanvasTexture(2048, 2048, (ctx, w, h) => {
    const rnd = seeded(5);
    const tones = ["#efd9b4", "#e9d0a6", "#f3e1c1", "#e4cb9c", "#ecd4ab"];
    const n = 30;
    const pw = w / n;
    for (let i = 0; i < n; i++) {
      let y = -rnd() * h * 0.5;
      while (y < h) {
        const len = h * (0.22 + rnd() * 0.4);
        ctx.fillStyle = tones[Math.floor(rnd() * tones.length)];
        ctx.fillRect(i * pw, y, pw, len);
        ctx.strokeStyle = "rgba(120,80,40,.07)";
        for (let g = 0; g < 5; g++) {
          const gx = i * pw + 6 + rnd() * (pw - 12);
          ctx.beginPath();
          ctx.moveTo(gx, y);
          ctx.lineTo(gx + (rnd() - 0.5) * 8, y + len);
          ctx.stroke();
        }
        ctx.fillStyle = "rgba(90,60,30,.26)";
        ctx.fillRect(i * pw, y, pw, 2);
        y += len;
      }
      ctx.fillStyle = "rgba(90,60,30,.2)";
      ctx.fillRect(i * pw, 0, 2, h);
    }
    const c = w / 2;
    // gold inlay rings + a star under the singer
    ctx.strokeStyle = "#d9a93f";
    [[0.93, 8], [0.9, 3], [0.62, 3]].forEach(([r, lw]) => {
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.arc(c, c, r * c, 0, 7);
      ctx.stroke();
    });
    ctx.fillStyle = "rgba(160,60,80,.22)";
    ctx.beginPath();
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2 - Math.PI / 2;
      const r = (i % 2 ? 0.2 : 0.5) * c;
      ctx.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#d9a93f";
    ctx.lineWidth = 3;
    ctx.stroke();
  }, []);
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} receiveShadow>
      <circleGeometry args={[R, 128]} />
      <meshStandardMaterial map={tex} roughness={0.42} metalness={0.05} />
    </mesh>
  );
}

function Footlights() {
  const bulbs = useMemo(() => Array.from({ length: 34 }, (_, i) => rad(-70 + (i * 215) / 33)), []);
  return (
    <group>
      {bulbs.map((th, i) => {
        const [x, , z] = polar((th * 180) / Math.PI, R + 0.12, 0.07);
        return (
          <mesh key={i} position={[x, 0.07, z]}>
            <sphereGeometry args={[0.07, 12, 10]} />
            <meshBasicMaterial color="#ffe2a0" toneMapped={false} />
          </mesh>
        );
      })}
    </group>
  );
}

function Base() {
  return (
    <group>
      <Footlights />
      <Cyl p={[0, -0.26, 0]} r={R + 0.3} h={0.52} c="#18171c" rough={0.3} metal={0.25} seg={128} />
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[R + 0.3, 0.045, 12, 128]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} />
      </mesh>
      {/* glowing neon band round the riser */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[R + 0.32, R + 0.32, 0.06, 128, 1, true]} />
        <meshBasicMaterial color="#ff6f9c" toneMapped={false} />
      </mesh>
      {/* second tier step */}
      <Cyl p={[0, -0.58, 0]} r={R + 0.8} h={0.1} c="#0f0e12" rough={0.4} seg={128} />
      <Floor />
    </group>
  );
}

// a thin ring segment on the backdrop (cornices, gold trim)
function ArcLine({ r, y, tube = 0.06, color = GOLD, metal = 0.85, start = A0, length = AL }) {
  const geo = useMemo(() => {
    const g = new THREE.TorusGeometry(r, tube, 8, 96, length);
    g.rotateZ(Math.PI / 2 - start - length);
    g.rotateX(Math.PI / 2);
    return g;
  }, [r, tube, start, length]);
  return (
    <mesh geometry={geo} position={[0, y, 0]} castShadow>
      <meshStandardMaterial color={color} metalness={metal} roughness={0.3} />
    </mesh>
  );
}

function Flutes() {
  const ref = useRef();
  const count = 100;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    for (let i = 0; i < count; i++) {
      const th = A0 + (AL * (i + 0.5)) / count;
      e.set(0, th, 0);
      q.setFromEuler(e);
      m.compose(new THREE.Vector3((R - 0.04) * Math.sin(th), 2.75, (R - 0.04) * Math.cos(th)), q, new THREE.Vector3(1, 1, 1));
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={ref} args={[null, null, count]} castShadow receiveShadow>
      <boxGeometry args={[0.14, 3.3, 0.08]} />
      <meshStandardMaterial color="#f0d0ca" roughness={0.7} />
    </instancedMesh>
  );
}

function ArchWindow({ theta, y = 1.35, w = 1.4, h = 2.7 }) {
  const shape = (ww, hh) => {
    const s = new THREE.Shape();
    s.moveTo(-ww / 2, 0);
    s.lineTo(ww / 2, 0);
    s.lineTo(ww / 2, hh);
    s.absarc(0, hh, ww / 2, 0, Math.PI, false);
    s.lineTo(-ww / 2, 0);
    return s;
  };
  const glass = useMemo(() => new THREE.ShapeGeometry(shape(w, h), 32), [w, h]);
  const frame = useMemo(() => new THREE.ShapeGeometry(shape(w + 0.22, h + 0.11), 32), [w, h]);
  const sky = useCanvasTexture(64, 256, (ctx, ww, hh) => {
    const g = ctx.createLinearGradient(0, 0, 0, hh);
    g.addColorStop(0, "#1c2a73");
    g.addColorStop(0.5, "#5b86dc");
    g.addColorStop(1, "#ffd7ae");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, ww, hh);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    const r = seeded(3);
    for (let i = 0; i < 16; i++) ctx.fillRect(r() * ww, r() * hh * 0.5, 1.5, 1.5);
  }, []);
  // UV for ShapeGeometry are in shape units → remap so the gradient spans the glass
  useMemo(() => {
    const p = glass.attributes.position;
    const uv = glass.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, p.getY(i) / (h + w / 2));
  }, [glass, w, h]);
  const [x, , z] = polar((theta * 180) / Math.PI, R - 0.06);
  return (
    <group position={[x, y, z]} rotation={[0, theta + Math.PI, 0]}>
      <mesh geometry={frame} position={[0, -0.05, 0.005]}>
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh geometry={glass} position={[0, 0, 0.012]}>
        <meshBasicMaterial map={sky} toneMapped={false} />
      </mesh>
      {[-1, 0, 1].map((k) => (
        <Box key={k} p={[k * (w / 4.2), h / 2, 0.025]} s={[0.035, h, 0.02]} c={GOLD} metal={0.9} rough={0.3} shadow={false} />
      ))}
      <Box p={[0, h * 0.55, 0.025]} s={[w, 0.035, 0.02]} c={GOLD} metal={0.9} rough={0.3} shadow={false} />
      <Box p={[0, -0.07, 0.1]} s={[w + 0.5, 0.1, 0.28]} c={CREAM} />
    </group>
  );
}

function Drape({ theta, flip = 1 }) {
  const geo = useMemo(() => {
    const w = 1.9;
    const g = new THREE.PlaneGeometry(w, H - 0.5, 70, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      p.setZ(i, Math.sin((x / w) * Math.PI * 9) * 0.17 * (0.6 + 0.4 * (1 - (y + H / 2) / H)));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const [x, , z] = polar((theta * 180) / Math.PI, R - 0.45);
  return (
    <group position={[x, (H - 0.5) / 2, z]} rotation={[0, theta + Math.PI, 0]}>
      <mesh geometry={geo} castShadow receiveShadow>
        <meshStandardMaterial color={VELVET} roughness={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[flip * 0.55, -0.5, 0.18]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.12, 0.03, 8, 20]} />
        <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Pelmet() {
  const ref = useRef();
  const count = 38;
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < count; i++) {
      const th = A0 + (AL * (i + 0.5)) / count;
      q.setFromEuler(new THREE.Euler(0, th, 0));
      m.compose(new THREE.Vector3((R - 0.3) * Math.sin(th), H - 0.35, (R - 0.3) * Math.cos(th)), q, new THREE.Vector3(1, 0.85, 0.55));
      ref.current.setMatrixAt(i, m);
    }
    ref.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <group>
      <instancedMesh ref={ref} args={[null, null, count]} castShadow>
        <sphereGeometry args={[(AL * (R - 0.3)) / count / 2 + 0.03, 20, 14]} />
        <meshStandardMaterial color={VELVET} roughness={0.85} />
      </instancedMesh>
      <ArcLine r={R - 0.3} y={H - 0.05} tube={0.07} />
    </group>
  );
}

function Backdrop() {
  return (
    <group>
      {/* wall shell: inner rose face, outer face, top cap, end caps */}
      <mesh receiveShadow>
        <cylinderGeometry args={[R, R, H, 128, 1, true, A0, AL]} />
        <meshStandardMaterial color={ROSE} roughness={0.85} side={THREE.BackSide} />
      </mesh>
      <mesh castShadow>
        <cylinderGeometry args={[R + 0.32, R + 0.32, H, 128, 1, true, A0, AL]} />
        <meshStandardMaterial color="#cfa099" roughness={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H / 2, 0]} castShadow>
        <ringGeometry args={[R, R + 0.32, 128, 1, Math.PI / 2 - A0 - AL, AL]} />
        <meshStandardMaterial color={CREAM} roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      {[A0, A0 + AL].map((th) => {
        const [x, , z] = polar((th * 180) / Math.PI, R + 0.16);
        return <Box key={th} p={[x, 0, z]} s={[0.02, H, 0.32]} rot={[0, th, 0]} c={CREAM} />;
      })}
      {/* wainscot + trims */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[R - 0.02, R - 0.02, 1.1, 128, 1, true, A0, AL]} />
        <meshStandardMaterial color={CREAM} roughness={0.7} side={THREE.BackSide} />
      </mesh>
      <ArcLine r={R - 0.03} y={1.12} tube={0.045} />
      <ArcLine r={R - 0.03} y={0.08} tube={0.05} color={CREAM} metal={0} />
      <ArcLine r={R - 0.05} y={H - 0.55} tube={0.05} />
      <Flutes />

      {/* dusk arch windows + oculus above the centre */}
      <ArchWindow theta={rad(188)} y={0.9} w={1.5} h={3.0} />
      <group position={polar(225, R - 0.07, 4.25)} rotation={[0, rad(225) + Math.PI, 0]}>
        <mesh>
          <circleGeometry args={[0.5, 48]} />
          <meshBasicMaterial color="#ffe9c9" toneMapped={false} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.55, 0.05, 12, 48]} />
          <meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.28} />
        </mesh>
      </group>

      <Drape theta={A0 + rad(7)} flip={1} />
      <Drape theta={A0 + AL - rad(7)} flip={-1} />
      <Pelmet />
    </group>
  );
}

/* rigging: a spotlight on the wall top aimed at each set + a faint beam */
export function Rig({ aims }) {
  return (
    <group>
      {aims.map((a, i) => {
        const [fx, , fz] = polar(a.theta, R - 0.55, 0);
        const pos = [fx, H - 0.8, fz];
        return (
          <group key={i}>
            <Box p={[fx, H - 0.45, fz]} s={[0.08, 0.5, 0.08]} c="#202126" />
            <LookAt p={pos} at={a.target}>
              <Cyl r={0.14} rb={0.2} h={0.36} c="#1d1e22" rot={[Math.PI / 2, 0, 0]} />
              <Cyl p={[0, 0, 0.2]} r={0.14} h={0.02} c="#fff4d6" rot={[Math.PI / 2, 0, 0]} shadow={false} />
            </LookAt>
            <Beam from={[fx, H - 0.9, fz]} to={a.target} radius={a.radius || 1.2} opacity={a.opacity ?? 0.09} color={a.color || "#fff0d2"} />
          </group>
        );
      })}
    </group>
  );
}

export default function Stage() {
  return (
    <group>
      <Base />
      <Backdrop />
    </group>
  );
}
