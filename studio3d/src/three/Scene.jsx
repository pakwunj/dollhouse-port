import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Environment, Lightformer, Html } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import Stage, { Rig as Rigging, polar, R, wallOcc } from "./Stage.jsx";
import Doll3D from "./Doll3D.jsx";
import { useCanvasTexture } from "./helpers.jsx";
import { WorkZone, UniversityZone, CreativeZone, LanguageZone, AchievementsZone } from "./zones.jsx";

/* ============================================================================
   ZONES — where each category lives on the round stage.
     theta : angle round the stage (x = r·sinθ, z = r·cosθ; camera looks from ~45°)
     mode  : "wall"   set against the curved backdrop   (local +z points to the centre)
             "left"   like wall, for the university set (built along its own wall)
             "free"   free-standing set on the floor     "center" the singer
   Local frame of a zone: origin on the floor (for wall sets: at the backdrop),
   +z toward the centre of the stage.  pin / hit / glow are in that frame.
   ========================================================================== */
const rad = THREE.MathUtils.degToRad;
const WALL_R = 5.0;
const SCALE = 0.85; // the furniture models are drawn 1.33× too big for the round stage

const WALL = { pin: [0, 3.7, 1.2], hit: [[0, 1.6, 1.4], [3.2, 3.4, 2.8]], glow: [[0, 0.03, 1.4], [3.8, 3.4]], look: [0, 1.4, 1.5] };
const FREE = { pin: [0, 3.0, 0], hit: [[0, 1.1, 0], [3.2, 2.4, 3.2]], glow: [[0, 0.03, 0], [4.0, 4.0]], look: [0, 1.0, 0] };
export const ZONES = {
  work: { theta: 300, mode: "wall", ...WALL, dist: 19 },
  university: { theta: 262, mode: "left", ...WALL, dist: 19 },
  creative: { theta: 225, mode: "wall", ...WALL, dist: 19 },
  language: { theta: 188, mode: "free", R: 3.3, ...FREE, dist: 18 },
  achievements: { theta: 150, mode: "wall", ...WALL, dist: 19 },
  about: { theta: 8, mode: "center", R: 2.1, pin: [0, 4.1, 0], hit: [[0, 1.3, 0], [2.8, 2.8, 2.8]], glow: [[0, 0.03, 0], [4.0, 4.0]], look: [0, 1.2, 0], dist: 14 },
};
const originOf = (z) => (z.mode === "wall" || z.mode === "left" ? polar(z.theta, WALL_R) : polar(z.theta, z.R || 0));
const yawOf = (z) => (z.mode === "center" ? rad(30) : rad(z.theta) + Math.PI); // the singer faces the audience
// zone-local point → world
function toWorld(z, v) {
  const o = originOf(z);
  const a = yawOf(z);
  return [o[0] + v[0] * Math.cos(a) + v[2] * Math.sin(a), v[1], o[2] - v[0] * Math.sin(a) + v[2] * Math.cos(a)];
}
Object.values(ZONES).forEach((z) => (z.focus = toWorld(z, z.look)));
const HOME_TARGET = new THREE.Vector3(0, 1.4, 0);
export const homeDist = (aspect) => THREE.MathUtils.clamp(22 / (0.425 * aspect), 29, 70);

/* the old furniture sets, re-anchored onto the round stage */
function SetFor({ id }) {
  const s = SCALE;
  const lift = 0.4; // keep clear of the curved backdrop
  switch (id) {
    case "work": return <group scale={s}><group position={[2.7, 0, 4.7 + lift]}><WorkZone /></group></group>;
    case "creative": return <group scale={s}><group position={[-3.0, 0, 4.7 + lift]}><CreativeZone /></group></group>;
    case "achievements": return <group scale={s}><group position={[-0.1, 0, 4.7 + lift]}><AchievementsZone /></group></group>;
    case "university": return <group scale={s}><group rotation={[0, -Math.PI / 2, 0]}><group position={[4.7 + lift, 0, -1.25]}><UniversityZone /></group></group></group>;
    case "language": return <group scale={s}><group rotation={[0, 2.23, 0]}><group position={[-3.2, 0, -2.9]}><LanguageZone /></group></group></group>;
    default: return null;
  }
}

