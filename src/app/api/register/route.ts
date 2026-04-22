import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = body?.email;
    const password = body?.password;

    if (!email || !password || typeof email !== 'string') {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 },
      );
    }

    if (String(password).length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters' },
        { status: 400 },
      );
    }

    const hash = await bcrypt.hash(String(password), 12);

    await prisma.user.create({
      data: {
        email: email.toLowerCase().trim(),
        password: hash,
      },
    });

    return NextResponse.json({ success: true });
  } catch (e) {
    if (
      e instanceof Prisma.PrismaClientKnownRequestError &&
      e.code === 'P2002'
    ) {
      return NextResponse.json(
        { error: 'This email is already registered' },
        { status: 409 },
      );
    }
    console.error('Register error:', e);
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 },
    );
  }
}
