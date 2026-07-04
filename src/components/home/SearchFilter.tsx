import React from 'react';

export default function SearchFilter() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-2 flex items-center gap-0 -mt-8 relative z-30">
        {/* Search Input */}
        <div className="flex-1 flex items-center px-4 py-2">
          <svg className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="ค้นหางานที่คุณสนใจ"
            className="w-full focus:outline-none text-sm text-gray-700 bg-transparent placeholder-gray-400"
          />
        </div>

        <div className="w-px h-8 bg-gray-200 flex-shrink-0" />

        {/* Category Dropdown */}
        <div className="flex items-center justify-between gap-2 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-lg min-w-[160px]">
          <span className="text-sm text-gray-600">หมวดหมู่ทั้งหมด</span>
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <div className="w-px h-8 bg-gray-200 flex-shrink-0" />

        {/* Location Dropdown */}
        <div className="flex items-center justify-between gap-2 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-lg min-w-[160px]">
          <span className="text-sm text-gray-600">สถานที่ทั้งหมด</span>
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        <div className="w-px h-8 bg-gray-200 flex-shrink-0" />

        {/* Date */}
        <div className="flex items-center justify-between gap-2 px-4 py-2 cursor-pointer hover:bg-gray-50 rounded-lg min-w-[140px]">
          <span className="text-sm text-gray-600">วันที่แสดง</span>
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>

        {/* Search Button */}
        <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg text-sm font-semibold transition-colors flex-shrink-0 ml-1">
          ค้นหา
        </button>
      </div>
    </div>
  );
}
