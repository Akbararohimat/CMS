"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Quote,
  Star,
} from "lucide-react";

export default function Testimonials({ config }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!config) return null;

  const testimonialsConfig = config.testimonials || {};
  const items = Array.isArray(testimonialsConfig.items)
    ? testimonialsConfig.items
    : [];

  const total = items.length;
  const activeTestimonial = items[activeIndex];

  const previousTestimonial = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const nextTestimonial = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[#F2F6F1] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <div>
            {testimonialsConfig.eyebrow && (
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                {testimonialsConfig.eyebrow}
              </span>
            )}

            <h2 className="mt-6 text-4xl leading-tight font-bold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
              {testimonialsConfig.heading || "What People"}
              {testimonialsConfig.highlightText && (
                <>
                  <br />
                  <span className="text-emerald-700">
                    {testimonialsConfig.highlightText}
                  </span>
                </>
              )}
            </h2>

            {testimonialsConfig.description && (
              <p className="mt-6 max-w-sm text-base leading-8 text-slate-600">
                {testimonialsConfig.description}
              </p>
            )}

            {total > 0 && (
              <div className="mt-9 flex items-center gap-3">
                <button
                  type="button"
                  onClick={previousTestimonial}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-900/20 text-emerald-950 transition-colors hover:bg-emerald-950 hover:text-white"
                >
                  <ArrowLeft size={19} />
                </button>

                <button
                  type="button"
                  onClick={nextTestimonial}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-950 text-white transition-colors hover:bg-emerald-800"
                >
                  <ArrowRight size={19} />
                </button>

                <span className="ml-3 text-sm font-semibold text-emerald-950">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span className="text-emerald-700/50">
                    / {String(total).padStart(2, "0")}
                  </span>
                </span>
              </div>
            )}
          </div>

          {activeTestimonial && (
            <article className="relative border border-emerald-900/10 bg-white p-8 sm:p-12 lg:p-14">
              <div className="flex items-center justify-between gap-4">
                <Quote
                  size={48}
                  strokeWidth={1.5}
                  className="text-emerald-700"
                />

                <div className="flex gap-1 text-amber-500">
                  {Array.from({
                    length: Math.min(
                      5,
                      Math.max(0, Number(activeTestimonial.rating) || 0)
                    ),
                  }).map((_, index) => (
                    <Star
                      key={index}
                      size={17}
                      fill="currentColor"
                    />
                  ))}
                </div>
              </div>

              {activeTestimonial.quote && (
                <blockquote className="mt-9 text-2xl leading-relaxed font-semibold tracking-tight text-emerald-950 sm:text-3xl">
                  “{activeTestimonial.quote}”
                </blockquote>
              )}

              <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-slate-200 pt-8">
                <div className="flex items-center gap-4">
                  {activeTestimonial.avatar && (
                    <img
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.name || "Client"}
                      loading="lazy"
                      className="h-14 w-14 rounded-full object-cover"
                    />
                  )}

                  <div>
                    <h3 className="font-bold text-emerald-950">
                      {activeTestimonial.name}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {activeTestimonial.position}
                    </p>
                  </div>
                </div>

                {activeTestimonial.label && (
                  <span className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">
                    {activeTestimonial.label}
                  </span>
                )}
              </div>

              <span className="absolute -bottom-5 right-8 text-7xl font-bold text-emerald-50">
                ”
              </span>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
