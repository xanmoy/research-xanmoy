import { Database, FileJson, Globe2, Download, HardDrive, Workflow, CheckCircle2, Upload, Layers3, ChartNoAxesCombined, TriangleAlert, Activity } from "lucide-react"

const nodes = [
  { x: 64, y: 8, Icon: Database, label: "Database" },
  { x: 200, y: 8, Icon: Globe2, label: "API" },
  { x: 336, y: 8, Icon: FileJson, label: "Files" },
  { x: 64, y: 102, Icon: Download, label: "Extract" },
  { x: 200, y: 102, Icon: HardDrive, label: "Raw staging" },
  { x: 336, y: 102, Icon: Workflow, label: "Transform" },
  { x: 336, y: 192, Icon: CheckCircle2, label: "Validate" },
  { x: 200, y: 192, Icon: Upload, label: "Load" },
  { x: 64, y: 192, Icon: Layers3, label: "Warehouse" },
  { x: 64, y: 282, Icon: ChartNoAxesCombined, label: "Analytics" },
]

const wires = [
  { d: "M64 76 V102", delay: 0 },
  { d: "M200 76 V82 Q200 88 194 88 H64", delay: .2 },
  { d: "M336 76 V82 Q336 88 330 88 H200", delay: .4 },
  { d: "M90 128 H174", delay: .9 },
  { d: "M226 128 H310", delay: 1.5 },
  { d: "M336 170 V192", delay: 2.1 },
  { d: "M310 218 H226", delay: 2.7 },
  { d: "M174 218 H90", delay: 3.3 },
  { d: "M64 260 V282", delay: 3.9 },
]

export function DataPipelineArt() {
  return (
    <figure className="pf-hero-pipeline" style={{aspectRatio:"1 / 1",boxSizing:"border-box",display:"grid",gridTemplateRows:"auto minmax(0, 1fr) auto"}} aria-label="Illustrative end-to-end ETL pipeline">
      <div className="pf-pipeline-caption"><span>DATA FLOW</span><span>EXTRACT / TRANSFORM / LOAD</span></div>
      <svg className="pf-pipeline-graphic" style={{width:"100%",height:"100%",minHeight:0,margin:0}} viewBox="0 0 400 352" role="img" aria-labelledby="etl-title etl-desc">
        <title id="etl-title">End-to-end ETL workflow</title>
        <desc id="etl-desc">Databases, APIs and files feed extraction, raw staging, transformation and validation. Valid records are loaded into a data warehouse and served to analytics. Failed records are quarantined. Orchestration and monitoring support all stages.</desc>
        <defs>
          <pattern id="pipeline-grid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="currentColor" opacity=".11"/></pattern>
          <marker id="etl-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="var(--flow-line)"/></marker>
        </defs>
        <rect width="400" height="352" rx="12" fill="url(#pipeline-grid)"/>
        {wires.map((wire,i)=><g key={wire.d}>
          <path d={wire.d} className="pf-flow-wire" markerEnd={i===1||i===2?undefined:"url(#etl-arrow)"}/>
          <path d={wire.d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:wire.delay+"s"}}/>
        </g>)}
        <path d="M336 260 V282" stroke="#c98e59" strokeWidth="1.7" strokeDasharray="4 3" fill="none"/>
        <path d="M332 277 L336 282 L340 277" stroke="#c98e59" strokeWidth="1.5" fill="none"/>
        <text x="268" y="211" fontSize="9" textAnchor="middle" fill="var(--flow-ink)" opacity=".8">PASS</text>
        <text x="345" y="274" fontSize="9" fill="var(--flow-ink)" opacity=".8">FAIL</text>
        {nodes.map(({x,y,Icon,label})=><g key={label} transform={"translate("+(x-26)+" "+y+")"} className="pf-flow-node">
          <rect width="52" height="52" rx="14"/>
          <Icon x={12} y={12} width={28} height={28} strokeWidth={1.65} color="var(--flow-ink)"/>
          <text x="26" y="66" textAnchor="middle" style={{fontSize:12}}>{label}</text>
        </g>)}
        <g transform="translate(174 282)" className="pf-flow-node">
          <rect width="52" height="52" rx="14" style={{strokeDasharray:"3 3"}}/>
          <Activity x={12} y={12} width={28} height={28} strokeWidth={1.65} color="var(--flow-ink)"/>
          <text x="26" y="66" textAnchor="middle" style={{fontSize:11}}>Orchestrate / monitor</text>
        </g>
        <g transform="translate(310 282)">
          <rect width="52" height="52" rx="14" fill="var(--flow-node)" stroke="#c98e59" strokeDasharray="3 3"/>
          <TriangleAlert x={12} y={12} width={28} height={28} strokeWidth={1.65} color="#c98e59"/>
          <text x="26" y="66" textAnchor="middle" fontSize="12" fill="var(--flow-ink)">Quarantine</text>
        </g>
      </svg>
      <figcaption><span className="pf-flow-status"><i/> ETL workflow</span><span>Illustrative data architecture</span></figcaption>
    </figure>
  )
}
