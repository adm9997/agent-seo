import React, { useState, useEffect } from 'react';

interface FastImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

const FastImage: React.FC<FastImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const img = new Image();
    
    img.onload = () => {
      setIsLoaded(true);
      setError(false);
    };
    
    img.onerror = () => {
      setError(true);
      setIsLoaded(false);
    };

    img.src = src;
  }, [src]);

  const style: React.CSSProperties = {
    maxWidth: '100%',
    height: 'auto',
    ...(width && { width }),
    ...(height && { height }),
    ...(isLoaded ? {} : { filter: 'blur(5px)', transition: 'filter 0.3s' })
  };

  if (error) {
    return (
      <div className={`${className} bg-gray-200 flex items-center justify-center`} style={style}>
        <span className="text-gray-500 text-sm">Erro ao carregar imagem</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
    />
  );
};

export default FastImage;