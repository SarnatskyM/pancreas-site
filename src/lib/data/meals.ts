export type Phase = 'flare' | 'remission';
export type MealSlot = 'breakfast' | 'lunch' | 'dinner' | 'snack';

export interface MealItem {
  title: string;
  note?: string;      // краткая подсказка/порция
  kcal?: number;      // ориентир
  tags?: string[];    // для будущих фильтров
}

export type MealPool = Record<Phase, Record<MealSlot, MealItem[]>>;

export const meals: MealPool = {
  flare: {
    breakfast: [
      { title: 'Рисовая каша на воде', note: 'разваренная, без масла', kcal: 180 },
      { title: 'Овсяный кисель', note: 'тёплый, не горячий', kcal: 110 },
      { title: 'Манная каша на воде', note: 'жидкая консистенция', kcal: 170 }
    ],
    lunch: [
      { title: 'Овощной суп‑пюре', note: 'без зажарки, на воде', kcal: 160 },
      { title: 'Куриная паровая котлета + картофельное пюре', note: 'без масла', kcal: 260 },
      { title: 'Суп‑пюре из кабачка + сухарики', note: 'белые сухари', kcal: 230 }
    ],
    dinner: [
      { title: 'Овсяный кисель + галетное печенье', note: '1–2 шт', kcal: 150 },
      { title: 'Тыквенное пюре', note: 'тёплое', kcal: 90 },
      { title: 'Рисовая каша жидкая', note: 'на воде', kcal: 160 }
    ],
    snack: [
      { title: 'Кисель из сладких яблок', kcal: 90 },
      { title: 'Компот из сухофруктов', note: 'без кислоты', kcal: 80 }
    ]
  },
  remission: {
    breakfast: [
      { title: 'Омлет паровой из белков + овсянка', note: 'овсянка на воде/1:1', kcal: 300 },
      { title: 'Творожная запеканка 5%', note: 'порция ~120 г', kcal: 220 },
      { title: 'Гречневая каша + йогурт натуральный', note: 'переносимость молочного', kcal: 300 }
    ],
    lunch: [
      { title: 'Суп‑пюре овощной + куриная грудка', note: 'без кожи', kcal: 320 },
      { title: 'Треска на пару + рис + морковь', kcal: 320 },
      { title: 'Суфле из индейки + пюре картофельное', kcal: 330 }
    ],
    dinner: [
      { title: 'Творожная запеканка', kcal: 220 },
      { title: 'Хек на пару + овощное пюре', kcal: 260 },
      { title: 'Тушёный кабачок + рис', kcal: 240 }
    ],
    snack: [
      { title: 'Печёное яблоко', kcal: 100 },
      { title: 'Кефир 1% (200 мл)', note: 'если переносится', kcal: 80 },
      { title: 'Банан 1/2', note: 'только спелый', kcal: 50 }
    ]
  }
};
