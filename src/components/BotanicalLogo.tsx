import React from 'react';

interface BotanicalMarkProps {
  className?: string;
}

export const BotanicalMark: React.FC<BotanicalMarkProps> = ({ className = 'w-6 h-6' }) => {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8.5 25.5C11.5 20.5 16.5 13.5 24.5 6.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M15.5 16.5C12.2 15.8 10 13.2 10.6 9.8C13.9 10.2 16.2 12.9 15.5 16.5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 11.8C22.8 12.2 25.1 14.5 24.7 17.7C21.5 17.3 19.3 14.9 19.8 11.8Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M12.2 21.2C15.1 21.6 17.2 23.6 16.8 26.5C14 26.1 11.9 24.1 12.2 21.2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  );
};
