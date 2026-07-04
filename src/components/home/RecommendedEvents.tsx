'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const events = [
  {
    id: 1,
    slug: null as string | null,
    day: '10',
    month: 'ส.ค.',
    artist: 'BYEONWOOSEOK',
    subtitle: 'THE SECRET LIBRARY IN BANGKOK',
    venue: 'UOB LIVE, EMSPHERE',
    time: '17:00 น.',
    price: '2,500',
    image: '/events/2026-byeonwooseok-asia-fanmeeting-tour-the-secret-library-in-bangkok-6a2f9f3713ced-l.png',
  },
  {
    id: 2,
    slug: null as string | null,
    day: '03',
    month: 'ส.ค.',
    artist: 'SANDARA PARK',
    subtitle: 'FAN CON ASIA TOUR RE:PRISM IN BANGKOK',
    venue: 'SANYAN MITRTOWN HALL',
    time: '18:00 น.',
    price: '1,800',
    image: '/events/2026-sandara-park-fan-con-asia-tour-reprism-in-bangkok-6a338f22cb131-l.png',
  },
  {
    id: 3,
    slug: 'bodyslam-2025',
    day: '12',
    month: 'ก.ค.',
    artist: 'BODYSLAM',
    subtitle: 'THE NEXT ERA',
    venue: 'IMPACT ARENA',
    time: '19:00 น.',
    price: '1,200',
    image: '/events/bodyslam.jpg',
  },
  {
    id: 4,
    slug: 'bruno-mars-2025',
    day: '05',
    month: 'ต.ค.',
    artist: 'BRUNO MARS',
    subtitle: 'LIVE IN BANGKOK',
    venue: 'IMPACT ARENA',
    time: '19:00 น.',
    price: '2,500',
    image: '/events/bruno-mars.jpg',
  },
  {
    id: 5,
    slug: null as string | null,
    day: '17',
    month: 'ก.ค.',
    artist: 'CHASING LOVE',
    subtitle: 'FINAL EPISODE',
    venue: 'SIAM PARAGON, ROYAL GRAND THEATRE',
    time: '19:30 น.',
    price: '990',
    image: '/events/chasing-love-final-episode-6a45fe54d7ccc-l.png',
  },
  {
    id: 6,
    slug: null as string | null,
    day: '15',
    month: 'ส.ค.',
    artist: 'FANDOM FEST',
    subtitle: 'ZEE NUNEW · GELBOYS · PROXIE · PUN',
    venue: 'ONE BANGKOK FORUM',
    time: '18:00 น.',
    price: '1,500',
    image: '/events/fandom-fest-6a3b7f3f6f174-l.png',
  },
  {
    id: 7,
    slug: 'jeff-satur-2025',
    day: '02',
    month: 'ส.ค.',
    artist: 'JEFF SATUR',
    subtitle: 'RED GIANT',
    venue: 'THUNDER DOME',
    time: '19:00 น.',
    price: '1,500',
    image: '/events/jeff-satur.jpg',
  },
  {
    id: 8,
    slug: null as string | null,
    day: '14',
    month: 'ส.ค.',
    artist: 'NANTIDA',
    subtitle: 'SOUL NIGHT RE:STAGE THE ENCORE',
    venue: 'SIAMPIC HALL',
    time: '19:00 น.',
    price: '1,500',
    image: '/events/nantida-soul-night-restage-6a3ca8b9dbdc3-l.png',
  },
  {
    id: 9,
    slug: null as string | null,
    day: '11',
    month: 'ก.ค.',
    artist: 'PEACH AND ME',
    subtitle: 'มีสติแล้วลูกพีช PREMIERE NIGHT',
    venue: 'UNION HALL, UNION MALL',
    time: '19:30 น.',
    price: '700',
    image: '/events/peach-and-me-premiere-night-6a3e266c96dae-l.png',
  },
  {
    id: 10,
    slug: null as string | null,
    day: '11',
    month: 'ต.ค.',
    artist: 'THE WEEKND',
    subtitle: 'AFTER HOURS TIL DAWN TOUR',
    venue: 'RAJAMANGALA NATIONAL STADIUM',
    time: '19:00 น.',
    price: '3,000',
    image: '/events/the-weeknd-after-hours--til-dawn-tour-6a2267a308c78-l.png',
  },
];

export default function RecommendedEvents() {
  const [liked, setLiked] = useState<number[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const toggleLike = (id: number) => {
    setLiked((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === 'left' ? -320 : 320, behavior: 'smooth' });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 mt-10">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-extrabold text-gray-900">งานแนะนำ</h2>
            {/* Animated red dot */}
            <span className="relative flex h-2.5 w-2.5 mt-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
            </span>
          </div>
          <p className="text-sm text-gray-400">อัปเดตงานอีเวนต์น่าสนใจ ที่ห้ามพลาด</p>
        </div>
        <button className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors group mt-1">
          ดูทั้งหมด
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Cards Container */}
      <div className="relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll('left')}
          className="absolute -left-5 top-1/2 -translate-y-8 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all border border-gray-100"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => scroll('right')}
          className="absolute -right-5 top-1/2 -translate-y-8 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:shadow-lg transition-all border border-gray-100"
        >
          <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Scroll Row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-2"
          style={{ scrollbarWidth: 'none' }}
        >
          {events.map((event) => {
            const cardClass = "flex-shrink-0 w-56 rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 block";
            const cardInner = (
              <>
                {/* Image area */}
                <div className="relative h-64">
                  <Image src={event.image} alt={event.artist} fill className="object-cover" />
                  <div className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.80) 40%, rgba(0,0,0,0) 70%)' }} />

                  {/* Date Badge */}
                  <div className="absolute top-3 left-3 bg-white/95 rounded-xl px-2.5 py-1.5 text-center shadow-sm min-w-[42px]">
                    <p className="text-gray-900 font-black text-lg leading-none">{event.day}</p>
                    <p className="text-gray-500 text-[11px] font-medium mt-0.5">{event.month}</p>
                  </div>

                  {/* Bookable badge */}
                  {event.slug && (
                    <div className="absolute top-3 right-3 bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full tracking-wider">
                      จองได้เลย
                    </div>
                  )}

                  {/* Artist name */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-black text-lg leading-tight drop-shadow">{event.artist}</p>
                    <p className="text-white/70 text-xs font-medium mt-0.5 leading-snug">{event.subtitle}</p>
                  </div>
                </div>

                {/* Info area */}
                <div className="px-3.5 py-3">
                  <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                    <span className="flex items-center gap-1 truncate">
                      <svg className="w-3.5 h-3.5 flex-shrink-0 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="truncate">{event.venue}</span>
                    </span>
                    <span className="flex items-center gap-1 flex-shrink-0">
                      <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {event.time}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-400">เริ่มต้น</p>
                      <p className="text-gray-900 font-black text-lg leading-tight">{event.price} บาท</p>
                    </div>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border ${event.slug ? 'bg-red-600 border-red-600' : 'bg-red-50 border-red-100'} group`}>
                      <svg className={`w-4 h-4 ${event.slug ? 'text-white' : 'text-red-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </>
            );

            return event.slug ? (
              <Link key={event.id} href={`/events/${event.slug}`} className={cardClass}>
                {cardInner}
              </Link>
            ) : (
              <div key={event.id} className={cardClass}>
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-1.5 mt-6">
        {events.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all"
            style={{
              height: '6px',
              width: i === 0 ? '20px' : '6px',
              background: i === 0 ? '#ef4444' : '#e5e7eb',
            }}
          />
        ))}
      </div>
    </section>
  );
}
