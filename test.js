// node test.js
const assert = require("assert");
const T = require("./pianoroll.js");
const eq = assert.deepStrictEqual;

const Amin = T.makeKey("A", "minor"), Ador = T.makeKey("A", "dorian"), C = T.makeKey("C", "major");
const names = (toks, key) => T.buildProgression(toks, key).map(c => c.name);
const nums = (toks, key) => T.buildProgression(toks, key).map(c => c.numeral);

// keys and spelling
eq(T.makeKey("Eb", "major").scale.map(iv => T.spell((3 + iv) % 12, T.makeKey("Eb", "major"))), ["Eb", "F", "G", "Ab", "Bb", "C", "D"]);
eq(Object.values(T.makeKey("G#", "harmonic").names).includes("F##"), true);
assert.strictEqual(T.makeKey("H", "major"), null);

// chord names, extended qualities, slash chords
eq(names(["Am", "F/A", "C6/9", "G7b9", "Dm11", "Bm7b5"], Amin), ["Am", "F/A", "C6/9", "G7b9", "Dm11", "Bm7b5"]);
assert.strictEqual(T.parseChordToken("Cxyz", C), null);

// scale degrees follow the mode: 4 is minor in Aeolian, major in Dorian
eq(names(["1", "4", "5"], Amin), ["Am", "Dm", "Em"]);
eq(names(["1", "4", "5"], Ador), ["Am", "D", "Em"]);
eq(nums(["1", "4", "5"], Ador), ["i", "IV", "v"]);
eq(names(["27", "57", "1maj7", "79"], C), ["Dm7", "G7", "Cmaj7", "Bm7b5(b9)"]);
eq(names(["5/B"], C), ["G/B"]);

// Roman numerals use standard case
eq(names(["ii7", "V7", "Imaj7", "vii°", "viiø7", "III+"], C), ["Dm7", "G7", "Cmaj7", "Bdim", "Bm7b5", "Eaug"]);

// borrowed and secondary chords, numeral slash bass
eq(names(["bVI", "bVII", "iv"], C), ["Ab", "Bb", "Fm"]);
eq(names(["V/V", "V7/ii", "vii°7/V"], C), ["D", "A7", "F#dim7"]);
eq(names(["I/E"], C), ["C/E"]);

// lengths and key changes
eq(T.parseLength("2"), { n: 2, unit: "bar" });
eq(T.parseLength("3b"), { n: 3, unit: "beat" });
eq(T.parseLength("1/2"), { n: 0.5, unit: "bar" });
assert.strictEqual(T.parseLength("0"), null);
const mod = T.buildProgression(["1", "@D:dorian", "1", "@:lydian", "1"], C);
eq(mod.map(c => c.name), ["C", "Dm", "D"]);

// note classes: 0 chord, 1 tension, 2 outside, 3 avoid
const [cmaj] = T.buildProgression(["1"], C), [g7] = T.buildProgression(["57"], C);
eq([64, 62, 65, 63, 61].map(p => T.classify(p, cmaj)), [0, 1, 3, 2, 3]); // E chord, D tension, F avoid, Eb outside, Db avoid (b9)
assert.strictEqual(T.classify(68, g7), 2);                            // Ab over G7 = b9, allowed: outside, not avoid
assert.strictEqual(T.classify(72, g7), 3);                            // C over G7 = 11, avoid

// voice leading: C -> F -> G moves by small steps and keeps the common tone
const v = T.voiceLead(T.buildProgression(["C", "F", "G"], C));
const maxStep = (a, b) => Math.max(...a.map(n => Math.min(...b.map(m => Math.abs(n - m)))));
eq(v.map(x => x.upper), [[48, 52, 55], [48, 53, 57], [47, 50, 55]]);   // C E G -> C F A -> B D G
assert.ok(maxStep(v[1].upper, v[0].upper) <= 2 && maxStep(v[2].upper, v[1].upper) <= 2);
eq(v.map(x => x.bass), [36, 41, 43]);

