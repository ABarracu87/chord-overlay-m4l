// Piano roll with a key, scale and chord overlay, for a Max for Live [v8ui].
// Draw notes over the progression, then export them to Live's highlighted clip slot.
//
// Chords come from the 8 slot selectors drawn at the top (click a field to pick), or from
// the advanced text input. Whichever was changed last is used.
//
// Messages:
//   chords <tokens...>   degrees (follow the mode): 1 6 3 7   57 = 7th chord on degree 5
//                        numerals (standard case):  i bVI V7/V ii7   |  names: Am F:2b C/E G7:1/2
//                        key change: @D:dorian  @Bb  @:lydian
//   tonic <A|Bb|F#...>   mode <major|minor|harmonic|melodic|dorian|phrygian|lydian|mixolydian|locrian>
//   timesig <num> <den>  grid <1/16|1/8T...>
//   play <0|1>  tick  chordsound <0|1>  mutenotes <0|1>
//   quantize  clear  exportnotes  exportchords
//   fromlive (or "Get Live scale")  tolive (or "Send scale to Live")
// Outlet 0: "tonic X" / "mode Y", so the menus follow fromlive.
// Outlet 1: "pitch velocity" for [midiformat] (velocity 0 = off). Note-offs are timed by "tick",
// which the patch's [metro] sends all the time, not only during playback.

autowatch = 1;
inlets = 1;
outlets = 2;

