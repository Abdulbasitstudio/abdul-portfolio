// Edit everything about you here — the whole site reads from this file.

export const profile = {
  name: ['Abdul', 'Basit'],
  role: 'Web developer and AI engineer',
  city: 'Munich, Germany',
  intro:
    'A full-stack developer who builds fast websites, RAG-powered support chats and the software behind them, handled from first idea to launch.',
  status: 'Open to new projects',
  email: 'hello@abdulbasit.dev', // TODO: replace with your real email
  links: [
    { label: 'GitHub', href: 'https://github.com/' }, // TODO: your profile URLs
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  ],
}

export const stack = [
  'TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C++', 'Go', 'Rust',
  'React.js', 'Angular', 'Next.js', 'Three.js', 'GLSL', 'Tailwind', 'Framer Motion', 'HTML & CSS',
  'Node.js', 'NestJS', 'FastAPI', 'GraphQL', 'MySQL', 'CMS', 'RAG', 'LangChain',
  'Docker', 'AWS', 'Linux', 'Redis', 'NGINX', 'GitHub Actions', 'Git', 'Vector databases',
]

/* Areas of expertise: four flip cards */
export const expertise = [
  { title: 'Languages', note: 'What I write code in', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'Java', 'C++', 'Go', 'Rust'] },
  { title: 'Frontend', note: 'What people see and touch', items: ['React.js', 'Angular', 'Next.js', 'Three.js', 'GLSL', 'Tailwind', 'Framer Motion', 'HTML & CSS'] },
  { title: 'Backend', note: 'What runs behind the screen', items: ['Node.js', 'NestJS', 'FastAPI', 'GraphQL', 'MySQL', 'CMS', 'RAG', 'LangChain'] },
  { title: 'Infrastructure', note: 'How it stays online', items: ['Docker', 'AWS', 'Linux', 'Redis', 'NGINX', 'GitHub Actions', 'Git', 'Vector databases'] },
]

/* What I build: the four-part pager */
export const builds = [
  { title: 'Websites', points: ['Company and portfolio sites', 'Online shops', 'Motion, 3D and WebGL', 'Fast and easy to update'] },
  { title: 'Support chats', points: ['RAG assistants that read your docs', 'Answers with sources', 'Human handoff when unsure', 'German and English'] },
  { title: 'AI tools', points: ['Document question-and-answer', 'Message sorting and drafting', 'Automations and integrations', 'Prompt design and testing'] },
  { title: 'Software', points: ['APIs and back ends', 'Dashboards and internal tools', 'MySQL and vector databases', 'Docker and cloud deploys'] },
]

/* ---------- Featured: RAG support chat ---------- */
export const rag = {
  title: 'RAG support chat',
  status: 'In development',
  pitch:
    'A customer-support assistant that answers from a company’s own help docs, cites the page it used, and hands the conversation to a human when it is not sure.',
  problem:
    'Support teams answer the same questions every day, and generic chatbots make things up. Customers need answers they can trust, at any hour.',
  steps: [
    { name: 'Ingest', text: 'Load PDFs, help-centre pages and FAQs.' },
    { name: 'Chunk', text: 'Split them into small, overlapping passages.' },
    { name: 'Embed', text: 'Turn each passage into a vector that captures its meaning.' },
    { name: 'Store', text: 'Save the vectors in a vector database.' },
    { name: 'Retrieve', text: 'Find the passages closest to the customer’s question.' },
    { name: 'Answer', text: 'The LLM writes a reply from those passages only, with sources.' },
  ],
  features: [
    { title: 'Answers with sources', text: 'Every reply links to the document it came from, so customers and agents can check it.' },
    { title: 'Human handoff', text: 'When retrieval confidence is low, the chat says so and passes the case to a support agent.' },
    { title: 'Replies in the customer’s language', text: 'Ask in German or English and get the answer in the same language.' },
    { title: 'Easy knowledge updates', text: 'Upload a new PDF or page and it is searchable minutes later. No retraining.' },
    { title: 'Conversation memory', text: 'Follow-up questions keep the context of the chat so far.' },
    { title: 'Gaps report', text: 'Questions it could not answer are logged, showing which docs to write next.' },
  ],
  tech: ['Python', 'LangChain', 'LLM API', 'Embeddings', 'Chroma / FAISS', 'FastAPI', 'React widget'],
}

/* Knowledge base for the live RAG demo. Each item is one "chunk". */
export const knowledge = [
  { id: 'services', source: 'services.md', text: 'I build websites and web apps with React.js and Angular, back ends in Java and Python with MySQL databases, and AI tools such as RAG support chats, document Q&A assistants and small automations.' },
  { id: 'rag', source: 'rag-chat.md', text: 'A RAG support chat searches your own documents first, then lets the language model write an answer using only what it found. That keeps answers accurate and lets every reply show its source.' },
  { id: 'sources', source: 'rag-chat.md', text: 'The chat can learn from PDFs, help-centre and website pages, FAQ lists, and exported docs. Adding a new document makes it searchable without retraining any model.' },
  { id: 'handoff', source: 'rag-chat.md', text: 'If the assistant cannot find a good match in the documents, it does not guess. It tells the customer and hands the conversation to a human support agent.' },
  { id: 'language', source: 'rag-chat.md', text: 'Customers can ask in German or English and the assistant replies in the same language, even if the documents are written in only one of them.' },
  { id: 'privacy', source: 'privacy.md', text: 'Your documents stay in your own vector database. The setup can run on EU servers, and nothing is used to train public models.' },
  { id: 'stack', source: 'stack.md', text: 'Languages and databases I use: TypeScript, JavaScript, Python, Java, C++, Go, Rust and SQL for code; MySQL for relational databases; vector databases such as Chroma or FAISS for AI search. Front end: React.js, Angular, Next.js, Three.js, Tailwind and Framer Motion. Back end: Node.js, NestJS, FastAPI, GraphQL and LangChain. Infrastructure: Docker, AWS, Linux, Redis, NGINX and GitHub Actions.' },
  { id: 'location', source: 'about.md', text: 'I am based in Munich, Germany, studying Applied Informatics. I take on volunteering projects to solve real problems, and I work remotely with clients anywhere.' },
  { id: 'start', source: 'contact.md', text: 'To start a project, send a short message with what you need, which documents or pages are involved, and your timeline. I will reply with a plan.' },
  { id: 'website', source: 'services.md', text: 'Websites I build are responsive, load fast on phones, and are easy for you to update. They can include animations, contact forms, a MySQL-backed data layer and an embedded support chat.' },
]

