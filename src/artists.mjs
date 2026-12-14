import catalog from './data/artist-presets-verified.json' with {type:'json'};
export const {packs,updated,source} = catalog;
export const instruments = [...new Set(packs.map(p=>p.instrument).filter(Boolean))];
export function filterPacks({query='',instrument=''}) {
  const terms = query.toLowerCase().trim().split(/\s+/);
  return packs.filter(p=>{
    if (instrument && p.instrument!==instrument) return false;
    const text = [p.artist,p.title,p.instrument,p.summary,...p.presets.flatMap(q=>[q.name,q.summary])].join(' ').toLowerCase();
    return terms.every(term=>text.includes(term));
  });
}
export function artistRoute(hash){
  const params = new URLSearchParams(hash.replace(/^#/,''));
  if(params.get('view')!=='artists' && !params.has('artist')) return null;
  return {view:'artists',id:packs.find(p=>p.id===params.get('artist'))?.id || '',
    query:params.get('q') || '',instrument:instruments.find(i=>i===params.get('instrument')) || ''};
}
export function artistHash({id,query,instrument}){
  const params = new URLSearchParams({view:'artists'});
  if(id) params.set('artist',id);
  if(query) params.set('q',query);
  if(instrument) params.set('instrument',instrument);
  return '#'+params;
}
export function coverage(pack){
  const described = pack.presets.filter(p=>p.summary?.trim()).length;
  if(!described) return '仅包级介绍';
  if(pack.detailStatus==='official-complete' && described===pack.totalPresets && described===pack.presets.length)
    return described+' 条逐项介绍';
  return described+' 则说明 · 部分或分组';
}
