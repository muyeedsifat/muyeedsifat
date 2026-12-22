import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="Muyeed home">
      <svg
        className="brandMarkSvg"
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="16" fill="#1C1C1E" />
        <rect x="5" y="5" width="54" height="54" rx="12" fill="#F97316" />
        <path
          d="M17 45V19h7.6L32 31.6 39.4 19H47v26h-7.2V31.4L32 43.4l-7.8-12V45H17z"
          fill="#FAFAFA"
        />
      </svg>
      <span className="brandDivider" aria-hidden="true">|</span>
      <span className="brandWordmark">Muyeed</span>
    </Link>
  );
}
