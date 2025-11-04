
'use client';

import { motion, AnimatePresence } from 'framer-motion';

export function ApplyGuide({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="glass-card fixed inset-x-0 bottom-4 mx-auto max-w-lg p-4 z-[60]"
          role="dialog"
          aria-modal="true"
        >
          <h4 className="font-semibold mb-2">Guide d'Application</h4>
          <ol className="text-sm space-y-1 opacity-80 list-decimal pl-4">
            <li>Le fichier a été téléchargé.</li>
            <li>Ouvrez votre logiciel et importez le fichier pour l'utiliser.</li>
          </ol>
          <div className="mt-3 text-right">
            <button className="px-3 py-1 rounded bg-white/80 text-black/80 text-sm font-semibold" onClick={() => onOpenChange(false)}>OK</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
