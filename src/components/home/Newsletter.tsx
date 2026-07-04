import React from 'react';

export default function Newsletter() {
  return (
    <div className="bg-[#fcfdff] border-t border-gray-50 py-14">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Info */}
        <div className="flex items-center gap-4 flex-1">
          <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border border-red-100/50">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-gray-900 mb-0.5">
              ไม่พลาดทุกงานที่คุณชื่นชอบ
            </h3>
            <p className="text-sm text-gray-400 font-medium">
              สมัครรับข่าวสารและสิทธิพิเศษก่อนใคร
            </p>
          </div>
        </div>

        {/* Right Side: Input Form */}
        <div className="w-full lg:w-auto flex-shrink-0">
          <div className="relative flex items-center w-full sm:w-[420px] bg-white rounded-full border border-gray-200 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-100 transition-all p-1.5 shadow-sm">
            <input 
              type="email" 
              placeholder="อีเมลของคุณ" 
              className="w-full pl-5 pr-3 py-2 text-sm bg-transparent outline-none text-gray-800 placeholder-gray-400"
            />
            <button className="bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold text-sm px-6 py-2.5 rounded-full transition-all flex-shrink-0 shadow-md shadow-red-600/10">
              สมัครรับข่าวสาร
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
