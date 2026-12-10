import { useEffect, useMemo, useState, useRef } from 'react'
import type { Recipient } from '../data/types'
import { media } from '../data/bridesmaids'

type Token = { text: string; paragraphIndex: number; isParagraphStart: boolean }

function tokenise(paragraphs: string[]): Token[] {
  const tokens: Token[] = []
  paragraphs.forEach((paragraph, paragraphIndex) => {
    const words = paragraph.split(/\s+/).filter(Boolean)
    words.forEach((text, wordIndex) => {
      tokens.push({ text, paragraphIndex, isParagraphStart: wordIndex === 0 })
    })
  })
  return tokens
}

function lineClass(paragraph: string) {
  if (paragraph === 'Will you be my Bridesmaid?') return 'letter-paragraph letter-proposal-line'
  if (paragraph === 'So...') return 'letter-paragraph letter-bridge-line'
  if (paragraph === 'There has never been competition.' || paragraph === 'Never comparison.' || paragraph === 'Never jealousy.' || paragraph === 'There was never any bias.' || paragraph === 'Just the real deal.' || paragraph === 'You’ve always been my mirror.' || paragraph === 'I don’t have a sister.' || paragraph === 'But if life had given me one, it would’ve been you.') return 'letter-paragraph letter-centered-line'
  if (paragraph === 'That’s why you’ll always be my Echo.' || paragraph === 'So instead, I get to call you my Soul Sister.') return 'letter-paragraph letter-highlight-line'
  if (paragraph.startsWith('(Urging you to remember')) return 'letter-paragraph letter-aside-line'
  return 'letter-paragraph'
}

export default function Letter({ recipient, revealed, reduced, reveal, next }: { recipient: Recipient; revealed: boolean; reduced: boolean; reveal: () => void; next: () => void }) {
  const original = useRef<HTMLDialogElement>(null)
  const paragraphs = useMemo(() => recipient.letter.length ? recipient.letter : ['[Tanaya’s personal letter will be placed here.]', '[Additional paragraphs will appear here exactly as provided, without altering her words.]'], [recipient.letter])
  const tokens = useMemo(() => tokenise(paragraphs), [paragraphs])
  const totalWords = tokens.length
  const [visibleWords, setVisibleWords] = useState(reduced || revealed ? totalWords : 0)

  useEffect(() => {
    if (reduced || revealed) return

    let cancelled = false
    let timeout = 0
    let current = 0

    const step = () => {
      if (cancelled) return
      current += 1
      setVisibleWords(current)

      if (current >= totalWords) {
        timeout = window.setTimeout(() => {
          if (!cancelled) reveal()
        }, 900)
        return
      }

      const previous = tokens[current - 1]?.text ?? ''
      let delay = 34 + Math.random() * 26
      if (/[,:;)]$/.test(previous)) delay += 90
      if (/[.!?]$/.test(previous)) delay += 185
      if (/\.\.\.$/.test(previous)) delay += 220
      if (tokens[current]?.isParagraphStart) delay += 180
      timeout = window.setTimeout(step, delay)
    }

    timeout = window.setTimeout(step, 450)
    return () => {
      cancelled = true
      window.clearTimeout(timeout)
    }
  }, [reduced, revealed, reveal, tokens, totalWords])

  const visibleParagraphs = useMemo(() => {
    const visibleTokens = tokens.slice(0, visibleWords)
    return paragraphs.map((_, index) => visibleTokens
      .filter(token => token.paragraphIndex === index)
      .map(token => token.text)
      .join(' '))
  }, [paragraphs, tokens, visibleWords])

  const greeting = recipient.greeting || `Dear ${recipient.name},`
  const fullImage = recipient.letterImage ? media(recipient.letterImage) : null

  return (
    <section className="scene stationery reading-scene keepsake-letter-scene" aria-labelledby="scene-heading">
      <p className="eyebrow">CHAPTER I · THE LETTER</p>
      <article className={`letter-paper keepsake-letter-paper ${revealed || reduced ? 'full-letter-mode' : 'writing-letter-mode'}`}>
        <div className="letter-header keepsake-letter-header">
          <span>LETTER BY TANAYA</span>
          <span>♡</span>
        </div>

        {/* Keep the same reading surface mounted throughout writing and reveal.
            Never change scrollTop: the reader is always in control. */}
        <div className="letter-scroll-region" tabIndex={0} aria-label="Personal letter, scroll to read">
          <h1 id="scene-heading" tabIndex={-1} className="keepsake-letter-greeting">{greeting}</h1>
          {paragraphs.map((paragraph, index) => {
            const text = revealed || reduced ? paragraph : visibleParagraphs[index]
            return text ? <p key={index} className={lineClass(paragraph)}>{text}</p> : null
          })}
          {(revealed || reduced || visibleWords >= totalWords) && <p className="signature keepsake-signature">{recipient.signature}</p>}
        </div>
      </article>

      {!revealed && !reduced && (
        <button className="text-button" onClick={reveal}>Reveal full letter</button>
      )}
      {(revealed || reduced) && fullImage && <button className="text-button original-letter-link" onClick={()=>original.current?.showModal()}>View original letter artwork</button>}
      {fullImage && <dialog ref={original} className="original-letter-dialog" aria-label="Original letter artwork"><div className="original-letter-toolbar"><button autoFocus onClick={()=>original.current?.close()}>← Back to letter</button></div><img src={fullImage} alt={`Original letter to ${recipient.name}`} /></dialog>}
      <button className="primary quiet-continue" onClick={next}>Continue <span aria-hidden="true">→</span></button>
    </section>
  )
}
