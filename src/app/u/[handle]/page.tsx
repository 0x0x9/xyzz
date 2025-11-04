
import { notFound } from 'next/navigation';
import PortfolioClient from './client';
import { collaborationPosts } from '@/lib/collaborations-data';
import { devProjects, designProjects, musicProjects, type Project } from '@/lib/projects-data';

// Génère les pages statiques pour chaque utilisateur au moment du build
export function generateStaticParams() {
  return collaborationPosts.map((user) => ({
    handle: user.author.toLowerCase().replace(/\s+/g, '_'),
  }));
}

// Fonction pour récupérer les données d'un utilisateur par son "handle"
function getProfileData(handle: string) {
    const profile = collaborationPosts.find(p => p.author.toLowerCase().replace(/\s+/g, '_') === handle);

    if (!profile) {
        return { profile: null, projects: [] };
    }

    // Dans une vraie application, vous feriez un appel API ici.
    // Pour la démo, on sélectionne une liste de projets en fonction du métier.
    let projects: Project[] = [];
    const userType = profile.type;
    const userSkills = profile.skills.join(' ').toLowerCase();

    if (userType === 'Offre de service') {
        if (userSkills.includes('react') || userSkills.includes('typescript') || userSkills.includes('ia')) {
            projects = devProjects;
        } else if (userSkills.includes('composition') || userSkills.includes('sound')) {
            projects = musicProjects;
        } else {
            projects = designProjects;
        }
    } else {
        // Pour les autres types (Recherche de projet, Portfolio), on peut assigner une liste par défaut
        projects = designProjects;
    }
    
    return { profile, projects };
}


export default function PublicProfilePage({ params }: { params: { handle: string } }) {
  const { profile, projects } = getProfileData(params.handle);

  if (!profile) {
    notFound();
  }

  return <PortfolioClient profile={profile} projects={projects} />;
}
