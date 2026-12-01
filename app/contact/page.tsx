"use client"
import { ContactVerification } from "@/components/contact-verification"
import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Github, Linkedin, Mail, MessageSquare, Send, RotateCcw, ArrowUpRight } from "lucide-react"
type Step = "name" | "email" | "message" | "complete"
type Message = {type:"bot"|"user";content:string}
const greeting: Message = {type:"bot",content:"Hi! I’m JARVIS, Tanmoy’s contact assistant. What’s your name?"}
const empty = {name:"",email:"",message:""}
export default function ContactPage(){
 const [step,setStep]=useState<Step>("name")
 const [data,setData]=useState(empty)
 const [messages,setMessages]=useState<Message[]>([greeting])
 const [input,setInput]=useState("")
 const [token,setToken]=useState("")
 const [attempt,setAttempt]=useState(0)
 const [website,setWebsite]=useState("")
 const [sending,setSending]=useState(false)
 const [error,setError]=useState("")
 const log=useRef<HTMLDivElement>(null)
 const busy=useRef(false)
 useEffect(()=>{if(log.current)log.current.scrollTop=log.current.scrollHeight},[messages,sending,error])
 function reply(user:string,bot:string){setMessages(prev=>[...prev,{type:"user",content:user},{type:"bot",content:bot}]);setInput("");setError("")}
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault()
  const value=input.trim()
  if(!value||busy.current||step==="complete")return
  setError("")
  if(step==="name"){setData(prev=>({...prev,name:value}));reply(value,"Nice to meet you! What’s your email address?");setStep("email");return}
  if(step==="email"){if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)){setError("Please enter a valid email address.");return}setData(prev=>({...prev,email:value}));reply(value,"Thanks! What would you like to talk about?");setStep("message");return}
  if(!token){setError("Please complete human verification.");return}
  busy.current=true;setSending(true)
  try{
   const response=await fetch("/api/send-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,message:value,token,website})})
   const result=await response.json()
   if(!response.ok||result.success!==true)throw new Error(result.error||"Unable to send")
   setData(prev=>({...prev,message:value}));reply(value,"Thanks for reaching out! Your message has been sent.");setStep("complete")
  }catch(e){setError(e instanceof Error?e.message:"Your message couldn’t be sent. Please use the email link.");setToken("");setAttempt(a=>a+1)}
  finally{busy.current=false;setSending(false)}
 }
 function reset(){setToken("");setAttempt(a=>a+1);setWebsite("");setStep("name");setData(empty);setMessages([greeting]);setInput("");setError("")}
 return <main className="pf-home pf-contact-page">
 <section className="pf-subhero"><span className="pf-kicker">LET’S CONNECT</span><h1 className="pf-subtitle">Say hi.<br/><em>Let’s build something.</em></h1><p className="pf-subintro">Have an interesting data engineering opportunity, a project idea, or just want to talk? I’d love to hear from you.</p></section>
 <section className="pf-contact-grid">
 <aside className="pf-contact-links"><span className="pf-kicker">FIND ME ONLINE</span><h2>Other ways to connect.</h2><p>Reach me directly or explore my work.</p>
 <a href="mailto:xanmoy.sh@gmail.com"><Mail size={22}/><div><strong>Email</strong><span>xanmoy.sh@gmail.com</span></div><ArrowUpRight size={17}/></a>
 <a href="https://linkedin.com/in/xanmoy" target="_blank" rel="noopener noreferrer"><Linkedin size={22}/><div><strong>LinkedIn</strong><span>linkedin.com/in/xanmoy</span></div><ArrowUpRight size={17}/></a>
 <a href="https://github.com/xanmoy" target="_blank" rel="noopener noreferrer"><Github size={22}/><div><strong>GitHub</strong><span>github.com/xanmoy</span></div><ArrowUpRight size={17}/></a>
 </aside>
 <div className="pf-chat"><div className="pf-chat-header"><div className="pf-chat-icon"><MessageSquare size={22}/></div><div><h2>JARVIS</h2><p>Guided contact assistant</p></div></div>
 <div className="pf-chat-progress"><span>{step==="complete"?"Message sent":"Step "+({name:1,email:2,message:3}[step])+" of 3"}</span><div aria-hidden="true">{["name","email","message"].map((s,i)=><i key={s} className={step==="complete"||i<=["name","email","message"].indexOf(step)?"active":""}/>)}</div></div>
 <div ref={log} className="pf-chat-log" role="log" aria-live="polite" aria-label="Contact conversation">{messages.map((m,i)=><div className={"pf-chat-message pf-chat-"+m.type} key={i}>{m.content}</div>)}{sending&&<div className="pf-chat-message pf-chat-bot">Sending your message…</div>}</div>
 {step!=="complete"?<form className="pf-chat-form" onSubmit={submit}><label htmlFor="contact-input">{step==="name"?"Your name":step==="email"?"Your email":"Your message"}</label><div className="pf-chat-input-row">{step==="message"?<textarea id="contact-input" rows={3} value={input} onChange={e=>setInput(e.target.value)} disabled={sending} maxLength={5000} placeholder="Tell me what’s on your mind…"/>:<input id="contact-input" type={step==="email"?"email":"text"} autoComplete={step==="email"?"email":"name"} value={input} onChange={e=>setInput(e.target.value)} maxLength={254} required placeholder={step==="email"?"you@example.com":"Enter your name"}/>}<button type="submit" disabled={sending||!input.trim()||(step==="message"&&!token)} aria-label={step==="message"?"Send message":"Continue"}><Send size={19}/></button></div>{step==="message"&&<><div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div><ContactVerification onToken={setToken} attempt={attempt}/></>}{error&&<p role="alert" className="pf-chat-error">{error}</p>}<small>Your details are used to deliver your message and allow a reply.</small></form>:<div className="pf-chat-form"><button type="button" className="pf-primary" onClick={reset}><RotateCcw size={16}/> Start another conversation</button></div>}
 </div></section></main>
}
