import { useEffect, useRef, useState } from 'react'
import { media } from '../data/bridesmaids'
export default function AudioControls({path,voicePlaying}:{path?:string;voicePlaying:boolean}) {
  const audio=useRef<HTMLAudioElement>(null)
  const [enabled,setEnabled]=useState(false)
  const [error,setError]=useState(false)
  useEffect(()=>{const a=audio.current;if(!a)return;const sync=()=>{if(document.hidden||voicePlaying||!enabled)a.pause();else void a.play().catch(()=>{setEnabled(false);setError(true)})};sync();document.addEventListener('visibilitychange',sync);return()=>{document.removeEventListener('visibilitychange',sync);a.pause()}},[enabled,voicePlaying,path])
  async function toggle(){const a=audio.current;if(!a)return;if(enabled){a.pause();setEnabled(false)}else{try{await a.play();setEnabled(true);setError(false)}catch{setError(true)}}}
  if(!path)return null
  return <><audio ref={audio} src={media(path)} loop preload="none"/><button className="utility" onClick={()=>void toggle()} aria-pressed={enabled} aria-label={enabled?'Mute music':'Play music'}>{error?'♪ Retry sound':enabled?'♪ Sound on':'♪ Sound off'}</button></>
}
