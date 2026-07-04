import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      {/* Main Footer */}
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Col 1 — Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <span className="text-2xl font-extrabold tracking-tight">TICKET</span>
              <span className="text-2xl font-extrabold text-red-500">X</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              แพลตฟอร์มจำหน่ายบัตรออนไลน์ที่ดีที่สุด สำหรับคอนเสิร์ต กีฬา ท่องเที่ยว และกิจกรรมทุกประเภท
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors group">
                <svg className="w-4 h-4 fill-gray-400 group-hover:fill-white" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              {/* Instagram */}
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors group">
                <svg className="w-4 h-4 stroke-gray-400 group-hover:stroke-white fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* Twitter / X */}
              <a href="#" aria-label="X (Twitter)" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors group">
                <svg className="w-4 h-4 fill-gray-400 group-hover:fill-white" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              {/* YouTube */}
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors group">
                <svg className="w-4 h-4 fill-gray-400 group-hover:fill-white" viewBox="0 0 24 24">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12z" />
                </svg>
              </a>
              {/* TikTok */}
              <a href="#" aria-label="TikTok" className="w-9 h-9 rounded-full bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors group">
                <svg className="w-4 h-4 fill-gray-400 group-hover:fill-white" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 — เกี่ยวกับเรา */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 flex items-center gap-2">
              <span className="w-1 h-4 bg-red-500 rounded-full inline-block"></span>
              เกี่ยวกับเรา
            </h4>
            <ul className="space-y-3">
              {['เกี่ยวกับ TICKETX', 'ร่วมงานกับเรา', 'ข่าวสาร', 'ติดต่อเรา'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2 group">
                    <svg className="w-3 h-3 text-gray-600 group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — ช่วยเหลือ */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 flex items-center gap-2">
              <span className="w-1 h-4 bg-red-500 rounded-full inline-block"></span>
              ช่วยเหลือ
            </h4>
            <ul className="space-y-3">
              {['วิธีการสั่งซื้อ', 'การชำระเงิน', 'การจัดส่งบัตร', 'คำถามที่พบบ่อย'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-red-400 transition-colors flex items-center gap-2 group">
                    <svg className="w-3 h-3 text-gray-600 group-hover:text-red-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — App Download */}
          <div>
            <h4 className="font-bold text-sm text-white mb-5 flex items-center gap-2">
              <span className="w-1 h-4 bg-red-500 rounded-full inline-block"></span>
              ดาวน์โหลดแอปพลิเคชัน
            </h4>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">ซื้อง่าย จ่ายไว ไม่พลาดทุกความสนุก</p>

            {/* App Store */}
            <a href="#" className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-xl px-4 py-3 mb-3 transition-all group">
              <svg className="w-7 h-7 fill-white flex-shrink-0" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div>
                <div className="text-[10px] text-gray-400 group-hover:text-gray-300">Download on the</div>
                <div className="text-sm font-bold text-white">App Store</div>
              </div>
            </a>

            {/* Google Play */}
            <a href="#" className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-500 rounded-xl px-4 py-3 transition-all group">
              <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24">
                <path d="M3.18 23.76c.37.21.8.22 1.19.04l11.5-6.58-2.5-2.5-10.19 9.04z" fill="#EA4335"/>
                <path d="M.48 1.13C.18 1.52 0 2.06 0 2.74v18.52c0 .68.18 1.22.48 1.61l.09.08 10.38-10.38v-.24L.57 1.05l-.09.08z" fill="#4285F4"/>
                <path d="M22.56 10.34L19.68 8.7l-2.82 2.82 2.82 2.82 2.89-1.65c.82-.47.82-1.23-.01-1.35z" fill="#FBBC05"/>
                <path d="M4.37.2L15.87 6.78l-2.5 2.5L3.18.24C3.55.06 3.99.07 4.37.2z" fill="#34A853"/>
              </svg>
              <div>
                <div className="text-[10px] text-gray-400 group-hover:text-gray-300">Get it on</div>
                <div className="text-sm font-bold text-white">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-500">© 2025 TICKETX. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['ข้อกำหนดและเงื่อนไข', 'นโยบายความเป็นส่วนตัว', 'นโยบายการคืนเงิน'].map((item) => (
              <a key={item} href="#" className="text-xs text-gray-500 hover:text-red-400 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
