import React from 'react';

const promos = [
  {
    id: 1,
    title: 'รับส่วนลด 10%',
    sub: 'สำหรับบัตรเครดิต KBank',
    from: '#064e3b',
    to: '#065f46',
    textBtn: 'text-emerald-900',
    icon: (
      <svg className="w-20 h-20 opacity-20" viewBox="0 0 100 100" fill="white">
        <polygon points="50,10 61,35 90,35 67,57 76,82 50,65 24,82 33,57 10,35 39,35" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'PRESALE',
    titleHighlight: true,
    sub: 'สมาชิก TICKETX ก่อนใคร 24 ชม.',
    from: '#312e81',
    to: '#4c1d95',
    textBtn: 'text-indigo-900',
    icon: (
      <svg className="w-16 h-16 opacity-25" fill="white" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'ผ่อน 0%',
    sub: 'นานสูงสุด 10 เดือน',
    from: '#7f1d1d',
    to: '#991b1b',
    textBtn: 'text-red-900',
    icon: (
      <svg className="w-24 h-24 opacity-15" fill="white" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="45" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="white" strokeWidth="3" />
      </svg>
    ),
  },
];

export default function Promotions() {
  return (
    <section className="max-w-6xl mx-auto px-6 mt-12">
      <h2 className="text-xl font-bold text-gray-900 mb-5">โปรโมชั่นและสิทธิพิเศษ</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {promos.map((p) => (
          <div
            key={p.id}
            className="relative rounded-2xl overflow-hidden flex flex-col justify-between p-6 h-40 cursor-pointer hover:scale-[1.02] transition-transform"
            style={{ background: `linear-gradient(135deg, ${p.from}, ${p.to})` }}
          >
            {/* Decorative icon background */}
            <div className="absolute right-3 bottom-3">{p.icon}</div>

            <div className="relative z-10">
              <h3 className={`text-2xl font-extrabold text-white mb-1 ${p.titleHighlight ? 'text-pink-300' : ''}`}>
                {p.title}
              </h3>
              <p className="text-xs text-white/75 font-medium">{p.sub}</p>
            </div>

            <button
              className={`relative z-10 bg-white text-xs font-bold px-4 py-1.5 rounded-full w-fit hover:opacity-90 transition-opacity ${p.textBtn}`}
            >
              ดูรายละเอียด
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
