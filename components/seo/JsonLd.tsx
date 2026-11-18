/**
 * Brief §10 — JSON-LD only from static data, with `<` escaped so a string can
 * never close the script tag. Server component: zero client JS.
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
