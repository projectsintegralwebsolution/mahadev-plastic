"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  tagline: string;
  title: string;
  desc: string;
  primaryBtnText: string;
  primaryBtnHref: string;
  secondaryBtnText: string;
  secondaryBtnHref: string;
  bgImage: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    tagline: "Precision Acrylic. Trusted Quality.",
    title: "Leading Acrylic Sheet Manufacturer in India — 100% Virgin PMMA",
    desc: "Engineered acrylic sheets manufactured with advanced cell-casting processes to deliver 93% optical clarity, strength, and reliability for industrial and commercial applications.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "Explore Products",
    secondaryBtnHref: "/acrylic-sheets",
    bgImage: "/images/3.webp",
  },
  {
    id: 2,
    tagline: "Designed for Excellence. Delivered with Care.",
    title: "Durable & Versatile Acrylic Solutions for Various Industries",
    desc: "From transparent to specialty acrylic sheets, we manufacture durable and versatile acrylic solutions for various industries.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "Our Products",
    secondaryBtnHref: "/acrylic-sheets",
    bgImage: "/images/2.webp",
  },
  {
    id: 3,
    tagline: "Reliable Materials. Professional Service.",
    title: "India's Trusted Acrylic Sheet Manufacturer & Supplier",
    desc: "Delivering nationwide with certified quality, customized sheet sizes, precision thickness tolerances, and reliable factory pricing.",
    primaryBtnText: "Get in Touch",
    primaryBtnHref: "/contact-us",
    secondaryBtnText: "About Us",
    secondaryBtnHref: "/about-us",
    bgImage: "/images/5.webp",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide, isPaused]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`hero-slide ${idx === current ? "active" : ""}`}
        >
          <img
            src={idx === 0 || hasMounted ? slide.bgImage : "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3C/svg%3E"}
            srcSet={idx === 0 ? "/images/3-mobile.webp?v=2 768w, /images/3.webp?v=2 1920w" : undefined}
            sizes={idx === 0 ? "(max-width: 768px) 100vw, 1920px" : undefined}
            alt={slide.title}
            width={1920}
            height={889}
            fetchPriority={idx === 0 ? "high" : "low"}
            loading={idx === 0 ? "eager" : "lazy"}
            decoding={idx === 0 ? "sync" : "async"}
            className="hero-slide-bg"
          />
          <div className="hero-slide-overlay" />

          <div className="container" style={{ height: "100%" }}>
            <div className="hero-content">
              <span className="hero-tagline">{slide.tagline}</span>
              {idx === 0 ? (
                <h1 className="hero-title">{slide.title}</h1>
              ) : (
                <h2 className="hero-title">{slide.title}</h2>
              )}
              <p className="hero-desc">{slide.desc}</p>
              <div className="hero-buttons">
                <Link href={slide.primaryBtnHref} className="pxl-btn">
                  <span>{slide.primaryBtnText}</span>
                  <span className="btn-icon">
                    <ArrowRight size={15} />
                  </span>
                </Link>
                <Link href={slide.secondaryBtnHref} className="pxl-btn-accent">
                  <span>{slide.secondaryBtnText}</span>
                  <span className="btn-icon">
                    <ArrowRight size={15} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Controls */}
      <div className="hero-controls">
        <button
          type="button"
          onClick={prevSlide}
          className="hero-arrow"
          aria-label="Previous slide"
        >
          <ChevronLeft size={22} />
        </button>

        <div className="hero-dots">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrent(idx)}
              className={`hero-dot ${idx === current ? "active" : ""}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          className="hero-arrow"
          aria-label="Next slide"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </div>
  );
}
