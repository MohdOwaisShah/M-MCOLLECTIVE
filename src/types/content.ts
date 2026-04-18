export interface NavLink {
  name: string;
  href: string;
}

export interface SiteLayout {
  logo: {
    text: string;
    span: string;
  };
  navLinks: NavLink[];
  footer: {
    tagline: string;
    copyright: string;
    links: NavLink[];
  };
}

export interface HeroContent {
  tagline: string;
  title: {
    main: string;
    italic: string;
    end: string;
  };
  description: string;
  buttons: {
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
  images: {
    main: { src: string; alt: string };
    secondary: { src: string; alt: string };
  };
  rating: {
    value: string;
    label: string;
  };
}

export interface CategoryItem {
  name: string;
  iconName: string; // Will map to Lucide icons
  count: string;
}

export interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  isPopular?: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  services: Service[];
}

export interface ServiceMenuContent {
  tagline: string;
  title: string;
  description: string;
  categories: ServiceCategory[];
  pdfButtonLabel: string;
}

export interface Review {
  name: string;
  service: string;
  text: string;
  rating: number;
}

export interface ReviewsContent {
  tagline: string;
  title: string;
  averageRating: string;
  items: Review[];
}

export interface TeamMember {
  name: string;
  role: string;
  fact: string;
  image: string;
}

export interface TeamContent {
  tagline: string;
  title: string;
  description: string;
  members: TeamMember[];
}

export interface BusinessHours {
  day: string;
  time: string;
}

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'twitter';
  href: string;
}

export interface ContactContent {
  tagline: string;
  title: string;
  address: {
    label: string;
    value: string;
  };
  phone: {
    label: string;
    value: string;
  };
  email: {
    label: string;
    value: string;
  };
  hours: BusinessHours[];
  socialLinks: SocialLink[];
  mapUrl: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  category: string;
}

export interface GalleryContent {
  tagline: string;
  title: string;
  beforeAfter: {
    title: string;
    description: string;
    beforeImage: string;
    afterImage: string;
  };
  images: GalleryItem[];
}
