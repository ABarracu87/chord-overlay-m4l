# chord-overlay-m4l

![Chord Overlay editor: Andalusian progression in Bb phrygian (Bbm Abm Gb F) with coloured notes](screenshot.png)

A Max for Live MIDI Effect (Live 12, Max 9) with its own piano roll. You set a key, a mode
and a chord progression, and they are drawn behind the grid as an overlay:

- Faint violet rows: notes in the scale.
- Soft violet rows: notes in the current chord.
- Strong violet rows: the chord's root.
- Violet markers on the keyboard: the notes of the scale, brightest on the tonic. During
  playback they follow any key change in the progression.

You draw notes freely, with no snapping. Each note is coloured by how it sits against the harmony.
Export writes the notes, or a voice-led version of the chords, into a Live clip.

## Files

- `pianoroll.js`: the editor and the music theory, run by a `[v8ui]` object.
- `chord-overlay.maxpat`: the device patch. An Edit button opens the editor in a floating window.
- `test.js`: tests the theory functions. Run `node test.js`.
- `build_amxd.py`: builds `Chord Overlay.amxd` from the patch.

## Install in Live

1. Run `python3 build_amxd.py`. It writes `Chord Overlay.amxd` into this folder. Run it again after
   any change to the patch. A change to `pianoroll.js` alone doesn't need a rebuild.
2. In Live's browser, click **Add Folder…** under **Places** and choose this folder.
3. Drag **Chord Overlay** from that place onto a MIDI track. Put an instrument after it so the
   preview makes sound.
4. Click **Edit** on the device to open the piano roll.

**If the piano roll is blank**, the device can't find `pianoroll.js`. Open the device's Max editor
(the small edit icon in the device title bar), go to **Options > File Preferences**, and add this
folder. You can also click Freeze (the snowflake) in that editor; this copies the script into the
device, but you'll have to freeze again after every script change.

**If Live won't load the .amxd**, build the device by hand instead:
1. Drag **Max MIDI Effect** onto a MIDI track and click its edit icon.
2. Open `chord-overlay.maxpat` in Max, then select all and copy.
3. Paste into the device editor, next to `midiin` / `midiout`, and save.

**In standalone Max** you can open `chord-overlay.maxpat` to draw and to try the theory. Export,
the Live tempo and the Live scale buttons only work inside Live. The preview's MIDI goes to Max's
MIDI output, not to a Live instrument.

## Key and mode

- **Key** and **mode** menus. The mode menu has every scale in Live 12's Scale menu: the seven
  church modes, harmonic and melodic minor, harmonic major, dorian #4, phrygian dominant, lydian
  augmented and dominant, super locrian, the pentatonics, minor blues, whole tone, both diminished
  scales, 8-tone Spanish, bhairav, Hungarian minor, hirajoshi, in-sen, iwato, kumoi, the two pelog
  scales and Messiaen modes 3 to 7.
- Scales without 7 notes (pentatonics, blues, whole tone, diminished, Messiaen) work differently:
  - Each chord is the first common triad that fits the scale (major, minor, sus4, sus2, dim, aug,
    power chord).
  - The chord menu says `note 1`, `note 2` and so on instead of Roman numerals, and degrees past
    the end of the scale are marked "not in this scale".
  - A shape with no common name is shown as an inversion (`Fm/G#`) or by its notes (`B-D#-F`).
  - Roles (`home`, `calm`, `away`, `tension`) use the same note rule as the 7-note modes. With no
    half step under the tonic, pentatonic scales have few `tension` chords.
  - Whole tone, both diminished scales and the Messiaen modes repeat when shifted (whole tone every
    2 semitones), so no note is a natural home. Note 1 is `home` only because you chose the key;
    every other chord is labelled `colour`.
- **Get Live scale** reads Live 12's Scale setting into the device. **Send scale to Live** pushes the device's
  key to Live, so Live's own clip highlighting matches.
