import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/mongodb';
import User from '@/lib/models/User';
import { signToken, setTokenCookie } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password)
      return NextResponse.json({ message: 'กรุณากรอกอีเมลและรหัสผ่าน' }, { status: 400 });

    await connectDB();

    const user = await User.findOne({ email });
    if (!user)
      return NextResponse.json({ message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' }, { status: 401 });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid)
      return NextResponse.json({ message: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' }, { status: 401 });

    const token = signToken({ id: user._id.toString(), name: user.name, email: user.email });

    return NextResponse.json(
      { message: 'เข้าสู่ระบบสำเร็จ', user: { id: user._id, name: user.name, email: user.email } },
      { status: 200, headers: { 'Set-Cookie': setTokenCookie(token) } }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: 'เกิดข้อผิดพลาด กรุณาลองใหม่' }, { status: 500 });
  }
}
