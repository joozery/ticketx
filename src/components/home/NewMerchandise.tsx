'use client';

import React, { useState } from 'react';
import Image from 'next/image';

const slides = [
  {
    id: 1,
    tag: 'ใหม่ล่าสุด!',
    title: 'คอลเลกชันแผ่นเสียง',
    subtitle: 'ของแท้ ลิขสิทธิ์แท้ 100%',
    image: '/merch/loom-vinyl.jpg',
  },
  {
    id: 2,
    tag: 'พรีออเดอร์!',
    title: 'เสื้อวงลิขสิทธิ์แท้',
    subtitle: 'นำเข้าจากยุโรปและอเมริกา',
    image: '/merch/a7x-shirts.jpg',
  },
  {
    id: 3,
    tag: 'ยอดนิยม!',
    title: 'อัลบั้มระดับตำนาน',
    subtitle: 'แผ่นเสียงสีพิเศษ Limited Edition',
    image: '/merch/mimi-vinyl.jpg',
  },
];

const newProducts = [
  {
    id: 1,
    title: 'Avenged Sevenfold - Official Merchandise',
    price: '1,100',
    image: '/merch/a7x-shirts.jpg',
    tag: 'NEW',
  },
  {
    id: 2,
    title: 'Mariah Carey The Emancipation of Mimi 2LP',
    price: '1,800',
    image: '/merch/mimi-vinyl.jpg',
    tag: 'NEW',
  },
  {
    id: 3,
    title: 'Universal Music Vinyl & Merchandise',
    price: '900',
    image: '/merch/universal-vinyls.jpg',
    tag: 'NEW',
  },
  {
    id: 4,
    title: 'The Tortured Poets Department - Taylor Swift Merchandise',
    price: '1,800',
    image: '/merch/taylor-merch.jpg',
    tag: 'NEW',
  },
];

const bestSellers = [
  {
    id: 1,
    title: 'Mariah Carey The Emancipation of Mimi 2LP',
    price: '1,800',
    image: '/merch/mimi-vinyl.jpg',
    tag: 'BEST',
  },
  {
    id: 2,
    title: 'The Tortured Poets Department - Taylor Swift Merchandise',
    price: '1,800',
    image: '/merch/taylor-merch.jpg',
    tag: 'BEST',
  },
  {
    id: 3,
    title: 'Avenged Sevenfold - Official Merchandise',
    price: '1,100',
    image: '/merch/a7x-shirts.jpg',
    tag: 'HOT',
  },
  {
    id: 4,
    title: 'Universal Music Vinyl & Merchandise',
    price: '900',
    image: '/merch/universal-vinyls.jpg',
    tag: 'BEST',
  },
];

export default function NewMerchandise() {
  const [activeTab, setActiveTab] = useState<'new' | 'best'>('new');
  const [currentSlide, setCurrentSlide] = useState(0);

  const products = activeTab === 'new' ? newProducts : bestSellers;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 mt-14">
      {/* Header Tabs */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-px mb-6">
        <div className="flex gap-8">
          {/* Tab 1: สินค้ามาใหม่ */}
          <button
            onClick={() => setActiveTab('new')}
            className={`relative flex items-center gap-2 pb-4 font-extrabold text-lg transition-all
              ${activeTab === 'new' ? 'text-gray-900 border-b-2 border-red-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            {/* Red Shopping Bag with "NEW" tag */}
            <div className="relative">
              <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <span className="absolute -top-1.5 -right-1 bg-red-600 text-white text-[7px] font-black px-1 rounded-full border border-white">
                NEW
              </span>
            </div>
            สินค้ามาใหม่
          </button>

          {/* Tab 2: สินค้าขายดี */}
          <button
            onClick={() => setActiveTab('best')}
            className={`pb-4 font-extrabold text-lg transition-all
              ${activeTab === 'best' ? 'text-gray-900 border-b-2 border-red-600' : 'text-gray-400 hover:text-gray-600'}`}
          >
            สินค้าขายดี
          </button>
        </div>

        {/* View All link */}
        <a href="#" className="flex items-center gap-1 text-sm font-semibold text-red-600 hover:text-red-500 transition-colors">
          ดูสินค้าทั้งหมด
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Featured Carousel Banner */}
        <div className="relative rounded-2xl overflow-hidden lg:col-span-1 min-h-[380px] shadow-sm flex flex-col justify-end p-8 group border border-gray-100">
          <Image
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />

          {/* Gradient Overlay */}
          <div
            className="absolute inset-0 z-10"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0.1) 100%)',
            }}
          />

          {/* Carousel text info */}
          <div className="relative z-20">
            <span className="text-red-500 font-extrabold text-sm block mb-1">
              {slides[currentSlide].tag}
            </span>
            <h3 className="text-white font-black text-2xl leading-tight mb-1">
              {slides[currentSlide].title}
            </h3>
            <p className="text-white/60 text-xs mb-6 font-medium">
              {slides[currentSlide].subtitle}
            </p>

            {/* View Product button */}
            <button className="flex items-center gap-1 border border-white/40 hover:border-white text-white hover:bg-white/10 text-xs font-bold px-5 py-2.5 rounded-full transition-all w-fit">
              ดูสินค้า
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Left Arrow */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 border border-white/20 flex items-center justify-center text-white transition-all hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 border border-white/20 flex items-center justify-center text-white transition-all hover:scale-105"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className="h-1.5 rounded-full transition-all"
                style={{
                  width: i === currentSlide ? '16px' : '6px',
                  background: i === currentSlide ? '#ef4444' : 'rgba(255,255,255,0.4)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Right: Merchandise 2x2 Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="flex items-center gap-4 bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 group"
            >
              {/* Product Image */}
              <div className="relative w-28 h-28 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50">
                <Image
                  src={prod.image}
                  alt={prod.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Info */}
              <div className="flex-1 flex flex-col justify-between h-28 py-0.5 min-w-0">
                <div>
                  {/* Tag (NEW / BEST) */}
                  <span className="inline-block bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded mb-1.5 uppercase tracking-wide">
                    {prod.tag}
                  </span>

                  {/* Title */}
                  <h4 className="text-gray-900 font-bold text-sm leading-snug line-clamp-2 mb-1 group-hover:text-red-600 transition-colors">
                    {prod.title}
                  </h4>
                </div>

                {/* Price + Add to Cart */}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-red-600 font-extrabold text-base whitespace-nowrap">
                    {prod.price} บาท
                  </span>
                  
                  {/* Red shopping cart button */}
                  <button className="w-9 h-9 rounded-full bg-red-50 hover:bg-red-600 border border-red-100 hover:border-red-600 flex items-center justify-center transition-all group">
                    <svg className="w-4 h-4 text-red-500 group-hover:text-white transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                    </svg>
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
