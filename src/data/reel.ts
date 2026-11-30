export type FeatureStatus = 'Implemented' | 'Planned';
export interface Chapter {
  slug: string;
  title: string;
  fullTitle: string;
  discipline: string;
  program: string;
  summary: string;
  image: string;
  alt: string;
  stack: string[];
  features: { name: string; status: FeatureStatus }[];
  source?: { label: string; href: string };
}
const implemented = (names: string[]) =>
  names.map((name) => ({ name, status: 'Implemented' as const }));
const planned = (names: string[]) =>
  names.map((name) => ({ name, status: 'Planned' as const }));

export const chapters: Chapter[] = [
  {
    slug: 'soil-health',
    title: 'Soil intelligence',
    fullTitle: 'AI-Based Soil Health Assessment & Crop Recommendation',
    discipline: 'Applied machine learning',
    program: 'Infosys Springboard AI Internship',
    summary:
      'An image classifier and a crop recommendation model bring two kinds of evidence into one agricultural advisory service.',
    image: 'projects/agriculture-ai/seedling-preview.webp',
    alt: 'Concept illustration of a seedling emerging from soil',
    stack: [
      'Python',
      'FastAPI',
      'MySQL',
      'SQLAlchemy',
      'Celery',
      'TensorFlow / Keras',
      'EfficientNetB2',
      'CatBoost',
      'Scikit-learn',
      'OpenWeather API',
      'Sarvam API',
      'Grok API',
      'Postman',
    ],
    features: implemented([
      'Soil image classification with EfficientNetB2',
      'Soil feature processing and crop recommendation with a serialized model',
      'Weather and rainfall integration',
      'Celery background tasks',
      'Multilingual support through Sarvam',
      'Agriculture-specific chatbot',
      'REST API',
    ]),
    source: {
      label: 'Project repository',
      href: 'https://github.com/Arjunan-lab/AgriSense-AI-Soil-Health-Crop-Recommendation',
    },
  },
  {
    slug: 'rag-chatbot',
    title: 'Document intelligence',
    fullTitle: 'AI-Powered RAG Chatbot',
    discipline: 'Retrieval-augmented generation',
    program: 'Samsung Innovation Campus Phase III',
    summary:
      'A question starts with document retrieval. The retrieved material provides context for an answer in a Streamlit interface.',
    image: 'reel/paper.webp',
    alt: 'Sculptural layers of paper, an editorial illustration of document retrieval',
    stack: ['RAG', 'Streamlit', 'Data visualization'],
    features: implemented([
      'Document retrieval',
      'Retrieval-augmented answers',
      'Streamlit interface',
      'Data visualization',
    ]),
  },
  {
    slug: 'microscopy',
    title: 'Marine microscopy',
    fullTitle:
      'Microscopy System for Real-Time Marine Organism Detection and Water Quality Monitoring',
    discipline: 'AI & IoT research',
    program: 'Collaborative microscopy project',
    summary:
      'A microscopy system for real-time marine organism detection and water quality monitoring using AI and IoT. The project brings together three students and two faculty members.',
    image: 'reel/marine.webp',
    alt: 'Illustrative microscopic view of a translucent marine organism',
    stack: ['Microscopy', 'AI', 'IoT'],
    features: [],
  },
  {
    slug: 'jarvis',
    title: 'JARVIS',
    fullTitle: 'JARVIS Personal AI Desktop Assistant',
    discipline: 'Desktop automation',
    program: 'Planned architecture',
    summary:
      'A personal desktop assistant designed around voice, document retrieval and user approval for actions. Its proposed architecture combines local storage with cloud assistance.',
    image: 'reel/signal.webp',
    alt: 'Concentric ripples illustrating a voice signal',
    stack: [
      'Tauri 2',
      'React',
      'TypeScript',
      'FastAPI',
      'OpenAI Realtime API',
      'SQLite',
      'SQLAlchemy',
    ],
    features: planned([
      'Voice interaction and AI assistance',
      'Desktop app interaction',
      'Document retrieval',
      'Approval-based automation',
      'Personal app access management',
      'Hybrid local and cloud memory',
    ]),
  },
];
export const competencies: Record<string, string[]> = {
  Languages: ['C', 'Python', 'Java', 'JavaScript'],
  Frontend: ['HTML', 'CSS', 'React.js'],
  Backend: ['Node.js', 'FastAPI', 'REST API development'],
  Databases: ['MySQL', 'MongoDB'],
  'AI / ML': [
    'NumPy',
    'Pandas',
    'Scikit-learn',
    'CatBoost',
    'Deep learning',
    'Image classification',
    'Recommendation systems',
  ],
  Tools: ['Git', 'GitHub', 'Postman', 'Docker', 'Celery', 'SQLAlchemy'],
  'AI integrations': ['OpenAI API', 'Grok API', 'Sarvam API'],
};
export const programs = [
  {
    title: 'Infosys Springboard',
    role: 'AI Internship',
    detail: 'Soil health assessment and crop recommendation.',
    file: 'Infosys_Springboard_Internship_Cert.pdf',
  },
  {
    title: 'Samsung Innovation Campus',
    role: 'Phase III',
    detail:
      'Document retrieval, Streamlit and data visualization. The program also included exposure to the MERN stack.',
    file: 'Samsung_Innovation_Campus_Cert.pdf',
  },
  {
    title: 'Google Student Ambassador Program',
    role: '2026 cohort',
    detail: '',
    file: '',
  },
  {
    title: 'JudahCode Tech',
    role: 'Software development internship',
    detail: 'Front-end development with HTML, CSS and JavaScript.',
    file: 'JudahCode_Internship_Cert.pdf',
  },
];
export const honors = [
  'Best Project at Hostel Hackathon',
  'Third Prize at STEM Innovators Expo',
  'Microscopy System Patent Project',
  'NPTEL Certification',
  'GitHub Student Developer Pack',
];
