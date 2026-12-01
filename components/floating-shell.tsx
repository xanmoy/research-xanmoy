"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Terminal } from "lucide-react"
export function FloatingShell(){
 const pathname=usePathname()
 if(pathname==="/terminal"||pathname?.startsWith("/terminal/"))return null
 return <Link href="/terminal" className="pf-floating-shell" aria-label="Open XanShell" title="Open XanShell"><Terminal size={25} strokeWidth={2}/></Link>
}
