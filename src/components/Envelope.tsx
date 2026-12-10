import { useEffect, useRef, useState } from 'react'
import type { Slug } from '../data/types'
import { useAdvance } from '../hooks/useExperience'
import WaxSeal from './WaxSeal'
import Paper from './Paper'
import { media } from '../data/bridesmaids'

const initials: Record<Slug, string> = { savia: 'S', jazza: 'J', short: 'S', tanna: 'T' }

function BotanicalSprig({ mirrored = false }: { mirrored?: boolean }) {
  return <g transform={mirrored ? 'translate(600 0) scale(-1 1)' : undefined}>
    <g transform="translate(39 324) rotate(-12)" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 0Q35 -25 43 -94M17 -15Q44 -30 74 -36M31 -40Q15 -64 12 -86" fill="none" stroke="#737e4c" strokeWidth="1.8"/>
      {[{x:15,y:-15,r:-35},{x:29,y:-39,r:28},{x:43,y:-65,r:35},{x:49,y:-29,r:72},{x:20,y:-63,r:-42}].map((p,i)=><g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}><path d="M0 0Q-18 -12 0 -33Q17 -14 0 0Z" fill="url(#envelope-leaf)" stroke="#65754a" strokeWidth=".8"/><path d="M0 -2V-27" stroke="#6f8151" strokeWidth=".7"/></g>)}
      {[{x:43,y:-95,s:.9},{x:75,y:-38,s:.65},{x:12,y:-86,s:.6}].map((p,i)=><g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
        {[0,72,144,216,288].map(a=><path key={a} transform={`rotate(${a})`} d="M0 0C-12 -5 -15 -22 -4 -27C6 -31 15 -16 0 0Z" fill="url(#envelope-petal)" stroke="#cbb58b" strokeWidth=".65"/>)}
        <circle r="5" fill="#dba72f" stroke="#aa7e26" strokeWidth=".8"/><circle r="2" fill="#f9df83"/>
      </g>)}
      <path d="M8 -45Q-1 -53 -4 -66M56 -53Q72 -65 75 -73" stroke="#737e4c" fill="none" strokeWidth="1.2"/><circle cx="-4" cy="-66" r="3.3" fill="#e7b52d"/><circle cx="75" cy="-73" r="3.3" fill="#e7b52d"/>
    </g>
  </g>
}

function EnvelopeArt() {
  return <svg className="keepsake-envelope-art" viewBox="0 0 600 380" aria-hidden="true">
    <defs>
      <linearGradient id="envelope-paper" x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#fff9e8"/><stop offset=".6" stopColor="#fff1d7"/><stop offset="1" stopColor="#ead6ae"/></linearGradient>
      <linearGradient id="envelope-side" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#e9d4b0"/><stop offset=".5" stopColor="#fff9e9"/><stop offset="1" stopColor="#f0dfbc"/></linearGradient>
      <linearGradient id="envelope-flap-paper" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff9e9"/><stop offset="1" stopColor="#f4e4c3"/></linearGradient>
      <linearGradient id="envelope-leaf" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#bac390"/><stop offset="1" stopColor="#63794c"/></linearGradient>
      <radialGradient id="envelope-petal"><stop stopColor="#fffdfa"/><stop offset=".7" stopColor="#fff9ec"/><stop offset="1" stopColor="#e9d9b6"/></radialGradient>
      <filter id="envelope-shadow" x="-15%" y="-20%" width="130%" height="155%"><feDropShadow dx="0" dy="9" stdDeviation="9" floodColor="#766343" floodOpacity=".19"/></filter>
      <pattern id="envelope-floral-liner" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#fff4dc"/><path d="M9 40Q12 23 27 10M15 29Q4 22 8 15M23 15Q33 18 35 26" stroke="#8b9a6d" fill="none" strokeWidth="1"/><g fill="#fffdf1" stroke="#c5b58a" strokeWidth=".6">{[0,72,144,216,288].map(a=><ellipse key={a} cx="27" cy="5" rx="3" ry="5" transform={`rotate(${a} 27 10)`}/>)}</g><circle cx="27" cy="10" r="2" fill="#dba72f"/></pattern>
    </defs>
    <g className="keepsake-flap-interior">
      <path d="M13 31H587L324 -149Q300 -167 276 -149Z" fill="url(#envelope-floral-liner)" stroke="#c6b28c" strokeWidth="1.4"/>
      <path d="M29 18L281 -145Q300 -159 319 -145L571 18" stroke="#c3a76b" strokeWidth="1" strokeDasharray="3 5" fill="none" opacity=".65"/>
    </g>
    <rect x="12" y="28" width="576" height="324" rx="9" fill="url(#envelope-paper)" stroke="#baa887" strokeWidth="1.5" filter="url(#envelope-shadow)"/>
    <rect x="18" y="34" width="564" height="312" rx="5" fill="url(#envelope-floral-liner)"/>
    <g className="envelope-letter-insert"><rect x="80" y="62" width="440" height="268" rx="3" fill="#fffaf0" stroke="#c8b897"/><svg className="insert-frame-art" x="80" y="62" width="440" height="207" viewBox="0 0 1024 482" overflow="hidden"><image href={media('media/shared/letter-frame.webp')} width="1024" height="1447"/></svg></g>
    <path d="M12 36L300 230L588 36V343Q588 352 579 352H21Q12 352 12 343Z" fill="url(#envelope-side)" stroke="#c6b28c" strokeWidth="1.1"/>
    <path d="M17 348L300 154L583 348" fill="url(#envelope-paper)" stroke="#c9b693" strokeWidth="1.4"/>
    <BotanicalSprig/><BotanicalSprig mirrored/>
    <g className="keepsake-flap">
      <path d="M13 31H587L324 211Q300 229 276 211Z" fill="url(#envelope-flap-paper)" stroke="#c6b28c" strokeWidth="1.4"/>
      <path d="M29 44L281 207Q300 221 319 207L571 44" stroke="#c3a76b" strokeWidth="1" strokeDasharray="3 5" fill="none" opacity=".65"/>
    </g>
  </svg>
}