function Glow({ at, size, hot }) {
  const m = useRef();
  const tex = useCanvasTexture(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,92,138,.6)");
    g.addColorStop(0.6, "rgba(255,92,138,.24)");
    g.addColorStop(1, "rgba(255,92,138,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  useFrame((_, dt) => {
    if (m.current) m.current.opacity += ((hot ? 1 : 0) - m.current.opacity) * Math.min(1, dt * 8);
  });
  return (
    <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
      <planeGeometry args={size} />
      <meshBasicMaterial ref={m} map={tex} transparent opacity={0} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/* one clickable zone: furniture set, invisible hit box, floor glow, floating pin */
function Zone({ id, idx, label, ui, children }) {
  const z = ZONES[id];
  const lift = useRef();
  const grp = useRef();
  const [pin, setPin] = useState(z.pin);
  const hot = ui.hover === id || ui.active === id;
  // put the pin right above the furniture set (measured, so it always sits on the right spot)
  useLayoutEffect(() => {
    if (id === "about" || !grp.current) return;
    grp.current.updateWorldMatrix(true, true);
    const bb = new THREE.Box3().setFromObject(lift.current);
    const top = new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y + 0.35, (bb.min.z + bb.max.z) / 2);
    setPin(grp.current.worldToLocal(top).toArray());
  }, [id]);
  useFrame(({ clock }, dt) => {
    const want = ui.hover === id ? 0.07 + Math.sin(clock.elapsedTime * 8) * 0.012 : 0;
    lift.current.position.y += (want - lift.current.position.y) * Math.min(1, dt * 10);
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
    if (e.delta > 6) return;
    e.stopPropagation();
    ui.select(id);
  };
  return (
    <group ref={grp} position={originOf(z)} rotation={[0, yawOf(z), 0]}>
      <Glow at={z.glow[0]} size={z.glow[1]} hot={hot} />
      <group onPointerOver={over} onPointerOut={out} onClick={click}>
        <group ref={lift}>{children}</group>
        <mesh position={z.hit[0]}>
          <boxGeometry args={z.hit[1]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
      <Html position={pin} center occlude={id === "about" ? undefined : [wallOcc]} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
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
    </group>
  );
}

/* camera: eases to the opened zone, then hands control back to the visitor */
function CamRig({ active, shift, controls }) {
  const { camera, size } = useThree();
  const anim = useRef(2.2);
  const vs = useRef({ x: 0, y: 0 });
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const goal = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => {
    anim.current = 2.2;
  }, [active, size.width < 900]);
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

function GroundShadow() {
  const ref = useRef();
  const tex = useCanvasTexture(256, 256, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(0,0,0,.30)");
    g.addColorStop(0.55, "rgba(0,0,0,.12)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }, []);
  useFrame(({ clock }) => {
    const s = 1 - Math.sin(clock.elapsedTime * 0.9) * 0.03;
    ref.current.scale.set(s, s, s);
  });
  return (
    <mesh ref={ref} position={[1.0, -3.4, 1.0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[24, 24]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Diorama({ ui, labels }) {
  const root = useRef();
  useFrame(({ clock }) => {
    root.current.position.y = Math.sin(clock.elapsedTime * 0.9) * 0.07;
  });
  const aims = ["work", "university", "creative", "language", "achievements"].map((id, i) => {
    const z = ZONES[id];
    return { theta: z.theta, target: toWorld(z, [0, 0.4, z.mode === "free" ? 0 : 1.4]), color: ["#ffe4c4", "#e2f0ff", "#fff0d2", "#ffd9e6", "#ffe9a8"][i], opacity: 0.1 };
  });
  aims.push({ theta: 225, target: [0, 0.3, 0], radius: 1.6, opacity: ui.hover === "about" || ui.active === "about" ? 0.18 : 0.1, color: "#ffeed0" });
  return (
    <group ref={root}>
      <Stage />
      {["work", "university", "creative", "language", "achievements"].map((id, i) => (
        <Zone key={id} id={id} idx={`0${i + 1}`} label={labels[id]} ui={ui}>
          <SetFor id={id} />
        </Zone>
      ))}
      <Zone id="about" idx="00" label="About me & skills" ui={ui}>
        <Doll3D position={[0, 0, 0]} scale={[1.35, 1.7, 1.35]} hot={ui.hover === "about" || ui.active === "about"} />
      </Zone>
      <Rigging aims={aims} />
    </group>
  );
}

export default function Scene({ ui, shift, labels }) {
  const controls = useRef();
  const aspect = typeof window !== "undefined" ? window.innerWidth / window.innerHeight : 1.6;
  const d = homeDist(aspect);
  const el = THREE.MathUtils.degToRad(32);
  const az = Math.PI / 4;
  const camPos = [d * Math.cos(el) * Math.sin(az), 1.4 + d * Math.sin(el), d * Math.cos(el) * Math.cos(az)];
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      camera={{ position: camPos, fov: 24, near: 1, far: 220 }}
      gl={{ antialias: true, toneMapping: THREE.NoToneMapping }}
      onPointerMissed={() => ui.setHover(null)}
    >
      <Suspense fallback={null}>
        <hemisphereLight args={["#fff8f0", "#ead8c8", 1.15]} />
        <directionalLight
          position={[5, 15, 10]}
          intensity={2.0}
          color="#fff1dc"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-9}
          shadow-camera-right={9}
          shadow-camera-top={9}
          shadow-camera-bottom={-9}
          shadow-camera-near={1}
          shadow-camera-far={45}
          shadow-bias={-0.0004}
          shadow-normalBias={0.04}
          shadow-radius={5}
        />
        <directionalLight position={[-10, 7, 5]} intensity={0.5} color="#ffd9d0" />
        <Environment resolution={128} frames={1} environmentIntensity={0.5}>
          <Lightformer form="rect" intensity={3} position={[0, 6, 6]} scale={[12, 6, 1]} />
          <Lightformer form="rect" intensity={1.5} position={[-6, 3, 0]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
          <Lightformer form="rect" intensity={1} position={[6, 2, -2]} rotation-y={-Math.PI / 2} scale={[8, 4, 1]} />
        </Environment>
        <Diorama ui={ui} labels={labels} />
        <GroundShadow />
        <EffectComposer multisampling={4} disableNormalPass>
          <N8AO aoRadius={1.1} distanceFalloff={1.2} intensity={1.9} quality="medium" halfRes />
        </EffectComposer>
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
        maxDistance={75}
        minPolarAngle={0.72}
        maxPolarAngle={1.32}
        minAzimuthAngle={Math.PI / 4 - 0.95}
        maxAzimuthAngle={Math.PI / 4 + 0.95}
        target={[0, 1.4, 0]}
      />
      <CamRig active={ui.active} shift={shift} controls={controls} />
    </Canvas>
  );
}
