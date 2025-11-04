import TrackDetailClient from "./client";
import { learningTracks } from "@/lib/edu-data";

export function generateStaticParams() {
  return learningTracks.map(track => ({
    slug: track.slug,
  }));
}

export default function TrackDetailPage({ params }: { params: { slug: string } }) {
  return <TrackDetailClient slug={params.slug} />;
}
