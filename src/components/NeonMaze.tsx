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
  const [graphicsError, setGraphicsError] = React.useState('');

  const selectNext = React.useCallback((offset: number) => {
    const index = STOPS.findIndex((stop) => stop.id === selectedRef.current);
    const next = STOPS[(index + offset + STOPS.length) % STOPS.length];
    selectedRef.current = next.id;
    setSelectedId(next.id);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onExit();
      if (event.key === 'ArrowRight' || event.key === 'd' || event.key === 'D') selectNext(1);
      if (event.key === 'ArrowLeft' || event.key === 'a' || event.key === 'A') selectNext(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onExit, selectNext]);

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
    scene.background = new THREE.Color('#080b16');
    scene.fog = new THREE.Fog('#080b16', 18, 39);
    const camera = new THREE.PerspectiveCamera(44, mount.clientWidth / mount.clientHeight, .1, 100);
    const target = new THREE.Vector3(.5, 0, 0);
    const focusTarget = new THREE.Vector3(...STOPS[0].position);
    let angle = .18;
    let zoom = 1;
    const updateCamera = () => {
      camera.position.set(target.x + Math.sin(angle) * 13 * zoom, 8.4 * zoom, target.z + Math.cos(angle) * 16 * zoom);
      camera.lookAt(target);
    };
    updateCamera();
    scene.add(new THREE.HemisphereLight('#c8d6ff', '#101426', 2));
    const key = new THREE.DirectionalLight('#c2b9ff', 3.1);
    key.position.set(-5, 10, 6);
    scene.add(key);
    const ambientMint = new THREE.PointLight('#42ffd2', 10, 22);
    ambientMint.position.set(8, 3, 0);
    scene.add(ambientMint);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 20), new THREE.MeshStandardMaterial({ color: '#0d1222', roughness: .75, metalness: .2 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(.5, -.28, 0);
    scene.add(floor);
    const grid = new THREE.GridHelper(42, 42, '#475583', '#26314e');
    grid.position.set(.5, -.25, 0);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((material: any) => { material.transparent = true; material.opacity = .23; });
    scene.add(grid);

    // Glowing route that connects each chapter of the career.
    const routePoints = STOPS.map((stop) => new THREE.Vector3(...stop.position).add(new THREE.Vector3(0, -.12, 0)));
    const route = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(routePoints), 160, .055, 8, false), new THREE.MeshStandardMaterial({ color: '#7a67ff', emissive: '#4934ff', emissiveIntensity: 1.35, metalness: .25, roughness: .3 }));
    scene.add(route);

    const markerGeometry = new THREE.OctahedronGeometry(.43, 1);
    const roleMaterial = new THREE.MeshStandardMaterial({ color: '#c5a8ff', emissive: '#754aff', emissiveIntensity: 1.7, metalness: .38, roughness: .22 });
    const projectMaterial = new THREE.MeshStandardMaterial({ color: '#74ffe0', emissive: '#14d5b4', emissiveIntensity: 1.65, metalness: .32, roughness: .22 });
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
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(.025, .035, .48, 8), new THREE.MeshStandardMaterial({ color: stop.type === 'ROLE' ? '#9a78ff' : '#4ae8d0', emissive: '#282352', emissiveIntensity: .7 }));
      stem.position.set(stop.position[0], .04, stop.position[2]);
      scene.add(stem);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(.64, .72, .12, 32), new THREE.MeshStandardMaterial({ color: '#171c30', emissive: stop.type === 'ROLE' ? '#291952' : '#102c31', emissiveIntensity: .7, metalness: .48, roughness: .32 }));
      pad.position.set(stop.position[0], -.19, stop.position[2]);
      scene.add(pad);
      islands.push({ pad, baseY: -.19, phase: index * .8 });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(.64, .025, 8, 40), new THREE.MeshBasicMaterial({ color: stop.type === 'ROLE' ? '#9b7aff' : '#55f3d4' }));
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

    // The traveler moves along the route as a milestone is selected.
    const traveler = new THREE.Group();
    const travelerCore = new THREE.Mesh(new THREE.SphereGeometry(.18, 18, 14), new THREE.MeshStandardMaterial({ color: '#fff0a1', emissive: '#ffb84a', emissiveIntensity: 2.4, roughness: .2 }));
    const travelerTip = new THREE.Mesh(new THREE.ConeGeometry(.12, .32, 8), new THREE.MeshStandardMaterial({ color: '#ffcc70', emissive: '#fa8c45', emissiveIntensity: 1.5, roughness: .25 }));
    travelerTip.rotation.x = Math.PI / 2;
    travelerTip.position.z = -.2;
    traveler.add(travelerCore, travelerTip);
    traveler.position.set(STOPS[0].position[0], .85, STOPS[0].position[2]);
    scene.add(traveler);
    const travelerLight = new THREE.PointLight('#ffc76e', 4, 3.5);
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
        if (targetHit?.userData.stopId) setSelectedId(targetHit.userData.stopId);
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
      const focusStop = STOPS.find((stop) => stop.id === selectedRef.current) || STOPS[0];
      focusTarget.set(focusStop.position[0], 0, focusStop.position[2]);
      target.lerp(focusTarget, .025);
      updateCamera();
      const destination = markerById[focusStop.id].position;
      traveler.position.x = THREE.MathUtils.damp(traveler.position.x, destination.x, 2.2, delta);
      traveler.position.z = THREE.MathUtils.damp(traveler.position.z, destination.z, 2.2, delta);
      traveler.position.y = .82 + Math.sin(time * 2.5) * .09;
      traveler.rotation.y = time * .6;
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
        <div><p className="maze-eyebrow">CAREER ADVENTURE / INTERACTIVE WORLD</p><h2>Explore my journey</h2><p className="maze-description">Travel between career milestones and uncover the projects along the way.</p></div>
        <button className="maze-exit" onClick={onExit} type="button">Exit world <span>ESC</span></button>
      </header>
      {graphicsError ? <div className="career-error">{graphicsError}</div> : <div className="maze-stage career-stage" ref={mountRef} role="img" aria-label="Interactive 3D career journey timeline. Click milestones or use left and right arrow keys." />}
      <div className="career-world-controls"><span><i className="career-dot role-dot" /> Role</span><span><i className="career-dot project-dot" /> Project</span><small>Drag to orbit · Scroll to zoom · ← → to browse</small></div>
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
