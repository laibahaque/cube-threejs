import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { PerspectiveCamera } from "three";

export default function Camera({ position = [0, 0, 10], fov = 45 }) {
  const { set } = useThree();

  useEffect(() => {
    const camera = new PerspectiveCamera(fov, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(...position);
    set({ camera });
  }, [position, fov, set]);

  return null; // Canvas mein render karne ki zarurat nahi
}
