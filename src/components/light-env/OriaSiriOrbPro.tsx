
'use client';

import React, { useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { cn } from '@/lib/utils';

export function OriaSiriOrbPro({ size = 120 }: { size?: number }) {
  const blobControls = [useAnimationControls(), useAnimationControls(), useAnimationControls()];
  useEffect(() => {
    const common = { repeat: Infinity, ease: 'easeInOut' } as any;
    blobControls[0].start({ x: ['0%', '30%', '-25%', '0%'], y: ['0%', '-40%', '30%', '0%'], scale: [1, 1.3, 0.7, 1], rotate: [0, 120, 240, 360], transition: { duration: 10, ...common } });
    blobControls[1].start({ x: ['0%', '-30%', '25%', '0%'], y: ['0%', '30%', '-25%', '0%'], scale: [1, 0.8, 1.4, 1], rotate: [0, -100, -220, -360], transition: { duration: 12, ...common, delay: 0.5 } });
    blobControls[2].start({ x: ['0%', '-20%', '35%', '0%'], y: ['0%', '-35%', '25%', '0%'], scale: [1, 1.2, 0.8, 1], rotate: [0, 150, 290, 360], transition: { duration: 8, ...common, delay: 1 } });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className={cn('relative select-none')} style={{ width: size, height: size }} aria-label='Oria — état visuel'>
      <div className='absolute inset-0 rounded-full' style={{ filter: 'blur(20px)' }}>
        <motion.div className='absolute w-[70%] h-[70%] top-[15%] left-[15%] rounded-full opacity-70' style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)', mixBlendMode: 'screen' }} animate={blobControls[0]} />
        <motion.div className='absolute w-[60%] h-[60%] top-[30%] left-[5%] rounded-full opacity-70' style={{ background: 'radial-gradient(circle, hsl(var(--accent)) 0%, transparent 70%)', mixBlendMode: 'screen' }} animate={blobControls[1]} />
        <motion.div className='absolute w-[65%] h-[65%] top-[10%] left-[35%] rounded-full opacity-70' style={{ background: 'radial-gradient(circle, #E84F8E 0%, transparent 70%)', mixBlendMode: 'screen' }} animate={blobControls[2]} />
      </div>
      <motion.div className='absolute inset-0 rounded-full border backdrop-blur-2xl' style={{ borderColor: 'rgba(255,255,255,0.28)', boxShadow: '0 18px 70px rgba(0,0,0,0.35), inset 0 0 1px rgba(255,255,255,0.3)' }} />
    </div>
  );
}
