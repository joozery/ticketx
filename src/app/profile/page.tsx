'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface User { id: string; name: string; email: string }

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [orderCount, setOrderCount] = useState(0);
  const [ticketCount, setTicketCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(d => {
        if (!d.user) { router.push('/login?from=/profile'); return null; }
        setUser(d.user);
        return fetch('/api/orders');
      })
      .then(r => r?.json())
      .then(d => {
        if (!d?.orders) return;
        setOrderCount(d.orders.length);
        setTicketCount(d.orders.reduce((s: number, o: { tickets: unknown[] }) => s + o.tickets.length, 0));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );

  if (!user) return null;

  const initial = user.name.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow max-w-xl mx-auto w-full px-4 py-10">

        {/* Profile Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 px-6 py-8 flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-red-600 text-white text-2xl font-black flex items-center justify-center flex-shrink-0">
              {initial}
            </div>
            <div>
              <p className="text-white font-black text-xl">{user.name}</p>
              <p className="text-white/50 text-sm mt-0.5">{user.email}</p>
              <span className="inline-block mt-2 bg-white/10 text-white/70 text-[10px] font-bold px-2.5 py-0.5 rounded-full tracking-wider">
                TICKETX MEMBER
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 divide-x divide-gray-100">
            <div className="px-6 py-4 text-center">
              <p className="text-2xl font-black text-gray-900">{orderCount}</p>
              <p className="text-xs text-gray-400 mt-0.5">การจองทั้งหมด</p>
            </div>
            <div className="px-6 py-4 text-center">
              <p className="text-2xl font-black text-gray-900">{ticketCount}</p>
              <p className="text-xs text-gray-400 mt-0.5">บัตรที่มี</p>
            </div>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
          <div className="px-5 py-4 border-b border-gray-100">
            <p className="text-xs font-black text-gray-400 uppercase tracking-widest">ข้อมูลบัญชี</p>
          </div>
          <div className="divide-y divide-gray-50">
            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">ชื่อ</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{user.name}</p>
              </div>
            </div>
            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">อีเมล</p>
                <p className="font-semibold text-gray-900 text-sm mt-0.5">{user.email}</p>
              </div>
            </div>
            <div className="px-5 py-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">รหัสสมาชิก</p>
                <p className="font-mono text-xs text-gray-500 mt-0.5 truncate max-w-[200px]">{user.id}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
          <Link href="/my-tickets"
            className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors border-b border-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-800">บัตรของฉัน</span>
            </div>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/"
            className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-gray-800">หน้าแรก</span>
            </div>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Logout */}
        <button onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-red-100
                     text-red-600 font-bold text-sm hover:bg-red-50 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          ออกจากระบบ
        </button>
      </div>
      <Footer />
    </div>
  );
}
