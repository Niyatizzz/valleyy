// === Scene, Camera, Renderer Setup ===
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfd1e5, 10, 80);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  200
);
camera.position.set(0, 5, 20);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("#bg"),
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;

// === Controls ===
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// === Lighting ===
const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xfff9e3, 1);
sunLight.position.set(10, 20, 10);
sunLight.castShadow = true;
scene.add(sunLight);

// === Ground (Procedural Hill/Valley Terrain) ===
const groundGeo = new THREE.PlaneGeometry(100, 100, 200, 200);
const groundMat = new THREE.MeshStandardMaterial({
  color: 0x228b22,
  roughness: 1,
});

for (let i = 0; i < groundGeo.attributes.position.count; i++) {
  const y = Math.sin(i * 0.3) * 0.5 + Math.random() * 0.3;
  groundGeo.attributes.position.setY(i, y);
}
groundGeo.computeVertexNormals();

const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// === Flowers (Procedural Stems + Petals) ===
function createFlower(x, z) {
  const stemGeo = new THREE.CylinderGeometry(0.02, 0.02, 0.5);
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x2e8b57 });
  const stem = new THREE.Mesh(stemGeo, stemMat);
  stem.position.set(x, 0.25, z);

  const petalGeo = new THREE.SphereGeometry(0.1, 8, 8);
  const petalMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(`hsl(${Math.random() * 360}, 80%, 60%)`),
    emissive: 0x110000,
  });

  const petals = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Mesh(petalGeo, petalMat);
    const angle = (i / 5) * Math.PI * 2;
    p.position.set(Math.cos(angle) * 0.15, 0.5, Math.sin(angle) * 0.15);
    petals.add(p);
  }

  const centerGeo = new THREE.SphereGeometry(0.05, 8, 8);
  const centerMat = new THREE.MeshStandardMaterial({ color: 0xffff00 });
  const center = new THREE.Mesh(centerGeo, centerMat);
  center.position.y = 0.5;
  petals.add(center);

  const flower = new THREE.Group();
  flower.add(stem);
  flower.add(petals);
  return flower;
}

for (let i = 0; i < 150; i++) {
  const x = (Math.random() - 0.5) * 50;
  const z = (Math.random() - 0.5) * 50;
  if (Math.random() > 0.3) {
    scene.add(createFlower(x, z));
  }
}

// === Waterfall (Procedural Animated Shader) ===
const waterGeo = new THREE.PlaneGeometry(5, 8, 32, 32);
const waterMat = new THREE.ShaderMaterial({
  uniforms: {
    time: { value: 0.0 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
    }
  `,
  fragmentShader: `
    uniform float time;
    varying vec2 vUv;
    void main() {
      float wave = sin(vUv.y * 20.0 + time * 5.0) * 0.1;
      vec3 color = mix(vec3(0.0, 0.5, 1.0), vec3(0.7, 0.9, 1.0), vUv.y + wave);
      gl_FragColor = vec4(color, 0.9);
    }
  `,
  transparent: true,
});
const waterfall = new THREE.Mesh(waterGeo, waterMat);
waterfall.position.set(0, 4, -15);
scene.add(waterfall);

// === Rocks around Waterfall ===
for (let i = 0; i < 20; i++) {
  const rockGeo = new THREE.DodecahedronGeometry(Math.random() * 0.5 + 0.2);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x808080 });
  const rock = new THREE.Mesh(rockGeo, rockMat);
  rock.position.set(Math.random() * 6 - 3, 0, -13 + Math.random() * 2);
  rock.castShadow = true;
  scene.add(rock);
}

// === Animation Loop ===
function animate(time) {
  requestAnimationFrame(animate);
  controls.update();
  waterMat.uniforms.time.value = time * 0.001;
  renderer.render(scene, camera);
}
animate();

// === Responsive Resize ===
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
