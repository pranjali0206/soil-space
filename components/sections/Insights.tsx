import InsightsPanels from './InsightsPanels'
import { cityInsights, insightsSection } from '@/data/insights'

/**
 * Earth Insights — "Decide with data, not guesswork."
 * Real ANAROCK figures for India's top 7 housing markets (data/insights.ts),
 * every number with its source and date. Styled in ONE colour on white, as
 * asked: the brand brown (#3B2417) for every text, line, border and fill.
 * Server heading; the city tabs and panel are a small client island.
 */
export default function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="bg-white py-[72px] text-brown md:py-32">
      <div className="mx-auto max-w-[1320px] px-4 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl" data-reveal>
            <p className="text-[12px] font-semibold tracking-[0.14em] uppercase">{insightsSection.eyebrow}</p>
            <h2 id="insights-title" className="font-heading mt-4 text-[32px] leading-[1.08] font-bold md:text-[52px]">
              {insightsSection.title}
            </h2>
            <p className="mt-4 text-base md:text-lg">{insightsSection.paragraph}</p>
          </div>
          <p className="rounded-full border border-brown px-4 py-1.5 text-[13px] font-semibold" data-reveal>
            Latest data: {insightsSection.period}
          </p>
        </div>
        <InsightsPanels cities={cityInsights} />
      </div>
    </section>
  )
}
