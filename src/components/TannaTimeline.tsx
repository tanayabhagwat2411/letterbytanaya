import { useEffect, useRef, useState } from 'react'
import type { Memory } from '../data/types'
import { media } from '../data/bridesmaids'
import '../styles/tanna-scene8.css'
import { tannaTimeline, tannaTimelineDimensions, tannaTimelineTitle, tannaTimelineClosing, tannaTimelineIntro, tannaTimelineSignoff, tannaTimelineFinal } from '../data/tannaTimeline'
import MemoryGallery from './MemoryGallery'
export default function TannaTimeline({next}:{next:()=>void}) {
  const [selected,setSelected]=useState<{item:Memory;index:number}|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const line=useRef<HTMLOListElement>(null)
  const ending=useRef<HTMLDivElement>(null)
  const items=tannaTimeline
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
  useEffect(()=>{
    const home=ending.current?.querySelector('.tanna-home')
    if(!home||typeof IntersectionObserver==='undefined'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    home.classList.add('tanna-home-waiting')
    const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){home.classList.remove('tanna-home-waiting');home.classList.add('tanna-home-revealed');observer.disconnect()}},{threshold:.15})
    observer.observe(home)
    return()=>{observer.disconnect();home.classList.remove('tanna-home-waiting','tanna-home-revealed')}
  },[])
  return <section className="scene keepsake-timeline salome-timeline tanna-timeline" aria-labelledby="scene-heading">
    <h1 id="scene-heading" tabIndex={-1}>{tannaTimelineTitle}</h1><p className="timeline-intro">{tannaTimelineIntro}</p>
    
    <ol ref={line} className="friendship-thread">{items.map(item=>{const size=tannaTimelineDimensions[item.id];return size&&item.image?<li key={item.id}>
      <span className="milestone-year">{item.date}</span>
      <div className="milestone-card"><h2>{item.title}</h2>
        <button className="milestone-photo salome-timeline-photo" style={{width:`min(100%, ${Math.round(365*size.width/size.height)}px)`}} aria-label={`Open photo: ${item.title}`} onClick={e=>{trigger.current=e.currentTarget;setSelected({item,index:0})}}>
          <img src={media(item.image)} width={size.width} height={size.height} alt={item.alt||item.title} loading={item.date==='01'?'eager':'lazy'} decoding="async"/>
        </button>
        <p>{item.caption}</p>
      </div>
    </li>:null})}</ol>
    <div className="tanna-timeline-ending" ref={ending}>{tannaTimelineClosing.map((text,i)=><p className="timeline-outro" key={i}>{text}</p>)}<p className="timeline-outro">{tannaTimelineSignoff}</p><p className="tanna-home">{tannaTimelineFinal}</p></div><button className="keepsake-next" onClick={next}>One last thing… →</button>
    {selected&&<MemoryGallery item={selected.item} initialIndex={selected.index} close={()=>{setSelected(null);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}}/>}
  </section>
}