// One continuous ribbon centreline. The same control points are interpolated
// throughout the release: no detached loops, cross-fading strips, or broken tails.
type RibbonPoint = [number, number]
const ribbonFrames: {at:number; points:RibbonPoint[]}[] = [
  {at:0, points:[[242,177],[263,145],[300,112],[247,77],[218,98],[234,124],[300,112],[18,112],[582,112],[300,112],[366,124],[382,98],[353,77],[300,112],[337,146],[359,178]]},
  {at:.22, points:[[238,188],[265,151],[302,115],[266,88],[243,101],[259,126],[302,115],[18,113],[582,113],[302,115],[347,126],[364,103],[345,90],[302,115],[329,168],[344,237]]},
  {at:.46, points:[[208,195],[245,158],[282,126],[267,115],[259,108],[279,108],[298,118],[20,124],[580,127],[319,124],[337,133],[343,145],[332,159],[323,177],[345,232],[359,316]]},
  {at:.68, points:[[79,167],[124,143],[172,143],[220,150],[264,169],[303,196],[326,228],[310,259],[276,295],[269,336],[299,377],[343,411],[362,454],[345,499],[316,548],[323,600]]},
  {at:1, points:[[225,530],[255,559],[283,591],[302,629],[303,671],[281,708],[261,742],[273,782],[307,821],[343,862],[352,907],[331,948],[300,985],[292,1026],[314,1068],[337,1110]]},
]
const ribbonEase=(t:number)=>t*t*(3-2*t)
function RibbonArt({ progress }: { progress: number }) {
  const upper=ribbonFrames.findIndex((f,i)=>i>0&&progress<=f.at)
  const right=ribbonFrames[upper<0?ribbonFrames.length-1:upper]
  const left=ribbonFrames[upper<0?ribbonFrames.length-2:upper-1]
  const t=ribbonEase(Math.max(0,Math.min(1,(progress-left.at)/(right.at-left.at))))
  const points=left.points.map(([x,y],i):RibbonPoint=>[x+(right.points[i][0]-x)*t,y+(right.points[i][1]-y)*t])
  // A gently smoothed polyline. Corners at the knot are intentional; no topology changes.
  let d=`M${points[0].join(',')}`
  for(let i=1;i<points.length-1;i++){
    const p=points[i],prev=points[i-1],n=points[i+1]
    // Limit corner smoothing so the long horizontal wrap remains straight.
    const dist=Math.min(12,Math.hypot(p[0]-prev[0],p[1]-prev[1])/3,Math.hypot(n[0]-p[0],n[1]-p[1])/3)
    const toward=(q:RibbonPoint):RibbonPoint=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return [p[0]+(q[0]-p[0])*dist/l,p[1]+(q[1]-p[1])*dist/l]}
    const start=toward(prev),end=toward(n)
    d+=` L${start.join(',')} Q${p.join(',')} ${end.join(',')}`
  }
  d+=` L${points[points.length-1].join(',')}`
  // The fabric's small weave is drawn on the same uninterrupted path.
  return <svg className="gingham-ribbon-art" viewBox="0 0 600 380" aria-hidden="true">
    <defs>
      <pattern id="ribbon-checks" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#eaf3e8"/><rect width="9" height="18" fill="#8cbab9" opacity=".72"/><rect width="18" height="9" fill="#8cbab9" opacity=".72"/><rect width="9" height="9" fill="#518d94" opacity=".45"/></pattern>
      <filter id="ribbon-shadow" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="2.5" stdDeviation="2" floodColor="#385b56" floodOpacity=".2"/></filter>
    </defs>
    <g filter="url(#ribbon-shadow)" fill="none" strokeLinejoin="round" strokeLinecap="butt">
      <path className="ribbon-continuous-outline" d={d} stroke="#56868a" strokeWidth="23"/>
      <path className="ribbon-continuous-fabric" d={d} stroke="url(#ribbon-checks)" strokeWidth="21"/>
      <path d={d} stroke="#fffdf1" strokeWidth="1" opacity=".28"/>
    </g>
  </svg>
}

