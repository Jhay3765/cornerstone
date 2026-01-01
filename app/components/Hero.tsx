"use client";
import React, { useState, useEffect } from "react";

const DURATION = 5000;

const slides = [
  { title: "We bring people together", image: "/church.png" },
  { title: "By His Spirit.", image: "/church4.png" },
  { title: "Plan your visit this Sunday", image: "/hands.png" },
] as const;

export default function HeroRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, DURATION);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (i: number) => {
    setIndex(i);
  };

  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden bg-black">
      {/* Cross-fade images */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url("${slide.image}")`,
            opacity: i === index ? 1 : 0,
          }}
          aria-hidden={i !== index}
        />
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/40 to-black/20" />

      {/* Progress bar - CSS animation */}
      <div className="absolute top-0 left-0 z-20 h-1.5 w-full bg-white/20">
        <div
          key={index} /* Key resets animation on slide change */
          className="h-full bg-blue-500 origin-left animate-progress"
          style={{
            animation: `progress ${DURATION}ms linear forwards`,
          }}
        />
      </div>

      {/* Side pagination */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-6 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className="flex items-center gap-3 text-sm group"
            aria-label={`Go to slide ${i + 1}`}
          >
            <span
              className={`w-6 text-left font-medium transition-colors ${
                i === index
                  ? "text-white"
                  : "text-white/50 group-hover:text-white"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[80vh] items-center px-4 lg:px-48 py-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-8xl font-extrabold tracking-tight text-white drop-shadow-lg text-balance">
            {slides[index].title}
          </h1>
          <p className="mt-4 max-w-xl text-sm md:text-lg text-white/90 text-pretty">
            Join us this Sunday. Worship, community, and a message that meets
            you where you are.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="/visit"
              className="rounded-full bg-amber-400 px-6 py-3.5 font-semibold text-black hover:opacity-90 transition text-sm md:text-base"
            >
              <p className="mt-0.5">Plan Your Visit</p>
            </a>
            <a
              href="/watch"
              className="rounded-full border border-transparent hover:border-white  bg-cyan-600 backdrop-blur px-6 py-3.5 font-semibold text-white hover:bg-cyan-800/20 transition text-sm md:text-base"
            >
              <p className="mt-0.5">View Upcoming Events</p>
            </a>
          </div>
        </div>
      </div>

      {/* CSS Keyframe (add this in your global CSS or via <style> if needed) */}
      <style jsx>{`
        @keyframes progress {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </section>
  );
}
