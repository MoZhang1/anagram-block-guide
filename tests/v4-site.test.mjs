import {test} from 'node:test';
import assert from 'node:assert/strict';
import {stepBank,mapKey} from '../src/hardware.mjs';
import {byId,compareControls} from '../src/compare.mjs';
import {filterPacks} from '../src/artists.mjs';
import {filterBlocks} from '../src/catalog.mjs';

test('hardware banks wrap in both directions and return to the same directory',()=>{
  for(const bank of ['blocks','presets','artists']){
    assert.equal(stepBank(stepBank(bank,1),-1),bank);
    assert.equal([1,1,1].reduce(stepBank,bank),bank);
  }
  assert.equal(stepBank('artists',1),'blocks');
  assert.equal(stepBank('blocks',1),'presets');
});
test('keyboard leaves typing and native activation alone and maps device shortcuts',()=>{
  for(const key of ['a','B','ArrowLeft','ArrowRight','ArrowDown','Enter'])
    assert.equal(mapKey(key,{typing:true}),null);
  assert.equal(mapKey('Enter',{typing:true,search:true}),'a');
  assert.equal(mapKey('Enter',{native:true}),null);
  for(const [key,id] of Object.entries({Enter:'a',Escape:'b',A:'a',b:'b',ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}))
    assert.equal(mapKey(key,{}),id);
});
test('filmed A/B differences, markers, artist notes and searches come from the real catalog',()=>{
  const [a,b]=['B3K','Vintage Microtubes'].map(q=>filterBlocks([...byId.values()],{query:q})[0]);
  assert.ok(a.controls.find(c=>c.name==='Drive').panelRefs.some(r=>r.imageIndex===0));
  const {separate}=compareControls(a.controls,b.controls);
  assert.ok(separate[0].some(c=>c.name==='Mid Boost'));
  assert.ok(separate[1].some(c=>c.name==='Era'));
  const pack=filterPacks({query:'Leigh'})[0];
  assert.equal(pack.presets.length,9);
  assert.equal(pack.presets[0].name,'Studio DI Clean');
});
