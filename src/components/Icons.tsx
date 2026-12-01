export function Arrow({
  diagonal = false,
  className = '',
}: {
  diagonal?: boolean
  className?: string
}) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? 'M4 20 20 4M7 4h13v13' : 'M2 12h20m-7-6 7 6-7 6'}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

// GitHub's original 16-unit Octicons outline.
// https://github.com/primer/octicons/blob/main/icons/mark-github-16.svg
function GitHubMark() {
  return <path fill="currentColor" stroke="none" d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
}

export function GitHubIcon() {
  return (
    <svg className="portfolio-icon" width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g transform="translate(19 21) scale(3.75)"><GitHubMark /></g>
      <path d="M66.6 17.5q1.8-3.4 2.5-6.4m5.2 10.4q2.8-3.4 6.2-5.4m-.9 11.5q3.1-1.3 6.4-1.5"
        fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  )
}
