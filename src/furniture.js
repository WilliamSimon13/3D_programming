import * as THREE from "three";

const loader = new THREE.TextureLoader();

// 👉 BẠN CHỈ CẦN THAY ẢNH TRONG assets/textures/
const materials = {
  sofa: new THREE.MeshStandardMaterial({
    map: loader.load("textures/sofa.jpg")
  }),
  table: new THREE.MeshStandardMaterial({
    map: loader.load("textures/table.jpg")
  }),
  chair: new THREE.MeshStandardMaterial({
    map: loader.load("/textures/chair.jpg")
  })
};

function markFurniture(obj, type) {
  obj.userData.furniture = true;
  obj.userData.type = type;
  obj.userData.id = Date.now() + Math.random();
}

/* ================= SOFA ================= */
export function createSofa() {
  const sofa = new THREE.Group();

  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.4, 1),
    materials.sofa
  );

  const back = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.6, 0.25),
    materials.sofa
  );
  back.position.set(0, 0.5, -0.38);

  const armL = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.5, 1),
    materials.sofa
  );
  armL.position.set(-1.12, 0.25, 0);

  const armR = armL.clone();
  armR.position.x = 1.12;

  sofa.add(seat, back, armL, armR);
  markFurniture(sofa, "sofa");

  return sofa;
}

/* ================= TABLE ================= */
export function createTable() {
  const table = new THREE.Group();

  const top = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.1, 1),
    materials.table
  );
  top.position.y = 0.55;

  const legGeo = new THREE.BoxGeometry(0.1, 0.5, 0.1);

  const legPositions = [
    [-0.65, 0.25, -0.4],
    [0.65, 0.25, -0.4],
    [-0.65, 0.25, 0.4],
    [0.65, 0.25, 0.4]
  ];

  legPositions.forEach(p => {
    const leg = new THREE.Mesh(legGeo, materials.table);
    leg.position.set(...p);
    table.add(leg);
  });

  table.add(top);
  markFurniture(table, "table");

  return table;
}

/* ================= CHAIR ================= */
export function createChair() {
  const chair = new THREE.Group();

  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.1, 0.6),
    materials.chair
  );
  seat.position.y = 0.45;

  const back = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 0.5, 0.1),
    materials.chair
  );
  back.position.set(0, 0.75, -0.25);

  const legGeo = new THREE.BoxGeometry(0.07, 0.45, 0.07);
  const legs = [
    [-0.25, 0.22, -0.25],
    [0.25, 0.22, -0.25],
    [-0.25, 0.22, 0.25],
    [0.25, 0.22, 0.25]
  ];

  legs.forEach(p => {
    const leg = new THREE.Mesh(legGeo, materials.chair);
    leg.position.set(...p);
    chair.add(leg);
  });

  chair.add(seat, back);
  markFurniture(chair, "chair");

  return chair;
}
