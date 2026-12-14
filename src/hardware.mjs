const banks = ['blocks', 'presets', 'artists'];
export function stepBank(view, direction) {
  return banks[(banks.indexOf(view) + banks.length + direction) % banks.length];
}

// Let native controls keep text editing, activation and IME behavior.
export function mapKey(key, {typing, search, native, comparison}) {
  if (key === 'Escape') return 'b';
  if (typing) return search && key === 'Enter' ? 'a' : null;
  if (key === 'Enter') return native ? null : 'a';
  if (key.length === 1 && /^[ab]$/i.test(key)) return key.toLowerCase();
  if (comparison && native) return null;
  return ({ ArrowDown:'down', ArrowUp:'up', ArrowLeft:'left', ArrowRight:'right' })[key] || null;
}
