import { Service, Project, TeamMember, Industry } from './types';

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Custom Web Development',
    description: 'Scalable, high-performance web applications built for business growth.',
    icon: 'terminal',
    features: ['Modern Microservices', 'Event-Driven Architecture', 'Cloud-Native Development', 'API-First Ecosystems'],
    benefits: ['Faster Time-to-Market', 'Reduced Technical Debt', 'Elastic Scalability']
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Feature-rich native and cross-platform mobile experiences.',
    icon: 'smartphone',
    features: ['iOS & Android Native', 'React Native / Flutter', 'Secure Offline Sync', 'Performance Optimized'],
    benefits: ['Enhanced User Engagement', 'Direct Customer Reach', 'Operational Mobility']
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting & Strategy',
    description: 'Strategic roadmaps for digital transformation and enterprise efficiency.',
    icon: 'briefcase',
    features: ['Gap Analysis', 'ERP Implementation', 'Process Optimization', 'Legacy Modernization'],
    benefits: ['Informed Decision Making', 'Streamlined Operations', 'Cost Efficiency']
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Zero Trust',
    description: 'Absolute protection for your digital perimeter and internal assets.',
    icon: 'shield-check',
    features: ['MDR Integration', 'Zero Trust Architecture', 'IAM & Biometrics', 'Compliance Auditing'],
    benefits: ['Data Integrity', 'Risk Mitigation', 'Enterprise Trust']
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'finstep',
    title: 'FinStep Mobile App',
    category: 'Fintech',
    description: 'Modernizing transaction processing for real-time liquidity reporting.',
    image: 'https://images.unsplash.com/photo-1551288049-bb1c003f07af?auto=format&fit=crop&w=800&q=80',
    stats: [{ label: 'Efficiency Gain', value: '40%' }, { label: 'ROI', value: '$12M+' }],
    challenge: 'The client faced legacy debt from a 15-year-old monolithic core system.',
    solution: 'Implemented a modular microservices layer decoupling data from logic.'
  },
  {
    id: 'qmanage',
    title: 'Q-Manage Software',
    category: 'Operations',
    description: 'Enterprise workflow automation for manufacturing logistics.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    stats: [{ label: 'Cost Reduction', value: '30%' }, { label: 'Process Speed', value: '2.5x' }]
  },
  {
    id: 'healthtracker',
    title: 'HealthTracker Ecosystem',
    category: 'Healthcare',
    description: 'Secure patient telemetry and record synchronization.',
    image: 'https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&w=800&q=80',
    stats: [{ label: 'Uptime', value: '99.99%' }, { label: 'Compliance', value: 'HIPAA' }]
  }
];

export const TEAM: TeamMember[] = [
  {
    name: 'Saleem Ahmed',
    role: 'Managing Director',
    bio: '20+ years of enterprise strategy helping global firms scale.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    name: 'Nafees Ahmed',
    role: 'Technical Head & COO',
    bio: 'Architecting resilient systems with a focus on cloud-native tech.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=500&q=80'
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Innovation',
    bio: 'Leading R&D in AI and decentralized security frameworks.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=500&q=80'
  }
];

export const INDUSTRIES: Industry[] = [
  {
    name: 'Fintech & Banking',
    icon: 'landmark',
    problems: ['Manual compliance', 'Security gaps', 'Legacy debt'],
    solutions: ['Automated KYC', 'Real-time monitoring', 'Cloud core']
  },
  {
    name: 'Healthcare',
    icon: 'activity',
    problems: ['Data silos', 'Compliance pressure', 'Manual reporting'],
    solutions: ['PHI Secure cloud', 'Interoperability layers', 'Patient telemetry']
  },
  {
    name: 'Manufacturing',
    icon: 'factory',
    problems: ['Inefficient logistics', 'Scattered data', 'Operating stress'],
    solutions: ['IoT pipelines', 'Supply chain automation', 'Predictive maintenance']
  }
];
