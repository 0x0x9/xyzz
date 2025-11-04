
// This page now simply redirects to the main /edu page,
// which serves as the catalogue for all learning tracks.

import { redirect } from 'next/navigation';

export default function TracksPage() {
  redirect('/edu');
}
