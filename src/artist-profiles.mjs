import { packs } from './artists.mjs';

// Only summarize the supplied credits, without inferring biographical details.
export const profiles = new Map([...new Set(packs.map(p => p.artist))].map(name => {
  const credited = packs.filter(p => p.artist === name);
  const instruments = [...new Set(credited.map(p => ({Bass:"贝斯",Guitar:"吉他"})[p.instrument] || p.instrument))].join('、');
  return [name, `${instruments}预设创作人 · 图鉴收录 ${credited.length} 包`];
}));
