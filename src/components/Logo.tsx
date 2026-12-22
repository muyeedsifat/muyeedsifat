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
        <rect width="64" height="64" rx="16" fill="#F97316" />
        <path
          d="M15 46V18h8.4L32 32.2 40.6 18H49v28h-7.8V30.8L32 44.2 22.8 30.8V46H15z"
          fill="#FAFAFA"
        />
      </svg>
      <span className="brandDivider" aria-hidden="true">|</span>
      <span className="brandWordmark">Muyeed</span>
    </Link>
  );
}
