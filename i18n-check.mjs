// One-off i18n drift check: compares interface CopyShape vs EN vs ES leaf keys + flags identical values
import fs from 'node:fs';

const text = fs.readFileSync('src/i18n/LanguageContext.tsx', 'utf8');

function findBlock(src, start) {
  let depth = 0, inStr = null, esc = false, lc = false, bc = false;
  for (let i = start; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (lc) { if (c === '\n') lc = false; continue; }
    if (bc) { if (c === '*' && n === '/') { bc = false; i++; } continue; }
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === '\\') { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '/' && n === '/') { lc = true; i++; continue; }
    if (c === '/' && n === '*') { bc = true; i++; continue; }
    if (c === "'" || c === '"' || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return src.slice(start, i + 1); }
  }
  return null;
}

function skipTrivia(s, i, last) {
  for (;;) {
    while (i < last && /\s/.test(s[i])) i++;
    if (s[i] === '/' && s[i + 1] === '/') { while (i < last && s[i] !== '\n') i++; continue; }
    if (s[i] === '/' && s[i + 1] === '*') { i += 2; while (i < last && !(s[i] === '*' && s[i + 1] === '/')) i++; i += 2; continue; }
    return i;
  }
}

function readString(s, i) {
  const q = s[i]; let out = ''; i++;
  for (; i < s.length; i++) {
    const c = s[i];
    if (c === '\\') { out += s[i + 1]; i++; continue; }
    if (c === q) break;
    out += c;
  }
  return { value: out, end: i + 1 };
}

function readScalar(s, i, last) {
  let out = '';
  while (i < last) {
    const c = s[i];
    if (c === "'" || c === '"' || c === '`') { const r = readString(s, i); out += r.value; i = r.end; continue; }
    if (c === ',' || c === ';') break;
    out += c; i++;
  }
  return { value: out.trim(), end: i };
}

function parseBlock(block, prefix, out) {
  let i = 1;
  const last = block.length - 1;
  while (i < last) {
    i = skipTrivia(block, i, last);
    if (i >= last) break;
    const ch = block[i];
    if (ch === ',' || ch === ';' || ch === '|' || ch === '}') { i++; continue; }
    let key;
    if (ch === "'" || ch === '"' || ch === '`') { const r = readString(block, i); key = r.value; i = r.end; }
    else { const m = /^[\w$]+/.exec(block.slice(i)); if (!m) { i++; continue; } key = m[0]; i += key.length; }
    i = skipTrivia(block, i, last);
    if (block[i] !== ':') continue;
    i = skipTrivia(block, i + 1, last);
    const full = prefix ? prefix + '.' + key : key;
    const c = block[i];
    if (c === '{') {
      const b = findBlock(block, i);
      if (!b) break;
      parseBlock(b, full, out);
      i += b.length;
    } else if (c === '[') {
      // array: parse any object elements with the same path prefix
      let depth = 0, j = i, arrEnd = -1, inStr = null, esc = false;
      for (; j < block.length; j++) {
        const cc = block[j];
        if (inStr) { if (esc) esc = false; else if (cc === '\\') esc = true; else if (cc === inStr) inStr = null; continue; }
        if (cc === "'" || cc === '"') { inStr = cc; continue; }
        if (cc === '[') depth++;
        else if (cc === ']') { depth--; if (depth === 0) { arrEnd = j; break; } }
      }
      if (arrEnd < 0) break;
      const arr = block.slice(i, arrEnd + 1);
      let k = 0, hadObj = false, elemIdx = 0;
      while (k < arr.length) {
        if (arr[k] === '{') {
          const sub = findBlock(arr, k);
          if (!sub) break;
          hadObj = true;
          parseBlock(sub, `${full}[${elemIdx}]`, out);
          elemIdx++;
          k += sub.length;
        } else k++;
      }
      if (!hadObj) out.set(full + ' <array>', arr.replace(/\s+/g, ' ').trim().slice(0, 60));
      i = arrEnd + 1;
    } else {
      const r = readScalar(block, i, last);
      out.set(full, r.value);
      i = Math.max(r.end, i + 1);
    }
  }
}

function grab(marker) {
  const at = text.indexOf(marker);
  if (at < 0) throw new Error('marker not found: ' + marker);
  const brace = text.indexOf('{', at);
  return findBlock(text, brace);
}

const iface = new Map(), en = new Map(), es = new Map();
parseBlock(grab('interface CopyShape'), '', iface);
parseBlock(grab('const EN: CopyShape'), '', en);
parseBlock(grab('const ES: CopyShape'), '', es);

const diff = (a, b) => [...a.keys()].filter((k) => !b.has(k));
const missingES = diff(en, es);
const missingEN = diff(es, en);
const ifaceNotEN = diff(iface, en);
const enNotIface = diff(en, iface);
const identical = [...en.keys()].filter((k) => es.has(k) && en.get(k) === es.get(k) && String(en.get(k)).length > 1);

console.log(`interface keys: ${iface.size} | EN keys: ${en.size} | ES keys: ${es.size}`);
console.log(`\n[1] In interface but missing in EN: ${ifaceNotEN.length}`);
ifaceNotEN.forEach((k) => console.log('   -', k));
console.log(`[2] In EN but not in interface: ${enNotIface.length}`);
enNotIface.forEach((k) => console.log('   -', k));
console.log(`[3] In EN but missing in ES: ${missingES.length}`);
missingES.forEach((k) => console.log('   -', k));
console.log(`[4] In ES but missing in EN: ${missingEN.length}`);
missingEN.forEach((k) => console.log('   -', k));
console.log(`\n[5] EN and ES values IDENTICAL (verify intentionally untranslated): ${identical.length}`);
identical.forEach((k) => console.log(`   - ${k} = ${JSON.stringify(en.get(k))}`));
