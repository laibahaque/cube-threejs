import { Canvas } from "@react-three/fiber";
import Cube from "../components/cube";
import Camera from "../components/CustomCamera";

export default function Scene() {
  return (
    <Canvas>
      <CustomCamera position={[0, 0, 10]} fov={45} />
      <ambientLight intensity={1} />
      <Cube />
    </Canvas>
  );
}
