export type Category = 'allowed' | 'limited' | 'forbidden';

export interface Product {
  name: string;
  cat: Category;
  note?: string;
  phase?: 'flare' | 'remission' | 'both';
}

export interface Recipe {
  slug: string;
  title: string;
  time: number;       // минуты
  kcal: number;
  phase: 'flare' | 'remission' | 'both';
  cat: 'soft' | 'main' | 'soup' | 'dessert' | 'breakfast';
  tags: string[];
  ingredients: string[];
  steps: string[];
  note?: string;
}
