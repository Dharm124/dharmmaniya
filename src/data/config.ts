const config = {
  title: "Dharm Maniya | AI Engineer · GenAI & Applied ML",
  description: {
    long: "Dharm Maniya (DBVision), an AI Engineer & B.Tech AI & Data Science (2028) student. Projects include DocuMind and RetailPulse.",
    short:
      "I design and ship production RAG pipelines, forecasting models, and agentic AI systems—measured with real evaluation metrics.",
  },
  keywords: [
    "Dharm Maniya",
    "DBVision",
    "portfolio",
    "AI Engineer",
    "GenAI",
    "Applied ML",
    "RAG",
    "LangChain",
    "FAISS",
    "RAGAS",
    "DocuMind",
    "RetailPulse",
    "PyTorch",
    "Python",
    "B.Tech AI & Data Science",
  ],
  author: "Dharm Maniya",
  // hero line; reused as Person.description + llms.txt summary
  tagline:
    "I design and ship production RAG pipelines, forecasting models, and agentic AI systems—measured with real evaluation metrics.",
  email: "maniyadharm@gmail.com",
  site: "https://dharmmaniya.vercel.app",

  // for github stars button
  githubUsername: "Dharm124",
  githubRepo: "Portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "",
  social: {
    twitter: "https://x.com/dharmm_",
    linkedin: "https://www.linkedin.com/in/dharmmaniya",
    instagram: "",
    facebook: "",
    github: "https://github.com/Dharm124",
    kaggle: "https://www.kaggle.com/dbvision124",
  },
};
export { config };
