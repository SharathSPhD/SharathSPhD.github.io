const tn = 'https://www.technektar.com';
export const technektar = tn;

export const me = {
  name: 'Sharath Sathish',
  title: 'Sharath Sathish | AI, engineering and research',
  description:
    'Sharath Sathish builds AI for problems that sit between fields: AI safety, reasoning, energy and pricing. Founder of TechNektar, with a career from ISRO and GE to bp and Eastnets.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sharath-s/' },
    { label: 'GitHub', href: 'https://github.com/SharathSPhD' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=dcyu5ucAAAAJ&hl=en' },
    { label: 'Medium', href: 'https://medium.com/@sharath.ai.colab' },
    { label: 'Substack', href: 'https://technektar.substack.com/' },
    { label: 'X', href: 'https://x.com/Dr_SharathS' },
  ],
};

export const work = [
  { name: 'Active Circuit Discovery', text: 'An agent that finds which features inside a language model drive its answer. Peer-reviewed in Symmetry.', href: `${tn}/research/active-circuit-discovery/` },
  { name: 'Prabodha', text: 'A jailbreak defence that works from inside the model. In early tests it halved successful attacks without refusing more safe requests.', href: `${tn}/research/prabodha/` },
  { name: 'Pramana', text: 'Teaches small language models to doubt, test and only then answer, using the Navya-Nyāya school of logic.', href: `${tn}/research/pramana/` },
  { name: 'Prabhāsa-BabyLM', text: 'A model trained on a child-sized amount of text. Ranked 3rd on the BabyLM 2026 Strict track.', href: `${tn}/research/prabhasa-babylm/` },
  { name: 'sCO2RL', text: 'A learning controller for a simulated power plant. It beat a tuned standard controller by 30% to 39% in normal running.', href: `${tn}/research/sco2rl/` },
  { name: 'DreamPrice', text: 'Learns retail pricing by imagining what each price would do before it sets one.', href: `${tn}/research/dreamprice/` },
];

export const career = [
  { when: '2026 to now', where: 'Eastnets', role: 'Group AI & Data Science Manager, Product Development', text: 'Leading the AI, machine learning and data science function in product development.' },
  { when: '2022 to 2026', where: 'bp', role: 'AI, ML & Data Science Global Lead', text: 'Pricing, retail analytics and supply-chain optimisation, and AI for engineering.' },
  { when: '2021 to 2022', where: 'City, University of London', role: 'Postdoctoral Research Fellow', text: 'Turbomachinery for supercritical CO₂, to recover waste heat from industry.' },
  { when: '2016 to 2021', where: 'Indian Institute of Science', role: 'Research and commercialisation, energy technologies', text: 'Supercritical CO₂ power and refrigeration, from cycle design to a test loop.' },
  { when: '2019 to 2020', where: 'ModeliCon InfoTech', role: 'AI/ML consultant', text: 'Health monitoring and early warning for aircraft engines, a national winner in India’s Dare to Dream 2.0.' },
  { when: '2010 to 2020', where: 'GE', role: 'Technical leader, lead data scientist, then engineering manager', text: 'Steam turbines first, then machine learning to monitor them, then a team doing both.' },
  { when: '2003 to 2010', where: 'Indian Space Research Organisation', role: 'Research engineer, then senior research scientist', text: 'Gyroscopes that help launch vehicles and satellites know which way they are pointing.' },
];

export const education = [
  { name: 'PhD, Energy Engineering', where: 'Indian Institute of Science', text: 'Supercritical CO₂ power cycles and turbomachinery.', href: 'https://etd.iisc.ac.in/handle/2005/5553' },
  { name: 'MSc, Computer Science with Artificial Intelligence', where: 'University of York', text: 'Finding circuits in large language models with active inference.', href: 'https://doi.org/10.3390/sym18061043' },
];

