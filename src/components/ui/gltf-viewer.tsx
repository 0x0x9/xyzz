
"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage, Environment, Html } from "@react-three/drei";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from 'next/image';

type GLTFViewerProps = {
  modelPath?: string;
  className?: string;
  autoRotate?: boolean;
  exposure?: number;
  shadow?: boolean;
  fallbackImage?: string;
};

function Model({ modelPath, autoRotate = true }: { modelPath: string; autoRotate?: boolean }) {
  const gltf = useGLTF(modelPath, true);
  const group = useRef<any>();
  useFrame((_, dt) => {
    if (autoRotate && group.current) group.current.rotation.y += dt * 0.2;
  });
  return <primitive ref={group} object={gltf.scene} dispose={null} />;
}

export default function GLTFViewer({ modelPath, className, autoRotate = true, exposure = 1, shadow = true, fallbackImage }: GLTFViewerProps) {
  // If no model given, or if the model path is invalid, render fallback
  if (!modelPath) {
    return (
      <div className={className}>
        <div className="relative aspect-square rounded-2xl overflow-hidden border border-white/8 bg-white/[0.02]">
          {fallbackImage ? (
            <Image src={fallbackImage} alt="fallback" fill className="object-contain" />
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">3D asset non fourni</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <div className="relative rounded-2xl overflow-hidden border border-white/8 bg-transparent aspect-square">
        <Canvas
          shadows={shadow}
          dpr={[1, 2]}
          style={{ background: "transparent", width: "100%", height: "100%" }}
          camera={{ position: [0, 1.5, 4], fov: 35 }}
        >
          <Suspense fallback={
            <Html center>
              <div className="p-4 bg-black/50 rounded-lg flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <div className="text-white text-sm">Chargement 3D...</div>
              </div>
            </Html>
          }>
            <Stage contactShadow={true} intensity={0.9} environment={null}>
              <ambientLight intensity={0.8} />
              <directionalLight position={[10, 10, 5]} intensity={1.2} />
              <Model modelPath={modelPath} autoRotate={autoRotate} />
            </Stage>
            <Environment preset="city" />
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              autoRotate={autoRotate}
              autoRotateSpeed={0.6}
              maxPolarAngle={Math.PI / 2}
            />
          </Suspense>
        </Canvas>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="absolute top-3 left-3 z-20"
        >
          <div className="px-3 py-1 rounded-full bg-background/50 backdrop-blur border border-border text-xs">
            3D Preview
          </div>
        </motion.div>

        <div className="absolute right-3 bottom-3 z-20 flex gap-2">
          <div className="px-3 py-1 rounded-full bg-background/50 backdrop-blur border border-border text-xs">Orbit</div>
          <div className="px-3 py-1 rounded-full bg-background/50 backdrop-blur border border-border text-xs">Zoom</div>
        </div>
      </div>
    </div>
  );
}
