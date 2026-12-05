import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  MapPin,
  MessageCircle,
  Send,
  Star,
  X,
} from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  CustomerReview,
  GalleryFrame,
  getWhatsAppUrl,
  REVIEW_SERVICE_OPTIONS,
  SHOP_GALLERY,
  STORE_INFO,
} from '../data/storeData';

const REVIEWS_STORAGE_KEY = 'alsaba_public_reviews_v1';

const RATING_LABELS: Record<number, string> = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

function getObjectPositionClass(pos: GalleryFrame['objectPosition']): string {
  return pos === 'top' ? 'object-top' : 'object-[center_20%]';
}

function loadStoredReviews(): CustomerReview[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomerReview =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as CustomerReview).id === 'string' &&
        typeof (item as CustomerReview).name === 'string' &&
        typeof (item as CustomerReview).comment === 'string' &&
        typeof (item as CustomerReview).rating === 'number'
    );
  } catch {
    return [];
  }
}

interface GalleryReviewsSectionProps {
  onWhatsApp: (message: string, label?: string) => void;
}

interface ReviewFormErrors {
  name?: string;
  comment?: string;
}

export const GalleryReviewsSection: React.FC<GalleryReviewsSectionProps> = ({
  onWhatsApp,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Public Reviews State (Persisted in localStorage)
  const [userReviews, setUserReviews] = useState<CustomerReview[]>(() =>
    loadStoredReviews()
  );

  // Review Form State
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [serviceTaken, setServiceTaken] = useState<string>(REVIEW_SERVICE_OPTIONS[0]);
  const [reviewText, setReviewText] = useState('');
  const [formErrors, setFormErrors] = useState<ReviewFormErrors>({});
  const [lastPostedWhatsAppUrl, setLastPostedWhatsAppUrl] = useState<string | null>(null);

  const allReviews = useMemo(
    () => [...userReviews, ...CUSTOMER_REVIEWS],
    [userReviews]
  );

  const averageRating = useMemo(() => {
    if (allReviews.length === 0) return '5.0';
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / allReviews.length).toFixed(1);
  }, [allReviews]);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + SHOP_GALLERY.length) % SHOP_GALLERY.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % SHOP_GALLERY.length;
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const handleReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedComment = reviewText.trim();
    const nextErrors: ReviewFormErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (trimmedComment.length < 10) {
      nextErrors.comment = 'Please write at least a short sentence about your experience.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFormErrors(nextErrors);
      return;
    }

    setFormErrors({});

    const formattedDate = new Intl.DateTimeFormat('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    const newReview: CustomerReview = {
      id: `user-rev-${Date.now()}`,
      name: trimmedName,
      location: 'Wadi (Jn.)',
      service: serviceTaken,
      rating,
      comment: trimmedComment,
      dateLabel: `Posted ${formattedDate}`,
    };

    const updatedUserReviews = [newReview, ...userReviews];
    setUserReviews(updatedUserReviews);

    try {
      window.localStorage.setItem(
        REVIEWS_STORAGE_KEY,
        JSON.stringify(updatedUserReviews)
      );
    } catch {
      // Gracefully ignore storage quota / privacy mode restrictions
    }

    const starsText = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    const whatsappMessage = [
      'Hello AL-SABA MOBILE SALES & SERVICE,',
      'I just shared a customer review on your website:',
      '',
      `• Rating: ${starsText} (${rating}/5)`,
      `• Customer Name: ${trimmedName}`,
      `• Service Taken: ${serviceTaken}`,
      `• Review: "${trimmedComment}"`,
    ].join('\n');

    const waUrl = getWhatsAppUrl(whatsappMessage);
    setLastPostedWhatsAppUrl(waUrl);
    onWhatsApp(whatsappMessage, 'Customer Review');

    // Reset text fields so visitor sees their posted card immediately
    setCustomerName('');
    setReviewText('');
    setRating(5);
    setServiceTaken(REVIEW_SERVICE_OPTIONS[0]);
  };

  const activeFrame = activeIndex !== null ? SHOP_GALLERY[activeIndex] : null;
  const displayedRating = hoverRating ?? rating;

  return (
    <>
      {/* 1. "Inside Our Shop" 3-Card Real Photo Gallery */}
      <section
        id="gallery"
        className="relative overflow-hidden border-b border-white/10 bg-[#0A0A0A] py-16 text-white sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#FACC15]">
                Real Store Photos · Click Any Photo to Zoom
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Inside Our Shop
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Take a closer look at our live repair workbench, stocked charger &amp; gadget
                shelves, and all-model back cover wall inside AL-SABA MOBILE SALES &amp; SERVICE.
              </p>
            </div>
            <p className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
              <Camera className="h-4 w-4 text-[#FACC15]" aria-hidden="true" />
              <span>{STORE_INFO.locationShort}</span>
            </p>
          </div>

          {/* 3-Card Responsive Photo Gallery Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
            {SHOP_GALLERY.map((frame, index) => (
              <figure
                key={frame.id}
                className="group overflow-hidden rounded-2xl border border-yellow-400/40 bg-[#121215]/90 p-1.5 backdrop-blur-sm shadow-[0_20px_50px_rgba(250,204,21,0.12)] transition-colors duration-200 hover:border-[#FACC15]"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="relative block aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[#0A0A0A] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                  aria-label={`Zoom photo: ${frame.title}`}
                >
                  <img
                    src={frame.imageSrc}
                    alt={frame.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${getObjectPositionClass(
                      frame.objectPosition
                    )} contrast-[1.08] saturate-[1.12] brightness-[1.03] transition-transform duration-500 ease-out group-hover:scale-105`}
                  />

                  {/* Smooth Dark Bottom Gradient Vignette */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
                    aria-hidden="true"
                  />

                  {/* Zoom Affordance Top-Right */}
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/65 text-white backdrop-blur-md transition-colors group-hover:border-[#FACC15] group-hover:text-[#FACC15]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  {/* Clean Golden-Yellow Caption Badge at Bottom */}
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2.5 p-4">
                    <div className="min-w-0">
                      <span className="inline-block rounded-lg bg-[#FACC15] px-2.5 py-1 font-display text-xs font-extrabold text-[#0A0A0A] shadow-sm">
                        {frame.title}
                      </span>
                      <p className="mt-1.5 line-clamp-2 text-xs text-slate-200">
                        {frame.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-[#FACC15]/90">
                      {frame.index}
                    </span>
                  </figcaption>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 2. "What Wadi Customers Say" Reviews Grid + Interactive Public Opinion Form */}
      <section
        id="reviews"
        className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          {/* Reviews Section Heading */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold text-amber-700">
                Verified Local Feedback · Wadi (Jn.)
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                What Wadi Customers Say
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <div
                className="flex items-center gap-0.5 text-[#FACC15]"
                aria-label={`${averageRating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-current drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-mono tabular-nums text-slate-950">
                {averageRating}
              </span>
              <span className="text-slate-400" aria-hidden="true">·</span>
              <span className="text-slate-600">
                <span className="font-mono tabular-nums font-bold text-slate-900">
                  {allReviews.length}
                </span>{' '}
                Customer Reviews
              </span>
            </div>
          </div>

          {/* Public Reviews Grid (User-posted reviews appear immediately at the top) */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {allReviews.map((review) => {
              const isNewCustomerPost = review.id.startsWith('user-rev-');
              return (
                <article
                  key={review.id}
                  className={`flex flex-col justify-between rounded-2xl border bg-white p-6 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md ${
                    isNewCustomerPost
                      ? 'border-[#FACC15] ring-1 ring-[#FACC15]/40'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-amber-500"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx < review.rating
                                ? 'fill-current text-amber-500'
                                : 'text-slate-200'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {review.service}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-2 border-t border-slate-100 pt-4">
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-slate-950">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {review.location} · {review.dateLabel}
                      </p>
                    </div>
                    {isNewCustomerPost && (
                      <span className="shrink-0 font-mono text-[11px] font-bold text-amber-700">
                        New
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive "Share Your Experience / Public Opinion" Review Submission Card */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-[#0A0A0A]/15 bg-white shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Jet Black Brand Header Panel */}
              <div className="flex flex-col justify-between bg-[#0A0A0A] p-7 text-white sm:p-8 lg:col-span-4">
                <div>
                  <span className="inline-block rounded-md bg-[#FACC15] px-2.5 py-1 font-display text-xs font-extrabold text-[#0A0A0A]">
                    Public Customer Feedback
                  </span>
                  <h3
                    className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Share Your Experience / Public Opinion
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Visited AL-SABA MOBILE SALES &amp; SERVICE recently? Post your honest
                    rating and feedback right here — your review appears instantly above
                    and is sent straight to our store desk on WhatsApp.
                  </p>
                </div>

                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold text-slate-400">
                    Prefer reviewing on Google?
                  </p>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#FACC15]/45 bg-white/5 px-4 py-2 text-xs font-bold text-[#FACC15] transition-colors hover:bg-[#FACC15] hover:text-[#0A0A0A] whitespace-nowrap"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Leave a Google Maps Review</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right Crisp White Review Submission Form */}
              <div className="bg-white p-7 sm:p-8 lg:col-span-8">
                <form onSubmit={handleReviewSubmit} noValidate className="space-y-5">
                  {/* Top Row: Customer Name + Service Taken */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="review-customer-name"
                        className="block text-sm font-bold text-slate-900"
                      >
                        Customer Name{' '}
                        <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="review-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (formErrors.name) {
                            setFormErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Enter your name"
                        autoComplete="name"
                        maxLength={60}
                        aria-invalid={Boolean(formErrors.name)}
                        aria-describedby={formErrors.name ? 'review-name-error' : undefined}
                        className={`mt-2 h-12 w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] ${
                          formErrors.name
                            ? 'border-red-500 focus:border-red-600'
                            : 'border-slate-300 focus:border-[#0A0A0A]'
                        }`}
                      />
                      {formErrors.name && (
                        <p
                          id="review-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{formErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="review-service-taken"
                        className="block text-sm font-bold text-slate-900"
                      >
                        Service Taken
                      </label>
                      <select
                        id="review-service-taken"
                        value={serviceTaken}
                        onChange={(e) => setServiceTaken(e.target.value)}
                        className="mt-2 h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-900 transition-colors focus:border-[#0A0A0A] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                      >
                        {REVIEW_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Interactive 1-to-5 Star Rating Selector */}
                  <div>
                    <span className="block text-sm font-bold text-slate-900">
                      Your Star Rating
                    </span>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <div
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-[#0A0A0A] px-3 py-2"
                        role="radiogroup"
                        aria-label="Select star rating from 1 to 5"
                        onMouseLeave={() => setHoverRating(null)}
                      >
                        {[1, 2, 3, 4, 5].map((starValue) => {
                          const isFilled = starValue <= displayedRating;
                          return (
                            <button
                              key={starValue}
                              type="button"
                              role="radio"
                              aria-checked={rating === starValue}
                              aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'} — ${RATING_LABELS[starValue]}`}
                              onClick={() => setRating(starValue)}
                              onMouseEnter={() => setHoverRating(starValue)}
                              className="flex h-9 w-9 items-center justify-center rounded-lg transition-transform duration-150 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                            >
                              <Star
                                className={`h-6 w-6 transition-colors ${
                                  isFilled
                                    ? 'fill-[#FACC15] text-[#FACC15]'
                                    : 'text-slate-600'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                      </div>
                      <span className="text-sm font-semibold text-slate-700">
                        <span className="font-mono tabular-nums font-bold text-slate-950">
                          {displayedRating} / 5
                        </span>{' '}
                        <span className="text-slate-400" aria-hidden="true">·</span>{' '}
                        {RATING_LABELS[displayedRating]}
                      </span>
                    </div>
                  </div>

                  {/* Textarea: Your Review / Public Opinion */}
                  <div>
                    <label
                      htmlFor="review-opinion"
                      className="block text-sm font-bold text-slate-900"
                    >
                      Your Review / Public Opinion{' '}
                      <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="review-opinion"
                      rows={3}
                      value={reviewText}
                      onChange={(e) => {
                        setReviewText(e.target.value);
                        if (formErrors.comment) {
                          setFormErrors((prev) => ({ ...prev, comment: undefined }));
                        }
                      }}
                      placeholder="Tell others about the display quality, repair speed, accessories, or pricing..."
                      maxLength={400}
                      aria-invalid={Boolean(formErrors.comment)}
                      aria-describedby={formErrors.comment ? 'review-opinion-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15] ${
                        formErrors.comment
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-slate-300 focus:border-[#0A0A0A]'
                      }`}
                    />
                    {formErrors.comment && (
                      <p
                        id="review-opinion-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{formErrors.comment}</span>
                      </p>
                    )}
                  </div>

                  {/* Dual Action Buttons Row */}
                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-extrabold text-[#0A0A0A] transition-colors duration-150 hover:bg-yellow-300 active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Post Review &amp; Send to Shop</span>
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    <a
                      href={STORE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#0A0A0A] bg-[#0A0A0A] px-5 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
                    >
                      <MapPin className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                      <span>Leave a Google Maps Review</span>
                    </a>
                  </div>

                  {/* Confirmation Banner after Posting */}
                  {lastPostedWhatsAppUrl && (
                    <div
                      role="status"
                      className="flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed text-emerald-950 sm:text-sm">
                          <p className="font-bold">
                            Thank you! Your review is now live above.
                          </p>
                          <p className="text-emerald-800">
                            Saved on this device and sent to AL-SABA&rsquo;s WhatsApp desk.
                          </p>
                        </div>
                      </div>
                      <a
                        href={lastPostedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#10B981] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-600 whitespace-nowrap shrink-0"
                      >
                        <span>Open WhatsApp</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Lightbox Zoom Modal */}
      {activeFrame && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Shop photo preview: ${activeFrame.title}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-yellow-400/40 bg-[#0E0E11] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <span className="rounded-md bg-[#FACC15] px-2.5 py-1 font-display text-xs font-extrabold text-[#0A0A0A] whitespace-nowrap">
                  {activeFrame.title}
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {activeIndex + 1} / {SHOP_GALLERY.length}
                </span>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-slate-200 transition-colors hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Full-Size Uncropped Photo Viewport */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black p-2 sm:p-4">
              <img
                src={activeFrame.imageSrc}
                alt={activeFrame.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain contrast-[1.06] saturate-[1.08] brightness-[1.02]"
              />

              {/* Prev / Next Controls */}
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous shop photo"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next shop photo"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-sm transition-colors hover:border-[#FACC15] hover:text-[#FACC15] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Caption Strip */}
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-slate-300 sm:flex-row sm:items-center sm:px-6">
              <p>{activeFrame.subtitle}</p>
              <p className="text-slate-500">Use arrow keys or Esc to close</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
