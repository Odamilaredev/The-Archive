import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MoleculeViewer({ molecule, width = 360, height = 280 }) {
  const mountRef = useRef(null);
  const sceneRef = useRef({});

  useEffect(() => {
    if (!mountRef.current || !molecule) return;

    const mount = mountRef.current;
    const w = mount.clientWidth || width;
    const h = mount.clientHeight || height;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.z = 5;

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);
    const pointLight = new THREE.PointLight(0x2EC4B6, 0.8, 20);
    pointLight.position.set(-3, 3, 3);
    scene.add(pointLight);

    // Group for molecule
    const group = new THREE.Group();
    scene.add(group);

    // Atoms
    molecule.atoms.forEach(atom => {
      const geo = new THREE.SphereGeometry(atom.radius, 32, 32);
      const mat = new THREE.MeshPhongMaterial({
        color: new THREE.Color(atom.color),
        shininess: 90,
        specular: new THREE.Color(0x444444),
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...atom.pos);
      group.add(mesh);
    });

    // Bonds
    molecule.bonds.forEach(([i, j]) => {
      const a = molecule.atoms[i];
      const b = molecule.atoms[j];
      const start = new THREE.Vector3(...a.pos);
      const end   = new THREE.Vector3(...b.pos);
      const dir = new THREE.Vector3().subVectors(end, start);
      const len = dir.length();
      const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);

      const geo = new THREE.CylinderGeometry(0.08, 0.08, len, 12);
      const mat = new THREE.MeshPhongMaterial({ color: 0x8BAABF, shininess: 40 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(mid);
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0), dir.normalize());
      group.add(mesh);
    });

    // Mouse rotation
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    const onDown = e => { isDragging = true; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onUp   = () => { isDragging = false; };
    const onMove = e => {
      if (!isDragging) return;
      const dx = (e.clientX - prevMouse.x) * 0.01;
      const dy = (e.clientY - prevMouse.y) * 0.01;
      group.rotation.y += dx;
      group.rotation.x += dy;
      prevMouse = { x: e.clientX, y: e.clientY };
    };
    mount.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('mousemove', onMove);

    // Touch
    const onTouchStart = e => { isDragging = true; prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
    const onTouchMove  = e => {
      if (!isDragging) return;
      const dx = (e.touches[0].clientX - prevMouse.x) * 0.01;
      const dy = (e.touches[0].clientY - prevMouse.y) * 0.01;
      group.rotation.y += dx;
      group.rotation.x += dy;
      prevMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };
    mount.addEventListener('touchstart', onTouchStart);
    mount.addEventListener('touchmove', onTouchMove);
    mount.addEventListener('touchend', onUp);

    // Animation loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isDragging) group.rotation.y += 0.005;
      renderer.render(scene, camera);
    };
    animate();

    sceneRef.current = { renderer, animId };

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('mousemove', onMove);
      mount.removeEventListener('touchstart', onTouchStart);
      mount.removeEventListener('touchmove', onTouchMove);
      mount.removeEventListener('touchend', onUp);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [molecule]);

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: `${height}px`, cursor: 'grab', borderRadius: 'var(--radius-md)' }}
    />
  );
}
