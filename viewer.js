import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const UNITS = {
  unit1: "assets/unit1.glb",
  unit2: "assets/unit2.glb",
  unit3: "assets/unit3.glb",
};

const STAGE = 0xfaf8f5;
const METAL_NAME = /steel|chrome|alu|brass|copper|mirror|stainless|metal/i;

const canvas = document.getElementById("space-viewer");
const statusEl = document.getElementById("viewer-status");
const cache = {};
const loader = new GLTFLoader();

let renderer;
let scene;
let camera;
let controls;
let currentKey = "unit1";
let currentRoot = null;
let frameId = 0;
let hemiLight;
let keyLight;
let fillLight;
let rimLight;
let ground;

function isCeilingMesh(name) {
  return /ceiling/i.test(name || "");
}

function hideCeilings(root) {
  root.traverse(function (obj) {
    if (!obj.isMesh) return;
    const meshName = obj.name || "";
    const parentName = obj.parent && obj.parent.name ? obj.parent.name : "";
    if (isCeilingMesh(meshName) || isCeilingMesh(parentName)) {
      obj.visible = false;
    }
  });
}

function enhanceMaterial(mat) {
  if (!mat || !(mat.isMeshStandardMaterial || mat.isMeshPhysicalMaterial)) return;
  mat.envMapIntensity = 0.85;

  const name = mat.name || "";
  const looksMetal = METAL_NAME.test(name);
  if (!looksMetal && mat.metalness > 0.2 && mat.roughness >= 0.4) {
    mat.metalness = Math.min(mat.metalness, 0.08);
  }

  if (mat.color) {
    const hsl = { h: 0, s: 0, l: 0 };
    mat.color.getHSL(hsl, THREE.SRGBColorSpace);
    if (hsl.s < 0.12 && hsl.l > 0.52) {
      const nextL = hsl.l < 0.78 ? Math.min(hsl.l + 0.06, 0.84) : Math.min(hsl.l, 0.9);
      mat.color.setHSL(0.09, Math.min(Math.max(hsl.s, 0.03), 0.08), nextL, THREE.SRGBColorSpace);
    } else if (hsl.l > 0.08 && hsl.l < 0.74) {
      const lift = hsl.l < 0.32 ? 0.08 : 0.05;
      const sat = hsl.s > 0.08 ? Math.min(hsl.s * 1.15, 1) : hsl.s;
      mat.color.setHSL(hsl.h, sat, Math.min(hsl.l + lift, 0.82), THREE.SRGBColorSpace);
    } else if (hsl.s > 0.08) {
      mat.color.setHSL(hsl.h, Math.min(hsl.s * 1.15, 1), hsl.l, THREE.SRGBColorSpace);
    }
  }

  mat.needsUpdate = true;
}

function enhanceMaterials(root) {
  const seen = new Set();
  root.traverse(function (obj) {
    if (!obj.isMesh) return;
    obj.castShadow = true;
    obj.receiveShadow = true;
    const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
    materials.forEach(function (mat) {
      if (!mat || seen.has(mat.uuid)) return;
      seen.add(mat.uuid);
      enhanceMaterial(mat);
    });
  });
}

function setStatus(visible) {
  if (!statusEl) return;
  statusEl.classList.toggle("is-hidden", !visible);
}

function placeLights(center, maxDim) {
  hemiLight.position.copy(center);

  keyLight.position.set(
    center.x + maxDim * 1.35,
    center.y + maxDim * 2.15,
    center.z + maxDim * 1.05
  );
  keyLight.target.position.copy(center);
  keyLight.target.updateMatrixWorld();
  keyLight.shadow.camera.near = 0.2;
  keyLight.shadow.camera.far = maxDim * 8;
  keyLight.shadow.camera.left = -maxDim * 1.6;
  keyLight.shadow.camera.right = maxDim * 1.6;
  keyLight.shadow.camera.top = maxDim * 1.6;
  keyLight.shadow.camera.bottom = -maxDim * 1.6;
  keyLight.shadow.camera.updateProjectionMatrix();

  fillLight.position.set(
    center.x - maxDim * 1.55,
    center.y + maxDim * 1.15,
    center.z - maxDim * 1.25
  );
  fillLight.target.position.copy(center);
  fillLight.target.updateMatrixWorld();

  rimLight.position.set(
    center.x - maxDim * 0.35,
    center.y + maxDim * 1.45,
    center.z - maxDim * 1.85
  );
  rimLight.target.position.copy(center);
  rimLight.target.updateMatrixWorld();
}

function placeGround(box) {
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const radius = Math.max(size.x, size.z) * 0.72;
  ground.scale.set(radius, radius, 1);
  ground.position.set(center.x, box.min.y - 0.01, center.z);
}

