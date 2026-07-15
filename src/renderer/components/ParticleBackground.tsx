import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function ParticleField() {
  const meshRef = useRef<THREE.Points>(null);
  const particlesRef = useRef<Float32Array | null>(null);
  
  React.useEffect(() => {
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 20;
      positions[i + 1] = (Math.random() - 0.5) * 20;
      positions[i + 2] = (Math.random() - 0.5) * 20;
    }
    
    particlesRef.current = positions;
  }, []);
  
  useFrame((state) => {
    if (meshRef.current && particlesRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      const positions = meshRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += Math.sin(state.clock.elapsedTime + i) * 0.001;
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });
  
  if (!particlesRef.current) return null;
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesRef.current.length / 3}
          array={particlesRef.current}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial 
        color="#ff00ff" 
        size={0.05} 
        transparent 
        opacity={0.6}
        sizeAttenuation={true}
      />
    </points>
  );
}

export const ParticleBackground: React.FC = () => {
  const [streams, setStreams] = React.useState<Array<{ id: number; left: number; delay: number }>>([]);
  const [bursts, setBursts] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newStreams: Array<{ id: number; left: number; delay: number }> = [];
    for (let i = 0; i < 8; i++) {
      newStreams.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 3
      });
    }
    setStreams(newStreams);
    
    const newBursts: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 15; i++) {
      newBursts.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2
      });
    }
    setBursts(newBursts);
  }, []);
  
  return (
    <div className="particle-bg">
      <div className="hex-grid"></div>
      <div className="scan-lines"></div>
      <div className="glitch-effect"></div>
      
      {/* Data Stream Lines */}
      {streams.map((stream) => (
        <div
          key={stream.id}
          className="data-stream"
          style={{
            left: `${stream.left}%`,
            animationDelay: `${stream.delay}s`,
            animationDuration: `${2 + Math.random() * 2}s`
          }}
        />
      ))}
      
      {/* Particle Bursts */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="particle-burst"
          style={{
            left: `${burst.left}%`,
            top: `${burst.top}%`,
            animationDelay: `${burst.delay}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color="#ff00ff" />
        <pointLight position={[-10, -10, 10]} intensity={0.4} color="#00ffff" />
        <ParticleField />
      </Canvas>
    </div>
  );
};

