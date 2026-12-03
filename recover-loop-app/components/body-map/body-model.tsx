"use client";

/*
  3D clickable muscle-anatomy figure.

  The model (public/models/anatomy-muscles.glb) has one mesh per muscle, left and
  right separately. Every vertex is assigned to one of our body areas ("spots"),
  so an area can be coloured and tapped even where it covers part of a muscle
  (for example the knee) or several muscles (for example the calf).

  The figure faces +z; the figure's LEFT side is +x.
  Model credits and licence (CC BY-SA 4.0): see app/credits/page.tsx.
*/

import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { ContactShadows, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { Figure as FigureShape } from "@/copy/wording";
import { allSpots, spotLabel, type RegionId, type SpotKey } from "@/lib/regions";

export type BodyView = "front" | "back" | "left" | "right";

export type BodyModelProps = {
  fills?: Partial<Record<SpotKey, string>>;
  selected?: SpotKey | null;
  onSelect?: (spot: SpotKey) => void;
  view: BodyView;
  viewNonce: number;
  autoRotate?: boolean;
  onHover?: (label: string | null) => void;
  /** Body proportions. The model itself is neutral; the other two reshape it. */
  figure?: FigureShape;
};

/* ---------- Body proportions ---------- */

/*
  The anatomy model is one neutral figure (0 to 1.71 high, facing +z). Feminine and masculine
  figures reshape it with smooth changes in width by height: shoulders, waist and hips.
  Arms move with the shoulders rather than being squeezed. Areas stay exactly where they were,
  so every recorded spot still lines up.
*/
const bump = (y: number, centre: number, spread: number) => Math.exp(-(((y - centre) / spread) ** 2));
const SHAPES: Record<Exclude<FigureShape, "neutral">, { hips: number; waist: number; chest: number; shoulders: number; height: number }> = {
  feminine: { hips: 0.09, waist: -0.06, chest: 0, shoulders: -0.06, height: 0.965 },
  masculine: { hips: -0.02, waist: 0, chest: 0.03, shoulders: 0.05, height: 1 },
};
const ARM_FROM = 0.2; // vertices further out than this, between hip and shoulder height, are arms

function reshape(figure: FigureShape | undefined) {
  if (!figure || figure === "neutral") return null;
  const s = SHAPES[figure];
  const armShift = ARM_FROM * s.shoulders;
  return (x: number, y: number, z: number): [number, number, number] => {
    const isArm = Math.abs(x) > ARM_FROM && y > 0.75 && y < 1.5;
    const width = isArm
      ? x + Math.sign(x) * armShift
      : x * (1 + s.hips * bump(y, 0.9, 0.09) + s.waist * bump(y, 1.07, 0.06) + s.chest * bump(y, 1.25, 0.08) + s.shoulders * bump(y, 1.42, 0.08));
    return [width, y * s.height, z];
  };
}

const MODEL_URL = "/models/anatomy-muscles.glb";

// Neutral tones, so the tension and frequency colours stay easy to read.
const TONE = {
  muscle: "#d8c5bf",
  deep: "#c9b5af",
  bone: "#efece4",
  connective: "#e6e2db",
  skin: "#e3d8d0",
} as const;
type Kind = keyof typeof TONE;
const HOVER = "#b7c6f2";
const SELECTED = "#8fa5e6";
const TAPE = "#2d4fc4";

/* ---------- Which body area does each part of each muscle belong to? ---------- */

type S = "LEFT" | "RIGHT";

// Muscle key (from the model) -> our region. Anything not listed is not selectable.
const BY_KEY: Record<string, RegionId> = {
  sternocleidomastoid: "NECK",
  scalenus_medius: "NECK",
  scalenus_anterior: "NECK",
  scalenus_posterior: "NECK",
  splenius_capitis: "NECK",
  splenius_colli: "NECK",
  levator_scapulae: "NECK",
  // The model names the trapezius parts by fibre direction; this one is the part at the neck.
  trapezius_lower: "NECK",
  trapezius_upper: "UPPER_BACK",
  trapezius_middle: "UPPER_BACK",
  serratus_posterior_inferior: "LOWER_BACK",
  iliocostalis_lumborum: "LOWER_BACK",
  multifidus_lumborum: "LOWER_BACK",
  tensor_fasciae_latae: "OUTER_HIP",
  gluteus_medius: "OUTER_HIP",
  gluteus_minimus: "OUTER_HIP",
  gluteus_maximus: "GLUTE",
  iliacus: "HIP_FLEXOR",
  psoas_major: "HIP_FLEXOR",
  popliteus: "KNEE",
  tibialis_posterior: "CALF",
  flexor_digitorum_longus: "CALF",
  flexor_hallucis_longus: "CALF",
};

const BY_GROUP: Record<string, RegionId> = {
  Neck: "NECK",
  Deltoids: "SHOULDER",
  "Rotator cuff": "SHOULDER",
  "Teres major": "SHOULDER",
  Chest: "CHEST",
  Serratus: "SIDE_TORSO",
  "Upper back": "UPPER_BACK",
  "Lower back": "LOWER_BACK",
  Biceps: "UPPER_ARM",
  "Upper arms": "UPPER_ARM",
  Triceps: "UPPER_ARM",
  Forearms: "FOREARM_WRIST",
  "Hip rotators": "GLUTE",
  Quadriceps: "QUAD",
  Hamstrings: "HAMSTRING",
  Adductors: "INNER_THIGH",
  Calves: "CALF",
  "Lower legs": "SHIN",
};

function classify(
  name: string,
  key: string | undefined,
  group: string | undefined,
  meshSide: S | null,
  x: number,
  y: number,
  z: number,
): SpotKey | null {
  const side: S = meshSide ?? (x >= 0 ? "LEFT" : "RIGHT");
  const ax = Math.abs(x);
  const onLeg = ax < 0.19 && y < 0.6; // the hands end above this height, so only legs are here

  // Areas defined by position rather than by one muscle
  if (y < 0.1) return `FOOT_ANKLE.${side}`;
  if (onLeg && y > 0.385 && y < 0.5) return `KNEE.${side}`;

  if (!key) {
    // Skeleton, skin (head, hands, feet) and connective tissue
    if (name.startsWith("connective")) {
      if (ax > 0.115 && ax < 0.19 && y > 0.5 && y < 0.86 && Math.abs(z) < 0.05) return `OUTER_HIP.${side}`; // IT band (not the hands)
      if (z < -0.04 && y > 0.88 && y < 1.15 && ax < 0.11) return `LOWER_BACK.${side}`;
    }
    return null;
  }

  let region: RegionId | undefined = BY_KEY[key] ?? (group ? BY_GROUP[group] : undefined);

  // Muscles that cross more than one area
  if (key === "latissimus_dorsi") region = ax > 0.125 ? "SIDE_TORSO" : y < 1.13 ? "LOWER_BACK" : "UPPER_BACK";
  else if (group === "Spinal extensors" && !BY_KEY[key]) region = y < 1.16 ? "LOWER_BACK" : "UPPER_BACK";
  else if (group === "Obliques") region = ax > 0.085 ? "SIDE_TORSO" : undefined;
  else if (key === "sartorius") region = y > 0.83 ? "HIP_FLEXOR" : y > 0.55 ? "QUAD" : "INNER_THIGH";
  else if (key === "rectus_femoris" && y > 0.86) region = "HIP_FLEXOR";

  if (!region) return null;
  // Every area is split down the middle into left and right.
  return `${region}.${side}`;
}

/* ---------- Loading and preparing the model (done once, shared by every body map) ---------- */

type Part = { name: string; geometry: THREE.BufferGeometry; spots: Uint8Array; kind: Kind };
type Prepared = { parts: Part[]; anchors: Map<SpotKey, { centre: THREE.Vector3; radius: number }> };

const spotIndex = new Map<SpotKey, number>(allSpots.map((s, i) => [s, i + 1])); // 0 = not selectable

let preparing: Promise<Prepared> | null = null;

function loadBody(): Promise<Prepared> {
  preparing ??= new GLTFLoader().loadAsync(MODEL_URL).then((gltf) => {
    const parts: Part[] = [];
    const sums = new Map<number, { x: number; y: number; z: number; n: number }>();

    gltf.scene.updateMatrixWorld(true);
    gltf.scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const geometry = mesh.geometry;
      geometry.applyMatrix4(mesh.matrixWorld);
      geometry.computeBoundingSphere();
      geometry.computeBoundingBox();

      const d = mesh.userData as { key?: string; group?: string; side?: string; layer?: string };
      const name = mesh.name;
      const meshSide: S | null = d.side === "left" ? "LEFT" : d.side === "right" ? "RIGHT" : null;
      const kind: Kind = d.key
        ? d.layer === "deep"
          ? "deep"
          : "muscle"
        : name.startsWith("skeleton")
          ? "bone"
          : name.startsWith("connective")
            ? "connective"
            : "skin";

      const pos = geometry.getAttribute("position");
      const spots = new Uint8Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const spot = classify(name, d.key, d.group, meshSide, x, y, z);
        if (!spot) continue;
        const idx = spotIndex.get(spot)!;
        spots[i] = idx;
        if (kind !== "deep" && kind !== "bone") {
          const s = sums.get(idx) ?? { x: 0, y: 0, z: 0, n: 0 };
          s.x += x;
          s.y += y;
          s.z += z;
          s.n++;
          sums.set(idx, s);
        }
      }
      parts.push({ name, geometry, spots, kind });
    });

    // Where to draw the selection ring for each area
    const anchors: Prepared["anchors"] = new Map();
    for (const [idx, s] of sums) {
      anchors.set(allSpots[idx - 1], { centre: new THREE.Vector3(s.x / s.n, s.y / s.n, s.z / s.n), radius: 0 });
    }
    for (const part of parts) {
      if (part.kind === "deep" || part.kind === "bone") continue;
      const pos = part.geometry.getAttribute("position");
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        const idx = part.spots[i];
        if (!idx) continue;
        const a = anchors.get(allSpots[idx - 1])!;
        a.radius = Math.max(a.radius, v.fromBufferAttribute(pos, i).distanceTo(a.centre));
      }
    }
    return { parts, anchors };
  });
  return preparing;
}

