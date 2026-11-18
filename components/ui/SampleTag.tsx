import { cn } from '@/lib/utils'

/**
 * Brief §5 — placeholder data carries a *visible* "Sample" tag, so nobody
 * mistakes a placeholder for a confirmed number. Every use should sit beside a
 * `// TODO: REAL DATA` comment in the data file it draws from.
 */
export default function SampleTag({
  className,
  label = 'Sample',
  title = 'Placeholder — not confirmed business data. Replaced before launch.',
}: {
  className?: string
  label?: string
  title?: string
}) {
  return (
    <span
      title={title}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-hairline bg-tint-butter px-2 py-0.5 text-[10px] font-semibold tracking-wide text-soil uppercase',
        className
      )}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-marigold" />
      {label}
    </span>
  )
}

/**
 * The same marker for development only — it disappears from production builds.
 * Use it for copy that is still waiting on legal review (brief §10).
 */
export function LegalReviewTag({ className }: { className?: string }) {
  if (process.env.NODE_ENV === 'production') return null
  return (
    <SampleTag
      label="Legal review"
      title="Awaiting legal sign-off before launch (brief §10)."
      className={cn('bg-tint-peach', className)}
    />
  )
}
