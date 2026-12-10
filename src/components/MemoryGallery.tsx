import { useEffect, useRef, useState } from 'react'
import type { Memory, MemoryPhoto } from '../data/types'
import { photosFor } from '../data/memories'
import { media } from '../data/bridesmaids'
export function MemoryPicture({photo,title,large=false}:{photo?:MemoryPhoto;title:string;large?:boolean}) {
  const [failed,setFailed]=useState(false)
  return photo?.image&&!failed?<img className={`memory-photo${large?' gallery-full-photo':''}`} src={media(photo.image)} alt={photo.alt||photo.caption||title} loading="lazy" onError={()=>setFailed(true)}/>:<div className={`photo-placeholder${large?' gallery-full-photo':''}`}><span aria-hidden="true">♡</span><small>Photograph pending</small></div>
}
export default function MemoryGallery({item,initialIndex=0,close,voice}:{item:Memory;initialIndex?:number;close:()=>void;voice?:(playing:boolean)=>void}) {
  const dialog=useRef<HTMLDialogElement>(null)
  const touch=useRef<{x:number;y:number}|null>(null)
  const photos=photosFor(item)
  const [index,setIndex]=useState(initialIndex)
  useEffect(()=>{const d=dialog.current;d?.showModal();return()=>{d?.close();voice?.(false)}},[voice])
  const move=(step:number)=>setIndex(i=>Math.max(0,Math.min(photos.length-1,i+step)))
  const photo=photos[index]
  return <dialog ref={dialog} className="memory-dialog keepsake-memory-dialog" aria-label={item.title} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close()}} onKeyDown={e=>{if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)}}><div className="dialog-paper">
    <button autoFocus className="dialog-close" aria-label="Close memory" onClick={close}>×</button>
    <h2>{item.title}</h2>{item.date&&<small>{item.date}</small>}
    {!!photos.length&&<><div className="gallery-photo-stage" onTouchStart={e=>{touch.current={x:e.touches[0].clientX,y:e.touches[0].clientY}}} onTouchEnd={e=>{const t=touch.current;touch.current=null;if(!t)return;const dx=e.changedTouches[0].clientX-t.x,dy=e.changedTouches[0].clientY-t.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)move(dx<0?1:-1)}}><MemoryPicture key={index} photo={photo} title={item.title} large/></div>{photos.length>1&&<div className="gallery-controls"><button disabled={index===0} onClick={()=>move(-1)} aria-label="Previous photo">←</button><span aria-live="polite">{index+1} / {photos.length}</span><button disabled={index===photos.length-1} onClick={()=>move(1)} aria-label="Next photo">→</button></div>}{photo?.caption&&<p className="gallery-caption">{photo.caption}</p>}</>}
    <p>{item.caption}</p>{item.audio&&<><audio controls preload="none" src={media(item.audio)} onPlay={()=>voice?.(true)} onPause={()=>voice?.(false)} onEnded={()=>voice?.(false)}/>{item.transcript&&<p className="transcript">{item.transcript}</p>}</>}
  </div></dialog>
}
