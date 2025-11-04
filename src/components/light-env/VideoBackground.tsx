
'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import AnimatedBackground from '../layout/animated-background';
import { loadYouTubeApiOnce } from '@/lib/youtube';

export const AMBIENCES = [
  { id: 'default' as const, label: 'Halos Lumineux', videoId: null, desc: 'Fond animé par défaut.', previewImg: '/images/ambiences/default.webp' },
  { id: 'rainy_apartment' as const, label: 'Appartement Pluvieux', videoId: '2DDfL6uOUOw', desc: 'Pluie contre la vitre, ambiance cosy.', previewImg: '/images/ambiences/rainy_apartment.webp' },
  { id: 'neon' as const, label: 'Néon Nocturne', videoId: '-Xh4BNbxpI8', desc: 'Halos cyan/magenta, ville la nuit.', previewImg: '/images/ambiences/neon.webp' },
  { id: 'loft' as const, label: 'Loft Urbain', videoId: 'ys50VgfL-u8', desc: 'Verre & métal, minimalisme élégant.', previewImg: '/images/ambiences/loft.webp' },
  { id: 'beach' as const, label: 'Plage futuriste', videoId: 'u9vK5utTcxE', desc: "Brise légère, sons d'océan.", previewImg: '/images/ambiences/beach.webp' },
];
export type AmbienceId = typeof AMBIENCES[number]['id'];

const INSPIRATIONAL_QUOTES = [
  { quote: "La créativité, c'est l'intelligence qui s'amuse.", author: 'Albert Einstein' },
  { quote: "Le seul moyen de faire du bon travail est d'aimer ce que vous faites.", author: 'Steve Jobs' },
];

function VideoTransitionOverlay({ active }: { active: boolean }) {
  const [quote, setQuote] = useState(INSPIRATIONAL_QUOTES[0]);
  useEffect(() => { if (active) setQuote(INSPIRATIONAL_QUOTES[Math.floor(Math.random()*INSPIRATIONAL_QUOTES.length)]); }, [active]);
  return (
    <AnimatePresence>
      {active && (
        <motion.div className="pointer-events-none absolute inset-0 z-20"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}>
          <div className="absolute inset-0" style={{ backdropFilter:'blur(24px)', background:'rgba(0,0,0,0.6)' }} />
          <div className="relative h-full grid place-items-center text-white p-8">
            <div className="text-center">
              <p className="text-2xl md:text-3xl italic">“{quote.quote}”</p>
              <p className="mt-3 text-white/70">{quote.author}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// charge unique de l’API YT (promesse globale)
function getYTApi(): Promise<typeof window.YT> {
  const w = window as any;
  if (w.__ytApiReady) return w.__ytApiReady;
  w.__ytApiReady = new Promise<typeof window.YT>((resolve) => {
    if (w.YT?.Player) { resolve(w.YT); return; }
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
    w.onYouTubeIframeAPIReady = () => resolve(w.YT);
  });
  return w.__ytApiReady;
}

interface VideoBackgroundProps {
  ambience: AmbienceId;
  hasInteracted: boolean;
  isPanelOpen: boolean;
  muted?: boolean;
}

export function VideoBackground({ ambience, hasInteracted, isPanelOpen, muted = true }: VideoBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [isSwitching, setIsSwitching] = useState(false);
  const active = AMBIENCES.find(a => a.id === ambience) ?? AMBIENCES[0];
  const hasVideo = !!active.videoId;

  // Crée / met à jour le player quand l’ambiance change
  useEffect(() => {
    let cancelled = false;

    async function ensurePlayer(videoId: string) {
      const YT = await getYTApi();
      if (cancelled) return;
      const container = containerRef.current;
      if (!container) return;

      // si un player existe déjà → switch
      if (playerRef.current) {
        try {
          setIsSwitching(true);
          playerRef.current.loadVideoById(videoId);
        } finally {
          // fin de transition quand ça joue
          const onStateChange = (e: any) => {
            if (e.data === YT.PlayerState.PLAYING) setIsSwitching(false);
          };
          playerRef.current.addEventListener('onStateChange', onStateChange);
          // petite sécurité (timeout)
          setTimeout(() => setIsSwitching(false), 2000);
        }
        return;
      }

      // sinon créer un nouveau player sur le conteneur (pas d’ID global)
      setIsSwitching(true);
      playerRef.current = new YT.Player(container, {
        videoId,
        playerVars: {
          autoplay: 1, controls: 0, loop: 1, playlist: videoId,
          modestbranding: 1, rel: 0, iv_load_policy: 3, playsinline: 1,
        },
        events: {
          onReady: (ev: any) => {
            try { muted ? ev.target.mute() : ev.target.unMute(); } catch {}
            ev.target.playVideo?.();
          },
          onStateChange: (ev: any) => {
            if (ev.data === YT.PlayerState.PLAYING) setIsSwitching(false);
          },
        },
      });
    }

    // si pas d’interaction ou pas de vidéo → clean
    if (!hasInteracted || !hasVideo) {
      // détruire proprement si présent
      const p = playerRef.current as any;
      if (p?.getIframe) {
        const iframe = p.getIframe();
        // détruire seulement si l’iframe est encore dans le DOM
        if (iframe && iframe.parentNode) {
          try { p.destroy(); } catch {}
        }
      }
      playerRef.current = null;
      setIsSwitching(false);
      return () => { cancelled = true; };
    }

    // sinon, s’assurer que l’API est prête puis créer/switch
    ensurePlayer(active.videoId!);
    return () => { cancelled = true; };
  }, [hasInteracted, hasVideo, active.videoId, muted]);

  // Appliquer mute/unmute quand prop change
  useEffect(() => {
    const p = playerRef.current as any;
    if (!p) return;
    try { muted ? p.mute() : p.unMute(); } catch {}
  }, [muted]);

  return (
    <motion.div className="fixed inset-0 -z-10 overflow-hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}>
      {hasVideo ? (
        <>
          {/* Conteneur où l’API YT va injecter l’iframe */}
          <div ref={containerRef}
               className="absolute inset-0 w-full h-full [transform:scale(1.5)]"
               style={{ pointerEvents: 'none', transition: 'opacity .5s ease-in-out', opacity: isSwitching ? 0 : 1 }} />
          <VideoTransitionOverlay active={isSwitching} />
        </>
      ) : (
        <AnimatedBackground />
      )}
      <div className={cn(
        'pointer-events-none absolute inset-0 transition-all duration-500',
        (!hasInteracted || isPanelOpen) ? 'backdrop-blur-sm bg-black/30' : 'backdrop-blur-0 bg-transparent'
      )}/>
    </motion.div>
  );
}
