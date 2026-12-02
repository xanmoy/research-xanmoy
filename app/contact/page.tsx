"use client"

import { ContactVerification } from "@/components/contact-verification"
import { useRef, useState } from "react"
import type { FormEvent } from "react"
import { ArrowUpRight, ArrowRight, Check, CheckCircle2, Github, Linkedin, Mail, ShieldCheck, Sparkles, Loader2, RotateCcw, MapPin } from "lucide-react"

const empty = { name: "", email: "", message: "" }
const topics = ["Job opportunity", "Project collaboration", "Technical discussion", "Just saying hi"]
const links = [
  { label: "Email", detail: "xanmoy.sh@gmail.com", href: "mailto:xanmoy.sh@gmail.com", Icon: Mail },
  { label: "LinkedIn", detail: "Connect professionally", href: "https://linkedin.com/in/xanmoy", Icon: Linkedin },
  { label: "GitHub", detail: "Explore my repositories", href: "https://github.com/xanmoy", Icon: Github },
]

export default function ContactPage() {
  const [data, setData] = useState(empty)
  const [topic, setTopic] = useState("")
  const [token, setToken] = useState("")
  const [attempt, setAttempt] = useState(0)
  const [website, setWebsite] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")
  const busy = useRef(false)
  const successRef = useRef<HTMLDivElement>(null)
  const messageLimit = 5000 - (topic ? topic.length + 9 : 0)
  const ready = !!(data.name.trim() && data.email.trim() && data.message.trim() && token && data.message.length <= messageLimit)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy.current || !ready) return
    setError("")
    busy.current = true
    setSending(true)
    try {
      const message = (topic ? "Topic: " + topic + "\n\n" : "") + data.message.trim()
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.name.trim(), email: data.email.trim(), message, token, website }),
      })
      const result = await response.json()
      if (!response.ok || result.success !== true) throw new Error(result.error || "Unable to send your message.")
      setSent(true)
      setData(empty)
      setToken("")
      requestAnimationFrame(() => successRef.current?.focus())
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to send your message. Please try again.")
      setToken("")
      setAttempt(a => a + 1)
    } finally {
      busy.current = false
      setSending(false)
    }
  }

  function reset() {
    setData(empty); setTopic(""); setToken(""); setWebsite(""); setError(""); setSent(false); setAttempt(a => a + 1)
  }

  return (
    <main className="pf-home pf-contact-page pf-contact-v2">
      <section className="pf-contact-intro">
        <div className="pf-contact-availability"><i/> OPEN TO CONVERSATION</div>
        <h1 className="pf-subtitle">Good things start<br/>with a <em>hello.</em></h1>
        <p className="pf-subintro">Building something interesting? Have a question about data engineering, a role, or an idea worth exploring? Drop me a note.</p>
      </section>

      <section className="pf-contact-layout">
        <div className="pf-contact-card">
          <header className="pf-contact-card-head">
            <div className="pf-contact-mark"><Sparkles size={23} strokeWidth={1.6}/></div>
            <div><h2>Let's talk.</h2><p>JARVIS · Secure contact assistant</p></div>
            <span className="pf-contact-secure"><ShieldCheck size={15}/> Secure</span>
          </header>
          {sent ? (
            <div className="pf-contact-success" ref={successRef} tabIndex={-1} role="status">
              <div className="pf-contact-success-icon"><CheckCircle2 size={40} strokeWidth={1.5}/></div>
              <h2>Message sent.</h2>
              <p>Thanks for reaching out. Your message has been submitted successfully.</p>
              <button type="button" className="pf-contact-submit" onClick={reset}><RotateCcw size={17}/> Send another message</button>
            </div>
          ) : (
            <form className="pf-contact-fields" onSubmit={submit}>
              <fieldset disabled={sending} className="pf-contact-topic">
                <legend>What brings you here? <span>Optional</span></legend>
                <div className="pf-contact-chips">
                  {topics.map(t => <button type="button" key={t} aria-pressed={topic===t} onClick={()=>setTopic(old=>old===t?"":t)}>{topic===t&&<Check size={14}/>} {t}</button>)}
                </div>
              </fieldset>
              <div className="pf-contact-field-pair">
                <label className="pf-contact-field" htmlFor="contact-name"><span>Your name</span><input id="contact-name" name="name" autoComplete="name" required maxLength={120} disabled={sending} placeholder="Jane Doe" value={data.name} onChange={e=>setData(d=>({...d,name:e.target.value}))}/></label>
                <label className="pf-contact-field" htmlFor="contact-email"><span>Email address</span><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending} placeholder="jane@company.com" value={data.email} onChange={e=>setData(d=>({...d,email:e.target.value}))}/></label>
              </div>
              <label className="pf-contact-field" htmlFor="contact-message"><span>Your message</span><textarea id="contact-message" name="message" required rows={5} maxLength={messageLimit} disabled={sending} placeholder="Tell me a little about what you have in mind…" value={data.message} onChange={e=>setData(d=>({...d,message:e.target.value}))}/></label>
              <div className="pf-contact-count" aria-live="off">{data.message.length.toLocaleString("en-US")} / {messageLimit.toLocaleString("en-US")}</div>
              <div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></div>
              <div className="pf-contact-verification">
                <div className="pf-contact-verification-label"><ShieldCheck size={17}/><span>Human verification</span>{token&&<span className="pf-contact-verified"><Check size={13}/> Verified</span>}</div>
                <ContactVerification onToken={setToken} attempt={attempt}/>
              </div>
              {error&&<p className="pf-contact-feedback" role="alert">{error}</p>}
              <button type="submit" className="pf-contact-submit" disabled={!ready||sending}>{sending?<><Loader2 className="animate-spin" size={18}/> Sending…</>:<>Send message <ArrowRight size={20}/></>}</button>
              <p className="pf-contact-privacy"><ShieldCheck size={14}/> Your details are only used to deliver your message and enable a reply.</p>
            </form>
          )}
        </div>
        <aside className="pf-contact-aside">
          <span className="pf-kicker">ELSEWHERE</span>
          <h2>Find me online.</h2>
          <p>Prefer a direct conversation? Reach out through any of these channels.</p>
          <div className="pf-contact-social-list">
            {links.map(({label,detail,href,Icon})=><a key={label} href={href} {...(href.startsWith("https")?{target:"_blank",rel:"noopener noreferrer"}:{})}><div className="pf-contact-social-icon"><Icon size={21} strokeWidth={1.7}/></div><div><strong>{label}</strong><small>{detail}</small></div><ArrowUpRight size={17}/></a>)}
          </div>
          <div className="pf-contact-location"><MapPin size={17}/><div><strong>Kolkata, India</strong><small>Open to working across borders.</small></div></div>
        </aside>
      </section>
    </main>
  )
}
