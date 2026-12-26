// thoda zada ts ho gya idhar
// order = keycap layout, 6 per row
export enum SkillNames {
  PYTHON = "python",
  SQL = "sql",
  JAVA = "java",
  NUMPY = "numpy",
  PANDAS = "pandas",
  MATPLOTLIB = "matplotlib",
  SEABORN = "seaborn",
  SCIKITLEARN = "scikitlearn",
  PYTORCH = "pytorch",
  HUGGINGFACE = "huggingface",
  LANGCHAIN = "langchain",
  RAG = "rag",
  LLMS = "llms",
  FASTAPI = "fastapi",
  RESTAPIS = "restapis",
  STREAMLIT = "streamlit",
  DOCKER = "docker",
  GIT = "git",
  GITHUB_ACTIONS = "githubactions",
  SQLITE = "sqlite",
  VECTOR_DB = "vectordb",
  JUPYTER = "jupyter",
  COLAB = "colab",
  OPENAI = "openai",
}
export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  /** Optional local artwork for the 3D key; falls back to icon. */
  keyboardIcon?: string;
  /** Plastic color of the 3D keycap; independent of the HTML brand accent. */
  keyboardColor?: string;
  /** Browser KeyboardEvent.code, e.g. KeyJ. Defaults to the displayed key order. */
  shortcut?: string;
};
export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.PYTHON]: {
    id: 1,
    name: "python",
    keyboardIcon: "/assets/keyboard/logos/python.svg",
    label: "Python",
    shortDescription: "Programming language for AI, machine learning and automation.",
    color: "#3776AB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardColor: "#3B82F6",
  },
  [SkillNames.SQL]: {
    id: 2,
    name: "sql",
    keyboardIcon: "/assets/keyboard/logos/sql.svg",
    label: "SQL",
    shortDescription: "Querying and managing relational databases.",
    color: "#2878D0",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    keyboardColor: "#0284C7",
  },
  [SkillNames.JAVA]: {
    id: 3,
    name: "java",
    keyboardIcon: "/assets/keyboard/logos/java.svg",
    label: "Java",
    shortDescription: "Object-oriented programming and application development.",
    color: "#FFFFFF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
    keyboardColor: "#EA580C",
  },
  [SkillNames.NUMPY]: {
    id: 4,
    name: "numpy",
    keyboardIcon: "/assets/keyboard/logos/numpy.svg",
    label: "NumPy",
    shortDescription: "Numerical computing and multidimensional array operations.",
    color: "#4DABCF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg",
    keyboardColor: "#06B6D4",
  },
  [SkillNames.PANDAS]: {
    id: 5,
    name: "pandas",
    keyboardIcon: "/assets/keyboard/logos/pandas.svg",
    label: "Pandas",
    shortDescription: "Data manipulation, cleaning and analysis.",
    color: "#FFFFFF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg",
    keyboardColor: "#E2E8F0",
  },
  [SkillNames.MATPLOTLIB]: {
    id: 6,
    name: "matplotlib",
    keyboardIcon: "/assets/keyboard/logos/matplotlib.svg",
    label: "Matplotlib",
    shortDescription: "Creating statistical plots and data visualizations.",
    color: "#FFFFFF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg",
    keyboardColor: "#6366F1",
  },
  [SkillNames.SEABORN]: {
    id: 7,
    name: "seaborn",
    keyboardIcon: "/assets/keyboard/logos/seaborn-1.svg",
    label: "Seaborn",
    shortDescription: "Statistical data visualization using Python.",
    color: "#159E9A",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    keyboardColor: "#14B8A6",
  },
  [SkillNames.SCIKITLEARN]: {
    id: 8,
    name: "scikitlearn",
    keyboardIcon: "/assets/keyboard/logos/scikitlearn.svg",
    label: "Scikit-learn",
    shortDescription: "Machine learning algorithms, preprocessing and model evaluation.",
    color: "#F7931E",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
    keyboardColor: "#F59E0B",
  },
  [SkillNames.PYTORCH]: {
    id: 9,
    name: "pytorch",
    keyboardIcon: "/assets/keyboard/logos/pytorch.svg",
    label: "PyTorch",
    shortDescription: "Deep learning framework for neural networks and AI models.",
    color: "#EE4C2C",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
    keyboardColor: "#EF4444",
  },
  [SkillNames.HUGGINGFACE]: {
    id: 10,
    name: "huggingface",
    keyboardIcon: "/assets/keyboard/logos/huggingface.svg",
    label: "Hugging Face",
    shortDescription: "Open-source ecosystem for pretrained models and AI development.",
    color: "#FFD21E",
    icon: "https://cdn.simpleicons.org/huggingface/FFD21E",
    keyboardColor: "#4F46E5",
  },
  [SkillNames.LANGCHAIN]: {
    id: 11,
    name: "langchain",
    keyboardIcon: "/assets/keyboard/logos/langchain.svg",
    label: "LangChain",
    shortDescription: "Framework for building applications powered by LLMs.",
    color: "#FFFFFF",
    icon: "https://cdn.simpleicons.org/langchain/FFFFFF",
    keyboardColor: "#10B981",
  },
  [SkillNames.RAG]: {
    id: 12,
    name: "rag",
    keyboardIcon: "/assets/keyboard/logos/rag.svg",
    label: "RAG",
    shortDescription: "Grounding LLM responses using external knowledge retrieval.",
    color: "#8957C9",
    icon: "https://cdn.simpleicons.org/langchain/FFFFFF",
    keyboardColor: "#8B5CF6",
  },
  [SkillNames.LLMS]: {
    id: 13,
    name: "llms",
    keyboardIcon: "/assets/keyboard/logos/llms.svg",
    label: "LLMs",
    shortDescription: "Large language models for text understanding and generation.",
    color: "#8957C9",
    icon: "https://cdn.simpleicons.org/googlegemini/FFFFFF",
    keyboardColor: "#A855F7",
  },
  [SkillNames.FASTAPI]: {
    id: 14,
    name: "fastapi",
    keyboardIcon: "/assets/keyboard/logos/fastapi.svg",
    label: "FastAPI",
    shortDescription: "High-performance Python framework for building APIs.",
    color: "#009688",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardColor: "#059669",
  },
  [SkillNames.RESTAPIS]: {
    id: 15,
    name: "restapis",
    keyboardIcon: "/assets/keyboard/logos/restapis.svg",
    label: "REST APIs",
    shortDescription: "HTTP-based interfaces for communication between applications.",
    color: "#D58A32",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
    keyboardColor: "#0EA5E9",
  },
  [SkillNames.STREAMLIT]: {
    id: 16,
    name: "streamlit",
    keyboardIcon: "/assets/keyboard/logos/streamlit.svg",
    label: "Streamlit",
    shortDescription: "Building interactive data science and machine learning apps.",
    color: "#FF4B4B",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/streamlit/streamlit-original.svg",
    keyboardColor: "#F43F5E",
  },
  [SkillNames.DOCKER]: {
    id: 17,
    name: "docker",
    keyboardIcon: "/assets/keyboard/logos/docker.svg",
    label: "Docker",
    shortDescription: "Containerizing applications for consistent deployment.",
    color: "#2496ED",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    keyboardColor: "#2563EB",
  },
  [SkillNames.GIT]: {
    id: 18,
    name: "git",
    keyboardIcon: "/assets/keyboard/logos/git.svg",
    label: "Git",
    shortDescription: "Version control for tracking and managing code changes.",
    color: "#F05032",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    keyboardColor: "#DC2626",
  },
  [SkillNames.GITHUB_ACTIONS]: {
    id: 19,
    name: "githubactions",
    keyboardIcon: "/assets/keyboard/logos/githubactions.svg",
    label: "GitHub Actions",
    shortDescription: "Automating software workflows and CI/CD pipelines.",
    color: "#FFFFFF",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
    keyboardColor: "#334155",
  },
  [SkillNames.SQLITE]: {
    id: 20,
    name: "sqlite",
    keyboardIcon: "/assets/keyboard/logos/sqlite.svg",
    label: "SQLite",
    shortDescription: "Lightweight relational database engine.",
    color: "#003B57",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg",
    keyboardColor: "#0369A1",
  },
  [SkillNames.VECTOR_DB]: {
    id: 21,
    name: "vectordb",
    keyboardIcon: "/assets/keyboard/logos/vectordb.svg",
    label: "Vector Databases",
    shortDescription: "Storing and searching vector embeddings for semantic retrieval.",
    color: "#414956",
    icon: "https://cdn.simpleicons.org/qdrant/FFFFFF",
    keyboardColor: "#7C3AED",
  },
  [SkillNames.JUPYTER]: {
    id: 22,
    name: "jupyter",
    keyboardIcon: "/assets/keyboard/logos/jupyter.svg",
    label: "Jupyter",
    shortDescription: "Interactive notebooks for Python development and experimentation.",
    color: "#F37626",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
    keyboardColor: "#F97316",
  },
  [SkillNames.COLAB]: {
    id: 23,
    name: "colab",
    keyboardIcon: "/assets/keyboard/logos/colab.svg",
    label: "Google Colab",
    shortDescription: "Cloud-based notebooks for Python and machine learning.",
    color: "#F9AB00",
    icon: "https://cdn.simpleicons.org/googlecolab/F9AB00",
    keyboardColor: "#1E293B",
  },
  [SkillNames.OPENAI]: {
    id: 24,
    name: "openai",
    keyboardIcon: "/assets/keyboard/logos/openai-2.svg",
    label: "OpenAI API",
    shortDescription: "Integrating language models into AI-powered applications.",
    color: "#FFFFFF",
    icon: "https://cdn.simpleicons.org/googlegemini/FFFFFF",
    keyboardColor: "#F8FAFC",
  },
};

