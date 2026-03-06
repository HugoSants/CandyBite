import type { HTMLAttributes } from 'react'

export type TagPillProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: 'neutral' | 'primary' | 'secondary'
}

const tones: Record<NonNullable<TagPillProps['tone']>, string> = {
  neutral:
    'bg-black/5 text-text dark:bg-white/10 dark:text-white/90 border-black/10 dark:border-white/10',
  primary: 'bg-primary/10 text-primary border-primary/20',
  secondary: 'bg-secondary/10 text-secondary border-secondary/20',
}

export function TagPill({ className, tone = 'neutral', ...props }: TagPillProps) {
  return (
    <span
      {...props}
      className={[
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium',
        tones[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  )
}
