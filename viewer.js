import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const UNITS = {
  unit1: "assets/unit1.glb",
  unit2: "assets/unit2.glb",
  unit3: "assets/unit3.glb",
};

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

function setStatus(visible) {
  if (!statusEl) return;
  statusEl.classList.toggle("is-hidden", !visible);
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
  const pad = 1.28;
  const halfH = (maxDim * pad) / 2;
  const halfW = halfH * aspect;

  camera.left = -halfW;
  camera.right = halfW;
  camera.top = halfH;
  camera.bottom = -halfH;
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
  camera.updateProjectionMatrix();

  controls.target.copy(center);
  controls.minZoom = 0.55;
  controls.maxZoom = 3.2;
  controls.update();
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
  renderer.setClearColor(0xffffff, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);

  camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.aspect = 1;

  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.screenSpacePanning = false;

  scene.add(new THREE.AmbientLight(0xffffff, 0.92));
  const key = new THREE.DirectionalLight(0xffffff, 0.85);
  key.position.set(6, 10, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.35);
  fill.position.set(-5, 4, -6);
  scene.add(fill);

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
