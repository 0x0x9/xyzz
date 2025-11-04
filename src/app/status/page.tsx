
import StatusClient from './client';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Statut de nos Produits - (X)yzz.ai',
    description: 'Découvrez le statut actuel de nos logiciels en bêta et de notre matériel en précommande.'
};

export default function StatusPage() {
    return <StatusClient />;
}
