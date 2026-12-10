import { useEffect, useState } from 'react'
import type { Slug } from '../data/types'

const nicknames: Record<Slug, string> = { savia: 'Sav', jazza: 'Jazza', short: 'Shorty', tanna: 'Tanna' }

function Bee() {
  return <svg className="intro-bee-art" viewBox="0 0 300 110" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="bee-gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f9dc77"/><stop offset="1" stopColor="#b67b24"/></linearGradient>
      <linearGradient id="bee-wing" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fffdf4"/><stop offset="1" stopColor="#c5dad4"/></linearGradient>
    </defs>
    <path className="intro-bee-trail" d="M8 82 C36 82 52 47 75 50 C102 54 102 88 78 88 C48 88 56 32 107 34 C142 35 153 69 186 54 S221 28 252 31" stroke="#bd922d" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 6"/>
    <g className="intro-bee-flight"><g transform="translate(252 31) rotate(32)">
      <g className="bee-wings" stroke="#82724e" strokeWidth=".65"><path d="M-2 -3 C-30 -30 -36 -7 -12 3 C-6 5 -3 2 -2 -3Z" fill="url(#bee-wing)"/><path d="M2 -3 C30 -30 36 -7 12 3 C6 5 3 2 2 -3Z" fill="url(#bee-wing)"/><path d="M-5 -1 C-24 -9 -29 6 -10 8 M5 -1 C24 -9 29 6 10 8" fill="url(#bee-wing)"/><path d="M-4 -3 L-24 -15 M4 -3 L24 -15 M-5 2 L-21 4 M5 2 L21 4" opacity=".5"/></g>
      <ellipse cx="0" cy="7" rx="7" ry="13" fill="url(#bee-gold)" stroke="#594a32" strokeWidth="1.1"/><path d="M-6 2 Q0 5 6 2 M-7 9 Q0 12 7 9 M-4 16 Q0 18 4 16" stroke="#4c402e" strokeWidth="3.4"/><ellipse cy="-5" rx="6" ry="6.5" fill="#594a32"/><circle cy="-11" r="4.5" fill="#4c402e"/><path d="M-2 -14 Q-8 -22 -10 -19 M2 -14 Q8 -22 10 -19 M-5 -3 L-12 2 M5 -3 L12 2" stroke="#4c402e" strokeWidth="1.15" strokeLinecap="round"/><ellipse cx="-2" cy="-8" rx="1.5" ry="2" fill="#e5bf55" opacity=".8"/>
    </g></g>
  </svg>
}

export default function Intro({slug,next,reduced,departing=false}:{slug:Slug;next:()=>void;reduced:boolean;departing?:boolean}) {
  const [ready,setReady]=useState(reduced||departing)
  useEffect(()=>{
    if(reduced||departing)return
    const timer=window.setTimeout(()=>setReady(true),6600)
    return ()=>window.clearTimeout(timer)
  },[reduced,departing])
  const canContinue=ready||reduced||departing
  return <section className={`scene gingham-intro${departing?' intro-departing':''}${reduced?' intro-reduced':''}`} aria-labelledby={departing?undefined:'scene-heading'}>
    <div className="intro-composition">
      <Bee/>
      <h1 id={departing?undefined:'scene-heading'} tabIndex={-1} className="intro-line intro-greeting">Oh, hello you!</h1>
      <p className="intro-line intro-question">You didn’t think that was all,<br/>did you?</p>
      <p className="intro-line intro-story">There’s a little more<br className="intro-small-break"/> to our story...</p>
      <div className="intro-line intro-invitation">
        <p>Come along, {nicknames[slug]} <span aria-hidden="true">♡</span></p>
        <button type="button" className="intro-arrow" aria-label={`Continue to the envelope, ${nicknames[slug]}`} disabled={!canContinue||departing} onClick={next}>
          <svg viewBox="0 0 40 40" width="34" height="34" fill="none" aria-hidden="true"><path d="M20 6v22m-9-9 9 10 9-10" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    </div>
  </section>
}
