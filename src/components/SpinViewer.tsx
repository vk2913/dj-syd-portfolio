import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import * as THREE from 'three';

export interface SpinHotspot {
  id: string;
  label: string;
  description?: string;
  position: [number, number, number];
  normal?: [number, number, number];
  targetAngle?: number;
}

export interface SpinViewerHandle {
  spinTo: (degrees: number) => void;
  play: () => void;
  pause: () => void;
  reset: () => void;
}

interface SpinViewerProps {
  hotspots?: SpinHotspot[];
  start?: number;
  sensitivity?: number;
  inertia?: boolean;
  autoplay?: boolean;
  autoplaySpeed?: number;
  resume?: number;
  tilt?: number;
  accentColor?: string;
  hint?: string;
  onAngle?: (degrees: number) => void;
}

interface ProjectedPin {
  id: string;
  x: number;
  y: number;
  opacity: number;
  visible: boolean;
}

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

function shortestDeltaDeg(fromDeg: number, toDeg: number): number {
  let diff = ((toDeg - fromDeg + 540) % 360) - 180;
  if (diff < -180) diff += 360;
  return diff;
}

function buildFlx4Group(loader: THREE.TextureLoader, accentHex: string): THREE.Group {
  const group = new THREE.Group();

  const topTex = loader.load('./media/flx4/flx4-top.jpg');
  topTex.colorSpace = THREE.SRGBColorSpace;
  topTex.anisotropy = 8;

  const frontTex = loader.load('./media/flx4/flx4-front-panel.jpg');
  frontTex.colorSpace = THREE.SRGBColorSpace;

  const backTex = loader.load('./media/flx4/flx4-back-panel.jpg');
  backTex.colorSpace = THREE.SRGBColorSpace;

  const width = 4.82;
  const height = 0.42;
  const depth = 2.74;

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    roughness: 0.55,
    metalness: 0.25,
  });
  const topMat = new THREE.MeshStandardMaterial({
    map: topTex,
    roughness: 0.42,
    metalness: 0.12,
  });
  const frontMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    roughness: 0.48,
    metalness: 0.18,
  });
  const backMat = new THREE.MeshStandardMaterial({
    map: backTex,
    roughness: 0.48,
    metalness: 0.18,
  });

  // BoxGeometry face order: +x (right), -x (left), +y (top), -y (bottom), +z (front), -z (back)
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), [
    bodyMat,
    bodyMat,
    topMat,
    bodyMat,
    frontMat,
    backMat,
  ]);
  group.add(chassis);

  // Subtle rubber feet
  const footGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.04, 16);
  const footMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.9 });
  [
    [-2.15, -height / 2 - 0.015, -1.15],
    [2.15, -height / 2 - 0.015, -1.15],
    [-2.15, -height / 2 - 0.015, 1.15],
    [2.15, -height / 2 - 0.015, 1.15],
  ].forEach(([x, y, z]) => {
    const foot = new THREE.Mesh(footGeo, footMat);
    foot.position.set(x, y, z);
    group.add(foot);
  });

  // Dual 3D Jog Wheel platters matching flx4-top.jpg coordinates
  const platterMat = new THREE.MeshStandardMaterial({
    color: 0x161618,
    roughness: 0.36,
    metalness: 0.45,
  });
  const platterTopMat = new THREE.MeshStandardMaterial({
    color: 0x202024,
    roughness: 0.32,
    metalness: 0.35,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0x52525b,
    roughness: 0.28,
    metalness: 0.72,
  });

  [-1.63, 1.63].forEach((xPos) => {
    const jogBase = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.71, 0.085, 48), platterMat);
    jogBase.position.set(xPos, height / 2 + 0.04, -0.22);
    group.add(jogBase);

    const jogPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.025, 48), platterTopMat);
    jogPlate.position.set(xPos, height / 2 + 0.085, -0.22);
    group.add(jogPlate);

    const jogRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.014, 12, 36), ringMat);
    jogRing.rotation.x = Math.PI / 2;
    jogRing.position.set(xPos, height / 2 + 0.1, -0.22);
    group.add(jogRing);
  });

  // 3D Mixer EQ / Trim / FX knobs
  const knobGeo = new THREE.CylinderGeometry(0.055, 0.068, 0.11, 20);
  const knobMat = new THREE.MeshStandardMaterial({ color: 0x111114, roughness: 0.35, metalness: 0.3 });
  const knobCapMat = new THREE.MeshStandardMaterial({ color: 0x3f3f46, roughness: 0.25, metalness: 0.6 });

  const knobCoords: [number, number][] = [
    [-0.22, -0.92],
    [0.22, -0.92],
    [-0.22, -0.64],
    [0.22, -0.64],
    [-0.22, -0.36],
    [0.22, -0.36],
    [-0.22, -0.08],
    [0.22, -0.08],
    [-0.22, 0.2],
    [0.22, 0.2],
    [0.58, -0.92], // Master
    [0.58, 0.58], // Beat FX Level
    [-0.58, -0.44], // Mic
  ];

  knobCoords.forEach(([x, z]) => {
    const knob = new THREE.Mesh(knobGeo, knobMat);
    knob.position.set(x, height / 2 + 0.05, z);
    group.add(knob);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.015, 16), knobCapMat);
    cap.position.set(x, height / 2 + 0.108, z);
    group.add(cap);
  });

  // 3D Fader caps (Channel 1, Channel 2, Crossfader, Tempo Left/Right)
  const faderGeo = new THREE.BoxGeometry(0.11, 0.08, 0.065);
  const faderMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.35, metalness: 0.45 });
  [
    [-0.22, 0.72],
    [0.22, 0.72],
    [0, 1.16],
    [-0.98, 0.78],
    [2.24, 0.78],
  ].forEach(([x, z]) => {
    const fader = new THREE.Mesh(faderGeo, faderMat);
    fader.position.set(x, height / 2 + 0.04, z);
    group.add(fader);
  });

  // Glowing accent pad & Cue indicators (matching Pioneer FLX4 amber/orange LEDs)
  const accentLedMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    emissive: accentHex,
    emissiveIntensity: 0.75,
    roughness: 0.25,
  });

  [-1.63, 1.63].forEach((deckX) => {
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 2; row++) {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.018, 0.14), accentLedMat);
        pad.position.set(deckX - 0.31 + col * 0.205, height / 2 + 0.012, 0.76 + row * 0.18);
        group.add(pad);
      }
    }
  });

  return group;
}

