
'use client';

import { usePathname } from 'next/navigation';

export default function AnimatedBackground() {
  const pathname = usePathname();

  const variant =
    pathname.startsWith('/xos') ? 'xos'
    : pathname.startsWith('/cloud') ? 'xcloud'
    : 'default';

  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full overflow-hidden">
      {variant === 'default' && (
        <>
          <div className="prism-light default-one" />
          <div className="prism-light default-two" />
          <div className="prism-light default-three" />
          <div className="prism-light default-four" />
          <div className="prism-light default-five" />
        </>
      )}
      {variant === 'xos' && (
        <>
          <div className="prism-light xos-one" />
          <div className="prism-light xos-two" />
          <div className="prism-light xos-three" />
          <div className="prism-light xos-four" />
        </>
      )}
      {variant === 'xcloud' && (
        <>
          <div className="prism-light xcloud-one" />
          <div className="prism-light xcloud-two" />
          <div className="prism-light xcloud-three" />
        </>
      )}
    </div>
  );
}
