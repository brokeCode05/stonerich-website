export interface ProjectCard {
  id: string;
  title: string;
  description: string;
  location: string;
  image: string;
}

export interface ProjectCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  projects: ProjectCard[];
}

export const projectCategories: ProjectCategory[] = [
  {
    id: 'residential',
    name: 'Residential',
    description: 'Stone solutions for homes, apartments, and residential communities.',
    icon: 'Home',
    projects: [
      {
        id: 'residential-1',
        title: 'Project Content Required',
        description: 'Content Required — Details about this residential project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/residential-1.jpg',
      },
      {
        id: 'residential-2',
        title: 'Project Content Required',
        description: 'Content Required — Details about this residential project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/residential-2.jpg',
      },
      {
        id: 'residential-3',
        title: 'Project Content Required',
        description: 'Content Required — Details about this residential project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/residential-3.jpg',
      },
    ],
  },
  {
    id: 'commercial',
    name: 'Commercial',
    description: 'Stone supply and installation for offices, retail spaces, and commercial buildings.',
    icon: 'Building2',
    projects: [
      {
        id: 'commercial-1',
        title: 'Project Content Required',
        description: 'Content Required — Details about this commercial project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/commercial-1.jpg',
      },
      {
        id: 'commercial-2',
        title: 'Project Content Required',
        description: 'Content Required — Details about this commercial project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/commercial-2.jpg',
      },
    ],
  },
  {
    id: 'hospitality',
    name: 'Hospitality',
    description: 'Premium stone materials for hotels, resorts, restaurants, and entertainment venues.',
    icon: 'Hotel',
    projects: [
      {
        id: 'hospitality-1',
        title: 'Project Content Required',
        description: 'Content Required — Details about this hospitality project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/hospitality-1.jpg',
      },
      {
        id: 'hospitality-2',
        title: 'Project Content Required',
        description: 'Content Required — Details about this hospitality project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/hospitality-2.jpg',
      },
    ],
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Durable stone and construction materials for industrial facilities and infrastructure.',
    icon: 'Factory',
    projects: [
      {
        id: 'industrial-1',
        title: 'Project Content Required',
        description: 'Content Required — Details about this industrial project will be added when available.',
        location: 'Content Required',
        image: '/images/projects/industrial-1.jpg',
      },
    ],
  },
];

