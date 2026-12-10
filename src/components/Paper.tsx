import { useAdvance } from '../hooks/useExperience'
import { media } from '../data/bridesmaids'

export default function Paper({next,reduced}:{next:()=>void;reduced:boolean}) {
  useAdvance(next,reduced?3000:7900)
  const frame = `url("${media('media/shared/letter-frame.webp')}")`
  return <div className={`letter-extraction${reduced?' extraction-reduced':''}`}>
    <div className="paper-unfold-stage" aria-hidden="true">
      <div className="paper-focus">
        <div className="paper-unfold-sheet">
          {['top','middle','bottom'].map(part=><div key={part} className={`paper-panel paper-panel-${part}`} style={{backgroundImage:frame}}/>)}
        </div>
      </div>
    </div>
    <div className="paper-interlude" role="status"><span className="interlude-heart" aria-hidden="true">♡</span><p>Some things are<br/>better written<br/>than said.</p><span className="interlude-xx">xx</span></div>
  </div>
}
