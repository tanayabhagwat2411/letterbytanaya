import type { Memory, MemoryPhoto, Recipient } from './types'
const sample = (count: number): MemoryPhoto[] => Array.from({length:count},()=>({}))
export const archivePlaceholders: Memory[] = [
  {id:'archive-1',title:'A questionable life choice',caption:'[Memory caption pending]',photos:sample(3)},
  {id:'archive-2',title:'Another little adventure',caption:'[Memory caption pending]',photos:sample(2)},
  {id:'archive-3',title:'The evidence',caption:'[Memory caption pending]',photos:sample(1)},
]
export const wholesomePlaceholders: Memory[] = [
  {id:'wholesome-1',title:'A little moment to treasure',caption:'[Memory caption pending]',photos:sample(2)},
  {id:'wholesome-2',title:'One of the good days',caption:'[Memory caption pending]',photos:sample(1)},
  {id:'wholesome-3',title:'A memory close to my heart',caption:'[Memory caption pending]',photos:sample(3)},
]
export const timelinePlaceholders: Memory[] = [
  {id:'start',date:'20XX',title:'Where it all began…',caption:'[How you met]',photos:sample(2)},
  {id:'middle',date:'20XX',title:'Somewhere along the way…',caption:'[A written memory]'},
  {id:'milestone',date:'20XX',title:'Through the seasons…',caption:'[A special milestone]',photos:sample(3)},
  {id:'now',date:'2026',title:'And here we are…',caption:'[Engagement or wedding journey memory]',photos:sample(1)},
]
export function photosFor(item:Memory):MemoryPhoto[] {
  return item.photos?.length ? item.photos : item.image ? [{image:item.image,alt:item.alt}] : []
}
export function scrapbookMemories(recipient:Recipient,category:'chaotic'|'wholesome'):Memory[] {
  const matches=recipient.memories.filter(m=>(m.category??'chaotic')===category)
  return matches.length?matches:category==='chaotic'?archivePlaceholders:wholesomePlaceholders
}
