export type Category = 'allowed' | 'limited' | 'forbidden';

export interface Product {
  name: string;
  cat: Category;
  note?: string;    
  phase?: 'flare' | 'remission' | 'both'; 
}
