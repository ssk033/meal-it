import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import {
  buildWeeklyMacrosResponse,
  type MacroRow,
} from '@/lib/weekly-macros';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ username: string }> },
) {
  try {
    const { username } = await context.params;

    if (!username) {
      return NextResponse.json(
        { success: false, error: 'Username is required' },
        { status: 400 },
      );
    }

    const url = new URL(req.url);
    const startParam = url.searchParams.get('start_date');
    const endParam = url.searchParams.get('end_date');

    const today = new Date();
    const endDate = endParam ? new Date(endParam) : today;
    const startDate = startParam
      ? new Date(startParam)
      : new Date(endDate.getTime() - 6 * 24 * 60 * 60 * 1000);

    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = endDate.toISOString().split('T')[0];

    const rows = await prisma.savedMacro.findMany({
      where: {
        username,
        dateAdded: {
          gte: new Date(`${startDateStr}T00:00:00.000Z`),
          lte: new Date(`${endDateStr}T23:59:59.999Z`),
        },
      },
      orderBy: [{ dateAdded: 'asc' }, { mealName: 'asc' }],
    });

    const macros: MacroRow[] = rows.map((m) => ({
      id: m.id,
      username: m.username,
      meal_name: m.mealName,
      food_name: m.foodName,
      calories: m.calories,
      proteins: m.proteins,
      fats: m.fats,
      carbs: m.carbs,
      date_added: m.dateAdded.toISOString().split('T')[0],
    }));

    return NextResponse.json(
      buildWeeklyMacrosResponse(macros, startDateStr, endDateStr),
    );
  } catch (error) {
    console.error('get-user-weekly-macros:', error);
    const today = new Date();
    const startDate = new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000);
    const startDateStr = startDate.toISOString().split('T')[0];
    const endDateStr = today.toISOString().split('T')[0];
    return NextResponse.json(
      buildWeeklyMacrosResponse([], startDateStr, endDateStr),
    );
  }
}
