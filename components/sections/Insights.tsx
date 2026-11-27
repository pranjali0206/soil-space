import SampleTag from '@/components/ui/SampleTag'
import InsightsPanels from './InsightsPanels'
import { getCityInsights, insightCities, insightsSection } from '@/data/insights'

/**
 * Brief §7.15 — Earth Insights. City tabs; price trend, circle vs market rate,
 * registered deals and growth drivers, each with its source and date; charts
 * draw on scroll. The heading is server HTML; the tabs and the active city's
 * cards are a small client island (hand-drawn SVG, no chart library).
 */
export default function Insights() {
  const data = Object.fromEntries(insightCities.map((c) => [c, getCityInsights(c)]))
  return (
    <section id="insights" aria-labelledby="insights-title" className="es-ivory-band py-[72px] md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="max-w-2xl" data-reveal>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-[12px] font-semibold tracking-[0.14em] text-olive uppercase">{insightsSection.eyebrow}</p>
            <SampleTag label={insightsSection.sampleLabel} />
          </div>
          <h2 id="insights-title" className="es-sparkle font-heading mt-4 text-[32px] leading-[1.08] font-bold text-brown md:text-[52px]">
            {insightsSection.title}
          </h2>
          <p className="mt-4 text-base text-ink-muted md:text-lg">{insightsSection.paragraph}</p>
        </div>
        <InsightsPanels cities={insightCities} data={data} />
      </div>
    </section>
  )
}
