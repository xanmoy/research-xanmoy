import Link from "next/link"
import { ArrowUpRight, BookOpen } from "lucide-react"
import { blogPosts } from "@/lib/data/blog-data"

function Article({post, featured=false}:{post:(typeof blogPosts)[number];featured?:boolean}){
  return <Link href={post.externalUrl || "/blog/"+post.slug} target={post.externalUrl?"_blank":undefined} rel={post.externalUrl?"noopener noreferrer":undefined} className={featured?"pf-blog-feature":"pf-blog-article"}>
    <div className="pf-blog-cover"><img src={post.coverImage} alt="" width={1200} height={630} loading={featured?"eager":"lazy"}/></div>
    <div className="pf-blog-copy">
      <div className="pf-blog-meta">{post.externalUrl?"LINKEDIN ARTICLE":post.date+" · "+post.readTime}</div>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
      <div className="pf-blog-topics">{post.tags.map(t=><span key={t}>{t}</span>)}</div>
      <span className="pf-text-link">{post.externalUrl?"Read on LinkedIn":"Read article"} <ArrowUpRight size={16}/></span>
    </div>
  </Link>
}
export default function BlogPage(){
  const [featured,...others]=blogPosts
  return <main className="pf-home pf-blog">
    <section className="pf-subhero"><span className="pf-kicker">NOTES FROM THE FIELD</span><h1 className="pf-subtitle">Writing.<br/><em>Learning out loud.</em></h1><p className="pf-subintro">Practical notes on data engineering, reliable pipelines, cloud platforms and applied computing.</p></section>
    {featured && <section className="pf-blog-section"><span className="pf-kicker">FEATURED ARTICLE</span><Article post={featured} featured/></section>}
    {others.length>0 && <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">FROM THE ARCHIVE</span><h2>More writing.</h2></div></div><div className="pf-blog-grid">{others.map(post=><Article key={post.id} post={post}/>)}</div></section>}
    <section className="pf-section"><div className="pf-section-title"><div><span className="pf-kicker">ACADEMIC WORK</span><h2>Publications.</h2></div></div>
      <Link href="/research/nearkart" className="pf-blog-publication"><div className="pf-publication-icon"><BookOpen size={25}/></div><div><span className="pf-kicker">IJSRST · 2025</span><h3>AI-Powered Personalization and Decision Support in E-Commerce: The NearKart Platform</h3><p>Vol. 12, Issue 14, pp. 424–432 · DOI identifier: IJSRST25121440</p><span className="pf-text-link">View research <ArrowUpRight size={16}/></span></div></Link>
    </section>
  </main>
}
