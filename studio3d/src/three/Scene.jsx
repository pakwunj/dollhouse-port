import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Html } from "@react-three/drei";
import Room from "./Room.jsx";
import Doll3D from "./Doll3D.jsx";
import { Beam, Cyl, useCanvasTexture } from "./helpers.jsx";
import { WorkZone, UniversityZone, CreativeZone, LanguageZone, AchievementsZone } from "./zones.jsx";

/* ============================================================================
   ZONES — where each category lives in the 3D room.
     focus : what the camera looks at when this zone is opened
     dist  : how far the camera sits then
     pin   : where the floating "+" badge hovers
     hit   : [centre, size] of the invisible box that catches hover / click
     glow  : [centre, size] of the soft floor highlight
   Room is 10 × 10 (x, z from -5 … 5), the two walls are at x = -5 and z = -5.
   ========================================================================== */
export const ZONES = {
  work: { focus: [-2.7, 1.5, -3.2], dist: 24, pin: [-2.7, 4.0, -3.3], hit: [[-2.7, 1.8, -3.5], [4.4, 3.6, 2.8]], glow: [[-2.7, 0.03, -3.2], [4.6, 3.2]] },
  university: { focus: [-3.3, 1.5, 1.8], dist: 24, pin: [-3.5, 3.6, 1.5], hit: [[-3.5, 1.7, 1.9], [2.8, 3.4, 4.4]], glow: [[-3.2, 0.03, 2.4], [3.2, 4.6]] },
  creative: { focus: [3.0, 1.6, -2.6], dist: 24, pin: [3.0, 4.15, -2.7], hit: [[3.0, 1.7, -2.6], [3.8, 3.4, 3.8]], glow: [[2.9, 0.03, -2.7], [4.0, 4.0]] },
  language: { focus: [3.2, 0.9, 2.9], dist: 23, pin: [3.2, 2.9, 2.9], hit: [[3.2, 1.0, 2.9], [3.6, 2.2, 3.6]], glow: [[3.1, 0.03, 3.0], [4.2, 4.2]] },
  achievements: { focus: [0.1, 1.5, -3.8], dist: 23, pin: [0.1, 4.0, -3.9], hit: [[0.1, 1.7, -4.0], [3.6, 3.4, 1.6]], glow: [[0.1, 0.03, -3.9], [3.8, 1.8]] },
  about: { focus: [0, 1.2, 1.2], dist: 18, pin: [0, 3.4, 1.2], hit: [[0, 1.2, 1.2], [3.0, 2.6, 3.0]], glow: [[0, 0.03, 1.2], [3.6, 3.6]] },
};
const HOME_TARGET = new THREE.Vector3(0, 1.0, 0);
export const homeDist = (aspect) => THREE.MathUtils.clamp(22 / (0.425 * aspect), 31, 66);

/* a group that points its +Z axis at a world position (used for stage lights) */
function LookAt({ at, p, children }) {
  const ref = useRef();
  useLayoutEffect(() => {
    ref.current.parent.updateWorldMatrix(true, false);
    ref.current.updateWorldMatrix(true, false);
    ref.current.lookAt(new THREE.Vector3(...at));
  }, [at]);
  return <group ref={ref} position={p}>{children}</group>;
}

