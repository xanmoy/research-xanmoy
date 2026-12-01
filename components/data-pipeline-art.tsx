import { Database, FileJson, Globe2, Layers3, Workflow, ChartNoAxesCombined, CheckCircle2 } from "lucide-react"

const lines=[
 {d:"M76 56 H108 Q122 56 122 72 V128 Q122 144 138 144 H162",delay:0},
 {d:"M76 144 H162",delay:1.25},
 {d:"M76 232 H108 Q122 232 122 216 V160 Q122 144 138 144 H162",delay:2.5},
 {d:"M226 144 H268",delay:0.5},
 {d:"M332 144 H354 Q368 144 368 128 V90 Q368 74 384 74 H408",delay:1.1},
 {d:"M332 144 H354 Q368 144 368 160 V198 Q368 214 384 214 H408",delay:2.2}
]

export function DataPipelineArt(){
 return <figure className="pf-hero-pipeline" aria-label="Illustration of data flowing from databases, APIs and files through transformation and validation to a warehouse and analytics">
 <div className="pf-pipeline-caption"><span>DATA FLOW</span><span>EXTRACT / TRANSFORM / LOAD</span></div>
 <svg className="pf-pipeline-graphic" viewBox="0 0 496 288" role="img" aria-label="Data sources, processing, storage and analytics pipeline">
 <defs><pattern id="pipeline-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="currentColor" opacity=".11"/></pattern></defs>
 <rect width="496" height="288" fill="url(#pipeline-grid)" rx="16"/>
 {lines.map((line,i)=><g key={i}><path d={line.d} className="pf-flow-wire"/><path d={line.d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:line.delay+"s"}}/></g>)}
 {[
 {x:12,y:24,Icon:Database,label:"Database"},
 {x:12,y:112,Icon:Globe2,label:"API"},
 {x:12,y:200,Icon:FileJson,label:"Files"},
 {x:162,y:112,Icon:Workflow,label:"Transform"},
 {x:268,y:112,Icon:CheckCircle2,label:"Validate"},
 {x:408,y:42,Icon:Layers3,label:"Warehouse"},
 {x:408,y:182,Icon:ChartNoAxesCombined,label:"Analytics"}
 ].map(({x,y,Icon,label},i)=><g key={label} className="pf-flow-node" transform={"translate("+x+" "+y+")"}><rect width="64" height="64" rx="17"/><Icon x={18} y={18} width={28} height={28} strokeWidth={1.6}/><text x="32" y="79" textAnchor="middle">{label}</text></g>)}
 </svg>
 <figcaption><span className="pf-flow-status"><i/> Pipeline active</span><span>Illustrative data architecture</span></figcaption>
 </figure>
}
