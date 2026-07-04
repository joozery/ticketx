import Image from 'next/image';
import Link from 'next/link';

const upcomingEvents = [
  {
    id: 1,
    slug: null,
    saleDate: 'เปิดขาย 20 พ.ค. 2025',
    artist: 'COLDPLAY',
    title: 'MUSIC OF THE SPHERES',
    badge: 'WORLD TOUR',
    date: '8 ก.พ. 2026',
    venue: 'RAJAMANGALA STADIUM',
    image: '/events/coldplay.jpg',
  },
  {
    id: 2,
    slug: null,
    saleDate: 'เปิดขาย 20 พ.ค. 2025',
    artist: 'BLACKPINK',
    title: 'WORLD TOUR',
    badge: null,
    date: '15 มี.ค. 2026',
    venue: 'NATIONAL STADIUM',
    image: '/events/blackpink.jpg',
  },
  {
    id: 3,
    slug: null,
    saleDate: 'เปิดขาย 25 พ.ค. 2025',
    artist: 'THE SCRIPT',
    title: 'GREATEST HITS TOUR',
    badge: null,
    date: '20 มิ.ย. 2026',
    venue: 'IMPACT ARENA',
    image: '/events/the-script.jpg',
  },
  {
    id: 4,
    slug: null,
    saleDate: 'เปิดขาย 1 มิ.ย. 2025',
    artist: 'ELTON JOHN',
    title: 'FAREWELL TOUR',
    badge: null,
    date: '5 ก.ค. 2026',
    venue: 'IMPACT ARENA',
    image: '/events/elton-john.jpg',
  },
  {
    id: 5,
    slug: 'jeff-satur-2025',
    saleDate: 'เปิดขาย 10 มิ.ย. 2025',
    artist: 'JEFF SATUR',
    title: 'RED GIANT TOUR',
    badge: 'SPECIAL SHOW',
    date: '12 ส.ค. 2026',
    venue: 'THUNDER DOME',
    image: '/events/jeff-satur.jpg',
  },
  {
    id: 6,
    slug: 'bodyslam-2025',
    saleDate: 'เปิดขาย 15 มิ.ย. 2025',
    artist: 'BODYSLAM',
    title: 'THE NEXT ERA',
    badge: null,
    date: '20 ส.ค. 2026',
    venue: 'IMPACT ARENA',
    image: '/events/bodyslam.jpg',
  },
  {
    id: 7,
    slug: 'bruno-mars-2025',
    saleDate: 'เปิดขาย 20 มิ.ย. 2025',
    artist: 'BRUNO MARS',
    title: 'LIVE IN BANGKOK',
    badge: 'LIMITED SEATS',
    date: '3 ก.ย. 2026',
    venue: 'RAJAMANGALA STADIUM',
    image: '/events/bruno-mars.jpg',
  },
  {
    id: 8,
    slug: null,
    saleDate: 'เปิดขาย 1 ก.ค. 2025',
    artist: 'BLACKPINK',
    title: 'BORN PINK ENCORE',
    badge: null,
    date: '25 ก.ย. 2026',
    venue: 'IMPACT ARENA',
    image: '/events/blackpink.jpg',
  },
  {
    id: 9,
    slug: null,
    saleDate: 'เปิดขาย 5 ก.ค. 2025',
    artist: 'THE SCRIPT',
    title: 'HITS LIVE IN BKK',
    badge: null,
    date: '10 ต.ค. 2026',
    venue: 'TRUE ICON HALL',
    image: '/events/the-script.jpg',
  },
  {
    id: 10,
    slug: null,
    saleDate: 'เปิดขาย 10 ก.ค. 2025',
    artist: 'SANDARA PARK',
    title: 'RE:PRISM TOUR',
    badge: 'FAN CON',
    date: '28 ต.ค. 2026',
    venue: 'SIAM PARAGON HALL',
    image: '/events/2026-sandara-park-fan-con-asia-tour-reprism-in-bangkok-6a338f22cb131-l.png',
  },
];

export default function UpcomingEvents() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-14">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-xl font-extrabold text-gray-900">งานใกล้เปิดขาย</h2>
            <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 2L4.09 12.96A1 1 0 005 14.5h5.5L11 22l8.91-10.96A1 1 0 0019 9.5H13.5L13 2z" />
            </svg>
          </div>
          <p className="text-sm text-gray-400">เตรียมกดบัตรก่อนใคร ไม่พลาดทุกความมันส์</p>
        </div>
        <button className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors group mt-1">
          ดูทั้งหมด
          <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* 5-column grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {upcomingEvents.map((event) => {
          const cardContent = (
            <>
              {/* Image */}
              <div className="relative h-64">
                <Image src={event.image} alt={event.artist} fill className="object-cover" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 35%, rgba(0,0,0,0.1) 70%)' }}
                />
                <div className="absolute top-2.5 left-2.5 bg-black/50 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                  {event.saleDate}
                </div>
                {event.slug && (
                  <div className="absolute top-2.5 right-2.5 bg-red-600 text-white text-[9px] font-black px-2 py-0.5 rounded-full tracking-wider">
                    จองได้เลย
                  </div>
                )}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-white font-black text-base leading-tight drop-shadow">{event.artist}</p>
                  <p className="text-white/70 text-[11px] font-medium mt-0.5 leading-snug">{event.title}</p>
                  {event.badge && (
                    <div className="mt-1.5 inline-block border border-white/40 text-white/80 text-[9px] font-bold px-2 py-0.5 rounded-full tracking-wider">
                      {event.badge}
                    </div>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="px-3 py-2.5">
                <div className="flex flex-col gap-1 mb-2.5 text-[11px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {event.date}
                  </span>
                  <span className="flex items-center gap-1 truncate">
                    <svg className="w-3 h-3 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="truncate">{event.venue}</span>
                  </span>
                </div>

                {event.slug ? (
                  <span className="flex items-center gap-1 text-red-600 font-bold text-xs">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
                    </svg>
                    เลือกที่นั่ง →
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-gray-400 font-semibold text-xs">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    แจ้งเตือน
                  </span>
                )}
              </div>
            </>
          );

          return event.slug ? (
            <Link
              key={event.id}
              href={`/events/${event.slug}`}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-red-100 transition-all duration-300 hover:-translate-y-1 overflow-hidden block"
            >
              {cardContent}
            </Link>
          ) : (
            <div
              key={event.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
            >
              {cardContent}
            </div>
          );
        })}
      </div>
    </section>
  );
}
