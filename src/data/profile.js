// All portfolio content lives here, so text can be updated without touching the components.
// Images: drop files into public/images/ using the paths below. Until a file exists,
// the site shows a labelled placeholder instead.

// Files in public/ are served under the site's base path: '' locally, '/my-portfolio' on GitHub Pages.
const asset = (path) => `${process.env.PUBLIC_URL || ''}${path}`;

export const LINKS = {
  github: 'https://github.com/mehulm30',
  githubRepos: 'https://github.com/mehulm30?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/mehulm30/',
  resume: asset('/resume/Mehul_More_Resume.pdf'),
};

export const PHOTO = asset('/images/profile.jpg'); // 4:5 portrait or a cut-out works best

export const GITHUB_USER = 'mehulm30';

// Contact form: get a free access key at https://web3forms.com (enter your email, the key arrives by mail)
// and paste it here. Until then, the form opens a pre-filled email instead of sending directly.
export const CONTACT_FORM_KEY = '7ea8d0a2-cf58-4206-b9e2-6acb906fac74';

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering, Information Technology',
    school: 'SIES Graduate School of Technology',
    place: 'Nerul, Navi Mumbai',
    date: 'Nov 2022 — Jul 2026',
    points: [
      'Co-authored a computer vision paper accepted at ICT4SD 2026',
      'First prize at the Cognition department-level project competition (BizNiche)',
      'Technical Coordinator, IETE Students’ Chapter',
    ],
    fun: 'four years, countless all-nighters, one degree. Worth it.',
  },
];

export const TICKER = [
  'Test automation', 'Playwright', 'Full-stack web', 'React', 'Python',
  'Data analytics', 'Fintech', 'Professional bug finder',
];

export const HIGHLIGHTS = [
  'Software Engineer @ Bug0',
  'Research paper @ ICT4SD 2026 (selected for Springer publication)',
  'First Prize @ Cognition Tech Fest (Project Presentation)',
  'Intern @ EasyGoLife Web Solutions',
  'Tech Coordinator @ IETE Students’ Chapter',
  'Financial Market Analyst Certified (Finlatics)',
];

