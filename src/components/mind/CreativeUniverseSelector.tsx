
'use client';

import { motion } from 'framer-motion';
import { AppWindow, Film, Gamepad2, Palette, Music, BookOpen } from 'lucide-react';

const creativeUniverses = [
    { id: 'app', title: 'Application / Site', icon: AppWindow },
    { id: 'film', title: 'Film / Vidéo', icon: Film },
    { id: 'game', title: 'Jeu / Monde Interactif', icon: Gamepad2 },
    { id: 'art', title: 'Art / Design Visuel', icon: Palette },
    { id: 'music', title: 'Musique / Son', icon: Music },
    { id: 'story', title: 'Histoire / Scénario', icon: BookOpen },
];

export function CreativeUniverseSelector({ onSelect }: { onSelect: (id: string) => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-4xl mx-auto"
        >
            <h2 className="text-3xl font-bold text-center mb-10 text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
                Qu'aimeriez-vous créer aujourd'hui ?
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {creativeUniverses.map((universe, index) => (
                    <motion.button
                        key={universe.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSelect(universe.id)}
                        className="glass-card p-6 flex flex-col items-center justify-center text-center text-white/90 hover:bg-white/20 hover:border-white/40 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <universe.icon className="w-10 h-10 mb-4 text-primary" />
                        <span className="font-semibold">{universe.title}</span>
                    </motion.button>
                ))}
            </div>
        </motion.div>
    );
}
