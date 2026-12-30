import { useEffect, useRef, useState } from 'react';
import { ANATOMY_REGIONS } from '../data/anatomyData';

// 832x1248 = exact 2:3 aspect ratio for /assets/anatomy-hologram.jpg
const PLANE_W = 2.26;
const PLANE_H = 3.39;

const JOINT_UV = {
  'head-neck': { u: 0.50, v: 0.20 },
  shoulder: { u: 0.355, v: 0.255 },
  'upper-back': { u: 0.50, v: 0.295 },
  elbow: { u: 0.675, v: 0.405 },
  'lower-back': { u: 0.50, v: 0.43 },
  hip: { u: 0.40, v: 0.52 },
  'wrist-hand': { u: 0.725, v: 0.525 },
  thigh: { u: 0.41, v: 0.615 },
  knee: { u: 0.415, v: 0.715 },
  'ankle-foot': { u: 0.585, v: 0.90 },
};

const REGION_PRESETS = {
  'head-neck': { cam: [-0.34, 1.02, 2.08], look: [-0.14, 1.00, 0], mobileX: 0.0, rotY: 0.08, rotX: 0.02, opacity: 1.0 },
  shoulder: { cam: [-0.42, 0.83, 2.12], look: [-0.24, 0.81, 0], mobileX: -0.18, rotY: -0.09, rotX: 0.02, opacity: 1.0 },
  'upper-back': { cam: [-0.34, 0.69, 2.10], look: [-0.14, 0.67, 0], mobileX: 0.0, rotY: 0.06, rotX: 0.01, opacity: 1.0 },
  elbow: { cam: [-0.08, 0.32, 2.08], look: [0.16, 0.30, 0], mobileX: 0.22, rotY: -0.10, rotX: 0.01, opacity: 1.0 },
  'lower-back': { cam: [-0.32, 0.24, 2.02], look: [-0.14, 0.22, 0], mobileX: 0.0, rotY: -0.07, rotX: 0.01, opacity: 1.0 },
  hip: { cam: [-0.38, -0.07, 2.10], look: [-0.18, -0.07, 0], mobileX: -0.12, rotY: 0.08, rotX: 0.01, opacity: 1.0 },
  'wrist-hand': { cam: [-0.04, -0.09, 2.05], look: [0.20, -0.09, 0], mobileX: 0.26, rotY: 0.08, rotX: 0.01, opacity: 1.0 },
  thigh: { cam: [-0.36, -0.39, 2.08], look: [-0.16, -0.39, 0], mobileX: -0.10, rotY: -0.07, rotX: 0.01, opacity: 1.0 },
  knee: { cam: [-0.36, -0.73, 2.08], look: [-0.16, -0.73, 0], mobileX: -0.10, rotY: 0.07, rotX: 0.01, opacity: 1.0 },
  'ankle-foot': { cam: [-0.28, -1.28, 2.24], look: [-0.06, -1.30, 0], mobileX: 0.10, rotY: -0.06, rotX: 0.02, opacity: 1.0 },
};

