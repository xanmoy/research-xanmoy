"use client"
import { useState, useRef, useEffect } from "react"
import type { FormEvent, KeyboardEvent } from "react"
import { useRouter } from "next/navigation"
import { TerminalIcon, ArrowRight } from "lucide-react"
import { researchProjects } from "@/lib/data/research-data"
import { medinovaProject } from "@/lib/data/medinova-data"
import { blogPosts } from "@/lib/data/blog-data"

type Entry={command:string;output:string;cwd:string}
const pages:Record<string,string>={home:"/",about:"/about",research:"/research",projects:"/projects",blog:"/blog",contact:"/contact",terminal:"/terminal"}
const names=["help","about","experience","skills","projects","research","blog","contact","clear","goto","ls","pwd","date","whoami","cd","uname","xanfetch"]
const shortcuts=["help","about","experience","projects","blog","xanfetch","clear"]
const directories=["about","projects","research","blog","contact"]
const welcome={command:"",output:"Welcome to XanShell. Type help to explore, or choose a command below.",cwd:"~"}
export function Terminal(){
 const router=useRouter()
 const [input,setInput]=useState("")
 const [entries,setEntries]=useState<Entry[]>([welcome])
 const [commands,setCommands]=useState<string[]>([])
 const [index,setIndex]=useState(-1)
 const [cwd,setCwd]=useState("~")
 const [draft,setDraft]=useState("")
 const field=useRef<HTMLInputElement>(null)
 const log=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[entries])
 function run(raw:string){
  const trimmed=raw.trim();if(!trimmed)return
  const [name,...args]=trimmed.toLowerCase().split(/\s+/)
  const arg=args.join(" ")
  setCommands(prev=>[...prev,trimmed]);setIndex(-1);setDraft("");setInput("")
  if(name==="clear"){setEntries([]);return}
  let output=""
  switch(name){
   case "help": output=["PORTFOLIO COMMANDS","","about       Professional introduction","experience  Employment history","skills      Technical toolkit","projects    Selected engineering projects","research    Research projects","blog        Published writing","contact     Contact details","goto PAGE   Open a portfolio page","","SHELL COMMANDS","","ls          List virtual directories","pwd         Current virtual directory","cd DIR      Change virtual directory","date        Local date and time","whoami      Current visitor","uname       Shell information","xanfetch    Portfolio system summary","clear       Clear terminal output"].join("\n");break
   case "about": output="Tanmoy Ganguly\nData engineering professional based in Kolkata, India.\nFocused on reliable data systems, ETL pipelines and automation.";break
   case "experience":output="CLIRNET — MIS Executive (2026–Present)\nPwC Acceleration Center India — Digital Assurance & Transparency Associate (Oct 2025–Apr 2026)\n\nUse goto about for the full experience and volunteering history.";break
   case "skills":output="Python · SQL · ETL/ELT · ClickHouse · Airbyte · Airflow\nFastAPI · Pandas · Docker · AWS · Power BI\nCurrently learning: Spark, Kafka, Databricks and Microsoft Fabric";break
   case "projects":output="DataBridge — Modular ETL framework\nEnterprise Data Extraction Portal — Automated analytical exports\n"+medinovaProject.title+"\n\nUse goto projects for more.";break
   case "research":output=researchProjects.map(p=>p.title).join("\n")+"\n\nUse goto research for details.";break
   case "blog":output=blogPosts.map(p=>p.title).join("\n")+"\n\nUse goto blog to read.";break
   case "contact":output="Email: xanmoy.sh@gmail.com\nGitHub: github.com/xanmoy\nLinkedIn: linkedin.com/in/xanmoy\n\nUse goto contact to send a message.";break
   case "ls":output=cwd==="~"?directories.map(d=>d+"/").join("  "):"Use goto "+cwd.slice(2)+" to view this section.";break
   case "pwd":output=cwd.replace("~","/home/guest");break
   case "cd":if(!arg||arg==="~"||arg===".."||arg==="/"){setCwd("~");output=""}else if(directories.includes(arg.replace(/^~?\//,"").replace(/\/$/,""))){setCwd("~/"+arg.replace(/^~?\//,"").replace(/\/$/,""));output=""}else output="cd: no such directory: "+arg;break
   case "goto":if(Object.prototype.hasOwnProperty.call(pages,arg)){output="Opening "+arg+"…";router.push(pages[arg])}else output="Usage: goto ["+Object.keys(pages).join(" | ")+"]";break
   case "date":output=new Date().toLocaleString();break
   case "whoami":output="guest";break
   case "uname":output="XanShell — browser-based portfolio shell";break
   case "xanfetch":output="   𝕩    guest@xanmoy\n        ─────────────────────\n        Shell: XanShell\n        Environment: Web browser\n        Portfolio: Data engineering\n        Stack: Next.js / TypeScript\n        Theme: Forest & mint\n        Mode: Interactive simulation";break
   default:output="Command not found: "+name+". Type help to see available commands."
  }
  setEntries(prev=>[...prev,{command:trimmed,output,cwd}])
 }
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();run(input)}
 function keydown(e:KeyboardEvent<HTMLInputElement>){
  if(e.key==="ArrowUp"){e.preventDefault();if(!commands.length)return;if(index===-1)setDraft(input);const next=Math.min(index+1,commands.length-1);setIndex(next);setInput(commands[commands.length-1-next])}
  else if(e.key==="ArrowDown"){e.preventDefault();if(index===-1)return;const next=Math.max(-1,index-1);setIndex(next);setInput(next===-1?draft:commands[commands.length-1-next])}
  else if(e.key==="Tab"){const options=input.startsWith("goto ")?Object.keys(pages).map(p=>"goto "+p):input.startsWith("cd ")?directories.map(p=>"cd "+p):names;const matches=options.filter(p=>p.startsWith(input.toLowerCase()));if(input&&matches.length===1){e.preventDefault();setInput(matches[0]+" ")}}
 }
 return <div className="pf-shell">
 <div className="pf-shell-header"><div className="pf-shell-lights" aria-hidden="true"><i/><i/><i/></div><div><TerminalIcon size={15}/> guest@xanmoy</div><span>xsh</span></div>
 <div ref={log} className="pf-shell-log" role="log" aria-live="polite" aria-label="Terminal output">{entries.map((entry,i)=><div className="pf-shell-entry" key={i}>{entry.command&&<div className="pf-shell-prompt"><span>guest@xanmoy:{entry.cwd}$</span> {entry.command}</div>}{entry.output&&<pre>{entry.output}</pre>}</div>)}</div>
 <form onSubmit={submit} className="pf-shell-form"><label htmlFor="shell-input">guest@xanmoy:{cwd}$</label><input id="shell-input" ref={field} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={keydown} autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="Type a command…" aria-label="Terminal command"/><button type="submit" disabled={!input.trim()} aria-label="Run command"><ArrowRight size={18}/></button></form>
 <div className="pf-shell-shortcuts"><span>Quick commands</span><div>{shortcuts.map(cmd=><button key={cmd} type="button" onClick={()=>run(cmd)}>{cmd}</button>)}</div></div>
 </div>
}
