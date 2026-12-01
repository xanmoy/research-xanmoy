"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
const items = [{name:"Home",href:"/"},{name:"Projects",href:"/projects"},{name:"About",href:"/about"},{name:"Research",href:"/research"},{name:"Writing",href:"/blog"}]
export function Header(){
 const path=usePathname()
 const [open,setOpen]=useState(false)
 return <header className="pf-header"><div className="pf-nav"><Link href="/" className="pf-brand" aria-label="Xanmoy home"><span className="pf-brand-mark" aria-hidden="true">𝕩</span><span>xanmoy</span></Link><nav aria-label="Main navigation" className={open?"pf-nav-links pf-nav-open":"pf-nav-links"}>{items.map(i=><Link key={i.href} href={i.href} onClick={()=>setOpen(false)} aria-current={(path===i.href||(i.href!=="/"&&path?.startsWith(i.href+"/")))?"page":undefined}>{i.name}</Link>)}<Link className="pf-nav-contact" href="/contact" onClick={()=>setOpen(false)}>Say hi</Link></nav><button type="button" className="pf-menu" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>
}