export const SKILL_GROUPS = [
  { key: 'lang', name: 'Languages', items: ['JavaScript', 'Python', 'Java', 'C', 'C++', 'HTML5', 'CSS3'], note: 'JavaScript is the one I dream in' },
  { key: 'fw', name: 'Frameworks & libraries', items: ['React.js', 'Node.js', 'FastAPI', 'Flask', 'Bootstrap', 'OpenCV', 'AWT'], note: 'pick the right tool, not the newest' },
  { key: 'test', name: 'Testing', items: ['Playwright', 'Passmark'], note: 'my day job, and my favourite' },
  { key: 'data', name: 'Databases', items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'], note: 'SELECT * FROM opportunities' },
  { key: 'tools', name: 'Tools', items: ['Git', 'GitHub', 'Figma', 'VS Code', 'Vercel', 'Netlify', 'NetBeans', 'Microsoft Office'], note: 'git commit -m "final_final_v2"' },
];

export const EXPERIENCE = [
  {
    date: 'May 2026 — Present', place: 'Remote · Bangalore', role: 'Software Engineer', org: 'Bug0', current: true,
    points: [
      'Build end-to-end tests with JavaScript, Playwright and Passmark for client applications',
      'Write client-specific test scenarios',
      'Debug flaky tests and keep test suites reliable',
      'Work closely with clients, with Git for version control',
    ],
    fun: 'I get paid to find bugs. Finally, a career in complaining.',
  },
  {
    date: 'Feb 2025 — Apr 2025', place: 'Remote · Mumbai', role: 'Website Developer Intern', org: 'EasyGoLife Web Solutions',
    points: [
      'Converted Figma designs into responsive HTML, CSS and JavaScript',
      'Implemented smooth scrolling and UI interactions',
      'Connected frontend forms to backend endpoints',
    ],
    fun: 'first time my code had real users. And real bugs.',
  },
  {
    date: 'Aug 2024 — Jul 2025', place: 'SIES GST · Navi Mumbai', role: 'Technical Coordinator', org: 'IETE Students’ Chapter',
    points: [
      'Developed and deployed the official full-stack IETE SIESGST website for events, registrations and student engagement',
      'Organized technical events and handled hardware and software setups',
      'Led student workshops for the chapter',
    ],
    fun: 'learned that "the projector isn’t working" is a full-stack problem.',
  },
  {
    date: 'Aug 2024 — Dec 2025', place: 'Remote', role: 'Internship Trainee', org: 'CodSoft',
    points: [
      'Completed web development tasks with HTML, CSS and JavaScript',
      'Collaborated with a remote team to deliver module-based projects',
    ],
    fun: 'proved that "works on my machine" is not a deployment strategy.',
  },
  {
    date: 'Feb 2023 — Mar 2023', place: 'SIES GST', role: 'FIFA Event Head', org: 'SIES GST Students’ Council',
    points: ['Managed the FIFA event end to end: registrations, technical arrangements and participant engagement'],
    fun: 'the only time a "penalty" had nothing to do with a failed test.',
  },
];

export const PROJECTS = [
  {
    key: 'bizniche', name: 'BizNiche', badge: '1st prize · Cognition', featured: true,
    desc: 'A marketplace platform connecting startups with verified sellers for essential business assets, with user authentication, product listings and a responsive UI.',
    stack: ['PHP', 'MySQL', 'Bootstrap'],
    code: 'https://github.com/mehulm30/BizNiche',
    image: asset('/images/projects/bizniche.jpg'), size: '1600 × 610',
  },
  {
    key: 'plates', name: 'Number Plate Scanner', badge: 'Computer vision',
    desc: 'Detects vehicle number plates with OpenCV and EasyOCR, then looks up vehicle details in SQLite, with PyQt5 and Streamlit interfaces for real-time scanning.',
    stack: ['Python', 'OpenCV', 'EasyOCR', 'SQLite', 'Streamlit'],
    code: 'https://github.com/mehulm30/Car-Number-Plate-Scanner',
    image: asset('/images/projects/number-plate-scanner.jpg'), size: '1200 × 675',
  },
  {
    key: 'traffic', name: 'Traffic Flow Prediction', badge: 'Machine learning',
    desc: 'Predicts traffic patterns and congestion trends from historical data to analyse peak hours and flow behaviour.',
    stack: ['Python', 'Machine learning', 'Data analysis'],
    code: 'https://github.com/mehulm30/TrafficPrediction-semIV',
    image: asset('/images/projects/traffic-flow.jpg'), size: '1200 × 675',
  },
  {
    key: 'clothaid', name: 'ClothAid v2', badge: 'Web',
    desc: 'A clothing platform with a clean, responsive UI, focused on easy browsing and clearly structured categories.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    code: 'https://github.com/mehulm30/Clothaidv2',
    image: asset('/images/projects/clothaid.jpg'), size: '1200 × 675',
  },
];

// Pixel-art NFTs I made. Rename freely; set `link` on a piece or the collection to add marketplace buttons.
export const NFT_COLLECTION = {
  name: 'Pixel side quest',
  link: '', // e.g. your OpenSea collection URL
};

export const NFTS = [
  { name: 'Red Band', image: asset('/images/nft/nft-01.png'), bg: '#F21CA6' },
  { name: 'Smoke Break', image: asset('/images/nft/nft-02.png'), bg: '#FF5500' },
  { name: 'Dino Dev', image: asset('/images/nft/nft-03.png'), bg: '#FFE800' },
  { name: '3D Vision', image: asset('/images/nft/nft-04.png'), bg: '#1CA8C2' },
  { name: 'Afro Punk', image: asset('/images/nft/nft-05.png'), bg: '#1CA8C2' },
  { name: 'Beanie Boss', image: asset('/images/nft/nft-06.jpg'), bg: '#C86BB4' },
];

export const PAPER = {
  title: 'Proactive Crowd Prediction and Anomaly Detection using YOLOv8 Algorithm',
  authors: ['Sanjana Iyer', 'Rutuja Patankar', 'Priyadharshini Madaswamy', 'Mehul More', 'Kalyani Salvi'],
  affiliation: 'Department of Information Technology, SIES Graduate School of Technology, Mumbai',
  pdf: asset('/research/crowd-prediction-yolov8.pdf'), // put the PDF in public/research/
  venue: {
    short: 'ICT4SD 2026',
    name: '11th International Conference on Information and Communication Technology for Sustainable Development',
    place: 'Goa, India · held online',
    dates: '9–11 July 2026',
    note: 'Selected for publication with Springer',
  },
  certificate: {
    pdf: asset('/research/ict4sd-2026-certificate.pdf'),
    image: asset('/research/ict4sd-2026-certificate.jpg'),
  },
  citation: 'S. Iyer, R. Patankar, P. Madaswamy, M. More, and K. Salvi, "Proactive Crowd Prediction and Anomaly Detection using YOLOv8 Algorithm," in Proc. 11th Int. Conf. on Information and Communication Technology for Sustainable Development (ICT4SD 2026), Goa, India, Jul. 2026.',
  pipeline: ['Surveillance video', 'YOLOv8 detection', 'Crowd count', 'Feature engineering', 'Anomaly + forecast', 'Alerts & dashboard'],
  alerts: [
    { label: 'Normal', color: '#2BB673' },
    { label: 'Watch', color: '#FFC21A' },
    { label: 'Warning', color: '#F76707' },
    { label: 'Critical', color: '#E03131' },
  ],
  uses: [
    'Railway stations, airports and bus terminals',
    'Concerts, festivals and sports events',
    'Smart city surveillance',
    'Emergency response and evacuation planning',
    'Malls and retail footfall',
    'Metro platforms and ticket counters',
  ],
  facts: [
    { big: '4,038', small: 'Video frames' },
    { big: '5', small: 'Anomaly methods' },
    { big: '10 min', small: 'Forecast horizon' },
    { big: '4', small: 'Alert levels' },
  ],
  keywords: ['YOLOv8', 'Anomaly detection', 'Crowd analysis', 'Video surveillance', 'Random Forest', 'Time series'],
};
