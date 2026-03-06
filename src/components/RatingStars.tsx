export function RatingStars({ rating }: { rating: number }) {
  const full = Math.max(0, Math.min(5, Math.round(rating)))

  return (
    <div className="flex items-center gap-1" aria-label={`Avaliação ${full} de 5`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < full
        return (
          <svg
            key={i}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            className={filled ? 'text-warning' : 'text-black/20 dark:text-white/20'}
            fill={filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        )
      })}
      <span className="ml-1 text-xs text-muted">{full.toFixed(1).replace('.0', '')}</span>
    </div>
  )
}
