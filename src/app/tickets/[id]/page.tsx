'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'react-qr-code';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface Ticket {
  ticketId: string;
  zoneName: string;
  zoneLabel: string;
  zoneColor: string;
  seatNumber: string;
}

interface Order {
  _id: string;
  eventTitle: string;
  eventArtist: string;
  eventDate: string;
  eventTime: string;
  eventVenue: string;
  eventImage: string;
  userName: string;
  userEmail: string;
  zones: { zoneId: string; zoneName: string; zoneLabel: string; price: number; quantity: number }[];
  total: number;
  status: string;
  tickets: Ticket[];
  createdAt: string;
}

export default function TicketsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then(r => r.json())
      .then(d => {
        if (d.order) { setOrder(d.order); setExpandedTicket(d.order.tickets[0]?.ticketId ?? null); }
        else setError(d.message ?? 'ไม่พบตั๋ว');
      })
      .catch(() => setError('เกิดข้อผิดพลาด'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-gray-400 text-sm">กำลังโหลดตั๋ว...</p>
      </div>
    </div>
  );

  if (error || !order) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <p className="text-gray-500 mb-4">{error || 'ไม่พบตั๋ว'}</p>
        <Link href="/" className="text-red-600 font-semibold">กลับหน้าแรก</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <div className="flex-grow py-10 px-4">
      <div className="max-w-xl mx-auto">

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-8 text-sm">
          {['เลือกโซน', 'ตรวจสอบ', 'รับตั๋ว'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i <= 2 ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400'}`}>
                ✓
              </div>
              <span className={i === 2 ? 'font-bold text-gray-900' : 'text-gray-400'}>{s}</span>
              {i < 2 && <div className="w-8 h-px bg-gray-200" />}
            </div>
          ))}
        </div>

        {/* Success Banner */}
        <div className="bg-green-50 border border-green-200 rounded-2xl px-5 py-4 flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/>
            </svg>
          </div>
          <div>
            <p className="font-bold text-green-800">การจองสำเร็จ!</p>
            <p className="text-sm text-green-600">บัตรของคุณพร้อมแล้ว {order.tickets.length} ใบ</p>
          </div>
        </div>

        {/* Event Info Card */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-5">
          <div className="relative h-28">
            <Image src={order.eventImage} alt={order.eventTitle} fill className="object-cover object-center" />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 flex items-center px-5">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-widest">{order.eventArtist}</p>
                <p className="text-white font-black text-lg leading-tight">{order.eventTitle}</p>
                <p className="text-white/70 text-xs mt-0.5">{order.eventDate} · {order.eventTime}</p>
              </div>
            </div>
          </div>
          <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-1.5 text-xs text-gray-500">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
            </svg>
            {order.eventVenue}
          </div>
        </div>

        {/* Tickets */}
        <h2 className="font-extrabold text-gray-900 mb-3">บัตรของคุณ ({order.tickets.length} ใบ)</h2>
        <div className="space-y-3 mb-6">
          {order.tickets.map((ticket, idx) => (
            <div key={ticket.ticketId}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

              {/* Ticket Header */}
              <button
                className="w-full flex items-center justify-between px-5 py-4"
                onClick={() => setExpandedTicket(t => t === ticket.ticketId ? null : ticket.ticketId)}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black"
                    style={{ backgroundColor: ticket.zoneColor }}>
                    {ticket.zoneLabel}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900 text-sm">บัตรใบที่ {idx + 1} — {ticket.zoneName}</p>
                    <p className="text-xs text-gray-400 font-mono">{ticket.seatNumber}</p>
                  </div>
                </div>
                <svg className={`w-4 h-4 text-gray-400 transition-transform ${expandedTicket === ticket.ticketId ? 'rotate-180' : ''}`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/>
                </svg>
              </button>

              {/* Ticket QR (expanded) */}
              {expandedTicket === ticket.ticketId && (
                <>
                  {/* Dashed separator */}
                  <div className="mx-5 border-t-2 border-dashed border-gray-200 relative">
                    <div className="absolute -left-8 -top-3.5 w-7 h-7 rounded-full bg-gray-50 border border-gray-100" />
                    <div className="absolute -right-8 -top-3.5 w-7 h-7 rounded-full bg-gray-50 border border-gray-100" />
                  </div>

                  <div className="px-5 py-5 flex flex-col items-center">
                    {/* QR Code */}
                    <div className="bg-white p-4 rounded-2xl border-2 border-gray-100 shadow-sm mb-4">
                      <QRCode value={ticket.ticketId} size={160} />
                    </div>

                    <p className="font-mono text-base font-bold text-gray-800 tracking-widest mb-1">{ticket.ticketId}</p>
                    <p className="text-xs text-gray-400 mb-4">แสดง QR Code นี้ที่ประตูเข้างาน</p>

                    <div className="w-full grid grid-cols-2 gap-3 text-center">
                      {[
                        { label: 'โซน', value: ticket.zoneName },
                        { label: 'ที่นั่ง', value: ticket.seatNumber },
                        { label: 'ผู้ถือบัตร', value: order.userName },
                        { label: 'วันงาน', value: order.eventDate },
                      ].map(item => (
                        <div key={item.label} className="bg-gray-50 rounded-xl py-2.5 px-3">
                          <p className="text-[10px] text-gray-400 mb-0.5">{item.label}</p>
                          <p className="text-xs font-bold text-gray-800 truncate">{item.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold text-sm hover:border-gray-300 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
            </svg>
            พิมพ์ตั๋ว
          </button>
          <Link href="/" className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-colors">
            กลับหน้าแรก
          </Link>
        </div>

        <p className="text-xs text-gray-400 text-center mt-4">Order ID: {order._id}</p>
      </div>
      </div>
      <Footer />
    </div>
  );
}
