import { pageMetadata, jsonLd, siteUrl, personId } from "@/lib/seo"
import Link from "next/link"
import { notFound, permanentRedirect } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, ExternalLink, FileText, Users } from "lucide-react"
import { getRelatedResearchProjects, getResearchProjectBySlug } from "@/lib/data/research-data"

export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {
 const {slug}=await params
 if(slug==="medinova-ai") return {robots:{index:false,follow:true},alternates:{canonical:"/projects/medinova-ai"}}
 const item=getResearchProjectBySlug(slug)
 if(!item)return {title:"Not found",robots:{index:false,follow:false}}
 return pageMetadata(item.title,item.description,"/research/"+slug,"article")
}

export default async function ResearchProjectPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    if (slug === "medinova-ai") permanentRedirect("/projects/medinova-ai")
    const project = getResearchProjectBySlug(slug)

    if (!project) {
        notFound()
    }

    const relatedProjects = project.relatedProjects ? getRelatedResearchProjects(project.relatedProjects) : []

    return (
        <main className="pf-home pf-subpage">
            {project.slug==="nearkart" && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"ScholarlyArticle",headline:project.title,description:project.description,url:siteUrl+"/research/nearkart",datePublished:"2025-05-16",identifier:"https://doi.org/10.32628/IJSRST25121440",sameAs:"https://ijsrst.com/IJSRST25121440",author:["Sohom Mukherjee","Debobrata Pal","Prity Mahato","Smaranika Mondal","Tanmoy Ganguly","Madhusmita Mishra","Amrut Ranjan Jena"].map(name=>({"@type":"Person",name,...(name==="Tanmoy Ganguly"?{"@id":personId}:{})})),isPartOf:{"@type":"PublicationIssue",issueNumber:"14",isPartOf:{"@type":"PublicationVolume",volumeNumber:"12",isPartOf:{"@type":"Periodical",name:"International Journal of Scientific Research in Science and Technology",issn:["2395-6011","2395-602X"]}}},pageStart:"424",pageEnd:"432"})}}/>}
            <div className="pf-detail">
                <Link
                    href="/research"
                    className="inline-flex items-center text-neutral-400 hover:text-indigo-400 transition-colors mb-8"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    <span>Back to Research Projects</span>
                </Link>

                <div className="pf-detail-grid">
                    <div className="lg:col-span-2">
                        <div className="mb-6">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tags.map((tag) => (
                                    <Badge key={tag} className="bg-indigo-900/30 text-indigo-300 hover:bg-indigo-800/30">
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            <h1 className="pf-detail-title">{project.title}</h1>
                            <p className="text-xl text-neutral-300">{project.description}</p>
                            {project.repository && <a className="pf-primary inline-flex items-center gap-2 mt-5" href={project.repository} target="_blank" rel="noopener noreferrer">View source on GitHub <ExternalLink size={16}/></a>}
                        </div>

                        <div className="pf-cover">
                            <img
                                src={project.image || "/placeholder.svg"}
                                alt={project.title}
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>

                    <div className="pf-detail-sidebar">
                        {project.team && (
                            <Card className="bg-neutral-900 border-neutral-800 mb-6 rounded-xl">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-bold mb-4 text-white flex items-center">
                                        <Users className="mr-2 h-5 w-5 text-indigo-400" />
                                        Research Team
                                    </h3>
                                    <div className="space-y-4">
                                        {project.team.map((member, index) => (
                                            <div key={index} className="flex items-center">
                                                <div className="w-10 h-10 rounded-full overflow-hidden bg-neutral-800 mr-3">
                                                    <img
                                                        src={member.avatar || "/placeholder.svg"}
                                                        alt={member.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white">{member.name}</div>
                                                    <div className="text-sm text-neutral-400">{member.role}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}

                        {project.publications && (
                            <Card className="bg-neutral-900 border-neutral-800 rounded-xl">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-bold mb-4 text-white flex items-center">
                                        <FileText className="mr-2 h-5 w-5 text-indigo-400" />
                                        Publications
                                    </h3>
                                    <div className="space-y-4">
                                        {project.publications.map((publication, index) => (
                                            <div key={index} className="border-b border-neutral-800 last:border-0 pb-4 last:pb-0">
                                                <h4 className="font-medium text-white mb-1">{publication.title}</h4>
                                                <p className="text-sm text-neutral-400 mb-1">{publication.authors}</p>
                                                <p className="text-sm text-indigo-400 mb-2">
                                                    {publication.conference}, {publication.year}
                                                </p>
                                                {publication.published && <p className="text-sm text-neutral-400 mb-2">Published {publication.published}</p>}
                                                {publication.doi && <p className="text-sm text-neutral-400 mb-3 break-all">DOI: <a href={"https://doi.org/"+publication.doi} target="_blank" rel="noopener noreferrer">{publication.doi}</a></p>}
                                                <Link
                                                    href={publication.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs inline-flex items-center text-neutral-300 hover:text-indigo-400"
                                                >
                                                    Read Official Publication
                                                    <ExternalLink className="ml-1 h-3 w-3" />
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>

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

                {relatedProjects.length > 0 && (
                    <div className="mt-16">
                        <h3 className="text-2xl font-bold mb-6 text-white">Related Projects</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedProjects.map((relatedProject) => (
                                <Card
                                    key={relatedProject.id}
                                    className="bg-neutral-900 border-neutral-800 hover:border-indigo-600/50 transition-all duration-300 rounded-xl"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex flex-wrap gap-1 mb-2">
                                            {relatedProject.tags.slice(0, 2).map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant="outline"
                                                    className="bg-neutral-800 text-indigo-400 border-indigo-900/50 text-xs"
                                                >
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                        <h4 className="text-lg font-bold mb-2 text-white">{relatedProject.title}</h4>
                                        <p className="text-neutral-400 text-sm mb-4 line-clamp-2">{relatedProject.description}</p>
                                        <Button variant="ghost" className="text-indigo-400 hover:text-indigo-300 p-0" asChild>
                                            <Link href={`/research/${relatedProject.slug}`}>
                                                <span>View Project</span>
                                                <ExternalLink className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    )
}
