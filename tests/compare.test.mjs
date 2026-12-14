import {test} from "node:test";
import assert from "node:assert/strict";
import {byId, validPair, pairHash, readPair, compareControls} from "../src/compare.mjs";
const a="factory-microtubes-b3k", b="factory-vintage-microtubes";
test("exact ordered catalog IDs survive sharing, swaps and single-side removal",()=>{
  for(const id of byId.keys()){
    const other=id===a?b:a;
    for(const pair of [[id,other],[other,id],["",id],[id,""]]){
      assert.deepEqual(readPair(pairHash(pair)),pair);
    }
  }
});
test("reject duplicate or foreign IDs without hijacking legacy links",()=>{
  assert.deepEqual(validPair([a,a]),[a,""]);
  assert.deepEqual(readPair("#compare=bogus&with="+b),["",b]);
  assert.deepEqual(readPair("#compare=%ZZ&with=constructor"),["",""]);
  for(const hash of ["","#block="+a,"#preset=factory-preset-01"]) assert.equal(readPair(hash),null);
});
test("two real drives retain original control objects and precise differences",()=>{
  const {shared,separate}=compareControls(byId.get(a).controls,byId.get(b).controls);
  assert.deepEqual(shared.map(row=>row[0].name),["Drive","Level","Blend"]);
  assert.deepEqual(separate.map(list=>list.map(c=>c.name)),[["Grunt","Mid Boost","Tone"],["Era"]]);
  assert.equal(shared[0][0],byId.get(a).controls[0]);
});
test("ambiguous names, different groups, missing data and firmware additions stay separate",()=>{
  const list=[{name:"Mix"},{name:"Mix"},{group:"Low",name:"Gain"}];
  assert.equal(compareControls(list,[{name:"Mix"},{name:"Gain"}]).shared.length,0);
  const controls=byId.get("factory-wauwa").controls;
  const {separate}=compareControls(controls,[]);
  assert.deepEqual(separate,[controls,[]]);
  assert.equal(separate[0].at(-1).name,"Bypass Position");
  assert.equal(separate[0].at(-1).range,undefined);
});
