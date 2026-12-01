"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  {name:"Home",href:"/"},
  {name:"Projects",href:"/projects"},
  {name:"About",href:"/about"},
  {name:"Research",href:"/research"},
  {name:"Writing",href:"/blog"},
  {name:"Contact",href:"/contact"},
]

export function Header(){
  const path=usePathname()
  return (
    <header className="pf-floating-header">
      <nav className="pf-floating-nav" aria-label="Main navigation">
        {items.map(item=>{
          const active=path===item.href||(item.href!=="/"&&path?.startsWith(item.href+"/"))
          return <Link key={item.href} href={item.href} aria-current={active?"page":undefined}>{item.name}</Link>
        })}
      </nav>
    </header>
  )
}
