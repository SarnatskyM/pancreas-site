import type { MealItem, MealPool, MealSlot, Phase } from "$lib/data/meals";
import { meals } from "$lib/data/meals";

export interface DayMenu {
  breakfast: MealItem;
  lunch: MealItem;
  dinner: MealItem;
  snack?: MealItem[];
  kcal?: number;
}

function randOf<T>(arr: T[], seed: number): [T, number] {
  let x = (seed ^ 0x9e3779b9) >>> 0;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  const idx = Math.abs(x) % arr.length;
  return [arr[idx], x >>> 0];
}

export function buildMenu(
  phase: Phase,
  withSnacks: boolean,
  seed: number
): DayMenu {
  const pool = meals[phase];
  let s = seed >>> 0;

  const pick = (slot: MealSlot) => {
    const [item, s2] = randOf(pool[slot], s);
    s = s2;
    return item;
  };

  const breakfast = pick("breakfast");
  const lunch = pick("lunch");
  const dinner = pick("dinner");

  let snack: MealItem[] | undefined = undefined;
  if (withSnacks) {
    const [sn1, s2] = randOf(pool.snack, s);
    s = s2;
    const [sn2, s3] = randOf(pool.snack, s);
    s = s3;
    snack = sn1.title === sn2.title ? [sn1] : [sn1, sn2];
  }

  const kcal = [breakfast, lunch, dinner, ...(snack ?? [])]
    .map((i) => i.kcal ?? 0)
    .reduce((a, b) => a + b, 0);

  return { breakfast, lunch, dinner, snack, kcal };
}
