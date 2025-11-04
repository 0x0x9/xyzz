import LessonClient from './client';

export default function LessonPage({ params }: { params: { id: string } }) {
  return <LessonClient id={params.id} />;
}
