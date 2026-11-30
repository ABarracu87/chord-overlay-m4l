"""Build 'Chord Overlay.amxd' (a Max MIDI Effect for Live) from chord-overlay.maxpat.

    python3 build_amxd.py

Adds midiin -> midiout so the track's MIDI still passes through the device.
The script pianoroll.js is not embedded: keep it next to the .amxd, or freeze the device in Max.
"""
import json
import pathlib
import struct

here = pathlib.Path(__file__).parent
patch = json.loads((here / "chord-overlay.maxpat").read_text())
top = patch["patcher"]

top["boxes"] += [
    {"box": {"id": "dev-in", "maxclass": "newobj", "text": "midiin", "numinlets": 1, "numoutlets": 1,
             "outlettype": ["int"], "patching_rect": [200.0, 140.0, 45.0, 22.0]}},
    {"box": {"id": "dev-out", "maxclass": "newobj", "text": "midiout", "numinlets": 1, "numoutlets": 0,
             "patching_rect": [200.0, 180.0, 55.0, 22.0]}},
]
top["lines"].append({"patchline": {"source": ["dev-in", 0], "destination": ["dev-out", 0]}})

# ponytail: header layout taken from uncompressed .amxd files (ampf / mmmm = MIDI effect / meta / ptch).
# If Live refuses the file, fall back to the copy-paste steps in the README.
data = json.dumps(patch, indent=1).encode() + b"\x00"
header = (b"ampf" + struct.pack("<I", 4) + b"mmmm"
          + b"meta" + struct.pack("<I", 4) + struct.pack("<I", 0)
          + b"ptch" + struct.pack("<I", len(data)))
out = here / "Chord Overlay.amxd"
out.write_bytes(header + data)
print("wrote", out)
