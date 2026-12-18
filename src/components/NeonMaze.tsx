import React from 'react';
import THREE from '../utils/threeRuntime';

type Stop = {
  id: string;
  title: string;
  type: 'ROLE' | 'PROJECT';
  company: string;
  date: string;
  summary: string;
  skills: string;
  position: [number, number, number];
};

const STOPS: Stop[] = [
  { id: 'startin', title: 'Java Developer · Intern & OJT', type: 'ROLE', company: 'Startin Point / Global Wave', date: 'Jul 2022 — Dec 2023', summary: 'Started building web applications with Spring Framework and Thymeleaf, then completed on-the-job training in Spring Boot.', skills: 'Spring · Spring Boot · Thymeleaf', position: [-7, 0, 0] },
  { id: 'loyalty', title: 'Loyalty & Rewards', type: 'PROJECT', company: 'Capital Diamond Star Group', date: '2023 — 2025', summary: 'Built and integrated rewards APIs across G&G, Capital, and Panamax. Partnered with QA, product, and finance to resolve data discrepancies.', skills: 'Java · REST APIs · Integrations', position: [-4.8, 0, -1.2] },
  { id: 'egov', title: 'Edible Oil E-Governance', type: 'PROJECT', company: 'Capital Diamond Star Group', date: '2023 — 2025', summary: 'Designed quota tracking, standardized data across platforms, and integrated Taw Win Akariz, CTZ Pay, and Panamax.', skills: 'Java · Data consistency · APIs', position: [-2.6, 0, 1.1] },
  { id: 'merchant', title: 'Merchant Portal', type: 'PROJECT', company: 'Capital Diamond Star Group', date: '2023 — 2025', summary: 'Developed backend services for a merchant-facing portal using Java, Spring Boot, and Redis. Mentored interns and trainees.', skills: 'Spring Boot · Redis · Backend', position: [-.4, 0, -1.1] },
  { id: 'capital', title: 'Junior Java Engineer', type: 'ROLE', company: 'Capital Diamond Star Group', date: 'Dec 2023 — Sep 2025', summary: 'Delivered loyalty and rewards APIs, a quota-tracking platform, and merchant systems while working with cross-functional teams.', skills: 'Java · Spring Boot · Redis · SQL/NoSQL', position: [1.8, 0, 1.1] },
  { id: 'agency', title: 'Agency Banking', type: 'PROJECT', company: 'KBZ Bank', date: '2025 — Present', summary: 'Integrated core banking services with a focus on reliable transaction handling. Addressed concurrency challenges and throughput bottlenecks.', skills: 'Java · Integrations · Concurrency', position: [4, 0, -1.1] },
  { id: 'disputes', title: 'Dispute & Chargeback', type: 'PROJECT', company: 'KBZ Bank', date: '2025 — Present', summary: 'Delivered centralized case management with document workflows, case escalation, notifications, reporting, and enterprise integrations.', skills: 'Java · Workflow automation · APIs', position: [6.1, 0, 1.1] },
  { id: 'kbz', title: 'Java Backend Engineer', type: 'ROLE', company: 'KBZ Bank', date: 'Sep 2025 — Present', summary: 'Building banking services with an emphasis on reliability, transaction integrity, performance, and maintainable backend systems.', skills: 'Java · Spring Boot · REST · Redis', position: [8.3, 0, 0] },
];

