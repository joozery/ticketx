import React from 'react';
import Image from 'next/image';

const news = [
  {
    id: 1,
    category: 'ประกาศ',
    categoryColor: 'bg-red-500',
    title: 'มาตรการรักษาความปลอดภัยในการเข้างานคอนเสิร์ต',
    desc: 'เรียนรู้ข้อปฏิบัติและมาตรการรักษาความปลอดภัยเพื่อความปลอดภัยของผู้เข้าร่วมงานทุกท่าน',
    date: '15 พ.ค. 2025',
    image: '/herosection/02.png',
  },
  {
    id: 2,
    category: 'แนะนำ',
    categoryColor: 'bg-blue-500',
    title: 'วิธีการรับบัตร E-Ticket และการใช้งาน',
    desc: 'ขั้นตอนการรับบัตร E-Ticket และวิธีการใช้งานอย่างละเอียด',
    date: '12 พ.ค. 2025',
    image: '/events/the-weeknd-after-hours--til-dawn-tour-6a2267a308c78-l.png',
  },
  {
    id: 3,
    category: 'อัปเดต',
    categoryColor: 'bg-green-500',
    title: 'รวมคอนเสิร์ตน่าไปครึ่งปีหลัง 2025',
    desc: 'รวมคอนเสิร์ตและอีเวนต์ที่น่าสนใจในช่วงครึ่งปีหลัง 2025',
    date: '10 พ.ค. 2025',
    image: '/herosection/01.jpg',
  },
];

export default function NewsAndUpdates() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-14 mb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

        {/* ── LEFT: News List ── */}
        <div className="lg:col-span-5">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 mb-1">ข่าวสาร & อัปเดต</h2>
              <p className="text-sm text-gray-400">ติดตามข่าวสารและอัปเดตล่าสุดจาก TicketX</p>
            </div>
            <button className="flex items-center gap-1 text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors group mt-1 whitespace-nowrap">
              ดูทั้งหมด
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* News Items */}
          <div className="flex flex-col gap-5">
            {news.map((item) => (
              <article key={item.id} className="flex gap-4 group cursor-pointer">
                {/* Thumbnail */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Category */}
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className={`w-2 h-2 rounded-full ${item.categoryColor} flex-shrink-0`} />
                    <span className="text-xs font-semibold text-gray-500">{item.category}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-gray-900 leading-snug mb-1 group-hover:text-red-600 transition-colors line-clamp-2">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-2">{item.desc}</p>

                  {/* Date */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {item.date}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ── RIGHT: App Download Card ── */}
        <div
          className="relative rounded-2xl overflow-hidden w-full h-full shadow-lg border border-gray-800 lg:col-span-7 min-h-[340px]"
          style={{
            backgroundImage: 'url(/app.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Transparent click areas for App Store / Google Play buttons on the image */}
          <div className="absolute bottom-[11%] left-[10%] w-[29%] h-[12%] flex gap-[4%]">
            <a
              href="#"
              aria-label="Download on the App Store"
              className="w-[48%] h-full rounded-lg cursor-pointer transition-all hover:bg-white/10 active:scale-95"
            />
            <a
              href="#"
              aria-label="Get it on Google Play"
              className="w-[48%] h-full rounded-lg cursor-pointer transition-all hover:bg-white/10 active:scale-95"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
