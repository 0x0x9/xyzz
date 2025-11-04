
'use client';

import { useState, useEffect } from 'react';

/**
 * A custom hook to determine if the component is being rendered on the client.
 * This is useful to prevent hydration mismatches when using client-side only APIs
 * like localStorage or when dealing with theme changes from `next-themes`.
 *
 * @returns {boolean} `true` if the component is mounted on the client, otherwise `false`.
 */
export function useIsClient() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
}


/**
 * A custom hook to determine if the user is on a mobile device based on screen width.
 * It ensures this check is only performed on the client-side.
 *
 * @returns {boolean} `true` if the screen width is less than 768px, otherwise `false`.
 */
export function useIsMobile() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkDevice = () => {
            setIsMobile(window.innerWidth < 1024);
        };
        
        // Check on mount
        checkDevice();
        
        // Add listener for window resize
        window.addEventListener('resize', checkDevice);
        
        // Cleanup listener on component unmount
        return () => window.removeEventListener('resize', checkDevice);
    }, []);

    return isMobile;
}
