import savia from './savia'
import jazza from './jazza'
import short from './short'
import tanna from './tanna'
import type { Recipient, Slug } from './types'
export const recipients: Record<Slug, Recipient> = { savia, jazza, short, tanna }
export function resolveRecipient(hash: string): Recipient | undefined {
  const slug = hash.match(/^#\/(savia|jazza|short|tanna)\/?$/)?.[1] as Slug | undefined
  return slug ? recipients[slug] : undefined
}
export function media(path: string) { return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}` }
