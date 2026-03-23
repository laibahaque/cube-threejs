import { useLoader } from "@react-three/fiber";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Cube() {
  const meshRef = useRef();

  const textures = useLoader(THREE.TextureLoader, [
    "/public/textures/girl-profile.jpg", // right
    "/public/textures/code.jpg", // left
    "/public/textures/tom.jpg", // top
    "/public/textures/motivation.jpg", // bottom
    "/public/textures/err.jpg", // front
    "/public/textures/profile.jpg", // back
  ]);

  useFrame(() => {
    meshRef.current.rotation.x += 0.01;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[2, 2, 2]} />
      {textures.map((texture, index) => (
        <meshBasicMaterial key={index} map={texture} attach={`material-${index}`} />
      ))}
    </mesh>
  );
}
