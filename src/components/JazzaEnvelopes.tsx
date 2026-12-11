import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { jazzaNotes } from '../data/jazzaScene7'

type Phase = 'closed'|'flap'|'slip'|'reading'|'shrinking'|'returning'|'closing'
type Origin = {x:number;y:number;scale:number}
const colors=['#e6b9bb','#c7d7c1','#ead5a9','#d8c9e2','#c0d9e0','#e8c9b3']
export default function JazzaEnvelopes(){
  const notes=jazzaNotes
  const [active,setActive]=useState<number|null>(null)
  const [phase,setPhase]=useState<Phase>('closed')
  const [origin,setOrigin]=useState<Origin>({x:0,y:0,scale:.24})
  const [expanded,setExpanded]=useState(false)
  const timer=useRef<number|null>(null)
  const frame=useRef(0)
  const queued=useRef<number|null>(null)
  const activeRef=useRef<number|null>(null)
  const phaseRef=useRef<Phase>('closed')
  const buttons=useRef<(HTMLButtonElement|null)[]>([])
  const slips=useRef<(HTMLSpanElement|null)[]>([])
  const reader=useRef<HTMLButtonElement>(null)
  const mounted=useRef(true)
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const stage=(p:Phase)=>{phaseRef.current=p;setPhase(p)}
  const later=(fn:()=>void,ms:number)=>{if(timer.current!==null)window.clearTimeout(timer.current);timer.current=window.setTimeout(()=>{timer.current=null;if(mounted.current)fn()},reduced()?0:ms)}
  const locate=(index:number)=>{const r=slips.current[index]?.getBoundingClientRect();if(r)setOrigin({x:r.left+r.width/2-window.innerWidth/2,y:r.top+r.height/2-window.innerHeight/2,scale:Math.min(.55,r.width/Math.min(420,window.innerWidth-36))})}
  const open=(index:number)=>{
    activeRef.current=index;setActive(index);setExpanded(false);stage('flap')
    later(()=>{stage('slip');later(()=>{locate(index);stage('reading');frame.current=requestAnimationFrame(()=>{frame.current=requestAnimationFrame(()=>{if(phaseRef.current==='reading'){setExpanded(true);reader.current?.focus({preventScroll:true})}})})},360)},260)
  }
  const finish=(index:number)=>{stage('closing');later(()=>{activeRef.current=null;setActive(null);stage('closed');const next=queued.current;queued.current=null;if(next!==null)open(next);else buttons.current[index]?.focus({preventScroll:true})},260)}
  const close=(next:number|null=null)=>{
    queued.current=next;const index=activeRef.current;if(index===null){if(next!==null){queued.current=null;open(next)}return}
    if(['shrinking','returning','closing'].includes(phaseRef.current))return
    if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null}cancelAnimationFrame(frame.current)
    if(phaseRef.current==='reading'){locate(index);setExpanded(false);stage('shrinking');later(()=>{stage('returning');later(()=>finish(index),350)},380)}
    else if(phaseRef.current==='slip'){stage('returning');later(()=>finish(index),350)}else finish(index)
  }
  const toggle=(index:number)=>{if(activeRef.current===null)open(index);else close(activeRef.current===index?null:index)}
  const closeRef=useRef<()=>void>(()=>{})
  useEffect(()=>{closeRef.current=close})
  useEffect(()=>{mounted.current=true;const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&activeRef.current!==null){e.preventDefault();closeRef.current()}};window.addEventListener('keydown',key);return()=>{mounted.current=false;window.removeEventListener('keydown',key);if(timer.current!==null)window.clearTimeout(timer.current);cancelAnimationFrame(frame.current)}},[])
  const current=active!==null?notes[active]:null
  const showReader=current&&(phase==='reading'||phase==='shrinking')
  return <><div className="salome-envelope-grid">{notes.map((note,i)=>{
    const own=active===i;const flap=own&&!['closed','closing'].includes(phase);const raised=own&&['slip','reading','shrinking'].includes(phase)
    return <button key={`${i}-${note.title}`} ref={el=>{buttons.current[i]=el}} className={`salome-pouch${flap?' flap-open':''}${raised?' slip-up':''}${own?' pouch-active':''}`} style={{'--paper':colors[i],'--tilt':`${[3,-3,-2,3,2,-3][i]}deg`,animationDelay:`${i*110}ms`} as CSSProperties} aria-expanded={own&&phase!=='closing'} aria-label={`${own?'Close':'Open'} ${note.title}`} onClick={()=>toggle(i)}>
      <span className="salome-pouch-paper" aria-hidden="true"><span className="salome-pouch-back"/><span className="salome-pouch-flap"/><span ref={el=>{slips.current[i]=el}} className="salome-pouch-slip"><span>{note.title}</span><small>A little note for you...</small></span><svg className="salome-pouch-front" viewBox="0 0 180 100" preserveAspectRatio="none"><path d="M1 1L90 65L179 1V99H1Z" fill="var(--paper)" stroke="#a99b8b"/><path d="M1 99L90 48L179 99Z" fill="var(--paper)" stroke="#a99b8b"/></svg><span className="salome-pouch-seal">♡</span><span className="salome-pouch-tape"/></span><span className="salome-pouch-title">{note.title}</span>
    </button>})}</div><p className="salome-envelope-hint">Tap a little envelope to discover what’s inside.</p>{showReader&&createPortal(<div className="salome-note-layer" onTouchStart={e=>e.stopPropagation()} onTouchEnd={e=>e.stopPropagation()}><button ref={reader} type="button" className={`salome-note-reader${expanded?' expanded':''}`} style={{'--dx':`${origin.x}px`,'--dy':`${origin.y}px`,'--scale':origin.scale} as CSSProperties} aria-label={`Close note: ${current.title}`} onClick={()=>close()}><span className="salome-note-title">{current.title}</span><span className="salome-note-body">{current.body}</span><span className="salome-note-signoff">Love, Tanaya ♡</span><span className="salome-note-hint">Tap to tuck this note away</span></button></div>,document.body)}</>
}
