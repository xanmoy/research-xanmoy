export type ResearchProject = {
    id: string
    slug: string
    title: string
    description: string
    image: string
    tags: string[]
    content: ResearchContent[]
    team?: TeamMember[]
    publications?: Publication[]
    relatedProjects?: string[]
}

export type ResearchContent = {
    type: "paragraph" | "heading" | "subheading" | "image" | "code" | "quote" | "list" | "video"
    content: string
    items?: string[] // For lists
    caption?: string // For images
    language?: string // For code blocks
    alt?: string // For images
}

export type TeamMember = {
    name: string
    role: string
    avatar: string
    bio?: string
}

export type Publication = {
    title: string
    authors: string
    conference: string
    year: string
    link: string
    abstract?: string
    doi?: string
    published?: string
}

export const nearKartPublication: Publication = {
    "title": "AI-Powered Personalization and Decision Support in E-Commerce : The Near kart Platform",
    "authors": "Sohom Mukherjee, Debobrata Pal, Prity Mahato, Smaranika Mondal, Tanmoy Ganguly, Ms. Madhusmita Mishra, Mr. Amrut Ranjan Jena",
    "conference": "International Journal of Scientific Research in Science and Technology (IJSRST), Volume 12, Issue 14, pp. 424–432",
    "year": "2025",
    "published": "16 May 2025",
    "doi": "10.32628/IJSRST25121440",
    "link": "https://ijsrst.com/IJSRST25121440",
    "abstract": "NearKart combines product data from e-commerce platforms with recommendation techniques and semantic analysis to support personalized shopping and product comparison."
}

export const researchProjects: ResearchProject[] = [
    {
        id: "nearkart",
        slug: "nearkart",
        title: "AI-Powered Personalization and Decision Support in E-Commerce: The NearKart Platform",
        description: "Published academic research on AI-powered shopping, product data aggregation, ETL and personalized recommendations.",
        image: "/projects/nearkart.svg",
        tags: ["Data Engineering", "Apache Airflow", "Python", "Machine Learning", "AWS"],
        content: [
            { type: "heading", content: "Project Overview" },
            { type: "paragraph", content: "NearKart is an academic e-commerce personalization and decision support project. My work included ETL and data validation workflows using Apache Airflow, Python, Pandas and Scikit-learn." },
            { type: "heading", content: "Infrastructure and Monitoring" },
            { type: "paragraph", content: "The project included Docker, Kubernetes and AWS deployment, with Prometheus and Grafana for monitoring." },
            { type: "heading", content: "Research Methodology and Findings" },
            { type: "paragraph", content: "The published study describes web scraping with Selenium and BeautifulSoup, ETL preprocessing, PostgreSQL and MongoDB storage, and recommendation models developed with Python, Pandas, NumPy and Scikit-learn. Results include sample relational data, product similarity analysis and recommendation outputs." },
            { type: "heading", content: "Publication" },
            { type: "paragraph", content: "International Journal of Scientific Research in Science and Technology (IJSRST), Vol. 12, Issue 14, pp. 424–432, May–June 2025. Published 16 May 2025. DOI: 10.32628/IJSRST25121440." }
        ],
        publications: [nearKartPublication],
        relatedProjects: ["medinova"]
    },
    {
        id: "medinova",
        slug: "medinova-ai",
        title: "MediNova AI – Retrieval-Augmented Generation",
        description: "A medical assistant project using vector embeddings, semantic search and retrieval-augmented generation.",
        image: "/projects/medinova.svg",
        tags: ["Python", "RAG", "LangChain", "FAISS", "Llama2"],
        content: [
            { type: "heading", content: "Project Overview" },
            { type: "paragraph", content: "MediNova AI explores retrieval-augmented generation for contextual medical information using LangChain, FAISS, Llama2 and Sentence Transformers." },
            { type: "heading", content: "Data Retrieval" },
            { type: "paragraph", content: "The project uses vector embeddings and semantic retrieval to supply relevant context to a language model. It is a technical demonstration, not a clinical decision system." }
        ],
        relatedProjects: ["nearkart"]
    }
]

export function getResearchProjectBySlug(slug: string): ResearchProject | undefined {
    return researchProjects.find((project) => project.slug === slug)
}

export function getRelatedResearchProjects(projectIds: string[]): ResearchProject[] {
    return researchProjects.filter((project) => projectIds.includes(project.id))
}
