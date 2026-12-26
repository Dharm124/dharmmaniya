import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const textSkill = (title: string, short: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-mono font-bold">{short}</span>,
});

const PROJECT_SKILLS = {
  langchain: textSkill("LangChain", "LC"),
  faiss: textSkill("FAISS", "FS"),
  ragas: textSkill("RAGAS", "RG"),
  huggingface: textSkill("HuggingFace", "HF"),
  prophet: textSkill("Prophet", "PR"),
  lstm: textSkill("LSTM", "LS"),
  optuna: textSkill("Optuna", "OP"),
  streamlit: textSkill("Streamlit", "ST"),
  python: textSkill("Python", "PY"),
  scikitLearn: textSkill("Scikit-learn", "SK"),
  pca: textSkill("PCA", "PC"),
  jupyter: textSkill("Jupyter", "JP"),
  java: textSkill("Java", "JV"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "documind",
    category: "Document Intelligence & RAG · In Progress",
    title: "DocuMind",
    src: "/assets/projects-screenshots/DocuMind_ Hybrid RAG Intelligence.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.huggingface],
      backend: [
        PROJECT_SKILLS.langchain,
        PROJECT_SKILLS.faiss,
        PROJECT_SKILLS.ragas,
      ],
    },
    live: "#",
    github: "https://github.com/Dharm124/DocuMind",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Document Intelligence &amp; RAG · In Progress
          </TypographyP>
          <TypographyP className="font-mono">
            Production-oriented Retrieval-Augmented Generation (RAG) pipeline
            for multi-document intelligence, built with LangChain, FAISS vector
            indexing, HuggingFace embeddings, and evaluated with RAGAS metrics
            (faithfulness, answer relevance, and context precision).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">
            LangChain · FAISS · RAGAS · HuggingFace
          </p>
        </div>
      );
    },
  },
  {
    id: "retailpulse",
    category: "Demand Forecasting · Streamlit App",
    title: "RetailPulse",
    src: "/assets/projects-screenshots/RetailPulse Forecasting Dashboard.png",
    screenshots: ["projects.png"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit, PROJECT_SKILLS.python],
      backend: [
        PROJECT_SKILLS.prophet,
        PROJECT_SKILLS.lstm,
        PROJECT_SKILLS.optuna,
      ],
    },
    live: "https://github.com/Dharm124/retailpulse-analytics",
    github: "https://github.com/Dharm124/retailpulse-analytics",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Demand Forecasting · Streamlit App
          </TypographyP>
          <TypographyP className="font-mono">
            End-to-end retail demand forecasting and analytics application
            combining Prophet time-series decomposition, LSTM deep learning
            models, and Optuna hyperparameter optimization inside an interactive
            Streamlit dashboard.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">
            Prophet · LSTM · Optuna · Streamlit
          </p>
        </div>
      );
    },
  },
  {
    id: "credit-card-segmentation",
    category: "Unsupervised ML · Clustering",
    title: "Credit Card Segmentation",
    src: "/assets/projects-screenshots/Neon Credit Card Segmentation Dashboard.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.jupyter],
      backend: [PROJECT_SKILLS.scikitLearn, PROJECT_SKILLS.pca],
    },
    live: "#",
    github: "https://github.com/Dharm124/credit-card-customer-segmentation",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Unsupervised ML · Customer Segmentation
          </TypographyP>
          <TypographyP className="font-mono">
            Segmenting credit card customers into spending behavior groups using
            K-Means Clustering, Elbow Method, Silhouette Score, and PCA
            dimensionality reduction.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">
            Python · Scikit-learn · K-Means · PCA · Jupyter
          </p>
        </div>
      );
    },
  },
  {
    id: "breast-cancer-classification",
    category: "Supervised ML · Model Benchmark",
    title: "Breast Cancer Classification",
    src: "/assets/projects-screenshots/Neon Breast Cancer Classification Dashboard.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.jupyter],
      backend: [PROJECT_SKILLS.scikitLearn],
    },
    live: "#",
    github:
      "https://github.com/Dharm124/breast-cancer-classification-comparison",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Supervised ML · Classification Comparison
          </TypographyP>
          <TypographyP className="font-mono">
            Comparative study of Decision Tree, Random Forest, KNN, and SVM on
            breast cancer classification, benchmarked with Accuracy, Precision,
            Recall, F1 Score, and ROC-AUC.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">
            Python · Scikit-learn · ROC-AUC · Jupyter
          </p>
        </div>
      );
    },
  },
  {
    id: "insurance-cost-predictor",
    category: "Applied ML · Regression",
    title: "Insurance Cost Predictor",
    src: "/assets/projects-screenshots/Insurance Cost Predictor Dashboard.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.python, PROJECT_SKILLS.jupyter],
      backend: [PROJECT_SKILLS.scikitLearn],
    },
    live: "#",
    github: "https://github.com/Dharm124/Insurance-Cost-Predictor-ML",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Applied ML · Medical Charges Regression
          </TypographyP>
          <TypographyP className="font-mono">
            Regression model estimating medical insurance charges from age, BMI,
            smoking status, children, gender, and region—covering EDA,
            preprocessing, evaluation, and deployment.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">
            Python · Scikit-learn · Regression · Jupyter
          </p>
        </div>
      );
    },
  },
  {
    id: "personal-expense-tracker",
    category: "Desktop / App · Java",
    title: "Personal Expense Tracker",
    src: "/assets/projects-screenshots/Neon Personal Expense Tracker Dashboard.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.java],
      backend: [],
    },
    live: "#",
    github: "https://github.com/Dharm124/PersonalExpenseTracker",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Personal Expense Tracker · Java
          </TypographyP>
          <TypographyP className="font-mono">
            A Java application for tracking personal expenses, categorizing
            spending, and managing daily financial records.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Stack</TypographyH3>
          <p className="font-mono mb-2">Java</p>
        </div>
      );
    },
  },
];

export default projects;
