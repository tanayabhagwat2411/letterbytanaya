import { useEffect, useRef, useState } from 'react'

export default function LoveEnvelopes({notes}:{notes:string[]}) {
  const [opened,setOpened]=useState<number|null>(null)
  const timer=useRef<number|null>(null)
  useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current)},[])
  const toggle=(index:number)=>{
    const wasClosing=timer.current!==null
    if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null}
    if(opened===index){setOpened(null);return}
    if(opened!==null||wasClosing){
      setOpened(null)
      timer.current=window.setTimeout(()=>{timer.current=null;setOpened(index)},window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:650)
    }else setOpened(index)
  }
  return <div className="love-envelope-grid">{notes.map((note,i)=>{
    const open=opened===i
    const label=i===notes.length-1?'One last little note':'A little note for you'
    return <button type="button" key={i} className={`love-envelope${open?' is-open':''}`} aria-expanded={open} aria-label={open?`Close note ${i+1}: ${note}`:`Open note ${i+1}: ${label}`} onClick={()=>toggle(i)}>
      <span className="love-envelope-note-space" aria-hidden={!open}><span className="love-envelope-note-clip"><span className="love-envelope-note"><span className="love-note-heart" aria-hidden="true">♡</span><span>{note}</span><span className="love-note-sign" aria-hidden="true">xx</span></span></span></span>
      <span className="love-envelope-body" aria-hidden="true">
        <span className="love-envelope-back"/>
        <span className="love-envelope-flap"/>
        <svg className="love-envelope-front" viewBox="0 0 260 148" preserveAspectRatio="none"><path d="M1 1L130 89L259 1V143Q259 147 255 147H5Q1 147 1 143Z" fill="#a9cbc9" stroke="#82a9a6"/><path d="M2 145L130 61L258 145" fill="#d8e8df" stroke="#95b8b4"/></svg>
        <span className="love-envelope-seal">♡</span>
      </span>
      <span className="love-envelope-label">{open?'Tap to tuck it away':label}</span>
    </button>
  })}</div>
}
