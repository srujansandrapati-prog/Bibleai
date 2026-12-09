/**
 * bible-provider.js
 * Offline-First Free English (BSB / WEB / KJV) + Telugu (MIT JSON / HelloAO) Bible Engine
 * Zero API keys • Zero paid servers • Permanent IndexedDB caching • 100% browser-native ES module
 */

export const BOOKS = [
  { num: 1,  usfm: 'GEN', en: 'Genesis',          te: 'ఆదికాండము',        file: 'Genesis',          abbrevs: ['gen', 'ge', 'gn', 'genesis'] },
  { num: 2,  usfm: 'EXO', en: 'Exodus',           te: 'నిర్గమకాండము',      file: 'Exodus',           abbrevs: ['exod', 'exo', 'ex', 'exodus'] },
  { num: 3,  usfm: 'LEV', en: 'Leviticus',        te: 'లేవీయకాండము',       file: 'Leviticus',        abbrevs: ['lev', 'le', 'lv', 'leviticus'] },
  { num: 4,  usfm: 'NUM', en: 'Numbers',          te: 'సంఖ్యాకాండము',      file: 'Numbers',          abbrevs: ['num', 'nu', 'nm', 'numbers'] },
  { num: 5,  usfm: 'DEU', en: 'Deuteronomy',      te: 'ద్వితీయోపదేశకాండము', file: 'Deuteronomy',      abbrevs: ['deut', 'deu', 'dt', 'deuteronomy'] },
  { num: 6,  usfm: 'JOS', en: 'Joshua',           te: 'యెహోషువ',          file: 'Joshua',           abbrevs: ['josh', 'jos', 'joshua'] },
  { num: 7,  usfm: 'JDG', en: 'Judges',           te: 'న్యాయాధిపతులు',     file: 'Judges',           abbrevs: ['judg', 'jdg', 'jg', 'judges'] },
  { num: 8,  usfm: 'RUT', en: 'Ruth',             te: 'రూతు',             file: 'Ruth',             abbrevs: ['ruth', 'rut', 'ru'] },
  { num: 9,  usfm: '1SA', en: '1 Samuel',         te: '1 సమూయేలు',        file: '1 Samuel',         abbrevs: ['1 sam', '1sam', '1sa', '1 samuel'] },
  { num: 10, usfm: '2SA', en: '2 Samuel',         te: '2 సమూయేలు',        file: '2 Samuel',         abbrevs: ['2 sam', '2sam', '2sa', '2 samuel'] },
  { num: 11, usfm: '1KI', en: '1 Kings',          te: '1 రాజులు',         file: '1 Kings',          abbrevs: ['1 kgs', '1kgs', '1ki', '1 kings', '1 king'] },
  { num: 12, usfm: '2KI', en: '2 Kings',          te: '2 రాజులు',         file: '2 Kings',          abbrevs: ['2 kgs', '2kgs', '2ki', '2 kings', '2 king'] },
  { num: 13, usfm: '1CH', en: '1 Chronicles',     te: '1 దినవృత్తాంతములు',  file: '1 Chronicles',     abbrevs: ['1 chr', '1chr', '1ch', '1 chronicles'] },
  { num: 14, usfm: '2CH', en: '2 Chronicles',     te: '2 దినవృత్తాంతములు',  file: '2 Chronicles',     abbrevs: ['2 chr', '2chr', '2ch', '2 chronicles'] },
  { num: 15, usfm: 'EZR', en: 'Ezra',             te: 'ఎజ్రా',            file: 'Ezra',             abbrevs: ['ezra', 'ezr'] },
  { num: 16, usfm: 'NEH', en: 'Nehemiah',         te: 'నెహెమ్యా',         file: 'Nehemiah',         abbrevs: ['neh', 'ne', 'nehemiah'] },
  { num: 17, usfm: 'EST', en: 'Esther',           te: 'ఎస్తేరు',          file: 'Esther',           abbrevs: ['esth', 'est', 'esther'] },
  { num: 18, usfm: 'JOB', en: 'Job',              te: 'యోబు',             file: 'Job',              abbrevs: ['job', 'jb'] },
  { num: 19, usfm: 'PSA', en: 'Psalms',           te: 'కీర్తనలు',         file: 'Psalms',           abbrevs: ['ps', 'psa', 'psm', 'psalm', 'psalms'] },
  { num: 20, usfm: 'PRO', en: 'Proverbs',         te: 'సామెతలు',           file: 'Proverbs',         abbrevs: ['prov', 'pro', 'pr', 'proverbs'] },
  { num: 21, usfm: 'ECC', en: 'Ecclesiastes',     te: 'ప్రసంగి',          file: 'Ecclesiastes',     abbrevs: ['eccl', 'ecc', 'ec', 'ecclesiastes'] },
  { num: 22, usfm: 'SNG', en: 'Song of Songs',    te: 'పరమగీతము',         file: 'Song of Songs',    abbrevs: ['song', 'sng', 'sos', 'song of songs', 'song of solomon'] },
  { num: 23, usfm: 'ISA', en: 'Isaiah',           te: 'యెషయా',            file: 'Isaiah',           abbrevs: ['isa', 'is', 'isaiah'] },
  { num: 24, usfm: 'JER', en: 'Jeremiah',         te: 'యిర్మీయా',         file: 'Jeremiah',         abbrevs: ['jer', 'je', 'jeremiah'] },
  { num: 25, usfm: 'LAM', en: 'Lamentations',     te: 'విలాపవాక్యములు',    file: 'Lamentations',     abbrevs: ['lam', 'la', 'lamentations'] },
  { num: 26, usfm: 'EZK', en: 'Ezekiel',          te: 'యెహెజ్కేలు',       file: 'Ezekiel',          abbrevs: ['ezek', 'ezk', 'eze', 'ezekiel'] },
  { num: 27, usfm: 'DAN', en: 'Daniel',           te: 'దానియేలు',         file: 'Daniel',           abbrevs: ['dan', 'da', 'dn', 'daniel'] },
  { num: 28, usfm: 'HOS', en: 'Hosea',            te: 'హోషేయ',            file: 'Hosea',            abbrevs: ['hos', 'ho', 'hosea'] },
  { num: 29, usfm: 'JOL', en: 'Joel',             te: 'యోవేలు',           file: 'Joel',             abbrevs: ['joel', 'jol', 'jl'] },
  { num: 30, usfm: 'AMO', en: 'Amos',             te: 'ఆమోసు',            file: 'Amos',             abbrevs: ['amos', 'amo', 'am'] },
  { num: 31, usfm: 'OBA', en: 'Obadiah',          te: 'ఓబద్యా',           file: 'Obadiah',          abbrevs: ['obad', 'oba', 'ob', 'obadiah'], singleChapter: true },
  { num: 32, usfm: 'JON', en: 'Jonah',            te: 'యోనా',             file: 'Jonah',            abbrevs: ['jon', 'jonah'] },
  { num: 33, usfm: 'MIC', en: 'Micah',            te: 'మీకా',             file: 'Micah',            abbrevs: ['mic', 'mi', 'micah'] },
  { num: 34, usfm: 'NAM', en: 'Nahum',            te: 'నహూము',            file: 'Nahum',            abbrevs: ['nah', 'nam', 'na', 'nahum'] },
  { num: 35, usfm: 'HAB', en: 'Habakkuk',         te: 'హబక్కూకు',         file: 'Habakkuk',         abbrevs: ['hab', 'habakkuk'] },
  { num: 36, usfm: 'ZEP', en: 'Zephaniah',        te: 'జెఫన్యా',          file: 'Zephaniah',        abbrevs: ['zeph', 'zep', 'zephaniah'] },
  { num: 37, usfm: 'HAG', en: 'Haggai',           te: 'హగ్గయి',           file: 'Haggai',           abbrevs: ['hag', 'haggai'] },
  { num: 38, usfm: 'ZEC', en: 'Zechariah',        te: 'జెకర్యా',          file: 'Zechariah',        abbrevs: ['zech', 'zec', 'zechariah'] },
  { num: 39, usfm: 'MAL', en: 'Malachi',          te: 'మలాకీ',            file: 'Malachi',          abbrevs: ['mal', 'malachi'] },
  { num: 40, usfm: 'MAT', en: 'Matthew',          te: 'మత్తయి',           file: 'Matthew',          abbrevs: ['matt', 'mat', 'mt', 'matthew'] },
  { num: 41, usfm: 'MRK', en: 'Mark',             te: 'మార్కు',           file: 'Mark',             abbrevs: ['mk', 'mrk', 'mar', 'mark'] },
  { num: 42, usfm: 'LUK', en: 'Luke',             te: 'లూకా',             file: 'Luke',             abbrevs: ['lk', 'luk', 'lu', 'luke'] },
  { num: 43, usfm: 'JHN', en: 'John',             te: 'యోహాను',           file: 'John',             abbrevs: ['jn', 'jhn', 'joh', 'john'] },
  { num: 44, usfm: 'ACT', en: 'Acts',             te: 'అపొస్తలుల కార్యములు', file: 'Acts',          abbrevs: ['acts', 'act', 'ac'] },
  { num: 45, usfm: 'ROM', en: 'Romans',           te: 'రోమీయులకు',        file: 'Romans',           abbrevs: ['rom', 'ro', 'rm', 'romans'] },
  { num: 46, usfm: '1CO', en: '1 Corinthians',    te: '1 కొరింథీయులకు',    file: '1 Corinthians',    abbrevs: ['1 cor', '1cor', '1co', '1 corinthians'] },
  { num: 47, usfm: '2CO', en: '2 Corinthians',    te: '2 కొరింథీయులకు',    file: '2 Corinthians',    abbrevs: ['2 cor', '2cor', '2co', '2 corinthians'] },
  { num: 48, usfm: 'GAL', en: 'Galatians',        te: 'గలతీయులకు',        file: 'Galatians',        abbrevs: ['gal', 'ga', 'galatians'] },
  { num: 49, usfm: 'EPH', en: 'Ephesians',        te: 'ఎఫెసీయులకు',       file: 'Ephesians',        abbrevs: ['eph', 'ephesians'] },
  { num: 50, usfm: 'PHP', en: 'Philippians',      te: 'ఫిలిప్పీయులకు',    file: 'Philippians',      abbrevs: ['phil', 'php', 'phl', 'philippians'] },
  { num: 51, usfm: 'COL', en: 'Colossians',       te: 'కొలొస్సయులకు',     file: 'Colossians',       abbrevs: ['col', 'colossians'] },
  { num: 52, usfm: '1TH', en: '1 Thessalonians',  te: '1 థెస్సలొనీకయులకు', file: '1 Thessalonians',  abbrevs: ['1 thess', '1thess', '1th', '1 thessalonians'] },
  { num: 53, usfm: '2TH', en: '2 Thessalonians',  te: '2 థెస్సలొనీకయులకు', file: '2 Thessalonians',  abbrevs: ['2 thess', '2thess', '2th', '2 thessalonians'] },
  { num: 54, usfm: '1TI', en: '1 Timothy',        te: '1 తిమోతికి',       file: '1 Timothy',        abbrevs: ['1 tim', '1tim', '1ti', '1 timothy'] },
  { num: 55, usfm: '2TI', en: '2 Timothy',        te: '2 తిమోతికి',       file: '2 Timothy',        abbrevs: ['2 tim', '2tim', '2ti', '2 timothy'] },
  { num: 56, usfm: 'TIT', en: 'Titus',            te: 'తీతుకు',           file: 'Titus',            abbrevs: ['tit', 'ti', 'titus'] },
  { num: 57, usfm: 'PHM', en: 'Philemon',         te: 'ఫిలేమోనుకు',       file: 'Philemon',         abbrevs: ['phlm', 'phm', 'philemon'], singleChapter: true },
  { num: 58, usfm: 'HEB', en: 'Hebrews',          te: 'హెబ్రీయులకు',      file: 'Hebrews',          abbrevs: ['heb', 'hebrews'] },
  { num: 59, usfm: 'JAS', en: 'James',            te: 'యాకోబు',           file: 'James',            abbrevs: ['jas', 'jam', 'jm', 'james'] },
  { num: 60, usfm: '1PE', en: '1 Peter',          te: '1 పేతురు',         file: '1 Peter',          abbrevs: ['1 pet', '1pet', '1pe', '1 peter'] },
  { num: 61, usfm: '2PE', en: '2 Peter',          te: '2 పేతురు',         file: '2 Peter',          abbrevs: ['2 pet', '2pet', '2pe', '2 peter'] },
  { num: 62, usfm: '1JN', en: '1 John',           te: '1 యోహాను',         file: '1 John',           abbrevs: ['1 jn', '1jn', '1jhn', '1 john'] },
  { num: 63, usfm: '2JN', en: '2 John',           te: '2 యోహాను',         file: '2 John',           abbrevs: ['2 jn', '2jn', '2jhn', '2 john'], singleChapter: true },
  { num: 64, usfm: '3JN', en: '3 John',           te: '3 యోహాను',         file: '3 John',           abbrevs: ['3 jn', '3jn', '3jhn', '3 john'], singleChapter: true },
  { num: 65, usfm: 'JUD', en: 'Jude',             te: 'యూదా',             file: 'Jude',             abbrevs: ['jude', 'jud'], singleChapter: true },
  { num: 66, usfm: 'REV', en: 'Revelation',       te: 'ప్రకటన గ్రంథము',    file: 'Revelation',       abbrevs: ['rev', 're', 'revelation', 'revelations'] }
];

