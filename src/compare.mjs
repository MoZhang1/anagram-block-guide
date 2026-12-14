import data from "./current-catalog.mjs";

export const byId = new Map(data.blocks.map(b => [b.id, b]));

export function validPair([a, b]) {
  return [byId.has(a) ? a : "", byId.has(b) && b !== a ? b : ""];
}

export function readPair(hash) {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  if (!params.has("compare")) return null;
  return validPair([params.get("compare"), params.get("with")]);
}

export function pairHash(pair) {
  const [compare, other] = validPair(pair);
  return "#" + new URLSearchParams({ compare, with: other });
}

// Repeated names in different sections must never be paired by position.
export function compareControls(a, b) {
  const key = c => JSON.stringify([c.group || "", c.name]);
  const unique = (list, c) => list.filter(x => key(x) === key(c)).length === 1;
  const shared = a.filter(c => unique(a,c) && unique(b,c))
    .map(c => [c, b.find(x => key(x) === key(c))]);
  return {
    shared,
    separate: [a,b].map((list,i) => list.filter(c => !shared.some(row => row[i] === c))),
  };
}
