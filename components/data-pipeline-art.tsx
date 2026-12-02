import { Database, Globe2, FileJson, Workflow, ShieldCheck, ArrowDownToLine, TriangleAlert, Activity, Clock3, ChartNoAxesCombined } from "lucide-react"

const routes = [
  { d: "M82 64 C82 94 155 79 155 108", delay: -.3 },
  { d: "M200 64 V108", delay: -1.1 },
  { d: "M318 64 C318 94 245 79 245 108", delay: -2 },
  { d: "M200 154 V171", delay: -.4 },
  { d: "M200 201 V218", delay: -1 },
  { d: "M200 274 V288 Q200 298 190 298 H119 Q109 298 109 308 V316", delay: -1.6 },
  { d: "M109 354 V363 H272 Q282 363 282 353 V344", delay: -2.1 },
]

export function DataPipelineArt() {
  return (
    <figure className="pf-hero-pipeline" style={{aspectRatio:"1 / 1",boxSizing:"border-box",display:"grid",gridTemplateRows:"auto minmax(0, 1fr) auto"}} aria-label="Animated conceptual ETL system">
      <div className="pf-pipeline-caption"><span>DATA / INFRASTRUCTURE</span><span>ETL · 01</span></div>
      <svg className="pf-pipeline-graphic" style={{width:"100%",height:"100%",minHeight:0,margin:0}} viewBox="0 0 400 380" role="img" aria-labelledby="etl-title etl-desc">
        <title id="etl-title">Animated data integration architecture</title>
        <desc id="etl-desc">Databases, APIs and files converge at an extraction module, then flow through raw staging and a transformation engine. A quality gate routes valid records through loading to the warehouse and analytics, and invalid records to quarantine. Orchestration and observability oversee the workflow. All activity is illustrative.</desc>
        <defs>
          <pattern id="etl-grid" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="currentColor" opacity=".13"/></pattern>
          <radialGradient id="etl-halo"><stop stopColor="var(--flow-ink)" stopOpacity=".12"/><stop offset="1" stopColor="var(--flow-ink)" stopOpacity="0"/></radialGradient>
          <linearGradient id="etl-panel" x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--flow-node)"/><stop offset="1" stopColor="var(--flow-bg)"/></linearGradient>
          <filter id="etl-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.8"/></filter>
        </defs>
        <rect width="400" height="380" rx="12" fill="url(#etl-grid)"/>
        <ellipse cx="200" cy="192" rx="181" ry="177" fill="url(#etl-halo)"/>
        <g fill="none" stroke="var(--flow-line)" strokeWidth=".8" opacity=".6">
          <path d="M17 108 H12 V274 H17 M383 108 H388 V274 H383" strokeDasharray="3 5"/>
        </g>
        {routes.map(({d,delay},i)=><g key={d}>
          <path d={d} fill="none" stroke="var(--flow-line)" strokeWidth="4" opacity=".17" strokeLinecap="round"/>
          <path d={d} className="pf-flow-wire" style={{strokeWidth:1.3}}/>
          <path d={d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:delay+"s",animationDuration:"2.8s",strokeDasharray:"15 85",strokeWidth:5,filter:"url(#etl-glow)",opacity:.8}}/>
          <path d={d} pathLength="100" className="pf-flow-pulse" style={{animationDelay:delay+"s",animationDuration:"2.8s",strokeDasharray:"10 90",strokeWidth:2.4}}/>
        </g>)}
        <g fontFamily="inherit" fill="var(--flow-ink)">
          <text x="20" y="13" fontSize="8" letterSpacing="1.5" opacity=".66">01 / SOURCES</text>
          {[{x:82,Icon:Database,label:"SQL"},{x:200,Icon:Globe2,label:"REST"},{x:318,Icon:FileJson,label:"FILES"}].map(({x,Icon,label})=><g key={label} transform={"translate("+x+" 36)"}>
            <rect x="-33" y="-14" width="66" height="42" rx="10" fill="url(#etl-panel)" stroke="var(--flow-line)"/>
            <Icon x={-10} y={-8} width={20} height={20} strokeWidth={1.6} color="var(--flow-ink)"/>
            <text x="0" y="22" textAnchor="middle" fontSize="8" letterSpacing="1">{label}</text>
            <circle cx="0" cy="28" r="2" fill="var(--flow-ink)"/>
          </g>)}
          <g transform="translate(108 108)">
            <rect width="184" height="46" rx="10" fill="url(#etl-panel)" stroke="var(--flow-line)"/>
            <ArrowDownToLine x={11} y={10} width={25} height={25} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="46" y="18" fontSize="12" fontWeight="600">Extract</text>
            <text x="46" y="33" fontSize="9" opacity=".7">Connectors · CDC · batch</text>
            <g transform="translate(148 12)" opacity=".8">{[0,1,2].map(i=><rect key={i} x={i*8} y={12-i*4} width="5" height={10+i*4} rx="1" fill="var(--flow-ink)"/>)}</g>
          </g>
          <g transform="translate(119 171)">
            <rect width="162" height="30" rx="7" fill="var(--flow-node)" stroke="var(--flow-line)"/>
            {[0,1,2].map(i=><rect key={i} x={10+i*9} y="8" width="6" height="14" rx="2" fill="var(--flow-ink)" opacity={.35+i*.2}/>)}
            <text x="44" y="19" fontSize="10.5" fontWeight="500">Raw staging / buffer</text>
          </g>
          <g transform="translate(28 126)">
            <Clock3 width={17} height={17} x={10} y={0} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="18" y="29" textAnchor="middle" fontSize="8">Schedule</text>
            <path d="M40 9 H65" stroke="var(--flow-line)" strokeDasharray="2 3"/>
          </g>
          <g transform="translate(320 126)">
            <Activity width={17} height={17} x={10} y={0} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="18" y="29" textAnchor="middle" fontSize="8">Monitor</text>
            <path d="M-28 9 H-2" stroke="var(--flow-line)" strokeDasharray="2 3"/>
          </g>
          <g transform="translate(109 218)">
            <rect width="182" height="56" rx="12" fill="url(#etl-panel)" stroke="var(--flow-ink)" strokeOpacity=".65"/>
            <rect x="5" y="5" width="172" height="46" rx="8" fill="none" stroke="var(--flow-line)" opacity=".5"/>
            <Workflow x={14} y={12} width={24} height={24} strokeWidth={1.5} color="var(--flow-ink)"/>
            <text x="47" y="19" fontSize="12" fontWeight="600">Transform</text>
            <text x="47" y="32" fontSize="9" opacity=".75">Clean · join · deduplicate</text>
            <ShieldCheck x={47} y={38} width={11} height={11} strokeWidth={1.7} color="var(--flow-ink)"/>
            <text x="61" y="47" fontSize="8.5">Quality gate / validate</text>
          </g>
          <path d="M291 258 H311 Q321 258 321 268 V286" fill="none" stroke="#c98e59" strokeWidth="1.3" strokeDasharray="3 4"/>
          <g transform="translate(310 287)" color="#c98e59">
            <TriangleAlert width={22} height={22} strokeWidth={1.5}/>
            <text x="11" y="33" fontSize="8" textAnchor="middle" fill="#c98e59">Quarantine</text>
          </g>
          <rect x="132" y="289" width="49" height="17" rx="8" fill="var(--flow-bg)" stroke="var(--flow-line)"/>
          <text x="156.5" y="300.5" fontSize="8.5" textAnchor="middle">Load</text>
          <g transform="translate(61 316)">
            <path d="M0 9V31C0 43 96 43 96 31V9" fill="var(--flow-node)" stroke="var(--flow-line)"/>
            <ellipse cx="48" cy="9" rx="48" ry="9" fill="var(--flow-node)" stroke="var(--flow-ink)" strokeOpacity=".65"/>
            <path d="M0 20C0 32 96 32 96 20" fill="none" stroke="var(--flow-line)"/>
            <text x="48" y="25" fontSize="10" textAnchor="middle" fontWeight="600">Warehouse</text>
          </g>
          <g transform="translate(235 316)">
            <rect width="94" height="28" rx="7" fill="url(#etl-panel)" stroke="var(--flow-line)"/>
            <ChartNoAxesCombined x={7} y={6} width={16} height={16} strokeWidth={1.6} color="var(--flow-ink)"/>
            <text x="29" y="18" fontSize="10" fontWeight="500">Analytics</text>
          </g>
        </g>
      </svg>
      <figcaption><span className="pf-flow-status"><i/> Pipeline simulation</span><span>Illustrative architecture</span></figcaption>
    </figure>
  )
}
