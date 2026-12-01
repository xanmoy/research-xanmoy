"use client"
import { useState } from "react"
import { Pause, Play, Database } from "lucide-react"

const tools = [
 ["Apache Airflow","apacheairflow"],["Apache Kafka","apachekafka"],["Apache Spark","apachespark"],["Databricks","databricks"],["Snowflake","snowflake"],["AWS","amazonwebservices"],["Microsoft Fabric","microsoftfabric"],["ClickHouse","clickhouse"],["Airbyte","airbyte"],["Python","python"],["SQL",""],["PostgreSQL","postgresql"],["MySQL","mysql"],["SQL Server","microsoftsqlserver"],["Docker","docker"],["Git","git"],["GitHub","github"],["FastAPI","fastapi"],["Power BI","powerbi"],["Pandas","pandas"],["Polars","polars"],["Apache Parquet","apacheparquet"],["Streamlit","streamlit"],["NumPy","numpy"],["pytest","pytest"],["Alteryx","alteryx"],["KNIME","knime"]
]
function Logo({name,slug}:{name:string;slug:string}){
 const [failed,setFailed]=useState(false)
 if(!slug||failed)return <Database size={28} aria-hidden="true"/>
 const microsoft:Record<string,string>={microsoftfabric:"https://raw.githubusercontent.com/microsoft/fabric-samples/main/docs/media/fabric-icon.svg",powerbi:"https://cdn.jsdelivr.net/gh/microsoft/PowerBI-Icons@main/SVG/Power-BI.svg",microsoftsqlserver:"https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/microsoftsqlserver/microsoftsqlserver-original.svg",amazonwebservices:"https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"}
 return <img src={microsoft[slug]||"https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/"+slug+".svg"} width={28} height={28} alt="" onError={()=>setFailed(true)} decoding="async" draggable={false}/>
}
export function TechMarquee(){
 const [paused,setPaused]=useState(false)
 return <section className="pf-tech-strip" aria-label="Tools and technologies"><div className="pf-tech-heading"><span className="pf-kicker">TOOLS &amp; TECHNOLOGIES</span><button type="button" onClick={()=>setPaused(v=>!v)} aria-label={paused?"Resume scrolling tools":"Pause scrolling tools"}>{paused?<Play size={14}/>:<Pause size={14}/>}</button></div><div className="pf-tech-viewport"><div className={"pf-tech-track"+(paused?" is-paused":"")}>{[0,1].map(copy=><div className="pf-tech-group" key={copy} aria-hidden={copy===1?true:undefined}>{tools.map(([name,slug])=><div className="pf-tech-item" key={name}><Logo name={name} slug={slug}/><span>{name}</span></div>)}</div>)}</div></div></section>
}
