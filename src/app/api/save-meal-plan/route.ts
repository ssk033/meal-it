import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 },
      );
    }

    const body = await request.json();
    const { userId, mealPlanContent, planName } = body;

    if (!mealPlanContent) {
      return NextResponse.json(
        { success: false, error: 'Meal plan content is required' },
        { status: 400 },
      );
    }

    if (userId && userId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'User mismatch' },
        { status: 403 },
      );
    }

    const ownerId = session.user.id;
    const timestamp = new Date().toISOString().slice(0, 10);
    const mpName =
      planName?.trim() || `Meal Plan (${timestamp})`;

    try {
      const created = await prisma.savedMealPlan.create({
        data: {
          userId: ownerId,
          mpName,
          mp: mealPlanContent,
        },
      });

      const mealPlan = {
        username: ownerId,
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
            userId: ownerId,
            mpName: uniqueName,
            mp: mealPlanContent,
          },
        });
        return NextResponse.json({
          success: true,
          mealPlan: {
            username: ownerId,
            mp_name: created.mpName,
            mp: created.mp,
            created_at: created.createdAt.toISOString(),
            id: String(created.id),
          },
        });
      }
      throw e;
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('save-meal-plan:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Database error while saving meal plan',
        details: message,
      },
      { status: 500 },
    );
  }
}
