"use client"
import { useEffect,useRef } from "react"
import Script from "next/script"
type Turnstile={render:(el:HTMLElement,options:Record<string,unknown>)=>string;remove:(id:string)=>void}
export function ContactVerification({onToken,attempt}:{onToken:(token:string)=>void;attempt:number}){
 const ref=useRef<HTMLDivElement>(null)
 const api=()=> (window as unknown as {turnstile?:Turnstile}).turnstile
 const id=useRef<string|null>(null)
 const key=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
 const mount=()=>{if(!key||!ref.current||!api()||id.current!==null)return;id.current=api()!.render(ref.current,{sitekey:key,action:"contact",theme:"auto",size:"flexible",callback:onToken,"expired-callback":()=>onToken(""),"error-callback":()=>onToken("")})}
 useEffect(()=>{onToken("");mount();return()=>{if(id.current!==null){api()?.remove(id.current);id.current=null}}},[attempt])
 if(!key)return <small>Secure contact form temporarily unavailable. Please use the direct contact links.</small>
 return <><Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={mount}/><div ref={ref} style={{margin:"12px 0"}}/></>
}
