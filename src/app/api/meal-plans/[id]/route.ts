import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

async function resolvePlan(rawId: string, userId: string) {
  if (/^\d+$/.test(rawId)) {
    return prisma.savedMealPlan.findFirst({
      where: { id: parseInt(rawId, 10), userId },
    });
  }

  const parts = rawId.split('-');
  if (parts.length < 2) {
    return null;
  }
  const nameGuess = parts.slice(1).join('-');

  let row = await prisma.savedMealPlan.findFirst({
    where: { userId, mpName: nameGuess },
  });

  if (!row) {
    row = await prisma.savedMealPlan.findFirst({
      where: {
        userId,
        mpName: { contains: nameGuess, mode: 'insensitive' },
      },
    });
  }

  return row;
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const body = await request.json();
  const newName = body?.mp_name ?? body?.mpName;
  if (!newName?.trim()) {
    return NextResponse.json({ error: 'Name required' }, { status: 400 });
  }

  const plan = await resolvePlan(rawId, session.user.id);
  if (!plan) {
    return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
  }

  const updated = await prisma.savedMealPlan.update({
    where: { id: plan.id },
    data: { mpName: newName.trim() },
  });

  return NextResponse.json({
    username: updated.userId,
    mp_name: updated.mpName,
    mp: updated.mp,
    created_at: updated.createdAt.toISOString(),
    id: String(updated.id),
  });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id: rawId } = await context.params;
  const plan = await resolvePlan(rawId, session.user.id);
  if (!plan) {
    return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
  }

  await prisma.savedMealPlan.delete({ where: { id: plan.id } });
  return NextResponse.json({ success: true });
}
