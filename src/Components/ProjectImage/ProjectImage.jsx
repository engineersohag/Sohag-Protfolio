import React, { useEffect, useRef, useState } from 'react';
import { optimizedSrc } from '../../lib/images';

/** <picture> with a WebP source when available, fading in once loaded. */
const ProjectImage = ({ src, alt, className = '', loading = 'lazy' }) => {
  const webp = optimizedSrc(src);
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, [src]);

  return (
    <picture>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`img-fade ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
    </picture>
  );
};

export default ProjectImage;
