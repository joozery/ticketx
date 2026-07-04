'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { getEvent, type Zone } from '@/data/events';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// ── helpers ──────────────────────────────────────────────────────────
function luminance(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}
const needsDark = (hex: string) => luminance(hex) > 0.52;

// ── IMPACT Arena section layout (mirrors the HTML reference) ─────────
interface Sec {
  id: string;
  price: number;
  x: number; y: number; w: number; h: number;
  fs?: number;
  clipTL?: boolean;
  clipTR?: boolean;
  tail?: { x: number; y: number; w: number; h: number };
}

const IMPACT_SECTIONS: Sec[] = [
  // 1FL row 1
  { id: 'L1C', x: 150, y: 96,  w: 44,  h: 30, price: 2300, fs: 11, clipTL: true },
  { id: 'L1B', x: 150, y: 126, w: 44,  h: 44, price: 2300, fs: 13 },
  { id: 'L1A', x: 196, y: 96,  w: 74,  h: 74, price: 2500, fs: 16 },
  { id: 'C1',  x: 290, y: 96,  w: 140, h: 74, price: 3500, fs: 18 },
  { id: 'R1A', x: 450, y: 96,  w: 74,  h: 74, price: 2500, fs: 16 },
  { id: 'R1C', x: 526, y: 96,  w: 44,  h: 30, price: 2300, fs: 11, clipTR: true },
  { id: 'R1B', x: 526, y: 126, w: 44,  h: 44, price: 2300, fs: 13 },
  // 1FL row 2 strips
  { id: '', x: 150, y: 186, w: 120, h: 10, price: 2500 },
  { id: 'L2C', x: 150, y: 196, w: 38,  h: 58, price: 1800, fs: 12 },
  { id: 'L2B', x: 190, y: 196, w: 80,  h: 58, price: 2300, fs: 15 },
  { id: '', x: 290, y: 186, w: 140, h: 10, price: 3500 },
  { id: 'C2',  x: 290, y: 196, w: 140, h: 58, price: 3000, fs: 18 },
  { id: '', x: 450, y: 186, w: 120, h: 10, price: 2500 },
  { id: 'R2B', x: 450, y: 196, w: 80,  h: 58, price: 2300, fs: 15 },
  { id: 'R2C', x: 532, y: 196, w: 38,  h: 58, price: 1800, fs: 12 },
  // 1FL row 3
  { id: 'L3C', x: 150, y: 272, w: 38,  h: 34, price: 1800, fs: 12 },
  { id: 'L3B', x: 190, y: 272, w: 80,  h: 34, price: 2300, fs: 13 },
  { id: '', x: 290, y: 272, w: 140, h: 8,  price: 2500 },
  { id: 'C3',  x: 290, y: 280, w: 140, h: 26, price: 2300, fs: 13 },
  { id: 'R3B', x: 450, y: 272, w: 80,  h: 34, price: 2300, fs: 13 },
  { id: 'R3C', x: 532, y: 272, w: 38,  h: 34, price: 1800, fs: 12 },
  // 1FL row 4
  { id: 'L4', x: 150, y: 322, w: 120, h: 46, price: 1500, fs: 16 },
  { id: 'C4', x: 290, y: 322, w: 140, h: 32, price: 1500, fs: 15 },
  { id: 'R4', x: 450, y: 322, w: 120, h: 32, price: 1500, fs: 15,
    tail: { x: 470, y: 354, w: 100, h: 14 } },
  // 2FL bands
  { id: '', x: 150, y: 412, w: 120, h: 14, price: 1800 },
  { id: '', x: 150, y: 426, w: 120, h: 14, price: 1500 },
  { id: '', x: 290, y: 412, w: 140, h: 14, price: 2300 },
  { id: '', x: 290, y: 426, w: 140, h: 14, price: 1500 },
  { id: '', x: 450, y: 412, w: 120, h: 14, price: 1800 },
  { id: '', x: 450, y: 426, w: 120, h: 14, price: 1500 },
  // 2FL main
  { id: 'L5', x: 150, y: 452, w: 120, h: 64, price: 1000, fs: 22 },
  { id: '', x: 290, y: 452, w: 140, h: 22, price: 1500 },
  { id: 'C5', x: 290, y: 474, w: 140, h: 42, price: 1000, fs: 22 },
  { id: 'R5', x: 450, y: 452, w: 120, h: 64, price: 1000, fs: 22 },
  // 2FL back strips (zone-600)
  { id: '', x: 150, y: 520, w: 120, h: 16, price: 600 },
  { id: '', x: 290, y: 520, w: 140, h: 16, price: 600 },
  { id: '', x: 450, y: 520, w: 120, h: 16, price: 600 },
  { id: '', x: 150, y: 552, w: 120, h: 14, price: 600 },
  { id: '', x: 290, y: 552, w: 140, h: 14, price: 600 },
  { id: '', x: 450, y: 552, w: 120, h: 14, price: 600 },
];

