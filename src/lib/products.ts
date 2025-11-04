
export type Product = {
  id: number;
  name: string;
  description: string;
  price: number;
  images: string[];
  hint: string;
  category: 'Matériel' | 'Logiciel' | 'Accessoire';
  isFeatured: boolean;
  configurable?: boolean;
  hasPerformanceChart?: boolean;
  features?: string[];
  specs?: Record<string, string>;
  tagline?: string;
  modelPath?: string;
  videos?: { id: string }[];
};

export const products: Product[] = [
  {
    id: 1,
    name: "(X)-φ (fi)",
    description: "φ (fi) n’est pas qu’un ordinateur. C’est un studio, une galerie, une scène, un laboratoire.",
    price: 4499.00,
    images: [
        "/images/shop/x-phi-1.webp",
        "/images/shop/x-phi-2.webp",
        "/images/shop/x-phi-3.webp",
        "/images/shop/x-phi-4.webp",
        "/images/shop/3-stations.png",
    ],
    hint: "powerful desktop computer",
    category: 'Matériel',
    isFeatured: true,
    configurable: true,
    hasPerformanceChart: true,
    tagline: "Le studio ultime.",
    modelPath: "/models/x-fi.glb",
    videos: [{ id: 'ozGQ2q4l4ys' }],
    features: [
      "Puissance de calcul extrême pour la 3D, le dev et le montage 8K.",
      "Flexibilité totale avec la double compatibilité GPU (NVIDIA/AMD).",
      "Multitâche ultra-fluide grâce à 96 Go de Mémoire extensible.",
      "Châssis premium en aluminium, silencieux et évolutif."
    ],
    specs: {
      "Processeur": "Intel Core i9-14900K ou AMD Ryzen 9 7950X",
      "GPU": "(X)bridge AMD (24 Go de VRAM)",
      "Mémoire": "96 Go (ext. 192 Go)",
      "Stockage": "20 To (8 To SSD NVMe Gen4 + 12 To HDD)",
    }
  },
  {
    id: 10,
    name: "(X)-α (alpha)",
    tagline: "Un petit format pour les grands projets.",
    description: "α (alpha) condense toute la puissance d’un studio dans un format transportable. La création sans limites, partout.",
    price: 2999.00,
    images: [
        "/images/shop/alpha/alpha-noir.png",
        "/images/shop/alpha/alpha-ouvert-watercooling.png",
        "/images/shop/alpha/alpha-metal.png",
        "/images/shop/alpha/BG-face-alpha.jpg",
    ],
    hint: "compact powerful desktop",
    category: 'Matériel',
    isFeatured: true,
    configurable: true,
    hasPerformanceChart: true,
    modelPath: "/models/x-alpha.glb",
    features: [
        "Processeur haute fréquence pour les charges créatives lourdes.",
        "GPU puissant pour le rendu 3D et le montage 8K.",
        "64 Go de mémoire pour une productivité sans faille.",
        "Châssis compact en aluminium format ITX."
    ],
    specs: {
        "Processeur": "Intel Core i7",
        "GPU": "(X)bridge AMD (16 Go de VRAM)",
        "Mémoire": "64 Go (ext. 128 Go)",
        "Stockage": "10 To (2 To SSD NVMe + 8 To HDD)",
    }
  },
  {
    id: 9,
    name: "(X)-Ω (oméga)",
    tagline: "Le choix logique pour créer sans se ruiner.",
    description: "Le choix logique des créatifs qui veulent créer vite, bien, et sans se ruiner. Un prix contenu, une vision ambitieuse, des performances solides.",
    price: 1999.00,
    images: [
        "/images/shop/omega/omega.jpg",
        "/images/shop/omega/omega-png.png",
    ],
    hint: "sleek modern desktop computer",
    category: 'Matériel',
    isFeatured: false,
    configurable: true,
    hasPerformanceChart: true,
    modelPath: "/models/x-omega.glb",
    videos: [{ id: "ozGQ2q4l4ys" }],
    features: [
        "(X)OS préinstallé avec compatibilité Windows/macOS",
        "32 Go de mémoire (extensible)",
        "Stockage rapide SSD + HDD de 5 To au total",
        "GPU milieu/haut de gamme pour la création 4K"
    ],
    specs: {
        "Processeur": "Intel Core i5",
        "GPU": "(X)bridge AMD (8 Go de VRAM)",
        "Mémoire": "32 Go (ext. 64 Go)",
        "Stockage": "5 To (1 To SSD + 4 To HDD)",
    }
  },
  {
    id: 2,
    name: "Abonnement XOS Pro",
    description: "Un OS pensé pour libérer la créativité. Pas seulement un système. Un espace fluide, élégant, transparent. Compatible avec vos environnements de travail (Windows, Linux, macOS).",
    price: 299.00,
    images: ["/images/store/xos-pro.webp"],
    hint: "software box interface",
    category: 'Logiciel',
    isFeatured: true,
    configurable: false,
    tagline: "(X)OS — L’OS des machines.",
    features: ["Suite complète d'outils IA", "1 To de stockage (X)cloud", "Support prioritaire 24/7", "Accès aux bêtas"],
  },
  {
    id: 3,
    name: "Tablette Graphique X-Pen",
    description: "Précision et sensibilité inégalées pour donner vie à vos créations numériques.",
    price: 499.00,
    images: ["/images/store/x-pen.webp"],
    hint: "graphics tablet",
    category: 'Accessoire',
    isFeatured: true,
    configurable: false,
    features: ["8192 niveaux de pression", "Détection de l'inclinaison à 60°", "Pointe de précision interchangeable", "Connexion magnétique au X-Book"],
  },
  {
    id: 4,
    name: "Casque Audio Studio X-Sound",
    description: "Un son neutre et détaillé pour le mixage et le mastering. Confort longue durée.",
    price: 349.00,
    images: ["/images/store/x-sound.webp"],
    hint: "studio headphones",
    category: 'Accessoire',
    isFeatured: false,
    configurable: false,
    features: ["Audio spatial avec suivi dynamique de la tête", "Transducteurs haute-fidélité de 40mm", "Réduction de bruit active de pointe", "Mode Transparence adaptatif"],
  },
  {
    id: 5,
    name: "Moniteur (X)-Vision Pro",
    description: "Un écran 4K tactile Mini LED de 27 pouces qui redéfinit l'interaction créative. Conçu pour les professionnels de l'image, il offre une fidélité des couleurs et une luminosité exceptionnelles.",
    price: 1499.00,
    images: ["/images/store/x-vision.webp"],
    hint: "computer monitor touch screen",
    category: 'Matériel',
    isFeatured: false,
    configurable: false,
    hasPerformanceChart: false,
    features: [
      "Dalle 27 pouces 4K (163 DPI) pour une netteté absolue.",
      "Technologie Mini LED pour des noirs profonds et un contraste spectaculaire.",
      "Luminosité de pointe HDR de 1600 nits.",
      "Hub USB-C avec Power Delivery de 96W pour connecter et charger votre laptop.",
      "Calibrage d'usine Delta E < 1 pour une précision des couleurs parfaite."
    ],
    specs: {
      "Taille de l'écran": "27 pouces (diagonale)",
      "Technologie de la dalle": "Mini LED avec Full-Array Local Dimming",
      "Résolution": "4K UHD (3840 x 2160 pixels) à 120Hz",
      "Densité de pixels": "163 DPI (points par pouce)",
      "Luminosité": "1000 nits (SDR), 1600 nits (HDR en pointe)",
      "Couleurs": "Profondeur de couleur 10-bit, 99% DCI-P3, 100% sRGB",
      "Connectique": "1x USB-C / Thunderbolt 4 (96W PD), 1x DisplayPort 1.4, 2x HDMI 2.1, 3x USB-A 3.2",
      "Fonctionnalités": "Capteur de luminosité ambiante, mode KVM intégré, support ergonomique réglable"
    }
  },
  {
    id: 6,
    name: "Plugin (X)flux pour FCPX",
    description: "Intégrez la puissance de l'orchestration IA directement dans Final Cut Pro X pour transformer vos idées en plans de montage structurés en quelques secondes.",
    price: 99.00,
    images: ["/images/store/x-flux-plugin.webp"],
    hint: "software plugin interface",
    category: 'Logiciel',
    isFeatured: false,
    configurable: false,
    tagline: "Votre chef de projet IA dans FCPX.",
    features: ["Analyse de brief de projet", "Génération de plans de montage", "Suggestions de séquences et de rythmes", "Intégration transparente à FCPX"],
  },
   {
    id: 7,
    name: "Clavier Mécanique X-Type",
    description: "Conçu pour le confort et la rapidité, avec des raccourcis pour tous les logiciels créatifs.",
    price: 179.00,
    images: ["/images/store/x-type.webp"],
    hint: "mechanical keyboard",
    category: 'Accessoire',
    isFeatured: false,
    configurable: false,
  },
];