- Note names are spelled for the key: Bb major shows Eb, not D#. G# harmonic minor shows F##. Scales without 7 notes borrow the spelling of the
  tonic's major key (if they have a major 3rd) or minor key: C minor pentatonic is C Eb F G Bb.

## Progression presets

Click **Progressions** in the top bar to pick a classic progression. Each one is shown with the
chords it gives in your current key, so you can see what you'll get before you choose. Picking one
fills the chord slots; after that you can change any slot or add more with **+**.

- Major keys (and lydian, mixolydian): Pop, Pop with a sad start, 50s doo-wop, Folk / rock,
  Plagal sway, Rock (bVII), Rising, Canon, Circle of fifths, Borrowed iv, Royal road, Neo-soul,
  Jazz ii-V-I, Jazz turnaround, Backdoor, Lydian vamp, Mixolydian vamp, 12-bar blues.
- Minor keys (and dorian, phrygian, the other minor-like modes): Epic minor, Dark pop, Minor
  cadence, Andalusian, Minor rock, Minor circle, Dorian vamp, Phrygian vamp, Minor ii-V-i, Minor blues.
- Chords can be longer than a bar: the ii-V-I ends on a 2-bar I, and the blues is 12 bars long.
- Presets follow the key and mode, so the same preset sounds different in dorian than in minor.
- Scales without 7 notes have no presets.

## Chord slots

The strip at the top of the editor holds one slot per chord. Each slot sits directly above its
chord on the timeline and is as wide as the chord is long. Click any field in a slot to open its
list, then click an option.

- **+**, in the top-left corner, adds a chord at the end as a copy of the last one. You can have up to 16.
- Setting a slot's degree to `—` removes that chord.

| Field | Options |
|---|---|
| Chord | Shown as the real chord name, its numeral and what it does: `home` (the tonic), `away`, `calm`, `tension`, `colour`, `borrowed` or `leads to X`. Roles come from the chord's notes, so they follow the mode: `VII` is `away` in minor, `vi°` is `tension` in dorian. Choices are I to VII, borrowed (`bII`, `bIII`, `#iv°`, `bVI`, `bVII`), secondary (`V/ii`, `V/iii`, `V/IV`, `V/V`, `V/vi`, `vii°/V`) |
| Quality | `from scale`, `scale + 7th` and `scale + 9th` build from the scale, so they change when you change the mode. Or choose a fixed quality: `maj`, `m`, `7`, `maj7`, `m7`, `m7b5`, `9` and others. |
| Length | 1, 2 or 3 beats, 1/2 bar, or 1 to 4 bars |
| Inversion | root, 1st, 2nd or 3rd (3rd only applies to 7th chords) |

On I to VII the degree field shows the real numeral for the current mode. For example, IV shows
as `iv` in A minor and `IV` in A dorian. The chord name is shown under each slot.

Accidentals on borrowed degrees are measured from the major scale on the tonic. So `bVI` is Ab
in C major and F in A minor.

## Advanced text input

For progressions the slots can't express, such as key changes or more than 8 chords, type into the
**Advanced** box and press Enter. While the text box is in use the header shows "(text input)".
Click **+** to switch back to the slots. Three styles can be mixed:

| Style | Example | Quality comes from |
|---|---|---|
| Scale degrees | `1 6 3 7` | The scale. **Changing the mode changes these chords**: `1 4 5` is Am Dm Em in A minor and Am D Em in A dorian. |
| Roman numerals | `i bVI V7/V ii7` | Standard notation. Upper case is major, lower case is minor, plus `°` / `o` (diminished), `ø` (half-diminished) and `+` (augmented). |
| Chord names | `Am F/A G7b9` | The name itself. |

**Degree extensions:** add a number after the degree.
- `57` is the 7th chord on degree 5. `29` is a 9th on degree 2.
- `4maj7` forces a major 7th.
- `611` / `613` are 11th / 13th chords on degree 6.

**Borrowed chords:** put an accidental before the numeral.
- `bVI`, `bVII` and `iv` in a major key (iv is borrowed by its lower case).
- The accidental moves the key's own degree, so `bVI` in C is Ab.