export const SpinViewer = forwardRef<SpinViewerHandle, SpinViewerProps>(function SpinViewer(
  {
    hotspots = [],
    start = -28,
    sensitivity = 1,
    inertia = true,
    autoplay = true,
    autoplaySpeed = 16,
    resume = 2600,
    tilt = 22,
    accentColor = '#ff5900',
    hint = 'Drag to spin 360°',
    onAngle,
  },
  ref
) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const modelGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const angleRef = useRef<number>(start);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const lastXRef = useRef<number>(0);
  const lastInteractAtRef = useRef<number>(0);
  const targetAngleRef = useRef<number | null>(null);
  const playingAutoRef = useRef<boolean>(autoplay);

  const [hasDragged, setHasDragged] = useState(false);
  const [activePinId, setActivePinId] = useState<string | null>(hotspots[0]?.id ?? null);
  const [pins, setPins] = useState<ProjectedPin[]>([]);

  useImperativeHandle(ref, () => ({
    spinTo(degrees: number) {
      targetAngleRef.current = degrees;
      velocityRef.current = 0;
      lastInteractAtRef.current = performance.now();
    },
    play() {
      playingAutoRef.current = true;
    },
    pause() {
      playingAutoRef.current = false;
    },
    reset() {
      targetAngleRef.current = start;
      velocityRef.current = 0;
    },
  }));

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    const tiltRad = THREE.MathUtils.degToRad(tilt);
    const dist = width < 520 ? 8.3 : 6.7;
    camera.position.set(0, Math.sin(tiltRad) * dist, Math.cos(tiltRad) * dist);
    camera.lookAt(0, -0.05, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Studio three-point lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff4ea, 2.1);
    keyLight.position.set(3.5, 6.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff771c, 1.5);
    rimLight.position.set(-4.5, 2.5, -4.0);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xd4d4d8, 0.75);
    fillLight.position.set(0, -2.5, 3.5);
    scene.add(fillLight);

    const loader = new THREE.TextureLoader();
    const flx4 = buildFlx4Group(loader, accentColor);
    flx4.rotation.y = THREE.MathUtils.degToRad(angleRef.current);
    scene.add(flx4);
    modelGroupRef.current = flx4;

    // Turntable tick ring beneath the controller
    const ringGroup = new THREE.Group();
    ringGroup.position.y = -0.34;
    const tickCount = 72;
    const tickGeo = new THREE.BoxGeometry(0.015, 0.005, 0.08);
    const tickMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 });
    const majorTickMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });

    for (let i = 0; i < tickCount; i++) {
      const a = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 6 === 0;
      const tick = new THREE.Mesh(tickGeo, isMajor ? majorTickMat : tickMat);
      const r = 2.85;
      tick.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
      tick.rotation.y = a;
      if (isMajor) tick.scale.set(1.4, 1, 1.6);
      ringGroup.add(tick);
    }

    const frontDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 16, 16),
      new THREE.MeshBasicMaterial({ color: accentColor })
    );
    frontDot.position.set(0, 0.01, 2.85);
    ringGroup.add(frontDot);

    flx4.add(ringGroup);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      const d = w < 520 ? 8.3 : 6.7;
      camera.position.set(0, Math.sin(tiltRad) * d, Math.cos(tiltRad) * d);
      camera.lookAt(0, -0.05, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let rafId = 0;
    let prevTime = performance.now();
    const worldVec = new THREE.Vector3();
    const normalVec = new THREE.Vector3();
    const toCamVec = new THREE.Vector3();

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick);
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!draggingRef.current) {
        if (targetAngleRef.current !== null) {
          const delta = shortestDeltaDeg(angleRef.current, targetAngleRef.current);
          if (Math.abs(delta) < 0.35) {
            angleRef.current = targetAngleRef.current;
            targetAngleRef.current = null;
          } else {
            angleRef.current += delta * Math.min(1, dt * 7);
          }
        } else if (inertia && Math.abs(velocityRef.current) > 0.05) {
          angleRef.current += velocityRef.current;
          velocityRef.current *= 0.93;
        } else if (
          playingAutoRef.current &&
          now - lastInteractAtRef.current > resume
        ) {
          angleRef.current += autoplaySpeed * dt;
        }
      }

      flx4.rotation.y = THREE.MathUtils.degToRad(angleRef.current);
      if (onAngle) onAngle(Math.round(normalizeDeg(angleRef.current)));

      renderer.render(scene, camera);

      // Project 3D hotspot notes into container screen coordinates
      if (hotspots.length > 0 && container) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        const nextPins: ProjectedPin[] = hotspots.map((hs) => {
          worldVec.set(hs.position[0], hs.position[1], hs.position[2]);
          flx4.localToWorld(worldVec);

          let opacity = 1;
          if (hs.normal) {
            normalVec.set(hs.normal[0], hs.normal[1], hs.normal[2]).normalize();
            normalVec.applyQuaternion(flx4.quaternion);
            toCamVec.copy(camera.position).sub(worldVec).normalize();
            const facing = normalVec.dot(toCamVec);
            opacity = THREE.MathUtils.clamp((facing + 0.15) / 0.55, 0.12, 1);
          }

          worldVec.project(camera);
          const x = (worldVec.x * 0.5 + 0.5) * w;
          const y = (-worldVec.y * 0.5 + 0.5) * h;

          return {
            id: hs.id,
            x,
            y,
            opacity,
            visible: worldVec.z < 1,
          };
        });
        setPins(nextPins);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [accentColor, autoplaySpeed, hotspots, inertia, onAngle, resume, tilt]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    draggingRef.current = true;
    targetAngleRef.current = null;
    lastXRef.current = e.clientX;
    velocityRef.current = 0;
    lastInteractAtRef.current = performance.now();
    if (!hasDragged) setHasDragged(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const containerW = stageRef.current?.clientWidth || 640;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    const degDelta = (dx / containerW) * 360 * sensitivity;
    angleRef.current += degDelta;
    velocityRef.current = degDelta;
    lastInteractAtRef.current = performance.now();
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
    lastInteractAtRef.current = performance.now();
  };

  const activeHotspot = hotspots.find((h) => h.id === activePinId) || null;

  const focusHotspot = (hs: SpinHotspot) => {
    setActivePinId(hs.id);
    setHasDragged(true);
    if (typeof hs.targetAngle === 'number') {
      targetAngleRef.current = hs.targetAngle;
      velocityRef.current = 0;
      lastInteractAtRef.current = performance.now();
    }
  };

  return (
    <div className="spin-viewer-root">
      <div
        ref={stageRef}
        className="spin-viewer-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Interactive 3D Pioneer DDJ-FLX4 controller viewer"
      >
        <div className="spin-viewer-glow" aria-hidden="true" />

        {hint && !hasDragged && <div className="spin-viewer-hint">{hint}</div>}

        {/* 3D Pinned Hotspot Notes */}
        {pins.map((pin, idx) => {
          const hs = hotspots[idx];
          if (!hs || !pin.visible) return null;
          const isSelected = activePinId === hs.id;
          return (
            <button
              key={hs.id}
              type="button"
              className={`spin-pin ${isSelected ? 'spin-pin--active' : ''}`}
              style={{
                left: `${pin.x}px`,
                top: `${pin.y}px`,
                opacity: pin.opacity,
              }}
              onClick={() => focusHotspot(hs)}
              aria-label={hs.label}
            >
              <span className="spin-pin-dot" />
              <span className="spin-pin-label">{hs.label}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Note Card + Mobile-Friendly Feature Pills */}
      {activeHotspot && (
        <div className="spin-note-bar">
          <div className="spin-note-copy">
            <strong>{activeHotspot.label}</strong>
            {activeHotspot.description && <span>{activeHotspot.description}</span>}
          </div>

          <div className="spin-note-pills">
            {hotspots.map((hs) => (
              <button
                key={hs.id}
                type="button"
                className={`spin-pill ${activePinId === hs.id ? 'spin-pill--active' : ''}`}
                onClick={() => focusHotspot(hs)}
              >
                {hs.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
