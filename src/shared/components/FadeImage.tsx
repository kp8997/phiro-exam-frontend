import { useState, type ComponentProps } from 'react';

const loadedUrls = new Set<string>();

type FadeImageProps = ComponentProps<'img'> & {
  src: string;
};

const FadeImage = ({
  src,
  alt,
  className = '',
  onLoad,
  ...imageProps
}: FadeImageProps) => {
  const [isLoaded, setIsLoaded] = useState(() => loadedUrls.has(src));

  return (
    <img
      {...imageProps}
      src={src}
      alt={alt}
      onLoad={event => {
        loadedUrls.add(src);
        setIsLoaded(true);
        onLoad?.(event);
      }}
      className={`transition-[opacity,scale] duration-300 ease-out ${isLoaded ? '' : 'opacity-0'} ${className}`}
    />
  );
};

export default FadeImage;
