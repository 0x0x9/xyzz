
'use client';

import AnimatedBackground from "@/components/layout/animated-background";

// This layout now uses the default animated background for visual consistency.
export default function LightLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full">
      <AnimatedBackground />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