// Live 12's other scales: non-7-note scales use flat/sharp spelling, triads that fit the scale,
// and no numerals; unnamed shapes show as an inversion or as their notes
const pent = T.makeKey("C", "major-pentatonic");
eq(names(["1", "2", "3", "5"], pent), ["C", "Dsus4", "E7sus4(no5)", "Am"]);
assert.strictEqual(T.parseChordToken("6", pent), null);                   // no 6th note in a 5-note scale
eq(T.degLabels(pent)[6], "—   note 6   not in this scale");
eq(T.degLabels(pent).slice(1, 6).map(l => l.split("   ")[2]), ["home", "away", "tension", "calm", "calm"]);
eq(T.degLabels(T.makeKey("C", "whole-tone"))[3], "Eaug   note 3   colour");   // symmetric: no natural home
eq(names(["2", "4"], T.makeKey("A", "hungarian-minor")), ["B-D#-F", "D#-F-A"]);
eq(names(["1", "@D:minor-blues", "4"], C), ["C", "Fm/G#"]);
eq(names(["1"], T.makeKey("Eb", "whole-tone")), ["Ebaug"]);
const notesOf = (t, m) => { const k = T.makeKey(t, m); return k.scale.map(iv => T.spell((k.pc + iv) % 12, k)).join(" "); };
eq(notesOf("C", "minor-pentatonic"), "C Eb F G Bb");      // spelled from C minor, not with sharps
eq(notesOf("C", "minor-blues"), "C Eb F F# G Bb");
eq(notesOf("E", "minor-pentatonic"), "E G A B D");

// progression presets: major-key list in major keys, minor-key list in minor modes, none in 5-note scales
assert.strictEqual(T.presetLabels(C)[0], "Pop   C G Am F");
assert.ok(T.presetLabels(Amin).includes("Andalusian   Am G F E"));
assert.ok(T.presetLabels(C).includes("Jazz ii-V-I   Dm7 G7 Cmaj7"));
assert.ok(T.presetLabels(C).includes("Backdoor   Dm7 Bb7 Cmaj7"));                 // flat spelling kept
assert.ok(T.presetLabels(C).includes("Lydian vamp   C D"));
assert.ok(T.presetLabels(C).includes("Mixolydian vamp   C Bb"));
eq(T.presetLabels(pent), ["Presets need a 7-note scale"]);

// grid and quantize
assert.strictEqual(T.parseGrid("1/16"), 0.25);
assert.ok(Math.abs(T.parseGrid("1/8T") - 1 / 3) < 1e-9);
eq(T.quantizeNotes([{ pitch: 60, start: 0.3, dur: 0.1, vel: 90 }], 0.25)[0], { pitch: 60, start: 0.25, dur: 0.25, vel: 90 });

// chord slots: indexes into DEG/QUAL/LEN/INV option lists
const slot = (deg, qual = 0, len = 4, inv = 0) => T.slotChord({ deg, qual, len, inv }, Amin);
assert.strictEqual(slot(0), null);                                        // "—" = off
eq([1, 4, 6].map(d => slot(d).name), ["Am", "Dm", "F"]);                 // auto follows the scale
eq(T.slotChord({ deg: 4, qual: 0, len: 4, inv: 0 }, Ador).name, "D");     // ...and the mode
eq(slot(5, 1).name, "Em7");                                               // auto 7
eq(slot(5, 12).name, "E7");                                               // explicit 7 on degree V
eq(slot(11).name, "F");                                                   // bVI in A minor = F
eq(slot(16, 1).name, "B7");                                               // V/V auto 7 in A minor
eq(slot(1, 0, 5, 1).name, "Am/C");                                        // 1st inversion
eq(slot(1, 0, 5, 3).name, "Am");                                          // 3rd inv ignored on a triad
eq(T.degLabels(Amin).slice(0, 2), ["— remove chord", "Am   i   home"]);       // novice menu: name, numeral, role
eq(T.degLabels(Amin)[11], "F   bVI   same as VI");
// roles follow the mode: bVII in minor is away, vi° in dorian and #iv° in lydian are tension
const roles = m => T.degLabels(T.makeKey("C", m)).slice(1, 8).map(l => l.split("   ")[2]);
eq(roles("major"), ["home", "away", "calm", "away", "tension", "calm", "tension"]);
eq(roles("minor")[6], "away");
eq(roles("dorian")[5], "tension");
eq(roles("lydian")[3], "tension");
eq(roles("mixolydian")[2], "tension");                       // duplicate borrowed chord flagged
eq(T.degLabels(C)[16], "D   V/V   leads to G");
eq(slot(1, 0, 0).len, { n: 1, unit: "beat" });
eq(slot(1, 0, 3).len, { n: 0.5, unit: "bar" });

