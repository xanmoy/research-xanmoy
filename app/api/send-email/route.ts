import { Resend } from "resend"
const resend = new Resend(process.env.RESEND_API_KEY)
export async function POST(req: Request) {
 try {
  const body = await req.json()
  const {name,email,message}=body ?? {}
  if(typeof name!=="string"||typeof email!=="string"||typeof message!=="string"||!name.trim()||name.length>254||email.length>254||! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!message.trim()||message.length>5000){
   return Response.json({success:false,error:"Invalid contact details"},{status:400})
  }
  const result=await resend.emails.send({
   from:"JARVIS Assistant <onboarding@resend.dev>",
   to:["xanmoy.tsx@gmail.com"],
   subject:"New portfolio message",
   replyTo:email,
   text:"Name: "+name+"\nEmail: "+email+"\n\n"+message
  })
  if(result.error)return Response.json({success:false,error:"Delivery failed"},{status:502})
  return Response.json({success:true})
 } catch {
  return Response.json({success:false,error:"Unable to send message"},{status:500})
 }
}
