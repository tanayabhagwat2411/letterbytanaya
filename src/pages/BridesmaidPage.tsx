import { useCallback, useEffect, useState } from 'react'
import type { Recipient } from '../data/types'
import { useExperience, useReducedMotion } from '../hooks/useExperience'
import Intro from '../components/Intro'
import Envelope from '../components/Envelope'
import Letter from '../components/Letter'
import LetterTransition from '../components/LetterTransition'
import Scrapbook from '../components/Scrapbook'
import Timeline from '../components/Timeline'
import SaviaScrapbook from '../components/SaviaScrapbook'
import SaviaTimeline from '../components/SaviaTimeline'
import JazzaScrapbook from '../components/JazzaScrapbook'
import JazzaTimeline from '../components/JazzaTimeline'
import Proposal from '../components/Proposal'
import TannaLetter from '../components/TannaLetter'
import TannaScrapbook from '../components/TannaScrapbook'
import TannaTimeline from '../components/TannaTimeline'
import TannaProposal from '../components/TannaProposal'
import AudioControls from '../components/AudioControls'
export default function BridesmaidPage({recipient}:{recipient:Recipient}) {
  const LetterScene=recipient.slug==='tanna'?TannaLetter:Letter
  const ProposalScene=recipient.slug==='tanna'?TannaProposal:Proposal
  const [state,dispatch]=useExperience()
  const reduced=useReducedMotion()
  const [voicePlaying,setVoicePlaying]=useState(false)
  const [skipProposal,setSkipProposal]=useState(false)
  const [openingBook,setOpeningBook]=useState(false)
  const [introBridge,setIntroBridge]=useState(false)
  const [envelopeRevision,setEnvelopeRevision]=useState(0)
  const next=useCallback(()=>{setOpeningBook(false);dispatch({type:'NEXT'})},[dispatch])
  const begin=useCallback(()=>{if(!reduced)setIntroBridge(true);next()},[next,reduced])
  useEffect(()=>{if(!introBridge)return;const timer=window.setTimeout(()=>setIntroBridge(false),760);return()=>window.clearTimeout(timer)},[introBridge])
  const reveal=useCallback(()=>dispatch({type:'REVEAL_ALL'}),[dispatch])
  const voice=useCallback((playing:boolean)=>setVoicePlaying(playing),[])
  const {scene,opening,revealed,accepted}=state
  useEffect(()=>{document.title=`For ${recipient.name} ♡ | Letter by Tanaya`},[recipient.name])
  useEffect(()=>{window.scrollTo(0,0);const id=requestAnimationFrame(()=>document.getElementById('scene-heading')?.focus({preventScroll:true}));return()=>cancelAnimationFrame(id)},[scene,accepted])
  const openBook=()=>setOpeningBook(true)
  const navigation=<nav className="scene-navigation" aria-label="Scene navigation"><button disabled={scene===1} onClick={()=>{setIntroBridge(false);setOpeningBook(false);if(scene===3)setEnvelopeRevision(v=>v+1);dispatch({type:'BACK'})}}>← Back</button><button disabled={scene===9||openingBook} onClick={()=>{if(scene===1)begin();else if(scene===6)openBook();else dispatch({type:'SKIP'})}}>Next →</button></nav>
  if(scene===1)return <div className="experience opening-experience"><main><Intro slug={recipient.slug} next={begin} reduced={reduced}/></main>{navigation}</div>
  const envelopeScene=scene===2||scene===3||scene===4
  return <><div className={`experience light${envelopeScene?' keepsake-envelope-experience':''}${introBridge?' opening-arrival':''}`}>{!envelopeScene&&<header className="topbar"><span className="wordmark">LETTER <i>by</i> TANAYA</span><AudioControls path={recipient.audio} voicePlaying={voicePlaying}/></header>}<main>{envelopeScene&&<Envelope key={envelopeRevision} slug={recipient.slug} ready={scene>=3} opening={opening} extracting={scene===4} reduced={reduced} next={next} open={()=>dispatch({type:'OPEN_SEAL'})}/>}{scene===5&&<LetterScene recipient={recipient} revealed={revealed} reduced={reduced} reveal={reveal} next={()=>dispatch({type:'CONTINUE_LETTER'})}/>}{scene===6&&<LetterTransition next={next} reduced={reduced} recipient={recipient} openingBook={openingBook} onOpen={openBook}/>}{scene===7&&(recipient.slug==='savia'?<SaviaScrapbook next={next} voice={voice}/>:recipient.slug==='jazza'?<JazzaScrapbook next={next} voice={voice}/>:recipient.slug==='tanna'?<TannaScrapbook next={next} voice={voice}/>:<Scrapbook recipient={recipient} next={next} voice={voice}/>)}{scene===8&&(recipient.slug==='savia'?<SaviaTimeline next={next}/>:recipient.slug==='jazza'?<JazzaTimeline next={next}/>:recipient.slug==='tanna'?<TannaTimeline next={next}/>:<Timeline recipient={recipient} next={next}/>)}{scene===9&&<ProposalScene recipient={recipient} accepted={accepted} reduced={reduced} skip={skipProposal} accept={()=>dispatch({type:'ACCEPT'})} replay={()=>{setSkipProposal(false);dispatch({type:'REPLAY'})}}/>}</main>{navigation}{scene>=7&&<footer className="bottom-bar"><div className="progress" aria-label={`Scene ${scene} of 9`}>{Array.from({length:9},(_,i)=><span key={i} className={i<scene?'complete':''}/>)}</div>{recipient.preview&&<p className="preview-label">DESIGN PREVIEW · PERSONAL CONTENT PENDING</p>}</footer>}</div>{introBridge&&<div className="opening-bridge" aria-hidden="true"><Intro slug={recipient.slug} next={next} reduced={reduced} departing/></div>}</>
}
