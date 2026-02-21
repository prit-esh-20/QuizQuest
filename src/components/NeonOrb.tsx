import { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function NeonOrb() {
    const groupRef = useRef<THREE.Group>(null);
    const coreRef = useRef<THREE.Mesh>(null);
    const auraRef = useRef<THREE.Mesh>(null);
    const particlesRef = useRef<THREE.Points>(null);
    const { mouse } = useThree();

    // Hover state
    const [hovered, setHovered] = useState(false);

    // Target values for smooth interpolation
    const targetScale = hovered ? 1.05 : 1;
    const targetAuraScale = hovered ? 1.3 : 1.2;
    const targetEmissive = hovered ? 1.2 : 0.6;

    // Generate particles
    const particleCount = 50;
    const positions = useMemo(() => {
        const pos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            const r = 1.8 + Math.random() * 0.5;
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, []);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime();

        if (groupRef.current) {
            // Gentle floating up and down
            groupRef.current.position.y = Math.sin(time * 0.5) * 0.15;

            // Continuous slow rotation on Y-axis
            groupRef.current.rotation.y += delta * 0.1;
        }

        if (coreRef.current) {
            // Mouse interaction: subtle rotation mapping
            coreRef.current.rotation.x = THREE.MathUtils.lerp(coreRef.current.rotation.x, mouse.y * 0.3, 0.05);
            coreRef.current.rotation.y = THREE.MathUtils.lerp(coreRef.current.rotation.y, mouse.x * 0.3, 0.05);

            // Morph pulse using scale
            const pulse = 1 + Math.sin(time * 1.5) * 0.02;

            // Smoothly transition scale on hover
            const currentScale = THREE.MathUtils.lerp(coreRef.current.scale.x, targetScale * pulse, 0.1);
            coreRef.current.scale.set(currentScale, currentScale, currentScale);

            // Cast the material to any to access emissiveIntensity
            const material = coreRef.current.material as any;
            if (material) {
                material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, targetEmissive, 0.1);
            }
        }

        if (auraRef.current) {
            const currentAuraScale = THREE.MathUtils.lerp(auraRef.current.scale.x, targetAuraScale, 0.1);
            auraRef.current.scale.set(currentAuraScale, currentAuraScale, currentAuraScale);
            // Pulse opacity slightly
            const auraMat = auraRef.current.material as THREE.MeshBasicMaterial;
            if (auraMat) {
                auraMat.opacity = 0.1 + Math.sin(time * 2) * 0.02 + (hovered ? 0.05 : 0);
            }
        }

        if (particlesRef.current) {
            // Orbit particles
            particlesRef.current.rotation.y = time * 0.05;
            particlesRef.current.rotation.z = time * 0.03;
        }
    });

    return (
        <group ref={groupRef}
            onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
            onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
        >
            <ambientLight intensity={0.5} />
            {/* Neon purple directional highlights */}
            <directionalLight position={[10, 10, 5]} intensity={1} color="#b026ff" />
            <pointLight position={[0, 0, 0]} intensity={hovered ? 2.5 : 1.5} color="#00f3ff" distance={10} />
            <pointLight position={[-2, -2, -2]} intensity={1} color="#b026ff" distance={8} />

            {/* Faint particle field behind/around orb */}
            <Points ref={particlesRef} positions={positions} stride={3} frustumCulled={false}>
                <PointMaterial transparent color="#00f3ff" size={0.03} sizeAttenuation={true} depthWrite={false} blending={THREE.AdditiveBlending} opacity={0.6} />
            </Points>

            {/* Outer Glow Sphere (Aura) */}
            <Sphere ref={auraRef} args={[1.7, 32, 32]}>
                <meshBasicMaterial color="#00f3ff" transparent opacity={0.1} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
            </Sphere>

            {/* Inner Glow Sphere (Secondary Aura representing purple accents) */}
            <Sphere args={[1.4, 32, 32]} scale={1.1}>
                <meshBasicMaterial color="#b026ff" transparent opacity={0.08} side={THREE.BackSide} blending={THREE.AdditiveBlending} depthWrite={false} />
            </Sphere>

            {/* Core Distorting Sphere */}
            <Sphere ref={coreRef} args={[1.2, 64, 64]}>
                <MeshDistortMaterial
                    color="#00f3ff"
                    emissive="#0088ff"
                    emissiveIntensity={0.6}
                    distort={0.4}     // Organic morphing shape
                    speed={1.5}       // Speed of morphing
                    roughness={0.2}   // Glassy effect
                    metalness={0.8}
                    transparent={true}
                    opacity={0.9}
                />
            </Sphere>
        </group>
    );
}
