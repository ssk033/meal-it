export type MacroRow = {
  id: number;
  username: string;
  meal_name: string;
  food_name: string;
  calories: number;
  proteins: number;
  fats: number;
  carbs: number;
  date_added: string;
};

export function buildWeeklyMacrosResponse(
  macros: MacroRow[],
  startDateStr: string,
  endDateStr: string,
) {
  const daily_summary: Record<
    string,
    {
      calories: number;
      proteins: number;
      carbs: number;
      fats: number;
      meals: MacroRow[];
    }
  > = {};

  for (const entry of macros) {
    const date = entry.date_added;
    if (date < startDateStr || date > endDateStr) {
      continue;
    }
    if (!daily_summary[date]) {
      daily_summary[date] = {
        calories: 0,
        proteins: 0,
        carbs: 0,
        fats: 0,
        meals: [],
      };
    }
    daily_summary[date].calories += entry.calories;
    daily_summary[date].proteins += entry.proteins;
    daily_summary[date].carbs += entry.carbs;
    daily_summary[date].fats += entry.fats;
    daily_summary[date].meals.push(entry);
  }

  const weekly_totals = {
    calories: 0,
    proteins: 0,
    carbs: 0,
    fats: 0,
  };

  for (const day of Object.values(daily_summary)) {
    weekly_totals.calories += day.calories;
    weekly_totals.proteins += day.proteins;
    weekly_totals.carbs += day.carbs;
    weekly_totals.fats += day.fats;
  }

  const daysWithData = Object.keys(daily_summary).length || 1;
  const daily_averages = {
    calories: weekly_totals.calories / daysWithData,
    proteins: weekly_totals.proteins / daysWithData,
    carbs: weekly_totals.carbs / daysWithData,
    fats: weekly_totals.fats / daysWithData,
  };

  return {
    success: true,
    daily_summary,
    weekly_totals,
    daily_averages,
    date_range: {
      start_date: startDateStr,
      end_date: endDateStr,
    },
  };
}