for (const skill of Object.values(SKILLS)) {
  const path = `/assets/keyboard/logos/${skill.name}.svg?v=2`;
  skill.icon = path;
  skill.keyboardIcon = path;
}

const KEY_COLORS: Record<SkillNames, string> = {
  python: "#FDA4AF",        // rose
  sql: "#F59E0B",           // amber
  java: "#FEF3C7",          // cream
  numpy: "#FDBA74",         // peach
  pandas: "#A3E635",        // lime
  matplotlib: "#7C3AED",    // violet
  seaborn: "#F97316",       // orange
  scikitlearn: "#134E4A",   // deep teal
  pytorch: "#FDE047",       // yellow
  huggingface: "#4C1D95",   // deep purple
  langchain: "#15803D",     // green
  rag: "#DB2777",           // pink
  llms: "#BEF264",          // light lime
  fastapi: "#FECDD3",       // blush
  restapis: "#1D4ED8",      // blue
  streamlit: "#A5F3FC",     // aqua
  docker: "#0284C7",        // sky blue
  git: "#DC2626",           // red
  githubactions: "#FEF08A", // light yellow
  sqlite: "#FCD34D",        // gold
  vectordb: "#2DD4BF",      // turquoise
  jupyter: "#312E81",       // indigo
  colab: "#0F766E",         // teal
  openai: "#6EE7B7",        // mint
};

