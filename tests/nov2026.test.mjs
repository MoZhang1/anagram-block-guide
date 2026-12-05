import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import base from '../src/data/catalog.json' with {type:'json'};
import updated from '../src/current-catalog.mjs';
import fw from '../src/data/firmware-nov2026.json' with {type:'json'};
import market from '../src/data/marketplace-nov2026.json' with {type:'json'};
import {dexNumbers} from '../src/dex.mjs';
import {filterBlocks} from '../src/catalog.mjs';
test('November releases preserve the base and append exactly 39 verified distinct entries',()=>{
 assert.equal(fw.meta.firmware,'1.19.2');
 assert.equal(updated.suite,'6.11.4');
 assert.equal(market.length,36);
 assert.equal(fw.added.length,3);
 const ids=new Set(updated.blocks.map(b=>b.id));
 assert.equal(ids.size,272);
 base.blocks.forEach((b,i)=>assert.equal(dexNumbers.get(b.id),String(i+1).padStart(3,'0')));
 assert.equal(dexNumbers.get('factory-hi-five-103'),'234');
 assert.equal(dexNumbers.get('factory-pheral-91-phaser'),'235');
 assert.equal(dexNumbers.get('factory-swe-nordline-4x10'),'236');
});
test('New factory names, independent Marketplace amp, and Tone3000 settings are discoverable',()=>{
 const find=q=>filterBlocks(updated.blocks,{query:q});
 assert(find('Hi-Five 103').some(b=>b.id==='factory-hi-five-103'));
 assert(find('Pheral 91').some(b=>b.id==='factory-pheral-91-phaser'));
 assert(find('SWE Nordline 4x10').some(b=>b.category==='箱体'));
 assert(find('Hivolt 103').some(b=>b.origin==='Marketplace'));
 const tone=updated.blocks.find(b=>b.id==='factory-tone-3000');
 for(const n of ['Blend','EQ Position'])assert(tone.controls.some(c=>c.name===n));
});
test('Only verified controls carry raw manufacturer ranges',()=>{
 for(const b of fw.added)assert(b.controls.every(c=>!c.range));
 assert.equal(market.flatMap(b=>b.controls).length,372);
 const uris=new Set(market.map(b=>b.sources.find(s=>s.url.startsWith('https://api.mod.audio/'))?.url));
 assert(!uris.has(undefined));
 assert.equal(uris.size,36);
 for(const b of market)for(const image of b.images)assert(fs.existsSync(new URL('../public/'+image.src,import.meta.url)));
});