// preview: default 4 one-bar chords at 120 bpm (500 ms/beat, 8 s loop). Each chord = bass + 3 voices.
// Output is "pitch velocity"; velocity 0 = off. Offs are timed by tick().
const sent = []; global.outlet = (o, ...a) => { if (o === 1) sent.push(a); };
const ons = () => sent.filter(a => a[1] > 0), offs = () => sent.filter(a => a[1] === 0);
let now = 0; Date.now = () => now;
T.chordsound(1);
T.play(1);
now = 10; T.tick();                    // just after beat 0: chord 1
eq(sent.slice(0, 4), [[45, 70], [57, 60], [60, 60], [64, 60]]);   // A bass + A C E
now = 1990; T.tick();                  // chord 1 still sounding: no offs
assert.strictEqual(offs().length, 0);
now = 2011; T.tick();                  // chord 1 ends, chord 2 starts
assert.strictEqual(ons().length, 8);
assert.ok(offs().length >= 1);
now = 8050; T.tick();                  // wrapped: chords 3 and 4 flushed, chord 1 again
assert.strictEqual(ons().length, 20);
// harmony off mid-chord silences it at once; back on restarts it for the rest of the chord
T.chordsound(0);
let n = sent.length; now = 9050; T.tick();      // harmony off: nothing new starts
assert.strictEqual(ons().length, 20);
T.chordsound(1);
eq(sent.slice(n).map(a => a[1]), [70, 60, 60, 60]);
now = 9050 + 949; T.tick(); assert.strictEqual(sent.slice(n).filter(a => !a[1]).length, 0);  // 1.9 beats left = 950 ms
now = 9050 + 951; T.tick(); assert.ok(sent.slice(n).filter(a => !a[1]).length >= 1);
T.play(0);
// bug fix: a short note on a held chord tone must not cut the chord tone off
sent.length = 0; now = 20000;
T.chordsound(0);
T.play(1);
T.chordsound(1);                       // nothing at playBeat -1; start chords from the loop start
now = 20010; T.tick();                 // chord 1 (A minor) starts, includes 60 (C)
T.audition(60);                        // same pitch as a chord tone (C), 250 ms: retriggers it
const startLen = sent.length;
now = 20300; T.tick();                 // audition over, chord still holding: no off for 60
assert.ok(!sent.slice(startLen).some(a => a[0] === 60 && a[1] === 0));
now = 22100; T.tick();                 // chord over: 60 released
assert.ok(sent.slice(startLen).some(a => a[0] === 60 && a[1] === 0));
T.play(0);

// export goes to the first empty slot on the device's track; a new scene when all are full
const calls = [], full = new Set(["0", "1"]);
global.LiveAPI = class {
  constructor(p) { this.path = p === "this_device canonical_parent" ? '"live_set tracks 3"' : p; }
  getcount() { return 3; }
  get(k) { return k === "has_clip" ? [full.has(this.path.split(" ").pop()) ? 1 : 0] : [0]; }
  call(...a) { calls.push([this.path, ...a]); }
  set(...a) { calls.push([this.path, "set", ...a]); }
};
T.exportchords();
eq(calls[0], ["live_set tracks 3 clip_slots 2", "create_clip", 16]);
eq(calls[1], ["live_set tracks 3 clip_slots 2 clip", "set", "name", "Chords"]);
full.add("2"); calls.length = 0;
T.exportchords();
eq(calls[0], ["live_set", "create_scene", -1]);
eq(calls[1][0], "live_set tracks 3 clip_slots 3");

console.log("ok");
