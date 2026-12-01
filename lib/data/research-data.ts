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
}

export const researchProjects: ResearchProject[] = [
    {
        id: "nearkart",
        slug: "nearkart",
        title: "AI-Powered Personalization and Decision Support in E-Commerce: The NearKart Platform",
        description: "Published academic capstone research on e-commerce personalization, ETL workflows, data validation and cloud deployment.",
        image: "/projects/nearkart.svg",
        tags: ["Data Engineering", "Apache Airflow", "Python", "Machine Learning", "AWS"],
        content: [
            { type: "heading", content: "Project Overview" },
            { type: "paragraph", content: "NearKart is an academic e-commerce personalization and decision support project. My work included ETL and data validation workflows using Apache Airflow, Python, Pandas and Scikit-learn." },
            { type: "heading", content: "Infrastructure and Monitoring" },
            { type: "paragraph", content: "The project included Docker, Kubernetes and AWS deployment, with Prometheus and Grafana for monitoring." },
            { type: "heading", content: "Publication" },
            { type: "paragraph", content: "International Journal of Scientific Research in Science and Technology (IJSRST), Vol. 12, Issue 14, pp. 424–432, May–June 2025. DOI identifier: IJSRST25121440." }
        ],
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
