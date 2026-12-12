import { useState } from 'react';

interface AppIconProps {
  className?: string;
}

export function AppIcon({ className = 'h-7 w-7' }: AppIconProps) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="14"
          fill="#1f2126"
          stroke="#3b3e47"
          strokeWidth="2.5"
        />
        <path
          d="M24 23L15 32L24 41"
          stroke="#eaecf0"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M35 19L27 45"
          stroke="#4c88ff"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M40 23L49 32L40 41"
          stroke="#3574f0"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <img
      src="./assets/aistudio/icon_941f5b62.png"
      alt="Open With Code"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${className} object-contain select-none`}
    />
  );
}
