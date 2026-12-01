"use client"
import Link from "next/link"
import { Moon, Sun, Monitor } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const modes = ["light","system","dark"] as const
const icons = [Sun,Monitor,Moon]
export function Footer(){
 const {theme,setTheme}=useTheme()
 const [mounted,setMounted]=useState(false)
 useEffect(()=>setMounted(true),[])
 const selected=mounted?Math.max(0,modes.indexOf(theme as typeof modes[number])):2
 return <footer className="pf-end-footer">
 <div className="pf-end-inner">
 <nav className="pf-end-links" aria-label="Footer navigation">
 <div><h2>Elsewhere</h2><a href="https://github.com/xanmoy" target="_blank" rel="noopener noreferrer">GitHub</a><a href="https://www.linkedin.com/in/xanmoy" target="_blank" rel="noopener noreferrer">LinkedIn</a><Link href="/blog">Writing</Link><Link href="/projects">Projects</Link><Link href="/terminal">XanShell</Link></div>
 <div><h2>Contact</h2><Link href="/contact">Say hi</Link><a href="mailto:xanmoy.sh@gmail.com">Email</a><Link href="/about">About me</Link></div>
 </nav>
 <div className="pf-theme-control">
 <div className="pf-theme-track" role="group" aria-label="Website appearance">
 <div className="pf-theme-thumb" aria-hidden="true" style={{left:(selected*42+8)+"%"}}>{(()=>{const Icon=icons[selected];return <Icon size={25} strokeWidth={1.8}/>})()}</div>
 <div className="pf-theme-ticks" aria-hidden="true">{Array.from({length:25},(_,i)=><i key={i} data-lit={i>=7&&i<=17} style={{height:i===selected*10+2?38:Math.abs(i-(selected*10+2))===1?27:i>=7&&i<=17?20:12}}/>)}</div>
 {modes.map((mode,i)=><button key={mode} type="button" className="pf-theme-zone" style={{left:(i*33.333)+"%"}} aria-label={"Use "+mode+" theme"} aria-pressed={mounted&&theme===mode} onClick={()=>setTheme(mode)}><span className="sr-only">{mode}</span></button>)}
 </div>
 <div className="pf-theme-labels" aria-hidden="true"><span>Light</span><span>System</span><span>Dark</span></div>
 </div>
 <div className="pf-end-copyright">© {new Date().getFullYear()} Xanmoy · Built with curiosity.</div>
 </div>
 </footer>
}