/* a soft pink pool of light on the floor under the hovered zone */
function Glow({ at, size, hot, activeRef }) {
  const m = useRef();
  const tex = useCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,92,138,.55)");
    g.addColorStop(0.6, "rgba(255,92,138,.22)");
    g.addColorStop(1, "rgba(255,92,138,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  useFrame((_, dt) => {
    if (!m.current) return;
    const want = hot ? 1 : 0;
    m.current.opacity += (want - m.current.opacity) * Math.min(1, dt * 8);
  });
  return (
    <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
      <planeGeometry args={size} />
      <meshBasicMaterial ref={m} map={tex} transparent opacity={0} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/* one clickable zone: invisible hit box, hover lift, floor glow, and a floating pin */
function Zone({ id, idx, label, ui, children }) {
  const z = ZONES[id];
  const g = useRef();
  const hot = ui.hover === id || ui.active === id;
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    const want = ui.hover === id ? 0.07 + Math.sin(t * 8) * 0.012 : 0;
    g.current.position.y += (want - g.current.position.y) * Math.min(1, dt * 10);
  });
  const over = (e) => {
    e.stopPropagation();
    ui.setHover(id);
    document.body.style.cursor = "pointer";
  };
  const out = () => {
    ui.setHover((h) => (h === id ? null : h));
    document.body.style.cursor = "";
  };
  const click = (e) => {
    if (e.delta > 6) return; // it was a drag, not a click
    e.stopPropagation();
    ui.select(id);
  };
  return (
    <>
      <Glow at={z.glow[0]} size={z.glow[1]} hot={hot} />
      <group onPointerOver={over} onPointerOut={out} onClick={click}>
        <group ref={g}>{children}</group>
        <mesh position={z.hit[0]}>
          <boxGeometry args={z.hit[1]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
      <Html position={z.pin} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <button
          className={`pin ${hot ? "hot" : ""}`}
          style={{ pointerEvents: "auto" }}
          onClick={() => ui.select(id)}
          onPointerEnter={() => ui.setHover(id)}
          onPointerLeave={() => ui.setHover((h) => (h === id ? null : h))}
          aria-label={label}
        >
          <span className="pin-dot">{hot ? idx : "+"}</span>
          <span className="pin-label">{label}</span>
        </button>
      </Html>
    </>
  );
}

/* camera: eases to the opened zone, then hands control back to the visitor */
function Rig({ active, shift, controls }) {
  const { camera, size } = useThree();
  const anim = useRef(2.2);
  const vs = useRef({ x: 0, y: 0 });
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => {
    anim.current = 2.2;
  }, [active, size.width < 760]);
  useFrame((_, rawDt) => {
    const c = controls.current;
    if (!c) return;
    const dt = Math.min(rawDt, 0.05);
    const aspect = size.width / size.height;
    if (anim.current > 0) {
      anim.current -= dt;
      const z = ZONES[active];
      goal.set(...(z ? z.focus : HOME_TARGET.toArray()));
      const dist = z ? z.dist * (aspect < 1 ? Math.min(1.9, 1 / aspect) : 1) : homeDist(aspect);
      const k = 1 - Math.exp(-dt * 3.4);
      c.target.lerp(goal, k);
      tmp.copy(camera.position).sub(c.target);
      const len = tmp.length();
      tmp.setLength(len + (dist - len) * k);
      camera.position.copy(c.target).add(tmp);
    }
    // slide the whole picture sideways / up so the 3D scene stays visible beside the panel
    const k2 = 1 - Math.exp(-dt * 5);
    vs.current.x += (shift.current.x - vs.current.x) * k2;
    vs.current.y += (shift.current.y - vs.current.y) * k2;
    if (Math.abs(vs.current.x) > 0.4 || Math.abs(vs.current.y) > 0.4) {
      camera.setViewOffset(size.width, size.height, vs.current.x, vs.current.y, size.width, size.height);
    } else if (camera.view?.enabled) camera.clearViewOffset();
    c.update();
  });
  return null;
}

