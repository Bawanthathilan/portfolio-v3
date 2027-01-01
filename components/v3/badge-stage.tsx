// Event badges hanging on lanyards you can grab, swing and spin.
// The rope-and-card physics follows Vercel's write-up of their Ship badge:
// https://vercel.com/blog/building-an-interactive-3d-event-badge-with-react-three-fiber
// The shapes, clips and lanyards are drawn here in code, so there is no model
// to download. Only load this file on the client, through next/dynamic: it
// brings three.js and the physics engine with it.
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import {
  BallCollider,
  CuboidCollider,
  interactionGroups,
  Physics,
  RigidBody,
  useRopeJoint,
  useSphericalJoint,
  type RapierRigidBody
} from '@react-three/rapier';
import type { EventBadge } from '@/data/profile';

const CAMERA_Z = 11;
const FOV = 25;
// Lanyards hang from just above the top edge of the view.
const ANCHOR_Y = CAMERA_Z * Math.tan(((FOV / 2) * Math.PI) / 180) + 0.3;
const SPACING = 2.45;
const SEGMENTS = 3;
// From the top of the card to where the lanyard is tied on
const CLIP = 0.3;
// A clear sleeve is this much bigger than the card inside it
const SLEEVE = { side: 0.09, top: 0.34 };
const SPIN = 11;

// Cards bump into each other; lanyard joints touch nothing.
const CARD_GROUP = interactionGroups(0, 0);
const ROPE_GROUP = interactionGroups(1, []);

/* ───── Shapes ───── */

function roundedRect(w: number, h: number, r: number, slotY?: number) {
  const shape = new THREE.Shape();
  const x = w / 2;
  const y = h / 2;
  shape.moveTo(-x + r, -y);
  shape.lineTo(x - r, -y);
  shape.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  shape.lineTo(x, y - r);
  shape.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  shape.lineTo(-x + r, y);
  shape.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  shape.lineTo(-x, -y + r);
  shape.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  if (slotY !== undefined) {
    const slot = new THREE.Path();
    slot.absarc(-0.1, slotY, 0.035, Math.PI / 2, Math.PI * 1.5, false);
    slot.absarc(0.1, slotY, 0.035, -Math.PI / 2, Math.PI / 2, false);
    slot.closePath();
    shape.holes.push(slot);
  }
  return shape;
}

function face(shape: THREE.Shape, w: number, h: number) {
  const geometry = new THREE.ShapeGeometry(shape, 16);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h + 0.5);
  return geometry;
}

function slab(shape: THREE.Shape, depth: number) {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
    curveSegments: 16
  }).translate(0, 0, -depth / 2);
}

// The wire loop that passes through the slot
function hook(height: number) {
  const r = 0.055;
  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    points.push(new THREE.Vector3(Math.cos(a) * r, r + Math.sin(a) * r, 0));
  }
  for (let i = 0; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    points.push(
      new THREE.Vector3(Math.cos(a) * r * 0.6, height - r + Math.sin(a) * r, 0)
    );
  }
  const path = new THREE.CatmullRomCurve3(points, true);
  return new THREE.TubeGeometry(path, 64, 0.017, 10, true);
}

/* ───── Lanyard ───── */

const TAPE_HEIGHT = 96;