export default function EventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const event = getEvent(id);

  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [qty, setQty] = useState(1);
  const [dimming, setDimming] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // ไม่ pre-select zone — ให้ทุก section สว่างปกติตอนเปิดหน้า
  useEffect(() => {
    if (event) setSelectedZone(null);
  }, [event]);

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-gray-400">ไม่พบอีเวนต์นี้</p>
      </div>
    );
  }

  const priceToZone: Record<number, Zone> = Object.fromEntries(
    event.zones.map(z => [z.price, z])
  );
  const is8zone = event.zones.length >= 7;

  const getZ = (price: number) => priceToZone[price];
  const colorOf = (price: number) => getZ(price)?.color ?? '#444';
  const zidOf = (price: number) => getZ(price)?.id ?? '';

  const sectionOp = (price: number) => {
    if (!dimming && !selectedZone) return 1;
    const zid = zidOf(price);
    if (dimming) return zid === hoveredId ? 1 : 0.18;
    // after zone selected: dim all except selected
    return zid === selectedZone?.id ? 1 : 0.22;
  };
  const sectionFilter = (price: number): string => {
    if (!dimming && !selectedZone) return 'none';
    const zid = zidOf(price);
    if (dimming) return zid === hoveredId ? 'none' : 'saturate(0.25)';
    return zid === selectedZone?.id ? 'none' : 'saturate(0.25)';
  };

  const pickPrice = (price: number) => {
    const z = getZ(price);
    if (z) { setSelectedZone(z); setQty(cart[z.id] ?? 1); }
  };

  const updateQty = (delta: number) => {
    const next = Math.max(1, Math.min(10, qty + delta));
    setQty(next);
    if (selectedZone) setCart(c => ({ ...c, [selectedZone.id]: next }));
  };

  const totalQty = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleBooking = async () => {
    setLoading(true);
    const res = await fetch('/api/auth/me');
    if (!res.ok) { router.push(`/login?from=/events/${id}`); return; }
    const finalCart = selectedZone ? { ...cart, [selectedZone.id]: qty } : cart;
    const zones = Object.entries(finalCart)
      .filter(([, q]) => q > 0)
      .map(([zoneId, quantity]) => ({ zoneId, quantity }));
    if (!zones.length) { setLoading(false); return; }
    sessionStorage.setItem('checkout', JSON.stringify({ eventId: id, zones }));
    router.push('/checkout');
  };

  // ── SVG section renderer ──────────────────────────────────────────
  const renderSec = (sec: Sec, key: string) => {
    const color = colorOf(sec.price);
    const zid = zidOf(sec.price);
    const isAct = selectedZone?.id === zid;
    const op = sectionOp(sec.price);
    const filt = sectionFilter(sec.price);
    const stroke = isAct ? '#ffffff' : '#0b0b10';
    const sw = isAct ? 2.5 : 1.5;
    const txtFill = needsDark(color) ? '#111' : '#fff';

    const commonStyle = { filter: filt, transition: 'opacity 0.18s, filter 0.18s' };

    let shape: React.ReactNode;
    if (sec.clipTL) {
      const { x, y, w, h } = sec;
      shape = <polygon
        points={`${x+14},${y} ${x+w},${y} ${x+w},${y+h} ${x},${y+h} ${x},${y+14}`}
        fill={color} stroke={stroke} strokeWidth={sw} opacity={op} style={commonStyle} />;
    } else if (sec.clipTR) {
      const { x, y, w, h } = sec;
      shape = <polygon
        points={`${x},${y} ${x+w-14},${y} ${x+w},${y+14} ${x+w},${y+h} ${x},${y+h}`}
        fill={color} stroke={stroke} strokeWidth={sw} opacity={op} style={commonStyle} />;
    } else {
      shape = <rect x={sec.x} y={sec.y} width={sec.w} height={sec.h} rx={2}
        fill={color} stroke={stroke} strokeWidth={sw} opacity={op} style={commonStyle} />;
    }

    return (
      <g key={key} style={{ cursor: 'pointer' }}
        onClick={() => pickPrice(sec.price)}
        onMouseEnter={() => { setHoveredId(zid); setDimming(true); }}
        onMouseLeave={() => { setHoveredId(null); setDimming(false); }}>
        {shape}
        {sec.tail && (
          <rect x={sec.tail.x} y={sec.tail.y} width={sec.tail.w} height={sec.tail.h} rx={2}
            fill={color} stroke={stroke} strokeWidth={sw} opacity={op} style={commonStyle} />
        )}
        {sec.id && sec.fs && (
          <text x={sec.x + sec.w/2} y={sec.y + sec.h/2 + 1}
            textAnchor="middle" dominantBaseline="central"
            fill={txtFill} fontSize={sec.fs} fontWeight="800"
            style={{ pointerEvents: 'none', fontFamily: 'system-ui, sans-serif' }}>
            {sec.id}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="min-h-screen bg-[#0b0b10] text-white flex flex-col">
      <Navbar />

      {/* Hero */}
      <div className="relative w-full h-[240px] md:h-[300px] overflow-hidden">
        <Image src={event.image} alt={event.title} fill className="object-cover object-center opacity-55" priority />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, #0b0b10 0%, rgba(11,11,16,0.55) 55%, transparent 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 max-w-7xl mx-auto px-6 pb-8">
          <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.3em] mb-1">{event.artist}</p>
          <h1 className="text-white font-black text-3xl md:text-4xl leading-[1.05] mb-2">{event.title}</h1>
          <p className="text-white/40 text-sm mb-4">{event.subtitle}</p>
          <div className="flex flex-wrap gap-3 text-xs text-white/60">
            <span className="flex items-center gap-1.5 border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {event.date} · {event.time}
            </span>
            <span className="flex items-center gap-1.5 border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <svg className="w-3.5 h-3.5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.venue}
            </span>
          </div>
        </div>
      </div>

      {/* Hint */}
      <p className="text-center text-[#8a8a96] text-sm italic py-5">
        กรุณาคลิกที่ภาพเพื่อเลือกโซนที่นั่ง
      </p>

      {/* Main Layout */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 md:px-6 pb-36">
        <div className="flex gap-7 flex-wrap lg:flex-nowrap justify-center items-start">

          {/* ── SVG Map ── */}
          <div className="flex-1 min-w-[320px] max-w-[760px]">
            {is8zone ? (
              <svg viewBox="0 0 720 620" xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto" aria-label="ผังที่นั่ง">

                {/* Stage */}
                <rect x={250} y={18} width={220} height={44} rx={4} fill="#ffffff" />
                <text x={360} y={46} textAnchor="middle" dominantBaseline="central"
                  fill="#111" fontSize={24} fontWeight="800" letterSpacing="7"
                  style={{ fontFamily: 'system-ui, sans-serif' }}>STAGE</text>

                {/* 1FL tag */}
                <rect x={88} y={214} width={48} height={26} rx={3} fill="#fff" />
                <text x={112} y={230} textAnchor="middle" dominantBaseline="central"
                  fill="#111" fontSize={15} fontWeight="800"
                  style={{ fontFamily: 'system-ui, sans-serif' }}>1FL.</text>

                {/* 2FL tag */}
                <rect x={88} y={452} width={48} height={26} rx={3} fill="#fff" />
                <text x={112} y={468} textAnchor="middle" dominantBaseline="central"
                  fill="#111" fontSize={15} fontWeight="800"
                  style={{ fontFamily: 'system-ui, sans-serif' }}>2FL.</text>

                {/* Floor divider */}
                <line x1={150} y1={392} x2={570} y2={392} stroke="#3a3a4a" strokeWidth={1.5} />

                {/* Sections */}
                {IMPACT_SECTIONS.map((sec, i) => renderSec(sec, `s${i}`))}
              </svg>
            ) : (
              /* ── Simple fan map for 5-zone events ── */
              <svg viewBox="0 0 680 480" xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto" aria-label="ผังที่นั่ง">
                <rect x={230} y={18} width={220} height={44} rx={4} fill="#ffffff" />
                <text x={340} y={46} textAnchor="middle" dominantBaseline="central"
                  fill="#111" fontSize={22} fontWeight="800" letterSpacing="6"
                  style={{ fontFamily: 'system-ui, sans-serif' }}>STAGE</text>

                {event.zones.map((zone, i) => {
                  const pad = i * 14;
                  const x = 100 + pad; const w = 480 - pad * 2;
                  const y = 80 + i * 78; const h = 66;
                  const isAct = selectedZone?.id === zone.id;
                  const txt = needsDark(zone.color) ? '#111' : '#fff';
                  const dimmingThisZone = dimming && zone.id !== hoveredId && !isAct;
                  return (
                    <g key={zone.id} style={{ cursor: 'pointer' }}
                      onClick={() => { setSelectedZone(zone); setQty(cart[zone.id] ?? 1); }}
                      onMouseEnter={() => { setHoveredId(zone.id); setDimming(true); }}
                      onMouseLeave={() => { setHoveredId(null); setDimming(false); }}>
                      <rect x={x} y={y} width={w} height={h} rx={4}
                        fill={zone.color}
                        stroke={isAct ? '#fff' : '#0b0b10'} strokeWidth={isAct ? 2.5 : 1.5}
                        opacity={dimmingThisZone ? 0.15 : 1}
                        style={{ filter: dimmingThisZone ? 'saturate(0.2)' : 'none', transition: 'opacity 0.18s, filter 0.18s' }} />
                      <text x={x + w/2} y={y + h/2 - 8} textAnchor="middle" dominantBaseline="central"
                        fill={txt} fontSize={20} fontWeight="800"
                        style={{ pointerEvents: 'none', fontFamily: 'system-ui, sans-serif' }}>
                        {zone.label}
                      </text>
                      <text x={x + w/2} y={y + h/2 + 13} textAnchor="middle" dominantBaseline="central"
                        fill={txt} fontSize={13} fontWeight="600" opacity={0.75}
                        style={{ pointerEvents: 'none', fontFamily: 'system-ui, sans-serif' }}>
                        ฿{zone.price.toLocaleString()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* ── Pricing Panel ── */}
          <aside className="flex-none w-full lg:w-[300px] bg-white rounded-[22px] text-[#111118] p-6 shadow-2xl shadow-black/50">
            <h2 className="text-[22px] font-black tracking-[0.3em] mb-4 font-mono">PRICING</h2>

            <div className="space-y-0.5">
              {event.zones.map(zone => {
                const isAct = selectedZone?.id === zone.id;
                return (
                  <div key={zone.id}
                    className="flex items-center gap-3 px-2 py-2 rounded-[10px] cursor-pointer transition-all duration-150"
                    style={{
                      background: isAct ? '#f1f1f5' : 'transparent',
                      transform: isAct ? 'translateX(3px)' : 'none',
                    }}
                    onClick={() => { setSelectedZone(zone); setQty(cart[zone.id] ?? 1); }}
                    onMouseEnter={() => { setHoveredId(zone.id); setDimming(true); }}
                    onMouseLeave={() => { setHoveredId(null); setDimming(false); }}>
                    <span className="w-[86px] h-[26px] rounded-[5px] flex-none"
                      style={{ background: zone.color }} />
                    <span className="text-[20px] font-bold tabular-nums font-mono">
                      {zone.price.toLocaleString()}
                      <span className="text-[11px] text-[#8a8a96] font-semibold ml-1 tracking-wider">THB</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-[#e8e8ee]">
              <span className="inline-block bg-[#111] text-white text-[11px] px-2.5 py-1 rounded mb-2 tracking-wide">
                เงื่อนไขการเข้าชม
              </span>
              <ul className="text-[12.5px] text-[#44444e] leading-[1.7] list-disc ml-4 space-y-0.5">
                <li>ขอสงวนสิทธิ์ 1 ที่นั่ง ต่อ 1 ผู้ชม</li>
                <li>สำหรับลูกค้าที่นั่งรถเข็น โปรดแจ้งที่จุดจำหน่าย หรือทางคอลเซ็นเตอร์ ก่อนการซื้อบัตร</li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      {/* ── Floating Booking Bar ── */}
      <div className="fixed left-1/2 bottom-[18px] z-50"
        style={{
          transform: selectedZone
            ? 'translateX(-50%) translateY(0)'
            : 'translateX(-50%) translateY(180%)',
          transition: 'transform 0.35s cubic-bezier(0.2, 0.9, 0.25, 1.2)',
          width: 'min(600px, 92vw)',
        }}>
        <div className="bg-[#16161f] border border-[#2c2c3a] rounded-[18px] px-5 py-3.5
                        flex items-center gap-4 flex-wrap shadow-[0_18px_50px_rgba(0,0,0,0.6)]">

          {selectedZone && (
            <div className="flex items-center gap-2.5">
              <span className="w-4 h-4 rounded-[4px] flex-none"
                style={{ background: selectedZone.color }} />
              <div>
                <div className="font-black text-[20px] leading-none font-mono">
                  {selectedZone.label}
                </div>
                <div className="text-[#8a8a96] text-[13px]">
                  ฿{selectedZone.price.toLocaleString()} / ที่นั่ง
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 ml-auto">
            <button onClick={() => updateQty(-1)}
              className="w-[34px] h-[34px] rounded-[10px] border border-[#3a3a4c] bg-[#20202c]
                         hover:bg-[#2b2b3a] text-white text-[18px] cursor-pointer transition-colors
                         flex items-center justify-center">
              −
            </button>
            <span className="text-[18px] font-semibold w-6 text-center tabular-nums">{qty}</span>
            <button onClick={() => updateQty(1)}
              className="w-[34px] h-[34px] rounded-[10px] border border-[#3a3a4c] bg-[#20202c]
                         hover:bg-[#2b2b3a] text-white text-[18px] cursor-pointer transition-colors
                         flex items-center justify-center">
              +
            </button>
          </div>

          {selectedZone && (
            <div className="font-black text-[20px] text-[#ffe600] font-mono">
              ฿{(selectedZone.price * qty).toLocaleString()}
            </div>
          )}

          <button onClick={handleBooking} disabled={loading}
            className="bg-[#ffe600] text-[#111] border-none rounded-xl px-5 py-2.5
                       font-semibold text-[15px] cursor-pointer transition-all
                       hover:brightness-110 disabled:opacity-50 whitespace-nowrap">
            {loading ? '...' : totalQty > 0 ? `จองบัตร (${totalQty} ใบ)` : 'เลือกที่นั่ง'}
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
