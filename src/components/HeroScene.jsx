import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';

function FloatingMesh({ mouse, paused }) {
    const groupRef = useRef();
    const icoRef = useRef();
    const icoOutRef = useRef();
    const ring1Ref = useRef();
    const ring2Ref = useRef();
    const ring3Ref = useRef();

    useFrame(({ clock }) => {
        if (paused) return;
        const t = clock.getElapsedTime();

        if (groupRef.current) {
            groupRef.current.rotation.x += (-mouse.current.y * 0.18 - groupRef.current.rotation.x) * 0.025;
            groupRef.current.rotation.y += (mouse.current.x * 0.18 - groupRef.current.rotation.y) * 0.025;
        }
        if (icoRef.current) {
            icoRef.current.rotation.x = t * 0.09;
            icoRef.current.rotation.y = t * 0.14;
            icoRef.current.rotation.z = t * 0.05;
        }
        if (icoOutRef.current) {
            icoOutRef.current.rotation.x = -t * 0.06;
            icoOutRef.current.rotation.y = t * 0.08;
            icoOutRef.current.rotation.z = t * 0.04;
        }
        if (ring1Ref.current) {
            ring1Ref.current.rotation.z = t * 0.1;
        }
        if (ring2Ref.current) {
            ring2Ref.current.rotation.x = t * 0.08;
        }
        if (ring3Ref.current) {
            ring3Ref.current.rotation.y = t * 0.07;
            ring3Ref.current.rotation.z = -t * 0.05;
        }
    });

    return (
        <group ref={groupRef} position={[1.6, 0.1, 0]}>
            {/* Core wireframe icosahedron */}
            <mesh ref={icoRef}>
                <icosahedronGeometry args={[1.1, 1]} />
                <meshBasicMaterial color="#ff4a3d" wireframe transparent opacity={0.22} />
            </mesh>

            {/* Outer softer icosahedron */}
            <mesh ref={icoOutRef} scale={1.55}>
                <icosahedronGeometry args={[1.1, 2]} />
                <meshBasicMaterial color="#ff4a3d" wireframe transparent opacity={0.07} />
            </mesh>

            {/* Orbital ring 1 — primary, wide */}
            <mesh ref={ring1Ref} rotation={[Math.PI * 0.38, 0, Math.PI * 0.08]}>
                <torusGeometry args={[2.5, 0.013, 2, 160]} />
                <meshBasicMaterial color="#ff6a5e" transparent opacity={0.18} />
            </mesh>

            {/* Orbital ring 2 — tighter, different plane */}
            <mesh ref={ring2Ref} rotation={[Math.PI * 0.12, Math.PI * 0.28, 0]}>
                <torusGeometry args={[1.95, 0.011, 2, 128]} />
                <meshBasicMaterial color="#ff4a3d" transparent opacity={0.14} />
            </mesh>

            {/* Orbital ring 3 — smallest, fastest */}
            <mesh ref={ring3Ref} rotation={[Math.PI * 0.6, Math.PI * 0.15, 0]}>
                <torusGeometry args={[1.5, 0.009, 2, 96]} />
                <meshBasicMaterial color="#ff8c7a" transparent opacity={0.1} />
            </mesh>

            <ambientLight intensity={0.3} />
            <pointLight position={[2, 2, 3]} intensity={1.2} color="#ff4a3d" distance={12} />
        </group>
    );
}

export default function HeroScene({ paused }) {
    const mouse = useRef({ x: 0, y: 0 });
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const handleMove = e => {
            mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('pointermove', handleMove, { passive: true });
        return () => window.removeEventListener('pointermove', handleMove);
    }, []);

    if (reduceMotion) return null;

    return (
        <div className="hero-scene" aria-hidden="true">
            <Canvas
                camera={{ fov: 48, position: [0, 0, 10] }}
                dpr={[1, 1.5]}
                gl={{ antialias: false, alpha: true }}
            >
                <FloatingMesh mouse={mouse} paused={paused} />
            </Canvas>
        </div>
    );
}