function resize() {
  if (!renderer || !camera || !canvas) return;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth;
  const height = canvas.clientHeight || canvas.parentElement.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / Math.max(height, 1);
  if (currentRoot) frameModel(currentRoot);
  else camera.updateProjectionMatrix();
}

function frameModel(root) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z, 1);
  const aspect = camera.aspect || 1;
  const pad = 1.16;

  camera.near = 0.1;
  camera.far = maxDim * 20;
  camera.zoom = 1;

  const elevation = THREE.MathUtils.degToRad(38);
  const azimuth = THREE.MathUtils.degToRad(45);
  const radius = maxDim * 2.4;
  camera.position.set(
    center.x + radius * Math.cos(elevation) * Math.sin(azimuth),
    center.y + radius * Math.sin(elevation),
    center.z + radius * Math.cos(elevation) * Math.cos(azimuth)
  );
  camera.lookAt(center);
  camera.updateMatrixWorld();

  const corners = [
    new THREE.Vector3(box.min.x, box.min.y, box.min.z),
    new THREE.Vector3(box.min.x, box.min.y, box.max.z),
    new THREE.Vector3(box.min.x, box.max.y, box.min.z),
    new THREE.Vector3(box.min.x, box.max.y, box.max.z),
    new THREE.Vector3(box.max.x, box.min.y, box.min.z),
    new THREE.Vector3(box.max.x, box.min.y, box.max.z),
    new THREE.Vector3(box.max.x, box.max.y, box.min.z),
    new THREE.Vector3(box.max.x, box.max.y, box.max.z),
  ];
  let maxX = 0.5;
  let maxY = 0.5;
  corners.forEach(function (corner) {
    const view = corner.clone().applyMatrix4(camera.matrixWorldInverse);
    maxX = Math.max(maxX, Math.abs(view.x));
    maxY = Math.max(maxY, Math.abs(view.y));
  });

  let halfH = maxY * pad;
  let halfW = maxX * pad;
  if (halfW / halfH > aspect) halfH = halfW / aspect;
  else halfW = halfH * aspect;

  camera.left = -halfW;
  camera.right = halfW;
  camera.top = halfH;
  camera.bottom = -halfH;
  camera.updateProjectionMatrix();

  controls.target.copy(center);
  controls.minZoom = 0.55;
  controls.maxZoom = 3.2;
  controls.update();

  placeLights(center, maxDim);
  placeGround(box);
}

function showModel(root) {
  if (currentRoot) scene.remove(currentRoot);
  currentRoot = root;
  scene.add(root);
  frameModel(root);
  setStatus(false);
}

function loadUnit(key) {
  currentKey = key;
  setStatus(true);
  if (cache[key]) {
    showModel(cache[key]);
    return;
  }
  loader.load(
    UNITS[key],
    function (gltf) {
      const root = gltf.scene;
      hideCeilings(root);
      enhanceMaterials(root);
      cache[key] = root;
      if (currentKey === key) showModel(root);
    },
    undefined,
    function () {
      setStatus(true);
    }
  );
}

function animate() {
  frameId = requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

function init() {
  if (!canvas) return;

  renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: false,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(STAGE, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping =
    THREE.NeutralToneMapping !== undefined
      ? THREE.NeutralToneMapping
      : THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(STAGE);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  scene.environment = pmrem.fromScene(roomEnv, 0.04).texture;
  scene.environmentIntensity = 0.18;
  roomEnv.dispose();
  pmrem.dispose();

  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.aspect = 1;

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.screenSpacePanning = false;

  hemiLight = new THREE.HemisphereLight(0xfffdf8, 0xf0e6da, 1.35);
  scene.add(hemiLight);

  keyLight = new THREE.DirectionalLight(0xfff7ea, 1.6);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 4;
  scene.add(keyLight);
  scene.add(keyLight.target);

  fillLight = new THREE.DirectionalLight(0xf2f7ff, 0.75);
  scene.add(fillLight);
  scene.add(fillLight.target);

  rimLight = new THREE.DirectionalLight(0xfff0db, 0.45);
  scene.add(rimLight);
  scene.add(rimLight.target);

  ground = new THREE.Mesh(
    new THREE.CircleGeometry(1, 64),
    new THREE.ShadowMaterial({ opacity: 0.16 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  resize();
  loadUnit("unit1");
  animate();

  window.addEventListener("resize", resize);
  window.SoHouseViewer = {
    show: function (key) {
      if (!UNITS[key]) return;
      loadUnit(key);
    },
    ready: function () {
      return !!currentRoot;
    },
    current: function () {
      return currentKey;
    },
  };
}

init();