/** Writes one mesh's vertex colours: the area's colour where it has one, otherwise the neutral tone. */
function writeColours(color: THREE.BufferAttribute, spots: Uint8Array, table: Float32Array, has: Uint8Array, base: THREE.Color) {
  const arr = color.array as Float32Array;
  for (let i = 0; i < spots.length; i++) {
    const idx = spots[i];
    if (idx && has[idx]) {
      arr[i * 3] = table[idx * 3];
      arr[i * 3 + 1] = table[idx * 3 + 1];
      arr[i * 3 + 2] = table[idx * 3 + 2];
    } else {
      arr[i * 3] = base.r;
      arr[i * 3 + 1] = base.g;
      arr[i * 3 + 2] = base.b;
    }
  }
  color.needsUpdate = true;
}

function allowVerticalSwipe(el: HTMLElement) {
  el.style.touchAction = "pan-y";
}

/* ---------- The figure ---------- */

type FigureProps = Omit<BodyModelProps, "view" | "viewNonce" | "autoRotate"> & { data: Prepared };

function Figure({ data, fills, selected, onSelect, onHover, figure }: FigureProps) {
  const [hovered, setHovered] = useState<SpotKey | null>(null);
  const invalidate = useThree((s) => s.invalidate);

  const material = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0 }), []);
  const shape = useMemo(() => reshape(figure), [figure]);

  // Each body map needs its own colours, but shares the heavy shape data (unless it is reshaped).
  const meshes = useMemo(
    () =>
      data.parts.map((part) => {
        const g = new THREE.BufferGeometry();
        const source = part.geometry.getAttribute("position");
        if (shape) {
          const out = new Float32Array(source.count * 3);
          for (let i = 0; i < source.count; i++) {
            const [x, y, z] = shape(source.getX(i), source.getY(i), source.getZ(i));
            out[i * 3] = x;
            out[i * 3 + 1] = y;
            out[i * 3 + 2] = z;
          }
          g.setAttribute("position", new THREE.BufferAttribute(out, 3));
          g.computeBoundingSphere();
          g.computeBoundingBox();
        } else {
          g.setAttribute("position", source);
          g.boundingSphere = part.geometry.boundingSphere;
          g.boundingBox = part.geometry.boundingBox;
        }
        g.setAttribute("normal", part.geometry.getAttribute("normal"));
        g.setIndex(part.geometry.getIndex());
        const color = new THREE.BufferAttribute(new Float32Array(part.spots.length * 3), 3);
        g.setAttribute("color", color);
        return { part, geometry: g, color };
      }),
    [data, shape],
  );
  const ring = selected ? data.anchors.get(selected) : undefined;
  const ringCentre = useMemo(
    () => (ring ? (shape ? new THREE.Vector3(...shape(ring.centre.x, ring.centre.y, ring.centre.z)) : ring.centre) : null),
    [ring, shape],
  );
  useEffect(() => () => material.dispose(), [material]);

  // Paint every vertex: its area's colour if it has one, otherwise the neutral tone.
  useEffect(() => {
    const c = new THREE.Color();
    const table = new Float32Array((allSpots.length + 1) * 3);
    const has = new Uint8Array(allSpots.length + 1);
    allSpots.forEach((spot, i) => {
      const fill = fills?.[spot];
      const isHover = hovered === spot;
      const isSelected = selected === spot;
      if (!fill && !isHover && !isSelected) return;
      c.set(fill ?? (isSelected ? SELECTED : HOVER));
      if (fill && isHover) c.lerp(new THREE.Color("#ffffff"), 0.18);
      c.toArray(table, (i + 1) * 3);
      has[i + 1] = 1;
    });
    const tones = Object.fromEntries(Object.entries(TONE).map(([k, hex]) => [k, new THREE.Color(hex)])) as Record<Kind, THREE.Color>;

    for (const { part, color } of meshes) writeColours(color, part.spots, table, has, tones[part.kind]);
    invalidate();
  }, [meshes, fills, hovered, selected, invalidate]);

  const spotAt = (e: ThreeEvent<PointerEvent | MouseEvent>): SpotKey | null => {
    const spots = (e.object.userData as { spots?: Uint8Array }).spots;
    const idx = spots && e.face ? spots[e.face.a] : 0;
    return idx ? allSpots[idx - 1] : null;
  };

  const hover = (spot: SpotKey | null) => {
    if (spot === hovered) return;
    setHovered(spot);
    onHover?.(spot ? spotLabel(spot) : null);
    document.body.style.cursor = spot && onSelect ? "pointer" : "";
  };

  return (
    <group
      onPointerMove={(e) => {
        e.stopPropagation();
        hover(spotAt(e));
      }}
      onPointerOut={() => hover(null)}
      onClick={(e) => {
        if (!onSelect || e.delta > 6) return; // a drag to rotate is not a tap
        const spot = spotAt(e);
        if (!spot) return;
        e.stopPropagation();
        onSelect(spot);
      }}
    >
      {meshes.map(({ part, geometry }) => (
        <mesh key={part.name} geometry={geometry} material={material} userData={{ spots: part.spots }} />
      ))}
      {ring && ringCentre && <SelectionRing centre={ringCentre} radius={ring.radius} />}
    </group>
  );
}

