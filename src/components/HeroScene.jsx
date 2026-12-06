import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

/* Build a rounded-rectangle phone body via ShapeGeometry */
function makePhoneShape(w, h, r) {
    const s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2);
    s.lineTo(w / 2 - r, -h / 2);
    s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    s.lineTo(-w / 2 + r, h / 2);
    s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r);
    s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    return s;
}

function PhoneModel({ mouse, paused }) {
    const groupRef = useRef();
    const screenRef = useRef();
    const ringRef1 = useRef();
    const ringRef2 = useRef();
    const ringRef3 = useRef();
    const velRef = useRef({ x: 0, y: 0, rot: 0 });
    const timeRef = useRef(0);

    const bodyShape = makePhoneShape(1.4, 2.6, 0.22);
    const extrudeSettings = { depth: 0.12, bevelEnabled: true, bevelSize: 0.04, bevelSegments: 8 };
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);

    const screenShape = makePhoneShape(1.1, 2.1, 0.12);
    const screenGeo = new THREE.ShapeGeometry(screenShape);

    useFrame((_, delta) => {
        if (paused || !groupRef.current) return;
        timeRef.current += delta;
        const t = timeRef.current;

        const targetX = mouse.current.y * 0.4;
        const targetY = mouse.current.x * 0.6;

        velRef.current.x += (targetX - velRef.current.x) * 0.03;
        velRef.current.y += (targetY - velRef.current.y) * 0.03;

        // Gentle bob + slight auto-tilt
        const bobY = Math.sin(t * 0.7) * 0.08;
        const bobRot = Math.sin(t * 0.5) * 0.03;

        groupRef.current.rotation.x = velRef.current.x + bobRot;
        groupRef.current.rotation.y = velRef.current.y + Math.sin(t * 0.4) * 0.04;
        groupRef.current.position.y = bobY;

        // Pulsing ring opacity
        const pulse = 0.3 + Math.sin(t * 1.1) * 0.15;
        if (ringRef1.current) ringRef1.current.material.opacity = pulse;
        if (ringRef2.current) ringRef2.current.material.opacity = pulse * 0.6;
        if (ringRef3.current) ringRef3.current.material.opacity = pulse * 0.35;

        // Screen glow shimmer
        if (screenRef.current) {
            screenRef.current.material.emissiveIntensity = 0.5 + Math.sin(t * 2.3) * 0.08;
        }
    });

    return (
        <group ref={groupRef}>
            {/* Phone body */}
            <mesh geometry={bodyGeo} position={[0, 0, -0.06]}>
                <meshStandardMaterial
                    color="#1a1a2e"
                    metalness={0.7}
                    roughness={0.25}
                    emissive="#0a0a1a"
                    emissiveIntensity={0.3}
                />
            </mesh>

            {/* Screen face */}
            <mesh ref={screenRef} geometry={screenGeo} position={[0, 0, 0.07]}>
                <meshStandardMaterial
                    color="#0d0d1a"
                    emissive="#ff4a3d"
                    emissiveIntensity={0.5}
                    roughness={0.1}
                    metalness={0.2}
                />
            </mesh>

            {/* Screen UI lines (simulating dashboard rows) */}
            {[0.6, 0.25, -0.1, -0.45, -0.75].map((y, i) => (
                <mesh key={i} position={[0, y, 0.08]}>
                    <planeGeometry args={[0.8 - i * 0.05, 0.03]} />
                    <meshBasicMaterial
                        color="#ff4a3d"
                        transparent
                        opacity={0.35 - i * 0.04}
                    />
                </mesh>
            ))}

            {/* Notch */}
            <mesh position={[0, 1.08, 0.085]}>
                <capsuleGeometry args={[0.07, 0.3, 4, 8]} />
                <meshBasicMaterial color="#000" />
            </mesh>

            {/* Orbital rings */}
            <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0.3]} position={[0, 0, 0]}>
                <torusGeometry args={[2.0, 0.008, 2, 128]} />
                <meshBasicMaterial color="#ff4a3d" transparent opacity={0.3} />
            </mesh>
            <mesh ref={ringRef2} rotation={[Math.PI / 3, 0.5, 0]} position={[0, 0, 0]}>
                <torusGeometry args={[2.6, 0.005, 2, 128]} />
                <meshBasicMaterial color="#ff4a3d" transparent opacity={0.18} />
            </mesh>
            <mesh ref={ringRef3} rotation={[0.8, Math.PI / 4, 0.2]} position={[0, 0, 0]}>
                <torusGeometry args={[3.2, 0.004, 2, 128]} />
                <meshBasicMaterial color="#ff4a3d" transparent opacity={0.1} />
            </mesh>

            {/* Floating accent dots */}
            {[
                [1.8, 0.6, 0],
                [-1.6, -0.4, 0.2],
                [0.4, 1.9, -0.1],
                [-0.5, -1.8, 0.3],
            ].map(([x, y, z], i) => (
                <mesh key={i} position={[x, y, z]}>
                    <sphereGeometry args={[0.04, 8, 8]} />
                    <meshBasicMaterial color="#ff4a3d" transparent opacity={0.6} />
                </mesh>
            ))}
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
                camera={{ fov: 42, position: [0, 0, 9] }}
                dpr={[1, 1.5]}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.4} />
                <pointLight position={[4, 4, 6]} intensity={30} color="#ff4a3d" />
                <pointLight position={[-4, -2, 4]} intensity={15} color="#6366f1" />
                <PhoneModel mouse={mouse} paused={paused} />
            </Canvas>
        </div>
    );
}
