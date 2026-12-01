"use client"
import { useState } from "react"
const jobs = [
 {name:"CLIRNET", role:"MIS Executive · Data engineering & analytics", description:"ETL workflows, analytical data systems, validation and automated extraction services.", date:"2026 — Present", logo:"https://images.yourstory.com/cs/images/companies/6530955722839196185345097079070555894185984n-1610437872487.jpg", fallback:"CLIRNET"},
 {name:"PwC Acceleration Center India", role:"Digital Assurance & Transparency Associate", description:"Financial data transformation, reconciliation and audit automation.", date:"Oct 2025 — Apr 2026", logo:"https://upload.wikimedia.org/wikipedia/commons/c/c3/PwC_Company_Logo.svg", fallback:"PwC"},
]
const volunteering = [
 {name:"Member", role:"International Association of Engineers (IAENG)", date:"Aug 2026 — Present", logo:"/logos/iaeng.webp", fallback:"IAENG"},
 {name:"Cloud Computing Lead", role:"Google Developer Groups", date:"Aug 2024 — Jul 2025", logo:"/logos/gdg.webp", fallback:"GDG"},
 {name:"Core Committee Member – ICCSAI’25", role:"Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex", date:"Jan 2025 — Jun 2025", logo:"/logos/surtech.webp", fallback:"SurTech"},
 {name:"Binary Coders – Coding Club Core Team Member", role:"Dr. Sudhir Chandra Sur Institute of Technology & Sports Complex", date:"May 2024 — Jun 2025", logo:"/logos/surtech.webp", fallback:"SurTech"},
 {name:"Campus Ambassador", role:"Indian Institute of Technology, Kharagpur", date:"Nov 2021 — Mar 2022", logo:"/logos/iit.webp", fallback:"IIT"},
]
type Entry = {name:string;role:string;date:string;logo:string;fallback:string;description?:string}
function OrganizationLogo({entry}:{entry:Entry}) { const [failed,setFailed]=useState(false); return <div className="pf-org-logo">{failed?<span>{entry.fallback}</span>:<img src={entry.logo} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" onError={()=>setFailed(true)}/>}</div> }
function Entries({entries}:{entries:Entry[]}) {return <div className="pf-entry-list">{entries.map(entry=><div className="pf-experience-row" key={entry.name}><OrganizationLogo entry={entry}/><div><h3>{entry.name}</h3><p>{entry.role}</p>{entry.description && <p>{entry.description}</p>}</div><span>{entry.date}</span></div>)}</div>}
export function CorporateExperience(){return <Entries entries={jobs}/>}
export function VolunteeringExperience(){return <Entries entries={volunteering}/>}