export const ragSuggestions = [
  'How does the RAG chat avoid making things up?',
  'Can it answer in German?',
  'What documents can it learn from?',
  'Where is my data stored?',
  'What is the weather tomorrow?',
]

export const categories = ['All', 'Web', 'AI']

// size: 'wide' | 'tall' | 'normal' controls the tile shape in the grid
// TODO: replace the example projects with your real ones
export const projects = [
  {
    id: 'rentacar',
    title: 'DriveNow car rental',
    category: 'Web',
    size: 'wide',
    year: '2026',
    summary: 'Full-stack car rental site with bookings, pricing rules and a hybrid Graph RAG chat assistant.',
    body:
      'React front end, FastAPI back end and Firebase Auth/Firestore for accounts and bookings. Pricing (protection packages, one-way and young-driver fees) is computed server-side only. The built-in assistant uses a hybrid Graph RAG pipeline: Neo4j keyword and vector search fused by reciprocal rank, graph traversal for related facts, and live availability joined in before the LLM answers — grounded only in retrieved data, in German or English.',
    stack: ['React', 'FastAPI', 'Firebase', 'Neo4j', 'Groq', 'Gemini', 'Docker'],
    hue: '#C94A2B',
    demo: 'https://rentacar-4v7n.onrender.com',
    github: 'https://github.com/Abdulbasitstudio/rentacar',
  },
  {
    id: 'ragchat',
    title: 'RAG support chat',
    category: 'AI',
    size: 'wide',
    year: '2026',
    summary: 'Support assistant that answers from company docs, with sources and human handoff.',
    body:
      'My current main project. Documents are chunked, embedded and stored in a vector database; each question retrieves the closest passages and the LLM answers only from them. Low-confidence questions go to a human agent.',
    stack: ['Python', 'LangChain', 'Embeddings', 'FastAPI', 'React'],
    hue: '#2B47F0',
  },
  {
    id: 'portfolio',
    title: 'This portfolio',
    category: 'Web',
    size: 'tall',
    year: '2026',
    summary: 'React single-page app with shared-layout animations and a live RAG demo.',
    body:
      'React 19, Vite and Framer Motion. Projects filter with animated layout changes and open through shared-element transitions; the RAG demo runs retrieval in the browser and shows which passages it used.',
    stack: ['React', 'Vite', 'Framer Motion'],
    hue: '#15232D',
  },
  {
    id: 'agent',
    title: 'Study buddy agent',
    category: 'AI',
    size: 'normal',
    year: '2026',
    summary: 'LangChain agent that answers questions about lecture slides.',
    body:
      'Built while taking an LLM engineering course. Lecture PDFs are split into chunks and indexed; the agent answers with the slide number, so every answer can be checked.',
    stack: ['Python', 'LangChain', 'Vector DB'],
    hue: '#5B4BB0',
  },
  {
    id: 'shop',
    title: 'Local shop storefront',
    category: 'Web',
    size: 'normal',
    year: '2025',
    summary: 'Responsive product site with a cart and order-by-WhatsApp flow.',
    body:
      'A mobile-first storefront for a small business: product catalogue, search, a cart stored in the browser, and checkout that sends the order straight to the owner on WhatsApp.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    hue: '#4E6B5C',
  },
]

// Your path so far, oldest first. TODO: add years where you want them.
export const timeline = [
  { when: 'Pakistan', title: 'Started with web development', text: 'Learned HTML, CSS and JavaScript, then React.js and Angular for the front end and Java for the back end, and built my first websites.' },
  { when: 'Islamabad', title: 'Associate degree in Computer Science', text: 'Capital University of Science and Technology (CUST): programming in Java and C++, MySQL databases and software engineering.' },
  { when: 'Germany', title: 'Moved to Germany', text: 'Left Pakistan to build my career in Germany.' },
  { when: '2026', title: 'LLM engineering', text: 'Deep-dived into large language models, embeddings, RAG and agents with LangChain.' },
  { when: '2026', title: 'B.Sc. Applied Informatics', text: 'Studying at Hochschule Weihenstephan-Triesdorf (HSWT).' },
  { when: 'Munich', title: 'Volunteering projects', text: 'Since moving to Munich I take on volunteering projects and look for practical solutions to the problems I find.' },
  { when: 'Now', title: 'Building the RAG support chat', text: 'Turning what I learned into a support assistant businesses can actually use.' },
]
