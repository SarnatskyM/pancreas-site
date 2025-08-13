import type { PageLoad } from './$types';
import { recipes } from '$lib/data/recipes';

export const load: PageLoad = ({ params }) => {
  const r = recipes.find(x => x.slug === params.slug);
  if (!r) throw new Error('Recipe not found');
  return { recipe: r };
};
