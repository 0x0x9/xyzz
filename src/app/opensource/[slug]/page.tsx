
import { notFound } from 'next/navigation';
import { openSourceProjects, type OpenSourceProject } from '@/lib/opensource-data';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import ProjectDetailClient from './client';

export function generateStaticParams() {
    return openSourceProjects.map(project => ({
        slug: project.slug,
    }));
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
    const projectExists = openSourceProjects.some(p => p.slug === params.slug);

    if (!projectExists) {
        notFound();
    }

    return (
        <>
            <Header />
            <main className="flex-1">
                <ProjectDetailClient slug={params.slug} />
            </main>
            <Footer />
        </>
    );
}

function getProject(slug: string): OpenSourceProject | undefined {
    return openSourceProjects.find(p => p.slug === slug);
}

export function generateMetadata({ params }: { params: { slug: string } }) {
    const project = getProject(params.slug);
    if (!project) {
        return {
            title: 'Projet non trouvé'
        }
    }
    return {
        title: `${project.name} - (X)source`,
        description: project.description,
    }
}
