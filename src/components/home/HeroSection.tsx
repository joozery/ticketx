'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    artist: 'JUNIOR MARK',
    title: 'SUNNY MOON',
    subtitle: 'CONCERT 2025',
    date: '15 AUG 2025',
    venue: 'IMPACT ARENA, MUANG THONG THANI',
    price: '1,200',
    image: '/herosection/01.jpg',
  },
  {
    id: 2,
    artist: 'RED NIGHT',
    title: 'LIVE IN BANGKOK',
    subtitle: 'SPECIAL CONCERT 2025',
    date: '20 SEP 2025',
    venue: 'IMPACT ARENA, MUANG THONG THANI',
    price: '1,500',
    image: '/herosection/02.png',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative w-full overflow-hidden" style={{ height: '480px' }}>

      {/* Background Image — as clear as possible */}
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover object-center"
        priority
      />

      {/* Minimal dark gradient — only bottom-left for text readability */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.30) 45%, rgba(0,0,0,0.10) 100%)',
        }}
      />

      {/* Text content — centered vertically, slightly above middle */}
      <div className="absolute inset-0 z-20 flex items-center">
        <div className="w-full max-w-5xl mx-auto px-4 -mt-12">
          <div className="max-w-xl">
          <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-1">
            {slide.artist}
          </p>
          <h1 className="text-white font-black uppercase leading-none mb-1"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)' }}>
            {slide.title}
          </h1>
          <p className="text-white/70 text-base font-medium mb-5">{slide.subtitle}</p>

          <div className="flex items-center gap-4 mb-6 text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {slide.date}
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {slide.venue}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div>
              <span className="text-white/50 text-xs">เริ่มต้น</span>
              <p className="text-white font-black text-2xl leading-none">฿{slide.price}</p>
            </div>
            <button className="bg-red-600 hover:bg-red-500 text-white font-bold px-8 py-3 rounded-lg transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-900/40">
              ซื้อบัตรเลย
            </button>
            <button className="text-white/80 hover:text-white font-medium text-sm underline underline-offset-4 decoration-white/30 hover:decoration-white transition-all">
              ดูรายละเอียด
            </button>
          </div>
          </div>
        </div>
      </div>

      {/* Prev / Next */}
      <button
        onClick={() => setCurrent((c) => (c - 1 + slides.length) % slides.length)}
        className="absolute left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-white"
        style={{ background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.20)' }}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => setCurrent((c) => (c + 1) % slides.length)}
        className="absolute right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full flex items-center justify-center text-white"
        style={{ background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.20)' }}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-5 right-10 z-30 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className="rounded-full transition-all duration-300"
            style={{
              height: '4px',
              width: i === current ? '24px' : '6px',
              background: i === current ? '#ef4444' : 'rgba(255,255,255,0.40)',
            }}
          />
        ))}
      </div>

    </section>
  );
}
