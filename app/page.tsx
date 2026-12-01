import Link from "next/link"
import { ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Database, CheckCircle2, Layers3, Workflow, FileCode2, Terminal, BookOpen } from "lucide-react"

const projects = [
  { title: "DataBridge", label: "01 / OPEN SOURCE IN DEVELOPMENT", description: "A modular toolkit for building repeatable data extraction, transformation and validation workflows.", href: "https://github.com/databridge-labs/docs", kind: "bridge", tags: "Python · ETL · Data quality" },
  { title: "Data Extraction Portal", label: "02 / PROFESSIONAL PROJECT", description: "An internal platform that makes bulk analytical data exports accessible through a simple interface.", href: "/about", kind: "portal", tags: "ClickHouse · FastAPI · Streamlit" },
  { title: "NearKart", label: "03 / PUBLISHED RESEARCH", description: "Exploring personalization and decision support through data pipelines and cloud infrastructure.", href: "/research/nearkart", kind: "research", tags: "Airflow · Python · AWS" },
  { title: "MediNova AI", label: "04 / APPLIED AI", description: "Exploring how retrieval and vector embeddings can provide relevant context to language models.", href: "/research/medinova-ai", kind: "retrieval", tags: "RAG · LangChain · FAISS" },
]

function ProjectVisual({kind}: {kind: string}) {
  if (kind === "bridge") return <div className="pf-art pf-art-mint" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>pipeline.py</span></div><div className="pf-pipeline"><div><Database/><small>Extract</small></div><ArrowRight/><div><Workflow/><small>Transform</small></div><ArrowRight/><div><CheckCircle2/><small>Validate</small></div></div><div className="pf-console"><span>✓</span> pipeline completed</div></div></div>
  if (kind === "portal") return <div className="pf-art pf-art-peach" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>Data portal</span></div><div className="pf-mini-dashboard"><div><small>Dataset</small><strong>User records</strong></div><div><small>Format</small><strong>CSV / ZIP</strong></div><div className="pf-mini-action"><ArrowRight size={15}/> Export data</div></div><div className="pf-console"><span>✓</span> validation passed</div></div></div>
  if (kind === "research") return <div className="pf-art pf-art-lilac" aria-hidden="true"><div className="pf-window pf-paper"><BookOpen size={30}/><small>RESEARCH / 2025</small><strong>Personalization<br/> & decision support.</strong><div className="pf-paper-lines"><i/><i/><i/></div></div></div>
  return <div className="pf-art pf-art-blue" aria-hidden="true"><div className="pf-window"><div className="pf-window-bar"><i/><i/><i/><span>Retrieval pipeline</span></div><div className="pf-pipeline"><div><FileCode2/><small>Documents</small></div><ArrowRight/><div><Layers3/><small>Vectors</small></div><ArrowRight/><div><Database/><small>Retrieve</small></div></div><div className="pf-console"><span>✓</span> context retrieved</div></div></div>
}
export default function Home() {
 return <main className="pf-home">
   <section className="pf-hero">
     <div className="pf-eyebrow"><span className="pf-dot"/> KOLKATA, INDIA <span className="pf-eyebrow-divider"/> DATA ENGINEERING</div>
     <h1>Hi, I’m Tanmoy.<br/><em>I build with data.</em></h1>
     <p>I’m a data engineering professional focused on reliable systems, scalable pipelines, and solving real-world problems. I enjoy making complex data feel a little simpler.</p>
     <div className="pf-hero-links"><Link className="pf-primary" href="/#projects">Explore my work <ArrowRight size={18}/></Link><Link className="pf-text-link" href="/about">More about me <ArrowUpRight size={16}/></Link></div>
     <div className="pf-hero-decoration" aria-hidden="true"><Database size={34}/><span>data in.</span><span>value out.</span><CheckCircle2 size={22}/></div>
   </section>
   <section id="projects" className="pf-section">
     <div className="pf-section-title"><div><span className="pf-kicker">THINGS I’VE BUILT</span><h2>Selected work.</h2></div><Link href="/research" className="pf-text-link">Research <ArrowUpRight size={16}/></Link></div>
     <div className="pf-project-grid">{projects.map(p=><Link key={p.title} href={p.href} className="pf-project" {...(p.href.startsWith("https") ? {target:"_blank", rel:"noopener noreferrer"} : {})}><ProjectVisual kind={p.kind}/><div className="pf-project-info"><div><small>{p.label}</small><h3>{p.title}</h3></div><ArrowUpRight size={22}/></div><p>{p.description}</p><span className="pf-tags">{p.tags}</span></Link>)}</div>
     <Link className="pf-text-link pf-all-work" href="/projects">More projects <ArrowUpRight size={16}/></Link>
   </section>
   <section className="pf-section pf-experience">
      <div className="pf-section-title"><div><span className="pf-kicker">THE JOURNEY SO FAR</span><h2>Where I’ve worked.</h2></div><Link className="pf-text-link" href="/about">About me <ArrowUpRight size={16}/></Link></div>
      <div className="pf-experience-row"><div className="pf-company-icon">C</div><div><h3>CLIRNET</h3><p>MIS Executive · Data engineering & analytics</p><p>ETL workflows, analytical data systems, validation and automated extraction services.</p></div><span>2026 — Present</span></div>
      <div className="pf-experience-row"><div className="pf-company-icon pf-pwc">PwC</div><div><h3>PwC Acceleration Center India</h3><p>Digital Assurance & Transparency Associate</p><p>Financial data transformation, reconciliation and audit automation.</p></div><span>2025 — 2026</span></div>
      <div className="pf-experience-row"><div className="pf-company-icon pf-gdg">GDG</div><div><h3>Google Developer Groups on Campus</h3><p>Cloud Computing Lead</p></div><span>2024 — 2025</span></div>
   </section>
   <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">NOTES FROM THE FIELD</span><h2>Things I write.</h2></div><Link className="pf-text-link" href="/blog">All writing <ArrowUpRight size={16}/></Link></div><a className="pf-writing" href="https://www.linkedin.com/pulse/five-data-quality-checks-i-add-every-etl-job-tanmoy-ganguly-ab6bf" target="_blank" rel="noopener noreferrer"><BookOpen size={24}/><div><small>DATA ENGINEERING / LINKEDIN</small><h3>Five Data Quality Checks I Add to Every ETL Job</h3></div><ArrowUpRight size={22}/></a></section>
   <section className="pf-contact"><span className="pf-kicker">LET’S CONNECT</span><h2>Have something in mind?</h2><p>I’d love to talk about data, engineering, and interesting ideas.</p><Link href="/contact" className="pf-primary">Say hello <ArrowUpRight size={18}/></Link><div className="pf-socials"><a href="https://github.com/xanmoy" aria-label="GitHub"><Github size={20}/></a><a href="https://linkedin.com/in/xanmoy" aria-label="LinkedIn"><Linkedin size={20}/></a><Link href="/terminal" aria-label="Terminal"><Terminal size={20}/></Link></div></section>
 </main>
}
