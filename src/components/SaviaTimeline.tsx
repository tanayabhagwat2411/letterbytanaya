import { useEffect, useRef, useState } from 'react'
import type { Memory } from '../data/types'
import { media } from '../data/bridesmaids'
import '../styles/savia-scene8.css'
import { saviaTimeline, saviaTimelineDimensions, saviaTimelineAnnotations } from '../data/saviaTimeline'
import MemoryGallery from './MemoryGallery'
export default function SaviaTimeline({next}:{next:()=>void}) {
  const [selected,setSelected]=useState<{item:Memory;index:number}|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const line=useRef<HTMLOListElement>(null)
  const items=saviaTimeline
  useEffect(()=>{const node=line.current;if(!node)return;let frame=0;const draw=()=>{const r=node.getBoundingClientRect();node.style.setProperty('--thread-progress',`${Math.max(0,Math.min(100,(window.innerHeight*.72-r.top)/Math.max(r.height,1)*100))}%`)};const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)};draw();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[])
  useEffect(()=>{
    const node=line.current
    if(!node||typeof IntersectionObserver==='undefined')return
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
    if(motion.matches)return
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('milestone-revealed');observer.unobserve(entry.target)}
    },{threshold:0.01})
    node.classList.add('timeline-observing')
    node.querySelectorAll('li').forEach(item=>observer.observe(item))
    const handleFocus=(event:FocusEvent)=>{if(event.target instanceof Element){const item=event.target.closest('li');if(item){item.classList.add('milestone-revealed');observer.unobserve(item)}}}
    node.addEventListener('focusin',handleFocus)
    return()=>{observer.disconnect();node.classList.remove('timeline-observing');node.removeEventListener('focusin',handleFocus)}
  },[])
  return <section className="scene keepsake-timeline salome-timeline savia-timeline" aria-labelledby="scene-heading">
    <p className="timeline-intro">And somewhere between all that madness, look how far we’ve come...</p><h1 id="scene-heading" tabIndex={-1}>Look at us now ♡</h1>
    <p className="salome-timeline-subtitle">Savia &amp; Tanaya</p>
    <ol ref={line} className="friendship-thread">{items.map(item=>{const size=saviaTimelineDimensions[item.id];return size&&item.image?<li key={item.id}>
      <span className="milestone-year">{item.date}</span>
      <div className="milestone-card"><h2>{item.title}</h2>
        <button className="milestone-photo salome-timeline-photo" style={{width:`min(100%, ${Math.round(365*size.width/size.height)}px)`}} aria-label={`Open photo: ${item.title}`} onClick={e=>{trigger.current=e.currentTarget;setSelected({item,index:0})}}>
          <img src={media(item.image)} width={size.width} height={size.height} alt={item.alt||item.title} loading={item.date==='01'?'eager':'lazy'} decoding="async"/>
        </button>
        <p>{item.caption}</p><p className="savia-timeline-annotation">{saviaTimelineAnnotations[item.id]}</p>
      </div>
    </li>:null})}</ol>
    <p className="timeline-outro">And we’re nowhere near done... ♡</p><button className="keepsake-next" onClick={next}>One last thing… →</button>
    {selected&&<MemoryGallery item={selected.item} initialIndex={selected.index} close={()=>{setSelected(null);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}}/>}
  </section>
}
