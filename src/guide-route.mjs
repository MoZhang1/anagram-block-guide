import { artistRoute, artistHash } from './artists.mjs';
import { readPair, pairHash } from './compare.mjs';
import { readGuideRoute, writeGuideRoute } from './presets.mjs';

export function readScreen(hash) {
  const pair = readPair(hash);
  if (pair) return { pair, state: { ...readGuideRoute(''), id: pair[0] || pair[1] } };
  return { pair, state: artistRoute(hash) || readGuideRoute(hash) };
}

export function screenHash(state, pair) {
  if (pair) return pairHash(pair);
  return state.view === 'artists' ? artistHash(state) : writeGuideRoute(state);
}
