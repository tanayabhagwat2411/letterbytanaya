import { useEffect, useState } from 'react'
import type { Recipient } from '../data/types'
import ScrapbookEntrance from './ScrapbookEntrance'
import { archivePreviewPhotos } from '../data/archivePreview'
import { media } from '../data/bridesmaids'
export default function LetterTransition({next,reduced,recipient,openingBook,onOpen}:{next:()=>void;reduced:boolean;recipient:Recipient;openingBook:boolean;onOpen:()=>void}) {
  const [folding,setFolding]=useState(false)
  // Warm the browser cache while the letter folds, before the book is opened.
  useEffect(()=>{
    if(reduced)return
    const images=archivePreviewPhotos(recipient).flatMap(photo=>{
      if(!photo.image)return []
      const img=new Image();img.src=media(photo.image);return [img]
    })
    return()=>{images.length=0}
  },[recipient,reduced])
  useEffect(()=>{if(reduced)return;const id=window.setTimeout(()=>setFolding(true),2200);return()=>window.clearTimeout(id)},[reduced])
  useEffect(()=>{if(!openingBook)return;const id=window.setTimeout(next,reduced?0:3000);return()=>window.clearTimeout(id)},[openingBook,next,reduced])
  return <section className={`scene scrapbook-transition${folding||reduced?' transition-folding':''}${reduced?' transition-reduced':''}${openingBook?' book-opening':''}`} aria-labelledby="scene-heading">
    <div className="transition-message"><h1 id="scene-heading" tabIndex={-1}>Words can only tell half our story.</h1><p>Let me show you the rest ♡</p></div>
    <div className="transition-object">
      <div className="transition-letter" aria-hidden="true"><div className="transition-letter-top" style={{backgroundImage:`url('${media('media/shared/letter-frame.webp')}')`}}/><div className="transition-letter-bottom" style={{backgroundImage:`url('${media('media/shared/letter-frame.webp')}')`}}/></div>
      <div className="transition-book" aria-hidden="true"><div className="transition-pages"/><div className="transition-cover"><span className="transition-book-label">Our little<br/>scrapbook ♡</span><span className="transition-sprig">❀</span></div></div>
      {openingBook&&!reduced&&<ScrapbookEntrance recipient={recipient}/>}
      {(folding||reduced)&&!openingBook&&<button type="button" className="transition-book-hit" aria-label="Open the scrapbook" onClick={onOpen}/>}
    </div>
    {!folding&&!reduced?<span className="transition-wait" aria-hidden="true">♡</span>:<div className="transition-ending"><p>Now that I've made you cry, shall we revisit some of our questionable life choices? xx</p><button className="transition-action" onClick={onOpen} disabled={openingBook}>Go on, open it ♡</button></div>}
  </section>
}
