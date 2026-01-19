import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import { createRoom } from "./room.js";
import { Interactions } from "./interactions.js";

let scene, camera, renderer, controls;

init();
animate();

function init() {
  // ===== SCENE =====
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf0f0f0);

  // ===== CAMERA =====
  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.set(0, 7, 14);

  // ===== RENDERER =====
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  // ===== CONTROLS =====
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  // ===== LIGHT =====
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(5, 10, 7);
  scene.add(dirLight);

  // ===== ROOM =====
  createRoom(scene);

  // ===== INTERACTIONS =====
  Interactions.init(scene, camera, renderer, controls);

  // ===== DEFAULT FURNITURE =====
  Interactions.create("sofa");
  Interactions.create("table");
  Interactions.create("chair");

  window.addEventListener("resize", onResize);
}

/* ===== UI HOOKS (DOM READY) ===== */
window.addEventListener("DOMContentLoaded", () => {
  const typeSel = document.getElementById("furnitureType");
  const colorPicker = document.getElementById("colorPicker");

  const addBtn = document.getElementById("addBtn");
  const deleteBtn = document.getElementById("deleteBtn");
  const replaceBtn = document.getElementById("replaceBtn");
  const resetBtn = document.getElementById("resetBtn");
  const saveBtn = document.getElementById("saveBtn");
  const loadBtn = document.getElementById("loadBtn");

  addBtn.onclick = () => Interactions.create(typeSel.value);
  deleteBtn.onclick = () => Interactions.deleteSelected();
  replaceBtn.onclick = () => Interactions.replace(typeSel.value);
  resetBtn.onclick = () => Interactions.reset();
  saveBtn.onclick = () => Interactions.save();
  loadBtn.onclick = () => Interactions.load();

  colorPicker.oninput = e =>
    Interactions.changeColor(e.target.value);
});

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
