/**
 * Reading-progress line. A CSS scroll-driven animation (animation-timeline:
 * scroll()), so it costs no JavaScript at all. Browsers without support simply
 * don't show it. Server component.
 */
export default function ScrollProgress() {
  return <div aria-hidden="true" className="es-progress" />
}
