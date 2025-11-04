
import { usePersona } from '@/stores/persona';

export async function checkSoftware(slug: string) {
  try {
    const res = await fetch(`/api/handshake/${slug}`, { cache: 'no-store' });
    usePersona.getState().setSoftwareStatus(slug, res.ok ? 'connected' : 'not_installed');
  } catch {
    usePersona.getState().setSoftwareStatus(slug, 'error');
  }
}
