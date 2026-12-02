import { Database, FileJson, Globe2, Download, HardDrive, Workflow, CheckCircle2, Upload, Layers3, ChartNoAxesCombined, TriangleAlert, Clock, Activity } from "lucide-react"

const edges = [
  { d: "M160 116 H180", delay: 0.6 },
  { d: "M320 116 H340", delay: 1.2 },
  { d: "M410 140 V168 H90 V190", delay: 1.8 },
  { d: "M160 214 H180", delay: 2.4 },
  { d: "M320 214 H340", delay: 3 },
  { d: "M410 238 V260 H335 V278", delay: 3.6 },
]

const nodes = [
  { x: 20, y: 16, Icon: Database, title: "Databases", detail: "SQL / CDC" },
  { x: 180, y: 16, Icon: Globe2, title: "APIs", detail: "REST / JSON" },
  { x: 340, y: 16, Icon: FileJson, title: "Files", detail: "CSV / Parquet" },
  { x: 20, y: 92, Icon: Download, title: "01  Extract", detail: "Ingest / checkpoint" },
  { x: 180, y: 92, Icon: HardDrive, title: "02  Stage", detail: "Raw / replayable" },
  { x: 340, y: 92, Icon: Workflow, title: "03  Transform", detail: "Clean / join / dedup" },
  { x: 20, y: 190, Icon: CheckCircle2, title: "04  Validate", detail: "Schema / quality" },
  { x: 180, y: 190, Icon: Upload, title: "05  Load", detail: "Batch / upsert" },
  { x: 340, y: 190, Icon: Layers3, title: "06  Store", detail: "Data warehouse" },
  { x: 265, y: 278, Icon: ChartNoAxesCombined, title: "07  Serve", detail: "BI / analytics" },
]

/* The graphic is a conceptual ETL system, not connected to live services.
   Each animated path represents a successful data transfer; the dashed branch
   represents records quarantined by the quality gate. */
export function DataPipelineArt() {
  const flowEdges = [
    { d: "M90 64 V92", delay: 0 },
    { d: "M250 64 V76 H90", delay: 0 },
    { d: "M410 64 V76 H250", delay: 0 },
    ...edges,
  ]
  return (
    <figure className="pf-hero-pipeline" aria-label="Illustrative end-to-end ETL pipeline with extraction, raw staging, transformation, quality validation, loading, warehouse and analytics; failed records are quarantined.">
      <div className="pf-pipeline-caption"><span>ETL / DATA ENGINEERING</span><span>END-TO-END ARCHITECTURE</span></div>
      <svg className="pf-pipeline-graphic" viewBox="0 0 500 391" role="img" aria-labelledby="etl-title etl-desc">
        <title id="etl-title">End-to-end ETL data pipeline</title>
        <desc id="etl-desc">Databases, APIs and files feed extraction, raw staging, transformation and validation. Valid records are loaded into a warehouse and served to analytics. Invalid records enter quarantine for review. Scheduling and monitoring support the entire workflow.</desc>
        <defs>
          <pattern id="pipeline-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="currentColor" opacity=".11"/></pattern>
          <marker id="etl-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="var(--flow-ink)"/></marker>
        </defs>
        <rect width="500" height="391" rx="16" fill="url(#pipeline-grid)"/>
        {flowEdges.map((edge, i) => <g key={i}><path d={edge.d} className="pf-flow-wire" markerEnd={[0,3,4,5,6,7,8].includes(i)?"url(#etl-arrow)":undefined}/><path d={edge.d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:edge.delay+"s",animationDuration:"4.8s"}}/></g>)}
        <text x="170" y="207" fill="var(--flow-ink)" fontSize="8" textAnchor="middle">✓</text>
        <path d="M90 238 V278" fill="none" stroke="#c98e59" strokeWidth="1.5" strokeDasharray="4 4"/>
        <path d="M86 272 L90 278 L94 272" fill="none" stroke="#c98e59" strokeWidth="1.5"/>
        <text x="99" y="260" fontSize="9" fill="var(--flow-ink)">FAIL</text>
        {nodes.map(({x,y,Icon,title,detail}) => <g key={title} transform={"translate("+x+" "+y+")"}>
          <rect width="140" height="48" rx="9" fill="var(--flow-node)" stroke="var(--flow-line)"/>
          <Icon x={9} y={13} width={20} height={20} strokeWidth={1.65} color="var(--flow-ink)"/>
          <text x="36" y="19" fontSize="12" fontWeight="600" fill="var(--flow-ink)">{title}</text>
          <text x="36" y="34" fontSize="9.5" fill="var(--flow-ink)" opacity=".75">{detail}</text>
        </g>)}
        <g transform="translate(20 278)">
          <rect width="140" height="48" rx="9" fill="var(--flow-node)" stroke="#c98e59" strokeDasharray="4 3"/>
          <TriangleAlert x={9} y={13} width={20} height={20} strokeWidth={1.65} color="#c98e59"/>
          <text x="36" y="19" fontSize="12" fontWeight="600" fill="var(--flow-ink)">Quarantine</text>
          <text x="36" y="34" fontSize="9.5" fill="var(--flow-ink)" opacity=".75">Review / reprocess</text>
        </g>
        <g transform="translate(20 346)">
          <rect width="460" height="32" rx="8" fill="var(--flow-node)" stroke="var(--flow-line)" strokeDasharray="3 3"/>
          <Clock x={10} y={8} width={16} height={16} strokeWidth={1.6} color="var(--flow-ink)"/>
          <text x="34" y="20" fontSize="10.5" fill="var(--flow-ink)">Orchestration · schedule / retry</text>
          <Activity x={254} y={8} width={16} height={16} strokeWidth={1.6} color="var(--flow-ink)"/>
          <text x="278" y="20" fontSize="10.5" fill="var(--flow-ink)">Monitoring · logs / alerts</text>
        </g>
      </svg>
      <figcaption><span className="pf-flow-status"><i/> ETL workflow</span><span>Illustrative · not live telemetry</span></figcaption>
    </figure>
  )
}
