
'use client';

export const platformWeb = {
  openProtocol(url: string, fallback?: () => void) {
    const t = setTimeout(() => fallback?.(), 1200); // si l’app ne s’ouvre pas
    window.location.href = url;
    // si l’app s’ouvre, le navigateur bascule → le timeout sera annulé naturellement
    setTimeout(() => clearTimeout(t), 3000);
  },
  downloadText(filename: string, text: string) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename; a.click();
    URL.revokeObjectURL(a.href);
  }
};
