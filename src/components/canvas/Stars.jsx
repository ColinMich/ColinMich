import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points } from "@react-three/drei/core/Points.js";
import { PointMaterial } from "@react-three/drei/core/PointMaterial.js";
import * as random from "maath/random/dist/maath-random.esm";
import { useReducedMotion } from "framer-motion";

const Stars = (props) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef();
  const [sphere] = useState(() => random.inSphere(new Float32Array(5000 * 3), { radius: 1.2 }));

  useFrame((state, delta) => {
    if (!reduceMotion) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#f272c8'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const reduceMotion = useReducedMotion();
  return (
    <div className='w-full h-auto absolute inset-0 z-[-1]'>
      <Canvas frameloop={reduceMotion ? "demand" : "always"} dpr={reduceMotion ? 1 : [1, 1.5]} camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