function lanyardTexture({ color, text, stripe }: EventBadge['lanyard']) {
  const canvas = document.createElement('canvas');
  canvas.width = text ? 600 : 512;
  canvas.height = TAPE_HEIGHT;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Woven ribs
  for (let x = 0; x < canvas.width; x += 4) {
    ctx.fillStyle = x % 8 ? 'rgb(255 255 255 / 0.05)' : 'rgb(0 0 0 / 0.1)';
    ctx.fillRect(x, 0, 2, canvas.height);
  }
  if (stripe) {
    const ink = ctx.createLinearGradient(0, 0, canvas.width, 0);
    // There and back, so the pattern repeats without a seam
    const stops = [...stripe, ...stripe.slice(0, -1).reverse()];
    stops.forEach((c, i) => ink.addColorStop(i / (stops.length - 1), c));
    ctx.fillStyle = ink;
    ctx.fillRect(0, 14, canvas.width, 8);
    ctx.fillRect(0, TAPE_HEIGHT - 22, canvas.width, 8);
  }
  if (text) {
    ctx.fillStyle = '#ffffff';
    ctx.font = `500 44px "Special Gothic", system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, TAPE_HEIGHT / 2 + 3, 540);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return { texture, aspect: canvas.width / TAPE_HEIGHT };
}

const TAPE_STEPS = 40;

// A flat strip, two vertices per step, reshaped every frame
function tapeGeometry() {
  const geometry = new THREE.BufferGeometry();
  const count = (TAPE_STEPS + 1) * 2;
  const normals = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) normals[i * 3 + 2] = 1;
  const index: number[] = [];
  for (let i = 0; i < TAPE_STEPS; i++) {
    const a = i * 2;
    index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const dynamic = (size: number) =>
    new THREE.BufferAttribute(new Float32Array(count * size), size).setUsage(
      THREE.DynamicDrawUsage
    );
  geometry.setAttribute('position', dynamic(3));
  geometry.setAttribute('uv', dynamic(2));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setIndex(index);
  return geometry;
}

function layTape(
  geometry: THREE.BufferGeometry,
  curve: THREE.CatmullRomCurve3,
  width: number,
  aspect: number
) {
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const points = curve.getPoints(TAPE_STEPS);
  let length = 0;
  for (let i = 0; i <= TAPE_STEPS; i++) {
    const p = points[i];
    const from = points[Math.max(i - 1, 0)];
    const to = points[Math.min(i + 1, TAPE_STEPS)];
    if (i) length += p.distanceTo(points[i - 1]);
    // Across the strap: square to its direction, always facing the viewer
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const d = Math.hypot(dx, dy) || 1;
    const sx = ((-dy / d) * width) / 2;
    const sy = ((dx / d) * width) / 2;
    position.setXYZ(i * 2, p.x - sx, p.y - sy, p.z);
    position.setXYZ(i * 2 + 1, p.x + sx, p.y + sy, p.z);
    // Runs down the strap, so any text reads from the top
    const u = -length / (width * aspect);
    uv.setXY(i * 2, u, 1);
    uv.setXY(i * 2 + 1, u, 0);
  }
  position.needsUpdate = true;
  uv.needsUpdate = true;
}

/* ───── One badge ───── */

const METAL = {
  steel: { color: '#c9ccd1', metalness: 1, roughness: 0.28 },
  black: { color: '#3c3c42', metalness: 0.7, roughness: 0.45 }
};

const ropeProps = {
  colliders: false,
  canSleep: true,
  angularDamping: 2,
  linearDamping: 2
} as const;

function Badge({
  badge,
  x,
  segment,
  still,
  spin
}: {
  badge: EventBadge;
  x: number;
  // Length of each of the three lanyard pieces
  segment: number;
  still: boolean;
  // Goes up each time the badge is asked to spin
  spin: number;
}) {
  const fixed = useRef<RapierRigidBody>(null!);
  const j1 = useRef<RapierRigidBody>(null!);
  const j2 = useRef<RapierRigidBody>(null!);
  const j3 = useRef<RapierRigidBody>(null!);
  const card = useRef<RapierRigidBody>(null!);
  const gl = useThree((s) => s.gl);
  const camera = useThree((s) => s.camera);

  const artwork = useLoader(THREE.TextureLoader, badge.image);
  const shape = useMemo(() => {
    artwork.colorSpace = THREE.SRGBColorSpace;
    artwork.anisotropy = 16;
    const w = badge.width;
    const h = w * badge.ratio;
    const sleeve = badge.holder
      ? { w: w + SLEEVE.side * 2, h: h + SLEEVE.side + SLEEVE.top }
      : null;
    // Outer size, which is what hangs, swings and gets grabbed
    const outer = sleeve ?? { w, h };
    const slotY = outer.h / 2 - 0.11;
    const printed = roundedRect(w, h, badge.radius, sleeve ? undefined : slotY);
    return {
      outer,
      slotY,
      // The print sits low in the sleeve, below the punched strip
      cardY: sleeve ? (SLEEVE.side - SLEEVE.top) / 2 : 0,
      face: face(printed, w, h),
      body: slab(printed, 0.02),
      hook: hook(0.11 + 0.14),
      sleeve:
        sleeve && slab(roundedRect(sleeve.w, sleeve.h, 0.09, slotY), 0.04),
      rim:
        sleeve &&
        (() => {
          const edge = roundedRect(sleeve.w, sleeve.h, 0.09);
          edge.holes.push(roundedRect(sleeve.w - 0.05, sleeve.h - 0.05, 0.07));
          return slab(edge, 0.05);
        })()
    };
  }, [artwork, badge]);

  const tape = useMemo(tapeGeometry, []);
  const lanyard = useMemo(() => lanyardTexture(badge.lanyard), [badge]);
  useEffect(
    () => () => {
      tape.dispose();
      lanyard.texture.dispose();
    },
    [tape, lanyard]
  );
  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3()
    ]);
    // Keeps the strap from looping when two joints come close together
    c.curveType = 'chordal';
    return c;
  }, []);
  // j1 and j2 drawn slightly behind the simulation, which hides its jitter
  const eased = useRef<THREE.Vector3[] | null>(null);

  const tie = shape.outer.h / 2 + CLIP;
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], segment]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], segment]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], segment]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, tie, 0]
  ]);

  // Start pulled to one side so they swing in, or already hanging still.
  const start = useMemo(() => {
    const lean = still ? 0 : 0.7;
    const at = (d: number): [number, number, number] => [
      Math.sin(lean) * d,
      -Math.cos(lean) * d,
      0
    ];
    const end = at(segment * SEGMENTS);
    return {
      j1: at(segment),
      j2: at(segment * 2),
      j3: end,
      card: [end[0], end[1] - tie, 0] as [number, number, number]
    };
    // Where it starts only matters once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Dragging */
  const grab = useRef<{ offset: THREE.Vector3; target: THREE.Vector3 } | null>(
    null
  );
  const [dragging, setDragging] = useState(false);
  const release = useRef<() => void>();
  useEffect(
    () => () => {
      release.current?.();
    },
    []
  );

  const twirl = () => {
    const body = card.current;
    if (!body) return;
    const v = body.angvel();
    body.setAngvel({ x: v.x, y: v.y + SPIN, z: v.z }, true);
  };

  const lastSpin = useRef(spin);
  useEffect(() => {
    if (spin !== lastSpin.current) twirl();
    lastSpin.current = spin;
  }, [spin]);

  const pick = (e: PointerEvent) => {
    const box = gl.domElement.getBoundingClientRect();
    const to = new THREE.Vector3(
      ((e.clientX - box.left) / box.width) * 2 - 1,
      -((e.clientY - box.top) / box.height) * 2 + 1,
      0.5
    )
      .unproject(camera)
      .sub(camera.position);
    return to.multiplyScalar(-camera.position.z / to.z).add(camera.position);
  };

  const onGrab = (e: PointerEvent) => {
    if (e.button !== 0 || grab.current) return;
    const id = e.pointerId;
    const from = { x: e.clientX, y: e.clientY, time: e.timeStamp };
    let moved = false;
    const point = pick(e);
    grab.current = {
      target: point,
      offset: point.clone().sub(card.current.translation() as THREE.Vector3)
    };
    gl.domElement.style.cursor = 'grabbing';

    const move = (e: PointerEvent) => {
      if (e.pointerId !== id || !grab.current) return;
      if (!moved && Math.hypot(e.clientX - from.x, e.clientY - from.y) < 5)
        return;
      if (!moved) setDragging(true);
      moved = true;
      grab.current.target = pick(e);
    };
    // A finger on a badge moves the badge; anywhere else it scrolls the page.
    const hold = (e: TouchEvent) => e.preventDefault();
    const done = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('blur', done);
      gl.domElement.removeEventListener('touchmove', hold);
      gl.domElement.style.cursor = '';
      grab.current = null;
      release.current = undefined;
      setDragging(false);
    };
    const up = (e: PointerEvent) => {
      if (e.pointerId !== id) return;
      const tapped =
        e.type === 'pointerup' && !moved && e.timeStamp - from.time < 400;
      done();
      if (tapped) twirl();
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('blur', done);
    gl.domElement.addEventListener('touchmove', hold, { passive: false });
    release.current = done;
  };

  useFrame((_, delta) => {
    if (!card.current || !fixed.current) return;

    if (dragging && grab.current) {
      const to = grab.current.target.clone().sub(grab.current.offset);
      // Past the lanyard's reach it gives a little, then resists.
      const top = new THREE.Vector3(x, ANCHOR_Y - tie, 0);
      const reach = segment * SEGMENTS;
      const away = to.clone().sub(top);
      const extra = away.length() - reach;
      if (extra > 0) away.setLength(reach + (extra * 0.6) / (extra + 0.6));
      [j1, j2, j3, card].forEach((b) => b.current.wakeUp());
      card.current.setNextKinematicTranslation(top.add(away));
    } else if (!card.current.isSleeping()) {
      // Turn back to face the front
      const spin = card.current.angvel();
      const q = card.current.rotation();
      const pull = q.y * Math.sign(q.w || 1) * 15 * Math.min(delta, 0.05);
      card.current.setAngvel({ x: spin.x, y: spin.y - pull, z: spin.z }, false);
    }

    const real = [j1, j2].map((b) =>
      new THREE.Vector3().copy(b.current.translation() as THREE.Vector3)
    );
    eased.current ??= real.map((p) => p.clone());
    eased.current.forEach((p, i) => {
      const gap = Math.max(0.1, Math.min(1, p.distanceTo(real[i])));
      p.lerp(real[i], Math.min(1, delta * (10 + gap * 40)));
    });
    curve.points[0].copy(j3.current.translation() as THREE.Vector3);
    curve.points[1].copy(eased.current[1]);
    curve.points[2].copy(eased.current[0]);
    curve.points[3].copy(fixed.current.translation() as THREE.Vector3);
    layTape(tape, curve, badge.lanyard.width, lanyard.aspect);
  });

  const metal = METAL[badge.clip];
  const top = shape.outer.h / 2;

  return (
    <>
      <group position={[x, ANCHOR_Y, 0]}>
        <RigidBody ref={fixed} type="fixed" {...ropeProps} />
        {(
          [
            ['j1', j1],
            ['j2', j2],
            ['j3', j3]
          ] as const
        ).map(([name, ref]) => (
          <RigidBody key={name} ref={ref} position={start[name]} {...ropeProps}>
            <BallCollider args={[0.1]} collisionGroups={ROPE_GROUP} />
          </RigidBody>
        ))}
        <RigidBody
          ref={card}
          position={start.card}
          {...ropeProps}
          type={dragging ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider
            args={[shape.outer.w / 2, shape.outer.h / 2, 0.05]}
            collisionGroups={CARD_GROUP}
          />
          <group
            onPointerDown={(e) => {
              e.stopPropagation();
              onGrab(e.nativeEvent);
            }}
            onPointerOver={() => {
              if (!grab.current) gl.domElement.style.cursor = 'grab';
            }}
            onPointerOut={() => {
              if (!grab.current) gl.domElement.style.cursor = '';
            }}
          >
            <group position={[0, shape.cardY, 0]}>
              {/* A hair bigger than the print, so white cards keep an edge on
                  the light theme */}
              <mesh geometry={shape.body} scale={[1.008, 1.006, 1]}>
                <meshStandardMaterial color="#c9c9cf" roughness={0.7} />
              </mesh>
              {/* Printed on both sides, like most event badges */}
              {[0, Math.PI].map((turn) => (
                <group key={turn} rotation={[0, turn, 0]}>
                  <mesh geometry={shape.face} position={[0, 0, 0.0115]}>
                    <meshPhysicalMaterial
                      map={artwork}
                      roughness={0.65}
                      clearcoat={badge.holder || badge.radius > 0.05 ? 1 : 0.2}
                      clearcoatRoughness={0.16}
                    />
                  </mesh>
                </group>
              ))}
            </group>

            {shape.sleeve && (
              <mesh geometry={shape.sleeve} renderOrder={1}>
                <meshPhysicalMaterial
                  color="#aab2bb"
                  transparent
                  opacity={0.06}
                  roughness={0.12}
                  depthWrite={false}
                />
              </mesh>
            )}
            {shape.rim && (
              <mesh geometry={shape.rim} renderOrder={2}>
                <meshPhysicalMaterial
                  color="#cfd5dc"
                  transparent
                  opacity={0.45}
                  roughness={0.15}
                  depthWrite={false}
                />
              </mesh>
            )}

            {/* Clip: a wire hook through the slot, a swivel, and the crimp
                that holds the strap */}
            <mesh
              geometry={shape.hook}
              position={[0, shape.slotY - 0.02, 0]}
              rotation={[0, 1.05, 0]}
            >
              <meshStandardMaterial {...metal} />
            </mesh>
            <mesh position={[0, top + 0.155, 0]}>
              <cylinderGeometry args={[0.032, 0.045, 0.09, 20]} />
              <meshStandardMaterial {...metal} />
            </mesh>
            <mesh
              position={[0, top + 0.25, 0]}
              rotation={[0, 0, Math.PI / 2]}
              scale={[1, 1, 0.55]}
            >
              <cylinderGeometry
                args={[0.06, 0.06, badge.lanyard.width + 0.04, 24]}
              />
              <meshStandardMaterial {...metal} />
            </mesh>
          </group>
        </RigidBody>
      </group>

      <mesh geometry={tape} frustumCulled={false}>
        <meshStandardMaterial
          map={lanyard.texture}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
    </>
  );
}

/* ───── Stage ───── */

// Soft studio reflections for the metal and plastic, made in code
function Reflections() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const maker = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const map = maker.fromScene(room, 0.04);
    scene.environment = map.texture;
    scene.environmentIntensity = 0.3;
    return () => {
      scene.environment = null;
      map.dispose();
      room.dispose();
      maker.dispose();
    };
  }, [gl, scene]);
  return null;
}

// Runs once everything above it has loaded
function Ready({ onReady }: { onReady: () => void }) {
  useEffect(onReady, [onReady]);
  return null;
}

// Different lengths, so they don't line up like a shop display
const SEGMENT_LENGTHS = [0.52, 0.64, 0.58, 0.5];

export default function BadgeStage({
  badges,
  still,
  spins,
  onReady
}: {
  badges: EventBadge[];
  still: boolean;
  spins: Record<string, number>;
  onReady: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  // Nothing to draw while it's scrolled out of view
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting)
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={root} className="h-full w-full">
      <Canvas
        flat
        dpr={[1, 2]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
        style={{ touchAction: 'auto' }}
      >
        <ambientLight intensity={1.3} />
        <directionalLight position={[3, 4, 8]} intensity={0.9} />
        <Reflections />
        <Suspense fallback={null}>
          <Physics gravity={[0, -40, 0]} timeStep={1 / 60} interpolate>
            {badges.map((badge, i) => (
              <Badge
                key={badge.id}
                badge={badge}
                x={(i - (badges.length - 1) / 2) * SPACING}
                segment={
                  badges.length > 1
                    ? SEGMENT_LENGTHS[i % SEGMENT_LENGTHS.length]
                    : 0.58
                }
                still={still}
                spin={spins[badge.id] ?? 0}
              />
            ))}
          </Physics>
          <Ready onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}
