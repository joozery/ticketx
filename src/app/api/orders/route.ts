import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import Order from '@/lib/models/Order';
import { getSession } from '@/lib/auth';
import { getEvent } from '@/data/events';

function generateTicketId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = 'TKX-';
  for (let i = 0; i < 10; i++) {
    if (i === 5) id += '-';
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return id;
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ message: 'กรุณาเข้าสู่ระบบก่อน' }, { status: 401 });

    const { eventId, zones } = await req.json();

    if (!eventId || !zones?.length)
      return NextResponse.json({ message: 'ข้อมูลไม่ครบถ้วน' }, { status: 400 });

    const event = getEvent(eventId);
    if (!event) return NextResponse.json({ message: 'ไม่พบอีเวนต์นี้' }, { status: 404 });

    // คำนวณราคารวมและสร้าง tickets
    let total = 0;
    const orderZones = [];
    const tickets = [];

    for (const item of zones) {
      if (!item.quantity || item.quantity < 1) continue;
      const zone = event.zones.find(z => z.id === item.zoneId);
      if (!zone) continue;

      total += zone.price * item.quantity;
      orderZones.push({
        zoneId: zone.id,
        zoneName: zone.name,
        zoneLabel: zone.label,
        price: zone.price,
        quantity: item.quantity,
      });

      for (let i = 0; i < item.quantity; i++) {
        tickets.push({
          ticketId: generateTicketId(),
          zoneName: zone.name,
          zoneLabel: zone.label,
          zoneColor: zone.color,
          seatNumber: `${zone.label}${String(Math.floor(Math.random() * 500) + 1).padStart(3, '0')}`,
        });
      }
    }

    if (!orderZones.length) return NextResponse.json({ message: 'กรุณาเลือกที่นั่ง' }, { status: 400 });

    await connectDB();

    const order = await Order.create({
      userId: session.id,
      userName: session.name,
      userEmail: session.email,
      eventId: event.id,
      eventTitle: event.title,
      eventArtist: event.artist,
      eventDate: event.date,
      eventTime: event.time,
      eventVenue: event.venue,
      eventImage: event.image,
      zones: orderZones,
      total,
      status: 'confirmed',
      tickets,
    });

    return NextResponse.json({ orderId: order._id.toString() }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาด กรุณาลองใหม่' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    await connectDB();
    const orders = await Order.find({ userId: session.id }).sort({ createdAt: -1 });
    return NextResponse.json({ orders });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}
