# Realistic Anime: "What If" Animated Story Video Production Guide

Everything from the production kit in one file: guides for **short (≤ 2 min) and long (8–20 min)** videos, templates, the reference-video analysis, tools (full source) and the documentation of the matching open-source skills.

> Images (shot sheets, spectrograms, impact-frame examples) and the skills' full source code are in `what-if-video-production-kit.zip`. Use the reference video for **method** only. Your story, characters and names must be your own.

**Making a long video?** Read Parts 1–6 for the style, then **Part 7 (Long-form video)** and use the **Part 9** template.

## Contents

- [Part 1: Start here](#part-1-start-here)
- [Part 2: Production pipeline](#part-2-production-pipeline)
- [Part 3: Script formula](#part-3-script-formula)
- [Part 4: Visuals and editing](#part-4-visuals-and-editing)
- [Part 5: Sound design](#part-5-sound-design)
- [Part 6: QA checklist](#part-6-qa-checklist)
- [Part 7: Long-form video (8–20 minutes)](#part-7-long-form-video-820-minutes)
- [Part 8: Template: script beat sheet (short)](#part-8-template-script-beat-sheet-short)
- [Part 9: Template: long-form beat sheet (10 min)](#part-9-template-long-form-beat-sheet-10-min)
- [Part 10: Template: shot list (CSV)](#part-10-template-shot-list-csv)
- [Part 11: Template: sound cue sheet (CSV)](#part-11-template-sound-cue-sheet-csv)
- [Part 12: Reference video analysis](#part-12-reference-video-analysis)
- [Part 13: Reference transcript (study only, do not reuse)](#part-13-reference-transcript-study-only-do-not-reuse)
- [Part 14: Tool: analyze_video.py](#part-14-tool-analyzevideopy)
- [Part 15: Tool: impact_frames.py](#part-15-tool-impactframespy)
- [Part 16: Tool: master_loudness.sh](#part-16-tool-masterloudnesssh)
- [Part 17: Matching GitHub skills (index)](#part-17-matching-github-skills-index)
- [Part 18: Skill: what-if-story-scripts (SKILL.md)](#part-18-skill-what-if-story-scripts-skillmd)
- [Part 19: what-if-story-scripts: idea engine](#part-19-what-if-story-scripts-idea-engine)
- [Part 20: what-if-story-scripts: hook checklist](#part-20-what-if-story-scripts-hook-checklist)
- [Part 21: what-if-story-scripts: structure](#part-21-what-if-story-scripts-structure)
- [Part 22: what-if-story-scripts: style guide](#part-22-what-if-story-scripts-style-guide)
- [Part 23: what-if-story-scripts: styles](#part-23-what-if-story-scripts-styles)
- [Part 24: Skill: claude-animated-shorts (SKILL.md)](#part-24-skill-claude-animated-shorts-skillmd)
- [Part 25: claude-animated-shorts: STYLE_BIBLE](#part-25-claude-animated-shorts-stylebible)
- [Part 26: claude-animated-shorts: sound cues](#part-26-claude-animated-shorts-sound-cues)
- [Part 27: Skill: cartoon-3d-short (VUXXE fork) (SKILL.md)](#part-27-skill-cartoon-3d-short-vuxxe-fork-skillmd)
- [Part 28: Impact-frame shader (linear, Godot)](#part-28-impact-frame-shader-linear-godot)
- [Part 29: Impact-frame shader (radial, Godot)](#part-29-impact-frame-shader-radial-godot)

---

## Part 1: Start here

*Source file: `README.md`*

### "What If" Animated Story Video: Production Kit

Everything needed to make a narrated, fast-cut **"What if…"** animated story video like the reference *"What If You Wore 1,000-Pound Weights for 10 Years"*. It covers the 2D-characters-in-a-3D-world look, anime impact frames, number-driven second-person narration, and a sound mix built around silence drops.

> Use the reference for **method**, not content. Your story, characters, names and voice must be your own.

#### Start here (reading order)

| # | File | What you get |
|---|---|---|
| 1 | `guides/01-PRODUCTION-PIPELINE.md` | The whole workflow, step by step, with two routes: **code route** (three.js + Remotion, free and local) and **AI-generation route** (image/video models + an editor) |
| 2 | `guides/02-SCRIPT-FORMULA.md` | The "What if" story formula, beat map, line rules and hook tests |
| 3 | `guides/03-VISUALS-AND-EDITING.md` | Look, characters, camera, impact frames, cutting rhythm, in-world text |
| 4 | `guides/04-SOUND-DESIGN.md` | Voices, music bed, SFX, silence drops, stingers, the "ring" tail, mastering |
| 5 | `guides/05-QA-CHECKLIST.md` | Pass/fail checks before you publish |
| 6 | `guides/06-LONG-FORM-VIDEO.md` | **Long videos (8–20 min):** chapter structure, re-hooks every 60–90 s, a 10-min beat map, pacing map, leitmotifs, character arcs, a production plan |
| — | `templates/` | Fill-in beat sheet (short), **long-form beat sheet (10 min)**, shot list (CSV) and sound cue sheet (CSV) |
| — | `reference-analysis/` | The full measured breakdown of the reference video: shot sheets, spectrograms, metrics |
| — | `tools/` | `analyze_video.py` (measure any video), `impact_frames.py` (add anime impact frames), `master_loudness.sh` (−14 LUFS / −1 dBTP master) |
| — | `github-skills/` | Open-source (MIT) Claude skills and code that match this style, with an install guide |

#### The formula in one screen

- **Format:** 16:9 at ~2 min (the reference), or 9:16 at 55–70 s for Shorts.
- **Script:** second person, present tense ("You have worn…"). Put a number in nearly every line. Order: cold-open hook → "Three weeks earlier…" → underdog proof → rival stat cards → confrontation → **real-physics twist** → silent climax → aftermath → open loop for part 2. ~180–225 wpm.
- **Look:** flat 2D cel characters with thick ink outlines, inside painted/low-poly 3D sets with depth of field. Weather and colour grade follow the emotion (bright → rain → clearing → sunset).
- **Editing:** median shot ≈ **1 s**, ~45 cuts/min, a new shot on every clause. Bursts of 6–7 cuts per 10 s alternate with 2–4 s "breaths". Use **impact frames** (2–3 inverted ink frames) on the 3 biggest hits only. Show numbers on scoreboards and signs, not as captions.
- **Sound:** a deep calm narrator plus a different, louder antagonist voice. Music bed with low booms and an SFX on every action. **Absolute silence for a few frames before each big hit.** The climax goes silence → huge boom → thin high ring. Master to −14 LUFS with true peak ≤ −1 dBTP.

#### Requirements (code route)
Node 18+, Remotion with `@remotion/three`, Python 3.10+, ffmpeg. Optional: `pip install faster-whisper numpy pillow` for the tools, plus a TTS engine (Kokoro / Piper / ElevenLabs / Chatterbox).

#### Licences
`tools/`, `guides/` and `templates/` were written for this kit, so use them freely. Each repo in `github-skills/` keeps its own MIT `LICENSE`. `reference-analysis/` holds study material derived from a third-party video (frames, transcript). Keep it for private study; don't republish it.

---

## Part 2: Production pipeline

*Source file: `guides/01-PRODUCTION-PIPELINE.md`*

### 01: Production Pipeline (step by step)

Target: a ~2 min 16:9 video (or a 60 s 9:16 Short) with ~90 shots, one narrator, 1–3 character voices, and a full SFX/music mix.

```
 IDEA ─► SCRIPT ─► VOICE ─► WORD TIMINGS ─► SHOT LIST ─► STILLS ─► ANIMATE/RENDER
                                                                       │
 PUBLISH ◄─ QA ◄─ MASTER ◄─ MIX ◄─ SFX/MUSIC ◄─ IMPACT FRAMES ◄─ EDIT ◄┘
```

---

#### Step 0: Choose your route

| | **A. Code route** (recommended, free and local) | **B. AI-generation route** |
|---|---|---|
| Engine | three.js inside Remotion, via the `claude-animated-shorts` / `cartoon-3d-short` skill (in `github-skills/`) | Image model for keyframes + an image-to-video model (Veo, Kling, MiniMax, Seedance…) + an editor (CapCut, Premiere, DaVinci) |
| Look control | Exact. Every shot is reproducible and characters never drift. | Fast, but character consistency needs reference sheets |
| Cost | Your PC's time | Credits per clip |
| Best for | Series with recurring characters, precise timing to the voice | One-offs and quick tests |

You can mix them: build the world in code and use AI for one or two hero shots.

---

#### Step 1: Idea (≈30 min)
Use the formula from `02-SCRIPT-FORMULA.md`: **appealing power or condition + hidden cost + a specific person who pays.**
Test: can you state it as "What if you [extreme condition] for [long time]?" and is there one **real physics or biology rule** that pays it off? The reference's rule was "a push is only as strong as your grip, and grip is weight".
Tool: `github-skills/what-if-story-scripts` interviews you, finds niche ideas and scores hooks.

#### Step 2: Script (≈1–2 h)
- Fill in `templates/script-beat-sheet.md`.
- 2 min ≈ 360–380 words. 60 s ≈ 170–190 words.
- Read it aloud with a stopwatch. Every line should be easy to illustrate with **one picture**.
- Mark the **4 voice gaps** (hook hit, scale reveal, rival/confrontation sting, climax). The narrator stays silent there.

#### Step 3: Voice (≈30 min)
- **Narrator:** calm, low, documentary, slightly deadpan. Direct a pitch-up on punchlines.
- **Antagonist:** a different voice, higher and sneering, mixed **+2 to +3 dB louder** than the narrator.
- **Hero/mentor lines:** few, short, quiet and in-scene.
- TTS options: ElevenLabs (best acting), Chatterbox-Turbo (local voice cloning with [gasp]/[laugh] tags, included in the VUXXE skill), Kokoro / Piper (free, local).
- Record each speaker on a **separate track**.

#### Step 4: Word timings (≈5 min)
Get word-level timestamps (faster-whisper, `word_timestamps=True`). Every cut, camera kick and SFX is placed from these timings.
```python
from faster_whisper import WhisperModel
segs, _ = WhisperModel("small").transcribe("voice.wav", word_timestamps=True)
```

#### Step 5: Shot list (≈1–2 h)
Fill in `templates/shot-list.csv`. Rules (details in `03-VISUALS-AND-EDITING.md`):
- One shot per clause. Aim for **~90 shots per 2 min** (~45 cuts/min) and a median of ~1 s.
- The picture is literal: "wrist band" = wrist close-up, "1,000 lb" = the stamped number.
- Plan **insert chains** (wide → medium → detail → eye) for every reveal.
- Plan **3 impact-frame moments** only.
- Plan **in-world number props** (scoreboard, sign, clipboard, chalk on the ground).
- Plan the **weather/grade arc** per act.

#### Step 6: Characters and world
**Code route:** follow `github-skills/claude-animated-shorts/SKILL.md`. It covers `toon.ts` (2D bean-head characters drawn in Canvas2D with variable-width ink), `world.ts` / `paint.ts` (3D world), `ink.ts` (outlines), `lensblur.ts` (depth of field), `grade.ts` (colour), and `story.ts` (shot-by-shot cameras). Change the composition to **1920×1080** if you want 16:9 like the reference. The skill defaults to 1080×1920, and its pixel values scale with output height.
Low-poly props: the VUXXE fork ships a 3,000-model catalogue (`scripts/polyfork.py`).

**AI route:** make a **character sheet** first (front/side/back plus 6 expressions) and a **location sheet** per set. Prompt keywords: "flat 2D cel-shaded cartoon character, thick black ink outline, simple round head, placed in a stylised low-poly 3D environment, painted textures, soft depth of field, cinematic lighting". Generate keyframes, then image-to-video for 2–5 s clips. Cut them down to ~1 s in the edit.

#### Step 7: Stills check, then render
Render one still per shot (the skill's `bridge-stills.mjs` / `sbs_sheet.py`) and check them against `reference-analysis/sheet_*.jpg`. Fix readability (silhouette, contrast, faces) **before** rendering motion.

#### Step 8: Edit
- Lock picture to the voice track. Cut on the first syllable of each clause, or 2–4 frames before it.
- Alternate bursts and breaths (see the density curve in `03`).
- Add camera micro-motion so no shot is fully static (a slow push-in of 2–5 %).

#### Step 9: Impact frames
```bash
python3 tools/impact_frames.py edit.mp4 edit_fx.mp4 --hits 6.4 23.0 99.9 --frames 3
```
This makes 3 frames per hit: cream silhouette → inverted dark → cream, with radial spikes. Pick the exact contact frame for each hit.

#### Step 10: Sound (see `04-SOUND-DESIGN.md`)
Use the cue sheet `templates/sound-cue-sheet.csv`. Layers: voice → music bed → SFX → stingers → silence drops.
Helpers: the `sound-effects` skill (CC0 library), the procedural SFX generator in `github-skills/cartoon-3d-short-vuxxe/templates/audio/`, or ElevenLabs sound effects.

#### Step 11: Master
```bash
tools/master_loudness.sh final_mix.mp4 final_master.mp4 -14 -1
```

#### Step 12: QA, then publish
Run `05-QA-CHECKLIST.md`, then measure your own video:
```bash
python3 tools/analyze_video.py final_master.mp4 --out my-analysis
```
Compare against the reference: median shot ~1 s, ~45 cuts/min, −14 LUFS, true peak ≤ −1 dBTP, 3+ digital-silence gaps before hits.

---

#### Rough time budget (code route, first video)
Script 2 h · voice 0.5 h · shot list 2 h · world/characters 6–12 h (reused for later episodes) · per-shot animation 6–10 h · edit 2 h · sound 3 h · QA 1 h. Episode 2+ drops to about a day once the world and cast exist.

---

## Part 3: Script formula

*Source file: `guides/02-SCRIPT-FORMULA.md`*

### 02: Script Formula

#### The engine
**"What if you…" + an extreme physical condition + a long time span → a hidden cost → a public humiliation → a real-science reversal → an open loop.**

The viewer is the hero: **second person, present tense** throughout ("You pick up your bag."). Flashbacks are announced plainly ("Three weeks earlier…").

#### Beat map (2:00 version; scale ×0.5 for a 60 s Short)

| Time | Beat | Job | Reference example (method only) |
|---|---|---|---|
| 0–6 s | **Cold-open danger** | Start at the most violent or impossible moment. No context. | A giant swings a barbell at your neck |
| 6–10 s | **Silent payoff** | The voice stops. The image shows the impossible result. | You don't move. Impact frame. |
| 10–24 s | **Premise via escalating numbers** | Reveal the condition with 3 rising numbers | 1,000 lb → "barely more than the record lift" → ×4 → 10 years |
| ~24 s | **Mentor whisper** | One in-character line that opens a loop | A line about "my master" |
| 26 s | **Rewind** | "[Time] earlier…" plus a hard audio blackout | Three weeks earlier |
| 26–49 s | **Underdog proof** | 3–4 comic failures, each with a number on a prop | 41 s 100 m · 0 pull-ups · rank last of N |
| 49–71 s | **Rival stat cards** | Each rival gets 1 superhuman fact and one sign/board | Reaction time below the false-start rule, etc. |
| 71–80 s | **Confrontation** | The antagonist speaks (different voice); the hero says nothing | "Why did they ever let you in?" |
| 80–98 s | **Science reversal** | State one real rule, then do the maths on screen | Push force ≤ grip; grip ∝ weight; 330 lb vs 4,000 lb |
| 98–102 s | **Silent climax** | The voice stops, absolute silence, one hit | Impact frame + ring |
| 102–110 s | **Aftermath** | A metaphor, the crowd reaction, phones filming | "A hammer on an anvil, and the anvil isn't the one who screams" |
| 110–120 s | **Open loop** | A mood change (sunset) that hints at the bigger story | A climb to the old master |

#### Line rules
1. **A number in nearly every sentence.** It makes fantasy feel factual. Use real records and real physics for comparisons.
2. **Short declaratives.** Many lines are 3–6 words: "He shoves." "You say nothing." "Pull-ups: zero."
3. **One image per clause.** If you can't picture it in 1 s, rewrite it.
4. **Comparisons to known objects:** "about the weight of a family car".
5. **The hero barely speaks.** Silence = strength. The antagonist talks too much.
6. **The metaphor lands after the hit, never before.**
7. Pace: ~180–225 wpm. Leave the 4 planned voice gaps.

#### Hook checklist (score each 0–2; aim for 8+)
- [ ] Danger or impossibility in the first 2 seconds
- [ ] A concrete number in the first 5 seconds
- [ ] "You" in the first sentence
- [ ] A question the viewer must stay to answer (why didn't you flinch?)
- [ ] It works with the sound off (the picture alone tells it)

#### Ten original premise starters (yours to use)
1. What if you slept in a sealed lead suit for 20 years?
2. What if your shoes were magnets 500× stronger than a fridge magnet?
3. What if you drank only seawater-strength brine and trained your kidneys for a decade?
4. What if you trained at the gravity of Jupiter since age six?
5. What if your bones were 3× denser than everyone else's?
6. What if you held your breath underwater every day for 15 years?
7. What if you could never feel cold, and joined a polar school?
8. What if your grip were as strong as a hydraulic press?
9. What if you grew up carrying a 200 kg backpack at a mountain monastery?
10. What if you could only move at one-tenth speed, but with 100× force?

For each one, find the **hidden cost** (a social or physical penalty), the **public humiliation**, and the **real rule** that flips it.

---

## Part 4: Visuals and editing

*Source file: `guides/03-VISUALS-AND-EDITING.md`*

### 03: Visuals and Editing

#### Measured targets (from the reference)
| Metric | Reference | Your target |
|---|---|---|
| Median shot | 0.97 s | 0.8–1.3 s |
| Shots under 1 s | 50 % | 40–55 % |
| P90 shot | 2.3 s | ≤ 3 s |
| Longest shot | ~5 s | ≤ 6 s |
| Cuts per minute | 45.7 | 35–50 |
| Cuts per 10 s (curve) | 42 30 60 24 60 48 66 36 42 42 66 36 | Alternate high/low. Never 3 high blocks in a row. |

#### The look
- **Characters:** flat 2D cel shading with thick, variable-width ink outlines. Very simple silhouettes: a round head reads in 0.5 s. Give each main character **one colour signature** (hero: white head + mustard tank top; antagonist: red beard + blue singlet).
- **World:** painted/low-poly 3D, black ink lines on silhouettes only, soft depth of field, light bloom.
- **Scale cues:** instanced crowds in stadium seats, big architecture behind small characters.
- **Weather = emotion:**
  | Act | Grade |
  |---|---|
  | Hook (power) | Saturated blue sky, hard sun |
  | Humiliation | Overcast grey-blue, rain puddles, umbrellas, reflections |
  | Reversal | Clouds breaking, warmer |
  | Open loop | Purple/pink sunset, long shadows, bamboo/mountains |

#### Anime FX vocabulary
| Effect | When | How |
|---|---|---|
| **Impact frame** | The 3 biggest contacts only | 2–3 frames: cream silhouette → inverted dark → cream, with radial ink spikes. `tools/impact_frames.py`, or in three.js/Remotion: threshold to 2 tones + a radial spike mask (port from `github-skills/shader-impact-frames/shaders/`) |
| **Focus/speed lines** | Eye close-ups, sudden realisation | A radial black-and-cream burst around the eye, 3–4 frames |
| **Smear frame** | Fast thrown objects | A stretched, motion-blurred object for 1–2 frames plus streak lines |
| **Comic marks** | Emotion beats | Sweat drop, blush, anger vein, "!!" shake lines |
| **Extreme eye close-up** | Determination | The eye fills the frame, the danger reflected in the pupil |
| **Chalk overlay** | Explaining a path or force | White hand-drawn lines animated over the 3D scene |

#### In-world text (instead of captions)
Every number appears on something inside the world: a scoreboard, a reaction-time board, a leaderboard, a countdown sign, a clipboard tally, chalk on the ground, a stamped metal band. This keeps the frame clean and makes it feel like a film, not a slideshow. (For 9:16 Shorts you *can* add 1–3-word captions on top. Keep them clear of the UI.)

#### Cutting rules
1. **A cut per clause.** Cut 2–4 frames before the first syllable.
2. **Literal illustration.** The noun in the sentence is the subject of the shot.
3. **Insert chains for reveals:** wide → medium → detail → extreme detail (wrist → stamp → ankles → eye).
4. **Smash cut to a wide** after a run of close-ups, with a 1-frame flash and a silence gap before it.
5. **Burst/breath rhythm:** 6–7 cuts in 10 s, then 3–4 shots of 2–4 s.
6. **Stat-card template for each new character:** entrance (1 s) → feat (1–2 s) → number prop (1 s) → reaction (0.5 s).
7. **Reaction cutaways:** a shocked bystander face or raised phones sell the moment.
8. **No dead-static shots:** a 2–5 % push-in or a slow drift on everything.
9. **The longest held pause belongs to the climax** (2–3 s with no voice).
10. **Hard time cut** on "[time] earlier", with an audio blackout of 3–6 frames.

#### Shot-type mix (reference, ~93 shots)
≈ 35 % close-up/detail · 30 % medium · 20 % wide/establishing · 10 % FX/stylised frames (impact, speed lines, chalk) · 5 % reaction cutaways.

#### Camera
Mostly eye-level and slightly low angles for power. Use top-down for the ground-chalk maths, a worm's-eye view for the giant, and an over-the-shoulder view for the confrontation. Moves: slow push, lateral glide, and a short shake on impacts.

---

## Part 5: Sound design

*Source file: `guides/04-SOUND-DESIGN.md`*

### 04: Sound Design

#### Measured reference profile
- Integrated **−14.1 LUFS**, loudness range **3.3 LU** (heavily compressed), true peak **+0.7 dBTP** (it clips, so don't copy that).
- Voice present 81 % of the runtime at ~225 wpm. Stereo is mostly centred (side/mid −16 dB).
- **3 absolute digital-silence gaps** (≈0.1–0.3 s) right before: the big wide reveal, the "earlier" time cut, and the climax hit.
- At the climax the mix energy drops ~10–13 dB for ~3 s → one huge low-end hit → a thin ~3.4 kHz ring for ~1.3 s.
- 80 low-frequency "boom" onsets in 2 minutes, roughly one every 1.5 s, many on cuts and key words.
- A sustained high tonal layer (~1.1 kHz, a held pad/string note) runs under almost everything and cuts out only at the climax.

#### Layers (top to bottom in the mix)
| Layer | Level (relative) | Notes |
|---|---|---|
| Narrator | 0 dB (reference) | Deep, calm, deadpan. Compress 4:1, de-ess, a slight low-mid warmth. Mono centre. |
| Antagonist voice | **+2 to +3 dB** over the narrator | Higher pitch (~210–220 Hz vs ~150 Hz), sneering. Optionally a touch of room reverb so he sounds "in the scene". |
| In-scene hero/mentor lines | −1 dB | Quiet, close-mic, short |
| SFX | −6 to −10 dB under the voice while talking; up to 0 dB in voice gaps | One sound for every visible action |
| Music bed | −16 to −20 dB under the voice; ducked 4–6 dB by voice | Orchestral/trailer pulses, low booms, a sustained high pad |
| Stingers | Up to 0 dB in gaps | Booms, risers, tonal "time-freeze" notes |

#### Sound vocabulary (what to use where)
| Moment | Sound |
|---|---|
| Whip camera / fast object | Short whoosh (100–300 ms), panned with the motion |
| Heavy metal (barbell, bands, gate) | Metallic clang + low thud layer. Add a long metallic tail for weight. |
| Impact frame | **Silence 2–6 frames before** → sub boom (40–60 Hz) + a crack/transient → a high ring or tonal sustain |
| Slow-motion / "time freezes" | A sustained pitched tone (~300–400 Hz), possibly pitch-bending down slowly over 1–2 s |
| Number reveal on a board | A small mechanical click/flip + a soft low hit |
| Crowd | Laughter/murmur bed in stadium shots. It **cuts out** when the hero wins. |
| Physical strain | Foley: shoe scrapes, fabric, grunts, wet cobblestone |
| Phones filming | Several shutter clicks, lightly panned |
| Mood change at the end | Music shifts to warm, sparse instruments (flute/koto/strings). Ambient birds and wind. |

#### Silence drops (the most important trick)
1. Place an **absolute zero-sample gap of 3–8 frames** before:
   - the first big scale reveal,
   - any "[time] earlier…" cut,
   - the climax hit.
2. For the climax, also **pull the music down 10+ dB for 2–3 s beforehand** (tension through emptiness), then the hit, then a **ring tail** that matches the metaphor the narrator says next.

#### Voice gaps
The narrator is silent during the 4 biggest visuals. Let SFX and music go up to full level there. In the reference: the hook hit (4 s), the stadium reveal (2.6 s), the mentor line (2 s), the climax (2.7 s).

#### Ducking and automation
- Sidechain the music to the voice: −4 to −6 dB, 50 ms attack, 300 ms release.
- Automate the music up during voice gaps and down hard before the climax.
- Swap music per act: tense pulse (hook) → light comedic (underdog) → menacing low strings (rivals) → silence/hit → warm ending.

#### Mastering
```bash
tools/master_loudness.sh mix.mp4 master.mp4 -14 -1
```
Target −14 LUFS integrated, **true peak ≤ −1 dBTP**, LRA 3–7 LU. Check on phone speakers: the voice must stay intelligible over the SFX.

#### Tools
- `sound-effects` skill (if installed): cue list, beat grid, CC0 SFX library, loudness-checked mix.
- `github-skills/cartoon-3d-short-vuxxe/templates/audio/`: a procedural SFX synthesiser (48+ generators: impacts, metal stress, crowds, foley), music, a mix with ducking.
- `github-skills/claude-animated-shorts/templates/audio/`: the original sfx/music/mix scripts plus `cues.md`.
- ElevenLabs: voices and text-to-sound-effects.
- `tools/analyze_video.py`: verify silence gaps, loudness and voice pitch on your export.

---

## Part 6: QA checklist

*Source file: `guides/05-QA-CHECKLIST.md`*

### 05: QA Checklist (pass all before publishing)

Run `python3 tools/analyze_video.py final.mp4 --out qa/` and check:

#### Story
- [ ] "You" and a number within the first 5 s
- [ ] Danger/impossibility within the first 2 s
- [ ] A rewind/time-cut line exists and is announced clearly
- [ ] There is one real science rule, stated in one sentence, with on-screen maths
- [ ] The hero speaks ≤ 3 lines; the antagonist has a distinct voice
- [ ] It ends on an open loop (a part-2 hook)
- [ ] The story, characters, names and logos are original (nothing lifted from the reference)

#### Picture
- [ ] Median shot 0.8–1.3 s; ≤ 6 s longest (`metrics.json`)
- [ ] The cut-density curve alternates (no 3 high blocks in a row)
- [ ] Exactly ~3 impact frames, each 2–3 frames long, on real contacts
- [ ] Every number appears on an in-world prop or as a clear caption
- [ ] The colour grade changes with the acts
- [ ] Every shot reads in 1 s: clear silhouette, subject in focus
- [ ] No fully static shot

#### Sound
- [ ] Integrated loudness −14 ±1 LUFS
- [ ] **True peak ≤ −1 dBTP** (the reference failed this)
- [ ] ≥ 3 digital-silence gaps, right before the big hits (`digital_silences_s`)
- [ ] The narrator is silent in the 4 planned voice gaps
- [ ] The antagonist is 2–3 dB louder and a different pitch (`voices.txt`)
- [ ] Every visible action has a sound
- [ ] The voice stays intelligible on phone speakers

#### Export
- [ ] 1920×1080 at 30 fps (16:9) or 1080×1920 (9:16), H.264 at CRF ≤ 18, AAC 192 kbps at 48 kHz
- [ ] Title follows "What If You [extreme] for [time]?"; thumbnail shows the hero + the danger + a number

---

## Part 7: Long-form video (8–20 minutes)

*Source file: `guides/06-LONG-FORM-VIDEO.md`*

### 06: Long-Form Video (8–20 minutes)

The other guides are tuned to the measured ~2-minute reference. This guide adapts the same style (second-person "What if" story, 2D characters in a 3D world, anime impact frames, a silence-driven sound mix) to long videos.

> The numbers here are **production guidelines**, not measurements of the reference video. After your first long video, measure it with `tools/analyze_video.py` and check YouTube's audience-retention graph to tune them.

---

#### 1. What changes from short to long

| Element | Short (≤ 2 min, measured reference) | Long (8–20 min) |
|---|---|---|
| Median shot | ~1.0 s | **1.5–3 s** overall; drop to ~1 s only inside action bursts |
| Cuts per minute | ~45 | **20–35** on average; 45+ only in action/climax sequences |
| Hooks | 1 cold open | Cold open **plus a re-hook every 60–90 s** and a strong turn at every chapter change |
| Structure | 1 arc | **3–5 chapters**, each with its own goal, setback and mini-payoff, inside one big arc |
| Impact frames | 3 total | **About 1 per chapter climax** plus 1–2 at the final climax (5–8 total for 12 min) |
| Narration pace | ~225 wpm | **150–175 wpm**. Leave room for scenes to play. |
| Dialogue | 1 antagonist burst | Real scenes: 2–4 characters talking, with the narrator bridging between them |
| Characters | Hero + 4 "stat cards" | Hero, mentor, antagonist, **1–2 allies with small arcs**, and a rival who changes sides or deepens |
| Music | 1 bed, swapped per act | **A theme per character/place** (leitmotifs) and a different cue per chapter |
| Silence | 3 short gaps | Short gaps before hits **plus 5–15 s "breathing" scenes** (ambience only) after big moments |
| Ending | Open loop | Main payoff resolved, **plus** a sequel hook |

---

#### 2. Long-form story structure

**One big question carries the whole video** (e.g. "Can the weakest student win the finals?"). Each chapter answers a smaller question and opens the next one.

##### Beat map: 10-minute version (scale proportionally for 8–20 min)

| Time | Section | Job | Re-hook at the end |
|---|---|---|---|
| 0:00–0:45 | **Cold open** | The most spectacular moment from the climax (or near it), cut off right before the outcome | "But to understand how you got here… go back ten years." |
| 0:45–2:30 | **Ch. 1: Origin / the condition** | How the hero got the power or burden. Mentor introduced. The cost shown (pain, isolation). First science fact. | The hero enters the world where the cost becomes humiliating |
| 2:30–4:30 | **Ch. 2: Humiliation and the world** | The new place, the rules, the rivals (each with a superhuman fact), the hero at the bottom. An ally appears. | The antagonist sets the deadline/stakes ("Finals in 21 days") |
| 4:30–6:30 | **Ch. 3: Training / hidden strength** | Montage. Small secret wins nobody sees. The ally discovers the secret. Midpoint: a **false victory** or reveal. | The secret gets out, or the hero gets hurt |
| 6:30–7:45 | **Ch. 4: Collapse ("all is lost")** | The hero loses something (the mentor's health, the ally's trust, eligibility). The quietest, slowest chapter. | A memory or lesson from the mentor reframes the burden |
| 7:45–9:15 | **Ch. 5: Climax** | The final event. The **real science rule** decides it. Fastest cutting, silence drop, impact frames. | — |
| 9:15–10:00 | **Resolution + sequel hook** | The crowd's reaction, the antagonist changed, the mentor scene, and a new mystery | "But the bands were never the heaviest thing your master gave you…" |

**Midpoint rule:** something must change the *direction* of the story at ~50% (a reveal, a betrayal, a false victory). Without it, minutes 4–7 sag.

**75% rule:** the darkest moment sits at ~65–75%, so the climax has somewhere to rise from.

##### Re-hook toolkit (use one every 60–90 s)
- **Open question:** "Nobody knew why the gate was locked from the outside."
- **Foreshadowing:** "That chalk line would matter in exactly 21 days."
- **Time stamp:** "Day 9." / "Two days before the finals."
- **Contradiction:** "It should have been impossible. It wasn't."
- **New number:** an escalating figure (weight, speed, rank, days left).
- **Point of view switch:** a short scene from the antagonist's or ally's side.

---

#### 3. Chapters as mini-videos

Each chapter follows the short-video formula on a smaller scale:
1. **Chapter hook** (5–10 s): a strong image and a number.
2. **Goal:** what the hero wants in this chapter.
3. **Obstacle and escalation:** 2–3 steps.
4. **Mini-payoff:** a win, a loss, or a reveal, with one impact frame or stinger.
5. **Exit hook:** the question that pulls the viewer into the next chapter.

Optional: a title card per chapter ("Chapter 3: The Thousand Steps"), drawn as an in-world sign, chalk on the ground or carved stone, to keep the "text lives in the world" rule.

---

#### 4. Pacing and editing for long videos

##### Rhythm map (10-minute example, cuts per minute)
```
Cold open   ████████████████████  45   (action)
Ch.1        ██████████            25   (setup, mentor scenes)
Ch.2        ██████████████        30   (comedy/humiliation bursts)
Ch.3        ████████████████      35   (montage)
Ch.4        ██████                15   (slow, emotional: long takes, silence)
Ch.5        ████████████████████  45+  (climax)
End         ████████              20   (resolution)
```

##### Editing rules
1. **Vary shot length on purpose.** Long takes (4–8 s) for emotion and dialogue, fast bursts for action and comedy. A constant 1-second rhythm over 10 minutes causes fatigue and drop-off.
2. **Scenes, not just illustrations.** Let 30–90 s dialogue scenes play with shot-reverse-shot, reactions and pauses. The narrator steps back.
3. **Montage sequences** for training or time passing: 8–20 shots to music, with almost no narration, ending on a number ("Day 21").
4. **Breathing scenes** after each big chapter payoff: 5–15 s of ambience, a wide shot, slow camera, no voice.
5. **Visual motifs that return:** the stamped band, the gate, the leaderboard, the thousand steps. Bring them back changed (rusted, broken, the name updated) to show progress.
6. **Weather/grade arc across chapters:** bright (origin memory) → grey rain (humiliation) → dawn training light → night/storm (collapse) → clearing sky (climax) → sunset (resolution).
7. **A cold open taken from the climax**, then use the *same shots* again in context later. The viewer recognises them, which rewards them for staying.

##### Shot-count planning
Roughly: 10 min ≈ 250–350 shots (vs ~93 for 2 min). Plan each chapter as its own shot list. Reuse sets and characters to keep the build realistic.

---

#### 5. Sound design for long videos

| Element | Long-form rule |
|---|---|
| **Leitmotifs** | Give the hero, mentor and antagonist each a short melodic idea. Reuse and vary them: the hero's theme is weak and solo early, full orchestra at the climax. |
| **Music per chapter** | A different cue for each chapter, with transitions on chapter cuts. Avoid one track looping for minutes. |
| **Music-free stretches** | Use 20–40 s with no music in dialogue and emotional scenes (ambience + foley only). That makes the music hit harder when it returns. |
| **Silence drops** | Keep the 3–8-frame absolute silence before every chapter climax hit, and a longer 1–3 s drop before the final climax. |
| **Ambience beds** | Each location gets its own bed (stadium crowd, rain on cobblestones, bamboo wind, dojo fire crackle) so the viewer always knows where they are. |
| **Voice** | Narrator at 150–175 wpm, warmer and more varied than in shorts. Real character performances in dialogue scenes. Consider a different voice actor per main character. |
| **Loudness** | Still −14 LUFS integrated and ≤ −1 dBTP, but let the **loudness range widen to 6–10 LU**. Quiet scenes should be genuinely quieter than the climax (shorts use ~3 LU). |

---

#### 6. Character development

| Character | Arc in a long video |
|---|---|
| Hero | Silent and enduring → tested and broken (Ch. 4) → chooses to carry the burden (climax) |
| Mentor | Mysterious → revealed reason for the burden → passes on the final lesson |
| Antagonist | Arrogant → threatened → humbled, with a moment of respect at the end (sets up a future ally) |
| Ally | Mocks or doubts → discovers the secret → stands by the hero at the low point |
| Crowd | Laughing → curious → silent → cheering. A "chorus" that shows how public opinion moves. |

Give each named character **one visual signature** (colour, prop, silhouette) and **one verbal habit**, so they read instantly even in short cuts.

---

#### 7. Production plan for a 10-minute episode

| Step | Short (2 min) | Long (10 min) |
|---|---|---|
| Script | 370 words | 1,500–1,750 words, written chapter by chapter |
| Voice | 1 narrator + 1–2 lines | Narrator + 3–5 character voices |
| Shots | ~90 | ~250–350 |
| Sets | 3–4 | 6–10 (reuse them across chapters) |
| Music cues | 3–4 | 8–12 + leitmotifs |
| Build time (code route, first episode) | ~3 days | ~2–3 weeks; later episodes about 1 week once the world and cast exist |

**Workflow tip:** produce chapter by chapter. Render and QA chapter 1 completely before building chapter 2. Each chapter is its own Remotion composition, joined at the end. Running the bundled skills once per chapter keeps each piece inside the length they were designed for.

---

#### 8. YouTube packaging for long videos
- **Title:** keep the "What If You [extreme] for [time]?" pattern. Add "(Full Story)" or "Part 1" for series.
- **Thumbnail:** the hero + the danger + one big number. Same style across episodes.
- **First 30 s:** the cold open must make the viewer ask the big question.
- **Chapters/timestamps:** add YouTube chapters that match your story chapters. The titles themselves can act as re-hooks.
- **End screen:** link the next part, and end on the sequel hook while it plays.

---

#### 9. Long-form QA checklist (in addition to `05-QA-CHECKLIST.md`)
- [ ] One big question stated in the first 45 s and answered at the climax
- [ ] 3–5 chapters, each with a goal, an obstacle, a mini-payoff and an exit hook
- [ ] A re-hook at least every 90 s (check the script with a stopwatch)
- [ ] A direction change at ~50% and the lowest point at ~65–75%
- [ ] Average shot length 1.5–3 s overall; fast bursts only in action
- [ ] One impact frame per chapter climax max, and 1–2 at the final climax
- [ ] At least 2 music-free stretches and 3+ breathing scenes
- [ ] Each main character has a visual signature, a voice, and a theme
- [ ] Loudness −14 LUFS, true peak ≤ −1 dBTP, LRA 6–10 LU
- [ ] In YouTube Studio after publishing: find the retention dips and fix that type of moment in the next episode

---

## Part 8: Template: script beat sheet (short)

*Source file: `templates/script-beat-sheet.md`*

### Script Beat Sheet: fill in (2:00 target ≈ 370 words)

**Title:** What If You ____________________ for ______ ?
**Condition (power):** ______________________  **Hidden cost:** ______________________
**Who pays (hero):** ______________________  **Antagonist:** ______________________
**Real science rule for the twist (one sentence):** ____________________________________________

| # | Time | Beat | Narration (2nd person, present tense, a number per line) | Picture (one image per clause) | Voice gap? |
|---|---|---|---|---|---|
| 1 | 0–6 s | Cold-open danger | | | |
| 2 | 6–10 s | Silent payoff | — | impact frame | **YES** |
| 3 | 10–24 s | Premise: 3 escalating numbers | | | |
| 4 | ~24 s | Mentor line (in-character) | | | short |
| 5 | 26 s | "[Time] earlier…" | | hard cut + audio blackout | |
| 6 | 26–49 s | Underdog proof ×3–4 (number on a prop each) | | | |
| 7 | 49–71 s | Rival stat cards (1 fact each) | | | |
| 8 | 71–80 s | Confrontation: the antagonist speaks | | | |
| 9 | 80–98 s | Science reversal + on-screen maths | | | |
| 10 | 98–102 s | Silent climax | — | impact frame | **YES** |
| 11 | 102–110 s | Aftermath + metaphor + crowd | | | |
| 12 | 110–120 s | Open loop / mood change | | | |

Word count: ____ (≈185/min)   Hook score (02 checklist): __/10

---

## Part 9: Template: long-form beat sheet (10 min)

*Source file: `templates/long-form-beat-sheet.md`*

### Long-Form Beat Sheet: fill in (10 min ≈ 1,600 words at ~160 wpm)

**Title:** What If You ____________________ for ______ ? (Full Story / Part __)
**The big question (answered at the climax):** ________________________________________________
**Condition (power):** ______________  **Hidden cost:** ______________  **Real science rule for the climax:** ______________

#### Cast
| Character | Role | Visual signature | Voice | Music theme | Arc (start → end) |
|---|---|---|---|---|---|
| Hero | | | (mostly silent) | | |
| Mentor | | | | | |
| Antagonist | | | | | |
| Ally | | | | | |
| Crowd/chorus | | — | — | — | laughing → cheering |

#### Chapters
| # | Time | Chapter title | Goal | Obstacles (2–3) | Mini-payoff (impact frame?) | Exit hook | Grade/weather | Music cue | Words |
|---|---|---|---|---|---|---|---|---|---|
| 0 | 0:00–0:45 | Cold open (from the climax) | — | — | cut before the outcome | "…go back ___ years." | | | ~110 |
| 1 | 0:45–2:30 | | | | | | | | ~280 |
| 2 | 2:30–4:30 | | | | | | | | ~320 |
| 3 | 4:30–6:30 | | | | **Midpoint turn:** | | | | ~320 |
| 4 | 6:30–7:45 | | | | **Lowest point:** | | | | ~180 |
| 5 | 7:45–9:15 | Climax | | | science rule pays off + impact frames | — | | | ~260 |
| 6 | 9:15–10:00 | Resolution + sequel hook | | | | sequel hook: | | | ~120 |

#### Re-hook log (one every 60–90 s)
| Time | Re-hook line | Type (question / foreshadow / time stamp / contradiction / number / POV switch) |
|---|---|---|
| 1:00 | | |
| 2:15 | | |
| 3:30 | | |
| 4:45 | | |
| 6:00 | | |
| 7:15 | | |
| 8:30 | | |

#### Recurring motifs (how each comes back changed)
| Motif | First appearance | Return 1 | Final return |
|---|---|---|---|
| | | | |

Total words: ____   Chapters: __   Re-hooks: __   Impact frames planned: __

---

## Part 10: Template: shot list (CSV)

*Source file: `templates/shot-list.csv`*

```csv
shot,start_s,dur_s,beat,narration_words,shot_size,camera,subject,action,in_world_text,fx,grade,sfx,notes
1,0.0,2.0,hook,"[first clause]",CU,push-in fast,heavy object,swings toward hero,,smear+speed lines,bright blue,whoosh+metal,
2,2.0,1.0,hook,"[clause]",MCU low angle,static drift,antagonist,grins mid-swing,,,bright blue,grunt,
3,3.0,2.3,hook,"[clause]",WS,glide,stadium,crowd watching,,,bright blue,crowd bed,
4,5.3,1.1,hook,"[clause]",MCU,static drift,hero,stone-faced,,,bright blue,,
5,6.4,0.1,hook,—,stylised,—,silhouettes,contact,,IMPACT FRAME x3,ink/cream,SILENCE then BOOM,
```

---

## Part 11: Template: sound cue sheet (CSV)

*Source file: `templates/sound-cue-sheet.csv`*

```csv
cue,time_s,layer,description,level_db,pan,notes
1,0.00,music,tense pulse bed starts,-18,C,ducks under voice
2,0.00,sfx,whoosh of swinging object,-8,L>R,
3,6.30,silence,ABSOLUTE SILENCE 4 frames,-inf,,before impact
4,6.43,stinger,sub boom 50Hz + crack,0,C,on impact frame
5,6.50,stinger,sustained tonal "time-freeze" ~350Hz 2s,-6,C,narrator silent
6,26.40,silence,audio blackout 5 frames,-inf,,"[time] earlier" cut
7,98.70,music,music pulled down -10dB,-30,C,tension through emptiness
8,99.40,silence,ABSOLUTE SILENCE 6 frames,-inf,,before climax
9,99.80,stinger,huge low hit,0,C,impact frame
10,99.90,sfx,thin high ring ~3.4kHz 1.3s,-12,C,matches the narrator's metaphor
```

---

## Part 12: Reference video analysis

*Source file: `reference-analysis/VIDEO_ANALYSIS.md`*

### Breakdown: "What If You Wore 1,000-Pound Weights for 10 Years"

All measurements were taken locally from the uploaded file using ffmpeg, Python and a local Whisper model. Nothing was uploaded anywhere.
Supporting files in this folder: `reference_metrics.json`, `transcript.txt`, `words.txt`, `sheet_0..3.jpg` (one frame per shot), `frames_fast.jpg` (frame-by-frame views of the fast cuts), `spectrogram.png`, `spec_hook.png`, `spec_climax.png`.

---

#### 1. Measured profile

| Metric | Value | What it means |
|---|---|---|
| Format | 1280×720, **16:9**, 30 fps | Horizontal, so not a 9:16 Short. The `_001_001` filename suggests part 1 of a series. |
| Duration | 120.8 s | |
| Shots | **93 shots / 92 cuts** | |
| Cutting rate | **45.7 cuts per minute** | About 3× the pace of a normal YouTube video |
| Median shot | **0.97 s** (P10 0.44 s, P90 2.27 s) | **50.5 % of shots are under 1 s**, and no shot is over 8 s. The longest is ~5 s. |
| Cut density per 10 s | 42, 30, 60, 24, 60, 48, 66, 36, 42, 42, 66, 36 | Fast/slow alternation: each burst is followed by a "breath" |
| Narration | 368 words, **~225 wpm while speaking**, 183 wpm on average | Very fast, dense narration. Voice is present for 98 of 121 s (81 %). |
| Loudness | **−14.1 LUFS**, LRA **3.3 LU**, true peak **+0.7 dBTP** | Mastered to YouTube's −14 target and heavily compressed (LRA 3.3 is "wall of sound"). The peak above 0 dBTP means the master clips slightly, which is a flaw. |
| Stereo | side/mid −16 dB | Mostly centred: the voice is mono-centre and SFX/music get light width |

---

#### 2. Story structure (the script engine)

The narration is in **second person, present tense** ("You have worn four of them for ten years."). The viewer *is* the hero. This is the core trick of the "What if" genre.

| Time | Beat | Technique |
|---|---|---|
| 0–6 s | **Cold-open hook**: a 400-lb barbell swings at the hero's neck | Starts *in media res* at the most violent moment. The danger lands before the viewer knows anything. |
| 6–10 s | Barbell hits the neck → silhouette **impact frame** → the hero doesn't flinch | Visual payoff with *no narration* (the voice drops out for 4 s and lets the image carry it) |
| 10–23 s | The **premise reveal**: wrist band → "1000 LB" → ankle bands → "four of them for ten years" | Number escalation: 1,000 lb → "heaviest barbell ever lifted barely more" → ×4 |
| 24–26 s | Character line: "This is for my master" | First hint of a mentor, an open loop |
| 26.5 s | **"Three weeks earlier…"**, a flashback hard cut | Classic hook-then-rewind structure: show the ending, then explain how we got there |
| 30–49 s | **Underdog montage**: 41 s 100 m, 0 pull-ups, rank 412 of 412 | Comedy through numbers on in-world graphics (scoreboard, clipboard tally, gold leaderboard) |
| 49–71 s | **Rival introduction**: four champions, each in a short "stat card" (sprinter 0.110 s reaction, thrower, tall one, giant) | Each rival gets one superhuman fact, a mini-hook every ~4 s |
| 71–79 s | **Confrontation**: the giant talks (a *different voice*), "Take your bracelets and don't be here" | Raises the stakes, and the hero stays silent |
| 80–98 s | **Physics payoff**: the giant shoves, *his* shoes slide. "Grip is weight… 330 lb shoving 4,000." | The "smart explainer" moment: a real physics rule turns into the reversal |
| 98.7–101.4 s | **Silence → punch → impact frame → "hammer on an anvil"** | Climax, built around the only deep silence in the video |
| 101–110 s | Aftermath: the giant screams holding his wrist, phones filming, "nobody is laughing now" | Social payoff |
| 110–121 s | **Ending/teaser**: 1,000 steps at sunset, bamboo, a tiny old master, "gave you a mat by the stove" | Mood shift (purple/sunset palette) and an open loop into part 2 |

Script rules visible here:
- **A number in nearly every sentence** (400, 1,000, ten, 4,000, 11, 41, 412, 0.110, 330…). Numbers make a "what if" feel factual.
- **Short declarative lines**, often 3–5 words ("He shoves." "You say nothing." "Pull ups, zero.").
- A **physics rule is the twist**: the fantasy is justified with real physics (grip = weight, friction).
- A **promise → rewind → pay off → new loop** structure.

---

#### 3. Visual style and animation

**Look: "2D characters in a 3D world."**
- Characters are **flat 2D cel-shaded drawings with thick ink outlines** (round white "bean-head" hero, a muscular red-bearded giant), composited over **painted/low-poly 3D environments** (stadium, brick academy, cobblestones, bamboo forest, dojo hut).
- The 3D backgrounds have **depth of field / lens blur** (shots 13–17 and 72 are shallow-focus close-ups).
- Weather and lighting carry the story: **bright blue sky** in the hook, **grey overcast + rain puddles + umbrellas** during the humiliation, **clearing sky** after the punch, **purple/pink sunset** for the master ending. The colour grade *is* the emotional arc.
- Reflections in puddles (shot 57) and wet tracks show a deliberate 3D render pass, which is evidence of real 3D scenes, not drawn backgrounds.
- Crowds are instanced, repeated low-detail figures (shots 11–12, 65–67).

**Anime/manga vocabulary layered on top:**
- **Impact frames**: 2–3 frames (≈0.07–0.1 s) of **high-contrast black-and-cream silhouette art with radial ink spikes**, sometimes **alternating negative/positive** (verified frame by frame at 6.4 s, 23.0 s and 99.9 s: dark frame → inverted cream frame → back to colour).
- **Speed lines / focus lines**: radial lines into an eye close-up (shot 19, 23.0 s), the classic manga "focus burst".
- **Extreme eye close-ups** (shots 20–22), shonen-anime "determined stare" framing. The eye *reflects the javelin* coming at it (shot 20).
- **Comic stress marks**: sweat drops, blush, the anger "cross" vein on the forehead (shot 30), "!!" shake lines.
- **Smear/motion-blur frames** on fast actions (javelin, shot 18; the opening barbell with streak lines, shot 1).

**In-world motion graphics** (diegetic info) instead of on-screen captions:
- Scoreboard "41" with a running icon (shot 25), "REACTION 0.110" board (shots 42/44), gold leaderboard "412 OF 412 YOU" (shot 36), "FINALS: 21 DAYS" sign (shots 23, 59), clipboard tally with "0" (shot 29), and "330 LB" drawn on the ground (shots 70–71).
- **Hand-drawn white chalk-line overlays** on the 3D scene: a looping run path (shot 26), a weightlifter sketch on a wall (shot 10). This is the "explainer annotation" layer.
- **No burned-in subtitles.** All text lives inside the world, which keeps the frame clean in 16:9.

---

#### 4. Editing method

1. **Narration-driven cutting ("cut on the clause").** Almost every new sentence or clause gets a new shot, which is why the median is under 1 s. The image illustrates the words literally ("band on your wrist" → wrist; "1000 lb" → stamp close-up; "ankle" → ankles).
2. **Insert-shot chains.** Big-to-small detail runs: wide → hand → band → ankles → face → eye (shots 9–22). This gives the viewer the "close inspection" feeling.
3. **Impact-frame cuts.** Instead of a plain cut on a hit, the editor drops 2–3 frames of inverted silhouette art *on the moment of contact*, then returns to colour. This is used three times, always on the biggest hits (barbell→neck, javelin→eye, punch→face).
4. **Smash cut to wide.** At 17.87 s a close-up cuts to a huge crowd wide with a flash frame, a sudden scale jump that resets attention.
5. **Hard time cut with an audio blackout** at "Three weeks earlier" (26.5 s): audio digitally drops to zero for a few frames, then the new scene starts.
6. **Rhythm alternation.** Bursts of 6–7 cuts in 10 s (20–24 s, 65–69 s, 99–108 s) alternate with "breathing" sections at 2–4 s per shot (30–41 s, 87–99 s). The burst/breath pattern prevents fatigue.
7. **Stat-card montage.** Each rival gets a mini-sequence: entrance → their superhuman feat → a board showing the number. It's a repeatable template.
8. **Reaction cutaways**: a crowd member's shocked face (shot 68) or phones up (shot 86) sell the moment through someone else's reaction.
9. **Slow push-ins and gliding cameras** on 3D scenes: even "static" shots have a slight camera drift, so nothing is fully still.
10. **The climax uses the longest pause.** The punch is preceded by ~2.7 s with no narration (98.7–101.4 s), the only place the voice gives the picture that much room.

---

#### 5. Sound design (measured)

##### 5.1 Different voices / tones: yes, there are at least two
Pitch (F0) and loudness per line, from `transcript.txt`:

| Lines | Median pitch | Loudness | Reading |
|---|---|---|---|
| Narrator, most of the video | **~125–175 Hz** | ~−18 dB | Calm, deep, documentary-style male narrator |
| **71.4–79.3 s** ("Last three years running… Why did they ever let you in?… Finals are in three weeks… Take your bracelets…") | **~213–219 Hz** | **−15.6 dB (+2–3 dB louder)** | **A separate character voice (the giant)**: higher, louder, mocking. Mixed hotter than the narrator. |
| 24.3 s "This is for my master" and 96.1 s "Someone this week will never be my equal" | ~125–150 Hz | ~−17 dB | In-character lines spoken *inside the scene* (likely the hero/master voice, close in timbre to the narrator) |
| "Pull ups, zero." (40.9 s) | ~209 Hz, brightest tone of the video (4 kHz centroid) | | The narrator **pitches up for comedic delivery** on punchlines |

So the **voice acting changes tone** on purpose: deadpan for facts, an upward inflection on jokes, a different actor or pitched voice for the antagonist.

##### 5.2 Layers
- **Voice-over** dominates: centred, compressed and always on top (constant ~−18 dB, very little variation).
- **Music bed**: a continuous score sits under the voice (the low band never goes quiet except in the drops), with orchestral/trailer-style **low-frequency booms**. 80 bass-onset hits were detected, many on scene changes and key words. A **sustained high tonal layer around 1.1–1.2 kHz** runs through almost the whole video (a held string/pad note, or possibly a tonal element of the music) and cuts out only at the climax.
- **SFX on nearly every action**: whooshes on whip moves, metallic clangs (barbell, band, gate), crowd laughter/murmur in the stadium, footstep and scrape foley on the shove, phone clicks.
- **Tonal "stingers" for slow-motion moments**: at 8–10.4 s, after the barbell impact, a pitched sustained tone (~300–350 Hz) hangs in the air, an anime-style "time freezes" sound (visible as a smooth band in `spec_hook.png`).

##### 5.3 Dynamic tricks
1. **Digital silence drops**: the whole mix cuts to *absolute zero* for a split second at **~17.6 s** (just before the stadium smash-cut), **~26.5 s** (just before "Three weeks earlier"), and **~99.4 s** (just before the punch). Silence before an impact makes the impact feel twice as loud.
2. **The climax drop (96–104 s)**: mix energy falls by ~10–13 dB (low band from ~27 dB to 13.5 dB) → the punch is a single huge low-end hit at ~99.8 s → a **thin high ringing tone (~3.4 kHz)** rings for ~1.3 s over near-silence (`spec_climax.png`). That's the "hammer on an anvil" / tinnitus ring the narration describes right after. **The sound design literally illustrates the metaphor.**
3. **Voice gaps for SFX/music**: the narrator stops at 6.3–10.5 s, 17.2–19.8 s, 22.4–24.3 s and 98.7–101.4 s. These are exactly the four biggest visual moments. **The voice always gets out of the way for the hits.**
4. **Heavy bus compression** (LRA 3.3 LU) keeps everything loud on phone speakers. The trade-off is the slight clipping (+0.7 dBTP).

---

#### 6. Skills the creators used (craft skills)

1. **Scriptwriting**: second-person "What if" formula, number-dense lines, hook → flashback → payoff → open loop, physics-based twist.
2. **Voice acting / direction**: deadpan narrator plus a separate antagonist voice, and comedic pitch changes on punchlines.
3. **Character design**: simple, highly readable 2D silhouettes (bean-head hero) that hold up in sub-second shots.
4. **3D environment art and lighting**: low-poly/painted 3D sets with depth of field, reflections and weather.
5. **2D/3D compositing**: cel characters with ink outlines in 3D space (the "2.5D" look).
6. **Anime FX animation**: impact frames, speed lines, smears and comic marks.
7. **Motion graphics**: diegetic boards and hand-drawn chalk overlays.
8. **Editing**: narration-locked rapid cutting and burst/breath rhythm.
9. **Sound design and mixing**: silence drops, stingers, a metaphor-matching ring, −14 LUFS mastering.
10. **Colour storytelling**: weather and grade track the emotional arc.

---

#### 7. GitHub skills that match

Matched by searching GitHub. Star counts and descriptions as of 2026-12-11.

##### Best overall match: the look (2D characters in a 3D world)
| Repo | ★ | Why it matches |
|---|---|---|
| **[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)** | 6,750 | **Closest match to this video's look.** A Claude skill for "2D characters in a colourful 3D world, with ink outlines, a painted town, lens blur, gliding cameras, a march score and sound effects", rendered with three.js + Remotion. Includes a STYLE_BIBLE measured from 20 reference shorts, a synthesized SFX + music mix with ducking, and frame-QA scripts. MIT. **Already installed in this session as `cartoon-3d-short`.** Limitation: it targets 55–70 s **vertical** shorts. This video is 2 min at 16:9, so you would change the aspect and the shot count. |
| [VUXXE/cartoon-3d-short](https://github.com/VUXXE/cartoon-3d-short) | 16 | Fork of the above, adding **local voice cloning with expression tags** ([laugh], [gasp]) for multiple voices like the narrator + giant here, **48+ procedural SFX generators** (impacts, metal stress, crowd reactions), mastering with speech ducking, and a 3,000-model low-poly asset library |
| [fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills) | 652 | Includes `cartoon-3d-short` plus word-synced captions. Real channels with 100K–1.8M-view shorts made with it |
| [DuongVuIT/video-short-animation](https://github.com/DuongVuIT/video-short-animation) | 30 | "2D characters in a painted 3D world with Remotion + three.js, local TTS" |
| [nocodehack/make-short](https://github.com/nocodehack/make-short) | 93 | Same 2D-in-3D style, but built in **Blender** with a critic agent |

##### Script / "What if" story formula
| Repo | ★ | Why |
|---|---|---|
| **[MageFromEarth/what-if-story-scripts](https://github.com/MageFromEarth/what-if-story-scripts)** | 5 | Exactly this video's script formula: *"appealing power + hidden cost + a specific person who pays for it"*, a hook checklist, beat maps by length and a series "Part 2 teaser". Matches the structure in section 2. |
| [Anil-matcha/zack-d-films-ai-video-generator](https://github.com/Anil-matcha/zack-d-films-ai-video-generator) | 146 | "What if"/curiosity-loop shorts, but made with **AI video models (Veo via MuAPI)** in a plasticine 3D look. Different look; useful for the script/curiosity-loop part. |
| Local skills `zach-d-films` / `zach-3d-films` (installed) | — | "What if" 3D explainer in three.js with slow-motion impacts and whip cuts, but 3D people and 9:16, not 2D-in-3D |

##### Impact frames (the anime effect)
| Repo | ★ | Why |
|---|---|---|
| [profesorshader/shader-impact-frames](https://github.com/profesorshader/shader-impact-frames) | 0 | Anime-style impact-frame shader (linear + radial), for Godot. The algorithm (threshold → 2-tone → radial spikes) ports easily to a three.js/Remotion post-pass. |
| [codewithwan/sasuga-ui](https://github.com/codewithwan/sasuga-ui) | 4 | React "impact frames and sound-effect lettering" components, usable in Remotion |
| Local skill `effects` (installed) | — | 56 video effects, including speed ramp and match-cut, but built for talking-head footage |

##### Sound design / style cloning
| Repo | ★ | Why |
|---|---|---|
| [mrpaidsocial/mrpaidsocial-video-editor-agent](https://github.com/mrpaidsocial/mrpaidsocial-video-editor-agent) | 227 | "Style-clone a reference reel" into a STYLE-GUIDE, **sound-design with ElevenLabs**, and QA "in pixels and dB". This is the workflow to copy *this video's* editing and sound rules onto new footage. |
| Local skill `sound-effects` (installed) | — | Cue list, beat-grid cuts, CC0 SFX library, loudness-checked mix |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 26k | Remotion shot recipes; more product promos than story |

**Recommended stack to make something like this:**
`what-if-story-scripts` (script) → `cartoon-3d-short` / `claude-animated-shorts` (look, set to 16:9 and 2 min) → an impact-frame post-pass ported from `shader-impact-frames` → the `sound-effects` skill or the VUXXE SFX generator (silence drops, stingers, ring tail) → master to −14 LUFS with true peak ≤ −1 dBTP (fixing the original's clipping).

---

#### 8. Reusable recipe (what to copy, what not to)

**Copy:**
- A median shot of ~1 s, with one new shot per narration clause and bursts of 6–7 cuts per 10 s alternating with 2–4 s "breaths".
- Pull the voice out for the 3–4 biggest visual moments, and put an absolute-silence frame right before each big hit.
- Impact frames (2–3 inverted silhouette frames) only on the biggest contacts. Three in two minutes is enough.
- Numbers shown on in-world props instead of captions.
- Weather/grade as the emotional arc (bright → overcast/rain → clearing → sunset).
- A different, louder voice for the antagonist. A pitch-up on comedic lines.

**Avoid:**
- ~225 wpm narration only works because the images are literal and simple. With complex visuals, slow down.
- Impact frames lose power if overused. The original saves them for three moments.
- Don't copy the +0.7 dBTP peak: limit to −1 dBTP.
- Keep characters, story and names original. Use the reference for *method*, not content.

---

## Part 13: Reference transcript (study only, do not reuse)

*Source file: `reference-analysis/transcript.txt`*

```text
[  0.00-  6.30] 400 pounds of steel, the strongest man at the Best Sports Academy on Earth, and your neck.
[ 10.50- 12.60] The band on your wrist weighs a thousand pounds.
[ 13.12- 17.20] The heaviest barbell a human being has ever lifted off the ground weighed barely more.
[ 19.84- 22.44] You have worn four of them for ten years.
[ 24.28- 26.02] This is for my master.
[ 26.46- 29.62] Three weeks earlier, the same stadium is laughing at you.
[ 30.00- 33.92] The hundred meters, the slowest of the others runs it in eleven seconds.
[ 34.40- 35.32] You need forty-one.
[ 35.62- 39.40] You are also carrying four thousand pounds, about the weight of a family car.
[ 39.74- 40.70] Nobody here knows that.
[ 40.94- 41.92] Pull ups, zero.
[ 42.40- 44.12] The bar bends before your arms do.
[ 44.48- 49.12] Four hundred and twelve students, and for the third year running, you are number four hundred and twelve.
[ 49.88- 53.54] Four men win everything here, and all four are walking over to you.
[ 53.78- 57.08] The sprinter leaves his blocks eleven hundredths of a second after the gun.
[ 57.08- 59.52] Under ten, the rule book calls it a false start.
[ 59.80- 61.70] It says no human can react that fast.
[ 62.06- 65.60] The thrower lands a javelin past the last line anyone ever painted.
[ 65.84- 67.94] Nobody has ever seen the tall one let go.
[ 68.26- 71.12] And the giant has his name on every line of the gold board.
[ 71.42- 73.44] Last three years running.
[ 73.76- 75.32] Why did they ever let you in?
[ 75.64- 77.02] Finals are in three weeks.
[ 77.30- 79.32] Take your bracelets and don't be here.
[ 79.84- 80.52] You say nothing.
[ 80.86- 84.40] You pick up your bag and walk to the gate, and the giant decides to help you through it.
[ 84.40- 85.08] He shoves.
[ 85.36- 86.82] His own shoes slide backwards.
[ 87.32- 91.04] A push is only as strong as your grip on the ground, and grip is weight.
[ 91.42- 93.32] He weighs three hundred and thirty pounds.
[ 93.68- 95.50] He is shoving more than four thousand.
[ 96.10- 98.68] Someone this week will never be my equal.
[101.38-105.64] It sounds like a hammer on an anvil, and the anvil is not the one who screams.
[106.10-110.50] You walk out through the gate, nobody is laughing now, and every phone in the place caught it.
[110.94-111.80] You don't go home.
[111.80-117.98] You climb a thousand steps, as you have every evening for ten years to the smallest, oldest man you know.
[118.18-120.64] He took you in at ten, and gave you a mat by the stove.
```

---

## Part 14: Tool: analyze_video.py

*Source file: `tools/analyze_video.py`*

```python
#!/usr/bin/env python3
"""Measure a reference (or your own) video the way the reference analysis was done.

Outputs, into --out:
  metrics.json        cuts, shot-length stats, cuts/min, 10 s density curve,
                      loudness (LUFS/LRA/true peak), digital-silence gaps
  shots/NNN.jpg       one labelled frame per shot; sheet_K.jpg tiles of 24
  spectrogram.png     full-length spectrogram (look for silence bars, tonal beds, rings)
  voices.txt          (optional, needs faster-whisper) per-line transcript with
                      pitch (F0) and loudness, so you can spot different voices

Needs: Python 3.10+, numpy, ffmpeg. Optional: pip install faster-whisper
Usage: python3 analyze_video.py video.mp4 --out analysis/ [--scene 0.30] [--no-transcript]
"""
import argparse, json, os, re, subprocess, wave
import numpy as np


def run(*c, **k):
    return subprocess.run(list(c), capture_output=True, text=True, **k)


def cuts_of(v, thr):
    r = run("ffmpeg", "-hide_banner", "-i", v, "-vf", f"select='gt(scene,{thr})',showinfo", "-an", "-f", "null", "-")
    return [float(x) for x in re.findall(r"pts_time:([\d.]+)", r.stderr)]


def loudness(v):
    r = run("ffmpeg", "-hide_banner", "-i", v, "-af", "ebur128=peak=true", "-f", "null", "-")
    s = r.stderr[r.stderr.rfind("Summary:"):]
    f = lambda p: float(re.search(p, s).group(1)) if re.search(p, s) else None
    return {"integrated_lufs": f(r"I:\s+(-?[\d.]+)"), "lra_lu": f(r"LRA:\s+(-?[\d.]+)"),
            "true_peak_dbtp": f(r"Peak:\s+(-?[\d.]+)")}


def f0(x, sr):
    fs, N = [], 640
    for i in range(0, len(x) - N, 320):
        fr = x[i:i + N] * np.hanning(N)
        if np.sqrt(np.mean(fr ** 2)) < 0.02:
            continue
        ac = np.correlate(fr, fr, "full")[N - 1:]
        lo, hi = sr // 400, sr // 60
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > 0.4 * ac[0]:
            fs.append(sr / k)
    return float(np.median(fs)) if fs else 0.0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("--out", default="analysis")
    ap.add_argument("--scene", type=float, default=0.30, help="scene-change threshold (lower = more cuts)")
    ap.add_argument("--no-transcript", action="store_true")
    a = ap.parse_args()
    os.makedirs(os.path.join(a.out, "shots"), exist_ok=True)
    dur = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.video).stdout)
    cuts = cuts_of(a.video, a.scene)
    b = [0.0] + cuts + [dur]
    L = np.diff(b)
    # audio (16 kHz mono) for silence + pitch
    wav = os.path.join(a.out, "_a16k.wav")
    run("ffmpeg", "-v", "error", "-y", "-i", a.video, "-ac", "1", "-ar", "16000", wav)
    w = wave.open(wav); sr = 16000
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = 160; e = np.array([np.max(np.abs(x[i:i + hop])) for i in range(0, len(x) - hop, hop)])
    sil, start = [], None
    for i, v in enumerate(e):
        if v < 1e-4 and start is None: start = i
        if v >= 1e-4 and start is not None:
            if (i - start) * hop / sr >= 0.05: sil.append([round(start * hop / sr, 2), round(i * hop / sr, 2)])
            start = None
    m = {"duration_s": dur, "shot_count": len(L), "cuts": [round(c, 3) for c in cuts],
         "median_shot_s": float(np.median(L)), "p10_s": float(np.percentile(L, 10)),
         "p90_s": float(np.percentile(L, 90)), "share_under_1s": float((L < 1).mean()),
         "cuts_per_min": len(cuts) / dur * 60,
         "density_10s_cpm": [sum(t <= c < t + 10 for c in cuts) * 6 for t in range(0, int(dur), 10)],
         "loudness": loudness(a.video), "digital_silences_s": sil}
    json.dump(m, open(os.path.join(a.out, "metrics.json"), "w"), indent=2)
    for i in range(len(L)):
        t = (b[i] + b[i + 1]) / 2
        run("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", a.video, "-frames:v", "1", "-vf",
            f"scale=384:-1,drawtext=text='{i + 1:02d} {b[i]:.1f}s':x=5:y=5:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6",
            os.path.join(a.out, "shots", f"{i + 1:03d}.jpg"))
    for k in range(0, len(L), 24):
        run("ffmpeg", "-v", "error", "-y", "-start_number", str(k + 1), "-i", os.path.join(a.out, "shots", "%03d.jpg"),
            "-frames:v", "1", "-vf", "tile=4x6", os.path.join(a.out, f"sheet_{k // 24}.jpg"))
    run("ffmpeg", "-v", "error", "-y", "-i", a.video, "-lavfi",
        "showspectrumpic=s=1800x500:legend=1:scale=log:fscale=log:stop=12000", os.path.join(a.out, "spectrogram.png"))
    if not a.no_transcript:
        try:
            from faster_whisper import WhisperModel
            segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(x)
            with open(os.path.join(a.out, "voices.txt"), "w") as fo:
                for s in segs:
                    y = x[int(s.start * sr):int(s.end * sr)]
                    db = 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
                    fo.write(f"[{s.start:6.2f}-{s.end:6.2f}] F0={f0(y, sr):4.0f}Hz {db:5.1f}dB  {s.text.strip()}\n")
        except ImportError:
            print("faster-whisper not installed: skipping transcript (pip install faster-whisper)")
    os.remove(wav)
    print(json.dumps({k: m[k] for k in ("duration_s", "shot_count", "median_shot_s", "cuts_per_min", "loudness")}, indent=1))


if __name__ == "__main__":
    main()
```

---

## Part 15: Tool: impact_frames.py

*Source file: `tools/impact_frames.py`*

```python
#!/usr/bin/env python3
"""Insert anime-style "impact frames" into a video at given hit times.

At each hit time, the next N frames (default 3) are replaced by stylised
versions of themselves: a 2-tone ink/cream silhouette with radial spike lines,
alternating dark and inverted (negative) frames. This is the look measured in
the reference video at its three biggest hits.

Needs: Python 3.10+, numpy, Pillow, ffmpeg/ffprobe on PATH.

Usage:
  python3 impact_frames.py in.mp4 out.mp4 --hits 6.4 23.0 99.9 [--frames 3]
         [--ink "#14161c"] [--cream "#efe6cf"] [--spikes 90]

Tips:
  * Use it on the 3 biggest contacts only. Overuse kills the effect.
  * Put an absolute-silence gap of 2-6 frames in the audio just BEFORE each
    hit, and a low "boom" + bright ring right ON it (see guides/04).
"""
import argparse, json, math, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                          "-show_entries", "stream=width,height,r_frame_rate",
                          "-of", "json", path], capture_output=True, text=True, check=True)
    s = json.loads(out.stdout)["streams"][0]
    n, d = s["r_frame_rate"].split("/")
    return s["width"], s["height"], float(n) / float(d)


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def stylise(img, ink, cream, invert, spikes, seed):
    w, h = img.size
    g = np.asarray(img.convert("L").filter(ImageFilter.GaussianBlur(2)), np.float32)
    thr = np.percentile(g, 45)                       # adaptive threshold -> silhouette
    mask = g > thr
    fg, bg = (cream, ink) if not invert else (ink, cream)
    arr = np.where(mask[..., None], np.array(fg, np.uint8), np.array(bg, np.uint8))
    out = Image.fromarray(arr.astype(np.uint8))
    # radial spikes from the brightest region's centre (approx. the subject)
    ys, xs = np.nonzero(g > np.percentile(g, 92))
    cx, cy = (xs.mean(), ys.mean()) if len(xs) else (w / 2, h / 2)
    rng = np.random.default_rng(seed)
    d = ImageDraw.Draw(out)
    R = math.hypot(w, h)
    for _ in range(spikes):
        a = rng.uniform(0, 2 * math.pi)
        r0 = rng.uniform(0.12, 0.35) * min(w, h)
        width = rng.uniform(0.004, 0.02)
        p0 = (cx + r0 * math.cos(a), cy + r0 * math.sin(a))
        p1 = (cx + R * math.cos(a - width), cy + R * math.sin(a - width))
        p2 = (cx + R * math.cos(a + width), cy + R * math.sin(a + width))
        d.polygon([p0, p1, p2], fill=fg)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("inp"); ap.add_argument("out")
    ap.add_argument("--hits", type=float, nargs="+", required=True, help="hit times in seconds")
    ap.add_argument("--frames", type=int, default=3)
    ap.add_argument("--ink", default="#14161c"); ap.add_argument("--cream", default="#efe6cf")
    ap.add_argument("--spikes", type=int, default=90)
    a = ap.parse_args()
    w, h, fps = probe(a.inp)
    ink, cream = hexrgb(a.ink), hexrgb(a.cream)
    tmp = tempfile.mkdtemp(prefix="impact_")
    # Build an ffmpeg overlay chain: each stylised frame is shown for exactly 1 frame.
    inputs, chain, last = [], [], "[0:v]"
    k = 0
    for hit in a.hits:
        for i in range(a.frames):
            t = hit + i / fps
            src = os.path.join(tmp, f"src_{k}.png")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.4f}", "-i", a.inp,
                            "-frames:v", "1", src], check=True)
            dst = os.path.join(tmp, f"fx_{k}.png")
            stylise(Image.open(src).convert("RGB"), ink, cream, invert=(i % 2 == 1),
                    spikes=a.spikes, seed=k).save(dst)
            inputs += ["-i", dst]
            nxt = f"[v{k}]"
            chain.append(f"{last}[{k + 1}:v]overlay=enable='between(t,{t - 0.5 / fps:.4f},{t + 0.49 / fps:.4f})'{nxt}")
            last = nxt
            k += 1
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", a.inp, *inputs, "-filter_complex", ";".join(chain),
           "-map", last, "-map", "0:a?", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p",
           "-c:a", "copy", a.out]
    subprocess.run(cmd, check=True)
    print(f"wrote {a.out}: {k} impact frames at {a.hits}")


if __name__ == "__main__":
    sys.exit(main())
```

---

## Part 16: Tool: master_loudness.sh

*Source file: `tools/master_loudness.sh`*

```bash
#!/usr/bin/env bash
# Two-pass loudness master for YouTube: -14 LUFS integrated, true peak <= -1 dBTP.
# (The reference video hit -14.1 LUFS but peaked at +0.7 dBTP, i.e. it clipped. Don't copy that.)
# Usage: ./master_loudness.sh in.mp4 out.mp4 [target_lufs=-14] [true_peak=-1]
set -euo pipefail
IN="$1"; OUT="$2"; I="${3:--14}"; TP="${4:--1}"; LRA=7
J=$(ffmpeg -hide_banner -i "$IN" -af "loudnorm=I=$I:TP=$TP:LRA=$LRA:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$IN" -c:v copy -c:a aac -b:a 192k -ar 48000 -af \
 "loudnorm=I=$I:TP=$TP:LRA=$LRA:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" "$OUT"
echo "Result:"; ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
```

---

## Part 17: Matching GitHub skills (index)

*Source file: `github-skills/README.md`*

### Matching open-source skills (bundled, MIT-licensed)

Each folder keeps its original `LICENSE`. Copied from GitHub on 2026-12-11.

| Folder | Source | What it gives you |
|---|---|---|
| `claude-animated-shorts/` | https://github.com/mromidev/claude-animated-shorts (6.7k★) | **The core engine for this look.** A Claude skill: 2D bean-head characters with ink outlines in a painted 3D world (three.js + Remotion), lens blur, grade, gliding cameras, synthesized SFX + music + mix, frame-QA scripts, a STYLE_BIBLE and 7 measured look reports |
| `cartoon-3d-short-vuxxe/` | https://github.com/VUXXE/cartoon-3d-short | A fork of the above with: local multi-voice TTS with emotion tags (Chatterbox/Kokoro/Piper/Edge), **48+ procedural SFX generators** (impacts, metal, crowds, foley), speech-ducked mastering, and a 3,086-model low-poly asset catalogue (`scripts/polyfork.py`) |
| `what-if-story-scripts/` | https://github.com/MageFromEarth/what-if-story-scripts | A Claude skill that writes "What If" narrated story scripts: idea finder, a 5-trait hook checklist, beat maps by length, part-2 teasers |
| `shader-impact-frames/` | https://github.com/profesorshader/shader-impact-frames | Anime impact-frame shaders (linear + radial), written for Godot. Port the maths to a three.js `ShaderMaterial` / Remotion post-pass, or use `../tools/impact_frames.py` on rendered video. |

**Left out on purpose:** the `references/sheets/` and `references/frames/` folders of the two animated-shorts repos (~18 MB of frames taken from other creators' shorts, included upstream "for style study only"). Clone the repos from the links above if you want them.

#### Install as Claude Code skills
```bash
mkdir -p ~/.claude/skills
cp -r claude-animated-shorts ~/.claude/skills/cartoon-3d-short     # or cartoon-3d-short-vuxxe
cp -r what-if-story-scripts  ~/.claude/skills/what-if-story-scripts
```
Then in Claude Code: *"Use the what-if story scripts skill to write a 2-minute script about …"*, then *"Use the cartoon short skill to make it, at 1920×1080, 16:9"*.

#### Also worth knowing (not bundled)
| Repo | Why not bundled | Use |
|---|---|---|
| https://github.com/mrpaidsocial/mrpaidsocial-video-editor-agent | **No licence file** (all rights reserved) | Style-clone a reference reel into a STYLE-GUIDE, sound design with ElevenLabs, QA in pixels and dB |
| https://github.com/fahniazz/claude-shorts-skills | Duplicates `cartoon-3d-short` | Adds word-synced caption clips; real channels with 100K–1.8M-view results |
| https://github.com/Anil-matcha/zack-d-films-ai-video-generator | A different look (AI-video / plasticine) | Curiosity-loop "What if" pipeline through AI video models |
| https://github.com/nocodehack/make-short | A Blender route | 2D characters in a 3D Blender world, with a critic agent |
| https://github.com/codewithwan/sasuga-ui | A general game-style UI library | React springs, impact frames and SFX lettering |

---

## Part 18: Skill: what-if-story-scripts (SKILL.md)

*Source file: `github-skills/what-if-story-scripts/SKILL.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

```yaml
name: what-if-story-scripts
description: Write narrated "What If" animated story scripts for YouTube (the Ifverse style - a hypothetical power or change, a hidden cost, and a human character who pays for it). Interviews the user first (idea, style, length, narration), finds niche trending under-covered ideas, then writes hooks and beat-by-beat scripts. Use this skill whenever the user wants a YouTube script, video idea, hook, or outline for a "what if" channel, faceless animated storytelling, narrated hypothetical or superpower stories, or says things like "give me a video idea", "write a script", "what should my next video be", "make a hook", or "Part 2 of my series" - even if they never name the style.
```

### What-If Story Scripts

Writes scripts for narrated, animated "What If" story videos. The formula: **an appealing power or change + a hidden cost + a specific person who pays for it.** The video is a short story that uses the hypothetical as its engine, not an explainer or a list of facts.

#### STEP 0 - INTERVIEW FIRST (mandatory)

**Do not write any idea, hook, outline or script until the interview below is finished.** This applies even if the user's first message already says "write a script". Ask the questions one at a time, in this exact order, and wait for each answer before asking the next. If an answer was already clearly given in the user's message, confirm it in a line instead of re-asking.

If the `ask_user_input_v0` tool is available, use it for questions 2-4 so the user can tap an option. Otherwise show the options as a numbered list and tell the user they can reply with a number or their own words. Always allow a custom answer.

##### Question 1 - The idea
Ask:
> **What's your video idea?**
> Type it in, or reply **"give me ideas"** and I'll find niche ones that are trending and under-covered.

- If they give an idea -> go to Question 2.
- If they say "give me ideas" or have none -> ask **Question 1b** below, run the Idea Engine, let them pick one, then go to Question 2.

##### Question 1b - Topic area (only if they want ideas)
Ask:
> **What area should the ideas come from?**
> 1. Tech and AI (machines, algorithms, devices)
> 2. Science and biology (the body, brain, space, nature)
> 3. Psychology and emotions (memory, sleep, relationships)
> 4. Society and daily life (money, work, social media, cities)
> 5. Surprise me (mix of everything)

##### Question 2 - Style
Ask:
> **What style should the video be?**
> 1. **Tech "What If"** - a technology or AI changes life; grounded, near-future, cool but unsettling
> 2. **Superpower "What If"** - a person gains an ability and pays a hidden cost (the Ifverse style)
> 3. **Survival / extreme scenario** - a ticking clock, rules, and hard choices
> 4. **Emotional drama** - a quiet, character-driven story with a big human moment
> 5. **Dark / thriller twist** - tense, unsettling, ends on a shock
> 6. **Something else** - describe it

The chosen style changes tone, pacing and ending. Read `styles.md` and apply it.

##### Question 3 - Video length
Ask:
> **How long should the video be?**
> 1. Short (3-5 min)
> 2. Standard (8 min)
> 3. Long (10-12 min)
> 4. Custom - tell me the minutes

##### Question 4 - Narration and format
Ask:
> **How should it be told?**
> 1. Second person ("You...") - immersive, strongest hooks (recommended)
> 2. First person ("I...") - personal and confessional
> 3. Third person ("He / She...") - classic storytelling
>
> And is this a **single video** or **Part 1 of a series**?

(If the tool supports several questions at once, narration and single/series can be asked together.)

##### After the interview
Summarize the choices in one short block (Idea, Style, Length, Narration, Series) and ask "Good to go?" only if something was ambiguous. Then continue to the workflow below.

Narration runs about 150 words per minute (5 min ~ 750 words, 8 ~ 1,200, 10 ~ 1,500, 12 ~ 1,800).

#### Idea Engine (when the user wants ideas)

Goal: ideas that are **hot now** and **not covered much**, and fit the formula. Read `idea-engine.md` for the scoring rubric and search tactics, then:

1. Use web search to find current signals in the chosen area. Use today's actual date in queries.
2. Search "what if [idea]" style queries to gauge saturation.
3. Generate 5 candidates, each with: title, one-line promise, hidden cost, who pays, why it's timely, saturation note.
4. Be honest about evidence. Say "I found few existing videos", never invent view counts or claim "nobody has covered this."
5. Recommend one and say why. Let the user choose or remix. Then continue the interview at Question 2.

#### Idea check (when the user brings an idea)

Make sure the idea has all three parts. If one is missing, fix it with the user in 2-3 lines:
- **Appealing power or change**: would people want this?
- **Hidden cost**: can it be stated in one sentence?
- **A person who pays**: a character with someone to lose.

If the idea is generic, propose a sharper, more niche angle before continuing.

#### Script workflow

1. **One-line promise.** "A [person] gets [power], and finds out the real cost is [cost]."
2. **10 hooks.** Label each hook's type, score against `hook-checklist.md`, recommend two. User picks or mixes. Never open with a greeting or channel intro.
3. **Outline.** Scale the beat map in `structure.md` to the chosen length. Show as a short table.
4. **Write one beat at a time**, following `style-guide.md` and the chosen style. After each beat give a 1-line retention note and ask: continue, adjust, or rewrite?
5. **Emotional centerpiece.** One extended scene with a specific relationship and real dialogue. Never skip it.
6. **Ending.** Cut before the decision, land on one quiet line, then a Part 2 hook (if a series).
7. **Final pass.** Check against the hook checklist and style guide. Remove passive voice, vague words, and lines that explain what visuals already show. Verify any real-world fact or study, or leave it out.

#### Output format

- Narration lines only, short paragraphs, ready for voiceover. Add `[VISUAL: ...]` notes sparingly.
- Timestamps at beat starts.
- End with 3 working titles, one thumbnail concept, and the Part 2 teaser (if a series).
- If the script is long, offer to put it in a document.

#### Non-negotiables

- Never skip the interview in Step 0.
- Concrete over abstract: specific numbers, objects, textures, dates.
- Real-world grounding for the cost. Flag anything needing verification.
- No dry academic summaries. Every fact is tied to a human stake.

---

## Part 19: what-if-story-scripts: idea engine

*Source file: `github-skills/what-if-story-scripts/idea-engine.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

### Idea Engine

#### What makes an idea good for this niche

Score each candidate 1-5 on each criterion. Only recommend ideas scoring 4+ on the first three.

1. **Hidden cost clarity** - can the cost be said in one sentence?
2. **Human stake** - is there a specific person with something to lose?
3. **Visual fit** - can animation show it in one image (a number, a glow, an empty room)?
4. **Timeliness** - does it connect to something people are talking about now (new tech, new research, news, cultural anxiety)?
5. **Low saturation** - few strong existing videos on this exact angle.
6. **Series potential** - can it carry 3 parts with escalating cost?

#### Finding timely angles

Look for tension points people are anxious or curious about right now:
- AI and automation (what changes when machines do X)
- Biology and longevity (new research on aging, sleep, memory)
- Neuroscience and psychology (attention, memory, emotion)
- Surveillance and privacy
- Space and climate
- Social media and identity
- Everyday-tech edge cases (what if the thing everyone relies on stopped working)

Search queries: "[topic] new study [current year]", "[topic] debate", "what if [premise]" for saturation. Pick a headline or discovery, then ask: *what would living with this be like for one person?*

#### Making a common idea niche

Common ideas (immortality, time travel, mind reading, super speed, no sleep) are saturated. Make them niche by:
- **Narrowing the power**: not "read minds", but "hear only what people almost said."
- **Adding a constraint**: it works only once a day, only on people you love, only for the next 30 days.
- **Changing whose cost it is**: the power affects the people around you, not you.
- **Attaching it to a current event**: an AI, a drug, or a technology that now exists in a small form.
- **Choosing an ordinary setting**: dinner table, commute, hospital waiting room.

#### Candidate format

For each of 5 candidates:
- **Title** (curiosity, not clickbait)
- **One-line promise**
- **Hidden cost**
- **Who pays** (a character type)
- **Why now** (the signal found)
- **Saturation note** (what you found, honestly)
- **Scores** (6 criteria)

Recommend one. Do not claim an idea is "untouched" without evidence.

---

## Part 20: what-if-story-scripts: hook checklist

*Source file: `github-skills/what-if-story-scripts/hook-checklist.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

### Hook Checklist

A hook is the first 15-45 seconds. It must contain a concrete image and an open question. Score every hook 0-5 (one point each).

1. **Immersion**: places the viewer inside a scene with "you" in present tense.
2. **Contrast**: sets a mundane modern thing against an unsettling reality.
3. **Stakes or ticking clock**: a consequence, deadline or constraint within the first 30 seconds.
4. **Subversion**: challenges an assumption ("you'd want this" -> "this is where it goes wrong").
5. **Single thesis question**: one clear premise the whole video answers.

#### Hook types

- **Specific image**: a number above a head, a phone showing an impossible battery life.
- **Contradiction**: "It sounds amazing. It's also awful."
- **Ticking clock**: a countdown, a deadline, a number.
- **Stakes question**: a question the viewer cannot answer without watching.

#### Rules

- No greetings, channel intro, or "in this video."
- The first line must work with the screen black.
- Hooks under ~60 words. Short sentences. One idea per line.
- Hook promises must be paid off in the video. Never bait.
- Generate 10, recommend 2, explain why in one line each.

---

## Part 21: what-if-story-scripts: structure

*Source file: `github-skills/what-if-story-scripts/structure.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

### Structure (scaled to length)

Beats as percentages of runtime. Multiply by chosen length. Narration ~150 words/min.

| Beat | % of runtime | Purpose |
|---|---|---|
| 1. Cold open | 0-6% | Concrete image + open question. No intro. |
| 2. Rules, through action | 6-18% | Viewer learns the power by watching it used. No lecture. |
| 3. The dream (honeymoon) | 18-35% | Fun montage of 2-3 uses. Show the appeal honestly. |
| 4. The turn | 35-58% | First crack. The power doesn't solve things or has a second rule. |
| 5. The human scene | 58-85% | One extended scene with a specific person and dialogue. Emotional center. |
| 6. Decision + cliffhanger | 85-100% | Cut before the choice. One quiet line. Part 2 hook. |

Example for 10 minutes: hook 0:00-0:35, rules 0:35-1:50, dream 1:50-3:30, turn 3:30-5:45, human scene 5:45-8:30, ending 8:30-10:00.

#### Short formats (under 6 minutes)

Merge beats 2 and 3. Keep the human scene at 25% minimum. Never cut the hidden cost.

#### Series logic (3 parts)

- Part 1: premise, dream, first cost, cliffhanger.
- Part 2: the cost escalates; the character tries to fix it and fails.
- Part 3: a choice that costs something real. Bittersweet, not tidy.

#### Retention rhythm

Every 30-45 seconds there should be a new question, reversal, reveal or image. Mark them. If a stretch has none, add one or cut it.

---

## Part 22: what-if-story-scripts: style guide

*Source file: `github-skills/what-if-story-scripts/style-guide.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

### Style Guide

#### Rhythm
- Alternate short lines (1-6 words) with medium lines (10-18 words).
- Isolate key beats on their own line.
- Fragments are fine: "Static every day." "One number."
- Read aloud. If you run out of breath, split it.

#### Voice
- Second person, present tense: "You pass the salt."
- Grounded and calm, even when the premise is wild. No hype words.
- Conversational transitions sparingly: "Here's the thing." "Think about that."
- Open and close with a wider perspective on human nature, time or modern life, but keep the middle personal.

#### Vocabulary
- Concrete nouns and verbs: texture, temperature, weight, sound.
- Specifics: exact numbers, dates, objects ("9,431 days", "a cracked phone screen").
- Juxtapose everyday and extreme.

#### Dialogue (human scene)
- Short, interrupted, unfinished. People do not speak in complete explanations.
- One line the viewer will remember.
- Let silence carry weight: "She waits. You don't answer."

#### Avoid
- Passive voice.
- Unanchored sci-fi with no cost.
- Textbook summaries or stacked statistics.
- Narration that describes what the animation already shows.
- Filler ("basically", "essentially", "in conclusion").
- Tidy endings and moral summaries.
- Inventing facts or studies. Verify or leave out.

---

## Part 23: what-if-story-scripts: styles

*Source file: `github-skills/what-if-story-scripts/styles.md`*
*License: MIT © 2026 MageFromEarth (https://github.com/MageFromEarth/what-if-story-scripts)*

### Styles

Apply the chosen style on top of the shared structure and style guide.

#### 1. Tech "What If"
- Setting: near-future or present day; a technology that almost exists.
- Tone: calm, precise, quietly unsettling. Ground in how the technology plausibly works.
- Cost: loss of privacy, skill, trust, or human connection.
- Visuals: screens, interfaces, notifications, empty rooms.
- Ending: a small, human consequence rather than a robot uprising.

#### 2. Superpower "What If" (Ifverse style)
- Setting: ordinary life plus one impossible ability.
- Tone: starts playful, turns heavy. "Amazing... and awful."
- Cost: the power isolates, costs time, or hurts someone close.
- Ending: a choice left open, a Part 2 hook.

#### 3. Survival / extreme scenario
- Tone: urgent, practical, rule-driven. Ticking clocks and resource limits.
- Cost: physical limits and hard moral choices.
- Structure tweak: rules and mechanics get more time, but still shown through action.
- Ending: survival with a price, or a final escalation.

#### 4. Emotional drama
- Tone: slow, intimate, specific. Fewer plot beats, longer scenes.
- Cost: relationships, memory, regret.
- Structure tweak: human scene starts earlier and runs longer (up to 40% of runtime).
- Ending: quiet, bittersweet, no twist needed.

#### 5. Dark / thriller twist
- Tone: tense, minimal, short sentences. Details that feel slightly wrong.
- Cost: safety, trust, sanity.
- Structure tweak: plant a clue in the first minute that pays off in the last.
- Ending: a shock reveal that reframes the opening line.

#### 6. Something else
Ask the user to describe the tone, setting and ending feel in one sentence, then adapt the closest style above.

---

## Part 24: Skill: claude-animated-shorts (SKILL.md)

*Source file: `github-skills/claude-animated-shorts/SKILL.md`*
*License: MIT © 2026 Mr omi (https://github.com/mromidev/claude-animated-shorts)*

```yaml
name: cartoon-3d-short
description: Make a ~55-70 s vertical cartoon story short in the "2D characters in a colourful 3D world" style (flat bean-head cartoon cards with ink outlines, painted 3D town/world with black ink lines, saturated sky, depth-of-field backgrounds, gliding cameras, voice narration, synthesized SFX + march-style music), rendered with three.js inside Remotion. Proven on "The Bridge That Fell for a Song" (2026-10-31). Use when the user asks for another video "like the bridge video", "like the soldiers/bridge short", "in that cartoon 3D style", a history/science story short with cartoon characters in 3D, or says "use the cartoon short skill".
```

### Cartoon 3D story short (three.js + Remotion)

Proven example: **The Bridge That Fell for a Song**. It is an original 67 s short about the 1831 Broughton bridge and 74 soldiers marching in step.
- Code: `src/videos/bridge/` of your Remotion project (composition `BridgeShort`, 1080x1920, 30 fps).
- Script, voice and sound: `~/bridge-short/`.
- Style research: `references/`.

The style reference is a channel studied privately (`references/`: STYLE_BIBLE.md, reports/*.md, frames/).
- Those videos are private study material. Never upload, publish or send them.
- Never copy their scripts, characters or shots. Story, characters and voice are always OUR OWN.
- Never say the channel's name in a voice-over or description.

User rules that apply:
- No captions or labels in the video.
- English only.
- Voice: one steady tone.
- Jokes are researched real facts.
- Standard mix: music +3 dB, SFX -6 dB, voice unchanged.
- Final export 2K vertical: 1440x2560, `--scale 1.3333`.
- Opus max verifies every check.
- Save after every step.
- "Just do it" once the script is approved.

#### Pipeline
1. **Topic and facts.** Pick one surprising true story with a physical cause and effect (it should be visual), plus a simple everyday analogy that explains it.
   - Write the facts with their source at the top of `SCRIPT.md`.
2. **Script** (~3.7 words/s, 55-70 s). Beat formula from the bridge short:
   - **Hook:** the absurd fact in one line ("Seventy-four soldiers knocked down an iron bridge just by walking across it.").
   - **Setting:** year, place, pride.
   - **Action:** escalation over three or four beats, each a little bigger.
   - **Snap:** the moment it breaks.
   - **Deadpan double line:** "Luckily ... / Unluckily ...".
   - **Explanation:** one physics idea through an everyday analogy (the kid on a swing).
   - **Consequence:** the rule it created.
   - **Callback twist:** the ending.
   - Never describe on screen what the viewer already sees.
3. **Voice.** Record or generate `voice.wav`, then make its word timings `words.json` (any speech-to-text with word times).
   - Put them in the project folder, e.g. `~/bridge-short/voice/`.
   - Hand-fix the word timings. Everything is timed to words.json.
4. **Shot plan** in `story.ts`: copy `templates/bridge/` (the final bridge source, same as `src/videos/bridge/` of your Remotion project) to `src/videos/<name>/`, register a new composition next to `BridgeShort` in `src/Root.tsx`, and rename it.
   - `SHOTS`: id, a/b frames, light day/golden, crowd mode, `tau` story time.
   - `XFADE`: crossfades at place/time changes.
   - `FLASH_AT`: a white flash after the hook.
   - `CAMS`: per-shot keys `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`.
   - `KICKS`: impact flip-shakes.
   - `DOF`/`dofAt`: lens blur per beat.
   - `FOREGROUND`: near framing props.
   - Every visual reaction lands 0-3 frames before its word.
5. **World.**
   - `lights.ts`: LIGHTS plus the LOOK sky/river/cloud palette per light.
   - `shade.ts`: two-tone shading and `untone()`.
   - `build.ts`: town, houses and Kenney CC0 kit props, recoloured, with sight-line culling of anything blocking a camera.
   - `paint.ts`: HD Canvas2D painted textures with seams painted in as dark tints.
   - `world.ts`: sky shader, fog = horizon colour, river, per-frame posing, sun frozen per shot and camera-relative.
6. **Characters.**
   - `toon.ts`: the Canvas2D `Pen` drawing API, 600x1000 design canvas, soles at y = 975, bean heads, stick limbs, plum variable-width outline, face library.
   - `cast.ts`: camera-facing billboards, crowds, effect cards, blinks, walk cycles. All billboards go on the `NOINK` layer.
   - `cardshade.ts`: cards lit by the scene light, no emissive.
7. **Post** (`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`).
   - Composer order: ink → lens pre → lens main → bloom → NEUTRAL tone map → grade (MSAA 4).
   - Every pixel parameter scales with output height / 1920.
8. **Sound** (`~/bridge-short/audio/`: timeline.py, sfx_gen.py, sfx.py, music.py, instruments.py, dsp.py, mix.py).
   - Event table → synthesized SFX plus an original score ducked under the voice.
   - Output: mix.wav (48 kHz, exact length), stems and cues.md.
   - Lock the picture's time constants before the sound is made. Any later timing change means re-running the sound.
9. **Look checks.** Run `node scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5`.
   - Set `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx` to render a sandbox copy.
   - Make side-by-sides against reference frames with `python scripts/sbs_sheet.py out.jpg --ours ... --ref ...`.
   - Send them to an Opus max verifier: 1-3 images, a ≤200-word verdict.
10. **Final render.**
    - `npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333`
    - Mux with `-map 0:v:0 -map 1:a:0` (Remotion writes a silent audio track).
    - QA: `python scripts/short_qa.py final.mp4 out/<name>/qa shots.json` checks every frame for black, white, frozen and pop frames, plus loudness and sheets.
    - Fix anything it finds, then run a deep Opus audit.
11. **Deliver.** SendUserFile the final mp4, update memory, write notes.

#### Final look values (bridge after 4 verifier rounds; all in `templates/bridge/`)
Start every new short from `templates/bridge/` (copy to `src/videos/<name>/`): the look lives in these values, the
story lives in story.ts / build.ts layout / cast.ts roles. Opus max scores at the end: colour day 7, golden 5-6,
lighting 5-6, ink 6, textures 5-6, characters 7, depth 6-7, composition 6-7 (from 5/3/4/5/4/7/4/6 at the start).
- **Light presets** (`lights.ts`, sun camera-relative and frozen per shot):
  - day: az 75 / el 48, lit [1.58,1.5,1.33], shade [.30,.29,.36], lift [.05,.06,.11] (cool tint ONLY in shade), sky
    top #3e7fd2 → horizon #b8d0ec, fog = horizon, 25→300 m, uSat 1.08, ~15 % blue haze past 60 m.
  - golden: az 6 / el 7 (backlit low sun), key toward #FFB36B ×1.5, violet-blue shade (facade ≈ #444380), sky
    #ffc47c → #8a6f8a, peach fog only past 50 m, sun disc #ffcf9e + bloom, contact blobs + real card shadows.
- **Albedos** (`paint.ts`/`build.ts`): muted brick / cream / ochre / terracotta houses with plinth, cornice, sills,
  hoods, door step, chimney + pot, heights 7 / 8.4 / 9.8 m; warm grey/beige stone (saturation −35 % from "storybook");
  ochre wood deck C* ~51-58 with near-black seams; iron dark and desaturated. Never lemon, never lavender lit faces.
- **Ink** (`ink.ts`): #030303, 5.1 px near (6 m) → 3.3 px far (90 m) at 1080x1920, creases ×0.8 from 35°, depth
  jumps from 1 %, fog tint 0.3 only far; character cards on layer `NOINK` (they carry their own plum ink).
- **Lens** (`lensblur.ts` + `dofAt` in story.ts): cInf px at 1080: hook/river CU 15-16, close-ups 12-14, MS 10-12,
  park 7, golden sway 5, wides/aerials 0. Focus on the eyes of the front row.
- **Post** (`Bridge.tsx`): ink → lens pre → lens main → bloom (thr 1.0, int .5, 6 levels, radius .6) → NEUTRAL tone
  map → grade; MSAA 4. Film grain exists but is OFF (reference measures no grain; it quadruples the file size).
- **Characters** (`toon.ts`/`cast.ts`/`cardshade.ts`): bean heads h/w .94, plum ink #241726, eyes .26 W apart, no blush,
  14 expressions; adults 3.5 head-heights; walk bob 5 %, lean 1-7°, planted 0.8 m stride; blinks 0.5-2.3 s; tight
  contact shadow ~.5 under the feet + sun-direction tail by day; golden rim inner only (never an offset outer copy).
- **Camera** (`story.ts`): cuts on big jumps, smootherstep glides 18-40 f, every hold creeps (no static hold ≥4 f),
  flip kicks decaying over 7 f on impacts, 4-4.6° rolls, foreground props (`FOREGROUND`) in ~1/3 of shots.

#### Look targets (measured from the reference; see references/reports/)
- **Ink:**
  - World lines: about 3 px at 1080 wide, near-black #0b0a0c, nearly constant with distance. Silhouettes, depth jumps and normal creases only. No line on wall/floor joins or the horizon. Character cards are never outlined by the world ink.
  - Character ink: dark plum #201628-#2f1d28, thicker on the bottom/shadow side.
- **Colour:**
  - Day median luma ~.57. Non-ink p5 ~.23 (no crushed blacks). Lit chroma C* p90 ~55. Day sky top ~#5e93d9, horizon 1.28x brighter.
  - Golden: peach horizon #ffd08a, violet-blue shadows (never brown), backlit sun.
- **Depth:**
  - DOF on about 1/3 of screen time (CU, MS, inserts), cInf 10-16 px at 1080, focus on the eyes. Establishing and wide shots stay sharp.
  - Fog = horizon colour, 25→420 m day, 20→360 m golden.
  - Bloom only on HDR emissives: threshold 1.0.
- **Camera:**
  - Hard cuts on big jumps. Everything else is a smootherstep glide of 18-40 f, peak ≤ 25 px/f at 720p.
  - Every hold pushes in 0.15-0.35 %/f, with 0.6 %/f on punch words.
  - Rolls of 4-5°.
  - No hand-held float. Impact shakes flip sign every frame and decay over 7 f.
- **Characters:**
  - About 3.5 head-heights tall, legs 1.4 HH.
  - Stick limbs about 0.055 of head width, ink-dot hands.
  - Bean head (h/w ~0.93, narrower chin, pointier crown).
  - No blush or eye highlights. Faces at brightness ~.93.
  - Walk bob 3-7 %, lean 1-7°, planted feet.
  - Blinks every 0.5-2.3 s, lasting 4 f.

#### Look-match loop (how the bridge look was reached; reuse for any "make it look like X" pass)
1. **Measure the reference first.** One analysis agent per topic (motion, depth, textures, characters, lighting, outlines, grade), each writing numbers, not adjectives, to `references/reports/<topic>.md`. Shared brief: `compare/CONTEXT.md`. Reports are the source of truth for every agent after.
2. **Sandboxes, one owner per file.** Copy the project folder to `src/videos/<name>_{cam,world,mat,char,post}` with entries `src/sandboxes/<n>/index.tsx` (same `index.tsx` as main, only the import path changed). Ownership used for the bridge:
   - cam: story.ts (camera keys, cuts, kicks, DOF table, foreground props)
   - world: world.ts, lights.ts, shade.ts, grade.ts (sun, sky, fog, river, colour, grade)
   - mat: paint.ts, build.ts (painted textures, buildings, props)
   - char: toon.ts, cast.ts, cardshade.ts (character drawing, posing, card lighting, fx cards)
   - post: ink.ts, Bridge.tsx, lensblur.ts (outline pass, composer, lens blur, bloom)
   Agents only edit their own files in their own sandbox and render stills with `BRIDGE_ENTRY=src/sandboxes/<n>/index.tsx node scripts/bridge-stills.mjs out/<name>/<n>/x_ <frames> 0.5`.
3. **Merge** with `python scripts/bridge_merge.py [cam,world,mat,char,post]` (backs main up to `backup/bridge_<time>/`, copies owned files only). Then `npx tsc --noEmit` (filter to the project folder), then **re-sync every sandbox from main** (`cp -f src/videos/<name>/* src/videos/<name>_<n>/`) before the next round.
4. **Verify** with a fresh Opus max agent: side-by-side sheets (`python scripts/sbs_sheet.py out.jpg --ours a b --ref r1 r2`), score each area out of 10 (colour day / golden, lighting, ink, textures, characters, depth, composition) plus a numbered fix list with frame numbers. Map each fix to the file owner and resume that owner's agent with SendMessage (keeps its context). Bridge scores: round 1 5/3/4/5/4/7/4/6 → round 2 5/4/5/6/4/7/6/6 → round 3 see notes.
5. Contracts between owners live in exported constants (e.g. `NOINK` layer from ink.ts, `dofAt`/`FOREGROUND` from story.ts, `LIGHTS`/`LOOK` from lights.ts). Changing a contract means telling every owner that reads it.

#### Gotchas
- Kenney nature-kit materials are teal: recolour them by material name in build.ts.
- Cameras end up inside houses: the sight-line culler in build.ts/world.ts removes anything blocking any camera ray.
- Ink in the same merged effect pass as DOF gets overwritten. Ink must be its own pass before the blur.
- Pixel-sized post parameters must scale with resolution: stills are at 0.5, the final at 1.333. R3F clamps dpr to ≥ 1, so `--scale 0.5` stills still render a 1080x1920 buffer.
- **Disk:** every Remotion bundle copies `public/` (~1.3 GB) into `the temp folder\remotion-webpack-bundle-*` and never deletes it. 60+ GB filled the system drive during the bridge passes and a render died with ENOSPC. Always render with `export TEMP='<big drive>/remotion-tmp' TMP='<big drive>/remotion-tmp'` (bridge-stills.mjs sets it itself) and ask the user before deleting old bundle folders in the shared the temp folder (auto mode blocks the sweep). <big drive>/remotion-tmp fills too (~500 folders / 110 GB after the 4 bridge rounds): when a project is finished and nothing is rendering, delete its `remotion-webpack-bundle-*` and `puppeteer_dev_chrome_profile-*` folders there.
- In JS strings write `"<big drive>/remotion-tmp"`, never `"<big drive>\remotion-tmp"` (`\r` becomes a carriage return).
- Remotion writes a silent audio track: mux with `-map 0:v:0 -map 1:a:0`.
- Sub-agents can't write report files in this harness: ask them for a ≤150-word final message and save it yourself to `out/<name>/<n>/REPORT.md`.
- Scratch `.ts` files inside `out/` break `tsc`: name them `.txt`.
- 2K renders run ~4 fps (≈10 min for 67 s). Stills at 0.5 take 3-8 s each after a ~40 s bundle.
- Film grain at 2.5 % made the 2K file 910 MB instead of ~250 MB and will turn to mush on YouTube; the reference has none. Keep it off.

#### Readability traps the verifier caught (check every new prop/shot for these)
- **A swing drawn as one rope that disappears behind the kid reads as a HANGING.** Always two ropes to a wide plank
  with the kid between them (`swingKid` in toon.ts), and a frame whose legs clear the arc (A-frame at each end).
- Props or flotsam closer than ~2 m to a lens become huge cut-off blobs at the frame edge. When a camera moves, re-check
  every prop near its new position (the river cameras moved into the floating hats).
- A foreground bush cut by the frame edge reads as a "green ball"; a foreground prop must be recognisable or gone.
- Flags: red + yellow star/diamond reads as Vietnam's. Use a period-correct flag (St George's cross for England 1831).
- Painted signs lit by a side sun go grey-blue and unreadable: give the sign face an unlit material.
- Golden rim light done as an offset outer copy turns every hat into a picture frame: inner rim only, head/torso only.
- Balcony/railing rails at chest height through characters: put the lens ~2.5 m up so rails cross legs, not torsos.
- Flat holds read as freezes in QA (frozen span ≥12 f): every hold needs a creeping push-in.

---

## Part 25: claude-animated-shorts: STYLE_BIBLE

*Source file: `github-skills/claude-animated-shorts/references/STYLE_BIBLE.md`*
*License: MIT © 2026 Mr omi (https://github.com/mromidev/claude-animated-shorts)*

### the reference channel style bible (study of latest 20 shorts, 2026-10-30)
Private study only. Videos: vids/ (720p, original EN audio), transcripts: tx/, per-video measurements: measure/summary.json,
30 fps contact sheets: measure/<video>_sheets/ (each sheet = 2 s, 60 frames).

#### Format
- Vertical 1080x1920, 30 fps, 31-78 s (median ~60 s), voice starts at frame 1-4 (no intro, no logo, no outro, no CTA).
- Voice: one male narrator, fast and steady: 3.5-4.1 words/s (median 3.7), almost no pauses (word gaps >0.25 s total <1 s per video).
- Loudness -14 LUFS integrated, LRA ~2.4 LU (heavily compressed). Music/SFX bed under voice only ~5-10 dB below speech.
- Captions: one word (sometimes 2-3) at a time, white bold sans, thin black outline, lower-middle, hard swaps on each word.
  (OUR RULE: no captions unless the user asks.)

#### Script formula (20/20 follow it)
1. **Hook = paradox stated as fact, sentence 1, no setup.** A person did something that sounds dumb/impossible with stakes,
   or "If you X, you'd Y", or "X is illegal, yet ...". ~10-16 words.
2. **Setting in 1-2 lines**, present tense, concrete details (time of day, a named everyman, numbers).
3. **Escalation, 3-6 beats**: others laugh / doubt / mock (short in-character dialogue lines), stakes climb.
   1-2 exaggeration jokes per video (claim vs reality, "so slow X, and X was ...").
4. **Mystery beat**: a question or "Wait, ...?" (~1 per video).
5. **Pivot word "You see,"** (14 of 20 videos) → the real mechanism. Often an everyday analogy
   ("Ever ...?", "think about the last time ...", "picture your body as ...").
6. **Ironic payoff** in the last 1-2 sentences, short, lands the twist. Video ends on the last word.
- Two modes: story mode (third person "he", named everyman, present tense) and "Imagine you're..." second person.
- Sentences ~13.5 words median, plain spoken English, contractions, no jargon unless explained in the next clause.

#### Picture
- 2D flat cartoon characters (simple outlined faces, thin black outline, flat colors) standing in **3D toon environments**.
- 3D environments: hand-painted textures, saturated colors, **thin black ink outlines on 3D geometry** (edges + creases),
  soft depth of field on backgrounds, warm key light + blue/purple shadows, light pools (window light) that also tint the characters.
- Characters receive scene light/shadow (they are lit, not pure emission), cast ground shadows.
- Color stats (per video median): lum mean 0.43-0.54, lum std 0.21-0.29, p2 0.03-0.11 (deep darks), p98 0.9-1.0,
  saturation 0.38-0.65 (very saturated). Lighting changes with story beats (noon -> sunset -> night-blue for the explanation).
- Every sentence is illustrated literally; props carry the joke (beers, frogs, milk cart).

#### Camera / editing (measured)
- **Hard cuts almost never**: 0-1 per video in 12/20 videos; most "cuts" detected are 4-frame flash effects.
- Camera holds ~80% of frames (moves < 0.5 px/frame); moves are **ease-out bursts**: peak speed at the first frame of the move,
  decaying over ~8-10 frames (720p px/frame e.g. 6, 26, 12, 14, 6, 5, 2, 1).
- Transitions = continuous camera moves: follow an object (bullet, oil stream, ball) from one subject to the next,
  whip pans with motion blur, fly-through (window/porthole), or a 6-8 frame crossfade dissolve when changing place.
- Slow push-ins during holds; low camera heights; frequent dutch tilts for drama/falls.

#### Effects
- Muzzle fire, glow/aura bursts, sparkles on impact, splash sprites, speed lines, dust puffs, music notes, stars,
  light shafts; all flat 2D cartoon sprites composited into the 3D scene.

---

## Part 26: claude-animated-shorts: sound cues

*Source file: `github-skills/claude-animated-shorts/templates/audio/cues.md`*
*License: MIT © 2026 Mr omi (https://github.com/mromidev/claude-animated-shorts)*

### The Bridge That Fell for a Song - soundtrack cue sheet

All sound is original: synthesized in numpy/scipy by `sfx_gen.py` / `instruments.py`, placed by `sfx.py` / `music.py`, mixed by `mix.py`.
Voice = `voice/voice.wav`, gain only (no EQ, no compression, no pitch).

#### Files
| file | content |
|---|---|
| `mix.wav` | final mix, 48 kHz, stereo, 24-bit, 3,240,000 samples = 67.500 s |
| `stem_voice.wav` / `stem_music.wav` / `stem_sfx.wav` | stems at mix gain (they sum to the mix before the master limiter) |

#### Master loudness (own BS.1770-4 meter)
- Integrated **-15.0 LUFS**, true peak **-1.2 dBTP**, LRA 2.6 LU, max momentary -9.0 LUFS, max short-term -12.5 LUFS
- Stems: voice -15.4 LUFS, music -25.8 LUFS, sfx -29.1 LUFS (voice gain +1.20 dB, same gain on every stem)
- Master limiter (4x oversampled look-ahead, ceiling -1.2 dBTP): max gain reduction 1.45 dB, active (>0.1 dB) on 3.53 % of samples, >0.5 dB on 0.63 %

ffmpeg ebur128 cross-check:
```
Summary:
  Integrated loudness:
    I:         -15.0 LUFS
    Threshold: -25.0 LUFS
  Loudness range:
    LRA:         2.6 LU
    Threshold: -35.0 LUFS
    LRA low:   -16.2 LUFS
    LRA high:  -13.6 LUFS
  True peak:
    Peak:       -1.2 dBFS
```

#### Voice on top: per-section loudness (LUFS, integrated per stem, at mix gain)
bed = music + sfx. margin = voice - bed (integrated over the section). speech median / p10 = median and 10th percentile of the 400 ms momentary margin (voice - bed) over windows centred on spoken words.

| section (shots) | time s | voice | music | sfx | bed | margin LU | speech median LU | speech p10 LU |
|---|---|---|---|---|---|---|---|---|
| hook (1) | 0.00-4.33 | -15.4 | -25.2 | -28.7 | -23.6 | 8.2 | 8.4 | 0.7 |
| town (2) | 4.33-9.43 | -15.5 | -25.7 | -29.6 | -24.2 | 8.7 | 9.6 | 2.5 |
| march (3) | 9.43-14.80 | -15.8 | -25.9 | -31.2 | -24.8 | 9.0 | 7.5 | 2.4 |
| bounce (4-5) | 14.80-21.43 | -15.4 | -25.6 | -32.0 | -24.7 | 9.2 | 8.7 | 4.6 |
| whistle (6) | 21.43-27.43 | -16.0 | -25.5 | -30.7 | -24.3 | 8.4 | 9.0 | 2.6 |
| groan (7) | 27.43-32.90 | -14.0 | -24.6 | -27.2 | -22.7 | 8.7 | 9.9 | 2.3 |
| snap+fall (8) | 32.90-37.80 | -15.1 | -29.0 | -24.3 | -24.2 | 9.1 | 9.0 | 2.6 |
| water (9-10) | 37.80-43.43 | -15.6 | -59.7 | -33.7 | -33.7 | 18.1 | 17.2 | 12.1 |
| sway (11) | 43.43-47.03 | -15.3 | -27.5 | -35.8 | -26.9 | 11.6 | 11.1 | 7.4 |
| swing (12) | 47.03-54.00 | -15.7 | -27.3 | -36.1 | -26.7 | 11.0 | 10.5 | 5.1 |
| march2 (13) | 54.00-57.83 | -15.2 | -25.7 | -31.8 | -24.8 | 9.6 | 9.8 | 5.9 |
| rule (14) | 57.83-62.10 | -14.3 | -26.5 | -28.7 | -25.0 | 10.7 | 10.3 | 1.1 |
| tourists (15) | 62.10-67.50 | -15.4 | -26.3 | -26.8 | -23.6 | 8.2 | 7.5 | 1.0 |

#### Music map (original march, Bb major, 120 bpm: quarter note = footfall)
Music target per section, LU under the voice (after a -3 dB speech duck keyed from words.json): hook -9.5, town -10.5, march -10.0, bounce -10.0, whistle -9.5, tension -10.0, sway -12.0, swing -11.5, march2 -10.5, rule -11.5, tourists -11.0. Applied section gains (dB): hook -7.6, town -3.2, march -6.8, bounce -7.1, whistle -6.0, tension -6.2, sway -7.2, swing -6.5, march2 -4.9, rule -3.4, tourists -7.2, dropout -6.2.

Rides (music only, dB): 3.65-4.30 s -3.0, 26.95-27.36 s -2.0, 32.20-32.77 s -4.0, 61.25-61.98 s -3.0 - so quiet sentence-final words stay on top and the band blooms in the gaps after them. The hook's last two footfalls (3.5, 4.0) are also 3 dB lower in the SFX for '...walking across it.'

| time s | frame | music |
|---|---|---|
| 0.00 | 0 | hook: theme A1-A2 tutti, 7 whistlers, tuba/after-beats/snare; snare fill 3.0-4.3 under 'across it.' |
| 4.33 | 130 | Bb button + light clash exactly on the white flash (frame 130), then the band is gone |
| 5.00 | 150 | story: theme A1-A2 light (glock + fife, tuba on 1/3, horns on 2/4, light snare) |
| 9.00 | 270 | full band: theme A3-A8 (cymbal), boots are the bass drum |
| 15.00 | 450 | tuba switches to bouncing octaves as the bridge starts bouncing |
| 21.00 | 630 | vamp bar, no melody: room for 'Somebody starts whistling' |
| 22.25 | 668 | solo whistler: 3-note pickup D-Eb-F into theme A on 23.0 (in Bb, on the beat) |
| 23.75 | 712 | the column joins the whistling (8 more whistlers by 24.75) |
| 29.22 | 877 | whistlers falter one by one (pitch droops, 29.2-29.7): faces turn nervous |
| 29.50 | 885 | tension: F7 pedal, tuba eighths, snare drive |
| 31.00 | 930 | chromatic climb F7 - F#dim7 - Gm - G#dim7, glock ticking 16ths, snare roll crescendo |
| 33.00 | 990 | DEAD STOP on 'Then,' - music silent through the bolt, the drop and the two-feet-deep joke |
| 43.43 | 1303 | warm return: pad Bb - Eb/Bb - Bb - F7, soft low brass, vibes pendulum on each sway extreme (84 bpm) |
| 47.24 | 1417 | music-box waltz (116 bpm, 3/4): one bar per swing cycle, pizzicato oom-pah-pah |
| 48.79 | 1464 | pushes 48.79 / 50.34 / 51.89 / 53.44 = downbeats (tiny triangle ting), melody climbs each bar |
| 53.62 | 1609 | music-box run up 'higher and higher' into the march |
| 54.00 | 1620 | march returns soft and golden, 6 whistlers, theme A1-A2 |
| 58.85 | 1766 | snare roll pp-mf into the rule |
| 59.79 | 1794 | brass stab Bb + timpani on hammer blow 1 ('rule'), F on blow 2 ('Never'), Bb + cymbal on blow 3 ('step') |
| 62.00 | 1860 | relaxed tourist version: swung, laid-back vibes melody, walking pizzicato bass, brushes |
| 67.00 | 2010 | final Bb chord on 'tourists' (66.72-67.24), rings out, faded to silence at 67.5 |

#### SFX events
Level convention: every EVENT has a naive level (LU vs the voice stem, as the event's max momentary loudness); applied = naive - 6 dB (standard mix rule) + distance/intensity offsets. BEDS are integrated loudness, not reduced. 'mix LUFS' = the event's max momentary loudness in the final mix (voice stem = -15.4 LUFS integrated). Column sounds also get the camera-distance low-pass and more valley reverb.

| # | time s | frame | cue | what | naive LU | applied LU | mix LUFS | pan |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.000 | 0.0 | amb_day (bed, integrated) | daytime valley air: breeze, river below, sparrows, tower flags (shots 1-8) | -30 | -30.0 | -45.4 | +0.00 |
| 2 | 0.000 | 0.0 | chain_groan_hook | chains groaning under the bouncing column (hook) | -10 | -16.0 | -31.4 | -0.30 |
| 3 | 0.000 | 0.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.34) | -10 | -22.6 | -38.0 | +0.00 |
| 4 | 0.000 | 0.0 | stomp | 74 boots in step (shot 1, cam 15 m, stomp x1.41) | -8 | -20.0 | -35.4 | +0.00 |
| 5 | 0.500 | 15.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.35) | -10 | -22.5 | -37.9 | +0.00 |
| 6 | 0.500 | 15.0 | stomp | 74 boots in step (shot 1, cam 15 m, stomp x1.42) | -8 | -19.9 | -35.3 | +0.00 |
| 7 | 1.000 | 30.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.37) | -10 | -22.4 | -37.8 | +0.00 |
| 8 | 1.000 | 30.0 | stomp | 74 boots in step (shot 1, cam 15 m, stomp x1.43) | -8 | -19.8 | -35.2 | +0.00 |
| 9 | 1.500 | 45.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.39) | -10 | -22.3 | -37.7 | +0.00 |
| 10 | 1.500 | 45.0 | stomp | 74 boots in step (shot 1, cam 15 m, stomp x1.45) | -8 | -19.7 | -35.2 | +0.00 |
| 11 | 1.600 | 48.0 | whoosh_cam | camera push-in to the boots | -12 | -18.0 | -33.4 | +0.00 |
| 12 | 2.000 | 60.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.41) | -10 | -19.2 | -34.5 | +0.00 |
| 13 | 2.000 | 60.0 | stomp | 74 boots in step (shot 1, cam 7 m, stomp x1.46) | -8 | -14.7 | -30.1 | +0.00 |
| 14 | 2.500 | 75.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.42) | -10 | -19.0 | -34.4 | +0.00 |
| 15 | 2.500 | 75.0 | stomp | 74 boots in step (shot 1, cam 7 m, stomp x1.47) | -8 | -14.6 | -30.0 | +0.00 |
| 16 | 2.933 | 88.0 | whoosh_cam | camera push-in, boot level | -12 | -18.0 | -33.4 | +0.00 |
| 17 | 3.000 | 90.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.44) | -10 | -17.9 | -33.3 | +0.00 |
| 18 | 3.000 | 90.0 | stomp | 74 boots in step (shot 1, cam 5 m, stomp x1.49) | -8 | -12.8 | -28.2 | +0.00 |
| 19 | 3.500 | 105.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.46) | -10 | -19.0 | -34.4 | +0.00 |
| 20 | 3.500 | 105.0 | stomp | 74 boots in step (shot 1, cam 4 m, stomp x1.50) | -8 | -14.7 | -30.1 | +0.00 |
| 21 | 4.000 | 120.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.49) | -10 | -18.9 | -34.2 | +0.00 |
| 22 | 4.000 | 120.0 | stomp | 74 boots in step (shot 1, cam 4 m, stomp x1.50) | -8 | -14.7 | -30.1 | +0.00 |
| 23 | 4.333 | 130.0 | crowd_murmur | townsfolk on both banks: murmur of ~22 voices, a few early hurrahs (shot 2) | -10 | -16.0 | -31.5 | +0.00 |
| 24 | 4.333 | 130.0 | flash_whoosh | reverse swell into the white flash (frame 130) + soft low whoomp | -5 | -11.0 | -26.4 | +0.00 |
| 25 | 4.500 | 135.0 | stomp | 74 boots in step (shot 2, cam 80 m, stomp x1.00) | -8 | -27.0 | -42.6 | +0.00 |
| 26 | 5.000 | 150.0 | stomp | 74 boots in step (shot 2, cam 80 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 27 | 5.500 | 165.0 | stomp | 74 boots in step (shot 2, cam 80 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 28 | 6.000 | 180.0 | stomp | 74 boots in step (shot 2, cam 80 m, stomp x1.00) | -8 | -27.0 | -42.6 | +0.00 |
| 29 | 6.500 | 195.0 | stomp | 74 boots in step (shot 2, cam 67 m, stomp x1.00) | -8 | -27.0 | -42.6 | +0.00 |
| 30 | 7.000 | 210.0 | stomp | 74 boots in step (shot 2, cam 66 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 31 | 7.500 | 225.0 | stomp | 74 boots in step (shot 2, cam 66 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 32 | 7.600 | 228.0 | crowd_cheer | townsfolk cheer on 'pride of the whole town': hurrahs, kids, applause swell | -6 | -12.0 | -27.5 | +0.00 |
| 33 | 8.000 | 240.0 | stomp | 74 boots in step (shot 2, cam 66 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 34 | 8.500 | 255.0 | stomp | 74 boots in step (shot 2, cam 51 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 35 | 9.000 | 270.0 | stomp | 74 boots in step (shot 2, cam 51 m, stomp x1.00) | -8 | -27.0 | -42.5 | +0.00 |
| 36 | 9.433 | 283.0 | whoosh_cam | camera wide -> low front of the column | -11 | -17.0 | -32.4 | +0.00 |
| 37 | 9.500 | 285.0 | stomp | 74 boots in step (shot 3, cam 20 m, stomp x1.00) | -8 | -24.5 | -39.9 | +0.00 |
| 38 | 10.000 | 300.0 | stomp | 74 boots in step (shot 3, cam 6 m, stomp x1.00) | -8 | -17.7 | -33.1 | +0.00 |
| 39 | 10.500 | 315.0 | stomp | 74 boots in step (shot 3, cam 6 m, stomp x1.00) | -8 | -17.7 | -33.1 | +0.00 |
| 40 | 11.000 | 330.0 | stomp | 74 boots in step (shot 3, cam 6 m, stomp x1.00) | -8 | -17.7 | -33.1 | +0.00 |
| 41 | 11.500 | 345.0 | stomp | 74 boots in step (shot 3, cam 6 m, stomp x1.00) | -8 | -17.7 | -33.1 | +0.00 |
| 42 | 12.000 | 360.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 43 | 12.500 | 375.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 44 | 13.000 | 390.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 45 | 13.500 | 405.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 46 | 14.000 | 420.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 47 | 14.500 | 435.0 | stomp | 74 boots in step (shot 3, cam 4 m, stomp x1.00) | -8 | -14.1 | -29.5 | +0.00 |
| 48 | 14.800 | 444.0 | whoosh_cam | camera cut to the side view | -11 | -17.0 | -32.4 | +0.00 |
| 49 | 15.000 | 450.0 | stomp | 74 boots in step (shot 4, cam 11 m, stomp x1.00) | -8 | -20.7 | -36.1 | +0.00 |
| 50 | 15.500 | 465.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.02) | -10 | -29.7 | -45.1 | +0.00 |
| 51 | 15.500 | 465.0 | stomp | 74 boots in step (shot 4, cam 12 m, stomp x1.00) | -8 | -21.3 | -36.7 | +0.00 |
| 52 | 16.000 | 480.0 | bounce_first | first big flex 'boing' + long plank groan - the bridge starts bouncing (faces react 16.17) | -10 | -20.0 | -35.4 | +0.00 |
| 53 | 16.000 | 480.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.03) | -10 | -28.2 | -43.6 | +0.00 |
| 54 | 16.000 | 480.0 | stomp | 74 boots in step (shot 4, cam 12 m, stomp x1.00) | -8 | -21.3 | -36.7 | +0.00 |
| 55 | 16.500 | 495.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.04) | -10 | -27.3 | -42.6 | +0.00 |
| 56 | 16.500 | 495.0 | stomp | 74 boots in step (shot 4, cam 12 m, stomp x1.00) | -8 | -21.3 | -36.7 | +0.00 |
| 57 | 17.000 | 510.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.05) | -10 | -25.2 | -40.5 | +0.00 |
| 58 | 17.000 | 510.0 | stomp | 74 boots in step (shot 4, cam 8 m, stomp x1.00) | -8 | -18.9 | -34.4 | +0.00 |
| 59 | 17.500 | 525.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.06) | -10 | -24.6 | -40.0 | +0.00 |
| 60 | 17.500 | 525.0 | stomp | 74 boots in step (shot 4, cam 8 m, stomp x1.00) | -8 | -18.9 | -34.4 | +0.00 |
| 61 | 17.800 | 534.0 | whoosh_cam | camera swing round to the faces | -11 | -17.0 | -32.4 | +0.00 |
| 62 | 18.000 | 540.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.07) | -10 | -22.7 | -38.1 | +0.00 |
| 63 | 18.000 | 540.0 | stomp | 74 boots in step (shot 5, cam 5 m, stomp x1.00) | -8 | -16.4 | -31.8 | +0.00 |
| 64 | 18.500 | 555.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.08) | -10 | -22.3 | -37.6 | +0.00 |
| 65 | 18.500 | 555.0 | stomp | 74 boots in step (shot 5, cam 5 m, stomp x1.00) | -8 | -16.2 | -31.6 | +0.00 |
| 66 | 19.000 | 570.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.09) | -10 | -22.0 | -37.4 | +0.00 |
| 67 | 19.000 | 570.0 | stomp | 74 boots in step (shot 5, cam 5 m, stomp x1.00) | -8 | -16.2 | -31.6 | +0.00 |
| 68 | 19.500 | 585.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.10) | -10 | -21.8 | -37.2 | +0.00 |
| 69 | 19.500 | 585.0 | stomp | 74 boots in step (shot 5, cam 5 m, stomp x1.00) | -8 | -16.2 | -31.6 | +0.00 |
| 70 | 20.000 | 600.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.11) | -10 | -20.7 | -36.0 | +0.00 |
| 71 | 20.000 | 600.0 | stomp | 74 boots in step (shot 5, cam 4 m, stomp x1.00) | -8 | -14.7 | -30.1 | +0.00 |
| 72 | 20.500 | 615.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.12) | -10 | -20.5 | -35.9 | +0.00 |
| 73 | 20.500 | 615.0 | stomp | 74 boots in step (shot 5, cam 4 m, stomp x1.00) | -8 | -14.7 | -30.1 | +0.00 |
| 74 | 21.000 | 630.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.12) | -10 | -20.3 | -35.7 | +0.00 |
| 75 | 21.000 | 630.0 | stomp | 74 boots in step (shot 5, cam 4 m, stomp x1.00) | -8 | -14.7 | -30.1 | +0.00 |
| 76 | 21.433 | 643.0 | whoosh_cam | camera push to the whistler's face | -11 | -17.0 | -32.4 | +0.00 |
| 77 | 21.500 | 645.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.13) | -10 | -19.8 | -35.2 | +0.00 |
| 78 | 21.500 | 645.0 | stomp | 74 boots in step (shot 6, cam 4 m, stomp x1.01) | -8 | -14.0 | -29.4 | +0.00 |
| 79 | 22.000 | 660.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.14) | -10 | -19.5 | -34.9 | +0.00 |
| 80 | 22.000 | 660.0 | stomp | 74 boots in step (shot 6, cam 3 m, stomp x1.04) | -8 | -13.7 | -29.1 | +0.00 |
| 81 | 22.500 | 675.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.15) | -10 | -19.3 | -34.7 | +0.00 |
| 82 | 22.500 | 675.0 | stomp | 74 boots in step (shot 6, cam 3 m, stomp x1.06) | -8 | -13.5 | -28.9 | +0.00 |
| 83 | 23.000 | 690.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.16) | -10 | -19.1 | -34.5 | +0.00 |
| 84 | 23.000 | 690.0 | stomp | 74 boots in step (shot 6, cam 3 m, stomp x1.09) | -8 | -13.2 | -28.6 | +0.00 |
| 85 | 23.500 | 705.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.18) | -10 | -19.0 | -34.4 | +0.00 |
| 86 | 23.500 | 705.0 | stomp | 74 boots in step (shot 6, cam 3 m, stomp x1.12) | -8 | -13.0 | -28.4 | +0.00 |
| 87 | 23.900 | 717.0 | whoosh_cam | camera crane up over the column | -11 | -17.0 | -32.4 | +0.00 |
| 88 | 24.000 | 720.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.19) | -10 | -21.8 | -37.2 | +0.00 |
| 89 | 24.000 | 720.0 | stomp | 74 boots in step (shot 6, cam 8 m, stomp x1.15) | -8 | -17.7 | -33.2 | +0.00 |
| 90 | 24.500 | 735.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.20) | -10 | -23.1 | -38.5 | +0.00 |
| 91 | 24.500 | 735.0 | stomp | 74 boots in step (shot 6, cam 12 m, stomp x1.18) | -8 | -20.0 | -35.4 | +0.00 |
| 92 | 25.000 | 750.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.21) | -10 | -23.0 | -38.4 | +0.00 |
| 93 | 25.000 | 750.0 | stomp | 74 boots in step (shot 6, cam 12 m, stomp x1.21) | -8 | -19.8 | -35.3 | +0.00 |
| 94 | 25.500 | 765.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.22) | -10 | -22.9 | -38.2 | +0.00 |
| 95 | 25.500 | 765.0 | stomp | 74 boots in step (shot 6, cam 12 m, stomp x1.24) | -8 | -19.6 | -35.0 | +0.00 |
| 96 | 26.000 | 780.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.23) | -10 | -20.8 | -36.2 | +0.00 |
| 97 | 26.000 | 780.0 | stomp | 74 boots in step (shot 6, cam 7 m, stomp x1.27) | -8 | -16.1 | -31.6 | +0.00 |
| 98 | 26.500 | 795.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.24) | -10 | -20.7 | -36.1 | +0.00 |
| 99 | 26.500 | 795.0 | stomp | 74 boots in step (shot 6, cam 7 m, stomp x1.30) | -8 | -16.0 | -31.4 | +0.00 |
| 100 | 27.000 | 810.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.25) | -10 | -20.6 | -35.9 | +0.00 |
| 101 | 27.000 | 810.0 | stomp | 74 boots in step (shot 6, cam 7 m, stomp x1.33) | -8 | -15.8 | -31.2 | +0.00 |
| 102 | 27.433 | 823.0 | whoosh_cam | camera low wide from behind | -11 | -17.0 | -32.4 | +0.00 |
| 103 | 27.500 | 825.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.26) | -10 | -21.4 | -36.7 | +0.00 |
| 104 | 27.500 | 825.0 | stomp | 74 boots in step (shot 7, cam 9 m, stomp x1.35) | -8 | -17.1 | -32.5 | +0.00 |
| 105 | 28.000 | 840.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.28) | -10 | -22.1 | -37.4 | +0.00 |
| 106 | 28.000 | 840.0 | stomp | 74 boots in step (shot 7, cam 11 m, stomp x1.37) | -8 | -18.5 | -33.9 | +0.00 |
| 107 | 28.500 | 855.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.30) | -10 | -21.9 | -37.3 | +0.00 |
| 108 | 28.500 | 855.0 | stomp | 74 boots in step (shot 7, cam 11 m, stomp x1.38) | -8 | -18.4 | -33.8 | +0.00 |
| 109 | 28.900 | 867.0 | chain_groan | suspension chains groaning, rising in pitch and strength with each footfall (28.9 -> snap) | -6 | -12.0 | -27.4 | -0.35 |
| 110 | 29.000 | 870.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.32) | -10 | -21.7 | -37.1 | +0.00 |
| 111 | 29.000 | 870.0 | stomp | 74 boots in step (shot 7, cam 11 m, stomp x1.39) | -8 | -18.3 | -33.7 | +0.00 |
| 112 | 29.500 | 885.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.34) | -10 | -20.0 | -35.4 | +0.00 |
| 113 | 29.500 | 885.0 | stomp | 74 boots in step (shot 7, cam 7 m, stomp x1.41) | -8 | -15.6 | -31.0 | +0.00 |
| 114 | 29.950 | 898.5 | chain_groan_swell | chains groan out loud right after the word 'groaning,' (swells on footfalls 30.0 + 30.5) | -4 | -10.0 | -25.4 | -0.35 |
| 115 | 30.000 | 900.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.35) | -10 | -19.9 | -35.3 | +0.00 |
| 116 | 30.000 | 900.0 | stomp | 74 boots in step (shot 7, cam 7 m, stomp x1.42) | -8 | -15.5 | -30.9 | +0.00 |
| 117 | 30.500 | 915.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.37) | -10 | -19.8 | -35.1 | +0.00 |
| 118 | 30.500 | 915.0 | stomp | 74 boots in step (shot 7, cam 7 m, stomp x1.43) | -8 | -15.4 | -30.8 | +0.00 |
| 119 | 31.000 | 930.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.39) | -10 | -17.7 | -33.1 | +0.00 |
| 120 | 31.000 | 930.0 | stomp | 74 boots in step (shot 7, cam 4 m, stomp x1.45) | -8 | -12.1 | -27.5 | +0.00 |
| 121 | 31.500 | 945.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.41) | -10 | -17.4 | -32.7 | +0.00 |
| 122 | 31.500 | 945.0 | stomp | 74 boots in step (shot 7, cam 4 m, stomp x1.46) | -8 | -11.7 | -27.1 | +0.00 |
| 123 | 32.000 | 960.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.42) | -10 | -17.3 | -32.6 | +0.00 |
| 124 | 32.000 | 960.0 | stomp | 74 boots in step (shot 7, cam 4 m, stomp x1.47) | -8 | -11.6 | -27.0 | +0.00 |
| 125 | 32.500 | 975.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.44) | -10 | -17.1 | -32.5 | +0.00 |
| 126 | 32.500 | 975.0 | stomp | 74 boots in step (shot 7, cam 4 m, stomp x1.49) | -8 | -11.5 | -26.9 | +0.00 |
| 127 | 32.900 | 987.0 | whoosh_cam | camera whip to the anchor bolt | -11 | -17.0 | -32.4 | +0.00 |
| 128 | 33.000 | 990.0 | bolt_strain | bolt jerks with the footfall: metal strain creak 1/4 (close-up) | -12 | -18.0 | -33.4 | -0.15 |
| 129 | 33.000 | 990.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.46) | -10 | -20.9 | -36.3 | +0.00 |
| 130 | 33.000 | 990.0 | stomp | 74 boots in step (shot 8, cam 12 m, stomp x1.50) | -8 | -17.9 | -33.4 | +0.00 |
| 131 | 33.500 | 1005.0 | bolt_strain | bolt jerks with the footfall: metal strain creak 2/4 (close-up) | -11 | -17.0 | -32.4 | -0.15 |
| 132 | 33.500 | 1005.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.49) | -10 | -22.6 | -38.0 | +0.00 |
| 133 | 33.500 | 1005.0 | stomp | 74 boots in step (shot 8, cam 19 m, stomp x1.50) | -8 | -20.9 | -36.4 | +0.00 |
| 134 | 34.000 | 1020.0 | bolt_strain | bolt jerks with the footfall: metal strain creak 3/4 (close-up) | -10 | -16.0 | -31.4 | -0.15 |
| 135 | 34.000 | 1020.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.52) | -10 | -22.4 | -37.8 | +0.00 |
| 136 | 34.000 | 1020.0 | stomp | 74 boots in step (shot 8, cam 19 m, stomp x1.50) | -8 | -20.9 | -36.4 | +0.00 |
| 137 | 34.310 | 1029.3 | bolt_tick | metal fatigue tick | -14 | -20.0 | -35.4 | -0.15 |
| 138 | 34.470 | 1034.1 | bolt_tick | metal fatigue tick | -14 | -20.0 | -35.4 | -0.15 |
| 139 | 34.500 | 1035.0 | bolt_strain | bolt jerks with the footfall: metal strain creak 4/4 (close-up) | -9 | -15.0 | -30.4 | -0.15 |
| 140 | 34.500 | 1035.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.54) | -10 | -22.3 | -37.7 | +0.00 |
| 141 | 34.500 | 1035.0 | stomp | 74 boots in step (shot 8, cam 19 m, stomp x1.50) | -8 | -20.9 | -36.4 | +0.00 |
| 142 | 34.570 | 1037.1 | bolt_tick | metal fatigue tick | -14 | -20.0 | -35.4 | -0.15 |
| 143 | 34.620 | 1038.6 | bolt_snap | BOLT SNAPS: crack + two halves ringing as they fly (Doppler drop) + release thunk + chain jolt | +0 | -6.0 | -21.4 | -0.20 |
| 144 | 34.620 | 1038.6 | chain_whip | snapped backstay whips up: swish + rattle along the chain + clank as it flops | -4 | -10.0 | -25.4 | -0.40 |
| 145 | 34.870 | 1046.1 | column_halt | column stops dead: boots scuff and shuffle | -16 | -22.0 | -37.5 | +0.00 |
| 146 | 35.400 | 1062.0 | whoosh_cam | camera crane out over the bridge | -11 | -17.0 | -32.4 | +0.00 |
| 147 | 35.550 | 1066.5 | bolt_land | bolt half lands on the bank: tink, tink-tink | -16 | -22.0 | -37.4 | -0.50 |
| 148 | 35.670 | 1070.1 | bolt_land | bolt half lands on the bank: tink, tink-tink | -16 | -22.0 | -37.4 | +0.10 |
| 149 | 35.800 | 1074.0 | timber_tear | near half tears loose: huge timber creak + splintering that peaks as it lets go (DROP0 36.35) | -6 | -12.0 | -27.4 | +0.10 |
| 150 | 36.950 | 1108.5 | amb_water (bed, integrated) | river right around the soldiers sitting in it: flow, babble, lapping, sloshes, drips (shots 9-10) | -19 | -19.0 | -34.4 | +0.00 |
| 151 | 36.950 | 1108.5 | fall_air | air rush of the falling deck (accelerating DROP0 36.35 -> DROP1 36.95) | -8 | -14.0 | -29.4 | +0.00 |
| 152 | 36.950 | 1108.5 | splash_big | BIG SPLASH: thump, slap, water body, bubble cloud, spray raining back (6 sources along the deck) | -2 | -8.0 | -23.4 | +0.00 |
| 153 | 36.950 | 1108.5 | wood_crack | deck slams the water: splintering crack + timber boom | -4 | -10.0 | -25.4 | +0.00 |
| 154 | 36.970 | 1109.1 | oofs | 74 men landing in two feet of water: a dozen 'oof' / 'ugh' / 'oh' / 'ow' | -4 | -10.0 | -25.4 | +0.00 |
| 155 | 37.050 | 1111.5 | debris | planks and kit clattering into the shallows | -12 | -18.0 | -33.4 | +0.00 |
| 156 | 40.420 | 1212.6 | groans | hurt soldiers sitting in the shallows: 'ugh' / 'ow' groans | -12 | -18.0 | -33.7 | +0.00 |
| 157 | 41.950 | 1258.5 | groans | another groan from the river | -18 | -24.0 | -39.8 | +0.00 |
| 158 | 42.700 | 1281.0 | groans | another groan from the river | -18 | -24.0 | -39.7 | +0.00 |
| 159 | 43.300 | 1299.0 | amb_golden (bed, integrated) | golden-hour calm: soft breeze, blackbird phrases, faint crickets, distant river (shots 11-13) | -29 | -29.0 | -44.4 | +0.00 |
| 160 | 43.433 | 1303.0 | whoosh_xfade | crossfade to golden light | -12 | -18.0 | -33.4 | +0.00 |
| 161 | 43.757 | 1312.7 | sway_creak | the bridge sways by itself (0.7 Hz): long soft creak at each extreme | -12 | -18.0 | -34.8 | -0.20 |
| 162 | 44.471 | 1334.1 | sway_creak | the bridge sways by itself (0.7 Hz): long soft creak at each extreme | -12 | -18.0 | -34.8 | +0.20 |
| 163 | 45.186 | 1355.6 | sway_creak | the bridge sways by itself (0.7 Hz): long soft creak at each extreme | -12 | -18.0 | -34.8 | -0.20 |
| 164 | 45.900 | 1377.0 | sway_creak | the bridge sways by itself (0.7 Hz): long soft creak at each extreme | -12 | -18.0 | -34.8 | +0.20 |
| 165 | 46.614 | 1398.4 | sway_creak | the bridge sways by itself (0.7 Hz): long soft creak at each extreme | -12 | -18.0 | -34.8 | -0.20 |
| 166 | 47.033 | 1411.0 | whoosh_xfade | crossfade to the park | -12 | -18.0 | -33.4 | +0.00 |
| 167 | 47.628 | 1428.8 | swing_squeak | swing hanger squeak (forward, arc 6 deg) | -12 | -25.4 | -40.7 | +0.15 |
| 168 | 48.403 | 1452.1 | swing_squeak | swing hanger squeak (back, arc 6 deg) | -12 | -25.4 | -40.7 | +0.15 |
| 169 | 48.790 | 1463.7 | swing_push | push 1/4: hands on the back + chain jingle | -14 | -20.0 | -35.4 | +0.10 |
| 170 | 49.178 | 1475.3 | swing_squeak | swing hanger squeak (forward, arc 17 deg) | -12 | -21.7 | -37.1 | +0.15 |
| 171 | 49.953 | 1498.6 | swing_squeak | swing hanger squeak (back, arc 17 deg) | -12 | -21.7 | -37.1 | +0.15 |
| 172 | 50.340 | 1510.2 | swing_push | push 2/4: hands on the back + chain jingle | -14 | -20.0 | -35.4 | +0.10 |
| 173 | 50.727 | 1521.8 | swing_squeak | swing hanger squeak (forward, arc 28 deg) | -12 | -20.0 | -35.4 | +0.15 |
| 174 | 51.503 | 1545.1 | swing_squeak | swing hanger squeak (back, arc 28 deg) | -12 | -20.0 | -35.4 | +0.15 |
| 175 | 51.890 | 1556.7 | swing_push | push 3/4: hands on the back + chain jingle | -14 | -20.0 | -35.4 | +0.10 |
| 176 | 52.278 | 1568.3 | swing_squeak | swing hanger squeak (forward, arc 39 deg) | -12 | -18.9 | -34.2 | +0.15 |
| 177 | 53.053 | 1591.6 | swing_squeak | swing hanger squeak (back, arc 39 deg) | -12 | -18.9 | -34.2 | +0.15 |
| 178 | 53.440 | 1603.2 | swing_push | push 4/4: hands on the back + chain jingle | -14 | -20.0 | -35.4 | +0.10 |
| 179 | 53.828 | 1614.8 | swing_squeak | swing hanger squeak (forward, arc 50 deg) | -12 | -18.0 | -33.4 | +0.15 |
| 180 | 54.000 | 1620.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.16) | -10 | -22.6 | -38.0 | +0.00 |
| 181 | 54.000 | 1620.0 | stomp | 74 boots in step (shot 13, cam 9 m, stomp x1.09) | -8 | -19.0 | -34.4 | +0.00 |
| 182 | 54.000 | 1620.0 | whoosh_xfade | crossfade back to the bridge | -12 | -18.0 | -33.4 | +0.00 |
| 183 | 54.500 | 1635.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.18) | -10 | -22.4 | -37.8 | +0.00 |
| 184 | 54.500 | 1635.0 | stomp | 74 boots in step (shot 13, cam 9 m, stomp x1.12) | -8 | -18.7 | -34.2 | +0.00 |
| 185 | 55.000 | 1650.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.19) | -10 | -22.3 | -37.6 | +0.00 |
| 186 | 55.000 | 1650.0 | stomp | 74 boots in step (shot 13, cam 9 m, stomp x1.15) | -8 | -18.5 | -33.9 | +0.00 |
| 187 | 55.500 | 1665.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.20) | -10 | -22.1 | -37.5 | +0.00 |
| 188 | 55.500 | 1665.0 | stomp | 74 boots in step (shot 13, cam 9 m, stomp x1.18) | -8 | -18.3 | -33.7 | +0.00 |
| 189 | 56.000 | 1680.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.21) | -10 | -22.0 | -37.4 | +0.00 |
| 190 | 56.000 | 1680.0 | stomp | 74 boots in step (shot 13, cam 9 m, stomp x1.21) | -8 | -18.1 | -33.5 | +0.00 |
| 191 | 56.167 | 1685.0 | whoosh_cam | camera drift in (golden march) | -11 | -17.0 | -32.4 | +0.00 |
| 192 | 56.500 | 1695.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.22) | -10 | -20.9 | -36.3 | +0.00 |
| 193 | 56.500 | 1695.0 | stomp | 74 boots in step (shot 13, cam 7 m, stomp x1.24) | -8 | -16.3 | -31.7 | +0.00 |
| 194 | 57.000 | 1710.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.23) | -10 | -20.8 | -36.1 | +0.00 |
| 195 | 57.000 | 1710.0 | stomp | 74 boots in step (shot 13, cam 7 m, stomp x1.27) | -8 | -16.1 | -31.5 | +0.00 |
| 196 | 57.500 | 1725.0 | deck_flex | deck flex whump + plank creak + hangers (bounce amp 0.24) | -10 | -20.6 | -36.0 | +0.00 |
| 197 | 57.500 | 1725.0 | stomp | 74 boots in step (shot 13, cam 7 m, stomp x1.30) | -8 | -15.9 | -31.3 | +0.00 |
| 198 | 57.700 | 1731.0 | amb_bank (bed, integrated) | river bank: river close by, breeze, sparrows (shot 14) | -26 | -26.0 | -41.4 | +0.00 |
| 199 | 57.833 | 1735.0 | whoosh_xfade | crossfade to the bank | -12 | -18.0 | -33.4 | +0.00 |
| 200 | 59.000 | 1770.0 | whoosh_cam | camera move to the sign | -11 | -17.0 | -32.4 | +0.00 |
| 201 | 59.700 | 1791.0 | hammer_swish | hammer swing | -20 | -26.0 | -41.4 | +0.30 |
| 202 | 59.790 | 1793.7 | hammer | hammer blow 1/3 nailing the sign: steel 'tink' + board 'thock' + post | -5 | -11.0 | -26.4 | +0.30 |
| 203 | 60.240 | 1807.2 | hammer_swish | hammer swing | -20 | -26.0 | -41.4 | +0.30 |
| 204 | 60.330 | 1809.9 | hammer | hammer blow 2/3 nailing the sign: steel 'tink' + board 'thock' + post | -5 | -11.0 | -26.4 | +0.30 |
| 205 | 61.600 | 1848.0 | hammer_swish | hammer swing | -20 | -26.0 | -41.4 | +0.30 |
| 206 | 61.690 | 1850.7 | hammer | hammer blow 3/3 nailing the sign: steel 'tink' + board 'thock' + post | -4 | -10.0 | -25.4 | +0.30 |
| 207 | 61.950 | 1858.5 | amb_town (bed, integrated) | town day air on the rebuilt bridge: breeze, sparrows, flags, river (shot 15) | -29 | -29.0 | -44.4 | +0.00 |
| 208 | 62.000 | 1860.0 | town_murmur | townsfolk chatting on the banks (shot 15) | -11 | -17.0 | -32.6 | +0.00 |
| 209 | 62.021 | 1860.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -37.8 | +0.07 |
| 210 | 62.022 | 1860.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -38.0 | +0.01 |
| 211 | 62.037 | 1861.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.6 | -40.3 | +0.01 |
| 212 | 62.049 | 1861.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.9 | -39.4 | +0.32 |
| 213 | 62.098 | 1862.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.8 | -40.5 | +0.06 |
| 214 | 62.100 | 1863.0 | whoosh_xfade | crossfade to the rebuilt bridge | -12 | -18.0 | -33.4 | +0.00 |
| 215 | 62.237 | 1867.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.9 | -39.7 | +0.03 |
| 216 | 62.263 | 1867.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.6 | -39.2 | +0.15 |
| 217 | 62.317 | 1869.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.4 | -40.0 | +0.08 |
| 218 | 62.380 | 1871.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.6 | +0.08 |
| 219 | 62.425 | 1872.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.7 | -38.4 | +0.04 |
| 220 | 62.485 | 1874.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.2 | +0.15 |
| 221 | 62.574 | 1877.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.2 | -38.7 | +0.05 |
| 222 | 62.657 | 1879.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.7 | -38.3 | +0.29 |
| 223 | 62.667 | 1880.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.6 | -0.00 |
| 224 | 62.684 | 1880.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.8 | -39.3 | +0.19 |
| 225 | 62.689 | 1880.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.9 | -40.5 | +0.21 |
| 226 | 62.691 | 1880.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.6 | +0.17 |
| 227 | 62.714 | 1881.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.5 | -38.1 | -0.02 |
| 228 | 62.751 | 1882.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.0 | -39.6 | +0.33 |
| 229 | 62.754 | 1882.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.4 | -37.9 | +0.07 |
| 230 | 62.769 | 1883.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.9 | -39.4 | +0.29 |
| 231 | 62.793 | 1883.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.4 | -40.2 | +0.01 |
| 232 | 62.825 | 1884.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.7 | +0.17 |
| 233 | 62.837 | 1885.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -37.9 | +0.09 |
| 234 | 62.857 | 1885.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.2 | +0.13 |
| 235 | 62.857 | 1885.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -38.9 | +0.06 |
| 236 | 62.941 | 1888.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.3 | +0.01 |
| 237 | 63.004 | 1890.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.8 | -38.5 | +0.08 |
| 238 | 63.028 | 1890.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.5 | -39.0 | +0.19 |
| 239 | 63.234 | 1897.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.8 | -39.5 | +0.01 |
| 240 | 63.246 | 1897.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.8 | -38.4 | +0.03 |
| 241 | 63.247 | 1897.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.6 | +0.15 |
| 242 | 63.327 | 1899.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.5 | -38.0 | +0.04 |
| 243 | 63.335 | 1900.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.9 | +0.16 |
| 244 | 63.335 | 1900.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.6 | +0.05 |
| 245 | 63.421 | 1902.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -25.0 | -40.6 | -0.00 |
| 246 | 63.431 | 1902.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.3 | +0.09 |
| 247 | 63.446 | 1903.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.8 | -39.4 | +0.22 |
| 248 | 63.453 | 1903.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.8 | -38.3 | +0.35 |
| 249 | 63.457 | 1903.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.5 | -40.0 | +0.18 |
| 250 | 63.488 | 1904.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.8 | +0.08 |
| 251 | 63.500 | 1905.0 | whoosh_cam | camera move along the tourists | -11 | -17.0 | -32.4 | +0.00 |
| 252 | 63.616 | 1908.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.6 | -40.2 | -0.07 |
| 253 | 63.629 | 1908.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.1 | -0.01 |
| 254 | 63.634 | 1909.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.6 | +0.07 |
| 255 | 63.639 | 1909.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.4 | -37.8 | -0.04 |
| 256 | 63.684 | 1910.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -37.8 | -0.22 |
| 257 | 63.688 | 1910.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.1 | -39.7 | -0.19 |
| 258 | 63.692 | 1910.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.6 | -40.1 | -0.10 |
| 259 | 63.697 | 1910.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.2 | +0.02 |
| 260 | 63.774 | 1913.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.2 | -39.9 | -0.13 |
| 261 | 63.860 | 1915.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.7 | -0.18 |
| 262 | 64.009 | 1920.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.0 | -39.5 | -0.05 |
| 263 | 64.096 | 1922.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.0 | -37.7 | -0.10 |
| 264 | 64.100 | 1923.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.9 | -40.5 | -0.10 |
| 265 | 64.155 | 1924.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.8 | -38.3 | +0.06 |
| 266 | 64.175 | 1925.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.9 | -38.6 | -0.16 |
| 267 | 64.203 | 1926.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.5 | -40.2 | +0.05 |
| 268 | 64.221 | 1926.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -21.8 | -37.3 | -0.35 |
| 269 | 64.224 | 1926.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -38.9 | -0.18 |
| 270 | 64.229 | 1926.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.8 | -0.13 |
| 271 | 64.256 | 1927.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.6 | -40.4 | -0.11 |
| 272 | 64.301 | 1929.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -20.9 | -36.3 | -0.33 |
| 273 | 64.376 | 1931.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.7 | -38.3 | -0.10 |
| 274 | 64.380 | 1931.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.0 | -0.11 |
| 275 | 64.407 | 1932.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.7 | -0.09 |
| 276 | 64.430 | 1932.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.5 | -39.1 | -0.12 |
| 277 | 64.482 | 1934.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -38.9 | -0.15 |
| 278 | 64.499 | 1935.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.7 | -38.2 | +0.03 |
| 279 | 64.539 | 1936.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -38.8 | -0.21 |
| 280 | 64.569 | 1937.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.9 | -38.5 | +0.02 |
| 281 | 64.574 | 1937.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.1 | -37.7 | -0.05 |
| 282 | 64.621 | 1938.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -20.9 | -36.3 | -0.10 |
| 283 | 64.654 | 1939.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.7 | -40.3 | -0.24 |
| 284 | 64.756 | 1942.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.2 | -39.7 | -0.14 |
| 285 | 64.771 | 1943.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.7 | -0.05 |
| 286 | 64.778 | 1943.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.4 | -0.19 |
| 287 | 64.856 | 1945.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -21.7 | -37.2 | +0.07 |
| 288 | 64.857 | 1945.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.0 | -39.8 | -0.10 |
| 289 | 64.929 | 1947.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -37.9 | -0.16 |
| 290 | 64.954 | 1948.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.1 | -37.6 | -0.38 |
| 291 | 64.961 | 1948.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.1 | -37.7 | +0.05 |
| 292 | 64.991 | 1949.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.5 | -39.1 | -0.20 |
| 293 | 65.068 | 1952.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.9 | -38.6 | -0.11 |
| 294 | 65.131 | 1953.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.5 | -0.13 |
| 295 | 65.135 | 1954.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.6 | -39.2 | -0.10 |
| 296 | 65.265 | 1957.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.5 | -40.2 | -0.12 |
| 297 | 65.343 | 1960.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.1 | -39.6 | -0.10 |
| 298 | 65.364 | 1960.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.6 | +0.03 |
| 299 | 65.390 | 1961.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.4 | -39.9 | -0.22 |
| 300 | 65.400 | 1962.0 | whoosh_cam | camera crane out, ending | -11 | -17.0 | -32.4 | +0.00 |
| 301 | 65.441 | 1963.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.5 | -40.1 | +0.19 |
| 302 | 65.479 | 1964.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.7 | -40.2 | +0.30 |
| 303 | 65.519 | 1965.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.8 | -40.3 | +0.41 |
| 304 | 65.532 | 1966.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.0 | +0.34 |
| 305 | 65.533 | 1966.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.6 | -40.2 | +0.38 |
| 306 | 65.558 | 1966.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.0 | +0.56 |
| 307 | 65.573 | 1967.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.5 | -38.1 | +0.54 |
| 308 | 65.603 | 1968.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.5 | -39.0 | +0.59 |
| 309 | 65.618 | 1968.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -39.0 | +0.34 |
| 310 | 65.624 | 1968.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.1 | +0.35 |
| 311 | 65.627 | 1968.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.1 | +0.29 |
| 312 | 65.683 | 1970.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.2 | -38.9 | +0.34 |
| 313 | 65.688 | 1970.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.9 | -39.6 | +0.54 |
| 314 | 65.697 | 1970.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.2 | -39.8 | +0.40 |
| 315 | 65.718 | 1971.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -38.9 | +0.50 |
| 316 | 65.737 | 1972.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.4 | -38.2 | +0.34 |
| 317 | 65.756 | 1972.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.0 | -37.7 | +0.44 |
| 318 | 65.757 | 1972.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.0 | +0.58 |
| 319 | 65.894 | 1976.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.7 | -40.5 | +0.42 |
| 320 | 66.032 | 1981.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.8 | -40.5 | +0.43 |
| 321 | 66.229 | 1986.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.6 | +0.61 |
| 322 | 66.241 | 1987.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.1 | +0.53 |
| 323 | 66.260 | 1987.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -37.9 | +0.64 |
| 324 | 66.274 | 1988.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -25.0 | -41.0 | +0.38 |
| 325 | 66.295 | 1988.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.1 | -39.8 | +0.51 |
| 326 | 66.313 | 1989.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -39.2 | +0.49 |
| 327 | 66.379 | 1991.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.3 | +0.41 |
| 328 | 66.421 | 1992.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.9 | +0.58 |
| 329 | 66.437 | 1993.1 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.4 | -39.3 | +0.38 |
| 330 | 66.443 | 1993.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.4 | -40.0 | +0.47 |
| 331 | 66.465 | 1993.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -38.1 | +0.56 |
| 332 | 66.475 | 1994.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.3 | +0.53 |
| 333 | 66.524 | 1995.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.3 | -38.1 | +0.59 |
| 334 | 66.551 | 1996.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.9 | +0.53 |
| 335 | 66.583 | 1997.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.8 | +0.50 |
| 336 | 66.585 | 1997.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.9 | -39.5 | +0.64 |
| 337 | 66.586 | 1997.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.8 | -39.4 | +0.51 |
| 338 | 66.594 | 1997.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.9 | +0.43 |
| 339 | 66.615 | 1998.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.7 | -38.5 | +0.44 |
| 340 | 66.653 | 1999.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.6 | -38.2 | +0.43 |
| 341 | 66.719 | 2001.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.1 | -39.8 | +0.37 |
| 342 | 66.824 | 2004.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.9 | +0.36 |
| 343 | 66.846 | 2005.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.7 | -39.3 | +0.62 |
| 344 | 66.934 | 2008.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.5 | -39.5 | +0.43 |
| 345 | 66.962 | 2008.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.1 | -38.7 | +0.64 |
| 346 | 67.057 | 2011.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.9 | -38.8 | +0.51 |
| 347 | 67.092 | 2012.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.1 | -37.9 | +0.53 |
| 348 | 67.094 | 2012.8 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.8 | -40.4 | +0.61 |
| 349 | 67.131 | 2013.9 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -39.1 | +0.47 |
| 350 | 67.140 | 2014.2 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.0 | -39.8 | +0.41 |
| 351 | 67.155 | 2014.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.8 | +0.58 |
| 352 | 67.185 | 2015.6 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.3 | -39.2 | +0.49 |
| 353 | 67.192 | 2015.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.6 | -39.3 | +0.38 |
| 354 | 67.232 | 2017.0 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -24.1 | -40.0 | +0.53 |
| 355 | 67.283 | 2018.5 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.0 | -38.6 | +0.38 |
| 356 | 67.290 | 2018.7 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.5 | -38.2 | +0.60 |
| 357 | 67.410 | 2022.3 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -22.2 | -37.9 | +0.56 |
| 358 | 67.413 | 2022.4 | stroll_step | tourist footstep, out of step (24 strollers, own pace each) | -9 | -23.2 | -38.9 | +0.43 |

---

## Part 27: Skill: cartoon-3d-short (VUXXE fork) (SKILL.md)

*Source file: `github-skills/cartoon-3d-short-vuxxe/SKILL.md`*
*License: MIT © 2026 Mr omi, fork by VUXXE (https://github.com/VUXXE/cartoon-3d-short)*

```yaml
name: cartoon-3d-short
description: Make a ~55-70 s vertical cartoon story short in the "2D characters in a colourful 3D world" style (flat bean-head cartoon cards with ink outlines, painted 3D town/world with black ink lines, saturated sky, depth-of-field backgrounds, gliding cameras, voice narration, synthesized SFX + march-style music), rendered with three.js inside Remotion. Proven on "The Bridge That Fell for a Song" (2026-10-31). Use when the user asks for another video "like the bridge video", "like the soldiers/bridge short", "in that cartoon 3D style", a history/science story short with cartoon characters in 3D, or says "use the cartoon short skill".
```

### Cartoon 3D story short (three.js + Remotion)

Proven example: **The Bridge That Fell for a Song**. It is an original 67 s short about the 1831 Broughton bridge and 74 soldiers marching in step.
- Code: `src/videos/bridge/` of your Remotion project (composition `BridgeShort`, 1080x1920, 30 fps).
- Script, voice and sound: `~/bridge-short/`.
- Style research: `references/`.

The style reference is a channel studied privately (`references/`: STYLE_BIBLE.md, reports/*.md, frames/).
- Those videos are private study material. Never upload, publish or send them.
- Never copy their scripts, characters or shots. Story, characters and voice are always OUR OWN.
- Never say the channel's name in a voice-over or description.

User rules that apply:
- **Always use Mark for voiceover:** Synthesize narration using **Chatterbox TTS** cloning the **Mark ("Mark - Natural Conversations")** voice (`templates/audio/voices/mark.wav`), with optional expressive tags (`[chuckle]`, `[gasp]`, `[sigh]`).
- **Premade 3D Asset Library (Polyfork):** Use **Polyfork Catalog** (`references/polyfork/`, 3,086 low-poly models across 47 themed kits) whenever assembling 3D scenery, buildings, nature, vehicles, props, or landmarks. Use `python scripts/polyfork.py` to search, inspect, download GLBs, or generate code snippets.
- **Always render with GPU when available:** enforce hardware acceleration across WebGL (EGL/ANGLE), Remotion renders, Whisper alignment, and Chatterbox/Kokoro voice generation.
- No captions or labels in the video.
- English only.
- Voice: one steady conversational tone (or controlled expressive tags).
- Jokes are researched real facts.
- Standard mix: music +3 dB, SFX -6 dB, voice unchanged.
- Final export 2K vertical: 1440x2560, `--scale 1.3333`.
- Model verification (Gemini Vision) verifies every look check.
- Save after every step.
- "Just do it" once the script is approved.

#### Pipeline
1. **Topic and facts.** Pick one surprising true story with a physical cause and effect (it should be visual), plus a simple everyday analogy that explains it.
   - Write the facts with their source at the top of `SCRIPT.md`.
2. **Script** (~3.7 words/s, 55-70 s). Beat formula from the bridge short:
   - **Hook:** the absurd fact in one line ("Seventy-four soldiers knocked down an iron bridge just by walking across it.").
   - **Setting:** year, place, pride.
   - **Action:** escalation over three or four beats, each a little bigger.
   - **Snap:** the moment it breaks.
   - **Deadpan double line:** "Luckily ... / Unluckily ...".
   - **Explanation:** one physics idea through an everyday analogy (the kid on a swing).
   - **Consequence:** the rule it created.
   - **Callback twist:** the ending.
   - Never describe on screen what the viewer already sees.
3. **Voice & Word Timings (`voice.wav` + `words.json`).**
   Always use **Mark** via Chatterbox (the default in `scripts/generate_voice.py`):
   ```bash
   # Default: Generates Mark's voice using Chatterbox with GPU acceleration:
   python scripts/generate_voice.py --out-dir ~/bridge-short/voice --script SCRIPT.md

   # With expressive tags & custom emotion dial:
   python scripts/generate_voice.py --out-dir ~/bridge-short/voice --script SCRIPT.md --exaggeration 0.35
   ```
   - **Mark Voice Profile (`templates/audio/voices/mark.wav`):** Natural conversational pacing, warm timbre, articulate storytelling delivery.
   - **Chatterbox Expression Controls:**
     - Tags: `[chuckle]`, `[gasp]`, `[sigh]`, `[pause]`, `[groan]`. These vocal reactions are synthesized in Mark's voice and timestamped into `words.json` so camera kicks and visual reactions land on the exact beat.
     - `--exaggeration`: continuous control from `0.25` (deadpan BBC documentary style) to `0.35` (natural conversational) to `0.65+` (theatrical).
   - **Output Format:**
     - `voice.wav`: 48 kHz mono uncompressed WAV.
     - `words.json`: `[{"w": "soldiers", "s": 0.42, "e": 0.88}, ...]`. Everything in `story.ts` and `mix.py` is timed to `words.json`.
4. **Shot plan** in `story.ts`: copy `templates/bridge/` (the final bridge source, same as `src/videos/bridge/` of your Remotion project) to `src/videos/<name>/`, register a new composition next to `BridgeShort` in `src/Root.tsx`, and rename it.
   - `SHOTS`: id, a/b frames, light day/golden, crowd mode, `tau` story time.
   - `XFADE`: crossfades at place/time changes.
   - `FLASH_AT`: a white flash after the hook.
   - `CAMS`: per-shot keys `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`.
   - `KICKS`: impact flip-shakes.
   - `DOF`/`dofAt`: lens blur per beat.
   - `FOREGROUND`: near framing props.
   - Every visual reaction lands 0-3 frames before its word.
5. **World & Premade 3D Assets (Polyfork).**
   - **Premade Assets from Polyfork Catalog (`references/polyfork/`):**
     - Search 3,086+ low-poly models across 47 themed kits:
       ```bash
       python scripts/polyfork.py search "house" --kit medieval-village-kit-ca0b43
       python scripts/polyfork.py kits
       python scripts/polyfork.py download a-frame-cabin-6cb550 --out-dir ./public/models
       python scripts/polyfork.py snippet a-frame-cabin-6cb550
       ```
     - Load via `loadPolyforkKit(["a-frame-cabin-6cb550", ...])` from `polyfork.ts`.
     - Place in scene via `placePolyforkProp(batch, model, x, y, z, height, yaw)`. Models automatically convert to two-tone cartoon shading (`toLambert()`) and receive the ink outline pass.
   - `lights.ts`: LIGHTS plus the LOOK sky/river/cloud palette per light.
   - `shade.ts`: two-tone shading and `untone()`.
   - `build.ts`: town, houses and Polyfork / Kenney CC0 kit props, recoloured, with sight-line culling of anything blocking a camera.
   - `paint.ts`: HD Canvas2D painted textures with seams painted in as dark tints.
   - `world.ts`: sky shader, fog = horizon colour, river, per-frame posing, sun frozen per shot and camera-relative.
6. **Characters.**
   - `toon.ts`: the Canvas2D `Pen` drawing API, 600x1000 design canvas, soles at y = 975, bean heads, stick limbs, plum variable-width outline, face library.
   - `cast.ts`: camera-facing billboards, crowds, effect cards, blinks, walk cycles. All billboards go on the `NOINK` layer.
   - `cardshade.ts`: cards lit by the scene light, no emissive.
7. **Post** (`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`).
   - Composer order: ink → lens pre → lens main → bloom → NEUTRAL tone map → grade (MSAA 4).
   - Every pixel parameter scales with output height / 1920.
8. **Topic-Adaptive Sound & SFX Generation** (`audio/`: sfx.py, sfx_gen.py, mix.py, music.py, dsp.py).
   - **For any topic:** Do not hardcode sounds from previous shorts. Run `python scripts/generate_sfx.py --project-dir . --render`.
   - The generator scans `SCRIPT.md` and `voice/words.json`, identifies narrative keywords/action beats, builds layered ambience beds, and generates timestamped procedural sound cues from the 48+ DSP generators in `sfx_gen.py` (weather, vehicles, metal stress, cable snaps, impacts, splashes, foley scuffs, cartoon wobbles, and crowds).
   - `audio/mix.py` masters the final audio to ITU-R BS.1770-4 compliance: **-15.0 LUFS**, True Peak **-1.2 dBTP**, with automated speech ducking and section rides.
   - Output: `audio/mix.wav` (48 kHz stereo, exact length), stems (`stem_sfx.wav`, `stem_music.wav`, `stem_voice.wav`), and `cues.md`.
9. **Look checks (GPU-accelerated stills).**
   - Run: `node scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5` (automatically runs with GPU rasterization and EGL/ANGLE hardware acceleration).
   - Make side-by-sides against reference frames with `python scripts/sbs_sheet.py out.jpg --ours ... --ref ...`.
   - Send the sheet to Gemini Vision: evaluate against target metrics, score 1-10 across 8 dimensions, provide a concise verdict and numbered frame fixes.
10. **Final render (GPU-accelerated).**
    - Always pass GPU hardware acceleration flags:
      ```bash
      # On Linux / Arch (EGL backend):
      npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333 --gl egl \
        --chromium-options='{"args":["--enable-gpu","--use-gl=egl","--ignore-gpu-blocklist","--enable-gpu-rasterization"]}'

      # On Windows (ANGLE backend):
      npx remotion render src/index.ts <Comp> out/<name>/video.mp4 --codec h264 --crf 16 --scale 1.3333 --gl angle \
        --chromium-options='{"args":["--enable-gpu","--use-gl=angle","--ignore-gpu-blocklist"]}'
      ```
    - Mux with `-map 0:v:0 -map 1:a:0` (Remotion writes a silent audio track).
    - QA: `python scripts/short_qa.py final.mp4 out/<name>/qa shots.json` checks every frame for black, white, frozen and pop frames, plus loudness and sheets.
    - Fix anything it finds, then run a final visual audit.
11. **Deliver.** Provide the final mp4 path, summarize shot count and mix specs.

#### Premade 3D Assets: Polyfork Catalog (47 Kits, 3,086 Models)
The skill includes the full offline database of [Polyfork Catalog](https://github.com/lucas-martinic/polyfork-catalog) at `references/polyfork/catalog.json`. All assets are low-poly (300–2,000 tris), Y-up, meter-scaled, centered at y=0, and download directly from `https://polyfork.dev/cdn/<id>.glb`.

##### Key Themed Kits:
- **Towns & Architecture:** Medieval Village (`medieval-village-kit-ca0b43`), Little Tokyo (`japanese-suburban-city-street-baa482`), Medieval Japan (`medieval-japan-cb01ad`), Frontier Town (`frontier-town-a0085b`), NYC (`nyc-city-kit-fbca88`), Roadside Americana (`roadside-americana-50d40c`).
- **Nature & Landscape:** Nature & Forest (`nature-forest-kit-f29d6a`), Campground & Lake (`campground-lake-ad32b0`), Prehistoric Valley (`prehistoric-valley-8638dc`), Coral Reef (`coral-reef-a7128a`), Cozy Farm (`cozy-farm-cc979f`).
- **Transportation & Sci-Fi:** Countryside Railway (`countryside-railway-9b4c57`), Retro Cars (`racing-cars-kit-660d53`), Space Base (`space-base-kit-cf65de`), Spaceship Wars (`spaceship-wars-kit-234642`), Airport (`airport-43b137`).
- **Props, UI & Interiors:** 3D UI kit (`3d-ui-kit-5635f7`), Dungeon & Crypt (`dungeon-crypt-c27d93`), Hospital (`hospital-kit-2ebfcb`), Hotel Casino (`casino-3dd029`), Pirate Cove (`pirate-cove-2ebea4`).

##### CLI Commands:
```bash
# 1. Search assets by keyword or filter
python scripts/polyfork.py search "tree" --limit 10
python scripts/polyfork.py search "car" --type vehicle --max-triangles 1500

# 2. Browse themed kits
python scripts/polyfork.py kits --search "train"
python scripts/polyfork.py kit countryside-railway-9b4c57

# 3. Download asset GLB to Remotion public/ folder
python scripts/polyfork.py download steam-locomotive-3b8c21 --out-dir ./public/models

# 4. Generate ready-to-paste Three.js snippet
python scripts/polyfork.py snippet steam-locomotive-3b8c21
```

#### Final look values (bridge after 4 verifier rounds; all in `templates/bridge/`)
Start every new short from `templates/bridge/` (copy to `src/videos/<name>/`): the look lives in these values, the
story lives in story.ts / build.ts layout / cast.ts roles.
- **Light presets** (`lights.ts`, sun camera-relative and frozen per shot):
  - day: az 75 / el 48, lit [1.58,1.5,1.33], shade [.30,.29,.36], lift [.05,.06,.11] (cool tint ONLY in shade), sky
    top #3e7fd2 → horizon #b8d0ec, fog = horizon, 25→300 m, uSat 1.08, ~15 % blue haze past 60 m.
  - golden: az 6 / el 7 (backlit low sun), key toward #FFB36B ×1.5, violet-blue shade (facade ≈ #444380), sky
    #ffc47c → #8a6f8a, peach fog only past 50 m, sun disc #ffcf9e + bloom, contact blobs + real card shadows.
- **Albedos** (`paint.ts`/`build.ts`): muted brick / cream / ochre / terracotta houses with plinth, cornice, sills,
  hoods, door step, chimney + pot, heights 7 / 8.4 / 9.8 m; warm grey/beige stone (saturation −35 % from "storybook");
  ochre wood deck C* ~51-58 with near-black seams; iron dark and desaturated. Never lemon, never lavender lit faces.
- **Ink** (`ink.ts`): #030303, 5.1 px near (6 m) → 3.3 px far (90 m) at 1080x1920, creases ×0.8 from 35°, depth
  jumps from 1 %, fog tint 0.3 only far; character cards on layer `NOINK` (they carry their own plum ink).
- **Lens** (`lensblur.ts` + `dofAt` in story.ts): cInf px at 1080: hook/river CU 15-16, close-ups 12-14, MS 10-12,
  park 7, golden sway 5, wides/aerials 0. Focus on the eyes of the front row.
- **Post** (`Bridge.tsx`): ink → lens pre → lens main → bloom (thr 1.0, int .5, 6 levels, radius .6) → NEUTRAL tone
  map → grade; MSAA 4. Film grain exists but is OFF (reference measures no grain; it quadruples the file size).
- **Characters** (`toon.ts`/`cast.ts`/`cardshade.ts`): bean heads h/w .94, plum ink #241726, eyes .26 W apart, no blush,
  14 expressions; adults 3.5 head-heights; walk bob 5 %, lean 1-7°, planted 0.8 m stride; blinks 0.5-2.3 s; tight
  contact shadow ~.5 under the feet + sun-direction tail by day; golden rim inner only (never an offset outer copy).
- **Camera** (`story.ts`): cuts on big jumps, smootherstep glides 18-40 f, every hold creeps (no static hold ≥4 f),
  flip kicks decaying over 7 f on impacts, 4-4.6° rolls, foreground props (`FOREGROUND`) in ~1/3 of shots.

#### Look targets (measured from the reference; see references/reports/)
- **Ink:**
  - World lines: about 3 px at 1080 wide, near-black #0b0a0c, nearly constant with distance. Silhouettes, depth jumps and normal creases only. No line on wall/floor joins or the horizon. Character cards are never outlined by the world ink.
  - Character ink: dark plum #201628-#2f1d28, thicker on the bottom/shadow side.
- **Colour:**
  - Day median luma ~.57. Non-ink p5 ~.23 (no crushed blacks). Lit chroma C* p90 ~55. Day sky top ~#5e93d9, horizon 1.28x brighter.
  - Golden: peach horizon #ffd08a, violet-blue shadows (never brown), backlit sun.
- **Depth:**
  - DOF on about 1/3 of screen time (CU, MS, inserts), cInf 10-16 px at 1080, focus on the eyes. Establishing and wide shots stay sharp.
  - Fog = horizon colour, 25→420 m day, 20→360 m golden.
  - Bloom only on HDR emissives: threshold 1.0.
- **Camera:**
  - Hard cuts on big jumps. Everything else is a smootherstep glide of 18-40 f, peak ≤ 25 px/f at 720p.
  - Every hold pushes in 0.15-0.35 %/f, with 0.6 %/f on punch words.
  - Rolls of 4-5°.
  - No hand-held float. Impact shakes flip sign every frame and decay over 7 f.
- **Characters:**
  - About 3.5 head-heights tall, legs 1.4 HH.
  - Stick limbs about 0.055 of head width, ink-dot hands.
  - Bean head (h/w ~0.93, narrower chin, pointier crown).
  - No blush or eye highlights. Faces at brightness ~.93.
  - Walk bob 3-7 %, lean 1-7°, planted feet.
  - Blinks every 0.5-2.3 s, lasting 4 f.

#### Look-match loop (Gemini workflow)
1. **Measure the reference first.** `references/reports/*.md` contains exact metrics for motion, depth, textures, characters, lighting, outlines, and color grading. Shared brief: `references/reports/CONTEXT.md`.
2. **Context Window Advantage:** With Gemini's 1M–2M token context, you do not need brittle multi-agent sandbox splits unless desired. Gemini can hold and edit `story.ts`, `world.ts`, `toon.ts`, `paint.ts`, `ink.ts`, and `lights.ts` directly in the project directory.
3. **Verify with Gemini Vision:**
   - Render preview stills: `node scripts/bridge-stills.mjs out/<name>/x_ 100,400 0.5`
   - Generate side-by-side sheets: `python scripts/sbs_sheet.py out.jpg --ours out/<name>/x_100.jpg out/<name>/x_400.jpg --ref references/frames/short01_0060.jpg references/frames/short01_0180.jpg`
   - Gemini Vision inspects `out.jpg` and scores each area out of 10 (colour day / golden, lighting, ink, textures, characters, depth, composition) against the reference reports, providing exact frame fix recommendations.
4. Contracts between components live in exported constants (`NOINK` layer from ink.ts, `dofAt`/`FOREGROUND` from story.ts, `LIGHTS`/`LOOK` from lights.ts).

#### GPU Acceleration & Platform Gotchas
- **Always Render with GPU:**
  - **Linux / Arch:** WebGL uses hardware-accelerated `--gl=egl` via Mesa Intel / NVIDIA drivers (`--enable-gpu --use-gl=egl --ignore-gpu-blocklist --enable-gpu-rasterization`).
  - **Windows:** Uses `--gl=angle` (`--use-gl=angle`).
  - **Voice & Alignment:** `generate_voice.py` automatically checks `torch.cuda.is_available()` and executes Chatterbox and `faster-whisper` on GPU with `float16`.
- **Arch Linux & Linux Disk/Tmpfs:** On Linux, `/tmp` is typically a `tmpfs` RAM disk. Every Remotion bundle copies `public/` (~1.3 GB) and can quickly fill `/tmp` with `ENOSPC`. Always keep `REMOTION_TMP` pointed to a physical drive (e.g. `~/.cache/remotion-tmp` or `/var/tmp/remotion-tmp`).
- **Browser Executable:** `bridge-stills.mjs` automatically searches for Google Chrome / Chromium on Linux/Arch (`~/.local/bin/google-chrome`, `/usr/bin/google-chrome-stable`, `/usr/bin/chromium`), or respects `PUPPETEER_EXECUTABLE_PATH`.
- **Sight-lines:** Cameras end up inside houses: the sight-line culler in build.ts/world.ts removes anything blocking any camera ray.
- **Ink & Post-Processing:** Ink in the same merged effect pass as DOF gets overwritten. Ink must be its own pass before the blur.
- Pixel-sized post parameters must scale with resolution: stills are at 0.5, the final at 1.333.
- Remotion writes a silent audio track: mux with `-map 0:v:0 -map 1:a:0`.
- 2K renders run ~4 fps (≈10 min for 67 s on GPU). Stills at 0.5 take 3-8 s each after bundling.
- Film grain at 2.5 % quadruples file size and will turn to mush on YouTube; keep it off.

#### Readability traps the verifier caught
- **A swing drawn as one rope that disappears behind the kid reads as a HANGING.** Always two ropes to a wide plank
  with the kid between them (`swingKid` in toon.ts), and a frame whose legs clear the arc (A-frame at each end).
- Props or flotsam closer than ~2 m to a lens become huge cut-off blobs at the frame edge. When a camera moves, re-check
  every prop near its new position.
- A foreground bush cut by the frame edge reads as a "green ball"; a foreground prop must be recognisable or gone.
- Flags: red + yellow star/diamond reads as Vietnam's. Use a period-correct flag (St George's cross for England 1831).
- Painted signs lit by a side sun go grey-blue and unreadable: give the sign face an unlit material.
- Golden rim light done as an offset outer copy turns every hat into a picture frame: inner rim only, head/torso only.
- Balcony/railing rails at chest height through characters: put the lens ~2.5 m up so rails cross legs, not torsos.
- Flat holds read as freezes in QA (frozen span ≥12 f): every hold needs a creeping push-in.

---

## Part 28: Impact-frame shader (linear, Godot)

*Source file: `github-skills/shader-impact-frames/shaders/impact_frames.gdshader`*
*License: MIT © 2026 Profesor Shader (https://github.com/profesorshader/shader-impact-frames)*

```glsl
shader_type canvas_item;

#define USE_RADIAL_MODE 0

uniform sampler2D screen_tex : hint_screen_texture, repeat_disable;

uniform float t : hint_range(0.0, 1.0) = 1.0;
uniform float half_position : hint_range(0.1, 0.9) = 0.5;
uniform vec3 flash_color : source_color = vec3(1.0, 1.0, 1.0);
uniform sampler2D grad_tex : repeat_disable; // use a gradient textura 1D
uniform sampler2D noise_tex : repeat_enable;
uniform float power = 3.0;
uniform float speed_v = 0.1;
uniform float dist_strength = 1.0; 

#if USE_RADIAL_MODE	
uniform vec2  radial_center = vec2(0.5);
uniform float radial_zoom = 0.01;
uniform float radial_repeat = 10.0;
uniform float radial_min : hint_range(0.0, 1.0) = 0.5; // multiplier for line length at the center
uniform float radial_max : hint_range(0.0, 1.0) = 1.0; // multiplier for line length at the edges
#else
uniform float speed_u = 0.1;
uniform float rot_angle = 0.0;
uniform float scale_u = 0.01;
uniform float scale_v = 4.0;
#endif

#if USE_RADIAL_MODE
// taken from godotshaders.com :) (but, a bit modified)
vec2 polar_coordinates(vec2 uv, vec2 center, float zoom, float repeat, float offset)
{
	vec2 dir = uv - center;
	float radius = length(dir) * 2.0;
	float angle = atan(dir.y, dir.x) * 1.0/TAU;
	return mod(vec2(radius * zoom - offset, angle * repeat), 1.0);
}
#else
vec2 rotate_uv(vec2 uv, vec2 pivot, float angle)
{
	mat2 rotation = mat2(vec2(sin(angle), -cos(angle)),
						vec2(cos(angle), sin(angle)));
	
	uv -= pivot;
	uv = uv * rotation;
	uv += pivot;
	return uv;
}
#endif 

void fragment() {	
	// output
	if (t < half_position)
	{
		// sample screen texture
		vec4 scr = texture(screen_tex, SCREEN_UV);		
		
		// just flash
		COLOR.rgb = mix(scr.rgb, flash_color.rgb, smoothstep(0.0, half_position, t));	
	}
	else 
	{
		float tv = TIME * speed_v;		
		
#if USE_RADIAL_MODE	
		// compute distortion direction
		vec2 dir = -(SCREEN_UV - radial_center);
		// compute noise UVs
		vec2 src_uv = polar_coordinates(vec2(SCREEN_UV.x, UV.y), radial_center, radial_zoom, radial_repeat, tv);	
#else
		// compute distortion direction
		float ang = radians(rot_angle);
		vec2 dir = vec2(sin(ang), -cos(ang));
		// compute noise UVs
		vec2 src_uv = rotate_uv(UV, vec2(0.5), ang);
		src_uv = vec2(src_uv.x * scale_u + TIME * speed_u, src_uv.y * scale_v + tv);	
#endif

		// sample noise texture
		float noi_val = texture(noise_tex, src_uv).r;	

		// convert noise val from 0..1 to -1..1
		noi_val = (noi_val * 2.0) - 1.0;		

		// apply power
		noi_val = sign(noi_val) * pow(abs(noi_val), power);		
		
		// compute distortion vector
#if USE_RADIAL_MODE		
		// apply radial distance adjustment
		float vig_mask = mix(radial_min, radial_max, length(dir));
		float dist_val = noi_val * dist_strength * vig_mask;
#else
		float dist_val = noi_val * dist_strength;
#endif		

		vec2 dist_vec = dir * dist_val;
		vec2 distorted_uvs = SCREEN_UV + dist_vec;

		// sample screen texture
		vec4 scr = texture(screen_tex, distorted_uvs);		
		
		// apply color grad
		float gray = dot(scr.rgb, vec3(0.299, 0.587, 0.114)); // luminance weights
		vec3 final_impact = texture(grad_tex, vec2(gray, 0.5)).rgb; // apply gradient
		
		// flash
		COLOR.rgb = mix(flash_color.rgb, final_impact.rgb, smoothstep(half_position, 1.0, t));			
	}	
}
```

---

## Part 29: Impact-frame shader (radial, Godot)

*Source file: `github-skills/shader-impact-frames/shaders/impact_frames_radial.gdshader`*
*License: MIT © 2026 Profesor Shader (https://github.com/profesorshader/shader-impact-frames)*

```glsl
shader_type canvas_item;

#define USE_RADIAL_MODE 1

uniform sampler2D screen_tex : hint_screen_texture, repeat_disable;

uniform float t : hint_range(0.0, 1.0) = 1.0;
uniform float half_position : hint_range(0.1, 0.9) = 0.5;
uniform vec3 flash_color : source_color = vec3(1.0, 1.0, 1.0);
uniform sampler2D grad_tex : repeat_disable; // use a gradient textura 1D
uniform sampler2D noise_tex : repeat_enable;
uniform float power = 3.0;
uniform float speed_v = 0.1;
uniform float dist_strength = 1.0; 

#if USE_RADIAL_MODE	
uniform vec2  radial_center = vec2(0.5);
uniform float radial_zoom = 0.01;
uniform float radial_repeat = 10.0;
uniform float radial_min : hint_range(0.0, 1.0) = 0.5; // multiplier for line length at the center
uniform float radial_max : hint_range(0.0, 1.0) = 1.0; // multiplier for line length at the edges
#else
uniform float speed_u = 0.1;
uniform float rot_angle = 0.0;
uniform float scale_u = 0.01;
uniform float scale_v = 4.0;
#endif

#if USE_RADIAL_MODE
// taken from godotshaders.com :) (but, a bit modified)
vec2 polar_coordinates(vec2 uv, vec2 center, float zoom, float repeat, float offset)
{
	vec2 dir = uv - center;
	float radius = length(dir) * 2.0;
	float angle = atan(dir.y, dir.x) * 1.0/TAU;
	return mod(vec2(radius * zoom - offset, angle * repeat), 1.0);
}
#else
vec2 rotate_uv(vec2 uv, vec2 pivot, float angle)
{
	mat2 rotation = mat2(vec2(sin(angle), -cos(angle)),
						vec2(cos(angle), sin(angle)));
	
	uv -= pivot;
	uv = uv * rotation;
	uv += pivot;
	return uv;
}
#endif 

void fragment() {	
	// output
	if (t < half_position)
	{
		// sample screen texture
		vec4 scr = texture(screen_tex, SCREEN_UV);		
		
		// just flash
		COLOR.rgb = mix(scr.rgb, flash_color.rgb, smoothstep(0.0, half_position, t));	
	}
	else 
	{
		float tv = TIME * speed_v;		
		
#if USE_RADIAL_MODE	
		// compute distortion direction
		vec2 dir = -(SCREEN_UV - radial_center);
		// compute noise UVs
		vec2 src_uv = polar_coordinates(vec2(SCREEN_UV.x, UV.y), radial_center, radial_zoom, radial_repeat, tv);	
#else
		// compute distortion direction
		float ang = radians(rot_angle);
		vec2 dir = vec2(sin(ang), -cos(ang));
		// compute noise UVs
		vec2 src_uv = rotate_uv(UV, vec2(0.5), ang);
		src_uv = vec2(src_uv.x * scale_u + TIME * speed_u, src_uv.y * scale_v + tv);	
#endif

		// sample noise texture
		float noi_val = texture(noise_tex, src_uv).r;	

		// convert noise val from 0..1 to -1..1
		noi_val = (noi_val * 2.0) - 1.0;		

		// apply power
		noi_val = sign(noi_val) * pow(abs(noi_val), power);		
		
		// compute distortion vector
#if USE_RADIAL_MODE		
		// apply radial distance adjustment
		float vig_mask = mix(radial_min, radial_max, length(dir));
		float dist_val = noi_val * dist_strength * vig_mask;
#else
		float dist_val = noi_val * dist_strength;
#endif		

		vec2 dist_vec = dir * dist_val;
		vec2 distorted_uvs = SCREEN_UV + dist_vec;

		// sample screen texture
		vec4 scr = texture(screen_tex, distorted_uvs);		
		
		// apply color grad
		float gray = dot(scr.rgb, vec3(0.299, 0.587, 0.114)); // luminance weights
		vec3 final_impact = texture(grad_tex, vec2(gray, 0.5)).rgb; // apply gradient
		
		// flash
		COLOR.rgb = mix(flash_color.rgb, final_impact.rgb, smoothstep(half_position, 1.0, t));			
	}	
}
```

