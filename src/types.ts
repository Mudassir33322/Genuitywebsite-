export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription?: string;
  features?: string[];
  benefits?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  stats?: { label: string; value: string }[];
  challenge?: string;
  solution?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface Industry {
  name: string;
  icon: string;
  problems: string[];
  solutions: string[];
}
