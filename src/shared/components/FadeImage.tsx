import { useState, type ComponentProps } from 'react';

import useIsOnline from '../hooks/useIsOnline';

const loadedUrls = new Set<string>();

type FadeImageProps = ComponentProps<'img'> & {
  src: string;
};

const FadeImage = ({
  src,
  alt,
  className = '',
  onLoad,
  onError,
  ...imageProps
}: FadeImageProps) => {
  const isOnline = useIsOnline();
  const [isLoaded, setIsLoaded] = useState(() => loadedUrls.has(src));
  const [hasFailed, setHasFailed] = useState(false);
  const isRetrying = hasFailed && isOnline;

  return (
    <img
      key={String(isRetrying)}
      {...imageProps}
      src={src}
      alt={alt}
      onLoad={event => {
        loadedUrls.add(src);
        setIsLoaded(true);
        onLoad?.(event);
      }}
      onError={event => {
        setHasFailed(true);
        onError?.(event);
      }}
      className={`transition-[opacity,scale] duration-300 ease-out ${isLoaded ? '' : 'opacity-0'} ${className}`}
    />
  );
};

export default FadeImage;
