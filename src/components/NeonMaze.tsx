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
  const [nightMode, setNightMode] = React.useState(false);
  const [photoMode, setPhotoMode] = React.useState(false);
  const [collectedSkills, setCollectedSkills] = React.useState<string[]>([]);
  const [weather, setWeather] = React.useState<'clear' | 'rain' | 'leaves'>('clear');
  const [toast, setToast] = React.useState('');
  const [landmarkFocus, setLandmarkFocus] = React.useState(false);
  const [rocketExploring, setRocketExploring] = React.useState(false);
  const [rocketLaunched, setRocketLaunched] = React.useState(false);
  const [photoOrbit, setPhotoOrbit] = React.useState(true);
  const [studioBackdrop, setStudioBackdrop] = React.useState(true);
  const [photoZoom, setPhotoZoom] = React.useState(100);
  const [photoAngle, setPhotoAngle] = React.useState(18);
  const nightModeRef = React.useRef(false);
  const photoModeRef = React.useRef(false);
  const weatherRef = React.useRef<'clear' | 'rain' | 'leaves'>('clear');
  const collectedRef = React.useRef(new Set<string>());
  const landmarkFocusRef = React.useRef(false);
  const rocketLaunchedRef = React.useRef(false);
  const photoOrbitRef = React.useRef(true);
  const studioBackdropRef = React.useRef(true);
  const photoZoomRef = React.useRef(100);
  const photoAngleRef = React.useRef(18);
  const toastTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = React.useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 1800);
  }, []);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onExit();
      const key = event.key.toLowerCase();
      if (key === 'n') setNightMode((value) => !value);
      if (key === 'p') setPhotoMode((value) => !value);
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', 'shift', ' '].includes(key)) {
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

  React.useEffect(() => { nightModeRef.current = nightMode; }, [nightMode]);
  React.useEffect(() => { photoModeRef.current = photoMode; }, [photoMode]);
  React.useEffect(() => { weatherRef.current = weather; }, [weather]);
  React.useEffect(() => { landmarkFocusRef.current = landmarkFocus; }, [landmarkFocus]);
  React.useEffect(() => { rocketLaunchedRef.current = rocketLaunched; }, [rocketLaunched]);
  React.useEffect(() => { photoOrbitRef.current = photoOrbit; }, [photoOrbit]);
  React.useEffect(() => { studioBackdropRef.current = studioBackdrop; }, [studioBackdrop]);
  React.useEffect(() => { photoZoomRef.current = photoZoom; }, [photoZoom]);
  React.useEffect(() => { photoAngleRef.current = photoAngle; }, [photoAngle]);
  React.useEffect(() => () => { if (toastTimer.current) clearTimeout(toastTimer.current); }, []);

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
    scene.background = new THREE.Color('#070b18');
    scene.fog = new THREE.Fog('#070b18', 25, 58);
    const camera = new THREE.PerspectiveCamera(44, mount.clientWidth / mount.clientHeight, .1, 100);
    const target = new THREE.Vector3(.5, 0, 0);
    const focusTarget = new THREE.Vector3(...STOPS[0].position);
    let angle = .18;
    let zoom = 1;
    let carYaw = -Math.PI / 2;
    let carSpeed = 0;
    const updateCamera = () => {
      const photoScale = photoModeRef.current ? photoZoomRef.current / 100 : 1;
      const cameraAngle = photoModeRef.current ? (photoAngleRef.current * Math.PI) / 180 : angle + carYaw;
      camera.position.set(target.x + Math.sin(cameraAngle) * 7.5 * zoom * photoScale, 4.3 * zoom * photoScale, target.z + Math.cos(cameraAngle) * 9.5 * zoom * photoScale);
      camera.lookAt(target);
    };
    updateCamera();
    scene.add(new THREE.HemisphereLight('#c9dcff', '#15142b', 1.7));
    const key = new THREE.DirectionalLight('#d9e7ff', 2.6);
    key.position.set(-5, 10, 6);
    scene.add(key);
    const ambientMint = new THREE.PointLight('#4c75ff', 8, 24);
    ambientMint.position.set(8, 3, 0);
    scene.add(ambientMint);
    const skyColors = { day: new THREE.Color('#08091c'), night: new THREE.Color('#02030a') };
    const hemi = scene.children.find((child: any) => child.isHemisphereLight);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(42, 20), new THREE.MeshStandardMaterial({ color: '#101527', roughness: .72, metalness: .32, emissive: '#11112b', emissiveIntensity: .25 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(.5, -.28, 0);
    scene.add(floor);
    // Distant planets and asteroids frame the route as a deep-space journey.
    const scenery = new THREE.Group();
    const asteroidMaterials=['#46516d','#59617a','#383f5c'].map(color=>new THREE.MeshStandardMaterial({color,roughness:1,flatShading:true}));
    for(let i=0;i<24;i++){
      const asteroid=new THREE.Mesh(new THREE.DodecahedronGeometry(.25+(i%4)*.12,1),asteroidMaterials[i%asteroidMaterials.length]);
      asteroid.position.set(-11+(i*4.9)%23,1+(i%4)*.85,(i%2?-1:1)*(5+(i*1.7)%4));
      asteroid.rotation.set(i*.31,i*.47,i*.22);
      scenery.add(asteroid);
    }
    const planetSpecs: [number,number,number,number,string][]=[[-8,4,-12,2.1,'#72529c'],[2.5,6,-17,2.8,'#426a9b'],[10,3.2,-10,1.35,'#a4617f']];
    planetSpecs.forEach(([x,y,z,r,color],index)=>{
      const planet=new THREE.Mesh(new THREE.SphereGeometry(r,32,24),new THREE.MeshStandardMaterial({color,roughness:.92,metalness:.03,emissive:color,emissiveIntensity:.12}));
      planet.position.set(x,y,z); scenery.add(planet);
      const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(r*1.06,32,24),new THREE.MeshBasicMaterial({color:index===1?'#76bfff':'#bd8aff',transparent:true,opacity:.09,side:THREE.BackSide,depthWrite:false}));
      atmosphere.position.copy(planet.position); scenery.add(atmosphere);
      if(index!==2){const ring=new THREE.Mesh(new THREE.TorusGeometry(r*1.35,.035,6,64),new THREE.MeshBasicMaterial({color:index===0?'#c4a2ff':'#9dd8ff',transparent:true,opacity:.42}));ring.position.copy(planet.position);ring.rotation.set(.9,.2,.25);scenery.add(ring);}
    });
    scene.add(scenery);

    // Each featured project is represented by its own small, orbiting planet.
    const projectLandmarks: any[] = [];
    const buildLandmark = (stopId: string, kind: string) => {
      const stop = STOPS.find((item) => item.id === stopId)!;
      const planet = new THREE.Group();
      const palettes: Record<string, {surface:string; glow:string; ring:string}> = {
        bank:{surface:'#416ca8',glow:'#65b9f4',ring:'#a7d9ff'}, rewards:{surface:'#7953a2',glow:'#bc8cf5',ring:'#eed2ff'},
        merchant:{surface:'#347e75',glow:'#6ce0c7',ring:'#b0f6e5'}, farm:{surface:'#aa7948',glow:'#edba70',ring:'#ffe0a4'},
      };
      const palette=palettes[kind]||{surface:'#8b4c61',glow:'#f28da8',ring:'#ffd0d9'};
      const globe=new THREE.Mesh(new THREE.SphereGeometry(.48,32,24),new THREE.MeshStandardMaterial({color:palette.surface,roughness:.76,metalness:.12,emissive:palette.surface,emissiveIntensity:.13}));
      planet.add(globe);
      const atmosphere=new THREE.Mesh(new THREE.SphereGeometry(.53,32,24),new THREE.MeshBasicMaterial({color:palette.glow,transparent:true,opacity:.1,side:THREE.BackSide,depthWrite:false})); planet.add(atmosphere);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.68,.022,6,48),new THREE.MeshBasicMaterial({color:palette.ring,transparent:true,opacity:.78})); ring.rotation.set(.92,.18,.24); planet.add(ring);
      const moon=new THREE.Mesh(new THREE.SphereGeometry(.105,16,12),new THREE.MeshStandardMaterial({color:'#c9d4e4',roughness:.8,emissive:'#34455b',emissiveIntensity:.2})); moon.position.set(.68,.28,0); planet.add(moon);
      const orbit=new THREE.Mesh(new THREE.TorusGeometry(.7,.008,4,40),new THREE.MeshBasicMaterial({color:palette.glow,transparent:true,opacity:.45})); orbit.rotation.x=Math.PI/2; planet.add(orbit);
      const light=new THREE.PointLight(palette.glow,.65,2.4); planet.add(light);
      planet.position.set(stop.position[0]+1.1,.7,stop.position[2]+(stop.position[2]>0?.65:-.65));
      scene.add(planet);
      projectLandmarks.push({group:planet,phase:projectLandmarks.length*.8,moon});
    };
    buildLandmark('agency', 'bank');
    buildLandmark('loyalty', 'rewards');
    buildLandmark('merchant', 'merchant');
    buildLandmark('egov', 'farm');
    buildLandmark('disputes', 'disputes');

    // An original explorer rocket gives visitors a second vehicle to discover.
    const rocket = new THREE.Group();
    const rocketHull = new THREE.MeshStandardMaterial({color:'#dce6ef',metalness:.68,roughness:.25});
    const rocketAccent = new THREE.MeshStandardMaterial({color:'#5ab7dc',metalness:.48,roughness:.26,emissive:'#17536e',emissiveIntensity:.3});
    const rocketCore = new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,1.35,20),rocketHull); rocketCore.position.y=1.12; rocket.add(rocketCore);
    const rocketNose = new THREE.Mesh(new THREE.ConeGeometry(.22,.62,20),new THREE.MeshStandardMaterial({color:'#e0a85f',metalness:.38,roughness:.3})); rocketNose.position.y=2.105; rocket.add(rocketNose);
    const rocketBand = new THREE.Mesh(new THREE.CylinderGeometry(.285,.285,.12,20),rocketAccent); rocketBand.position.y=1.22; rocket.add(rocketBand);
    const portholeFrame = new THREE.Mesh(new THREE.TorusGeometry(.105,.025,8,24),rocketAccent); portholeFrame.position.set(0,1.52,-.23); rocket.add(portholeFrame);
    const porthole = new THREE.Mesh(new THREE.CircleGeometry(.085,24),new THREE.MeshBasicMaterial({color:'#8ae2fa'})); porthole.position.set(0,1.52,-.255); rocket.add(porthole);
    [-1,1].forEach((side)=>{
      const fin = new THREE.Mesh(new THREE.BoxGeometry(.07,.55,.43),rocketAccent); fin.position.set(side*.29,.48,.05); fin.rotation.z=side*-.25; rocket.add(fin);
      const bell = new THREE.Mesh(new THREE.CylinderGeometry(.15,.23,.3,12),new THREE.MeshStandardMaterial({color:'#485b72',metalness:.78,roughness:.3})); bell.position.set(side*.13,.35,0); rocket.add(bell);
    });
    const rocketFlameOuter=new THREE.Mesh(new THREE.ConeGeometry(.24,.9,12),new THREE.MeshBasicMaterial({color:'#ff733b',transparent:true,opacity:.9})); rocketFlameOuter.rotation.x=Math.PI; rocketFlameOuter.position.y=.04; rocket.add(rocketFlameOuter);
    const rocketFlameInner=new THREE.Mesh(new THREE.ConeGeometry(.12,.62,12),new THREE.MeshBasicMaterial({color:'#fff0a0',transparent:true,opacity:.96})); rocketFlameInner.rotation.x=Math.PI; rocketFlameInner.position.y=.1; rocket.add(rocketFlameInner);
    const launchRing=new THREE.Mesh(new THREE.TorusGeometry(.72,.035,8,48),new THREE.MeshBasicMaterial({color:'#68d7f2',transparent:true,opacity:.75})); launchRing.rotation.x=Math.PI/2; launchRing.position.y=.04; rocket.add(launchRing);
    rocket.position.set(-7,-.25,2.65); rocket.userData.rocket=true; scene.add(rocket);
    const rocketLight=new THREE.PointLight('#64d9ff',1.7,5); rocketLight.position.set(-7,.25,2.65); scene.add(rocketLight);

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
    const road = new THREE.Mesh(roadGeometry, new THREE.MeshStandardMaterial({ color: '#222943', emissive: '#24204c', emissiveIntensity: .52, roughness: .44, metalness: .42, side: THREE.DoubleSide }));
    scene.add(road);
    const route = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 220, .035, 6, false), new THREE.MeshBasicMaterial({ color: '#8edbff' }));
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
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#aab9ca', roughness: .28, metalness: .82 });
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-.43,.14); bodyShape.lineTo(.43,.14); bodyShape.quadraticCurveTo(.52,.15,.53,.27); bodyShape.lineTo(.48,.38); bodyShape.quadraticCurveTo(.42,.46,.3,.46); bodyShape.lineTo(-.3,.46); bodyShape.quadraticCurveTo(-.42,.45,-.48,.36); bodyShape.lineTo(-.53,.26); bodyShape.quadraticCurveTo(-.52,.15,-.43,.14);
    const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape,{depth:1.58,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.045,bevelThickness:.035,curveSegments:8});
    bodyGeometry.translate(0,0,-.79);
    const chassis = new THREE.Mesh(bodyGeometry,bodyMaterial);
    suspension.add(chassis);
    const cabinShape = new THREE.Shape();
    cabinShape.moveTo(-.36,.43); cabinShape.lineTo(-.27,.67); cabinShape.quadraticCurveTo(-.2,.79,-.08,.8); cabinShape.lineTo(.17,.79); cabinShape.quadraticCurveTo(.29,.76,.37,.46); cabinShape.lineTo(.34,.42); cabinShape.closePath();
    const cabinGeometry = new THREE.ExtrudeGeometry(cabinShape,{depth:.76,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.025,bevelThickness:.02,curveSegments:8});
    cabinGeometry.translate(0,0,-.35);
    const cabin = new THREE.Mesh(cabinGeometry,new THREE.MeshStandardMaterial({color:'#263b51',metalness:.5,roughness:.18,transparent:true,opacity:.94}));
    suspension.add(cabin);
    // BMW-inspired front fascia: twin kidney grille, paired halo lamps, and roundel.
    const grilleFrameMaterial = new THREE.MeshStandardMaterial({ color: '#c9d4de', metalness: .78, roughness: .24 });
    const grilleMaterial = new THREE.MeshStandardMaterial({ color: '#17232e', metalness: .35, roughness: .42 });
    [-.115, .115].forEach((x) => {
      const frame = new THREE.Mesh(new THREE.CapsuleGeometry(.072,.18,4,8),grilleFrameMaterial);
      frame.position.set(x,.36,-.797);
      suspension.add(frame);
      const inset = new THREE.Mesh(new THREE.CapsuleGeometry(.047,.15,4,8),grilleMaterial);
      inset.position.set(x,.36,-.812);
      suspension.add(inset);
    });
    const bumper = new THREE.Mesh(new THREE.BoxGeometry(.88,.075,.13),new THREE.MeshStandardMaterial({color:'#8499ad',roughness:.28,metalness:.7}));
    bumper.position.set(0,.2,-.77);
    suspension.add(bumper);
    const badgeBase = new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.02,24),new THREE.MeshStandardMaterial({color:'#dce4e9',metalness:.65,roughness:.25}));
    badgeBase.rotation.x=Math.PI/2; badgeBase.position.set(0,.48,-.81); suspension.add(badgeBase);
    const badge = new THREE.Mesh(new THREE.CircleGeometry(.079,24),new THREE.MeshStandardMaterial({color:'#2374ad',metalness:.25,roughness:.35,side:THREE.DoubleSide}));
    badge.scale.setScalar(.7); badge.position.set(0,.48,-.824); suspension.add(badge);
    const badgeCross = new THREE.Mesh(new THREE.BoxGeometry(.01,.105,.01),new THREE.MeshBasicMaterial({color:'#f7f7f0'}));
    badgeCross.position.set(0,.48,-.83); suspension.add(badgeCross);
    const nose = new THREE.Mesh(new THREE.BoxGeometry(.58, .045, .16), new THREE.MeshStandardMaterial({ color: '#eaf5ff', emissive: '#bcdfff', emissiveIntensity: .8, metalness: .4, roughness: .2 }));
    nose.position.set(0, .29, -.77);
    suspension.add(nose);
    const spoiler = new THREE.Group();
    spoiler.position.set(0, .48, .48);
    suspension.add(spoiler);
    const spoilerWing = new THREE.Mesh(new THREE.BoxGeometry(.7, .035, .1), new THREE.MeshStandardMaterial({ color: '#8398ae', metalness: .75, roughness: .24 }));
    spoilerWing.position.y = .04;
    spoiler.add(spoilerWing);
    [-.24, .24].forEach((x) => {
      const support = new THREE.Mesh(new THREE.BoxGeometry(.025, .09, .025), spoilerWing.material);
      support.position.set(x, -.02, 0);
      spoiler.add(support);
    });
    const wheelGeometry = new THREE.CylinderGeometry(.205, .205, .17, 24);
    const wheelMaterial = new THREE.MeshStandardMaterial({ color: '#151b24', roughness: .72, metalness: .12 });
    const wheels: any[] = [];
    [[-.46, .19, -.48], [.46, .19, -.48], [-.46, .19, .48], [.46, .19, .48]].forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, y, z);
      wheels.push(wheel);
      traveler.add(wheel);
    });
    const headlightMaterial = new THREE.MeshBasicMaterial({ color: '#fff3ad' });
    [-.31, .31].forEach((x) => {
      [-.065,.065].forEach((offset) => {
        const lamp = new THREE.Mesh(new THREE.TorusGeometry(.055,.018,6,16),new THREE.MeshBasicMaterial({color:'#fff5d5'}));
        lamp.position.set(x+offset,.43,-.79); suspension.add(lamp);
        const light = new THREE.Mesh(new THREE.SphereGeometry(.025, 10, 8), headlightMaterial);
        light.position.set(x+offset,.43,-.79); suspension.add(light);
      });
    });
    traveler.position.set(STOPS[0].position[0], -.25, STOPS[0].position[2]);
    traveler.rotation.y = carYaw;
    scene.add(traveler);
    const travelerLight = new THREE.PointLight('#ffc76e', 2.3, 3.5);
    travelerLight.position.set(0, .35, 0);
    traveler.add(travelerLight);
    const exhausts: any[] = [];
    [-.25,.25].forEach((x)=>{
      const outlet=new THREE.Mesh(new THREE.CylinderGeometry(.055,.065,.12,10),new THREE.MeshStandardMaterial({color:'#303b44',metalness:.7,roughness:.35}));
      outlet.rotation.x=Math.PI/2; outlet.position.set(x,.2,.8); traveler.add(outlet);
      const outerFlame=new THREE.Mesh(new THREE.ConeGeometry(.095,.48,8),new THREE.MeshBasicMaterial({color:'#ff642e',transparent:true,opacity:.92}));
      outerFlame.rotation.x=Math.PI/2; outerFlame.position.set(x,.2,1.02); outerFlame.visible=false; traveler.add(outerFlame);
      const innerFlame=new THREE.Mesh(new THREE.ConeGeometry(.048,.28,8),new THREE.MeshBasicMaterial({color:'#ffe89a',transparent:true,opacity:.98}));
      innerFlame.rotation.x=Math.PI/2; innerFlame.position.set(x,.2,.98); innerFlame.visible=false; traveler.add(innerFlame);
      exhausts.push({outerFlame,innerFlame});
    });
    const smokeCount=56;
    const smokePositions=new Float32Array(smokeCount*3);
    const smokeVelocities=Array.from({length:smokeCount},()=>new THREE.Vector3());
    const smokeAges=new Float32Array(smokeCount).fill(2);
    for(let i=0;i<smokeCount;i++){smokePositions[i*3]=i%2?-.25:.25;smokePositions[i*3+1]=.2;smokePositions[i*3+2]=.88;}
    const smokeGeometry=new THREE.BufferGeometry();
    smokeGeometry.setAttribute('position',new THREE.BufferAttribute(smokePositions,3));
    const smokeMaterial=new THREE.PointsMaterial({color:'#d4d9dc',size:.21,transparent:true,opacity:.58,depthWrite:false,sizeAttenuation:true});
    const smokeCloud=new THREE.Points(smokeGeometry,smokeMaterial);
    smokeCloud.frustumCulled=false; traveler.add(smokeCloud);
    let smokeCursor=0;

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(420 * 3);
    for (let i = 0; i < 420; i++) {
      starPositions[i * 3] = (Math.random() - .5) * 46;
      starPositions[i * 3 + 1] = 2 + Math.random() * 13;
      starPositions[i * 3 + 2] = (Math.random() - .5) * 30;
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
    const starMaterial = new THREE.PointsMaterial({ color: '#e1e7ff', size: .075, transparent: true, opacity: .84, sizeAttenuation: true });
    const stars = new THREE.Points(starGeometry, starMaterial);
    scene.add(stars);
    const nebulae: any[]=[];
    const makeNebula=(color:string,x:number,y:number,z:number,sx:number,sy:number)=>{
      const canvas=document.createElement('canvas'); canvas.width=canvas.height=256;
      const ctx=canvas.getContext('2d')!;
      const gradient=ctx.createRadialGradient(128,128,8,128,128,126);
      gradient.addColorStop(0,`${color}66`); gradient.addColorStop(.35,`${color}33`); gradient.addColorStop(1,`${color}00`);
      ctx.fillStyle=gradient; ctx.fillRect(0,0,256,256);
      const texture=new THREE.CanvasTexture(canvas);
      const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,color:'#ffffff',transparent:true,opacity:.72,depthWrite:false,blending:THREE.AdditiveBlending}));
      sprite.position.set(x,y,z); sprite.scale.set(sx,sy,1); scene.add(sprite); nebulae.push(sprite);
    };
    makeNebula('#7046cc',-5,3,-7,14,8);
    makeNebula('#287db8',6,5,-13,16,9);

    // Collectible skill tokens are arranged safely beside the road.
    const skillNames = ['JAVA', 'SPRING', 'MYSQL', 'ORACLE', 'POSTGRES', 'MONGO', 'REDIS', 'AWS'];
    const skillTokens = skillNames.map((name, index) => {
      const token = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.22, .065, 7, 18), new THREE.MeshStandardMaterial({ color: '#f4d36c', emissive: '#ac781d', emissiveIntensity: .5, metalness: .25, roughness: .4 }));
      token.add(ring);
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeLabel(name), transparent: true, depthWrite: false }));
      label.scale.set(1.08,.16,1); label.position.y=.34; token.add(label);
      token.position.set(-6.1 + index * 1.9, .7, index % 2 ? 2.4 : -2.5);
      token.userData.skill = name;
      scene.add(token);
      return token;
    });

    const weatherCount = 420;
    const weatherPositions = new Float32Array(weatherCount * 3);
    const weatherSpeeds = new Float32Array(weatherCount);
    for (let i=0;i<weatherCount;i++) {
      weatherPositions[i*3]=(Math.random()-.5)*25;
      weatherPositions[i*3+1]=Math.random()*12;
      weatherPositions[i*3+2]=(Math.random()-.5)*18;
      weatherSpeeds[i]=2+Math.random()*3;
    }
    const weatherGeometry = new THREE.BufferGeometry();
    weatherGeometry.setAttribute('position',new THREE.BufferAttribute(weatherPositions,3));
    const rainMaterial = new THREE.PointsMaterial({color:'#e0f5ff',size:.14,transparent:true,opacity:1,sizeAttenuation:false,depthWrite:false});
    const leafMaterial = new THREE.PointsMaterial({color:'#ffb45f',size:.2,transparent:true,opacity:1,sizeAttenuation:false,depthWrite:false});
    const weatherParticles = new THREE.Points(weatherGeometry,rainMaterial);
    weatherParticles.frustumCulled = false;
    weatherParticles.visible = false;
    scene.add(weatherParticles);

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
    let orbitDrag = false;
    let photoAngle = (18 * Math.PI) / 180;
    const hitObjects = [...hitTargets, ...skillTokens, rocket];
    const onPointerDown = (event: PointerEvent) => { dragX = event.clientX; renderer.domElement.setPointerCapture(event.pointerId); };
    const onPointerMove = (event: PointerEvent) => {
      if (dragX === null || event.buttons !== 1) return;
      orbitDrag = true;
      if (photoModeRef.current) {
        photoAngleRef.current = (photoAngleRef.current + event.clientX - dragX) % 360;
        photoAngle = (photoAngleRef.current * Math.PI) / 180;
      } else {
        angle += (event.clientX - dragX) * .006;
      }
      dragX = event.clientX;
      updateCamera();
    };
    const onPointerUp = (event: PointerEvent) => {
      if (dragX !== null && Math.abs(event.clientX - dragX) < 4) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const targetHit = raycaster.intersectObjects(hitObjects, true)[0]?.object;
        let hit = targetHit;
        while (hit && !hit.userData.stopId && !hit.userData.skill && !hit.userData.rocket) hit = hit.parent;
        if (hit?.userData.stopId) {
          selectedRef.current = hit.userData.stopId;
          setSelectedId(hit.userData.stopId);
          setRocketExploring(false);
        } else if (hit?.userData.rocket) {
          setRocketExploring(true);
          showToast('Explorer rocket selected');
        } else if (hit?.userData.skill && !collectedRef.current.has(hit.userData.skill)) {
          collectedRef.current.add(hit.userData.skill);
          setCollectedSkills(Array.from(collectedRef.current));
          hit.visible = false;
          showToast(`${hit.userData.skill} skill collected`);
        }
      }
      dragX = null;
      orbitDrag = false;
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
      const photo = photoModeRef.current;
      const throttle = keys.has('w') || keys.has('arrowup');
      const reverse = keys.has('s') || keys.has('arrowdown');
      const steering = Number(keys.has('a') || keys.has('arrowleft')) - Number(keys.has('d') || keys.has('arrowright'));
      const boost = keys.has('shift') ? 1.65 : 1;
      if (photo) carSpeed = THREE.MathUtils.damp(carSpeed, 0, 1.2, delta);
      else if (throttle) carSpeed += 7 * delta;
      else if (reverse) carSpeed -= 8 * delta;
      if (!photo && !throttle && !reverse) carSpeed = THREE.MathUtils.damp(carSpeed, 0, 1.2, delta);
      carSpeed = THREE.MathUtils.clamp(carSpeed, -2.8, 5.8 * boost);
      if (!photo) {
        carYaw += steering * delta * (1.45 + Math.min(Math.abs(carSpeed), 5) * .14) * (carSpeed < 0 ? -1 : 1);
        traveler.position.x += -Math.sin(carYaw) * carSpeed * delta;
        traveler.position.z += -Math.cos(carYaw) * carSpeed * delta;
      } else if (photoOrbitRef.current && !orbitDrag) {
        photoAngle += delta * .18;
        photoAngleRef.current = photoAngle * 180 / Math.PI;
        if (photoAngleRef.current >= 360) { photoAngleRef.current -= 360; photoAngle -= Math.PI * 2; }
      }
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
      const braking=!photo && (reverse || (keys.has(' ') && Math.abs(carSpeed)>.35));
      exhausts.forEach(({outerFlame,innerFlame},index)=>{
        const boostFlame=!photo && (keys.has('shift') || (throttle && carSpeed > 1.4));
        outerFlame.visible=boostFlame; innerFlame.visible=boostFlame;
        if(boostFlame){
          const flicker=1.08+Math.sin(time*36+index*2)*.24;
          outerFlame.scale.setScalar(flicker);
          innerFlame.scale.setScalar(1+Math.sin(time*48+index)*.24);
        }
      });
      for(let i=0;i<smokeCount;i++){
        smokeAges[i]+=delta;
        const p=i*3;
        if(braking && smokeAges[i]>.16 && i%3===Math.floor(time*42)%3){
          smokeAges[i]=0;
          smokePositions[p]=(i%2?-.25:.25)+(Math.random()-.5)*.08;
          smokePositions[p+1]=.2+(Math.random()-.5)*.05;
          smokePositions[p+2]=.88;
          smokeVelocities[i].set((Math.random()-.5)*.4,.25+Math.random()*.35,.8+Math.random()*.5);
        }
        if(smokeAges[i]<1.05){
          smokePositions[p]+=smokeVelocities[i].x*delta;
          smokePositions[p+1]+=smokeVelocities[i].y*delta;
          smokePositions[p+2]+=smokeVelocities[i].z*delta;
          smokeVelocities[i].y+=.2*delta;
        }else{
          smokePositions[p+1]=-20;
        }
      }
      smokeGeometry.attributes.position.needsUpdate=true;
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
      skillTokens.forEach((token,index) => {
        if (token.visible) {
          token.rotation.y = time * .8 + index;
          token.position.y = .7 + Math.sin(time * 2 + index) * .09;
          if (!photo && Math.hypot(traveler.position.x-token.position.x,traveler.position.z-token.position.z)<.68 && !collectedRef.current.has(token.userData.skill)) {
            collectedRef.current.add(token.userData.skill);
            token.visible=false;
            setCollectedSkills(Array.from(collectedRef.current));
            showToast(`${token.userData.skill} skill collected`);
          }
        }
      });
      projectLandmarks.forEach(({group,phase,moon})=>{
        group.rotation.y=Math.sin(time*.35+phase)*.06;
        moon.position.set(Math.cos(time*.65+phase)*.68,.28+Math.sin(time*.65+phase)*.16,Math.sin(time*.65+phase)*.68);
      });
      const launched=rocketLaunchedRef.current;
      rocket.position.y=launched?1.15+Math.sin(time*1.7)*.38:-.25+Math.sin(time*1.4)*.055;
      rocket.position.x=launched?-7+Math.cos(time*.32)*1.35:-7;
      rocket.position.z=launched?2.65+Math.sin(time*.32)*1.35:2.65;
      rocket.rotation.y=launched?Math.sin(time*.32)*.35:Math.sin(time*.28)*.12;
      rocket.rotation.z=launched?Math.sin(time*1.4)*.06:0;
      rocketLight.position.set(rocket.position.x,rocket.position.y+.25,rocket.position.z);
      rocketFlameOuter.visible=launched;
      rocketFlameInner.visible=launched;
      rocketFlameOuter.scale.setScalar(.76+Math.sin(time*19)*.16);
      rocketFlameInner.scale.setScalar(.8+Math.sin(time*25+1)*.18);
      rocketLight.intensity=launched?3+Math.sin(time*16)*.7:.35;
      const isNight=nightModeRef.current;
      const targetSky=photo && studioBackdropRef.current ? new THREE.Color('#080b18') : isNight?skyColors.night:skyColors.day;
      scene.background.lerp(targetSky,.04);
      scene.fog.color.lerp(targetSky,.04);
      key.intensity=THREE.MathUtils.damp(key.intensity,isNight?.42:3.1,2,delta);
      ambientMint.intensity=THREE.MathUtils.damp(ambientMint.intensity,isNight?3.8:10,2,delta);
      if (hemi) hemi.intensity=THREE.MathUtils.damp(hemi.intensity,isNight?.65:2.1,2,delta);
      stars.visible=true;
      starMaterial.opacity=THREE.MathUtils.damp(starMaterial.opacity,isNight?.98:.84,2,delta);
      nebulae.forEach((cloud,index)=>{cloud.material.opacity=photo && studioBackdropRef.current ? .2 : (isNight ? .9 : .72)+Math.sin(time*.12+index)*.04;});
      const weatherMode=weatherRef.current;
      weatherParticles.visible=weatherMode!=='clear';
      weatherParticles.material=weatherMode==='leaves'?leafMaterial:rainMaterial;
      if (weatherMode!=='clear') {
        const positions=weatherGeometry.attributes.position.array as Float32Array;
        for(let i=0;i<weatherCount;i++){
          positions[i*3+1]-=weatherMode==='rain'?weatherSpeeds[i]*delta:weatherSpeeds[i]*delta*.38;
          positions[i*3]+=(weatherMode==='leaves'?Math.sin(time*1.3+i)*.008:0);
          if(positions[i*3+1]<-.3){positions[i*3+1]=10+Math.random()*3;positions[i*3]=(Math.random()-.5)*25;positions[i*3+2]=(Math.random()-.5)*18;}
        }
        weatherGeometry.attributes.position.needsUpdate=true;
      }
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
      weatherGeometry.dispose();
      rainMaterial.dispose();
      leafMaterial.dispose();
      smokeGeometry.dispose();
      smokeMaterial.dispose();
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
        <div><p className="maze-eyebrow">CAREER ADVENTURE / DEEP-SPACE EXPLORER</p><h2>Explore the universe</h2><p className="maze-description">Pilot between project planets, follow the orbital career route, and launch the explorer rocket.</p></div>
        <button className="maze-exit" onClick={onExit} type="button">Exit world <span>ESC</span></button>
      </header>
      {graphicsError ? <div className="career-error">{graphicsError}</div> : <div className="maze-stage career-stage" ref={mountRef} role="img" aria-label="Interactive deep-space career world. Click the rocket or career stations. Use driving controls to explore." />}
      <div className="career-world-controls"><span><i className="career-dot role-dot" /> Role</span><span><i className="career-dot project-dot" /> Project</span><small>{photoMode ? 'Photo mode · drag to orbit · scroll to zoom' : 'WASD / arrows drive · Shift boost · Drag to orbit · Scroll to zoom'}</small></div>
      <div className="career-feature-controls" aria-label="3D world features">
        <button type="button" aria-pressed={nightMode} onClick={() => setNightMode((value) => !value)}>{nightMode ? '☀ Day' : '☾ Night'} <kbd>N</kbd></button>
        <button type="button" aria-pressed={photoMode} onClick={() => setPhotoMode((value) => !value)}>{photoMode ? 'Exit photo' : 'Photo mode'} <kbd>P</kbd></button>
        <button type="button" aria-pressed={rocketExploring} onClick={() => setRocketExploring(true)}>Explore rocket</button>
        <div className="career-weather-picker" role="group" aria-label="Weather">
          <span>Weather</span>
          {(['clear', 'rain', 'leaves'] as const).map((mode) => (
            <button key={mode} type="button" aria-pressed={weather === mode} onClick={() => {
              weatherRef.current = mode;
              setWeather(mode);
              showToast(mode === 'clear' ? 'Weather cleared' : mode === 'rain' ? 'Rain started' : 'Leaves are falling');
            }}>{mode === 'leaves' ? 'Leaves' : mode[0].toUpperCase() + mode.slice(1)}</button>
          ))}
        </div>
        <span className="career-skill-count" aria-live="polite">Skills {collectedSkills.length}/{8}</span>
      </div>
      {photoMode && <div className="photo-studio-controls" aria-label="Photo mode camera controls">
        <label className="photo-toggle"><input type="checkbox" checked={photoOrbit} onChange={(event) => setPhotoOrbit(event.target.checked)} /> Slow orbit</label>
        <label className="photo-toggle"><input type="checkbox" checked={studioBackdrop} onChange={(event) => setStudioBackdrop(event.target.checked)} /> Studio backdrop</label>
        <label className="photo-range">Zoom <input type="range" min="75" max="145" value={photoZoom} onChange={(event) => setPhotoZoom(Number(event.target.value))} /><output>{photoZoom}%</output></label>
        <label className="photo-range">Angle <input type="range" min="0" max="359" value={photoAngle} onChange={(event) => setPhotoAngle(Number(event.target.value))} /><output>{photoAngle}°</output></label>
        <button type="button" className="photo-reset" onClick={() => { setPhotoZoom(100); setPhotoAngle(18); setPhotoOrbit(true); }}>Reset camera</button>
      </div>}
      {toast && <div className="career-toast" role="status">✦ {toast}</div>}
      <div className="drive-controls" aria-label="Driving controls">
        <button type="button" aria-label="Accelerate" onPointerDown={(event) => { event.preventDefault(); pressControl('w'); }} onPointerUp={() => releaseControl('w')} onPointerLeave={() => releaseControl('w')} onPointerCancel={() => releaseControl('w')}>▲</button>
        <button type="button" aria-label="Steer left" onPointerDown={(event) => { event.preventDefault(); pressControl('a'); }} onPointerUp={() => releaseControl('a')} onPointerLeave={() => releaseControl('a')} onPointerCancel={() => releaseControl('a')}>◀</button>
        <button type="button" aria-label="Brake and reverse" onPointerDown={(event) => { event.preventDefault(); pressControl('s'); }} onPointerUp={() => releaseControl('s')} onPointerLeave={() => releaseControl('s')} onPointerCancel={() => releaseControl('s')}>▼</button>
        <button type="button" aria-label="Steer right" onPointerDown={(event) => { event.preventDefault(); pressControl('d'); }} onPointerUp={() => releaseControl('d')} onPointerLeave={() => releaseControl('d')} onPointerCancel={() => releaseControl('d')}>▶</button>
        <button type="button" className="drive-boost" aria-label="Boost" onPointerDown={(event) => { event.preventDefault(); pressControl('shift'); }} onPointerUp={() => releaseControl('shift')} onPointerLeave={() => releaseControl('shift')} onPointerCancel={() => releaseControl('shift')}>BOOST</button>
      </div>
      {photoMode && <div className="career-photo-badge" role="status">PHOTO MODE · drag to frame · driving paused</div>}
      {rocketExploring ? <article className="career-card rocket-explore-card">
        <div className="career-card-top"><span className="career-type project-type">DEEP-SPACE EXPLORER</span><span className="career-date">MISSION READY</span></div>
        <h3>Explore the universe</h3><p className="career-company">Your next stop: the stars</p>
        <p className="career-summary">A compact explorer rocket is waiting at the launch ring. Each project is its own planet with a glowing orbital ring and companion moon. Launch the rocket, orbit the scene, and explore the starfield and nebulae.</p>
        <div className="career-card-bottom"><span>STARFIELD · NEBULAE · ORBITAL STATIONS</span><nav className="rocket-actions"><button type="button" className="rocket-return" onClick={() => setRocketLaunched((value) => !value)}>{rocketLaunched ? 'Dock rocket' : 'Launch rocket'}</button><button type="button" className="rocket-return" onClick={() => setRocketExploring(false)}>Return to career route</button></nav></div>
      </article> : <article className="career-card" key={selected.id}>
        <div className="career-card-top"><span className={selected.type === 'ROLE' ? 'career-type role-type' : 'career-type project-type'}>{selected.type === 'ROLE' ? 'CAREER MILESTONE' : 'FEATURED PROJECT'}</span><span className="career-date">{selected.date}</span></div>
        <h3>{selected.title}</h3><p className="career-company">{selected.company}</p><p className="career-summary">{selected.summary}</p>
        <div className="career-card-bottom"><span>{selected.skills}</span><nav aria-label="Career milestones">
          <button type="button" aria-label="Previous milestone" onClick={() => selectNext(-1)}>←</button><span>{STOPS.findIndex((stop) => stop.id === selected.id) + 1} / {STOPS.length}</span><button type="button" aria-label="Next milestone" onClick={() => selectNext(1)}>→</button>
        </nav></div>
      </article>}
    </section>
  );
};

export default NeonMaze;
