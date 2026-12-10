import type { CSSProperties } from 'react'
import { useRef, useState } from 'react'
import type { Memory, Recipient } from '../data/types'
import { photosFor, scrapbookMemories } from '../data/memories'
import MemoryGallery, { MemoryPicture } from './MemoryGallery'
import LoveEnvelopes from './LoveEnvelopes'
import { salomePages } from '../data/salomeScene7'
import SalomeEnvelopes from './SalomeEnvelopes'
import '../styles/salome-scene7.css'
const defaultTitles=['Chaotic Archives','The Little Things','Little Pockets of Love']
const footnotes=['Some memories need no explanation xx','It’s always the little things ♡','For the days you need a little reminder xx']
export default function Scrapbook({recipient,next,voice}:{recipient:Recipient;next:()=>void;voice:(playing:boolean)=>void}) {
  const [page,setPage]=useState(0)
  const isSalome=recipient.slug==='short'
  const titles=isSalome?['The Chaotic Archives','The Little Things','Little Pockets of Love']:defaultTitles
  const personalPage=isSalome&&page<2?salomePages[page]:null
  const swipeAt=useRef(0)
  const [selected,setSelected]=useState<Memory|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const touch=useRef<{x:number;y:number}|null>(null)
  const heading=useRef<HTMLHeadingElement>(null)
  const change=(target:number)=>{const p=Math.max(0,Math.min(2,target));if(p===page)return;setPage(p);requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});window.scrollTo(0,0)})}
  const items=scrapbookMemories(recipient,page===1?'wholesome':'chaotic')
  const notes=recipient.reminders.length?recipient.reminders:['[What I love about you]','[What I admire about you]','[What you should never forget]','[A little truth bomb]']
  return <section className="scene stationery scrapbook archive-arrival" aria-labelledby="scene-heading">
    <div className={`archive-page scrapbook-pages${isSalome?` salome-sheet salome-sheet-${page}`:''}`} onClickCapture={e=>{if(isSalome&&performance.now()-swipeAt.current<350){e.preventDefault();e.stopPropagation()}}} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const t=touch.current;touch.current=null;if(!t)return;const dx=e.changedTouches[0].clientX-t.x,dy=e.changedTouches[0].clientY-t.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){if(isSalome)swipeAt.current=performance.now();change(page+(dx<0?1:-1))}}}>
      <h1 id="scene-heading" ref={heading} tabIndex={-1}>{titles[page]}</h1>
      {personalPage&&<p className="salome-subheading">{personalPage.subheading}</p>}{isSalome&&page===2&&<p className="salome-subheading">Six little pieces of my heart, tucked away for you.</p>}
      <div key={page} className="scrapbook-page-content">
      {personalPage?<><div className="salome-photo-grid">{personalPage.photos.map((photo,i)=>{const item:Memory={id:`salome-${page}-${i}`,title:photo.caption,caption:'',photos:[{image:photo.image,alt:photo.caption}]};return <button key={item.id} className="salome-polaroid" style={{'--tilt':`${i%2===0?-2:2}deg`,animationDelay:`${i*180}ms`} as CSSProperties} onClick={e=>{trigger.current=e.currentTarget;setSelected(item)}}><span className="salome-photo-tape" aria-hidden="true"/><MemoryPicture photo={item.photos![0]} title={photo.caption}/><span>{photo.caption}</span></button>})}</div><div className="salome-closing" style={{animationDelay:'1100ms'}}>{personalPage.closing.map((text,i)=><p key={i}>{text}</p>)}</div></>:isSalome&&page===2?<SalomeEnvelopes/>:page<2?<div className="scrap-grid">{items.map((item,i)=>{const photos=photosFor(item);return <button key={item.id} className="polaroid" style={{'--tilt':`${[-2,2,-1][i%3]}deg`,animationDelay:`${Math.min(i*80,600)}ms`} as CSSProperties} onClick={e=>{trigger.current=e.currentTarget;setSelected(item)}}><span className="tape" aria-hidden="true"/><div className="memory-stack"><MemoryPicture photo={photos[0]} title={item.title}/>{photos.length>1&&<span className="photo-count">{photos.length} photos</span>}</div><span className="photo-title">{item.title}</span><span className="tiny">Open keepsake ↗</span></button>})}</div>:<LoveEnvelopes notes={notes}/>}
      </div>{!isSalome&&<p className="archive-page-footnote">{footnotes[page]}</p>}
      <nav className="scrapbook-page-nav" aria-label="Scrapbook pages"><button aria-label="Previous scrapbook page" disabled={page===0} onClick={()=>change(page-1)}>←</button><div className="scrapbook-dots">{titles.map((title,i)=><button key={title} aria-label={`Page ${i+1}: ${title}`} aria-current={i===page?'page':undefined} onClick={()=>change(i)}><span/></button>)}</div><button aria-label="Next scrapbook page" disabled={page===2} onClick={()=>change(page+1)}>→</button></nav><span className="scrapbook-page-number">{page+1} / 3</span>
    </div>
    {page===2&&<button className="keepsake-next" onClick={next}>Look how far we’ve come ♡</button>}
    {selected&&<MemoryGallery item={selected} voice={voice} close={()=>{setSelected(null);voice(false);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}}/>}
  </section>
}