**Secondary chords:**
- `V/V`, `V7/ii`, `vii°7/V`.
- The numeral before the `/` is read in the major key of the degree after it.

**Slash chords** set the bass note: `C/E`, `5/B`, `I/E`.

**Chord name qualities:**
- Triads: `m`, `dim`, `aug`, `sus2`, `sus4`, `5`.
- Sixths: `6`, `m6`, `6/9`.
- Sevenths: `7`, `maj7`, `m7`, `mMaj7`, `m7b5`, `dim7`, `aug7`, `7b5`, `7sus4`.
- Altered: `7b9`, `7#9`, `7#11`, `7b13`.
- Added notes: `add9`, `madd9`, `add11`.
- Extended: `9`, `maj9`, `m9`, `9sus4`, `maj9#11`, `11`, `m11`, `13`, `maj13`, `m13`.

**Length:** add it after a colon. With no length, a chord lasts 1 bar.
- `F:2` is 2 bars.
- `F:3b` is 3 beats.
- `F:1/2` is half a bar.

**Key changes** inside a progression apply to every chord after them:
- `@D:dorian` changes the tonic and the mode.
- `@Bb` changes only the tonic.
- `@:lydian` changes only the mode.

The header shows each chord's name and Roman numeral. A new key is marked in yellow where it starts.

## Note colours

| Colour | Meaning |
|---|---|
| Green | A chord tone. |
| Yellow | Tension: a scale note that is not in the chord, such as a passing or neighbour note. |
| Orange | Outside the scale. |
| Red | Avoid note: a half step above a chord tone, like the 4th over a major chord or the b9 over a major chord. Over dominant 7th chords the b9 and b13 are allowed. |

A note that sounds across a chord change gets the worst colour from all the chords it overlaps.

## Editing

- Click an empty cell to add a note one grid cell long. Drag right to make it longer. Click a note to delete it.
- **Grid:** 1/4, 1/8, 1/16, 1/32, 1/8T or 1/16T. New notes and lengths follow it.
- **Quantize:** one click snaps every note's start and length to the grid.
- **Velocity:** the lane under the roll. Click or drag to set the velocity of the notes that start under the pointer.
- **Time:** the time signature, e.g. 6/8. Chord bars follow it, and export sets it on the clip.
- **Keyboard:** fixed range C1 to C6 (61 keys) in Live's note names, where C3 = MIDI 60.

## Preview

- **Play** loops the whole progression at Live's tempo. The notes go out of the device into the
  instrument after it on the track, and a white playhead moves across the roll. The slot that
  is playing is highlighted.
- **Harmony** (top row, next to Play) switches the voice-led chords on or off. It's off by default.
- **Mute notes** silences your written notes, so you can hear the harmony alone. While it's on,
  adding a note doesn't play it either.
- Both switches work during playback: switching off silences what's sounding, and switching
  on starts it for the rest of its length.
- Adding a note plays it, and so does clicking a key on the keyboard on the left.
- When a note you wrote and a chord note share a pitch, the shorter one ending doesn't cut off
  the other: a pitch only stops when every note on it has ended.

## Export

Each click writes a new clip into the first empty Session View slot on the device's own track,
so earlier exports are never overwritten. If every slot is full, a new scene is added. Clips are
named "Notes" or "Chords".

- `exportnotes` writes your drawn notes.
- `exportchords` writes one bass note per chord (the slash note or the root, in octave 1) and a close
  voicing above it. Each voicing uses the inversion that moves least from the previous chord, so
  C, F, G comes out as C-E-G, C-F-A, B-D-G. On 11th and 13th chords the 5th is dropped.

## Known limits

- Notes are not saved with the Live set. Export them to keep them.
- The preview reads Live's tempo when you press Play. Press Play again after changing the tempo.
- The preview runs on its own clock, so it isn't synced to Live's transport.
- One time signature for the whole progression.
- Export writes to Session View slots only. To use the clip in Arrangement, drag it there.
- The avoid-note rule is the simple half-step rule. It doesn't take into account which beat a note falls on.
