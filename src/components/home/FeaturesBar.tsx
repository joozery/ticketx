import React from 'react';

const items = [
  {
    title: 'มั่นใจ 100%',
    desc: 'ระบบรักษาความปลอดภัยสูงสุด',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'ชำระเงินปลอดภัย',
    desc: 'รองรับทุกช่องทางการชำระเงิน',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    title: 'บัตรแท้ 100%',
    desc: 'รับประกันบัตรไม่มีปัญหา',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
      </svg>
    ),
  },
  {
    title: 'บริการลูกค้า 24 ชม.',
    desc: 'พร้อมดูแลและช่วยเหลือ',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function FeaturesBar() {
  return (
    <div className="border-t border-gray-100 bg-white">
      <div className="max-w-6xl mx-auto py-10 px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-gray-50 hover:scale-[1.02] group"
            >
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center flex-shrink-0 transition-colors group-hover:bg-red-500 group-hover:text-white">
                {item.icon}
              </div>

              {/* Text */}
              <div className="text-left">
                <h4 className="font-extrabold text-sm text-gray-900 mb-0.5 transition-colors group-hover:text-red-600">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-400 font-medium leading-tight">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
