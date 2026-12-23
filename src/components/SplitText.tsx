import type { ElementType } from 'react'

interface SplitTextProps {
  text: string
  as?: ElementType
  className?: string
  wordClassName?: string
  innerClassName?: string
  mode?: 'words' | 'chars'
  dataSplitAttr?: string
}

/**
 * Splits a heading into accessible masked words or characters.
 * Screen readers read the clean `aria-label`, while visual spans carry `aria-hidden="true"`.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  className = '',
  wordClassName = '',
  innerClassName = '',
  mode = 'words',
  dataSplitAttr = 'split-item',
}: SplitTextProps) {
  if (mode === 'chars') {
    const words = text.split(' ')
    return (
      <Tag className={className} aria-label={text}>
        {words.map((word, wIdx) => (
          <span
            key={`${word}-${wIdx}`}
            className={`inline-block whitespace-nowrap ${wordClassName}`}
            aria-hidden="true"
          >
            {Array.from(word).map((char, cIdx) => (
              <span key={`${char}-${cIdx}`} className="split-mask">
                <span
                  className={`split-inner ${innerClassName}`}
                  data-split={dataSplitAttr}
                >
                  {char}
                </span>
              </span>
            ))}
            {wIdx < words.length - 1 ? <span>&nbsp;</span> : null}
          </span>
        ))}
      </Tag>
    )
  }

  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`split-mask ${wordClassName}`}
          aria-hidden="true"
        >
          <span
            className={`split-inner ${innerClassName}`}
            data-split={dataSplitAttr}
          >
            {word}
          </span>
          {idx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  )
}
