import { useId, type ReactNode } from 'react'
import { aboutLinks, type AboutLinkId } from '../data/aboutLinks'
import { assetUrl } from '../data/projectVisuals'
import { GitHubIcon } from './Icons'

// These solid areas use the same ink as the original 480 × 480 strokes.
const solidAreas: Partial<Record<AboutLinkId, ReactNode>> = {
  games: <>
    <ellipse cx="314.5" cy="247" rx="17" ry="16.5" />
    <ellipse cx="363" cy="297.5" rx="17" ry="16.5" />
  </>,
  research: <path d="M307 161q27-4 55 1l-1 68-26-16-29 17Z" />,
  gallery: <>
    <ellipse cx="231" cy="222" rx="26" ry="25" />
    <path d="M111 334q29-44 59-77 16 32 32 52l30-28q16 26 30 49 4 7-3 8-76 6-147 2-5-1-1-6Z" />
  </>,
  email: <path d="M208 186c-17-10-45-30-51-48-7-20 2-36 18-36 14 0 24 12 31 27 11-16 16-34 33-34 19 0 24 18 16 39-8 21-30 40-47 52Z" />,
}

const sketches: Record<Exclude<AboutLinkId, 'github'>, ReactNode> = {
  games: <>
    <path d="M28 40C19 43 12 77 21 82C28 86 38 70 42 69L63 70C69 72 76 86 83 81C94 74 85 43 77 40C65 35 40 35 28 40Z" />
    <path d="M29 53L29 69M21 61L37 61M46 39C42 26 56 31 54 20M53 21C62 11 71 16 66 24C62 28 57 25 53 21" />
    <circle cx="70" cy="54" r="2.5" fill="currentColor" /><circle cx="79" cy="64" r="2.5" fill="currentColor" />
    <path d="M47 62Q53 67 59 62" />
  </>,
  cv: <>
    <path d="M26 14L64 12L81 30L79 86L22 88ZM64 12L63 31L81 30M33 49L67 47M32 58L65 57M32 68L54 67" />
    <circle cx="38" cy="31" r="5" /><path d="M30 42Q38 33 46 41M62 76L66 80L75 70" />
  </>,
  research: <>
    <path d="M67 24q6-1 12 0v13l-6-3-6 4Z" fill="currentColor" stroke="none" />
    <path d="M49 28C38 20 21 23 13 29L15 79C28 73 38 75 50 82C62 72 77 74 88 77L87 26C72 21 60 22 49 28ZM49 28L50 82M23 39L39 37M24 50L39 48M24 62L40 61M61 45L76 42M61 57L77 55M67 24L67 38L73 34L79 37L79 24" />
    <path d="M39 13L37 7M51 10L53 4M61 15L66 10" />
  </>,
  gallery: <>
    <path d="m24 67 12-18 9 13 7-8 7 18q-18 1-35-3Z" fill="currentColor" stroke="none" />
    <path d="M19 30L63 31L63 82L17 81ZM24 67L36 49L45 62L52 54L59 72M70 75L76 46L88 15L96 19L84 51L70 75ZM76 46L84 51M70 75L75 65" />
    <circle cx="48" cy="42" r="4" fill="currentColor" /><path d="M20 25L24 15L61 23M30 88L43 91" />
  </>,
  email: <>
    <path d="M13 36L87 32L88 80L16 84ZM13 36L51 60L87 32M17 80L38 59M86 78L65 57" />
    <path d="M42 20C35 7 24 20 42 31C60 18 49 8 42 20Z" fill="currentColor" />
    <path d="M67 16L71 10M78 24L85 22" />
  </>,
}

export default function PortfolioIcon({ id }: { id: AboutLinkId }) {
  const maskId = useId()
  const illustration = aboutLinks.find(item => item.id === id)?.illustration
  if (!illustration) {
    if (id === 'github') return <GitHubIcon />
    return <svg className="portfolio-icon" width="100" height="100" viewBox="0 0 100 100"
      fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" focusable="false">{sketches[id]}</svg>
  }

  return <svg className="portfolio-icon" width="100" height="100" viewBox="0 0 480 480" aria-hidden="true" focusable="false">
    <defs>
      <mask id={maskId} x="0" y="0" width="480" height="480" maskUnits="userSpaceOnUse" style={{ maskType: 'alpha' }}>
        <image href={assetUrl(illustration)} width="480" height="480" />
        {illustration === `illustrations/home-${id}-line-v1.webp` && solidAreas[id]}
      </mask>
    </defs>
    <rect width="480" height="480" fill="currentColor" mask={`url(#${maskId})`} />
  </svg>
}