export default function Envelope({slug,ready,opening,extracting,reduced,next,open}:{slug:Slug;ready:boolean;opening:boolean;extracting:boolean;reduced:boolean;next:()=>void;open:()=>void}) {
  const [untying,setUntying]=useState(false)
  const [progress,setProgress]=useState(0)
  const progressRef=useRef(0)
  const start=useRef<{y:number;pointer:number}|null>(null)
  const update=(value:number)=>{progressRef.current=value;setProgress(value)}
  const untie=()=>{if(!ready&&!untying)setUntying(true)}
  useEffect(()=>{
    if(!untying||ready||reduced)return
    const from=progressRef.current
    const begun=performance.now()
    let frame=0
    const tick=(now:number)=>{
      const t=Math.min(1,(now-begun)/2600)
      const eased=t*t*(3-2*t)
      const value=from+(1-from)*eased
      progressRef.current=value;setProgress(value)
      if(t<1)frame=requestAnimationFrame(tick)
    }
    frame=requestAnimationFrame(tick)
    return()=>cancelAnimationFrame(frame)
  },[untying,ready,reduced])
  useAdvance(next,extracting?null:!ready&&untying?(reduced?0:2660):ready&&opening?(reduced?0:2500):null)
  return <section className={`scene keepsake-envelope-scene${extracting?' extracting-scene':''}`} aria-labelledby="scene-heading">
    <h1 id="scene-heading" className="sr-only" tabIndex={-1}>{extracting?'Unfolding your letter':ready?'Your personalised wax seal':'A little envelope for you'}</h1>
    <div className="keepsake-envelope-composition">
      <div className={`keepsake-envelope${opening||extracting?' opening':''}${extracting?' extracting':''}`}>
        <EnvelopeArt/>
        {!extracting&&<WaxSeal active={ready&&!opening} opening={opening} open={open} initial={initials[slug]}/>}
        {!ready&&<><div className="gingham-ribbon-visual" aria-hidden="true"><RibbonArt progress={reduced?0:progress}/></div><button type="button" className="gingham-ribbon-button" aria-label="Pull down or tap to untie the gingham ribbon" disabled={untying} onClick={untie}
          onPointerDown={e=>{if(e.button!==0)return;start.current={y:e.clientY,pointer:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId)}}
          onPointerMove={e=>{const p=start.current;if(!p||p.pointer!==e.pointerId||untying||reduced)return;update(Math.min(.38,Math.max(0,(e.clientY-p.y)/230)))}}
          onPointerUp={e=>{const p=start.current;start.current=null;if(!p||p.pointer!==e.pointerId)return;if(e.clientY-p.y>18)untie();else if(Math.abs(e.clientY-p.y)>8)update(0)}}
          onPointerCancel={()=>{start.current=null;if(!untying)update(0)}}/></>}
      </div>
      <p className={`ribbon-footnote${untying||ready?' ribbon-footnote-hidden':''}`} aria-hidden={untying||ready}>Go on, pull the ribbon... ♡</p>
      <span className="sr-only" role="status">{ready&&!opening?'Ribbon untied. Tap your wax seal to open the envelope.':opening?'Opening your envelope.':''}</span>
    </div>
    {extracting&&<Paper next={next} reduced={reduced}/>}
  </section>
}
