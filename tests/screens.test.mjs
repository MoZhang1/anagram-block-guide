import test from 'node:test';
import assert from 'node:assert/strict';
import {readScreen,screenHash} from '../src/guide-route.mjs';
import {packs, updated} from '../src/artists.mjs';
import {presets} from '../src/presets.mjs';
import {byId} from '../src/compare.mjs';

test('December artist snapshot separates notes from pack totals',()=>{
  assert.equal(updated,'2026-12-14');
  assert.equal(packs.length,18);
  assert.equal(new Set(packs.map(p=>p.artist)).size,14);
  assert.equal(packs.flatMap(p=>p.presets).filter(p=>p.summary?.trim()).length,46);
  assert.deepEqual(['official-complete','official-partial','pack-only'].map(s=>packs.filter(p=>p.detailStatus===s).length),[4,2,12]);
});
test('all directory links and ordered A/B pairs reopen in their own screen',()=>{
  assert.equal(byId.size,272);
  assert.equal(presets.length,36);
  for(const [view,items] of [['artists',packs],['blocks',byId.values()],['presets',presets]]){
    for(const {id} of items){
      const {state,pair}=readScreen(screenHash({view,id},null));
      assert.equal(pair,null);
      assert.equal(state.id,id);
      assert.equal(state.view,view);
    }
  }
  const ids=['factory-microtubes-b3k','factory-vintage-microtubes'];
  const {state,pair}=readScreen(screenHash({},ids));
  assert.deepEqual(pair,ids);
  assert.equal(state.id,ids[0]);
});