for (const skill of Object.values(SKILLS)) {
  skill.keyboardColor = KEY_COLORS[skill.name as SkillNames];
}

export type Experience = {
  id: number;
  // multiple periods = returning stint, avoids a duplicate card
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "2025", end: "Present" }],
    title: "AI Systems & RAG Engineer",
    company: "DBVision · Independent",
    description: [
      "Designing and shipping production RAG pipelines, document intelligence systems, and agentic AI workflows.",
      "Building DocuMind with LangChain, FAISS, HuggingFace, and RAGAS evaluation metrics.",
      "Measuring retrieval precision, faithfulness, and answer relevance with real evaluation benchmarks.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.LANGCHAIN,
      SkillNames.RAG,
      SkillNames.HUGGINGFACE,
      SkillNames.VECTOR_DB,
      SkillNames.DOCKER,
      SkillNames.GIT,
    ],
  },
  {
    id: 2,
    periods: [{ start: "2024", end: "2025" }],
    title: "Applied ML & Forecasting Developer",
    company: "DBVision · Independent",
    description: [
      "Built RetailPulse, an end-to-end demand forecasting and analytics application in Streamlit.",
      "Combined Prophet, LSTM, and Optuna hyperparameter tuning for accurate time-series forecasting.",
      "Delivered 10+ ML projects across NLP, forecasting, and applied data science.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.LANGCHAIN,
      SkillNames.RAG,
      SkillNames.HUGGINGFACE,
      SkillNames.VECTOR_DB,
      SkillNames.DOCKER,
      SkillNames.GIT,
    ],
  },
  {
    id: 3,
    periods: [{ start: "2024", end: "2028" }],
    title: "B.Tech AI & Data Science",
    company: "Undergraduate · CGPA 9.05",
    description: [
      "Pursuing B.Tech in Artificial Intelligence & Data Science (Class of 2028) with a 9.05 CGPA.",
      "Focused on machine learning, deep learning, natural language processing, and scalable AI systems.",
    ],
    skills: [
      SkillNames.PYTHON,
      SkillNames.SQL,
      SkillNames.JAVA,
      SkillNames.JUPYTER,
      SkillNames.GIT,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Warning: Light mode emits a gazillion lumens of pure radiance!",
    "Caution: Light mode ahead! Please don't try this at home.",
    "Only trained professionals can handle this much brightness. Proceed with sunglasses!",
    "Brace yourself! Light mode is about to make everything shine brighter than your future.",
    "Flipping the switch to light mode... Are you sure your eyes are ready for this?",
  ],
  dark: [
    "Light mode? I thought you went insane... but welcome back to the dark side!",
    "Switching to dark mode... How was life on the bright side?",
    "Dark mode activated! Thanks you from the bottom of my heart, and my eyes too.",
    "Welcome back to the shadows. How was life out there in the light?",
    "Dark mode on! Finally, someone who understands true sophistication.",
  ],
};