// ---------------------------------------------------------------- theory
const MODES = {
  major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10],
  harmonic: [0, 2, 3, 5, 7, 8, 11], melodic: [0, 2, 3, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10], phrygian: [0, 1, 3, 5, 7, 8, 10],
  lydian: [0, 2, 4, 6, 7, 9, 11], mixolydian: [0, 2, 4, 5, 7, 9, 10],
  locrian: [0, 1, 3, 5, 6, 8, 10],
  // The rest of Live 12's scale list. ponytail: interval sets from common definitions; "Get Live scale"
  // reads Live's own scale_intervals, so a scale Live defines differently still comes in exact.
  "harmonic-major": [0, 2, 4, 5, 7, 8, 11], "dorian-sharp4": [0, 2, 3, 6, 7, 9, 10],
  "phrygian-dominant": [0, 1, 4, 5, 7, 8, 10], "lydian-augmented": [0, 2, 4, 6, 8, 9, 11],
  "lydian-dominant": [0, 2, 4, 6, 7, 9, 10], "super-locrian": [0, 1, 3, 4, 6, 8, 10],
  "whole-tone": [0, 2, 4, 6, 8, 10], "half-whole-dim": [0, 1, 3, 4, 6, 7, 9, 10],
  "whole-half-dim": [0, 2, 3, 5, 6, 8, 9, 11], "minor-blues": [0, 3, 5, 6, 7, 10],
  "minor-pentatonic": [0, 3, 5, 7, 10], "major-pentatonic": [0, 2, 4, 7, 9],
  "spanish-8-tone": [0, 1, 3, 4, 5, 6, 8, 10], "bhairav": [0, 1, 4, 5, 7, 8, 11],
  "hungarian-minor": [0, 2, 3, 6, 7, 8, 11], "hirajoshi": [0, 2, 3, 7, 8], "in-sen": [0, 1, 5, 7, 10],
  "iwato": [0, 1, 5, 6, 10], "kumoi": [0, 2, 3, 7, 9], "pelog-selisir": [0, 1, 3, 7, 8],
  "pelog-tembung": [0, 1, 5, 7, 8], "messiaen-3": [0, 2, 3, 4, 6, 7, 8, 10, 11],
  "messiaen-4": [0, 1, 2, 5, 6, 7, 8, 11], "messiaen-5": [0, 1, 5, 6, 7, 11],
  "messiaen-6": [0, 2, 4, 5, 6, 8, 10, 11], "messiaen-7": [0, 1, 2, 3, 5, 6, 7, 8, 9, 11],
};
const MODE_ALIAS = { ionian: "major", aeolian: "minor" };
// Live 12 scale_name for each mode, used by "Send scale to Live". ponytail: names as shown in Live 12's
// Scale menu; if Live rejects one, the Max console says so.
const LIVE_SCALES = {
  "Major": "major", "Minor": "minor", "Dorian": "dorian", "Mixolydian": "mixolydian", "Lydian": "lydian",
  "Phrygian": "phrygian", "Locrian": "locrian", "Whole Tone": "whole-tone", "Half-whole Dim.": "half-whole-dim",
  "Whole-half Dim.": "whole-half-dim", "Minor Blues": "minor-blues", "Minor Pentatonic": "minor-pentatonic",
  "Major Pentatonic": "major-pentatonic", "Harmonic Minor": "harmonic", "Harmonic Major": "harmonic-major",
  "Dorian #4": "dorian-sharp4", "Phrygian Dominant": "phrygian-dominant", "Melodic Minor": "melodic",
  "Lydian Augmented": "lydian-augmented", "Lydian Dominant": "lydian-dominant", "Super Locrian": "super-locrian",
  "8-Tone Spanish": "spanish-8-tone", "Bhairav": "bhairav", "Hungarian Minor": "hungarian-minor",
  "Hirajoshi": "hirajoshi", "In-Sen": "in-sen", "Iwato": "iwato", "Kumoi": "kumoi",
  "Pelog Selisir": "pelog-selisir", "Pelog Tembung": "pelog-tembung", "Messiaen 3": "messiaen-3",
  "Messiaen 4": "messiaen-4", "Messiaen 5": "messiaen-5", "Messiaen 6": "messiaen-6", "Messiaen 7": "messiaen-7",
};
const LETTERS = "CDEFGAB", LETTER_PC = [0, 2, 4, 5, 7, 9, 11];
const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const TONICS = ["C", "Db", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"]; // menu spelling

// Interval sets from the root. Order = stacking order, used for voicing.
const QUAL = {
  "": [0, 4, 7], maj: [0, 4, 7], M: [0, 4, 7], m: [0, 3, 7], min: [0, 3, 7], "-": [0, 3, 7],
  dim: [0, 3, 6], "°": [0, 3, 6], o: [0, 3, 6], aug: [0, 4, 8], "+": [0, 4, 8],
  sus2: [0, 2, 7], sus4: [0, 5, 7], sus: [0, 5, 7], 5: [0, 7],
  6: [0, 4, 7, 9], m6: [0, 3, 7, 9], "6/9": [0, 4, 7, 9, 14], "69": [0, 4, 7, 9, 14],
  7: [0, 4, 7, 10], maj7: [0, 4, 7, 11], M7: [0, 4, 7, 11], m7: [0, 3, 7, 10], "-7": [0, 3, 7, 10],
  mmaj7: [0, 3, 7, 11], mMaj7: [0, 3, 7, 11], m7b5: [0, 3, 6, 10], "ø": [0, 3, 6, 10], "ø7": [0, 3, 6, 10],
  dim7: [0, 3, 6, 9], "°7": [0, 3, 6, 9], o7: [0, 3, 6, 9], aug7: [0, 4, 8, 10], "7#5": [0, 4, 8, 10],
  "7b5": [0, 4, 6, 10], "7sus4": [0, 5, 7, 10], "7sus": [0, 5, 7, 10], "7sus4(no5)": [0, 5, 10],
  "7b9": [0, 4, 7, 10, 13], "7#9": [0, 4, 7, 10, 15], "7#11": [0, 4, 7, 10, 18], "7b13": [0, 4, 7, 10, 20],
  add9: [0, 4, 7, 14], madd9: [0, 3, 7, 14], add11: [0, 4, 7, 17], madd11: [0, 3, 7, 17],
  9: [0, 4, 7, 10, 14], maj9: [0, 4, 7, 11, 14], m9: [0, 3, 7, 10, 14], "9sus4": [0, 5, 7, 10, 14],
  "maj9#11": [0, 4, 7, 11, 14, 18],
  11: [0, 4, 7, 10, 14, 17], m11: [0, 3, 7, 10, 14, 17],
  13: [0, 4, 7, 10, 14, 21], maj13: [0, 4, 7, 11, 14, 21], m13: [0, 3, 7, 10, 14, 21],
};
// Preferred display suffix for each interval set (first key wins).
const QUAL_NAME = {};
for (const k of ["", "m", "dim", "aug", "sus2", "sus4", "5", "6", "m6", "6/9", "7", "maj7", "m7", "mMaj7",
  "m7b5", "dim7", "aug7", "7b5", "7sus4", "7sus4(no5)", "7b9", "7#9", "7#11", "7b13", "add9", "madd9", "add11", "madd11",
  "9", "maj9", "m9", "9sus4", "maj9#11", "11", "m11", "13", "maj13", "m13"]) {
  const sig = QUAL[k].join(","); if (!(sig in QUAL_NAME)) QUAL_NAME[sig] = k;
}

const ROMAN = { i: 0, ii: 1, iii: 2, iv: 3, v: 4, vi: 5, vii: 6 };
const ROMAN_UP = ["I", "II", "III", "IV", "V", "VI", "VII"];
const NUM_RE = "(?:VII|VI|IV|V|III|II|I|vii|vi|iv|v|iii|ii|i)";
const ROMAN_TOKEN = new RegExp("^([b#]?)(" + NUM_RE + ")([°oø+]?)(maj7|7|9|11|13)?(?:/(?:([b#]?" + NUM_RE + ")|([A-G][#b]?)))?$");

function parseNote(s) {
  const m = /^([A-G])([#b]?)$/.exec(s);
  if (!m) return null;
  return { letter: LETTERS.indexOf(m[1]), pc: (LETTER_PC[LETTERS.indexOf(m[1])] + (m[2] === "#" ? 1 : m[2] === "b" ? 11 : 0)) % 12 };
}

// Key = tonic + mode, with every scale degree spelled on its own letter (A minor -> A B C D E F G).
function makeKey(tonicName, mode) {
  mode = MODE_ALIAS[mode] || mode;
  const t = parseNote(tonicName);
  if (!t || !MODES[mode]) return null;
  const scale = MODES[mode], names = {};
  if (scale.length !== 7) {
    // No one-letter-per-degree spelling. Borrow it from the tonic's major key (scale has a major 3rd)
    // or minor key (it doesn't): C minor blues = C Eb F F# G Bb. Notes outside that key are spelled
    // as b2, b3, #4, #5 (major) / b6 (minor), b7.
    const minor = !scale.includes(4), parent = makeKey(tonicName, minor ? "minor" : "major");
    scale.forEach(iv => {
      const pc = (t.pc + iv) % 12;
      names[pc] = parent.names[pc] || (iv === 6 || (iv === 8 && !minor) ? SHARPS : FLATS)[pc];
    });
  } else scale.forEach((iv, d) => {
    const letter = (t.letter + d) % 7, pc = (t.pc + iv) % 12;
    const diff = ((pc - LETTER_PC[letter] + 18) % 12) - 6;   // -6..5 semitones from the natural letter
    names[pc] = LETTERS[letter] + (diff > 0 ? "#".repeat(diff) : "b".repeat(-diff));
  });
  const flat = Object.values(names).some(n => n.includes("b"));
  return { tonic: tonicName, pc: t.pc, mode, scale, pcs: scale.map(iv => (t.pc + iv) % 12), names, flat };
}

const spell = (pc, key) => key.names[pc] || (key.flat ? FLATS : SHARPS)[pc];

// Stack thirds inside the scale from degree d: count 3 = triad, 4 = seventh, ... 7 = thirteenth.
function stackScale(scale, d, count) {
  const n = scale.length, abs = [];
  for (let k = 0; k < count; k++) { const i = d + 2 * k; abs.push(scale[i % n] + 12 * Math.floor(i / n)); }
  return abs.map(a => a - abs[0]);
}
// Triad on degree d. Outside 7-note scales, stacking every other note gives odd shapes (C E A in a
// pentatonic), so take the first common triad that fits the scale, else the stacked one.
function scaleTriad(key, d) {
  if (key.scale.length === 7) return stackScale(key.scale, d, 3);
  const root = key.pcs[d];
  const q = ["", "m", "sus4", "sus2", "dim", "aug", "5"].find(q => QUAL[q].every(i => key.pcs.includes((root + i) % 12)));
  return q !== undefined ? QUAL[q] : stackScale(key.scale, d, 3);
}

function qualityName(ivs) {
  const exact = QUAL_NAME[ivs.join(",")];
  if (exact !== undefined) return exact;
  // Longest known prefix, then each added tone by name: Bm7b5(b9), Cmaj7(9,11).
  const TENSION = { 13: "b9", 14: "9", 15: "#9", 17: "11", 18: "#11", 20: "b13", 21: "13" };
  for (let n = ivs.length - 1; n >= 2; n--) {
    const base = QUAL_NAME[ivs.slice(0, n).join(",")];
    if (base !== undefined) return base + "(" + ivs.slice(n).map(i => TENSION[i] || String(i)).join(",") + ")";
  }
  return "(" + ivs.join(",") + ")";
}

// Roman numeral for a chord in a key, or null if its root is outside the scale.
function romanFor(root, ivs, key) {
  const d = key.pcs.indexOf(root);
  if (d < 0 || key.scale.length !== 7) return null;   // numerals only mean something in 7-note scales
  const minor = ivs.includes(3) && !ivs.includes(4), dim = minor && ivs.includes(6) && !ivs.includes(7);
  const aug = ivs.includes(4) && ivs.includes(8) && !ivs.includes(7);
  const ext = ivs.some(i => i >= 9) ? (ivs.includes(11) && !minor ? "maj7" : "7") : "";
  return (minor ? ROMAN_UP[d].toLowerCase() : ROMAN_UP[d]) + (dim ? (ivs.includes(10) ? "ø" : "°") : aug ? "+" : "") + (dim && ivs.includes(10) ? "" : ext);
}

// Roman numerals use standard notation: case and marks set the quality (I major, ii minor,
// vii° diminished, viiø half-diminished, III+ augmented; V7 dominant, ii7 minor 7th, Imaj7).
function explicitIvs(upper, mark, ext) {
  let ivs = mark === "°" || mark === "o" ? [0, 3, 6] : mark === "ø" ? [0, 3, 6, 10] : mark === "+" ? [0, 4, 8] : upper ? [0, 4, 7] : [0, 3, 7];
  if (mark === "ø") return ext && ext !== "7" ? ivs.concat([14]) : ivs;
  const sev = ext === "maj7" ? 11 : mark === "°" || mark === "o" ? 9 : 10;
  if (ext) ivs = ivs.concat([sev]);
  if (ext === "9" || ext === "11" || ext === "13") ivs = ivs.concat([14]);
  if (ext === "11") ivs = ivs.concat([17]);
  if (ext === "13") ivs = ivs.concat([21]);
  return ivs;
}

function shiftName(name, acc) {
  if (acc === "#") return name.endsWith("b") ? name.slice(0, -1) : name + "#";
  if (acc === "b") return name.endsWith("#") ? name.slice(0, -1) : name + "b";
  return name;
}

// Root of a numeral, spelled from the degree's letter. Plain numerals use the key's own degree
// (VI in A minor = F). Accidentals are measured from the major scale on the tonic, the usual
// pop/jazz convention: bVI = Ab in C major and F in A minor.
function degreeNote(acc, num, key) {
  const ref = acc || key.scale.length !== 7 ? makeKey(key.tonic, "major") : key;   // numerals count major-scale degrees outside 7-note scales
  const pc = ref.pcs[ROMAN[num.toLowerCase()]];
  return { pc: (pc + (acc === "#" ? 1 : acc === "b" ? 11 : 0)) % 12, name: shiftName(ref.names[pc], acc) };
}

// "F:2" = 2 bars, "F:3b" = 3 beats, "F:1/2" = half a bar. Default 1 bar.
function parseLength(s) {
  if (s === undefined || s === "") return { n: 1, unit: "bar" };
  let m = /^(\d+(?:\.\d+)?)(b?)$/.exec(s);
  if (m && +m[1] > 0) return { n: +m[1], unit: m[2] ? "beat" : "bar" };
  m = /^(\d+)\/(\d+)$/.exec(s);
  if (m && +m[1] > 0 && +m[2] > 0) return { n: +m[1] / +m[2], unit: "bar" };
  return null;
}

// One chord token in a key -> chord object, or null.
function parseChordToken(tok, key) {
  const cut = tok.indexOf(":");
  const main = cut < 0 ? tok : tok.slice(0, cut);
  const len = parseLength(cut < 0 ? "" : tok.slice(cut + 1));
  if (!len) return null;

  let root, rootName = null, ivs, bass = null, numeral = null;
  const r = ROMAN_TOKEN.exec(main);
  const deg = /^([1-7])(maj7|7|9|11|13)?(?:\/([A-G][#b]?))?$/.exec(main);
  if (deg) {
    // Scale degree: quality is built from the scale, so changing mode changes the chord.
    const d = +deg[1] - 1, ext = deg[2];
    if (d >= key.scale.length) return null;            // e.g. degree 6 in a 5-note scale
    root = key.pcs[d];
    ivs = ext === "maj7" ? scaleTriad(key, d).concat([11])
      : ext ? stackScale(key.scale, d, { 7: 4, 9: 5, 11: 6, 13: 7 }[ext]) : scaleTriad(key, d);
    if (deg[3]) bass = parseNote(deg[3]).pc;
  } else if (r) {
    const [, acc, num, mark, ext, secondary, bassNote] = r;
    let rn = degreeNote(acc, num, key);
    if (secondary) {
      // V/V: the numeral is read in the major key of the target degree.
      const st = ROMAN_TOKEN.exec(secondary), t = degreeNote(st[1], st[2], key);
      rn = degreeNote(acc, num, makeKey(t.name, "major") || makeKey(FLATS[t.pc], "major"));
    }
    root = rn.pc; rootName = rn.name;
    ivs = explicitIvs(num === num.toUpperCase(), mark, ext);
    numeral = main;
    if (bassNote) bass = parseNote(bassNote).pc;
  } else {
    const m = /^([A-G][#b]?)(.*?)(?:\/([A-G][#b]?))?$/.exec(main);
    if (!m || !(m[2] in QUAL)) return null;
    root = parseNote(m[1]).pc; rootName = m[1];   // keep the spelling as written: Bb7 stays Bb7 in C
    ivs = QUAL[m[2]];
    if (m[3]) bass = parseNote(m[3]).pc;
  }
  const pcs = [...new Set(ivs.map(i => (root + i) % 12))];
  rootName = rootName || spell(root, key);
  let name = rootName + qualityName(ivs) + (bass !== null ? "/" + spell(bass, key) : "");
  if (qualityName(ivs).startsWith("(")) name = unknownName(root, ivs, key, bass);
  return { name, rootName, numeral: numeral || romanFor(root, ivs, key), root, ivs, pcs, bass, len, key };
}

// A shape with no name of its own: try it as an inversion of a known chord (G#-C-F = Fm/G#),
// else list its notes (D#-F-A).
function unknownName(root, ivs, key, bass) {
  const pcs = ivs.map(i => (root + i) % 12), low = bass !== null ? bass : root;
  for (const r of pcs) {
    const q = QUAL_NAME[pcs.map(p => (p - r + 12) % 12).sort((a, b) => a - b).join(",")];
    if (q !== undefined) return spell(r, key) + q + (r !== low ? "/" + spell(low, key) : "");
  }
  return pcs.map(p => spell(p, key)).join("-") + (bass !== null ? "/" + spell(bass, key) : "");
}

// Tokens -> chords. "@D:dorian", "@Bb" or "@:lydian" changes the key for the chords after it.
function buildProgression(toks, baseKey, report) {
  let key = baseKey;
  const out = [];
  for (const t of toks.map(String)) {
    if (t === "text") continue;
    const k = /^@([A-G][#b]?)?(?::([a-z0-9#-]+))?$/.exec(t);
    if (k) {
      const nk = makeKey(k[1] || key.tonic, k[2] || key.mode);
      if (nk) key = nk; else if (report) report("can't read key change '" + t + "'");
      continue;
    }
    const c = parseChordToken(t, key);
    if (c) out.push(c); else if (report) report("can't read chord '" + t + "'");
  }
  return out;
}

function isDominant(c) { return c.ivs.includes(4) && c.ivs.includes(10); }

// 0 chord tone, 1 scale tension, 2 outside the scale, 3 avoid note.
// Avoid = a half step above a chord tone (b9 and b13 are allowed over dominant chords).
function classify(pitch, c) {
  const pc = pitch % 12, iv = (pc - c.root + 12) % 12;
  if (c.pcs.includes(pc)) return 0;
  if (c.pcs.includes((pc + 11) % 12) && !(isDominant(c) && (iv === 1 || iv === 8))) return 3;
  return c.key.pcs.includes(pc) ? 1 : 2;
}

// Close voicings for each chord, choosing the inversion that moves least from the previous one.
// Returns [{bass, upper:[pitches]}]. Bass = slash note or root, in 36..47.
function voiceLead(chords) {
  let prev = null;
  return chords.map(c => {
    const pcs = c.pcs.length > 5 ? c.pcs.filter((_, i) => i !== 2) : c.pcs; // drop the 5th on 11/13 chords
    let best = null, bestCost = Infinity;
    for (let r = 0; r < pcs.length; r++) {
      for (let base = 46; base <= 66; base++) {
        if (base % 12 !== pcs[r]) continue;
        const v = [base];
        for (let k = 1; k < pcs.length; k++) {
          let n = v[v.length - 1] + 1;
          while (n % 12 !== pcs[(r + k) % pcs.length]) n++;
          v.push(n);
        }
        if (v[v.length - 1] > 84) continue;
        const near = (a, set) => Math.min(...set.map(b => Math.abs(a - b)));
        const cost = prev
          ? v.reduce((s, n) => s + near(n, prev), 0) + prev.reduce((s, p) => s + near(p, v), 0)
          : (r === 0 ? 0 : 100) + Math.abs(base - 52);
        if (cost < bestCost) { bestCost = cost; best = v; }
      }
    }
    prev = best;
    return { bass: 36 + (c.bass !== null ? c.bass : c.root), upper: best };
  });
}

// "1/16" -> 0.25 beats, "1/8T" -> 1/3 beat. null if unrecognised.
function parseGrid(s) {
  const m = /^1\/(\d+)(T?)$/.exec(String(s));
  return m ? (4 / +m[1]) * (m[2] ? 2 / 3 : 1) : null;
}

// Start snaps to the nearest grid line; length rounds to the grid, at least one cell.
function quantizeNotes(list, step) {
  return list.map(n => Object.assign({}, n, {
    start: Math.round(n.start / step) * step,
    dur: Math.max(step, Math.round(n.dur / step) * step),
  }));
}

// ---------------------------------------------------------------- chord slots
const MAX_SLOTS = 16;
const DEG_OPTS = ["—", "I", "II", "III", "IV", "V", "VI", "VII",
  "bII", "bIII", "#iv°", "bVI", "bVII", "V/ii", "V/iii", "V/IV", "V/V", "V/vi", "vii°/V"];
const QUAL_OPTS = ["from scale", "scale + 7th", "scale + 9th", "maj", "m", "dim", "aug", "sus2", "sus4", "5", "6", "m6",
  "7", "maj7", "m7", "m7b5", "dim7", "mMaj7", "7sus4", "9", "maj9", "m9", "add9", "11", "m11", "13", "7b9", "7#9"];
const LEN_OPTS = ["1 beat", "2 beats", "3 beats", "1/2 bar", "1 bar", "2 bars", "3 bars", "4 bars"];
const LEN_SUFFIX = [":1b", ":2b", ":3b", ":1/2", "", ":2", ":3", ":4"];
const INV_OPTS = ["root", "1st inv", "2nd inv", "3rd inv"];
const FIELDS = [["deg", DEG_OPTS], ["qual", QUAL_OPTS], ["len", LEN_OPTS], ["inv", INV_OPTS]];

// One slot -> chord, or null when the slot is off.
// "auto" qualities build from the scale for plain degrees (so they follow the mode);
// borrowed and secondary degrees use their standard quality (bVI major, #iv° diminished, V/V major).
function slotChord(s, key) {
  if (!s.deg) return null;
  const label = DEG_OPTS[s.deg], q = QUAL_OPTS[s.qual], plain = s.deg <= 7;
  let tok;
  if (s.qual < 3) {                    // the three "from scale" options
    const ext = ["", "7", "9"][s.qual];
    tok = plain ? s.deg + ext : label.replace(/(\/|$)/, ext + "$1");
  } else {
    tok = parseChordToken(plain ? String(s.deg) : label, key).rootName + (q === "maj" ? "" : q);
  }
  const c = parseChordToken(tok + LEN_SUFFIX[s.len], key);
  if (c && s.inv > 0 && s.inv < c.ivs.length) {
    c.bass = (c.root + c.ivs[s.inv]) % 12;
    c.name += "/" + spell(c.bass, key);
  }
  return c;
}

// Degree menu for novices: the real chord name first, then the numeral and what the chord does.
// ponytail: role words are rough rules of thumb by degree (1 home, 2/4 away, 3/6 calm, 5/7 tension).
// Classic progressions. Each chord = [degree, quality, length] as indexes into DEG_OPTS / QUAL_OPTS /
// LEN_OPTS. Quality: 0 from scale, 1 scale + 7th, 3 maj, 12 = 7. Length: 4 = 1 bar (default), 5 = 2 bars.
// Plain degrees follow the key, so a preset works in any key. Major-key presets are offered when the
// scale has a major 3rd, minor-key ones when it has a minor 3rd, and only if every chord exists.
const PRESETS = [
  ["maj", "Pop", [[1], [5], [6], [4]]],
  ["maj", "Pop, sad start", [[6], [4], [1], [5]]],
  ["maj", "50s doo-wop", [[1], [6], [4], [5]]],
  ["maj", "Folk / rock", [[1], [4], [5], [1]]],
  ["maj", "Plagal sway", [[1], [4], [1], [4]]],
  ["maj", "Rock (bVII)", [[1], [12], [4], [1]]],
  ["maj", "Rising", [[1], [2], [3], [4]]],
  ["maj", "Canon", [[1], [5], [6], [3], [4], [1], [4], [5]]],
  ["maj", "Circle of fifths", [[1], [4], [7], [3], [6], [2], [5], [1]]],
  ["maj", "Borrowed iv", [[1], [3], [4], [4, 4]]],
  ["maj", "Royal road", [[4, 1], [5, 1], [3, 1], [6]]],
  ["maj", "Neo-soul", [[2, 1], [5, 1], [3, 1], [6, 1]]],
  ["maj", "Jazz ii-V-I", [[2, 1], [5, 1], [1, 1, 5]]],
  ["maj", "Jazz turnaround", [[1, 1], [6, 1], [2, 1], [5, 1]]],
  ["maj", "Backdoor", [[2, 1], [12, 12], [1, 1, 5]]],
  ["maj", "Lydian vamp", [[1, 0, 5], [2, 3, 5]]],
  ["maj", "Mixolydian vamp", [[1, 0, 5], [12, 0, 5]]],
  ["maj", "12-bar blues", [[1, 12, 7], [4, 12, 5], [1, 12, 5], [5, 12], [4, 12], [1, 12], [5, 12]]],
  ["min", "Epic minor", [[1], [6], [3], [7]]],
  ["min", "Dark pop", [[1], [6], [7], [1]]],
  ["min", "Minor cadence", [[1], [4], [5, 3], [1]]],
  ["min", "Andalusian", [[1], [7], [6], [5, 3]]],
  ["min", "Minor rock", [[1], [7], [6], [7]]],
  ["min", "Minor circle", [[1], [4], [7], [3]]],
  ["min", "Dorian vamp", [[1, 0, 5], [4, 3, 5]]],
  ["min", "Phrygian vamp", [[1, 0, 5], [8, 0, 5]]],
  ["min", "Minor ii-V-i", [[2, 1], [5, 12], [1, 1, 5]]],
  ["min", "Minor blues", [[1, 1, 7], [4, 1, 5], [1, 1, 5], [5, 1], [4, 1], [1, 1], [5, 1]]],
];
const presetSlots = pr => pr[2].map(([deg, qual, len]) => ({ deg, qual: qual || 0, len: len || 4, inv: 0 }));
function presetsFor(key) {
  if (key.scale.length !== 7) return [];   // degree numbers mean other chords in 5-, 6- and 8-note scales
  const family = key.pcs.includes((key.pc + 4) % 12) ? "maj" : "min";
  return PRESETS.filter(pr => pr[0] === family && presetSlots(pr).every(sl => slotChord(sl, key)));
}
// Menu label: the name, then the chords it gives in the current key.
const presetLabels = key => presetsFor(key).length === 0 ? ["Presets need a 7-note scale"]
  : presetsFor(key).map(pr => pr[1] + "   " + presetSlots(pr).map(sl => slotChord(sl, key).name).join(" "));

// What a chord does in its key, from its notes, so it holds in every mode:
// no perfect 5th (dim/aug) = tension; shares 2 notes with the home chord = calm;
// holds the note a half step below home (it pulls there) = tension; anything else = away.
function roleOf(c, home, key) {
  if (c.root === home.root) return "home";
  if (!c.ivs.includes(7)) return "tension";
  if (c.pcs.filter(p => home.pcs.includes(p)).length >= 2) return "calm";
  return c.pcs.includes((key.pc + 11) % 12) ? "tension" : "away";
}
// Whole tone, diminished and Messiaen scales repeat when shifted (e.g. whole tone by 2 semitones),
// so no note is a natural home: their chords are labelled "colour" instead of a job.
const symmetric = key => [1, 2, 3, 4, 5, 6].some(t => key.scale.every(iv => key.scale.includes((iv + t) % 12)));
function degLabels(key) {
  const at = deg => slotChord({ deg, qual: 0, len: 4, inv: 0 }, key);
  const inKey = [1, 2, 3, 4, 5, 6, 7].map(at).filter(Boolean);
  return DEG_OPTS.map((d, i) => {
    if (!i) return "— remove chord";
    if (i <= 7 && i > key.scale.length) return "—   note " + i + "   not in this scale";
    const seven = key.scale.length === 7, c = at(i), twin = i > 7 && inKey.find(k => k.name === c.name);
    const target = d.split("/")[1];
    const role = i <= 7 ? (i > 1 && symmetric(key) ? "colour" : roleOf(c, inKey[0], key))
      : twin ? (seven ? "same as " + twin.numeral : "already in the scale")
      : target ? "leads to " + (seven ? at(ROMAN[target.toLowerCase()] + 1) : parseChordToken(target, key)).name
      : "borrowed";
    return c.name + "   " + (i > 7 ? d : seven ? c.numeral : "note " + i) + "   " + role;
  });
}

// ---------------------------------------------------------------- state
const LOW = 36, ROWS = 61;             // C1..C6 in Live's naming (C3 = 60)
const KW = 28, LH = 20, SH = LH + 84, HH = 30, VH = 70; // keyboard width, legend bar, slot strip bottom, chord header, velocity lane
const PB = { x: KW + 4, w: 100 };       // "Progressions" button in the top bar
const FH = 16;                         // slot field / menu item height
const TOP = SH + HH;                   // top of the note area
const EPS = 1e-6;
const onMultiple = (x, m) => Math.abs(x / m - Math.round(x / m)) < EPS;
const say = msg => { if (typeof post !== "undefined") post("chord-overlay: " + msg + "\n"); };

let baseKey = makeKey("A", "minor");
let slots = [1, 6, 3, 7].map(deg => ({ deg, qual: 0, len: 4, inv: 0 })); // one per chord, in order
let tokens = [];
let useText = false;                   // true after the text input was used, until a slot changes
let prog = [];                         // chords with .start/.end in beats, .slot when from a slot
let voicings = [];                     // voiceLead(prog), cached for playback
let notes = [];                        // {pitch, start, dur, vel}, times in beats (quarter notes)
let step = 0.25;
let sig = [4, 4];
let drag = null, velDrag = false;
let menu = null;                       // open slot dropdown: {slot, field, opts, x, y}

// playback
let playing = false, chordSound = 0, muteNotes = 0, tempo = 120, t0 = 0, lastBeat = 0, playBeat = -1, lastDraw = 0;

const barBeats = () => sig[0] * 4 / sig[1];
const lenBeats = c => c.len.unit === "beat" ? c.len.n : c.len.n * barBeats();
const totalBeats = () => Math.max(barBeats(), prog.length ? prog[prog.length - 1].end : 0);

function rebuild() {
  if (useText) prog = buildProgression(tokens, baseKey, say);
  else prog = slots.map((s, i) => { const c = slotChord(s, baseKey); if (c) c.slot = i; return c; }).filter(Boolean);
  let t = 0;
  for (const c of prog) { c.start = t; t += lenBeats(c); c.end = t; }
  voicings = voiceLead(prog);
  redraw();
}

function noteClass(n) {
  let worst = -1;
  for (const c of prog) if (c.start < n.start + n.dur - EPS && c.end > n.start + EPS) worst = Math.max(worst, classify(n.pitch, c));
  return worst;
}

// ---------------------------------------------------------------- Max messages
function chords(...toks) { tokens = toks.map(String); useText = true; rebuild(); }
function tonic(t) {
  const k = makeKey(String(t), baseKey.mode);
  if (k) { baseKey = k; rebuild(); } else say("bad tonic '" + t + "'");
}
function mode(m) {
  const k = makeKey(baseKey.tonic, String(m));
  if (k) { baseKey = k; rebuild(); } else say("bad mode '" + m + "'");
}
function clear() { notes = []; redraw(); }
function bang() { redraw(); }
function timesig(num, den) {
  num = Math.round(num); den = Math.round(den);
  if (num < 1 || num > 32 || ![1, 2, 4, 8, 16, 32].includes(den)) { say("bad time signature"); return; }
  sig = [num, den]; rebuild();
}
function grid(s) {
  const g = parseGrid(s);
  if (g) { step = g; redraw(); } else say("bad grid '" + s + "'");
}
function quantize() { notes = quantizeNotes(notes, step); redraw(); }
function exportnotes() { writeClip(notes, "Notes"); }
function exportchords() {
  const out = [];
  voicings.forEach((v, i) => {
    const c = prog[i], dur = c.end - c.start;
    out.push({ pitch: v.bass, start: c.start, dur, vel: 90 });
    for (const p of v.upper) out.push({ pitch: p, start: c.start, dur, vel: 80 });
  });
  writeClip(out, "Chords");
}

// ---- preview playback: loops the whole progression at Live's tempo, out through [makenote]
// ponytail: tempo is read when Play starts; restart Play after changing Live's tempo.
function play(on) {
  if (+on) {
    try { tempo = +new LiveAPI("live_set").get("tempo")[0] || 120; } catch (e) { tempo = 120; }
    t0 = Date.now(); lastBeat = 0; playing = true;
  } else {
    playing = false; playBeat = -1; release(() => true); redraw();
  }
}
// Harmony on/off. Takes effect at once during playback: switching off silences the chord
// that is sounding, switching on starts it for the rest of its length.
function chordsound(on) {
  on = +on ? 1 : 0;
  if (on === chordSound) return;
  chordSound = on;
  const i = playing ? prog.findIndex(c => playBeat >= c.start && playBeat < c.end) : -1;
  if (i >= 0) {
    const v = voicings[i], ms = (prog[i].end - playBeat) * 60000 / tempo;
    if (on) { start(v.bass, 70, ms, "chord"); for (const p of v.upper) start(p, 60, ms, "chord"); }
    else release(v => v.src === "chord");
  }
  redraw();
}

// Mute the written notes in the preview. Like Harmony, it takes effect at once.
function mutenotes(m) {
  m = +m ? 1 : 0;
  if (m === muteNotes) return;
  muteNotes = m;
  if (!playing) return;
  if (m) { release(v => v.src === "note"); return; }
  for (const n of notes)
    if (playBeat >= n.start && playBeat < n.start + n.dur) start(n.pitch, n.vel, (n.start + n.dur - playBeat) * 60000 / tempo, "note");
}

// Sounding notes. Several sources can share a pitch (a written note on a chord tone): a pitch is
// released only when its last voice ends, so a short note can't cut off a held chord tone.
// Output is "pitch velocity" for [midiformat]; velocity 0 = note off.
let voices = [];
function start(pitch, vel, ms, src) {
  if (voices.some(v => v.pitch === pitch)) outlet(1, pitch, 0);   // retrigger so the new attack is heard
  outlet(1, pitch, vel);
  voices.push({ pitch, offAt: Date.now() + ms, src });
}
function release(match) {
  const gone = voices.filter(match);
  voices = voices.filter(v => !match(v));
  for (const p of new Set(gone.map(v => v.pitch))) if (!voices.some(v => v.pitch === p)) outlet(1, p, 0);
}

// Called by a [metro]. Sends every note that starts in [lastBeat, now).
function tick() {
  const now = Date.now();
  release(v => v.offAt <= now);
  if (!playing) return;
  const total = totalBeats(), msPerBeat = 60000 / tempo;
  let beat = (Date.now() - t0) / msPerBeat;
  if (beat >= total) {
    emit(lastBeat, total, msPerBeat);
    t0 += total * msPerBeat; beat -= total; lastBeat = 0;
  }
  emit(lastBeat, beat, msPerBeat);
  lastBeat = beat; playBeat = beat;
  if (Date.now() - lastDraw > 33) { lastDraw = Date.now(); redraw(); }
}

function emit(from, to, msPerBeat) {
  const inWin = t => t >= from - EPS && t < to - EPS;
  if (!muteNotes) for (const n of notes) if (inWin(n.start)) start(n.pitch, n.vel, n.dur * msPerBeat, "note");
  if (!chordSound) return;
  prog.forEach((c, i) => {
    if (!inWin(c.start)) return;
    const ms = (c.end - c.start) * msPerBeat, v = voicings[i];
    start(v.bass, 70, ms, "chord");
    for (const p of v.upper) start(p, 60, ms, "chord");
  });
}

function audition(pitch, vel) { start(pitch, vel || 100, 250, "audition"); }

// Read Live 12's Scale setting into the device.
function fromlive() {
  const s = new LiveAPI("live_set");
  const root = +s.get("root_note")[0], name = [].concat(s.get("scale_name")).join(" ");
  const ivs = [].concat(s.get("scale_intervals")).map(Number).join(",");
  let m = Object.keys(MODES).find(k => MODES[k].join(",") === ivs) || LIVE_SCALES[name];
  if (ivs && !m) { MODES.live = ivs.split(",").map(Number); m = "live"; }   // a scale we don't list: take Live's notes
  if (!m) { say("Live scale '" + name + "' has no match here; key unchanged"); return; }
  baseKey = makeKey(TONICS[root], m);
  outlet(0, "tonic", baseKey.tonic);
  outlet(0, "mode", baseKey.mode);
  rebuild();
}
// Push the device key to Live 12's Scale setting, so Live's own clip highlighting matches.
function tolive() {
  const s = new LiveAPI("live_set");
  s.set("root_note", baseKey.pc);
  const name = Object.keys(LIVE_SCALES).find(n => LIVE_SCALES[n] === baseKey.mode);
  if (name) s.set("scale_name", name); else say("Live has no scale for '" + baseKey.mode + "'");
}
// Readable button labels: a message box sends its first word as the message name.
//   "Get Live scale" -> fromlive    "Send scale to Live" -> tolive
function anything() {
  if (messagename === "Get") fromlive();
  else if (messagename === "Send") tolive();
}

// Each export goes into the first empty clip slot on this device's track (a new scene if all are
// full), so earlier exports are never overwritten.
function writeClip(list, name) {
  const len = totalBeats();
  const track = new LiveAPI("this_device canonical_parent");
  const base = String(track.path).replace(/"/g, "");
  const n = track.getcount("clip_slots");
  let i = 0;
  while (i < n && +new LiveAPI(base + " clip_slots " + i).get("has_clip")[0]) i++;
  if (i === n) new LiveAPI("live_set").call("create_scene", -1);
  const path = base + " clip_slots " + i;
  new LiveAPI(path).call("create_clip", len);
  const clip = new LiveAPI(path + " clip");
  clip.set("name", name);
  clip.set("signature_numerator", sig[0]);
  clip.set("signature_denominator", sig[1]);
  clip.set("loop_end", len);
  clip.call("add_new_notes", {
    notes: list.map(n => ({ pitch: n.pitch, start_time: n.start, duration: n.dur, velocity: n.vel })),
  });
}

// ---------------------------------------------------------------- drawing
const COLORS = [[0.23, 0.9, 0.65], [1, 0.85, 0.3], [1, 0.55, 0.2], [1, 0.3, 0.4]]; // chord, tension, outside, avoid
const LEGEND = ["chord", "tension", "outside", "avoid"];

function redraw() { if (typeof mgraphics !== "undefined") mgraphics.redraw(); }

function layout() {
  const [w, h] = mgraphics.size;
  const rollB = h - VH;
  return { w, h, rollB, rowH: (rollB - TOP) / ROWS, beatW: (w - KW) / totalBeats() };
}
const yOf = (L, p) => TOP + (LOW + ROWS - 1 - p) * L.rowH;
const xOf = (L, beat) => KW + beat * L.beatW;
const rect = (g, x, y, w, h, r, gr, b, a) => { g.set_source_rgba(r, gr, b, a); g.rectangle(x, y, w, h); g.fill(); };
const text = (g, x, y, s, size, r, gr, b) => { g.set_source_rgba(r, gr, b, 1); g.set_font_size(size); g.move_to(x, y); g.show_text(s); };

function paint() {
  const g = mgraphics, L = layout(), total = totalBeats(), bar = barBeats(), beat = 4 / sig[1];
  rect(g, 0, 0, L.w, L.h, 0.09, 0.08, 0.12, 1);
  g.select_font_face("Arial");

  paintSlots(g, L);

  // overlay per chord: scale tones faint, chord tones soft, root strong
  const regions = prog.length ? prog : [{ start: 0, end: total, pcs: [], root: -1, key: baseKey }];
  let lastKey = null;
  for (const c of regions) {
    const x = xOf(L, c.start), cw = (c.end - c.start) * L.beatW;
    for (let p = LOW; p < LOW + ROWS; p++) {
      const pc = p % 12;
      const a = pc === c.root ? 0.5 : c.pcs.includes(pc) ? 0.3 : c.key.pcs.includes(pc) ? 0.14 : 0;
      if (a) rect(g, x, yOf(L, p), cw, L.rowH, 0.49, 0.19, 0.94, a);
    }
    if (c.name) {
      text(g, x + 4, SH + 12, c.name, 11, 0.88, 0.85, 0.96);
      if (c.numeral) text(g, x + 4, SH + 25, c.numeral, 10, 0.6, 0.58, 0.7);
    }
    const kName = c.key.tonic + " " + c.key.mode;
    if (kName !== lastKey && c !== regions[0]) text(g, x + 4, TOP + 10, "@" + kName, 9, 1, 0.85, 0.3);
    lastKey = kName;
  }

  // top bar: key and time signature left, colour legend right
  rect(g, 0, 0, L.w, LH, 0.12, 0.11, 0.16, 1);
  rect(g, PB.x, 2, PB.w, LH - 4, 0.3, 0.22, 0.45, 1);
  text(g, PB.x + 6, 14, "Progressions \u25BE", 10, 0.92, 0.9, 0.98);
  text(g, PB.x + PB.w + 10, 14, baseKey.tonic + " " + baseKey.mode + "   " + sig[0] + "/" + sig[1] + (useText ? "   (text input)" : ""), 11, 0.75, 0.72, 0.85);
  const lx = L.w - LEGEND.length * 62;
  LEGEND.forEach((s, i) => {
    rect(g, lx + i * 62, 6, 8, 8, ...COLORS[i], 1);
    text(g, lx + i * 62 + 11, 14, s, 9, 0.6, 0.58, 0.7);
  });

  // grid: bar lines strong, beat lines medium, grid cells faint
  for (let i = 0; i * step <= total + EPS; i++) {
    const t = i * step, a = onMultiple(t, bar) ? 0.4 : onMultiple(t, beat) ? 0.15 : 0.05;
    rect(g, xOf(L, t), SH, 1, L.h - SH, 1, 1, 1, a);
  }

  // keyboard
  for (let p = LOW; p < LOW + ROWS; p++) {
    const k = [1, 3, 6, 8, 10].includes(p % 12) ? 0.15 : 0.85, y = yOf(L, p);
    rect(g, 0, y, KW - 2, L.rowH - 1, k, k, k + 0.02, 1);
    // scale marker on the key: violet for scale notes, brighter for the tonic
    const sk = (playBeat >= 0 && prog.find(c => playBeat >= c.start && playBeat < c.end) || {}).key || baseKey;
    if (sk.pcs.includes(p % 12)) rect(g, KW - 8, y + 1, 5, L.rowH - 3, 0.49, 0.19, 0.94, p % 12 === sk.pc ? 1 : 0.55);
    if (p % 12 === 0) {
      rect(g, KW, y + L.rowH - 1, L.w - KW, 1, 1, 1, 1, 0.2);
      text(g, 2, y + L.rowH - 2, "C" + (Math.floor(p / 12) - 2), 8, 0.2, 0.2, 0.2);
    }
  }

  // velocity lane
  rect(g, 0, L.rollB, L.w, 1, 1, 1, 1, 0.3);
  text(g, 2, L.rollB + 12, "vel", 9, 0.6, 0.58, 0.7);

  // notes: colour = worst class over every chord the note sounds against; brightness = velocity
  for (const n of notes) {
    const cls = noteClass(n), [r, gr, bl] = cls < 0 ? [0.7, 0.7, 0.7] : COLORS[cls];
    const vh = (VH - 6) * n.vel / 127;
    rect(g, xOf(L, n.start), L.h - vh, 3, vh, r, gr, bl, 1);
    if (n.pitch >= LOW && n.pitch < LOW + ROWS)
      rect(g, xOf(L, n.start) + 1, yOf(L, n.pitch) + 1, n.dur * L.beatW - 2, L.rowH - 2, r, gr, bl, 0.35 + 0.65 * n.vel / 127);
  }

  // playhead
  if (playBeat >= 0) rect(g, xOf(L, playBeat), SH, 2, L.h - SH, 1, 1, 1, 0.8);

  if (menu) paintMenu(g, L);
}

// Slot strip: each slot sits above its chord on the timeline, as wide as the chord is long.
// 4 fields (degree, quality, length, inversion) and the chord name. "+" (left corner) adds a chord.
function paintSlots(g, L) {
  rect(g, 1, LH + 1, KW - 3, FH * 2, 0.2, 0.19, 0.26, 1);
  text(g, 9, LH + 2 + FH + 4, "+", 16, 0.85, 0.83, 0.92);
  if (useText) {
    text(g, KW + 8, LH + 30, "Text input in use. Click + to go back to the chord slots.", 11, 0.6, 0.58, 0.7);
    return;
  }
  const current = playBeat >= 0 ? prog.find(c => playBeat >= c.start && playBeat < c.end) : null;
  prog.forEach(c => {
    const s = slots[c.slot], x = xOf(L, c.start), w = (c.end - c.start) * L.beatW;
    const fit = str => str.slice(0, Math.max(1, Math.floor((w - 10) / 6)));
    const lit = current === c;
    rect(g, x + 1, LH + 1, w - 2, SH - LH - 2, lit ? 0.3 : 0.14, lit ? 0.22 : 0.13, lit ? 0.45 : 0.19, 1);
    FIELDS.forEach(([field, opts], f) => {
      const y = LH + 2 + f * FH;
      rect(g, x + 3, y + 1, w - 6, FH - 2, 0.2, 0.19, 0.26, 1);
      const label = f === 0 && c.numeral && s.deg <= 7 ? c.numeral : opts[s[field]];
      text(g, x + 6, y + 12, fit(label + " \u25BE"), 10, 0.85, 0.83, 0.92);
    });
    text(g, x + 6, LH + 2 + 4 * FH + 13, fit(c.name), 11, 0.23, 0.9, 0.65);
  });
}

function menuGeom(L) {
  const colW = menu.field === "preset" ? 330 : menu.field === "deg" ? 170 : 80, rows = Math.max(1, Math.floor((L.h - menu.y - 4) / FH));
  const cols = Math.ceil(menu.opts.length / rows);
  return { colW, rows, cols, x: Math.max(0, Math.min(menu.x, L.w - cols * colW)), y: menu.y };
}

function paintMenu(g, L) {
  const M = menuGeom(L), sel = menu.field === "preset" ? -1 : slots[menu.slot][menu.field];
  rect(g, M.x, M.y, M.cols * M.colW, Math.min(menu.opts.length, M.rows) * FH, 0.16, 0.15, 0.22, 0.97);
  menu.opts.forEach((o, i) => {
    const x = M.x + Math.floor(i / M.rows) * M.colW, y = M.y + (i % M.rows) * FH;
    if (i === sel) rect(g, x, y, M.colW, FH, 0.49, 0.19, 0.94, 0.6);
    text(g, x + 6, y + 12, o, 10, 0.9, 0.88, 0.96);
  });
}

// ---------------------------------------------------------------- mouse
// Slot strip: click a field to open its list, click an item to choose it.
// Keyboard: click to hear a note.
// Roll: click empty = add note (drag right to lengthen), click note = delete.
// Velocity lane: click or drag sets the velocity of notes starting under the pointer.
function setVelocityAt(x, y) {
  const L = layout(), tol = Math.max(3, step * L.beatW / 2);
  const v = Math.max(1, Math.min(127, Math.round(127 * (L.h - y) / (VH - 6))));
  for (const n of notes) if (Math.abs(xOf(L, n.start) - x) <= tol) n.vel = v;
  redraw();
}

function onclick(x, y) {
  const L = layout();
  if (menu) {
    const M = menuGeom(L), col = Math.floor((x - M.x) / M.colW), row = Math.floor((y - M.y) / FH);
    const i = col * M.rows + row;
    if (x >= M.x && col < M.cols && row >= 0 && row < M.rows && i < menu.opts.length) {
      if (menu.field === "preset") { const pr = presetsFor(baseKey)[i]; if (pr) slots = presetSlots(pr); }
      else if (menu.field === "deg" && i === 0) slots.splice(menu.slot, 1);
      else slots[menu.slot][menu.field] = i;
      useText = false; rebuild();
    }
    menu = null; redraw(); return;
  }
  if (y < LH) {                         // top bar: only the Progressions button
    if (x >= PB.x && x < PB.x + PB.w) { menu = { field: "preset", opts: presetLabels(baseKey), x: PB.x, y: LH }; redraw(); }
    return;
  }
  if (y < SH) {
    if (x < KW) {                       // "+": add a chord (copy of the last one), or leave text mode
      if (!useText && slots.length < MAX_SLOTS) slots.push(Object.assign({}, slots[slots.length - 1] || { deg: 1, qual: 0, len: 4, inv: 0 }));
      useText = false; rebuild(); return;
    }
    const c = useText ? null : prog.find(p => x >= xOf(L, p.start) && x < xOf(L, p.end));
    const f = Math.floor((y - LH - 2) / FH);
    if (c && f >= 0 && f < FIELDS.length) {
      menu = { slot: c.slot, field: FIELDS[f][0], opts: f === 0 ? degLabels(baseKey) : FIELDS[f][1], x: xOf(L, c.start), y: SH };
      redraw();
    }
    return;
  }
  if (y < TOP) return;
  const pitch = LOW + ROWS - 1 - Math.floor((y - TOP) / L.rowH);
  if (x < KW) { if (y < L.rollB) audition(pitch); return; }
  if (y >= L.rollB) { velDrag = true; setVelocityAt(x, y); return; }
  const beat = (x - KW) / L.beatW;
  if (beat >= totalBeats()) return;
  const i = notes.findIndex(n => n.pitch === pitch && beat >= n.start && beat < n.start + n.dur);
  if (i >= 0) { notes.splice(i, 1); drag = null; }
  else {
    drag = { pitch, start: Math.floor(beat / step + EPS) * step, dur: step, vel: 100 };
    notes.push(drag); if (!muteNotes) audition(pitch);
  }
  redraw();
}

function ondrag(x, y, but) {
  if (!but) { drag = null; velDrag = false; return; }
  if (velDrag) { setVelocityAt(x, y); return; }
  if (!drag) return;
  const L = layout();
  const end = Math.min(totalBeats(), Math.ceil(((x - KW) / L.beatW) / step - EPS) * step);
  drag.dur = Math.max(step, end - drag.start);
  redraw();
}

if (typeof mgraphics !== "undefined") {
  mgraphics.init();
  mgraphics.relative_coords = 0;
  mgraphics.autofill = 0;
}
rebuild();
if (typeof module !== "undefined") module.exports = {
  makeKey, parseChordToken, buildProgression, parseLength, classify, voiceLead, parseGrid, quantizeNotes, spell,
  slotChord, degLabels, presetLabels, play, tick, chordsound, mutenotes, audition, exportchords,
};
