'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const navLinks = [
  { label: 'หน้าแรก' },
  { label: 'ทุกงานแสดง' },
  { label: 'สินค้าที่ระลึก' },
  { label: 'วาไรตี้' },
  { label: 'โปรโมชั่น' },
];

interface User { id: string; name: string; email: string }

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState(0);
  const [user, setUser] = useState<User | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ดึงข้อมูล user จาก session
  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(d => setUser(d.user ?? null))
      .catch(() => setUser(null));
  }, []);

  // ปิด dropdown เมื่อคลิกนอก
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setDropdownOpen(false);
    router.push('/');
    router.refresh();
  };

  // อักษรแรกของชื่อสำหรับ avatar
  const initial = user?.name?.charAt(0).toUpperCase() ?? '';

  return (
    <nav
      className="sticky top-0 z-50 w-full transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,1)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 20px rgba(0,0,0,0.08)' : '0 1px 0 rgba(0,0,0,0.08)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between py-3.5">

        {/* Logo */}
        <Link href="/" className="flex items-center space-x-0.5 cursor-pointer group">
          <span className="text-2xl font-black tracking-tight text-gray-900 transition-transform duration-200 group-hover:scale-105">
            TICKET
          </span>
          <span
            className="text-2xl font-black text-red-600 transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(220,38,38,0.6)]"
            style={{ display: 'inline-block' }}
          >
            X
          </span>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex items-center space-x-1 text-sm font-medium text-gray-700">
          {navLinks.map((link, i) => (
            <li key={i}>
              <button
                onClick={() => setActiveLink(i)}
                className="relative px-3 py-2 rounded-md group transition-colors duration-200 hover:text-red-600"
                style={{ color: activeLink === i ? '#dc2626' : undefined }}
              >
                {link.label}
                <span
                  className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-red-600 rounded-full transition-all duration-300 origin-left"
                  style={{ transform: activeLink === i ? 'scaleX(1)' : 'scaleX(0)', opacity: activeLink === i ? 1 : 0 }}
                />
                {activeLink !== i && (
                  <span className="absolute bottom-0.5 left-3 right-3 h-[2px] bg-red-300 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center space-x-3">

          {/* Search */}
          <div className="relative hidden lg:block group">
            <input
              type="text"
              placeholder="ค้นหางาน, ศิลปิน, หมวดหมู่"
              className="pl-4 pr-10 py-2 bg-gray-100 rounded-full text-sm outline-none w-56 transition-all duration-300 focus:w-72 focus:bg-white focus:ring-2 focus:ring-red-500/30 focus:shadow-[0_0_0_3px_rgba(220,38,38,0.08)]"
            />
            <svg className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 transition-colors duration-200 group-focus-within:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Cart */}
          <button className="relative p-2 text-gray-600 hover:text-red-600 transition-all duration-200 hover:scale-110 active:scale-95">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="absolute top-0.5 right-0.5 bg-red-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center leading-none">1</span>
          </button>

          {/* Auth: Login or User Menu */}
          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(o => !o)}
                className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full hover:bg-gray-100 transition-colors group"
              >
                <div className="w-8 h-8 rounded-full bg-red-600 text-white text-sm font-black flex items-center justify-center flex-shrink-0">
                  {initial}
                </div>
                <span className="text-sm font-semibold text-gray-800 max-w-[100px] truncate">{user.name}</span>
                <svg className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-gray-100 mb-1">
                    <p className="text-sm font-bold text-gray-900 truncate">{user.name}</p>
                    <p className="text-xs text-gray-400 truncate">{user.email}</p>
                  </div>
                  {[
                    { label: 'บัตรของฉัน', href: '/my-tickets', icon: 'M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z' },
                    { label: 'โปรไฟล์', href: '/profile', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
                  ].map(item => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setDropdownOpen(false)}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-red-600 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                      </svg>
                      {item.label}
                    </Link>
                  ))}
                  <div className="border-t border-gray-100 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      ออกจากระบบ
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="relative overflow-hidden bg-red-600 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-[0_4px_16px_rgba(220,38,38,0.4)] active:scale-95 group"
            >
              <span className="relative z-10">เข้าสู่ระบบ / สมัครสมาชิก</span>
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
