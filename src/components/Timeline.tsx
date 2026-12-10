import { useEffect, useRef, useState } from 'react'
import type { Memory, Recipient } from '../data/types'
import { media } from '../data/bridesmaids'
import { salomeTimeline, salomeTimelineClosing, salomeTimelineDimensions } from '../data/salomeTimeline'
import '../styles/salome-scene8.css'
import { photosFor, timelinePlaceholders } from '../data/memories'
import MemoryGallery, { MemoryPicture } from './MemoryGallery'
export default function Timeline({recipient,next}:{recipient:Recipient;next:()=>void}) {
  const [selected,setSelected]=useState<{item:Memory;index:number}|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const line=useRef<HTMLOListElement>(null)
  const isSalome=recipient.slug==='short'
  const items=isSalome?salomeTimeline:recipient.timeline?.length?recipient.timeline:timelinePlaceholders
  useEffect(()=>{const node=line.current;if(!node)return;let frame=0;const draw=()=>{const r=node.getBoundingClientRect();node.style.setProperty('--thread-progress',`${Math.max(0,Math.min(100,(window.innerHeight*.72-r.top)/Math.max(r.height,1)*100))}%`)};const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(draw)};draw();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}},[])
  useEffect(()=>{
    const node=line.current
    if(!isSalome||!node||typeof IntersectionObserver==='undefined')return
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
  },[isSalome])
  return <section className={`scene keepsake-timeline${isSalome?' salome-timeline':''}`} aria-labelledby="scene-heading">
    <p className="timeline-intro">And somewhere between all that madness, look how far we’ve come...</p><h1 id="scene-heading" tabIndex={-1}>Look at us now ♡</h1>
    {isSalome&&<p className="salome-timeline-subtitle">Salome &amp; Tanaya</p>}
    <ol ref={line} className="friendship-thread">{items.map(item=>{const photos=photosFor(item);const size=salomeTimelineDimensions[item.id];return isSalome&&size&&item.image?<li key={item.id}>
      <span className="milestone-year">{item.date}</span>
      <div className="milestone-card"><h2>{item.title}</h2>
        <button className="milestone-photo salome-timeline-photo" style={{width:`min(100%, ${Math.round(365*size.width/size.height)}px)`}} aria-label={`Open photo: ${item.title}`} onClick={e=>{trigger.current=e.currentTarget;setSelected({item,index:0})}}>
          <img src={media(item.image)} width={size.width} height={size.height} alt={item.alt||item.title} loading={item.date==='01'?'eager':'lazy'} decoding="async"/>
        </button>
        <p>{item.caption}</p>
      </div>
    </li>:<li key={item.id}><span className="milestone-year">{item.date||'A little memory'}</span><div className="milestone-card"><h2>{item.title}</h2><p>{item.caption}</p>{!!photos.length&&<div className="milestone-photos">{photos.map((photo,index)=><button key={index} className="milestone-photo" aria-label={`Open photo ${index+1} of ${photos.length}: ${item.title}`} onClick={e=>{trigger.current=e.currentTarget;setSelected({item,index})}}><MemoryPicture photo={photo} title={item.title}/>{photo.caption&&<span>{photo.caption}</span>}</button>)}</div>}</div></li>})}</ol>
    <p className="timeline-outro">{isSalome?salomeTimelineClosing:"And we’re nowhere near done... ♡"}</p><button className="keepsake-next" onClick={next}>One last thing… →</button>
    {selected&&<MemoryGallery item={selected.item} initialIndex={selected.index} close={()=>{setSelected(null);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}}/>}
  </section>
}
