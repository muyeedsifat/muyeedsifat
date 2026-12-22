'use client';

export function WhatsAppActionButton({
  className = '',
  style,
  label = 'WhatsApp',
  message = 'Hi Muyeed, I would like to discuss a digital marketing project.',
  children
}: {
  className?: string;
  style?: React.CSSProperties;
  label?: string;
  message?: string;
  children?: React.ReactNode;
}) {
  const handleClick = () => {
    const url = `https://wa.me/8801576624428?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={className}
      style={{ border: 'none', cursor: 'pointer', ...style }}
      aria-label={label}
      title="Chat directly on WhatsApp"
    >
      {children || label}
    </button>
  );
}
