import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import type { MacroRow } from '@/lib/weekly-macros';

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
    const date = url.searchParams.get('date');

    const rows = await prisma.savedMacro.findMany({
      where: date
        ? {
            username,
            dateAdded: new Date(`${date}T12:00:00.000Z`),
          }
        : { username },
      orderBy: [{ dateAdded: 'desc' }, { mealName: 'asc' }],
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

    return NextResponse.json({ success: true, macros });
  } catch (error) {
    console.error('get-user-macros:', error);
    return NextResponse.json({ success: true, macros: [] });
  }
}
