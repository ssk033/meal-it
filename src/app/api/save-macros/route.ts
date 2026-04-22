import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    if (!data.username) {
      return NextResponse.json(
        { success: false, error: 'Username is required' },
        { status: 400 },
      );
    }

    const calories = Math.round(Number(data.calories));
    const proteins = Math.round(Number(data.proteins));
    const fats = Math.round(Number(data.fats));
    const carbs = Math.round(Number(data.carbs));

    const dateStr =
      (data.date_added as string) || new Date().toISOString().split('T')[0];

    await prisma.savedMacro.create({
      data: {
        username: String(data.username),
        mealName: String(data.meal_name),
        foodName: String(data.food_name),
        calories,
        proteins,
        fats,
        carbs,
        dateAdded: new Date(`${dateStr}T12:00:00.000Z`),
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Macros saved successfully',
    });
  } catch (error) {
    console.error('save-macros:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to save macros' },
      { status: 500 },
    );
  }
}
