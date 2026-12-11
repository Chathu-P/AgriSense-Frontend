import React, { useEffect, useState } from 'react';
import api from '../../services/api';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80';
const DIRECT_IMAGE_PATTERN = /^(https?:|data:|blob:)/i;

export const FarmImage = ({ src, alt, ...props }) => {
  const [imageSrc, setImageSrc] = useState(src || FALLBACK_IMAGE);

  useEffect(() => {
    let active = true;
    let objectUrl;

    if (!src) {
      setImageSrc(FALLBACK_IMAGE);
      return () => {
        active = false;
      };
    }

    if (DIRECT_IMAGE_PATTERN.test(src)) {
      setImageSrc(src);
      return () => {
        active = false;
      };
    }

    setImageSrc(FALLBACK_IMAGE);
    api.get(src, { responseType: 'blob' })
      .then(async ({ data, headers }) => {
        const contentType = headers['content-type'] || data.type || '';
        if (contentType.includes('application/json')) {
          const result = JSON.parse(await data.text());
          if (typeof result.url !== 'string') {
            throw new Error('Farm image response did not contain a URL.');
          }
          if (active) {
            setImageSrc(result.url);
          }
          return;
        }

        if (active) {
          objectUrl = URL.createObjectURL(data);
          setImageSrc(objectUrl);
        }
      })
      .catch((error) => {
        if (active) {
          console.error('Failed to load farm image', error);
        }
      });

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [src]);

  return (
    <img
      {...props}
      src={imageSrc}
      alt={alt}
      onError={(event) => {
        if (event.currentTarget.src !== FALLBACK_IMAGE) {
          event.currentTarget.src = FALLBACK_IMAGE;
        }
      }}
    />
  );
};

export default FarmImage;