/* soft blob shadow on the "ground" far below the floating diorama */
function GroundShadow() {
  const ref = useRef();
  const tex = useCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(0,0,0,.26)");
    g.addColorStop(0.55, "rgba(0,0,0,.10)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  useFrame(({ clock }) => {
    const s = 1 - Math.sin(clock.elapsedTime * 0.9) * 0.03;
    ref.current.scale.set(s, s, s);
  });
  return (
    <mesh ref={ref} position={[1.2, -3.2, 1.0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[21, 21]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Diorama({ ui, labels }) {
  const root = useRef();
  useFrame(({ clock }) => {
    root.current.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.07;
  });
  const dollHot = ui.hover === "about" || ui.active === "about";
  const dz = ZONES.about;
  const stand = [-1.9, 0, 2.9];
  return (
    <group ref={root}>
      <Room />
      <Zone id="work" idx="01" label={labels.work} ui={ui}><WorkZone /></Zone>
      <Zone id="university" idx="02" label={labels.university} ui={ui}><UniversityZone /></Zone>
      <Zone id="creative" idx="03" label={labels.creative} ui={ui}><CreativeZone /></Zone>
      <Zone id="language" idx="04" label={labels.language} ui={ui}><LanguageZone /></Zone>
      <Zone id="achievements" idx="05" label={labels.achievements} ui={ui}><AchievementsZone /></Zone>
      <Zone id="about" idx="00" label="About me & skills" ui={ui}>
        <Doll3D position={[0, 0, 1.2]} hot={dollHot} />
        {/* stage-light stand + beam */}
        <group position={stand}>
          {[0, 1, 2].map((i) => {
            const a = (i / 3) * 6.28 + 0.3;
            return <Cyl key={i} p={[Math.sin(a) * 0.25, 0.7, Math.cos(a) * 0.25]} r={0.02} h={1.5} c="#2b2d33" seg={8} rot={[Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2]} />;
          })}
          <Cyl p={[0, 1.6, 0]} r={0.03} h={1.0} c="#2b2d33" seg={8} />
          <LookAt at={[0, 1.4, 1.2]} p={[0, 2.15, 0]}>
            <Cyl r={0.17} rb={0.24} h={0.42} c="#1c1d21" rot={[Math.PI / 2, 0, 0]} />
          </LookAt>
        </group>
        <Beam from={[-1.75, 2.15, 2.75]} to={[0, 0.35, 1.2]} radius={1.05} opacity={dollHot ? 0.2 : 0.12} />
      </Zone>
    </group>
  );
}

export default function Scene({ ui, shift, labels }) {
  const controls = useRef();
  const aspect = typeof window !== "undefined" ? window.innerWidth / window.innerHeight : 1.6;
  const d = homeDist(aspect);
  const el = THREE.MathUtils.degToRad(33);
  const az = Math.PI / 4;
  const camPos = [d * Math.cos(el) * Math.sin(az), 1 + d * Math.sin(el), d * Math.cos(el) * Math.cos(az)];
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      camera={{ position: camPos, fov: 24, near: 1, far: 200 }}
      gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}
      onPointerMissed={() => ui.setHover(null)}
    >
      <Suspense fallback={null}>
        <hemisphereLight args={["#ffffff", "#e2d5c2", 0.85]} />
        <directionalLight
          position={[4, 14, 9]}
          intensity={1.75}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={9}
          shadow-camera-bottom={-9}
          shadow-camera-near={1}
          shadow-camera-far={40}
          shadow-bias={-0.0004}
          shadow-normalBias={0.04}
          shadow-radius={5}
        />
        <directionalLight position={[-9, 6, 4]} intensity={0.55} color="#ffe9d6" />
        <Environment resolution={128} frames={1} environmentIntensity={0.55}>
          <Lightformer form="rect" intensity={3} position={[0, 6, 6]} scale={[12, 6, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-6, 3, 0]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
          <Lightformer form="rect" intensity={1} position={[6, 2, -2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
        </Environment>
        <Diorama ui={ui} labels={labels} />
        <GroundShadow />
      </Suspense>
      <OrbitControls
        ref={controls}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.7}
        zoomSpeed={0.7}
        minDistance={8}
        maxDistance={70}
        minPolarAngle={0.72}
        maxPolarAngle={1.32}
        minAzimuthAngle={Math.PI / 4 - 0.95}
        maxAzimuthAngle={Math.PI / 4 + 0.95}
        target={[0, 1, 0]}
      />
      <Rig active={ui.active} shift={shift} controls={controls} />
    </Canvas>
  );
}
