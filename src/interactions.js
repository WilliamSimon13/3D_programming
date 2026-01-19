import * as THREE from "three";
import { createSofa, createTable, createChair } from "./furniture.js";

const ROOM_LIMIT = 7.5;

const Interactions = {
  scene: null,
  camera: null,
  renderer: null,
  raycaster: null,
  mouse: null,
  plane: null,

  furniture: [],
  selected: null,
  outline: null,
  dragging: false,

  init(scene, camera, renderer, controls) {
    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.controls = controls;

    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

    renderer.domElement.addEventListener("mousedown", this.onDown.bind(this));
    renderer.domElement.addEventListener("mousemove", this.onMove.bind(this));
    renderer.domElement.addEventListener("mouseup", this.onUp.bind(this));
  },

  create(type) {
    let obj;
    if (type === "sofa") obj = createSofa();
    if (type === "table") obj = createTable();
    if (type === "chair") obj = createChair();

    obj.userData.furniture = true;
    obj.position.set(0, 0, 0);

    this.scene.add(obj);
    this.furniture.push(obj);
  },

  onDown(e) {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const hits = this.raycaster.intersectObjects(this.furniture, true);

    if (hits.length > 0) {
      this.selected = hits[0].object;
      while (this.selected.parent && !this.selected.userData.furniture) {
        this.selected = this.selected.parent;
      }

      this.controls.enabled = false;
      this.dragging = true;

      if (this.outline) this.scene.remove(this.outline);
      this.outline = new THREE.Box3Helper(
        new THREE.Box3().setFromObject(this.selected),
        0xffff00
      );
      this.scene.add(this.outline);
    }
  },

  onMove(e) {
    if (!this.dragging || !this.selected) return;

    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const point = new THREE.Vector3();
    this.raycaster.ray.intersectPlane(this.plane, point);

    point.x = THREE.MathUtils.clamp(point.x, -ROOM_LIMIT, ROOM_LIMIT);
    point.z = THREE.MathUtils.clamp(point.z, -ROOM_LIMIT, ROOM_LIMIT);

    this.selected.position.copy(point);
    this.outline.box.setFromObject(this.selected);
  },

  onUp() {
    this.dragging = false;
    this.controls.enabled = true;
  },

  deleteSelected() {
    if (!this.selected) return;
    this.scene.remove(this.selected);
    this.furniture = this.furniture.filter(f => f !== this.selected);
    this.selected = null;
    if (this.outline) this.scene.remove(this.outline);
  },

  changeColor(color) {
    if (!this.selected) return;
    this.selected.traverse(c => {
      if (c.isMesh && c.material.color) {
        c.material.color.set(color);
      }
    });
  },

  replace(type) {
    if (!this.selected) return;
    const pos = this.selected.position.clone();
    this.deleteSelected();
    this.create(type);
    this.furniture[this.furniture.length - 1].position.copy(pos);
  },

  reset() {
    this.furniture.forEach(f => this.scene.remove(f));
    this.furniture = [];
    this.selected = null;
    if (this.outline) this.scene.remove(this.outline);
  },

  save() {
    const data = this.furniture.map(f => ({
      type: f.userData.type,
      pos: f.position,
      rot: f.rotation
    }));
    localStorage.setItem("layout", JSON.stringify(data));
  },

  load() {
    const data = JSON.parse(localStorage.getItem("layout"));
    if (!data) return;
    this.reset();
    data.forEach(d => {
      this.create(d.type);
      const obj = this.furniture[this.furniture.length - 1];
      obj.position.copy(d.pos);
      obj.rotation.copy(d.rot);
    });
  }
};

export { Interactions };
