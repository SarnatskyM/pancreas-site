import type { PageLoad } from './$types';

export const load: PageLoad = ({ url }) => {
  const q = url.searchParams.get('q') ?? '';
  const page = Number(url.searchParams.get('page') ?? '1');
  const size = Number(url.searchParams.get('size') ?? '9');
  const tag = url.searchParams.get('tag') ?? '';
  const phase = url.searchParams.get('phase') ?? 'all'; // all|flare|remission|both
  return { q, page, size, tag, phase };
};