const pre = (n: string) => `https://doi.org/10.20944/preprints${n}.v1`;
const doi = (d: string) => `https://doi.org/${d}`;
export interface Paper { title: string; venue: string; year: number; href: string; with?: string; page?: string }
export const aiPapers: Paper[] = [
  { title: 'Active Circuit Discovery: A Multi-Action POMDP Agent for Causal Feature Identification in Transformer Attribution Graphs', venue: 'Symmetry 18(6), 1043. Peer-reviewed', year: 2026, href: doi('10.3390/sym18061043'), with: 'Mominul Ahsan, Majid Latifi', page: 'active-circuit-discovery' },
  { title: 'Refusal as a Broken Symmetry: Mechanistic Interpretability of Output-Policy Capture Across Jailbreak, Hypnosis, and Vaśīkaraṇa', venue: 'Preprint', year: 2026, href: pre('202607.0139'), page: 'refusal-symmetry' },
  { title: 'Recognition-Gated Workspace Steering: Pratyabhijñā as an Engineering Specification for Language Model Control', venue: 'Preprint', year: 2026, href: pre('202607.0895'), page: 'prabodha' },
  { title: 'Pramana: Fine-Tuning Large Language Models for Epistemic Reasoning through Navya-Nyaya', venue: 'arXiv 2604.04937', year: 2026, href: 'https://arxiv.org/abs/2604.04937', page: 'pramana' },
  { title: 'Prabhasa-BabyLM: Matched-Budget Tests of Paninian Structure in Small-Model Pretraining', venue: 'Preprint', year: 2026, href: pre('202608.2220'), with: 'Harikishore Tadigotla', page: 'prabhasa-babylm' },
  { title: 'Pratyakṣa: A Context-Engineering System for Long-Context, Hallucination-Resistant Agentic AI', venue: 'Zenodo', year: 2026, href: 'https://zenodo.org/records/19680692' },
  { title: 'strataq: Quantal Response Equilibria, Their Derivatives, Their Geometry and Their Dissipation in One Library', venue: 'Preprint', year: 2026, href: pre('202608.1509'), page: 'strataq' },
  { title: 'The Irreversibility Plane: Response Asymmetry and Dissipation Are Independent Coordinates of Strategic Non-Equilibrium', venue: 'Preprint', year: 2026, href: pre('202608.1558'), page: 'strataq' },
  { title: 'The Thermodynamic Cost of Changing Incentives: Quench Protocols on Quantal-Response Dynamics and the Measurement Floor They Impose', venue: 'Preprint', year: 2026, href: pre('202608.1550'), page: 'strataq' },
];
export const energyPapers: Paper[] = [
  { title: 'Inverse Airfoil Design as Constrained Root-Finding: A Monolithic CST-Newton Formulation', venue: 'Preprint', year: 2026, href: pre('202608.0845'), page: 'cins' },
  { title: 'Centrifugal Compressor Design and Surge Simulation for Active Inference Based Control', venue: 'ASME Turbo Expo', year: 2024, href: doi('10.1115/GT2024-124905'), with: 'Mahmoud Khader, Abdulnaser Sayma, Sunil Shah' },
  { title: 'Wind Tunnel Testing and Modeling Implications of an Advanced Turbine Cascade', venue: 'arXiv 2407.11210', year: 2024, href: 'https://arxiv.org/abs/2407.11210' },
  { title: 'Equation of State Based Analytical Formulation for Optimization of sCO₂ Brayton Cycle', venue: 'The Journal of Supercritical Fluids 177', year: 2021, href: doi('10.1016/j.supflu.2021.105351'), with: 'Pramod Kumar' },
  { title: 'Analysis of a 10 MW Recompression Supercritical Carbon Dioxide Cycle for Tropical Climatic Conditions', venue: 'Applied Thermal Engineering 186', year: 2021, href: doi('10.1016/j.applthermaleng.2020.116499'), with: 'Pramod Kumar, Abdul Nassar' },
  { title: 'Novel Approaches for sCO₂ Axial Turbine Design', venue: 'ASME Turbo Expo', year: 2019, href: doi('10.1115/GT2019-90606'), with: 'Pramod Kumar, Adi Narayana Namburi and others' },
  { title: 'Design of 20 kW Turbomachinery for Closed Loop Supercritical Carbon Dioxide Brayton Test Loop Facility', venue: 'ASME Turbo Expo', year: 2019, href: doi('10.1115/GT2019-90876'), with: 'Lakshminarayanan Seshadri, Pramod Kumar and others' },
  { title: 'Simple Recuperated s-CO₂ Cycle Revisited: Optimization of Operating Parameters for Maximum Cycle Efficiency', venue: 'ASME Turbo Expo', year: 2019, href: doi('10.1115/GT2019-90315'), with: 'Anchit Dutta, Adhip Gupta, Aman Bandooni, Pramod Kumar' },
  { title: 'Brayton Cycle Supercritical CO₂ Power Block for Industrial Waste Heat Recovery', venue: 'ASME Gas Turbine India', year: 2019, href: doi('10.1115/GTINDIA2019-2347'), with: 'Pramod Kumar and others' },
  { title: 'Optimization of Operating Parameters of a Recompression sCO₂ Cycle for Maximum Efficiency', venue: 'ASME Turbo Expo', year: 2017, href: doi('10.1115/GT2017-64625'), with: 'Pramod Kumar, Clifford K. Ho and others' },
];
export const patents = [
  { title: 'Power plants with an integrally geared steam compressor', text: 'Patent application. With Kalyankumar Venkatachalam, Adi Narayana Namburi and Rakesh Govindasamy, for Nuovo Pignone.', href: 'https://patents.google.com/patent/WO2015055543A1/en' },
  { title: 'Novel cycles for waste heat recovery applications', text: 'Granted, India. Application 201941013175, filed 1 April 2019.' },
];