export const NeonMaze: React.FC<{ onExit: () => void }> = ({ onExit }) => {
  const mountRef = React.useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = React.useState(STOPS[0].id);
  const selected = STOPS.find((stop) => stop.id === selectedId) || STOPS[0];
  const selectedRef = React.useRef(selectedId);
  const driveKeys = React.useRef(new Set<string>());
  const [graphicsError, setGraphicsError] = React.useState('');

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onExit();
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', 'shift'].includes(key)) {
        event.preventDefault();
        driveKeys.current.add(key);
      }
    };
    const onKeyUp = (event: KeyboardEvent) => driveKeys.current.delete(event.key.toLowerCase());
    const onBlur = () => driveKeys.current.clear();
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [onExit]);

  const pressControl = (key: string) => driveKeys.current.add(key);
  const releaseControl = (key: string) => driveKeys.current.delete(key);
  const selectNext = (offset: number) => {
    const index = STOPS.findIndex((stop) => stop.id === selectedRef.current);
    const next = STOPS[(index + offset + STOPS.length) % STOPS.length];
    selectedRef.current = next.id;
    setSelectedId(next.id);
  };

  React.useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let renderer: any;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
    } catch {
      setGraphicsError('3D graphics are unavailable in this browser. Try enabling hardware acceleration.');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#a9ddf5');
    scene.fog = new THREE.Fog('#a9ddf5', 20, 48);
    const camera = new THREE.PerspectiveCamera(44, mount.clientWidth / mount.clientHeight, .1, 100);
    const target = new THREE.Vector3(.5, 0, 0);
    const focusTarget = new THREE.Vector3(...STOPS[0].position);
    let angle = .18;
    let zoom = 1;
    let carYaw = -Math.PI / 2;
    let carSpeed = 0;
    const updateCamera = () => {
      camera.position.set(target.x + Math.sin(angle + carYaw) * 7.5 * zoom, 4.3 * zoom, target.z + Math.cos(angle + carYaw) * 9.5 * zoom);
      camera.lookAt(target);
    };
    updateCamera();
    scene.add(new THREE.HemisphereLight('#f1fbff', '#59734d', 2.1));
    const key = new THREE.DirectionalLight('#fff1c8', 3.1);
    key.position.set(-5, 10, 6);
    scene.add(key);
    const ambientMint = new THREE.PointLight('#42ffd2', 10, 22);
    ambientMint.position.set(8, 3, 0);
    scene.add(ambientMint);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 20), new THREE.MeshStandardMaterial({ color: '#79ba68', roughness: 1, metalness: 0 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(.5, -.28, 0);
    scene.add(floor);
    // Low-poly trees and boulders make the timeline feel like a tiny driving diorama.
    const scenery = new THREE.Group();
    const trunkMaterial = new THREE.MeshStandardMaterial({ color: '#78533d', flatShading: true });
    const leafMaterials = ['#3c9c65', '#58ad68', '#83c96f'].map((color) => new THREE.MeshStandardMaterial({ color, flatShading: true }));
    const rockMaterial = new THREE.MeshStandardMaterial({ color: '#8997a4', flatShading: true, roughness: 1 });
    for (let i = 0; i < 38; i++) {
      const x = -10 + (i * 5.7) % 21;
      const z = (i % 2 ? -1 : 1) * (3.1 + (i * 1.37) % 4.8);
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.12, .2, .8, 5), trunkMaterial);
      trunk.position.y = .35;
      tree.add(trunk);
      const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(.65 + (i % 3) * .12, 0), leafMaterials[i % leafMaterials.length]);
      crown.position.y = 1.1;
      tree.add(crown);
      tree.position.set(x, -.25, z);
      scenery.add(tree);
      if (i % 2 === 0) {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(.35 + (i % 4) * .08, 0), rockMaterial);
        rock.position.set(x + (i % 3) * .5, -.05, z * .82);
        scenery.add(rock);
      }
    }
    scene.add(scenery);

    // A broad, drivable ribbon winds through each career chapter.
    const routePoints = STOPS.map((stop) => new THREE.Vector3(stop.position[0], -.12, stop.position[2]));
    const routeCurve = new THREE.CatmullRomCurve3(routePoints);
    const roadPoints = routeCurve.getPoints(220);
    const roadVertices: number[] = [];
    const roadIndices: number[] = [];
    roadPoints.forEach((point: any, index: number) => {
      const tangent = routeCurve.getTangentAt(index / (roadPoints.length - 1));
      const side = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize().multiplyScalar(.48);
      roadVertices.push(point.x + side.x, -.19, point.z + side.z, point.x - side.x, -.19, point.z - side.z);
      if (index < roadPoints.length - 1) {
        const base = index * 2;
        roadIndices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
      }
    });
    const roadGeometry = new THREE.BufferGeometry();
    roadGeometry.setAttribute('position', new THREE.Float32BufferAttribute(roadVertices, 3));
    roadGeometry.setIndex(roadIndices);
    roadGeometry.computeVertexNormals();
    const road = new THREE.Mesh(roadGeometry, new THREE.MeshStandardMaterial({ color: '#171b31', emissive: '#17133a', emissiveIntensity: .8, roughness: .5, metalness: .25, side: THREE.DoubleSide }));
    scene.add(road);
    const route = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 220, .035, 6, false), new THREE.MeshBasicMaterial({ color: '#f5d56e' }));
    route.position.y = -.08;
    scene.add(route);

    const markerGeometry = new THREE.OctahedronGeometry(.43, 1);
    const roleMaterial = new THREE.MeshStandardMaterial({ color: '#f6c95d', emissive: '#b7781f', emissiveIntensity: .5, flatShading: true });
    const projectMaterial = new THREE.MeshStandardMaterial({ color: '#f58f69', emissive: '#a84531', emissiveIntensity: .45, flatShading: true });
    const hitTargets: any[] = [];
    const markerById: Record<string, any> = {};
    const islands: any[] = [];
    STOPS.forEach((stop, index) => {
      const marker = new THREE.Mesh(markerGeometry, stop.type === 'ROLE' ? roleMaterial : projectMaterial);
      marker.position.set(stop.position[0], .48, stop.position[2]);
      marker.userData.stopId = stop.id;
      markerById[stop.id] = marker;
      hitTargets.push(marker);
      scene.add(marker);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, .48, 8), new THREE.MeshStandardMaterial({ color: stop.type === 'ROLE' ? '#bd8a35' : '#c06449', flatShading: true }));
      stem.position.set(stop.position[0], .04, stop.position[2]);
      scene.add(stem);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(.64, .72, .12, 8), new THREE.MeshStandardMaterial({ color: stop.type === 'ROLE' ? '#e9bd59' : '#ee9872', roughness: .8, flatShading: true }));
      pad.position.set(stop.position[0], -.19, stop.position[2]);
      scene.add(pad);
      islands.push({ pad, baseY: -.19, phase: index * .8 });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(.64, .025, 6, 24), new THREE.MeshBasicMaterial({ color: stop.type === 'ROLE' ? '#fff1ac' : '#ffd2b8' }));
      halo.rotation.x = Math.PI / 2;
      halo.position.set(stop.position[0], -.11, stop.position[2]);
      scene.add(halo);
      const title = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeLabel(stop.type === 'ROLE' ? `✦  ${stop.title}` : stop.title), transparent: true, depthWrite: false }));
      title.position.set(stop.position[0], 1.37, stop.position[2]);
      title.scale.set(stop.type === 'ROLE' ? 3.45 : 2.7, .48, 1);
      scene.add(title);
      if (index % 2 === 0) {
        const star = new THREE.Mesh(new THREE.IcosahedronGeometry(.045, 0), new THREE.MeshBasicMaterial({ color: '#d9d0ff' }));
        star.position.set(stop.position[0] - .75, .8 + (index % 3) * .25, stop.position[2] + .48);
        scene.add(star);
      }
    });

    // Small neon roadster that the visitor drives through the timeline.
    const traveler = new THREE.Group();
    const suspension = new THREE.Group();
    traveler.add(suspension);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#ef6252', roughness: .62, flatShading: true });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(.9, .28, 1.55), bodyMaterial);
    chassis.position.y = .34;
    suspension.add(chassis);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(.78, .15, .55), bodyMaterial);
    hood.position.set(0, .49, -.45);
    suspension.add(hood);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(.62, .35, .72), new THREE.MeshStandardMaterial({ color: '#d8f4ed', roughness: .35, flatShading: true }));
    cabin.position.set(0, .61, .12);
    suspension.add(cabin);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(.58, .1, .22), new THREE.MeshStandardMaterial({ color: '#ffc86b', emissive: '#ff9b38', emissiveIntensity: 2.2, metalness: .3, roughness: .22 }));
    nose.position.set(0, .3, -.52);
    suspension.add(nose);
    const spoiler = new THREE.Group();
    spoiler.position.set(0, .48, .48);
    suspension.add(spoiler);
    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(.72, .055, .16), new THREE.MeshStandardMaterial({ color: '#b7a5ff', emissive: '#634bff', emissiveIntensity: 1.4, metalness: .55, roughness: .22 }));
    spoilerWing.position.y = .18;
    spoiler.add(spoilerWing);
    [-.24, .24].forEach((x) => {
      const support = new THREE.Mesh(new THREE.BoxGeometry(.035, .2, .04), spoilerWing.material);
      support.position.set(x, .08, 0);
      spoiler.add(support);
    });
    const wheelGeometry = new THREE.CylinderGeometry(.2, .2, .16, 10);
    const wheelMaterial = new THREE.MeshStandardMaterial({ color: '#303944', roughness: .85, flatShading: true });
    const wheels: any[] = [];
    [[-.36, .16, -.34], [.36, .16, -.34], [-.36, .16, .34], [.36, .16, .34]].forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, y, z);
      wheels.push(wheel);
      traveler.add(wheel);
    });
    const headlightMaterial = new THREE.MeshBasicMaterial({ color: '#fff3ad' });
    [-.22, .22].forEach((x) => {
      const light = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 8), headlightMaterial);
      light.position.set(x, .31, -.61);
      traveler.add(light);
    });
    traveler.position.set(STOPS[0].position[0], -.25, STOPS[0].position[2]);
    traveler.rotation.y = carYaw;
    scene.add(traveler);
    const travelerLight = new THREE.PointLight('#ffc76e', 2.3, 3.5);
    travelerLight.position.set(0, .35, 0);
    traveler.add(travelerLight);

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      starPositions[i * 3] = (Math.random() - .5) * 46;
      starPositions[i * 3 + 1] = 2 + Math.random() * 13;
      starPositions[i * 3 + 2] = (Math.random() - .5) * 30;
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: '#d8d3ff', size: .055, transparent: true, opacity: .78, sizeAttenuation: true }));
    scene.add(stars);

    // Create legible, self-contained labels without loading remote fonts or images.
    function makeLabel(text: string) {
      const canvas = document.createElement('canvas');
      canvas.width = 1024; canvas.height = 144;
      const context = canvas.getContext('2d')!;
      context.fillStyle = 'rgba(7, 10, 22, .86)';
      context.beginPath();
      context.roundRect(8, 8, 1008, 128, 28);
      context.fill();
      context.strokeStyle = 'rgba(155, 132, 255, .48)';
      context.lineWidth = 4;
      context.stroke();
      context.fillStyle = '#eff2ff';
      context.font = '600 48px system-ui, sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText(text, 512, 72, 960);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragX: number | null = null;
    const onPointerDown = (event: PointerEvent) => { dragX = event.clientX; renderer.domElement.setPointerCapture(event.pointerId); };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === null || event.buttons !== 1) return;
      angle += (event.clientX - dragX) * .006;
      dragX = event.clientX;
      updateCamera();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (dragX !== null && Math.abs(event.clientX - dragX) < 4) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const targetHit = raycaster.intersectObjects(hitTargets)[0]?.object;
        if (targetHit?.userData.stopId) {
          selectedRef.current = targetHit.userData.stopId;
          setSelectedId(targetHit.userData.stopId);
        }
      }
      dragX = null;
    };
    const onWheel = (event: WheelEvent) => { zoom = THREE.MathUtils.clamp(zoom + event.deltaY * .0008, .72, 1.38); updateCamera(); };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('wheel', onWheel, { passive: true });

    const clock = new THREE.Clock();
    let frame = 0;
    const render = () => {
      const delta = clock.getDelta();
      const time = clock.elapsedTime;
      const keys = driveKeys.current;
      const throttle = keys.has('w') || keys.has('arrowup');
      const reverse = keys.has('s') || keys.has('arrowdown');
      const steering = Number(keys.has('a') || keys.has('arrowleft')) - Number(keys.has('d') || keys.has('arrowright'));
      const boost = keys.has('shift') ? 1.65 : 1;
      if (throttle) carSpeed += 7 * delta;
      if (reverse) carSpeed -= 8 * delta;
      if (!throttle && !reverse) carSpeed = THREE.MathUtils.damp(carSpeed, 0, 1.2, delta);
      carSpeed = THREE.MathUtils.clamp(carSpeed, -2.8, 5.8 * boost);
      carYaw += steering * delta * (1.45 + Math.min(Math.abs(carSpeed), 5) * .14) * (carSpeed < 0 ? -1 : 1);
      traveler.position.x += -Math.sin(carYaw) * carSpeed * delta;
      traveler.position.z += -Math.cos(carYaw) * carSpeed * delta;
      if (traveler.position.x < -9 || traveler.position.x > 10 || traveler.position.z < -5 || traveler.position.z > 5) {
        traveler.position.x = THREE.MathUtils.clamp(traveler.position.x, -9, 10);
        traveler.position.z = THREE.MathUtils.clamp(traveler.position.z, -5, 5);
        carSpeed *= -.25;
      }
      traveler.rotation.y = carYaw;
      wheels.forEach((wheel) => { wheel.rotation.x += carSpeed * delta * 2.4; });
      suspension.position.y = .27 + Math.sin(time * (Math.abs(carSpeed) > .2 ? 15 : 2.2)) * (Math.abs(carSpeed) > .2 ? .025 : .009);
      suspension.rotation.z = THREE.MathUtils.damp(suspension.rotation.z, -steering * Math.min(Math.abs(carSpeed) * .018, .07), 7, delta);
      spoiler.rotation.x = Math.sin(time * 2.4) * .035 + Math.min(Math.abs(carSpeed) * .012, .07);
      travelerLight.intensity = 1.8 + (Math.sin(time * 5) + 1) * .55 + (keys.has('shift') ? 2 : 0);
      focusTarget.set(traveler.position.x, 0, traveler.position.z);
      target.lerp(focusTarget, .06);
      updateCamera();
      STOPS.forEach((stop) => {
        const distance = Math.hypot(traveler.position.x - stop.position[0], traveler.position.z - stop.position[2]);
        if (distance < 1.1 && selectedRef.current !== stop.id) {
          selectedRef.current = stop.id;
          setSelectedId(stop.id);
        }
      });
      islands.forEach(({ pad, baseY, phase }) => { pad.position.y = baseY + Math.sin(time * 1.1 + phase) * .045; });
      STOPS.forEach((stop, index) => {
        const marker = markerById[stop.id];
        const isSelected = stop.id === selectedRef.current;
        marker.position.y = (isSelected ? .72 : .48) + Math.sin(time * 2.1 + index) * (isSelected ? .09 : .045);
        marker.rotation.y = time * (isSelected ? .82 : .42);
        marker.scale.setScalar(isSelected ? 1.28 : 1);
      });
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(render);
    };
    render();
    const resizeObserver = new ResizeObserver(() => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    });
    resizeObserver.observe(mount);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('wheel', onWheel);
      renderer.dispose();
      mount.replaceChildren();
      scene.traverse((object: any) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material: any) => { material.map?.dispose(); material.dispose(); });
        }
      });
    };
  }, []);

  React.useEffect(() => { selectedRef.current = selectedId; }, [selectedId]);

  return (
    <section className="maze-game career-world" aria-label="3D career journey explorer">
      <header className="maze-header">
        <div><p className="maze-eyebrow">CAREER ADVENTURE / INTERACTIVE WORLD</p><h2>Explore my journey</h2><p className="maze-description">Drive the neon road, visit each milestone, and uncover the projects along the way.</p></div>
        <button className="maze-exit" onClick={onExit} type="button">Exit world <span>ESC</span></button>
      </header>
      {graphicsError ? <div className="career-error">{graphicsError}</div> : <div className="maze-stage career-stage" ref={mountRef} role="img" aria-label="Interactive 3D career journey timeline. Click milestones or use left and right arrow keys." />}
      <div className="career-world-controls"><span><i className="career-dot role-dot" /> Role</span><span><i className="career-dot project-dot" /> Project</span><small>WASD / arrows drive · Shift boost · Drag to orbit · Scroll to zoom</small></div>
      <div className="drive-controls" aria-label="Driving controls">
        <button type="button" aria-label="Accelerate" onPointerDown={(event) => { event.preventDefault(); pressControl('w'); }} onPointerUp={() => releaseControl('w')} onPointerLeave={() => releaseControl('w')} onPointerCancel={() => releaseControl('w')}>▲</button>
        <button type="button" aria-label="Steer left" onPointerDown={(event) => { event.preventDefault(); pressControl('a'); }} onPointerUp={() => releaseControl('a')} onPointerLeave={() => releaseControl('a')} onPointerCancel={() => releaseControl('a')}>◀</button>
        <button type="button" aria-label="Brake and reverse" onPointerDown={(event) => { event.preventDefault(); pressControl('s'); }} onPointerUp={() => releaseControl('s')} onPointerLeave={() => releaseControl('s')} onPointerCancel={() => releaseControl('s')}>▼</button>
        <button type="button" aria-label="Steer right" onPointerDown={(event) => { event.preventDefault(); pressControl('d'); }} onPointerUp={() => releaseControl('d')} onPointerLeave={() => releaseControl('d')} onPointerCancel={() => releaseControl('d')}>▶</button>
        <button type="button" className="drive-boost" aria-label="Boost" onPointerDown={(event) => { event.preventDefault(); pressControl('shift'); }} onPointerUp={() => releaseControl('shift')} onPointerLeave={() => releaseControl('shift')} onPointerCancel={() => releaseControl('shift')}>BOOST</button>
      </div>
      <article className="career-card" key={selected.id}>
        <div className="career-card-top"><span className={selected.type === 'ROLE' ? 'career-type role-type' : 'career-type project-type'}>{selected.type === 'ROLE' ? 'CAREER MILESTONE' : 'FEATURED PROJECT'}</span><span className="career-date">{selected.date}</span></div>
        <h3>{selected.title}</h3><p className="career-company">{selected.company}</p><p className="career-summary">{selected.summary}</p>
        <div className="career-card-bottom"><span>{selected.skills}</span><nav aria-label="Career milestones">
          <button type="button" aria-label="Previous milestone" onClick={() => selectNext(-1)}>←</button><span>{STOPS.findIndex((stop) => stop.id === selected.id) + 1} / {STOPS.length}</span><button type="button" aria-label="Next milestone" onClick={() => selectNext(1)}>→</button>
        </nav></div>
      </article>
    </section>
  );
};

export default NeonMaze;
