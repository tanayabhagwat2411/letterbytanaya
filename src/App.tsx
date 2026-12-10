import { useEffect, useState } from 'react'
import { resolveRecipient } from './data/bridesmaids'
import BridesmaidPage from './pages/BridesmaidPage'
export default function App() {
  const [hash,setHash]=useState(window.location.hash)
  useEffect(()=>{const change=()=>setHash(window.location.hash);window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
  const recipient=resolveRecipient(hash)
  useEffect(()=>{if(!recipient)document.title="Letter by Tanaya"},[recipient])
  if(recipient)return <BridesmaidPage key={recipient.slug} recipient={recipient}/>
  return <main className="scene stationery neutral"><p className="eyebrow">LETTER BY TANAYA</p><span className="proposal-heart" aria-hidden="true">♡</span><h1>A letter,<br/><em>just for you.</em></h1><p className="subtle">Open the personal link on your invitation or scan your own QR code.</p></main>
}
