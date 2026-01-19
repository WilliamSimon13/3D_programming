import * as THREE from "three";

export function createRoom(scene) {
  const loader = new THREE.TextureLoader();

  // ===== ROOM CONFIG =====
  const ROOM_SIZE = 16;
  const ROOM_HEIGHT = 6; // 🔺 TĂNG CHIỀU CAO
  const HALF = ROOM_SIZE / 2;

  // ===== TEXTURES =====
  const floorTexture = loader.load("/textures/floor.jpg");
  const wallTexture = loader.load("/textures/floor.jpg");
  const ceilingTexture = loader.load("/textures/floor.jpg");

  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(3, 3);

  wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(2, 2);

  // ===== FLOOR =====
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_SIZE, ROOM_SIZE),
    new THREE.MeshStandardMaterial({
      map: floorTexture,
      side: THREE.DoubleSide
    })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // ===== WALLS =====
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallTexture,
    side: THREE.DoubleSide
  });

  const wallGeo = new THREE.PlaneGeometry(ROOM_SIZE, ROOM_HEIGHT);

  const backWall = new THREE.Mesh(wallGeo, wallMat);
  backWall.position.set(0, ROOM_HEIGHT / 2, -HALF);

  const leftWall = new THREE.Mesh(wallGeo, wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-HALF, ROOM_HEIGHT / 2, 0);

  const rightWall = new THREE.Mesh(wallGeo, wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(HALF, ROOM_HEIGHT / 2, 0);

  // ===== CEILING =====
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM_SIZE, ROOM_SIZE),
    new THREE.MeshStandardMaterial({
      map: ceilingTexture,
      side: THREE.DoubleSide
    })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = ROOM_HEIGHT;

  scene.add(backWall, leftWall, rightWall, ceiling);
}
