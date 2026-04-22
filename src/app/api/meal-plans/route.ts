import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const rows = await prisma.savedMealPlan.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: 'desc' },
  });

  const plans = rows.map((r) => ({
    username: r.userId,
    mp_name: r.mpName,
    mp: r.mp,
    created_at: r.createdAt.toISOString(),
    id: String(r.id),
  }));

  return NextResponse.json({ plans });
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const mealPlanContent = body?.mealPlanContent as string | undefined;
  const planName = body?.planName as string | undefined;

  if (!mealPlanContent?.trim()) {
    return NextResponse.json(
      { error: 'Meal plan content is required' },
      { status: 400 },
    );
  }

  const userId = session.user.id;
  const timestamp = new Date().toISOString().slice(0, 10);
  const mpName =
    planName?.trim() || `Meal Plan (${timestamp})`;

  try {
    const created = await prisma.savedMealPlan.create({
      data: {
        userId,
        mpName,
        mp: mealPlanContent,
      },
    });

    const mealPlan = {
      username: userId,
      mp_name: created.mpName,
      mp: created.mp,
      created_at: created.createdAt.toISOString(),
      id: String(created.id),
    };

    return NextResponse.json({ success: true, mealPlan });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === 'P2002') {
      const uniqueName = `${mpName} (${Date.now()})`;
      const created = await prisma.savedMealPlan.create({
        data: {
          userId,
          mpName: uniqueName,
          mp: mealPlanContent,
        },
      });
      return NextResponse.json({
        success: true,
        mealPlan: {
          username: userId,
          mp_name: created.mpName,
          mp: created.mp,
          created_at: created.createdAt.toISOString(),
          id: String(created.id),
        },
      });
    }
    console.error(e);
    return NextResponse.json(
      { error: 'Failed to save meal plan' },
      { status: 500 },
    );
  }
}
