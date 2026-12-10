export default function WaxSeal({active,opening,open,initial="T"}:{active:boolean;opening:boolean;open:()=>void;initial?:string}) {
  return <button type="button" className={`wax-seal ${opening?'cracking':''}`} aria-label="Open your letter" disabled={!active || opening} onClick={open}>
    <span className="seal-face seal-face-whole"><span className="seal-ring"><span className="seal-monogram">{initial}</span></span></span>
    {opening&&<><span className="seal-face seal-face-left" aria-hidden="true"><span className="seal-ring"><span className="seal-copy">{initial}</span></span></span><span className="seal-face seal-face-right" aria-hidden="true"><span className="seal-ring"><span className="seal-copy">{initial}</span></span></span><svg aria-hidden="true" className="seal-crack" viewBox="0 0 100 100"><path d="M50 0 L43 24 55 42 43 56 57 76 49 100" fill="none" stroke="#28585d" strokeWidth="2.8" strokeLinejoin="round"/></svg></>}
  </button>
}
