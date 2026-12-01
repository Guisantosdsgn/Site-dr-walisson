import React, { useState } from 'react';
import { BotanicalMark } from './BotanicalLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Espaço de Acolhimento',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1F353D] via-[#182B32] to-[#122127] text-[#F3F1ED] p-8 text-center ${className}`}
      >
        <BotanicalMark className="w-10 h-10 mb-3 opacity-80 text-[#B4C0C4]" />
        {fallbackTitle ? (
          <p className="font-editorial text-xl text-[#F3F1ED]">{fallbackTitle}</p>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
