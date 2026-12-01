import { ImageResponse } from "next/og"

export const runtime = "edge"

export function GET() {
  return new ImageResponse(
    (
      <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",background:"#101714",color:"#eef2eb",padding:"64px 72px",fontFamily:"sans-serif",position:"relative"}}>
        <div style={{position:"absolute",right:0,top:0,width:350,height:630,display:"flex",flexDirection:"column",justifyContent:"space-around",opacity:0.23}}>
          {Array.from({length:12},(_,i)=><div key={i} style={{display:"flex",alignSelf:"flex-end",width:100+(i%5)*50,height:1,background:"#b8e0bd"}}/>)}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:18}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",width:70,height:70,borderRadius:20,background:"#c5e7ca",color:"#16392b",fontSize:48,fontWeight:600}}>𝕩</div>
          <span style={{fontSize:36,fontWeight:700,letterSpacing:-1}}>xanmoy</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:13,marginTop:58,color:"#a6c7aa",fontSize:21,letterSpacing:3,fontWeight:600}}>
          <div style={{width:12,height:12,borderRadius:6,background:"#a6c7aa"}}/> DATA ENGINEERING
        </div>
        <div style={{display:"flex",flexDirection:"column",marginTop:20,fontSize:76,lineHeight:1.12,letterSpacing:-4,fontWeight:700}}>
          <span>Hi, I’m Tanmoy.</span>
          <span style={{color:"#b8e0bd"}}>I build with data.</span>
        </div>
        <div style={{display:"flex",fontSize:25,color:"#aab9ad",marginTop:25}}>Reliable systems. Scalable pipelines. Real-world impact.</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"auto",borderTop:"1px solid #34443a",paddingTop:24,color:"#b8e0bd",fontSize:21}}>
          <span>xanmoy.dev</span><span style={{color:"#aab9ad"}}>PROJECTS / RESEARCH / WRITING</span>
        </div>
      </div>
    ),
    {width:1200,height:630}
  )
}
