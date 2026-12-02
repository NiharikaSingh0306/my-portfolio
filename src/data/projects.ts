// To add a project, add another object to this array. Nothing else to change.
// github / demo / image are optional; missing ones are hidden.
export interface Project { title: string; description: string; tags: string[]; github?: string; demo?: string; paper?: string; report?: string; image?: string }
const TODO = 'Add a short description of this project in src/data/projects.ts.'
export const projects: Project[] = [
  { title: 'DecisionLedger', description: 'A structured decision-management platform for recording, tracking, and maintaining the history of engineering and team decisions.', tags: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'], github: 'https://github.com/NiharikaSingh0306/DecisionLedger', },
  { title: 'ORBY:Spacecraft Anomaly Detection', description: 'A spacecraft telemetry monitoring system that detects anomalous behaviour in NASA SMAP and MSL datasets using machine learning.', tags: ['Python', 'FastAPI', 'Machine Learning', 'React'], github: 'https://github.com/NiharikaSingh0306/ORBY', },
  { title: 'SmartKart: AI-Powered Grocery Assistant', description: 'Chrome extension with a Flask backend for grocery inventory, expiry tracking and budget tracking, plus Spoonacular-powered recipe suggestions from pantry items.', tags: ['Python', 'Flask', 'REST APIs', 'SQL', 'Git', 'CI/CD'], github: '' },
  { title: 'Expecting Ease: Healthcare Web Portal', description: 'Healthcare platform with appointment scheduling, chatbot support and pregnancy care resources. MEDITHON Hackathon finalist.', tags: ['Python', 'JavaScript', 'HTML', 'CSS', 'REST APIs'], demo: '' },
  { title: 'Dynamic Port Knocking Server Security', description: 'Time-synchronised SHA-256 knock sequences, automated Windows firewall rules, and brute-force and port-scan detection with real-time logging.', tags: ['Python', 'Sockets', 'SHA-256', 'Windows Firewall'] },
  { title: 'Green Modulation in Wireless Sensor Networks', description: 'Arduino WSN prototype using GFSK at 250 kbps, reaching 0.29 µJ/bit energy and 97.6% average packet reliability. Research paper.', tags: ['Arduino', 'GFSK', 'IoT', 'Embedded Systems'] },
  { title: 'AI-Based ICU Multi-Patient Monitoring', description: 'MATLAB pipeline from synthetic ECG, respiration and SpO2 signals to filtering, feature extraction and a Stable/Monitor/Warning/Critical triage engine.', tags: ['MATLAB', 'DSP', 'ECG Analysis', 'Rule-Based AI'] },

]
