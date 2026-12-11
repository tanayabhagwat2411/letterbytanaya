import type { Recipient } from './types'
import { photosFor, scrapbookMemories } from './memories'
import { salomePages } from './salomeScene7'
import { saviaPages } from './saviaScene7'

// Use the same approved photographs as the first full scrapbook page.
export function archivePreviewPhotos(recipient:Recipient) {
  if(recipient.slug==='savia')return saviaPages[0].photos.slice(0,3).map((photo,i)=>({id:`savia-preview-${i}`,image:photo.image}))
  if(recipient.slug==='short')return salomePages[0].photos.slice(0,3).map((photo,i)=>({id:`salome-preview-${i}`,image:photo.image}))
  return scrapbookMemories(recipient,'chaotic').slice(0,3).map(item=>({id:item.id,image:photosFor(item)[0]?.image}))
}