export const made = [
  { kind: 'Book', name: 'The Proven Word', text: 'A classic on language by Bhartṛhari, with its readings checked by a computer proof system.', href: `${tn}/publishing/the-proven-word/` },
  { kind: 'Talk', name: 'Active Circuit Discovery', text: 'A live session for the Active Inference Institute.', href: 'https://www.youtube.com/watch?v=U9Z0TIeq1Fc' },
  { kind: 'Film', name: '2026 in flight', text: 'A year of work, seen from inside a butterfly.', href: `${tn}/2026/` },
  { kind: 'Music', name: 'neo-fm', text: 'Say what you wish for and hear it as a song, in seven languages.', href: `${tn}/products/neo-fm/` },
];

const m = 'https://medium.com/@sharath.ai.colab';
export const essays = [
  { date: '2026-05-01', title: 'Pratyabhijñā Creative Engine', href: `${m}/pratyabhij%C3%B1%C4%81-creative-engine-69531916e845` },
  { date: '2026-04-21', title: 'When the Context Window Is Big and the Agent Is Still Confused', href: `${m}/when-the-context-window-is-big-and-the-agent-is-still-confused-7cfba674b6b5` },
  { date: '2026-02-26', title: 'DreamPrice: An AI That Learns to Price by Dreaming', href: `${m}/dreamprice-an-ai-that-learns-to-price-by-dreaming-e9b1e99eea0d` },
  { date: '2026-02-25', title: 'Architectures of Artificial Mind', href: `${m}/architectures-of-artificial-mind-954feb712921` },
  { date: '2026-02-21', title: 'Teaching an AI to Run a Power Plant: Inside sCO2RL', href: `${m}/teaching-an-ai-to-run-a-power-plant-inside-sco2rl-6d89d9db3b97` },
  { date: '2026-02-14', title: 'Fine-Tuning Large Language Models for Epistemic Reasoning through Navya-Nyaya', href: `${m}/fine-tuning-large-language-models-for-epistemic-reasoning-through-navya-nyaya-57775f7147d5` },
  { date: '2026-01-27', title: 'AI and the Taittiriya Upanishad', href: `${m}/ai-and-the-taittiriya-upanishad-518498e70de0` },
  { date: '2025-02-11', title: 'The Coffee Shop Mystery, Part D: Flow Dance', href: `${m}/the-coffee-shop-mystery-part-d-flow-dance-52a5a37d0af7` },
];

/** Older essays with a page here since 2024. Their addresses must not change. */
export const posts = [
  { slug: '2024/03/25/chatgpt-and-hike-to-saturn', date: '2024-03-25', title: 'ChatGPT and a Hike to Saturn’s Moon', outlet: 'Medium', href: `${m}/chatgpt-and-a-hike-to-saturns-moon-d859836819fd`,
    body: ['Wondering what this crazy analogy between a Large Language Model (LLM) and a celestial body is all about? Rest assured, this is not an imaginary rant (or perhaps the vociferous LLM proponents would argue it to be a chain-of-thought logical reasoning?) from a chatbot. Let’s take a step back and piece things together, drawing from my experience straddling multiple professional worlds from aerospace engineering to data science over the last two decades.', 'There would hardly be any child who would not be bemused or played with a spinning top. Add a dash of colours to the top and it transforms into a spinning rainbow. A top which is perhaps as old as humanity in some sense is a seed to what we call today as gyroscope which has revolutionised space travel and consumer goods (mobile phones) alike. And that is where the hike to Saturn’s moon becomes possible.'] },
  { slug: '2024/02/15/enigma-entropy', date: '2024-02-15', title: 'Enigma & Entropy: Transforming Engineering & Shaping Tomorrow', outlet: 'LinkedIn', href: 'https://www.linkedin.com/pulse/enigma-entropy-transforming-engineering-shaping-sharath-sathish-phd-40zle/',
    body: ['The convergence of traditional engineering disciplines with modern digital technologies is creating unprecedented opportunities for innovation. This exploration looks at how concepts from thermodynamics and information theory can guide our understanding of complex engineered systems.'] },
  { slug: '2024/02/08/rivers-of-thought', date: '2024-02-08', title: 'Rivers of Thought: Beyond Generative AI', outlet: 'LinkedIn', href: 'https://www.linkedin.com/pulse/rivers-thought-beyond-generative-ai-sharath-sathish-phd-fd57e/',
    body: ['The evolution of artificial intelligence has brought us to a fascinating crossroads. While generative AI has revolutionized how we interact with technology, what lies beyond these current models presents even more intriguing possibilities. This article explores the future landscape of AI development and its implications for technology and society.'] },
];
export const nice = (d: string) => new Date(d).toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
