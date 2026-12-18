import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '../data/plumbing';

const STAR_INDICES = [0, 1, 2, 3, 4];
const LONG_REVIEW_CHAR_LIMIT = 220;

function isLongReview(text: string): boolean {
  return text.length > LONG_REVIEW_CHAR_LIMIT || text.split('\n').length > 5;
}

export const ReviewsCarousel: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [canScrollPrev, setCanScrollPrev] = useState<boolean>(false);
  const [canScrollNext, setCanScrollNext] = useState<boolean>(true);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpanded = useCallback((id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }, []);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const currentScroll = track.scrollLeft;
    const maxScroll = track.scrollWidth - track.clientWidth;

    setCanScrollPrev(currentScroll > 4);
    setCanScrollNext(currentScroll < maxScroll - 4);

    let closestIdx = 0;
    let smallestDist = Infinity;

    cards.forEach((card, idx) => {
      const dist = Math.abs(card.offsetLeft - currentScroll);
      if (dist < smallestDist) {
        smallestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateScrollState();

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScrollState();
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollToCard = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const clamped = Math.max(0, Math.min(index, cards.length - 1));
    const target = cards[clamped];
    if (target) {
      track.scrollTo({
        left: target.offsetLeft,
        behavior: 'smooth',
      });
    }
  }, []);

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      scrollToCard(activeIndex + direction);
    },
    [activeIndex, scrollToCard]
  );

  return (
    <div className="reviews-carousel">
      <div className="reviews-header">
        <div>
          <p className="eyebrow">Customer reviews</p>
          <h2>Trusted across Manchester &amp; Tameside</h2>
        </div>

        <div className="reviews-controls" aria-label="Review navigation">
          <button
            type="button"
            className="reviews-arrow"
            aria-label="Previous review"
            disabled={!canScrollPrev}
            onClick={() => handleStep(-1)}
          >
            <ChevronLeft size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="reviews-arrow"
            aria-label="Next review"
            disabled={!canScrollNext}
            onClick={() => handleStep(1)}
          >
            <ChevronRight size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="reviews-viewport">
        <div
          ref={trackRef}
          className="reviews-track"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
        >
          {REVIEWS.map((review) => {
            const isLong = isLongReview(review.text);
            const isExpanded = Boolean(expandedIds[review.id]);
            const shouldClamp = isLong && !isExpanded;

            return (
              <article key={review.id} className="review-card">
                <span className="review-watermark" aria-hidden="true">
                  &ldquo;
                </span>
                <div className="review-stars" aria-label="5 out of 5 stars">
                  {STAR_INDICES.map((starIdx) => (
                    <Star
                      key={starIdx}
                      size={15}
                      strokeWidth={1.6}
                      className="review-star"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className={`review-text${shouldClamp ? ' is-clamped' : ''}`}>
                  {review.text}
                </p>
                {isLong && (
                  <button
                    type="button"
                    className="review-toggle"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpanded(review.id)}
                  >
                    {isExpanded ? 'Show less' : 'Show more'}
                  </button>
                )}
                <p className="review-author">{review.name}</p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="reviews-dots" role="tablist" aria-label="Choose a review">
        {REVIEWS.map((review, index) => (
          <button
            key={review.id}
            type="button"
            role="tab"
            className={`reviews-dot-btn${activeIndex === index ? ' is-active' : ''}`}
            aria-selected={activeIndex === index}
            aria-label={`View review ${index + 1} by ${review.name}`}
            onClick={() => scrollToCard(index)}
          >
            <span className="reviews-dot" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
};
