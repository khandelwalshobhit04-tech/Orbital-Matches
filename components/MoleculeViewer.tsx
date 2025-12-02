import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

interface MoleculeViewerProps {
  hybridization: string;
}

const MoleculeViewer: React.FC<MoleculeViewerProps> = ({ hybridization }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const animationFrameId = useRef<number>(0);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Setup Scene ---
    const scene = new THREE.Scene();
    scene.background = null; 
    sceneRef.current = scene;

    // --- Setup Camera ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 2, 7);
    cameraRef.current = camera;

    // --- Setup Renderer ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- Controls ---
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enableZoom = true;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.5;
    controlsRef.current = controls;

    // --- Lighting ---
    // Ambient light for general illumination
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // Main directional light (sun)
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight.position.set(5, 10, 7);
    dirLight.castShadow = true;
    scene.add(dirLight);
    
    // Rim light/Back light for definition
    const backLight = new THREE.DirectionalLight(0x6366f1, 0.5);
    backLight.position.set(-5, 0, -5);
    scene.add(backLight);

    // Fill light
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
    fillLight.position.set(0, -5, 5);
    scene.add(fillLight);

    // --- Resize Handler ---
    const handleResize = () => {
      if (!containerRef.current || !cameraRef.current || !rendererRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // --- Animation Loop ---
    const animate = () => {
      animationFrameId.current = requestAnimationFrame(animate);
      if (controlsRef.current) controlsRef.current.update();
      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
    };
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId.current);
      if (rendererRef.current && containerRef.current) {
        containerRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
    };
  }, []);

  // --- Update Geometry on Prop Change ---
  useEffect(() => {
    if (!sceneRef.current) return;
    const scene = sceneRef.current;

    // Clear previous meshes
    const meshesToRemove: THREE.Object3D[] = [];
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh || child instanceof THREE.Group) {
        meshesToRemove.push(child);
      }
    });
    meshesToRemove.forEach((mesh) => scene.remove(mesh));

    const group = new THREE.Group();

    // Shared Geometry for Lobes
    // Create a "balloon" shape using a sphere
    const lobeGeo = new THREE.SphereGeometry(1, 64, 64);
    // Scale it to be elongated and slightly fatter at the end
    lobeGeo.scale(0.65, 1.4, 0.65);
    // Move pivot to the narrow end
    lobeGeo.translate(0, 1.4, 0);

    // Colors based on user preference
    // Magenta/Pink for standard/equatorial
    const COLOR_MAIN = 0xfc03db; // Hot Pink
    // Blue for Axial Top
    const COLOR_TOP = 0x3b82f6; // Blue 500
    // Green for Axial Bottom
    const COLOR_BOTTOM = 0x22c55e; // Green 500
    // Yellow for S orbital
    const COLOR_S = 0xeab308;
    // Light Blue for P orbital
    const COLOR_P = 0x60a5fa;
    // Red for D orbital
    const COLOR_D = 0xf43f5e;

    // Material Helper
    const createMaterial = (color: number) => {
        return new THREE.MeshPhysicalMaterial({
            color: color,
            roughness: 0.3,
            metalness: 0.1,
            clearcoat: 0.1,
            clearcoatRoughness: 0.2,
        });
    };

    const createLobe = (direction: THREE.Vector3, color: number) => {
      const material = createMaterial(color);
      const mesh = new THREE.Mesh(lobeGeo, material);
      
      const axis = new THREE.Vector3(0, 1, 0);
      // If direction is (0,1,0), quaternion is identity. 
      // If direction is (0,-1,0), setFromUnitVectors might be unstable, handle explicitly if needed
      if (direction.y === -1 && direction.x === 0 && direction.z === 0) {
          mesh.rotation.x = Math.PI;
      } else {
          const quaternion = new THREE.Quaternion().setFromUnitVectors(axis, direction.normalize());
          mesh.setRotationFromQuaternion(quaternion);
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    // --- Generate Orbitals ---
    let isSphere = false;

    if (hybridization === 's') {
      const sGeo = new THREE.SphereGeometry(1.3, 64, 64);
      const sMesh = new THREE.Mesh(sGeo, createMaterial(COLOR_S));
      sMesh.castShadow = true;
      sMesh.receiveShadow = true;
      group.add(sMesh);
    } 
    else if (hybridization === 'p') {
      // Unhybridized P: Dumbbell shape
      group.add(createLobe(new THREE.Vector3(0, 1, 0), COLOR_P));
      group.add(createLobe(new THREE.Vector3(0, -1, 0), COLOR_P));
    }
    else if (hybridization === 'd') {
      // 4-lobed clover (dx2-y2 style for viz)
      const dirs = [
          new THREE.Vector3(1, 1, 0), new THREE.Vector3(-1, -1, 0),
          new THREE.Vector3(-1, 1, 0), new THREE.Vector3(1, -1, 0)
      ];
      dirs.forEach(d => group.add(createLobe(d, COLOR_D)));
    }
    else if (hybridization === 'sp') {
      // Linear
      group.add(createLobe(new THREE.Vector3(1, 0, 0), COLOR_MAIN));
      group.add(createLobe(new THREE.Vector3(-1, 0, 0), COLOR_MAIN));
    } 
    else if (hybridization === 'sp²') {
      // Trigonal Planar
      const dirs = [
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(Math.sin(Math.PI * 2 / 3), Math.cos(Math.PI * 2 / 3), 0),
        new THREE.Vector3(Math.sin(Math.PI * 4 / 3), Math.cos(Math.PI * 4 / 3), 0)
      ];
      dirs.forEach(d => group.add(createLobe(d, COLOR_MAIN)));
    } 
    else if (hybridization === 'sp³') {
      // Tetrahedral
      const a = 1;
      const dirs = [
        new THREE.Vector3(a, a, a),
        new THREE.Vector3(-a, -a, a),
        new THREE.Vector3(-a, a, -a),
        new THREE.Vector3(a, -a, -a)
      ];
      dirs.forEach(d => group.add(createLobe(d, COLOR_MAIN)));
    } 
    else if (hybridization === 'sp³d') {
      // Trigonal Bipyramidal
      // Axial: Top/Bottom (Blue/Green)
      group.add(createLobe(new THREE.Vector3(0, 1, 0), COLOR_TOP));
      group.add(createLobe(new THREE.Vector3(0, -1, 0), COLOR_BOTTOM));
      
      // Equatorial: Triangle (Pink)
      const eqDirs = [
        new THREE.Vector3(1, 0, 0),
        new THREE.Vector3(-0.5, 0, Math.sqrt(3)/2),
        new THREE.Vector3(-0.5, 0, -Math.sqrt(3)/2),
      ];
      eqDirs.forEach(d => group.add(createLobe(d, COLOR_MAIN)));
    } 
    else if (hybridization === 'sp³d²') {
      // Octahedral
      // Axial (Blue/Green)
      group.add(createLobe(new THREE.Vector3(0, 1, 0), COLOR_TOP));
      group.add(createLobe(new THREE.Vector3(0, -1, 0), COLOR_BOTTOM));
      
      // Equatorial (Pink) - Square Plane
      const eqDirs = [
        new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1)
      ];
      eqDirs.forEach(d => group.add(createLobe(d, COLOR_MAIN)));
    }

    // Add a tiny nucleus center to hide seams
    if (hybridization !== '—') {
        const nucleus = new THREE.Mesh(
            new THREE.SphereGeometry(0.35, 16, 16), 
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        group.add(nucleus);
    }

    scene.add(group);

  }, [hybridization]);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full cursor-move touch-none"
      title="Drag to rotate structure"
    />
  );
};

export default MoleculeViewer;