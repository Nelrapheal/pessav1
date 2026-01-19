import { Department, EventItem, NavItem } from './types';

export const COLORS = {
  black: '#1A1C20',
  offwhite: '#F8F7EB',
  teal: '#1E917D',
  coral: '#CD5B43',
  stone: '#ADA596',
  graphite: '#464645',
};

export const DEPARTMENTS: Department[] = [
  {
    id: 'physics',
    name: 'Physics',
    color: '#1E917D',
    iconName: 'Atom',
    description: 'Exploring the fundamental laws of the universe, from quantum mechanics to astrophysics.',
    courses: ['Quantum Mechanics', 'Thermodynamics', 'Solid State Physics', 'Astrophysics'],
    research: ['Nanotechnology', 'Renewable Energy', 'Computational Physics'],
    careers: ['Research Scientist', 'Data Analyst', 'Engineer', 'Lecturer'],
    headOfDept: 'Prof. A. O. Olabode'
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: '#CD5B43',
    iconName: 'FlaskConical',
    description: 'Understanding matter, its properties, how and why substances combine or separate.',
    courses: ['Organic Chemistry', 'Physical Chemistry', 'Analytical Chemistry', 'Biochemistry'],
    research: ['Drug Discovery', 'Polymer Science', 'Environmental Chemistry'],
    careers: ['Pharmacologist', 'Forensic Scientist', 'Toxicologist', 'Chemical Engineer'],
    headOfDept: 'Dr. S. K. Adeyemi'
  },
  {
    id: 'geosciences',
    name: 'Geosciences',
    color: '#1A7F6B',
    iconName: 'Globe2',
    description: 'Studying the Earth, its materials, processes, and history through Geology and Geophysics.',
    courses: ['Petroleum Geology', 'Seismology', 'Mineralogy', 'Structural Geology'],
    research: ['Oil Exploration', 'Climate Change History', 'Groundwater Management'],
    careers: ['Geologist', 'Geophysicist', 'Environmental Consultant', 'Mining Engineer'],
    headOfDept: 'Prof. E. N. Nwankwo'
  },
  {
    id: 'marine',
    name: 'Marine Sciences',
    color: '#2FA4A9',
    iconName: 'Waves',
    description: 'The study of the ocean, its ecosystems, and life forms, bridging biology and physics.',
    courses: ['Oceanography', 'Marine Biology', 'Fisheries Management', 'Aquaculture'],
    research: ['Coral Reef Preservation', 'Marine Pollution', 'Sustainable Fisheries'],
    careers: ['Marine Biologist', 'Oceanographer', 'Conservationist'],
    headOfDept: 'Dr. L. T. Coker'
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    color: '#1A1C20',
    iconName: 'Sigma',
    description: 'The language of science. Abstract study of numbers, quantity, structure, and change.',
    courses: ['Calculus', 'Linear Algebra', 'Topology', 'Differential Equations'],
    research: ['Cryptography', 'Mathematical Modeling', 'Number Theory'],
    careers: ['Actuary', 'Cryptographer', 'Data Scientist', 'Financial Analyst'],
    headOfDept: 'Prof. J. I. Ibrahim'
  },
  {
    id: 'statistics',
    name: 'Statistics',
    color: '#464645',
    iconName: 'BarChart3',
    description: 'The science of learning from data, and of measuring, controlling, and communicating uncertainty.',
    courses: ['Probability Theory', 'Regression Analysis', 'Stochastic Processes', 'Biostatistics'],
    research: ['Big Data Analysis', 'Epidemiology', 'Economic Forecasting'],
    careers: ['Statistician', 'Risk Analyst', 'Market Researcher', 'Data Engineer'],
    headOfDept: 'Dr. R. A. Mensah'
  },
];

export const EVENTS: EventItem[] = [
  {
    id: '1',
    title: 'Science & Tech Innovation Week',
    date: '2023-11-15',
    category: 'Academic',
    description: 'Annual exhibition of student projects and research papers featuring industry leaders.'
  },
  {
    id: '2',
    title: 'Geological Field Trip: Olumo Rock',
    date: '2023-11-20',
    category: 'Research',
    description: 'Practical field experience for 300L and 400L Geosciences students.'
  },
  {
    id: '3',
    title: 'Career Fair 2023',
    date: '2023-12-05',
    category: 'Career',
    description: 'Connect with top employers in Oil & Gas, Tech, and Research institutions.'
  },
  {
    id: '4',
    title: 'PESSA Dinner & Awards Night',
    date: '2023-12-15',
    category: 'Social',
    description: 'Celebrating excellence among students and faculty staff.'
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Departments', path: '/departments' },
  { label: 'Events', path: '/events' },
  { label: 'Virtual Tour', path: '/tour' },
  { label: 'Portal', path: '/portal' },
  { label: 'About', path: '/about' },
];