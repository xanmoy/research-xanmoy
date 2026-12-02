import { Database, Globe2, FileJson, ArrowDownToLine, ShieldCheck, Activity, TriangleAlert, Clock3 } from "lucide-react"

// A conceptual pipeline, not production telemetry. All paths follow data direction.
const wires = [
  { d: "M65 68 V80 Q65 92 77 92 H139 Q151 92 151 104", delay: -.2 },
  { d: "M200 68 V104", delay: -.9 },
  { d: "M335 68 V80 Q335 92 323 92 H261 Q249 92 249 104", delay: -1.6 },
  { d: "M129 150 V174", delay: -.5 },
  { d: "M181 200 H219", delay: -1.1 },
  { d: "M280 228 V249", delay: -1.7 },
  { d: "M239 268 H219", delay: -2.1 },
  { d: "M171 268 H155 Q145 268 145 278 V294", delay: -2.4 },
  { d: "M211 324 H249", delay: -2.5 },
]

export function DataPipelineArt() {
  return (
    <figure className="pf-hero-pipeline" style={{aspectRatio:"1 / 1",boxSizing:"border-box",display:"grid",gridTemplateRows:"auto minmax(0, 1fr) auto"}} aria-label="Animated illustration of a complete ETL data pipeline">
      <div className="pf-pipeline-caption"><span>DATA SYSTEMS / 01</span><span>ETL ARCHITECTURE</span></div>
      <svg className="pf-pipeline-graphic" style={{width:"100%",height:"100%",minHeight:0,margin:0}} viewBox="0 0 400 380" role="img" aria-labelledby="etl-title etl-desc">
        <title id="etl-title">From raw data to analytical insight</title>
        <desc id="etl-desc">SQL databases, APIs and files feed extraction, raw staging and transformation. A validation gate quarantines rejected records and loads valid data into an analytical warehouse, which serves dashboards. Scheduling and observability support the pipeline. All motion is illustrative.</desc>
        <defs>
          <pattern id="etl-grid" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="currentColor" opacity=".12"/></pattern>
          <radialGradient id="etl-ambient"><stop stopColor="var(--flow-ink)" stopOpacity=".13"/><stop offset="1" stopColor="var(--flow-ink)" stopOpacity="0"/></radialGradient>
          <linearGradient id="etl-surface" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--flow-node)"/><stop offset="1" stopColor="var(--flow-node)" stopOpacity=".72"/></linearGradient>
          <filter id="etl-bloom" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.3"/></filter>
          <marker id="etl-tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0 L5 2.5 L0 5Z" fill="var(--flow-line)"/></marker>
        </defs>
        <rect width="400" height="380" rx="14" fill="url(#etl-grid)"/>
        <ellipse cx="200" cy="189" rx="195" ry="180" fill="url(#etl-ambient)"/>
        <g fontFamily="inherit" fill="var(--flow-ink)">
          {wires.map(({d,delay})=><g key={d}>
            <path d={d} fill="none" stroke="var(--flow-line)" strokeWidth="5" opacity=".14" strokeLinecap="round"/>
            <path d={d} className="pf-flow-wire" style={{strokeWidth:1.4}} markerEnd="url(#etl-tip)"/>
            <path d={d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:delay+"s",animationDuration:"3s",strokeDasharray:"14 86",strokeWidth:5,filter:"url(#etl-bloom)",opacity:.7}}/>
            <path d={d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:delay+"s",animationDuration:"3s",strokeDasharray:"7 93",strokeWidth:2.6}}/>
          </g>)}
          {/* Three individual sources, with visible output ports. */}
          {[{x:65,Icon:Database,label:"DATABASE"},{x:200,Icon:Globe2,label:"API"},{x:335,Icon:FileJson,label:"FILES"}].map(({x,Icon,label})=><g key={label} transform={"translate("+x+" 12)"}>
            <rect x="-35" width="70" height="56" rx="13" fill="url(#etl-surface)" stroke="var(--flow-line)"/>
            <rect x="-30" y="5" width="60" height="46" rx="9" fill="none" stroke="var(--flow-line)" opacity=".25"/>
            <Icon x={-13} y={7} width={26} height={26} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text y="45" textAnchor="middle" fontSize="7.5" letterSpacing=".75">{label}</text>
            <circle cy="56" r="2.5" fill="var(--flow-ink)"/>
          </g>)}
          {/* Extraction bus */}
          <g transform="translate(102 104)">
            <rect width="196" height="46" rx="12" fill="url(#etl-surface)" stroke="var(--flow-line)"/>
            <ArrowDownToLine x={13} y={10} width={25} height={25} strokeWidth={1.6} color="var(--flow-ink)"/>
            <text x="49" y="19" fontSize="11" fontWeight="600">Extract</text>
            <text x="49" y="33" fontSize="7.8" opacity=".75">Batch / incremental</text>
            {[0,1,2,3].map(i=><rect key={i} x={166+i*5} y={29-i*4} width="3" height={7+i*4} rx="1" fill="var(--flow-ink)" opacity={.35+i*.15}/>)}
          </g>
          {/* Control plane, deliberately outside the data path. */}
          <g transform="translate(23 114)">
            <Clock3 x={12} width={17} height={17} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="20" y="29" textAnchor="middle" fontSize="7.5">Schedule</text>
            <path d="M43 9 H72" stroke="var(--flow-line)" strokeDasharray="2 3"/>
          </g>
          <g transform="translate(337 114)">
            <Activity x={10} width={17} height={17} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="18" y="29" textAnchor="middle" fontSize="7.5">Observe</text>
            <path d="M-31 9 H-4" stroke="var(--flow-line)" strokeDasharray="2 3"/>
          </g>
          {/* Raw data is represented by a stack of files. */}
          <g transform="translate(77 174)">
            <rect width="104" height="54" rx="10" fill="url(#etl-surface)" stroke="var(--flow-line)"/>
            {[0,1,2].map(i=><g key={i} transform={"translate("+(10+i*5)+" "+(7+i*5)+")"}><rect width="26" height="19" rx="3" fill="var(--flow-node)" stroke="var(--flow-ink)" strokeOpacity=".7"/><path d="M5 6H20 M5 11H16" stroke="var(--flow-ink)" opacity=".55"/></g>)}
            <text x="56" y="21" fontSize="9" fontWeight="600">Stage</text>
            <text x="56" y="34" fontSize="7.5" opacity=".75">Raw data</text>
          </g>
          {/* Processing chip: input cells enter a matrix, output rows emerge. */}
          <g transform="translate(219 174)">
            <rect width="122" height="54" rx="10" fill="url(#etl-surface)" stroke="var(--flow-ink)" strokeOpacity=".65"/>
            <rect x="6" y="6" width="36" height="42" rx="5" fill="none" stroke="var(--flow-line)"/>
            {[0,1,2,3,4,5,6,7,8].map(i=><rect key={i} x={11+(i%3)*9} y={10+Math.floor(i/3)*11} width="6" height="7" rx="1.5" fill="var(--flow-ink)" opacity={[.25,.65,.4,.9,.35,.7,.5,.8,.3][i]}/>)}
            <text x="50" y="20" fontSize="9.5" fontWeight="600">Transform</text>
            <text x="50" y="33" fontSize="7.5" opacity=".75">Clean / join</text>
            <text x="50" y="44" fontSize="7.5" opacity=".75">Deduplicate</text>
          </g>
          {/* Quality gate and separate rejected-record destination. */}
          <g transform="translate(239 249)">
            <rect width="82" height="38" rx="10" fill="var(--flow-node)" stroke="var(--flow-ink)" strokeOpacity=".75"/>
            <ShieldCheck x={8} y={9} width={20} height={20} strokeWidth={1.6} color="var(--flow-ink)"/>
            <text x="34" y="23" fontSize="9" fontWeight="600">Validate</text>
          </g>
          <path d="M321 268 H353" stroke="#c98e59" strokeWidth="1.5" strokeDasharray="3 4" fill="none"/>
          <g transform="translate(366 268)">
            <TriangleAlert x={-9} y={-9} width={18} height={18} strokeWidth={1.6} color="#c98e59"/>
            <text x="0" y="20" textAnchor="middle" fontSize="7" fill="#c98e59">REJECT</text>
          </g>
          <rect x="171" y="259" width="48" height="18" rx="9" fill="var(--flow-node)" stroke="var(--flow-line)"/>
          <text x="195" y="271" textAnchor="middle" fontSize="8">Load</text>
          {/* Warehouse: dimensional, stacked storage layers. */}
          <g transform="translate(79 294)">
            <path d="M0 11 V40 C0 53 132 53 132 40 V11" fill="url(#etl-surface)" stroke="var(--flow-line)"/>
            <path d="M0 19 C0 33 132 33 132 19" fill="none" stroke="var(--flow-line)"/>
            <ellipse cx="66" cy="11" rx="66" ry="11" fill="var(--flow-node)" stroke="var(--flow-ink)" strokeOpacity=".7"/>
            <path d="M49 7 L66 3 L83 7 L66 11 Z M49 11 L66 15 L83 11" stroke="var(--flow-ink)" fill="none" strokeWidth="1.1"/>
            <text x="66" y="38" textAnchor="middle" fontSize="9.5" fontWeight="600">Warehouse</text>
          </g>
          {/* Mini analytical dashboard, not a generic chart icon. */}
          <g transform="translate(249 294)">
            <rect width="96" height="52" rx="9" fill="url(#etl-surface)" stroke="var(--flow-line)"/>
            <path d="M0 12 H96" stroke="var(--flow-line)"/>
            {[0,1,2].map(i=><circle key={i} cx={8+i*6} cy="6" r="1.5" fill="var(--flow-ink)" opacity=".65"/>)}
            <text x="59" y="9" fontSize="7" textAnchor="middle">Analytics</text>
            <path d="M10 42H86 M10 20V42" fill="none" stroke="var(--flow-line)"/>
            {[9,15,11,20,25].map((h,i)=><rect key={i} x={16+i*13} y={41-h} width="8" height={h} rx="1.5" fill="var(--flow-ink)" opacity={.3+i*.12}/>)}
            <path d="M20 32L33 26L46 30L59 21L72 16" stroke="var(--flow-ink)" strokeWidth="1.4" fill="none" strokeLinejoin="round"/>
          </g>
          <text x="200" y="371" textAnchor="middle" fontSize="7" letterSpacing="1.1" opacity=".65">SOURCE → PROCESS → SERVE</text>
        </g>
      </svg>
      <figcaption><span className="pf-flow-status"><i/> Pipeline simulation</span><span>Illustrative architecture</span></figcaption>
    </figure>
  )
}
