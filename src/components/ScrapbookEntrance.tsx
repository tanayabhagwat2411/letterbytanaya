import type { Recipient } from '../data/types'
import { media } from '../data/bridesmaids'
import { archivePreviewPhotos } from '../data/archivePreview'
export function ArchivePreview({recipient}:{recipient:Recipient}) {
  const items=archivePreviewPhotos(recipient)
  return <div className="archive-preview"><h2>Chaotic Archives</h2><div className="archive-preview-photos">{items.map((item,i)=><div className="archive-preview-photo" key={item.id}><span className="archive-preview-tape"/>{item.image?<img src={media(item.image)} alt="" loading="eager"/>:<div className="archive-preview-placeholder">♡</div>}<span>{i===0?'01':i===1?'02':'03'}</span></div>)}</div><p>Some memories need no explanation xx</p></div>
}
export default function ScrapbookEntrance({recipient}:{recipient:Recipient}) {
  return <div className="book-opening-camera" aria-hidden="true"><div className="book-opening-spread"><div className="book-opening-left"><span>Our little<br/>adventures ♡</span></div><div className="book-opening-right"><ArchivePreview recipient={recipient}/></div><div className="book-opening-hinge"><div className="transition-cover book-opening-front"><span className="transition-book-label">Our little<br/>scrapbook ♡</span><span className="transition-sprig">❀</span></div><div className="book-opening-back"><span>Every picture tells<br/>a little story ♡</span></div></div></div></div>
}
