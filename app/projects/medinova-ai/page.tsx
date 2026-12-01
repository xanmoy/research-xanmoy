import { pageMetadata } from "@/lib/seo"
import Link from "next/link"
import type { Metadata } from "next"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { medinovaProject as project } from "@/lib/data/medinova-data"

export const metadata = pageMetadata("MediNova AI – Llama 2 RAG Project", "Technical case study of MediNova AI, a document-grounded question-answering prototype using Python, LangChain, Llama 2, FAISS and Chainlit.", "/projects/medinova-ai")
export default function MediNovaPage(){
 return <main className="pf-home pf-subpage"><div className="pf-detail">
 <Link href="/projects" className="pf-project-nav-back"><ArrowLeft size={16}/> All projects</Link>
 <section className="mb-8"><span className="pf-kicker">OPEN SOURCE / APPLIED AI</span><h1 className="pf-detail-title">{project.title}</h1><p className="pf-subintro">{project.description}</p><div className="pf-catalog-tags mt-5">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div><a className="pf-primary inline-flex items-center gap-2" href={project.repository} target="_blank" rel="noopener noreferrer">View source on GitHub <ExternalLink size={16}/></a></section>
                 <div className="pf-paper-body">
                    {project.content.map((section, index) => {
                        switch (section.type) {
                            case "paragraph":
                                return (
                                    <p key={index} className="text-neutral-300 mb-6 leading-relaxed">
                                        {section.content}
                                    </p>
                                )
                            case "heading":
                                return (
                                    <h2 key={index} className="text-2xl md:text-3xl font-bold mt-10 mb-6 text-white">
                                        {section.content}
                                    </h2>
                                )
                            case "subheading":
                                return (
                                    <h3 key={index} className="text-xl md:text-2xl font-bold mt-8 mb-4 text-white">
                                        {section.content}
                                    </h3>
                                )
                            case "image":
                                return (
                                    <figure key={index} className="my-8">
                                        <div className="rounded-xl overflow-hidden bg-neutral-900">
                                            <img
                                                src={section.content || "/placeholder.svg"}
                                                alt={section.alt || ""}
                                                className="w-full h-auto"
                                            />
                                        </div>
                                        {section.caption && (
                                            <figcaption className="text-center text-neutral-400 mt-2 text-sm">{section.caption}</figcaption>
                                        )}
                                    </figure>
                                )
                            case "code":
                                return (
                                    <div key={index} className="my-8">
                                        <pre className="bg-neutral-900 p-4 rounded-xl overflow-x-auto">
                                            <code className="text-neutral-300 text-sm">{section.content}</code>
                                        </pre>
                                        {section.language && (
                                            <div className="text-right text-neutral-500 text-xs mt-1">{section.language}</div>
                                        )}
                                    </div>
                                )
                            case "quote":
                                return (
                                    <blockquote
                                        key={index}
                                        className="pf-paper-note"
                                    >
                                        {section.content}
                                    </blockquote>
                                )
                            case "list":
                                return (
                                    <div key={index} className="my-6">
                                        <p className="text-neutral-300 mb-2">{section.content}</p>
                                        <ul className="list-disc pl-6 space-y-2">
                                            {section.items?.map((item, itemIndex) => (
                                                <li key={itemIndex} className="text-neutral-300">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )
                            default:
                                return null
                        }
                    })}
                </div>


 </div></main>
}
