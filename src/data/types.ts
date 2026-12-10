export type Slug = 'savia' | 'jazza' | 'short' | 'tanna'
export type MemoryPhoto = { image?: string; alt?: string; caption?: string }
export type Memory = { id: string; title: string; date?: string; caption: string; image?: string; alt?: string; photos?: MemoryPhoto[]; category?: 'chaotic' | 'wholesome'; audio?: string; transcript?: string }
export type Recipient = { slug: Slug; name: string; greeting: string; letter: string[]; signature: string; memories: Memory[]; timeline?: Memory[]; reminders: string[]; proposal: string; thankYou: string; audio?: string; letterImage?: string; preview: boolean }
