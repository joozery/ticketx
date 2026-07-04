'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface OrderZone {
  zoneId: string;
  zoneName: string;
  zoneLabel: string;
  price: number;
  quantity: number;
}

interface Order {
  _id: string;
  eventTitle: string;
  eventArtist: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventImage: string;
  zones: OrderZone[];
  total: number;
  status: 'confirmed' | 'cancelled';
  tickets: { ticketId: string }[];
  createdAt: string;
}

export default function MyTicketsPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(d => {
        if (!d.user) { router.push('/login?from=/my-tickets'); return; }
        return fetch('/api/orders');
      })
      .then(r => r?.json())
      .then(d => { if (d?.orders) setOrders(d.orders); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow max-w-3xl mx-auto w-full px-4 py-10">

        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black text-gray-900">บัตรของฉัน</h1>
            <p className="text-sm text-gray-400">ประวัติการจองและบัตรทั้งหมด</p>
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium mb-1">ยังไม่มีบัตร</p>
            <p className="text-sm text-gray-400 mb-6">เริ่มจองบัตรคอนเสิร์ตที่คุณชื่นชอบได้เลย</p>
            <Link href="/" className="bg-red-600 text-white px-6 py-2.5 rounded-xl font-semibold text-sm hover:bg-red-500 transition-colors">
              ดูงานทั้งหมด
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

                {/* Event Image + Info */}
                <div className="flex">
                  <div className="relative w-28 h-28 flex-shrink-0">
                    <Image src={order.eventImage} alt={order.eventTitle} fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/40" />
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{order.eventArtist}</p>
                        <p className="font-black text-gray-900 text-base leading-tight">{order.eventTitle}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{order.eventDate} · {order.eventVenue}</p>
                      </div>
                      <span className={`flex-shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        order.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-500'
                      }`}>
                        {order.status === 'confirmed' ? 'ยืนยันแล้ว' : 'ยกเลิก'}
                      </span>
                    </div>

                    {/* Zones summary */}
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {order.zones.map(z => (
                        <span key={z.zoneId} className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          {z.zoneLabel} × {z.quantity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>{order.tickets.length} ใบ</span>
                    <span className="w-1 h-1 rounded-full bg-gray-300" />
                    <span className="font-black text-gray-900 text-sm">฿{order.total.toLocaleString()}</span>
                  </div>
                  <Link
                    href={`/tickets/${order._id}`}
                    className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                    </svg>
                    ดูบัตร
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
