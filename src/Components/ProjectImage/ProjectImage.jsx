import React, { useEffect, useRef, useState } from 'react';
import { optimizedSrc } from '../../lib/images';
import { publicUrl } from '../../lib/publicUrl';

/** <picture> with a WebP source when available, fading in once loaded. */
const ProjectImage = ({ src, alt, className = '', loading = 'lazy' }) => {
  const resolved = publicUrl(src);
  const webpPath = optimizedSrc(src);
  const webp = webpPath ? publicUrl(webpPath) : null;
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
        src={resolved}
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
