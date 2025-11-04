
'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

const CustomCursor = () => {
  const { theme } = useTheme();
  const [isClient, setIsClient] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Spring settings for a lighter, more responsive feel
  const springConfig = { stiffness: 1200, damping: 90 };
  const followerSpringConfig = { stiffness: 400, damping: 40 };

  const cursorX = useSpring(-100, springConfig);
  const cursorY = useSpring(-100, springConfig);

  const followerX = useSpring(-100, followerSpringConfig);
  const followerY = useSpring(-100, followerSpringConfig);

  useEffect(() => {
    setIsClient(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      followerX.set(e.clientX);
      followerY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest('a, button, [role="button"], input, textarea, select')) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
       if ((e.target as HTMLElement).closest('a, button, [role="button"], input, textarea, select')) {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, [cursorX, cursorY, followerX, followerY]);

  if (!isClient) {
    return null;
  }
  
  const cursorColorClass = theme === 'dark' ? 'bg-white' : 'bg-black';

  return (
    <>
      {/* Follower (Aura) */}
      <motion.div
        className={cn(
          "fixed top-0 left-0 rounded-full pointer-events-none z-[9999] transition-colors duration-300",
          isHovering
            ? "border-2 border-black/50 dark:border-white/50 bg-transparent"
            : "border-transparent bg-black/10 dark:bg-white/10"
        )}
        style={{
          translateX: followerX,
          translateY: followerY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          width: isHovering ? 40 : 28,
          height: isHovering ? 40 : 28,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
      
      {/* Main cursor dot */}
      <motion.div
        className={cn(
          "fixed top-0 left-0 rounded-full pointer-events-none z-[9999]",
          cursorColorClass
        )}
        style={{
          translateX: cursorX,
          translateY: cursorY,
          x: '-50%',
          y: '-50%',
        }}
        animate={{
          width: isHovering ? 0 : 6,
          height: isHovering ? 0 : 6,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
      />
    </>
  );
};

export default CustomCursor;