const ABBREV_INDEX = new Map();
const USFM_INDEX = new Map();
for (const b of BOOKS) {
  USFM_INDEX.set(b.usfm, b);
  ABBREV_INDEX.set(b.usfm.toLowerCase(), b);
  ABBREV_INDEX.set(b.en.toLowerCase(), b);
  for (const a of b.abbrevs) ABBREV_INDEX.set(a.toLowerCase(), b);
}

/**
 * Parse ANY Bible reference string from emotions_kb.json or user input.
 * Handles: single verses, ranges (en-dash/hyphen), comma-separated lists,
 * single-chapter books (Jude 24, Phlm 10–16, 3 Jn 9–10), multi-chapter ranges
 * (Song 4:16–5:1, Gen 39:20–40:23), and parenthetical annotations like (neg.).
 */
export function parseReference(rawRef) {
  if (!rawRef || typeof rawRef !== 'string') return null;
  let note = null;
  const noteMatch = rawRef.match(/\(([^)]+)\)/);
  if (noteMatch) note = noteMatch[1].trim();

  const clean = rawRef
    .replace(/\s*\([^)]*\)\s*/g, '')
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

  // Match book prefix (supports "1 Cor", "Song of Songs", "Ps", etc.)
  const m = clean.match(/^((?:[1-3]\s+)?[A-Za-z]+(?:\s+of\s+[A-Za-z]+)?)\s+(\d.*)$/i);
  if (!m) return null;

  const bookKey = m[1].trim().toLowerCase().replace(/\.$/, '');
  const book = ABBREV_INDEX.get(bookKey);
  if (!book) return null;

  const rest = m[2].trim();
  const segments = [];

  // 1) Multi-chapter range: e.g. "4:16-5:1" or "39:20-40:23"
  const multi = rest.match(/^(\d+):(\d+)-(\d+):(\d+)$/);
  if (multi) {
    const [, c1, v1, c2, v2] = multi.map(Number);
    segments.push({ chapter: c1, start: v1, end: 999 });
    for (let c = c1 + 1; c < c2; c++) {
      segments.push({ chapter: c, start: 1, end: 999 });
    }
    segments.push({ chapter: c2, start: 1, end: v2 });
    return {
      raw: rawRef.trim(),
      clean,
      book,
      usfm: book.usfm,
      segments,
      note,
      enLabel: `${book.en} ${rest}`,
      teLabel: `${book.te} ${rest}`
    };
  }

  // 2) Single-chapter book without colon: e.g. "Jude 24", "Phlm 10-16"
  if (book.singleChapter && !rest.includes(':')) {
    for (const part of rest.split(',')) {
      const p = part.trim();
      if (!p) continue;
      if (p.includes('-')) {
        const [s, e] = p.split('-').map(Number);
        if (!Number.isNaN(s) && !Number.isNaN(e)) segments.push({ chapter: 1, start: s, end: e });
      } else {
        const v = Number(p);
        if (!Number.isNaN(v)) segments.push({ chapter: 1, start: v, end: v });
      }
    }
    if (!segments.length) return null;
    return {
      raw: rawRef.trim(),
      clean,
      book,
      usfm: book.usfm,
      segments,
      note,
      enLabel: `${book.en} ${rest}`,
      teLabel: `${book.te} ${rest}`
    };
  }

  // 3) Standard chapter:verse(s): e.g. "27:1, 14" or "8:26, 38-39"
  if (rest.includes(':')) {
    const [chStr, vPart] = rest.split(':');
    const chapter = Number(chStr.trim());
    if (Number.isNaN(chapter)) return null;
    for (const part of vPart.split(',')) {
      const p = part.trim();
      if (!p) continue;
      if (p.includes('-')) {
        const [s, e] = p.split('-').map(Number);
        if (!Number.isNaN(s) && !Number.isNaN(e)) segments.push({ chapter, start: s, end: e });
      } else {
        const v = Number(p);
        if (!Number.isNaN(v)) segments.push({ chapter, start: v, end: v });
      }
    }
    if (!segments.length) return null;
    return {
      raw: rawRef.trim(),
      clean,
      book,
      usfm: book.usfm,
      segments,
      note,
      enLabel: `${book.en} ${rest}`,
      teLabel: `${book.te} ${rest}`
    };
  }

  return null;
}