/** A tape-blue ring that always faces the viewer, marking the selected area. */
function SelectionRing({ centre, radius }: { centre: THREE.Vector3; radius: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const r = THREE.MathUtils.clamp(radius * 0.72, 0.055, 0.15);
  useFrame(({ camera }) => ref.current?.quaternion.copy(camera.quaternion));
  return (
    <mesh ref={ref} position={centre} renderOrder={10} raycast={() => null}>
      <ringGeometry args={[r, r + 0.007, 64]} />
      <meshBasicMaterial color={TAPE} depthTest={false} transparent opacity={0.95} />
    </mesh>
  );
}

/* ---------- Camera ---------- */

const DIST = 3.9;
const EYE = 0.74;
const VIEW_POS: Record<BodyView, [number, number, number]> = {
  front: [0, EYE, DIST],
  back: [0, EYE, -DIST],
  left: [DIST, EYE, 0],
  right: [-DIST, EYE, 0],
};

function CameraRig({ view, viewNonce }: { view: BodyView; viewNonce: number }) {
  const { camera, controls } = useThree();
  const goal = useRef(new THREE.Vector3(...VIEW_POS.front));
  const moving = useRef(false);

  useEffect(() => {
    goal.current.set(...VIEW_POS[view]);
    moving.current = true;
  }, [view, viewNonce]);

  useEffect(() => {
    const c = controls as unknown as OrbitControlsImpl | null;
    if (!c) return;
    const stop = () => (moving.current = false);
    c.addEventListener("start", stop);
    return () => c.removeEventListener("start", stop);
  }, [controls]);

  useFrame((_, dt) => {
    if (!moving.current) return;
    // Swing around the figure (not through it) by interpolating the angle.
    const cur = camera.position;
    const a0 = Math.atan2(cur.x, cur.z);
    const a1 = Math.atan2(goal.current.x, goal.current.z);
    let d = a1 - a0;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    const k = 1 - Math.exp(-dt * 7);
    const a = a0 + d * k;
    const r = THREE.MathUtils.lerp(Math.hypot(cur.x, cur.z), DIST, k);
    camera.position.set(Math.sin(a) * r, THREE.MathUtils.lerp(cur.y, goal.current.y, k), Math.cos(a) * r);
    (controls as unknown as OrbitControlsImpl | null)?.update();
    if (Math.abs(d) < 0.002) moving.current = false;
  });
  return null;
}

/**
 * On phones, a swipe up or down over the body should scroll the page, and a swipe
 * sideways should turn the body. The orbit controls switch page scrolling off, so
 * switch it back on for vertical swipes.
 */
function LetPageScroll() {
  const gl = useThree((s) => s.gl);
  const controls = useThree((s) => s.controls);
  useEffect(() => {
    allowVerticalSwipe(gl.domElement);
  }, [gl, controls]);
  return null;
}

export default function BodyModel({ view, viewNonce, autoRotate, ...rest }: BodyModelProps) {
  const [data, setData] = useState<Prepared | null>(null);
  const [failed, setFailed] = useState(false);
  // This component only ever runs in the browser (loaded with ssr: false).
  const [reduceMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    let live = true;
    loadBody().then(
      (d) => live && setData(d),
      () => {
        preparing = null; // allow a retry on the next visit
        if (live) setFailed(true);
      },
    );
    return () => {
      live = false;
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <>
      <Canvas
        dpr={[1, 2]}
        camera={{ position: VIEW_POS[view], fov: 32, near: 0.1, far: 50 }}
        style={{ touchAction: "pan-y" }}
      >
        <hemisphereLight args={["#ffffff", "#b9c0c9", 1.15]} />
        <directionalLight position={[2.5, 4, 3]} intensity={1.7} />
        <directionalLight position={[-3, 2, -3]} intensity={0.9} />
        {data && (
          <>
            <Figure data={data} {...rest} />
            <ContactShadows frames={1} position={[0, 0, 0]} opacity={0.3} scale={2.2} blur={2.6} far={1.2} />
          </>
        )}
        <OrbitControls
          makeDefault
          target={[0, 0.72, 0]}
          enablePan={false}
          enableZoom={false}
          minPolarAngle={0.35}
          maxPolarAngle={1.95}
          autoRotate={!!autoRotate && !reduceMotion}
          autoRotateSpeed={0.9}
        />
        <CameraRig view={view} viewNonce={viewNonce} />
        <LetPageScroll />
      </Canvas>
      {!data && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center px-6 text-center text-sm text-ink-soft">
          {failed ? "The body map couldn't load. Please refresh the page." : "Loading body map…"}
        </div>
      )}
    </>
  );
}
