'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getEvent, type Zone } from '@/data/events';
import Navbar from '@/components/layout/Navbar';

interface CartItem { zoneId: string; quantity: number }
interface CheckoutData { eventId: string; zones: CartItem[] }

export default function CheckoutPage() {
  const router = useRouter();
  const [data, setData] = useState<CheckoutData | null>(null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const raw = sessionStorage.getItem('checkout');
    if (!raw) { router.push('/'); return; }
    setData(JSON.parse(raw));

    fetch('/api/auth/me').then(r => r.json()).then(d => {
      if (!d.user) { router.push('/login?from=/checkout'); return; }
      setUser(d.user);
    });
  }, [router]);

  if (!data) return null;

  const event = getEvent(data.eventId);
  if (!event) return null;

  const selectedZones: (Zone & { quantity: number })[] = data.zones
    .filter(i => i.quantity > 0)
    .map(i => {
      const zone = event.zones.find(z => z.id === i.zoneId)!;
      return { ...zone, quantity: i.quantity };
    });

  const total = selectedZones.reduce((s, z) => s + z.price * z.quantity, 0);
  const totalQty = selectedZones.reduce((s, z) => s + z.quantity, 0);

  const handleConfirm = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: data.eventId, zones: data.zones }),
      });
      const json = await res.json();
      if (!res.ok) { setError(json.message); return; }
      sessionStorage.removeItem('checkout');
      router.push(`/tickets/${json.orderId}`);
    } catch {
      setError('เกิดข้อผิดพลาด กรุณาลองใหม่');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-10 px-4">
      <div className="max-w-2xl mx-auto">

        {/* Steps */}
        <div className="flex items-center justify-center gap-2 mb-8 text-sm">
          {['เลือกโซน', 'ตรวจสอบ', 'รับตั๋ว'].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i === 1 ? 'bg-red-600 text-white' : i < 1 ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-400'}`}>
                {i < 1 ? '✓' : i + 1}
              </div>
              <span className={i === 1 ? 'font-bold text-gray-900' : 'text-gray-400'}>{s}</span>
              {i < 2 && <div className="w-8 h-px bg-gray-200" />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">

          {/* Event Header */}
          <div className="relative h-32 overflow-hidden">
            <Image src={event.image} alt={event.title} fill className="object-cover object-center" />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 flex items-center px-6 gap-4">
              <div>
                <p className="text-white/60 text-xs uppercase tracking-widest">{event.artist}</p>
                <p className="text-white font-black text-xl">{event.title}</p>
                <p className="text-white/70 text-xs mt-0.5">{event.date} · {event.venue}</p>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {/* ผู้ซื้อ */}
            {user && (
              <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">ข้อมูลผู้ซื้อ</h3>
                <div className="bg-gray-50 rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-red-600 text-white font-black text-sm flex items-center justify-center flex-shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-400">{user.email}</p>
                  </div>
                </div>
              </div>
            )}

            {/* รายการโซน */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">รายการที่นั่ง</h3>
              <div className="space-y-2.5">
                {selectedZones.map(zone => (
                  <div key={zone.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-black"
                        style={{ backgroundColor: zone.color }}>{zone.label}</div>
                      <div>
                        <p className="font-bold text-sm text-gray-900">{zone.name}</p>
                        <p className="text-xs text-gray-400">฿{zone.price.toLocaleString()} × {zone.quantity} ที่นั่ง</p>
                      </div>
                    </div>
                    <p className="font-black text-gray-900">฿{(zone.price * zone.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ยอดรวม */}
            <div className="border-t border-gray-100 pt-4">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-gray-500">จำนวนบัตร</span>
                <span className="font-bold text-gray-700">{totalQty} ใบ</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">ยอดชำระทั้งหมด</span>
                <span className="font-black text-2xl text-red-600">฿{total.toLocaleString()}</span>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl px-4 py-3">
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => router.back()}
                className="flex-1 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:border-gray-300 transition-colors"
              >
                ย้อนกลับ
              </button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="flex-[2] py-3.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-bold transition-all hover:shadow-lg hover:shadow-red-600/20 active:scale-[0.98]"
              >
                {loading ? 'กำลังยืนยัน...' : 'ยืนยันการจอง'}
              </button>
            </div>

            <p className="text-xs text-gray-400 text-center">
              การยืนยันถือว่าคุณยอมรับ <span className="text-red-500">เงื่อนไขการจอง</span> ของ TICKETX
            </p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
