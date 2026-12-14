import test from 'node:test';
import assert from 'node:assert/strict';
import {artistHash,artistRoute,coverage,filterPacks,packs} from '../src/artists.mjs';

test('every Marketplace pack has its own round-trippable address and searchable credits',()=>{
  assert.equal(new Set(packs.map(p=>p.id)).size,packs.length);
  for(const p of packs){
    assert.ok(p.id && p.title && p.artist);
    const state={view:'artists',id:p.id,instrument:p.instrument,query:p.artist};
    assert.deepEqual(artistRoute(artistHash(state)),state);
    assert.ok(filterPacks(state).includes(p));
    for(const item of [p,...p.presets]){
      assert.ok(filterPacks({query:item.name || item.title}).includes(p));
      if(item.source) assert.equal(new URL(item.source).origin,'https://marketplace.anagram.shop');
    }
  }
  for(const hash of ['#block=factory-wauwa','#preset=factory-preset-01','#compare=&with=']) assert.equal(artistRoute(hash),null);
  assert.equal(artistRoute('#artist=%ZZ').id,'');
});
test('partial, grouped or blank descriptions cannot claim full coverage',()=>{
  for(const p of packs){
    if(!p.presets.length) assert.equal(coverage(p),'仅包级介绍');
    if(p.detailStatus!=='official-complete') assert.doesNotMatch(coverage(p),/逐项/);
    if(p.presets.length) assert.doesNotMatch(coverage({...p,presets:p.presets.map(q=>({...q,summary:' '}))}),/逐项/);
  }
});
import {profiles} from '../src/artist-profiles.mjs';
test('each credited artist has an editorial introduction backed by a pack',()=>{
  for(const p of packs) assert.ok(profiles.get(p.artist)?.trim(),p.artist);
  for(const name of profiles.keys()) assert.ok(packs.some(p=>p.artist===name && p.summary));
});
