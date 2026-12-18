import { CAFES } from '../data/cafes';
import type { Cafe } from '../types';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export interface CafePage {
  items: Cafe[];
  totalPages: number;
}

// Pretend this is a network call. Swap it for fetch('https://...') later.
export async function fetchCafes(): Promise<Cafe[]> {
  await wait(900);
  // Uncomment to test the error state:
  // throw new Error('Mất mạng');
  return CAFES;
}

/** Simulate a paginated cafe fetch so the UI can show incremental progress. */
export async function fetchCafesPage(page: number, pageSize = 4): Promise<CafePage> {
  await wait(450);
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(CAFES.length / safePageSize));
  const start = Math.max(0, (page - 1) * safePageSize);
  const items = CAFES.slice(start, start + safePageSize);
  return { items, totalPages };
}