export function splitReferences(versesStr) {
  if (!versesStr) return [];
  return versesStr
    .split(';')
    .map(s => s.trim())
    .filter(Boolean)
    .map(parseReference)
    .filter(Boolean);
}

/**
 * IndexedDB Cache Wrapper (works cleanly in browsers, PWAs, and Capacitor WebViews)
 */
class ChapterCacheDB {
  constructor(dbName = 'PastoralBibleCache_v1') {
    this.dbName = dbName;
    this.mem = new Map();
    this._dbPromise = null;
  }

  _open() {
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    if (this._dbPromise) return this._dbPromise;
    this._dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('chapters')) {
            db.createObjectStore('chapters', { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return this._dbPromise;
  }

  async get(key) {
    if (this.mem.has(key)) return this.mem.get(key);
    const db = await this._open();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('chapters', 'readonly');
        const req = tx.objectStore('chapters').get(key);
        req.onsuccess = () => {
          const val = req.result ? req.result.verses : null;
          if (val) this.mem.set(key, val);
          resolve(val);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async set(key, verses) {
    this.mem.set(key, verses);
    const db = await this._open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('chapters', 'readwrite');
        tx.objectStore('chapters').put({ key, verses, savedAt: Date.now() });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async setMany(entries) {
    for (const [k, v] of entries) this.mem.set(k, v);
    const db = await this._open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('chapters', 'readwrite');
        const store = tx.objectStore('chapters');
        const now = Date.now();
        for (const [key, verses] of entries) {
          store.put({ key, verses, savedAt: now });
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async stats() {
    const db = await this._open();
    if (!db) return { totalChapters: this.mem.size, byTranslation: {} };
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('chapters', 'readonly');
        const req = tx.objectStore('chapters').getAllKeys();
        req.onsuccess = () => {
          const keys = req.result || [];
          const byTranslation = {};
          for (const k of keys) {
            const tr = String(k).split(':')[0];
            byTranslation[tr] = (byTranslation[tr] || 0) + 1;
          }
          resolve({ totalChapters: keys.length, byTranslation });
        };
        req.onerror = () => resolve({ totalChapters: 0, byTranslation: {} });
      } catch {
        resolve({ totalChapters: 0, byTranslation: {} });
      }
    });
  }

  async clear() {
    this.mem.clear();
    const db = await this._open();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction('chapters', 'readwrite');
        tx.objectStore('chapters').clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}

/**
 * Main BibleProvider class
 * Translations supported:
 *  - 'BSB'  : Berean Standard Bible (CC0 Public Domain, modern readable English — via HelloAO)
 *  - 'WEB'  : World English Bible (Public Domain — via HelloAO / bible-api.com)
 *  - 'KJV'  : King James Version (Public Domain — via HelloAO / bible-api.com)
 *  - 'TEL'  : Telugu Bible (MIT-licensed 66-book JSON via jsDelivr/GitHub + HelloAO fallback)
 */
export class BibleProvider {
  constructor() {
    this.cache = new ChapterCacheDB();
    this.helloAoBase = 'https://bible.helloao.org/api';
    this.teluguCdnBase = 'https://cdn.jsdelivr.net/gh/aruljohn/Bible-telugu@main';
    this.teluguRawBase = 'https://raw.githubusercontent.com/aruljohn/Bible-telugu/main';
    this.discoveredIds = {
      BSB: 'BSB',
      WEB: null,
      KJV: null,
      TEL_HELLOAO: null
    };
    this._discoveryPromise = null;
    this._inflight = new Map();
  }

  /**
   * Auto-discover exact HelloAO translation IDs for WEB, KJV, and Telugu once per session
   */
  async _discoverHelloAoIds() {
    if (this._discoveryPromise) return this._discoveryPromise;
    this._discoveryPromise = (async () => {
      try {
        const res = await fetch(`${this.helloAoBase}/available_translations.json`);
        if (!res.ok) return;
        const data = await res.json();
        const list = data.translations || [];
        for (const t of list) {
          const id = t.id || '';
          const shortName = (t.shortName || '').toUpperCase();
          const name = (t.englishName || t.name || '').toLowerCase();
          const lang = (t.language || '').toLowerCase();
          if (lang === 'eng') {
            if (!this.discoveredIds.WEB && (shortName === 'WEB' || name.includes('world english bible'))) {
              this.discoveredIds.WEB = id;
            }
            if (!this.discoveredIds.KJV && (shortName === 'KJV' || name.includes('king james'))) {
              this.discoveredIds.KJV = id;
            }
          }
          if (lang === 'tel' && !this.discoveredIds.TEL_HELLOAO) {
            this.discoveredIds.TEL_HELLOAO = id;
          }
        }
      } catch {
        // Offline or network blocked; fallbacks handle it gracefully
      }
    })();
    return this._discoveryPromise;
  }

  /**
   * Fetch a single chapter as a map: { "1": "verse text", "2": "verse text", ... }
   */
  async getChapter(translation, usfm, chapter) {
    const tr = translation.toUpperCase();
    const key = `${tr}:${usfm}:${chapter}`;
    const cached = await this.cache.get(key);
    if (cached) return cached;

    if (this._inflight.has(key)) return this._inflight.get(key);

    const task = (async () => {
      try {
        if (tr === 'TEL') {
          return await this._fetchTeluguChapter(usfm, chapter);
        }
        return await this._fetchEnglishChapter(tr, usfm, chapter);
      } finally {
        this._inflight.delete(key);
      }
    })();

    this._inflight.set(key, task);
    return task;
  }

  async _fetchEnglishChapter(tr, usfm, chapter) {
    // 1) Try HelloAO Free Use Bible API (unlimited, CORS-friendly, public domain)
    await this._discoverHelloAoIds();
    const helloId =
      tr === 'BSB' ? 'BSB' :
      tr === 'WEB' ? (this.discoveredIds.WEB || 'ENG_WEB') :
      tr === 'KJV' ? (this.discoveredIds.KJV || 'eng_kjv') : 'BSB';

    try {
      const url = `${this.helloAoBase}/${encodeURIComponent(helloId)}/${usfm}/${chapter}.simple.json`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        const verses = this._extractHelloAoVerses(json);
        if (verses && Object.keys(verses).length > 0) {
          await this.cache.set(`${tr}:${usfm}:${chapter}`, verses);
          return verses;
        }
      }
    } catch {
      // Fallback below
    }

    // 2) Fallback: bible-api.com (WEB / KJV — free, no key, CORS enabled)
    try {
      const apiTr = tr === 'KJV' ? 'kjv' : 'web';
      const url = `https://bible-api.com/data/${apiTr}/${usfm}/${chapter}`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        const verses = {};
        for (const v of (json.verses || [])) {
          verses[String(v.verse)] = String(v.text || '').replace(/\s+/g, ' ').trim();
        }
        if (Object.keys(verses).length > 0) {
          await this.cache.set(`${tr}:${usfm}:${chapter}`, verses);
          return verses;
        }
      }
    } catch {
      // Offline or unreachable
    }

    return null;
  }

  async _fetchTeluguChapter(usfm, chapter) {
    const book = USFM_INDEX.get(usfm);
    if (!book) return null;

    // 1) Primary: aruljohn/Bible-telugu (MIT license, all 66 books via jsDelivr CDN)
    // Fetching a book caches ALL chapters of that book in IndexedDB at once!
    const encodedFile = encodeURIComponent(book.file);
    const urls = [
      `${this.teluguCdnBase}/${encodedFile}.json`,
      `${this.teluguRawBase}/${encodedFile}.json`
    ];
    for (const url of urls) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const json = await res.json();
        const chapters = json.chapters || [];
        const batch = [];
        let targetVerses = null;
        for (const chObj of chapters) {
          const chNum = Number(chObj.chapter);
          const vMap = {};
          for (const vObj of (chObj.verses || [])) {
            vMap[String(vObj.verse)] = String(vObj.text || '').replace(/\s+/g, ' ').trim();
          }
          batch.push([`TEL:${usfm}:${chNum}`, vMap]);
          if (chNum === Number(chapter)) targetVerses = vMap;
        }
        if (batch.length > 0) {
          await this.cache.setMany(batch);
          if (targetVerses) return targetVerses;
        }
      } catch {
        // Try next mirror
      }
    }

    // 2) Secondary fallback: HelloAO auto-discovered Telugu translation
    await this._discoverHelloAoIds();
    if (this.discoveredIds.TEL_HELLOAO) {
      try {
        const url = `${this.helloAoBase}/${encodeURIComponent(this.discoveredIds.TEL_HELLOAO)}/${usfm}/${chapter}.simple.json`;
        const res = await fetch(url);
        if (res.ok) {
          const json = await res.json();
          const verses = this._extractHelloAoVerses(json);
          if (verses && Object.keys(verses).length > 0) {
            await this.cache.set(`TEL:${usfm}:${chapter}`, verses);
            return verses;
          }
        }
      } catch {
        // Offline
      }
    }

    return null;
  }

  _extractHelloAoVerses(json) {
    const content = json?.chapter?.content;
    if (!Array.isArray(content)) return null;
    const verses = {};
    for (const item of content) {
      if (item.type !== 'verse') continue;
      const num = String(item.number);
      let text = '';
      if (typeof item.text === 'string') {
        text = item.text;
      } else if (Array.isArray(item.content)) {
        text = item.content
          .map(part => {
            if (typeof part === 'string') return part;
            if (part && typeof part.text === 'string') return part.text;
            return '';
          })
          .join(' ');
      }
      verses[num] = text.replace(/\s+/g, ' ').trim();
    }
    return verses;
  }

  /**
   * Resolve a parsed reference into verse text for requested language mode:
   * langMode: 'bilingual' | 'en' | 'te'
   * enTranslation: 'BSB' | 'WEB' | 'KJV'
   */
  async getPassage(parsedRef, { langMode = 'bilingual', enTranslation = 'BSB', maxVersesPerRef = 8 } = {}) {
    if (!parsedRef) return null;
    const wantEn = langMode === 'en' || langMode === 'bilingual';
    const wantTe = langMode === 'te' || langMode === 'bilingual';

    const fetchLang = async (tr) => {
      const lines = [];
      let truncated = false;
      for (const seg of parsedRef.segments) {
        const chMap = await this.getChapter(tr, parsedRef.usfm, seg.chapter);
        if (!chMap) return null;
        const availableNums = Object.keys(chMap).map(Number).sort((a, b) => a - b);
        const endVerse = Math.min(seg.end, availableNums[availableNums.length - 1] || seg.end);
        for (let v = seg.start; v <= endVerse; v++) {
          const txt = chMap[String(v)];
          if (!txt) continue;
          if (lines.length >= maxVersesPerRef) {
            truncated = true;
            break;
          }
          lines.push({ chapter: seg.chapter, verse: v, text: txt });
        }
        if (truncated) break;
      }
      if (!lines.length) return null;
      return {
        translation: tr,
        lines,
        truncated,
        text: lines.map(l => `${l.verse} ${l.text}`).join(' ')
      };
    };

    const [en, te] = await Promise.all([
      wantEn ? fetchLang(enTranslation) : Promise.resolve(null),
      wantTe ? fetchLang('TEL') : Promise.resolve(null)
    ]);

    return {
      ref: parsedRef,
      en,
      te
    };
  }

  /**
   * 1-Click Offline Sync: Downloads an entire Bible into IndexedDB for 100% airplane-mode use!
   * target: 'TEL' (all 66 books from MIT jsDelivr repo) or 'BSB' (single complete.json from HelloAO)
   */
  async downloadOfflinePack(target = 'TEL', onProgress = () => {}) {
    const tr = target.toUpperCase();
    if (tr === 'TEL') {
      let done = 0;
      const total = BOOKS.length;
      for (const book of BOOKS) {
        onProgress({ done, total, label: `Downloading ${book.te} (${book.en})...` });
        await this._fetchTeluguChapter(book.usfm, 1);
        done++;
      }
      onProgress({ done: total, total, label: 'Telugu Bible cached for 100% offline use!' });
      return true;
    }

    if (tr === 'BSB') {
      onProgress({ done: 0, total: 100, label: 'Downloading BSB English Bible (~7 MB)...' });
      const res = await fetch(`${this.helloAoBase}/BSB/complete.json`);
      if (!res.ok) throw new Error('Failed to download BSB complete.json');
      onProgress({ done: 40, total: 100, label: 'Indexing chapters into offline storage...' });
      const data = await res.json();
      const books = data.books || [];
      const batch = [];
      for (const b of books) {
        const usfm = b.id || b.book?.id;
        for (const ch of (b.chapters || [])) {
          const chNum = ch.chapter?.number ?? ch.number;
          const vMap = this._extractHelloAoVerses(ch.chapter ? ch : { chapter: ch });
          if (usfm && chNum && vMap) {
            batch.push([`BSB:${usfm}:${chNum}`, vMap]);
          }
        }
      }
      onProgress({ done: 75, total: 100, label: `Saving ${batch.length} chapters to IndexedDB...` });
      await this.cache.setMany(batch);
      onProgress({ done: 100, total: 100, label: `BSB English Bible (${batch.length} chapters) ready offline!` });
      return true;
    }

    throw new Error(`Offline bulk pack not supported for ${tr}. Use BSB or TEL.`);
  }
}
