import { useEffect, useState } from 'react';

const WHITE_PILLS = [
  'Pitch us an idea',
  'Come work here',
  'Send a brief hello',
  'See how we operate',
];

const EMAIL = 'hello@mainframe.co';

function CopyIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" />
      <rect x="1.5" y="1.5" width="7" height="7" rx="1.2" stroke="currentColor" />
    </svg>
  );
}

export default function ActionPills() {
  const [visible, setVisible] = useState(false);

  // Pills fade + slide in 400ms after load, independent of the typewriter.
  useEffect(() => {
    const id = setTimeout(() => setVisible(true), 400);
    return () => clearTimeout(id);
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL).catch(() => {
      /* clipboard may be unavailable; ignore */
    });
  };

  return (
    <div
      className="flex flex-wrap gap-y-1"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(8px)',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
      }}
    >
      {WHITE_PILLS.map((label) => (
        <button
          key={label}
          type="button"
          className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
        >
          {label}
        </button>
      ))}

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap gap-2 sm:gap-3 hover:bg-white hover:text-black transition-colors duration-200"
      >
        <span>
          Reach us:{' '}
          <span className="underline underline-offset-1">{EMAIL}</span>
        </span>
        <CopyIcon />
      </button>
    </div>
  );
}
