import type { CSSProperties } from 'react'
import { useEffect, useState } from 'react'
export default function Petals(){const [visible,setVisible]=useState(true);useEffect(()=>{const id=window.setTimeout(()=>setVisible(false),2500);return()=>window.clearTimeout(id)},[]);return visible?<div className="petals" aria-hidden="true">{Array.from({length:22},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,animationDelay:`${(i%5)*65}ms`,'--drift':`${(i%2?1:-1)*(35+i*3)}px`,'--spin':`${(i%2?1:-1)*(180+i*19)}deg`} as CSSProperties}/>)}</div>:null}
