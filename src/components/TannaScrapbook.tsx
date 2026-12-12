import type { CSSProperties } from 'react'
import { useRef, useState } from 'react'
import type { Memory } from '../data/types'
import MemoryGallery, { MemoryPicture } from './MemoryGallery'
import { tannaPages } from '../data/tannaScene7'
import TannaEnvelopes from './TannaEnvelopes'
import '../styles/savia-scene7.css'
export default function TannaScrapbook({next,voice}:{next:()=>void;voice:(playing:boolean)=>void}) {
  const [page,setPage]=useState(0)
  const titles=[tannaPages[0].title,tannaPages[1].title,'Six Little Pockets of Us']
  const personalPage=page<2?tannaPages[page]:null
  const swipeAt=useRef(0)
  const [selected,setSelected]=useState<Memory|null>(null)
  const trigger=useRef<HTMLButtonElement|null>(null)
  const touch=useRef<{x:number;y:number}|null>(null)
  const heading=useRef<HTMLHeadingElement>(null)
  const change=(target:number)=>{const p=Math.max(0,Math.min(2,target));if(p===page)return;setPage(p);requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});window.scrollTo(0,0)})}
  return <section className="scene stationery scrapbook archive-arrival" aria-labelledby="scene-heading">
    <div className={`archive-page scrapbook-pages salome-sheet salome-sheet-${page} savia-sheet`} onClickCapture={e=>{if(performance.now()-swipeAt.current<350){e.preventDefault();e.stopPropagation()}}} onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const t=touch.current;touch.current=null;if(!t)return;const dx=e.changedTouches[0].clientX-t.x,dy=e.changedTouches[0].clientY-t.y;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){swipeAt.current=performance.now();change(page+(dx<0?1:-1))}}}>
      <h1 id="scene-heading" ref={heading} tabIndex={-1}>{titles[page]}</h1>
      {personalPage&&<p className="salome-subheading">{personalPage.intro}</p>}{page===2&&<p className="salome-subheading">Six little notes, just for you, Tanna. ♡</p>}
      <div key={page} className="scrapbook-page-content">
      {personalPage?<><div className="salome-photo-grid">{personalPage.photos.map((photo,i)=>{const item:Memory={id:`tanna-${page}-${i}`,title:photo.title??photo.caption,caption:photo.title?photo.caption:'',photos:[{image:photo.image,alt:photo.caption}]};return <button key={item.id} className="salome-polaroid" style={{'--tilt':`${i%2===0?-2:2}deg`,animationDelay:`${i*180}ms`} as CSSProperties} onClick={e=>{trigger.current=e.currentTarget;setSelected(item)}}><span className="salome-photo-tape" aria-hidden="true"/><MemoryPicture photo={item.photos![0]} title={photo.caption}/>{photo.title&&<span className="savia-photo-title">{photo.title}</span>}<span>{photo.caption}</span></button>})}</div><div className="salome-closing" style={{animationDelay:'1100ms'}}>{personalPage.closing.map((text,i)=><p key={i}>{text}</p>)}</div></>:<><TannaEnvelopes/><p className="salome-subheading">Love always, Tanaya ♡</p></>}
      </div>
      <nav className="scrapbook-page-nav" aria-label="Scrapbook pages"><button aria-label="Previous scrapbook page" disabled={page===0} onClick={()=>change(page-1)}>←</button><div className="scrapbook-dots">{titles.map((title,i)=><button key={title} aria-label={`Page ${i+1}: ${title}`} aria-current={i===page?'page':undefined} onClick={()=>change(i)}><span/></button>)}</div><button aria-label="Next scrapbook page" disabled={page===2} onClick={()=>change(page+1)}>→</button></nav><span className="scrapbook-page-number">{page+1} / 3</span>
    </div>
    {page===2&&<button className="keepsake-next" onClick={next}>Look how far we’ve come ♡</button>}
    {selected&&<MemoryGallery item={selected} voice={voice} close={()=>{setSelected(null);voice(false);requestAnimationFrame(()=>trigger.current?.focus({preventScroll:true}))}}/>}
  </section>
}
