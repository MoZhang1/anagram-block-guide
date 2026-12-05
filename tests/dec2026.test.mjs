import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import updated from '../src/current-catalog.mjs';
import {filterBlocks} from '../src/catalog.mjs';
test('December control supplement preserves entries, so it is not a new block release',()=>{
  assert.equal(updated.firmware,'1.20.0');
  assert.equal(updated.blocks.length,272);
  for(const [id,names] of [['factory-wauwa',['Intensity','Bypass Position']],['factory-pitch-bender',['Dry Level']]]){
    const b=updated.blocks.find(x=>x.id===id);
    for(const name of names){
      const found=b.controls.filter(c=>c.name===name);
      assert.equal(found.length,1);
      assert(!found[0].range && !found[0].panelRefs.length);
      assert(filterBlocks([b],{query:b.name+' '+name}).includes(b));
    }
    assert.equal(b.controlsFirmware,'1.20.0');
  }
});
test('Standalone guide routes link back to valid block IDs',()=>{
  const html=readFileSync(new URL('../public/capture/index.html',import.meta.url),'utf8');
  const matches=[...html.matchAll(/href="\.\.\/#block=([^"]+)"/g)];
  assert.equal(matches.length,3);
  for(const [,id] of matches)assert(updated.blocks.some(b=>b.id===id));
  assert.match(html,/Model Level/);
  assert.match(html,/扬声器输出必须接适配/);
});