const CHAPTER_PRESETS = {
  hero: { cam: [-0.56, -0.02, 5.05], look: [-0.52, -0.02, 0], mobileX: 0.0, rotY: -0.04, rotX: 0.01, opacity: 1.0 },
  cervical: REGION_PRESETS['head-neck'],
  shoulder: REGION_PRESETS.shoulder,
  elbow: REGION_PRESETS.elbow,
  hand: REGION_PRESETS['wrist-hand'],
  thoracic: REGION_PRESETS['upper-back'],
  lumbar: REGION_PRESETS['lower-back'],
  hip: REGION_PRESETS.hip,
  thigh: REGION_PRESETS.thigh,
  knee: REGION_PRESETS.knee,
  'lower-limb': REGION_PRESETS['ankle-foot'],
  explorer: { cam: [-0.56, -0.02, 4.95], look: [-0.52, -0.02, 0], mobileX: 0.0, rotY: 0.03, rotX: 0.0, opacity: 1.0 },
  ambient: { cam: [0, 0.06, 5.2], look: [0, 0.02, 0], mobileX: 0.0, rotY: 0.0, rotX: 0.02, opacity: 0.22 },
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Full-viewport Three.js WebGL stage rendering the translucent frosted teal
 * hologram anatomy figure over Soft Mint (#EAF5F1), with concentric radar
 * rings (#14B8A6 idle / #EA580C active reticle + crosshair ticks & callout).
 */
export default function Anatomy3DCanvas({
  selectedRegionId,
  activeChapter = 'home',
  onSelectRegion,
  onJointClick,
}) {
  const mountRef = useRef(null);
  const calloutRef = useRef(null);
  const selectedRef = useRef(selectedRegionId);
  const chapterRef = useRef(activeChapter);
  const manualFocusUntilRef = useRef(0);
  const onSelectRef = useRef(onSelectRegion);
  const onJointClickRef = useRef(onJointClick);

  const [webglError, setWebglError] = useState(false);
  const [hoveredRegion, setHoveredRegion] = useState(null);

  selectedRef.current = selectedRegionId;
  chapterRef.current = activeChapter;
  onSelectRef.current = onSelectRegion;
  onJointClickRef.current = onJointClick;

  const activeRegion = ANATOMY_REGIONS[selectedRegionId] || ANATOMY_REGIONS['lower-back'];

  useEffect(() => {
    let disposed = false;
    let animationFrameId = 0;
    let renderer = null;
    let cleanupListeners = null;

    async function initScene() {
      const container = mountRef.current;
      if (!container) return;

      let THREE;
      try {
        THREE = await import('three');
      } catch {
        if (!disposed) setWebglError(true);
        return;
      }

      if (disposed) return;

      try {
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || Math.max(400, window.innerHeight - 114);

        renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        container.innerHTML = '';
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
        camera.position.set(-0.72, -0.02, 4.95);

        // Subtle drifting clinical dust particles
        const particleCount = 65;
        const particlePositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
          particlePositions[i * 3] = (Math.random() - 0.5) * 8;
          particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 6;
          particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3.5 - 0.9;
        }
        const particleGeo = new THREE.BufferGeometry();
        particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
        const particleMat = new THREE.PointsMaterial({
          color: 0x14b8a6,
          size: 0.024,
          transparent: true,
          opacity: 0.28,
        });
        const particles = new THREE.Points(particleGeo, particleMat);
        scene.add(particles);

        const stageRoot = new THREE.Group();
        scene.add(stageRoot);

        function createScanBeamTexture() {
          const canvas = document.createElement('canvas');
          canvas.width = 256;
          canvas.height = 64;
          const ctx = canvas.getContext('2d');
          const g = ctx.createLinearGradient(0, 0, 0, 64);
          g.addColorStop(0, 'rgba(20, 184, 166, 0)');
          g.addColorStop(0.45, 'rgba(20, 184, 166, 0.32)');
          g.addColorStop(0.5, 'rgba(234, 88, 12, 0.55)');
          g.addColorStop(0.55, 'rgba(20, 184, 166, 0.32)');
          g.addColorStop(1, 'rgba(20, 184, 166, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 256, 64);
          return new THREE.CanvasTexture(canvas);
        }

        function createGlowTexture() {
          const canvas = document.createElement('canvas');
          canvas.width = 256;
          canvas.height = 256;
          const ctx = canvas.getContext('2d');
          const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 124);
          g.addColorStop(0, 'rgba(234, 88, 12, 0.85)');
          g.addColorStop(0.4, 'rgba(249, 115, 22, 0.32)');
          g.addColorStop(0.75, 'rgba(20, 184, 166, 0.14)');
          g.addColorStop(1, 'rgba(234, 88, 12, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 256, 256);
          return new THREE.CanvasTexture(canvas);
        }

        function createCutoutBodyTexture(img) {
          const canvas = document.createElement('canvas');
          const w = img.naturalWidth || img.width;
          const h = img.naturalHeight || img.height;
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          const imgData = ctx.getImageData(0, 0, w, h);
          const data = imgData.data;
          const visited = new Uint8Array(w * h);
          const queue = new Int32Array(w * h);
          let head = 0;
          let tail = 0;

          const isNearWhite = (idx) => {
            const o = idx * 4;
            return data[o] > 236 && data[o + 1] > 236 && data[o + 2] > 236;
          };

          for (let x = 0; x < w; x++) {
            const top = x;
            const bot = (h - 1) * w + x;
            if (!visited[top] && isNearWhite(top)) { visited[top] = 1; queue[tail++] = top; }
            if (!visited[bot] && isNearWhite(bot)) { visited[bot] = 1; queue[tail++] = bot; }
          }
          for (let y = 0; y < h; y++) {
            const left = y * w;
            const right = y * w + (w - 1);
            if (!visited[left] && isNearWhite(left)) { visited[left] = 1; queue[tail++] = left; }
            if (!visited[right] && isNearWhite(right)) { visited[right] = 1; queue[tail++] = right; }
          }

          while (head < tail) {
            const idx = queue[head++];
            data[idx * 4 + 3] = 0;

            const x = idx % w;
            const y = (idx - x) / w;

            const neighbors = [
              x > 0 ? idx - 1 : -1,
              x + 1 < w ? idx + 1 : -1,
              y > 0 ? idx - w : -1,
              y + 1 < h ? idx + w : -1,
            ];
            for (let k = 0; k < 4; k++) {
              const n = neighbors[k];
              if (n >= 0 && !visited[n]) {
                if (isNearWhite(n)) {
                  visited[n] = 1;
                  queue[tail++] = n;
                } else {
                  data[n * 4 + 3] = Math.min(data[n * 4 + 3], 155);
                }
              }
            }
          }

          ctx.putImageData(imgData, 0, 0);
          const tex = new THREE.CanvasTexture(canvas);
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.minFilter = THREE.LinearFilter;
          return tex;
        }

        const bodyMaterial = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 1,
          depthWrite: false,
        });

        const bodyImg = new Image();
        bodyImg.crossOrigin = 'anonymous';
        bodyImg.onload = () => {
          if (disposed) return;
          bodyMaterial.map = createCutoutBodyTexture(bodyImg);
          bodyMaterial.needsUpdate = true;
        };
        bodyImg.src = '/assets/anatomy-hologram.jpg';

        const bodyPlane = new THREE.Mesh(
          new THREE.PlaneGeometry(PLANE_W, PLANE_H),
          bodyMaterial
        );
        stageRoot.add(bodyPlane);

        // Subtle animated vertical clinical scan beam across the hologram
        const scanBeamMat = new THREE.MeshBasicMaterial({
          map: createScanBeamTexture(),
          transparent: true,
          opacity: 0.72,
          blending: THREE.NormalBlending,
          depthWrite: false,
        });
        const scanBeamMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(PLANE_W * 0.78, 0.24),
          scanBeamMat
        );
        scanBeamMesh.position.z = 0.02;
        stageRoot.add(scanBeamMesh);

        // Subtle rotating 3D orbital halo ring behind active figure
        const orbitalHaloMat = new THREE.MeshBasicMaterial({
          color: 0x14b8a6,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const orbitalHalo = new THREE.Mesh(
          new THREE.RingGeometry(0.84, 0.865, 72),
          orbitalHaloMat
        );
        orbitalHalo.position.set(0, 0.04, -0.18);
        orbitalHalo.rotation.x = Math.PI * 0.36;
        stageRoot.add(orbitalHalo);

        const glowMat = new THREE.MeshBasicMaterial({
          map: createGlowTexture(),
          transparent: true,
          opacity: 0.85,
          blending: THREE.NormalBlending,
          depthWrite: false,
        });
        const activeGlowMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), glowMat);
        activeGlowMesh.position.z = 0.03;
        stageRoot.add(activeGlowMesh);

        const pickableMeshes = [];
        const hotspotMarkers = {};

        Object.entries(JOINT_UV).forEach(([regionId, uv]) => {
          const x = (uv.u - 0.5) * PLANE_W;
          const y = (0.5 - uv.v) * PLANE_H;

          const group = new THREE.Group();
          group.position.set(x, y, 0.06);

          // Invisible generous hit-sphere for easy desktop click & mobile tap
          const hitSphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.155, 12, 12),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
          );
          hitSphere.position.z = 0.04;
          hitSphere.userData.regionId = regionId;
          pickableMeshes.push(hitSphere);
          group.add(hitSphere);

          // 1. Center Core Dot
          const dotMat = new THREE.MeshBasicMaterial({
            color: 0x14b8a6,
            transparent: true,
            opacity: 0.96,
            depthWrite: false,
          });
          const dot = new THREE.Mesh(new THREE.CircleGeometry(0.025, 28), dotMat);
          group.add(dot);

          // 2. Inner Concentric Ring
          const innerRingMat = new THREE.MeshBasicMaterial({
            color: 0x14b8a6,
            transparent: true,
            opacity: 0.85,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.042, 0.051, 36), innerRingMat);
          group.add(innerRing);

          // 3. Outer Radar Pulse Ring
          const pulseRingMat = new THREE.MeshBasicMaterial({
            color: 0x14b8a6,
            transparent: true,
            opacity: 0.55,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const pulseRing = new THREE.Mesh(new THREE.RingGeometry(0.068, 0.077, 40), pulseRingMat);
          group.add(pulseRing);

          // 4. Active Target Reticle Halo + 4 Crosshair Ticks (visible when active)
          const reticleGroup = new THREE.Group();
          const outerReticleMat = new THREE.MeshBasicMaterial({
            color: 0xea580c,
            transparent: true,
            opacity: 0.92,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const outerReticle = new THREE.Mesh(new THREE.RingGeometry(0.092, 0.101, 44), outerReticleMat);
          reticleGroup.add(outerReticle);

          const tickMat = new THREE.MeshBasicMaterial({
            color: 0xea580c,
            transparent: true,
            opacity: 0.95,
            side: THREE.DoubleSide,
            depthWrite: false,
          });
          const tickHGeo = new THREE.PlaneGeometry(0.036, 0.008);
          const tickVGeo = new THREE.PlaneGeometry(0.008, 0.036);
          const tickL = new THREE.Mesh(tickHGeo, tickMat);
          tickL.position.x = -0.125;
          const tickR = new THREE.Mesh(tickHGeo, tickMat);
          tickR.position.x = 0.125;
          const tickT = new THREE.Mesh(tickVGeo, tickMat);
          tickT.position.y = 0.125;
          const tickB = new THREE.Mesh(tickVGeo, tickMat);
          tickB.position.y = -0.125;
          reticleGroup.add(tickL, tickR, tickT, tickB);

          group.add(reticleGroup);

          stageRoot.add(group);
          hotspotMarkers[regionId] = {
            group,
            dot,
            dotMat,
            innerRing,
            innerRingMat,
            pulseRing,
            pulseRingMat,
            reticleGroup,
            outerReticleMat,
            tickMat,
            x,
            y,
          };
        });

        function sampleActivePose() {
          const ch = chapterRef.current;
          if (ch === 'home-services-gateway') return CHAPTER_PRESETS.ambient;
          if (Date.now() < manualFocusUntilRef.current) {
            return REGION_PRESETS[selectedRef.current] || CHAPTER_PRESETS.hero;
          }
          if (ch === 'home' || ch === 'explorer') {
            return ch === 'explorer' ? CHAPTER_PRESETS.explorer : CHAPTER_PRESETS.hero;
          }
          // Focus directly on whichever joint is selected or currently scrolled into view
          return REGION_PRESETS[selectedRef.current] || CHAPTER_PRESETS[ch] || CHAPTER_PRESETS.hero;
        }

        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2();
        const prefersReducedMotion =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let isDragging = false;
        let dragMoved = false;
        let lastX = 0;
        let lastY = 0;
        let dragRotY = 0;
        let dragRotX = 0;

        function getNormalizedPointer(clientX, clientY) {
          const rect = renderer.domElement.getBoundingClientRect();
          pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        }

        function onPointerDown(e) {
          if (e.target !== renderer.domElement) return;
          isDragging = true;
          dragMoved = false;
          lastX = e.clientX;
          lastY = e.clientY;
        }

        function onPointerMove(e) {
          if (isDragging) {
            const dx = e.clientX - lastX;
            const dy = e.clientY - lastY;
            if (Math.abs(dx) > 8 || Math.abs(dy) > 8) dragMoved = true;
            if (dragMoved) {
              dragRotY = Math.max(-0.34, Math.min(0.34, dragRotY + dx * 0.0045));
              dragRotX = Math.max(-0.14, Math.min(0.14, dragRotX + dy * 0.003));
            }
            lastX = e.clientX;
            lastY = e.clientY;
            return;
          }

          if (e.target !== renderer.domElement) {
            setHoveredRegion(null);
            return;
          }

          getNormalizedPointer(e.clientX, e.clientY);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(pickableMeshes, false);
          if (hits.length > 0 && hits[0].object.userData.regionId) {
            renderer.domElement.style.cursor = 'pointer';
            setHoveredRegion(hits[0].object.userData.regionId);
          } else {
            renderer.domElement.style.cursor = 'grab';
            setHoveredRegion(null);
          }
        }

        function onPointerUp(e) {
          if (!isDragging) return;
          isDragging = false;
          if (!dragMoved) {
            getNormalizedPointer(e.clientX, e.clientY);
            raycaster.setFromCamera(pointer, camera);
            const hits = raycaster.intersectObjects(pickableMeshes, false);
            if (hits.length > 0 && hits[0].object.userData.regionId) {
              const hitId = hits[0].object.userData.regionId;
              manualFocusUntilRef.current = Date.now() + 5000;
              onSelectRef.current(hitId);
              if (onJointClickRef.current) onJointClickRef.current(hitId);
            }
          }
        }

        function onResize() {
          if (!renderer || !container) return;
          const w = container.clientWidth || window.innerWidth;
          const h = container.clientHeight || Math.max(400, window.innerHeight - 114);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }

        renderer.domElement.style.cursor = 'grab';
        window.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('resize', onResize);

        cleanupListeners = () => {
          window.removeEventListener('pointerdown', onPointerDown);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          window.removeEventListener('resize', onResize);
        };

        const clock = new THREE.Clock();
        const camLookCurrent = new THREE.Vector3(-0.66, -0.02, 0);
        const projectedVec = new THREE.Vector3();
        let currentRotY = -0.04;
        let currentRotX = 0.01;
        let currentOpacity = 1.0;

        function animate() {
          if (disposed) return;
          animationFrameId = requestAnimationFrame(animate);

          const dt = Math.min(0.05, clock.getDelta());
          const t = clock.elapsedTime;
          const pose = sampleActivePose();
          const isMobile = window.innerWidth < 960;

          const damp = prefersReducedMotion ? 1 : 1 - Math.exp(-7.5 * dt);
          const rotDamp = prefersReducedMotion ? 1 : 1 - Math.exp(-8.5 * dt);

          const mobileX = pose.mobileX || 0;
          const camTargetX = isMobile ? mobileX : pose.cam[0];
          const lookTargetX = isMobile ? mobileX : pose.look[0];
          const camTargetZ = isMobile
            ? pose.cam[2] + (pose.cam[2] > 4 ? 0.45 : 0.28)
            : pose.cam[2];

          camera.position.x = lerp(camera.position.x, camTargetX, damp);
          camera.position.y = lerp(camera.position.y, pose.cam[1], damp);
          camera.position.z = lerp(camera.position.z, camTargetZ, damp);

          camLookCurrent.x = lerp(camLookCurrent.x, lookTargetX, damp);
          camLookCurrent.y = lerp(camLookCurrent.y, pose.look[1], damp);
          camLookCurrent.z = lerp(camLookCurrent.z, pose.look[2], damp);
          camera.lookAt(camLookCurrent);

          const activeId = selectedRef.current;
          const activeMarker = hotspotMarkers[activeId];

          const idleSway = prefersReducedMotion || isDragging
            ? 0
            : Math.sin(t * 0.65) * (isMobile ? 0.08 : 0.036);
          const targetFocusYaw = activeMarker ? -activeMarker.x * 0.14 : 0;
          const microFloat = prefersReducedMotion ? 0 : Math.sin(t * 1.25) * 0.015;
          currentRotY = lerp(currentRotY, pose.rotY + dragRotY + idleSway + targetFocusYaw, rotDamp);
          currentRotX = lerp(currentRotX, pose.rotX + dragRotX, rotDamp);

          stageRoot.rotation.y = currentRotY;
          stageRoot.rotation.x = currentRotX;
          stageRoot.position.y = microFloat;

          currentOpacity = lerp(currentOpacity, pose.opacity, damp);
          bodyMaterial.opacity = currentOpacity;

          // Sweep holographic scan beam head-to-toe continuously; show orbital halo cleanly in Hero/Explorer
          const isOverview = chapterRef.current === 'home' || chapterRef.current === 'explorer';
          if (!prefersReducedMotion) {
            scanBeamMesh.position.y = Math.sin(t * 0.85) * 1.48;
            scanBeamMat.opacity = 0.62 * currentOpacity;
            orbitalHalo.rotation.z = t * 0.18;
            orbitalHaloMat.opacity = (isOverview ? 0.24 : 0) * currentOpacity;
          } else {
            scanBeamMat.opacity = 0;
            orbitalHaloMat.opacity = 0;
          }

          if (activeMarker) {
            const glowDamp = 1 - Math.exp(-12 * dt);
            activeGlowMesh.position.x = lerp(activeGlowMesh.position.x, activeMarker.x, glowDamp);
            activeGlowMesh.position.y = lerp(activeGlowMesh.position.y, activeMarker.y, glowDamp);
            const glowScale = prefersReducedMotion ? 1 : 1 + Math.sin(t * 2.8) * 0.14;
            activeGlowMesh.scale.set(glowScale, glowScale, 1);
            glowMat.opacity = 0.88 * currentOpacity;
          }

          if (!prefersReducedMotion) {
            particles.rotation.y = t * 0.025;
          }

          Object.entries(hotspotMarkers).forEach(([id, marker], idx) => {
            const isActive = id === activeId;
            marker.dotMat.color.setHex(isActive ? 0xffedd5 : 0x14b8a6);
            marker.dotMat.opacity = 0.98 * currentOpacity;
            marker.dot.scale.setScalar(isActive ? 1.32 : 0.92);

            marker.innerRingMat.color.setHex(isActive ? 0xea580c : 0x14b8a6);
            marker.innerRingMat.opacity = (isActive ? 0.96 : 0.78) * currentOpacity;
            marker.innerRing.scale.setScalar(isActive ? 1.18 : 0.95);

            // Smooth expanding radar ring cycle
            const phase = ((t * (isActive ? 0.85 : 0.55)) + idx * 0.17) % 1;
            const pulseScale = prefersReducedMotion ? 1 : (isActive ? 0.92 + phase * 0.55 : 0.82 + phase * 0.4);
            const pulseAlpha = prefersReducedMotion ? 0.6 : (1 - phase) * (isActive ? 0.82 : 0.55);
            marker.pulseRingMat.color.setHex(isActive ? 0xea580c : 0x14b8a6);
            marker.pulseRingMat.opacity = pulseAlpha * currentOpacity;
            marker.pulseRing.scale.set(pulseScale, pulseScale, 1);

            marker.reticleGroup.visible = isActive && currentOpacity > 0.3;
            if (marker.reticleGroup.visible) {
              marker.outerReticleMat.opacity = 0.9 * currentOpacity;
              marker.tickMat.opacity = 0.95 * currentOpacity;
              marker.reticleGroup.rotation.z = prefersReducedMotion ? 0 : Math.sin(t * 0.9) * 0.08;
            }
          });

          // Project active joint to screen coordinates for clinical telemetry callout
          if (calloutRef.current && activeMarker && currentOpacity > 0.45 && !isMobile) {
            activeMarker.group.getWorldPosition(projectedVec);
            projectedVec.project(camera);
            const stageRect = container.getBoundingClientRect();
            const px = (projectedVec.x * 0.5 + 0.5) * stageRect.width;
            const py = (-projectedVec.y * 0.5 + 0.5) * stageRect.height;
            calloutRef.current.style.opacity = '1';
            calloutRef.current.style.transform = `translate3d(${Math.round(px)}px, ${Math.round(py)}px, 0)`;
          } else if (calloutRef.current) {
            calloutRef.current.style.opacity = '0';
          }

          renderer.render(scene, camera);
        }

        animate();
      } catch {
        if (!disposed) setWebglError(true);
      }
    }

    initScene();

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrameId);
      if (cleanupListeners) cleanupListeners();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  if (webglError) {
    return (
      <div className="webgl-fixed-stage webgl-fallback" aria-hidden="true">
        <img
          src="/assets/anatomy-hologram.jpg"
          alt=""
          className="webgl-fallback-img"
          style={{ mixBlendMode: 'multiply' }}
        />
      </div>
    );
  }

  return (
    <div className="webgl-fixed-stage">
      <div
        ref={mountRef}
        className="webgl-fullscreen-mount"
        role="img"
        aria-label="Full-page interactive 3D translucent hologram human body joint guide"
      />

      {/* Clinical Telemetry Callout anchored to active 3D joint */}
      <div ref={calloutRef} className="telemetry-callout" aria-hidden="true">
        <svg className="telemetry-line" width="66" height="34" viewBox="0 0 66 34" fill="none">
          <polyline
            points="0,30 28,6 66,6"
            stroke="#EA580C"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          <circle cx="64" cy="6" r="2.5" fill="#EA580C" />
        </svg>
        <div className="telemetry-badge">
          <span className="telemetry-code">{activeRegion.code}</span>
          <strong className="telemetry-name">{activeRegion.name}</strong>
        </div>
      </div>

      {/* Mobile Compact Active Joint Pill (replaces desktop callout on <960px) */}
      <div className="mobile-joint-pill" aria-hidden="true">
        <span className="mobile-joint-dot" />
        <span className="mobile-joint-code">{activeRegion.code}</span>
        <strong>{activeRegion.name}</strong>
        <span className="mobile-joint-hint">• Tap joint</span>
      </div>

      {hoveredRegion && (
        <div className="webgl-floating-tag hotspot-label-tag" aria-hidden="true">
          {ANATOMY_REGIONS[hoveredRegion]?.name} — click to inspect
        </div>
      )}
    </div>
  );
}
