{
  "patcher": {
    "fileversion": 1,
    "appversion": {
      "major": 9,
      "minor": 0,
      "revision": 0,
      "architecture": "x64",
      "modernui": 1
    },
    "classnamespace": "box",
    "rect": [
      100.0,
      100.0,
      520.0,
      260.0
    ],
    "openinpresentation": 1,
    "boxes": [
      {
        "box": {
          "id": "obj-1",
          "maxclass": "live.text",
          "text": "Edit",
          "mode": 0,
          "numinlets": 1,
          "numoutlets": 2,
          "outlettype": [
            "",
            ""
          ],
          "parameter_enable": 1,
          "saved_attribute_attributes": {
            "valueof": {
              "parameter_longname": "Edit",
              "parameter_shortname": "Edit",
              "parameter_type": 2,
              "parameter_enum": [
                "val1",
                "val2"
              ],
              "parameter_mmax": 1
            }
          },
          "patching_rect": [
            20.0,
            20.0,
            60.0,
            20.0
          ],
          "presentation": 1,
          "presentation_rect": [
            10.0,
            10.0,
            80.0,
            24.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-2",
          "maxclass": "message",
          "text": "open",
          "numinlets": 2,
          "numoutlets": 1,
          "outlettype": [
            ""
          ],
          "patching_rect": [
            20.0,
            60.0,
            40.0,
            22.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-3",
          "maxclass": "newobj",
          "text": "pcontrol",
          "numinlets": 1,
          "numoutlets": 1,
          "outlettype": [
            ""
          ],
          "patching_rect": [
            20.0,
            100.0,
            60.0,
            22.0
          ]
        }
      },
      {
        "box": {
          "id": "obj-4",
          "maxclass": "newobj",
          "text": "p editor",
          "numinlets": 1,
          "numoutlets": 1,
          "patching_rect": [
            20.0,
            140.0,
            60.0,
            22.0
          ],
          "patcher": {
            "fileversion": 1,
            "appversion": {
              "major": 9,
              "minor": 0,
              "revision": 0,
              "architecture": "x64",
              "modernui": 1
            },
            "classnamespace": "box",
            "rect": [
              80.0,
              80.0,
              1080.0,
              840.0
            ],
            "boxes": [
              {
                "box": {
                  "id": "e-in",
                  "maxclass": "inlet",
                  "numinlets": 0,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "patching_rect": [
                    1040.0,
                    510.0,
                    25.0,
                    25.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c1",
                  "maxclass": "comment",
                  "text": "Advanced:",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    40.0,
                    12.0,
                    65.0,
                    20.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-text",
                  "maxclass": "textedit",
                  "text": "1 6 3 7",
                  "lines": 1,
                  "keymode": 1,
                  "numinlets": 1,
                  "numoutlets": 4,
                  "outlettype": [
                    "",
                    "int",
                    "",
                    ""
                  ],
                  "patching_rect": [
                    105.0,
                    10.0,
                    300.0,
                    22.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-pre",
                  "maxclass": "newobj",
                  "text": "prepend chords",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "patching_rect": [
                    105.0,
                    1060.0,
                    95.0,
                    22.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-ex",
                  "maxclass": "message",
                  "text": "exportnotes",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "patching_rect": [
                    330.0,
                    38.0,
                    80.0,
                    22.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-exc",
                  "maxclass": "message",
                  "text": "exportchords",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "patching_rect": [
                    415.0,
                    38.0,
                    85.0,
                    22.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-clr",
                  "maxclass": "message",
                  "text": "clear",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "outlettype": [
                    ""
                  ],
                  "patching_rect": [
                    505.0,
                    38.0,
                    40.0,
                    22.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-roll",
                  "maxclass": "v8ui",
                  "filename": "pianoroll.js",
                  "numinlets": 1,
                  "numoutlets": 2,
                  "patching_rect": [
                    10.0,
                    68.0,
                    1060.0,
                    760.0
                  ],
                  "outlettype": [
                    "",
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c3",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    10.0,
                    40.0,
                    35.0,
                    20.0
                  ],
                  "text": "Grid:"
                }
              },
              {
                "box": {
                  "id": "e-grid",
                  "maxclass": "umenu",
                  "numinlets": 1,
                  "numoutlets": 3,
                  "patching_rect": [
                    45.0,
                    38.0,
                    70.0,
                    22.0
                  ],
                  "items": [
                    "1/4",
                    ",",
                    "1/8",
                    ",",
                    "1/16",
                    ",",
                    "1/32",
                    ",",
                    "1/8T",
                    ",",
                    "1/16T"
                  ],
                  "outlettype": [
                    "int",
                    "",
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-gridpre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    45.0,
                    1070.0,
                    80.0,
                    22.0
                  ],
                  "text": "prepend grid",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-q",
                  "maxclass": "message",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    125.0,
                    38.0,
                    60.0,
                    22.0
                  ],
                  "text": "quantize",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c4",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    545.0,
                    12.0,
                    40.0,
                    20.0
                  ],
                  "text": "Time:"
                }
              },
              {
                "box": {
                  "id": "e-num",
                  "maxclass": "number",
                  "numinlets": 1,
                  "numoutlets": 2,
                  "patching_rect": [
                    585.0,
                    10.0,
                    40.0,
                    22.0
                  ],
                  "minimum": 1,
                  "maximum": 32,
                  "outlettype": [
                    "",
                    "bang"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-den",
                  "maxclass": "number",
                  "numinlets": 1,
                  "numoutlets": 2,
                  "patching_rect": [
                    630.0,
                    10.0,
                    40.0,
                    22.0
                  ],
                  "minimum": 1,
                  "maximum": 32,
                  "outlettype": [
                    "",
                    "bang"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-pak",
                  "maxclass": "newobj",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    585.0,
                    1070.0,
                    55.0,
                    22.0
                  ],
                  "text": "pak 4 4",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-tspre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    585.0,
                    1100.0,
                    95.0,
                    22.0
                  ],
                  "text": "prepend timesig",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-l1",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    200.0,
                    1070.0,
                    70.0,
                    22.0
                  ],
                  "text": "loadmess 2",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-l2",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    700.0,
                    1070.0,
                    70.0,
                    22.0
                  ],
                  "text": "loadmess 4",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-l3",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    780.0,
                    1070.0,
                    70.0,
                    22.0
                  ],
                  "text": "loadmess 4",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c5",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    560.0,
                    40.0,
                    30.0,
                    20.0
                  ],
                  "text": "Key:"
                }
              },
              {
                "box": {
                  "id": "e-tonic",
                  "maxclass": "umenu",
                  "numinlets": 1,
                  "numoutlets": 3,
                  "patching_rect": [
                    590.0,
                    38.0,
                    55.0,
                    22.0
                  ],
                  "items": [
                    "C",
                    ",",
                    "Db",
                    ",",
                    "D",
                    ",",
                    "Eb",
                    ",",
                    "E",
                    ",",
                    "F",
                    ",",
                    "F#",
                    ",",
                    "G",
                    ",",
                    "Ab",
                    ",",
                    "A",
                    ",",
                    "Bb",
                    ",",
                    "B"
                  ],
                  "outlettype": [
                    "int",
                    "",
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mode",
                  "maxclass": "umenu",
                  "numinlets": 1,
                  "numoutlets": 3,
                  "patching_rect": [
                    650.0,
                    38.0,
                    130.0,
                    22.0
                  ],
                  "items": [
                    "major",
                    ",",
                    "minor",
                    ",",
                    "harmonic",
                    ",",
                    "melodic",
                    ",",
                    "dorian",
                    ",",
                    "phrygian",
                    ",",
                    "lydian",
                    ",",
                    "mixolydian",
                    ",",
                    "locrian",
                    ",",
                    "harmonic-major",
                    ",",
                    "dorian-sharp4",
                    ",",
                    "phrygian-dominant",
                    ",",
                    "lydian-augmented",
                    ",",
                    "lydian-dominant",
                    ",",
                    "super-locrian",
                    ",",
                    "major-pentatonic",
                    ",",
                    "minor-pentatonic",
                    ",",
                    "minor-blues",
                    ",",
                    "whole-tone",
                    ",",
                    "half-whole-dim",
                    ",",
                    "whole-half-dim",
                    ",",
                    "spanish-8-tone",
                    ",",
                    "bhairav",
                    ",",
                    "hungarian-minor",
                    ",",
                    "hirajoshi",
                    ",",
                    "in-sen",
                    ",",
                    "iwato",
                    ",",
                    "kumoi",
                    ",",
                    "pelog-selisir",
                    ",",
                    "pelog-tembung",
                    ",",
                    "messiaen-3",
                    ",",
                    "messiaen-4",
                    ",",
                    "messiaen-5",
                    ",",
                    "messiaen-6",
                    ",",
                    "messiaen-7"
                  ],
                  "outlettype": [
                    "int",
                    "",
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-tpre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    590.0,
                    1130.0,
                    85.0,
                    22.0
                  ],
                  "text": "prepend tonic",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mpre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    690.0,
                    1130.0,
                    85.0,
                    22.0
                  ],
                  "text": "prepend mode",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-from",
                  "maxclass": "message",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    790.0,
                    38.0,
                    95.0,
                    22.0
                  ],
                  "text": "Get Live scale",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-to",
                  "maxclass": "message",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    890.0,
                    38.0,
                    115.0,
                    22.0
                  ],
                  "text": "Send scale to Live",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-route",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 3,
                  "patching_rect": [
                    790.0,
                    1130.0,
                    100.0,
                    22.0
                  ],
                  "text": "route tonic mode",
                  "outlettype": [
                    "",
                    "",
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-tset",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    790.0,
                    1160.0,
                    110.0,
                    22.0
                  ],
                  "text": "prepend setsymbol",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mset",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    910.0,
                    1160.0,
                    110.0,
                    22.0
                  ],
                  "text": "prepend setsymbol",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-l5",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    590.0,
                    1100.0,
                    70.0,
                    22.0
                  ],
                  "text": "loadmess 9",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-l6",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    690.0,
                    1100.0,
                    70.0,
                    22.0
                  ],
                  "text": "loadmess 1",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-play",
                  "maxclass": "toggle",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    690.0,
                    10.0,
                    22.0,
                    22.0
                  ],
                  "outlettype": [
                    "int"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c6",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    714.0,
                    12.0,
                    35.0,
                    20.0
                  ],
                  "text": "Play"
                }
              },
              {
                "box": {
                  "id": "e-tii",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 2,
                  "patching_rect": [
                    880.0,
                    1200.0,
                    40.0,
                    22.0
                  ],
                  "text": "t i i",
                  "outlettype": [
                    "int",
                    "int"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-metro",
                  "maxclass": "newobj",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    880.0,
                    1230.0,
                    55.0,
                    22.0
                  ],
                  "text": "metro 5",
                  "outlettype": [
                    "bang"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-tick",
                  "maxclass": "message",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    880.0,
                    1260.0,
                    35.0,
                    22.0
                  ],
                  "text": "tick",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-playpre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    930.0,
                    1260.0,
                    80.0,
                    22.0
                  ],
                  "text": "prepend play",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mk",
                  "maxclass": "newobj",
                  "numinlets": 3,
                  "numoutlets": 2,
                  "patching_rect": [
                    10.0,
                    1200.0,
                    105.0,
                    22.0
                  ],
                  "text": "makenote 100 250",
                  "outlettype": [
                    "float",
                    "float"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-pk",
                  "maxclass": "newobj",
                  "numinlets": 2,
                  "numoutlets": 1,
                  "patching_rect": [
                    10.0,
                    1230.0,
                    55.0,
                    22.0
                  ],
                  "text": "pack 0 0",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mf",
                  "maxclass": "newobj",
                  "numinlets": 7,
                  "numoutlets": 1,
                  "patching_rect": [
                    10.0,
                    1260.0,
                    70.0,
                    22.0
                  ],
                  "text": "midiformat",
                  "outlettype": [
                    "int"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-out",
                  "maxclass": "outlet",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    10.0,
                    1290.0,
                    25.0,
                    25.0
                  ]
                }
              },
              {
                "box": {
                  "id": "e-harm",
                  "maxclass": "toggle",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    760.0,
                    10.0,
                    22.0,
                    22.0
                  ],
                  "outlettype": [
                    "int"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c8",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    784.0,
                    12.0,
                    60.0,
                    20.0
                  ],
                  "text": "Harmony"
                }
              },
              {
                "box": {
                  "id": "e-mute",
                  "maxclass": "toggle",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    850.0,
                    10.0,
                    22.0,
                    22.0
                  ],
                  "outlettype": [
                    "int"
                  ]
                }
              },
              {
                "box": {
                  "id": "e-c9",
                  "maxclass": "comment",
                  "numinlets": 1,
                  "numoutlets": 0,
                  "patching_rect": [
                    874.0,
                    12.0,
                    75.0,
                    20.0
                  ],
                  "text": "Mute notes"
                }
              },
              {
                "box": {
                  "id": "e-harmpre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    760.0,
                    1300.0,
                    115.0,
                    22.0
                  ],
                  "text": "prepend chordsound",
                  "outlettype": [
                    ""
                  ]
                }
              },
              {
                "box": {
                  "id": "e-mutepre",
                  "maxclass": "newobj",
                  "numinlets": 1,
                  "numoutlets": 1,
                  "patching_rect": [
                    890.0,
                    1300.0,
                    110.0,
                    22.0
                  ],
                  "text": "prepend mutenotes",
                  "outlettype": [
                    ""
                  ]
                }
              }
            ],
            "lines": [
              {
                "patchline": {
                  "source": [
                    "e-text",
                    0
                  ],
                  "destination": [
                    "e-pre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-pre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-ex",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-exc",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-clr",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-grid",
                    1
                  ],
                  "destination": [
                    "e-gridpre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-gridpre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-q",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-num",
                    0
                  ],
                  "destination": [
                    "e-pak",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-den",
                    0
                  ],
                  "destination": [
                    "e-pak",
                    1
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-pak",
                    0
                  ],
                  "destination": [
                    "e-tspre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tspre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-l1",
                    0
                  ],
                  "destination": [
                    "e-grid",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-l2",
                    0
                  ],
                  "destination": [
                    "e-num",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-l3",
                    0
                  ],
                  "destination": [
                    "e-den",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tonic",
                    1
                  ],
                  "destination": [
                    "e-tpre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tpre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mode",
                    1
                  ],
                  "destination": [
                    "e-mpre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mpre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-from",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-to",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-roll",
                    0
                  ],
                  "destination": [
                    "e-route",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-route",
                    0
                  ],
                  "destination": [
                    "e-tset",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tset",
                    0
                  ],
                  "destination": [
                    "e-tonic",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-route",
                    1
                  ],
                  "destination": [
                    "e-mset",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mset",
                    0
                  ],
                  "destination": [
                    "e-mode",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-l5",
                    0
                  ],
                  "destination": [
                    "e-tonic",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-l6",
                    0
                  ],
                  "destination": [
                    "e-mode",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-play",
                    0
                  ],
                  "destination": [
                    "e-tii",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tii",
                    1
                  ],
                  "destination": [
                    "e-playpre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-playpre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tii",
                    0
                  ],
                  "destination": [
                    "e-metro",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-metro",
                    0
                  ],
                  "destination": [
                    "e-tick",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-tick",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-roll",
                    1
                  ],
                  "destination": [
                    "e-mk",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mk",
                    0
                  ],
                  "destination": [
                    "e-pk",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mk",
                    1
                  ],
                  "destination": [
                    "e-pk",
                    1
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-pk",
                    0
                  ],
                  "destination": [
                    "e-mf",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mf",
                    0
                  ],
                  "destination": [
                    "e-out",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-harm",
                    0
                  ],
                  "destination": [
                    "e-harmpre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-harmpre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mute",
                    0
                  ],
                  "destination": [
                    "e-mutepre",
                    0
                  ]
                }
              },
              {
                "patchline": {
                  "source": [
                    "e-mutepre",
                    0
                  ],
                  "destination": [
                    "e-roll",
                    0
                  ]
                }
              }
            ]
          },
          "outlettype": [
            "int"
          ]
        }
      },
      {
        "box": {
          "id": "obj-5",
          "maxclass": "newobj",
          "numinlets": 1,
          "numoutlets": 0,
          "patching_rect": [
            20.0,
            180.0,
            55.0,
            22.0
          ],
          "text": "midiout"
        }
      }
    ],
    "lines": [
      {
        "patchline": {
          "source": [
            "obj-1",
            0
          ],
          "destination": [
            "obj-2",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-2",
            0
          ],
          "destination": [
            "obj-3",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-3",
            0
          ],
          "destination": [
            "obj-4",
            0
          ]
        }
      },
      {
        "patchline": {
          "source": [
            "obj-4",
            0
          ],
          "destination": [
            "obj-5",
            0
          ]
        }
      }
    ]
  }
}