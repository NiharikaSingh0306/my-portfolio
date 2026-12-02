
export interface Project { title: string; description: string; tags: string[]; github?: string; demo?: string; paper?: string; report?: string; image?: string }
const TODO = 'Add a short description of this project in src/data/projects.ts.'
export const projects: Project[] = [
  {
    title: 'DecisionLedger',
    description: 'A structured decision-management platform for recording, tracking, and maintaining the history of engineering and team decisions.',
    tags: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/NiharikaSingh0306/DecisionLedger',
    image: 'public/projects/Screenshot 2026-12-02 103301.png'
  },
  {
    title: 'ORBY:Spacecraft Anomaly Detection',
    description: 'A spacecraft telemetry monitoring system that detects anomalous behaviour in NASA SMAP and MSL datasets using machine learning.',
    tags: ['Python', 'FastAPI', 'Machine Learning', 'React'],
    github: 'https://github.com/NiharikaSingh0306/ORBY',
    image: './projects/orby.png'
  },
  {
    title: 'SQL Data Warehouse & Analytics Platform',
    description: 'Built an end-to-end SQL Server data warehouse using Medallion Architecture. Integrated ERP and CRM data through Bronze, Silver, and Gold layers, implementing data cleansing, standardization, quality checks, and a star schema for business-ready sales analytics.',
    tags: ['SQL Server', 'T-SQL', 'Data Warehousing', 'Medallion Architecture', 'ETL', 'Star Schema', 'Data Modeling'],
    github: 'https://github.com/NiharikaSingh0306/DataWarehouse',
    image: './projects/dw.jpg',
  },
  {
    title: 'Dynamic Port Knocking Server Security',
    description: 'Time-synchronised SHA-256 knock sequences, automated Windows firewall rules, and brute-force and port-scan detection with real-time logging.',
    tags: ['Python', 'Sockets', 'SHA-256', 'Windows Firewall'],
    report: 'https://drive.google.com/file/d/1EUhrMUuFP7Ach_JiS6KscQ0g2Kog3ezZ/view',
    image: './projects/port.jpg'
  },
  {
    title: 'Green Modulation in Wireless Sensor Networks',
    description: 'An energy-efficient wireless sensor network study using GFSK modulation, focusing on power consumption and packet reliability..',
    tags: ['Arduino', 'GFSK', 'Wireless Communication', 'IoT'],
    paper: 'https://drive.google.com/file/d/13YJTNFm1Hncq0YTNspqTw4WzBbfVOGpG/view?pli=1',
    image: './projects/OIP.jpg'
  },
  {
    title: 'AI-Based ICU Multi-Patient Monitoring',
    description: 'MATLAB pipeline from synthetic ECG, respiration and SpO2 signals to filtering, feature extraction and a Stable/Monitor/Warning/Critical triage engine.',
    tags: ['MATLAB', 'DSP', 'ECG Analysis', 'Rule-Based AI'],
    report: 'https://drive.google.com/file/d/10AxvcnP4LEieSjBFooD_RCJem9zwmyd9/view',
    image: './projects/health.jpg'
  },
  {
    title: 'SmartKart: AI-Powered Grocery Assistant',
    description: 'Chrome extension with a Flask backend for grocery inventory, expiry tracking and budget tracking, plus Spoonacular-powered recipe suggestions from pantry items.',
    tags: ['Python', 'Flask', 'REST APIs', 'SQL', 'Git', 'CI/CD'],
    github: 'https://github.com/NiharikaSingh0306/SmartKart',
    image: './projects/sk.png'
  },
  {
    title: 'Expecting Ease: Healthcare Web Portal',
    description: 'Healthcare platform with appointment scheduling, chatbot support and pregnancy care resources. MEDITHON Hackathon finalist.',
    tags: ['Python', 'JavaScript', 'HTML', 'CSS', 'REST APIs'],
    demo: 'https://priyankaaaa7.github.io/MEDITHON_PANS/index.html',
    image: './projects/ex.jpg'
  },


]
