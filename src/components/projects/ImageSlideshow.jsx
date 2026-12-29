import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { assetUrl } from '../../utils/assets';

/**
 * Clean minimal dark cinema multi-image gallery slideshow for real project screenshots.
 */
export function ImageSlideshow({ images = [], title = 'Project preview', topCrop = false }) {
  const [index, setIndex] = useState(0);
  const safeImages = images.filter(Boolean);

  if (safeImages.length === 0) return null;

  const current = safeImages[index] || safeImages[0];
  const hasMany = safeImages.length > 1;

  const prev = () => setIndex((i) => (i - 1 + safeImages.length) % safeImages.length);
  const next = () => setIndex((i) => (i + 1) % safeImages.length);

  return (
    <div className="slideshow-wrap">
      <div className={`slideshow-stage ${topCrop ? 'top-crop' : ''}`}>
        <img
          src={assetUrl(current)}
          alt={`${title} — image ${index + 1} of ${safeImages.length}`}
        />

        {hasMany && (
          <>
            <button
              type="button"
              className="slideshow-arrow left"
              onClick={prev}
              aria-label="Previous image"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="slideshow-arrow right"
              onClick={next}
              aria-label="Next image"
            >
              <ChevronRight size={18} />
            </button>
            <span className="slideshow-counter">
              {String(index + 1).padStart(2, '0')} / {String(safeImages.length).padStart(2, '0')}
            </span>
          </>
        )}
      </div>

      {hasMany && (
        <div className="slideshow-thumbs" role="tablist" aria-label={`${title} thumbnails`}>
          {safeImages.map((img, i) => (
            <button
              key={img}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`slideshow-thumb ${i === index ? 'active' : ''}`}
              onClick={() => setIndex(i)}
            >
              <img src={assetUrl(img)} alt={`${title} thumbnail ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
