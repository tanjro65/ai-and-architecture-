---
name: realistic-anime
description: Plan, write and produce narrated "What if…" animated story videos in the anime-cartoon style (flat 2D characters with ink outlines in a painted 3D world, anime impact frames and speed lines, second-person narration packed with numbers, fast narration-locked cutting, and a sound mix built on silence drops before hits). Covers short videos (≤2 min, Shorts) and long videos (8–20 min, with chapters and re-hooks). Includes ready tools to add impact frames, master loudness and measure any video. Use this skill whenever the user wants to make, script, storyboard, edit, sound-design or check a "what if" video, an animated story short, a faceless animated YouTube video, a Zack D Films-like or anime-style explainer story, or asks for a hook, beat sheet, shot list or sound cue sheet for one, even if they don't name the skill.
---

# Realistic Anime: "What If" animated story videos

This skill turns a premise into a finished narrated animated video in a proven style, measured from a successful 2-minute reference. Its full guide is `references/Realistic-Anime.md` (about 2,700 lines, 29 parts). **Read only the parts the current step needs**, using the line ranges below, because reading the whole file wastes context.

Use the reference for **method only**: the user's story, characters, names and voices must be original.

## Guide map (`references/Realistic-Anime.md`)

| Need | Part | Lines (approx.) |
|---|---|---|
| The formula on one screen | 1: Start here | 43–83 |
| The whole workflow, code route vs AI-generation route | 2: Production pipeline | 84–189 |
| Story formula, beat map, line rules, hook test, premise ideas | 3: Script formula | 190–249 |
| Look, anime FX, cutting rules, shot mix, camera | 4: Visuals and editing | 250–310 |
| Voices, layers, silence drops, stingers, mastering | 5: Sound design | 311–377 |
| Pass/fail checks | 6: QA checklist | 378–418 |
| **Long videos (8–20 min)**: chapters, re-hooks, pacing, leitmotifs, arcs | 7: Long-form video | 419–584 |
| Templates (also in `assets/templates/`) | 8–11 | 585–699 |
| Measured breakdown of the reference video | 12 | 700–891 |
| Open-source skills to build the animation (claude-animated-shorts etc.) | 17–27 | 1182–2451 |
| Impact-frame shader maths | 28–29 | 2452–end |

Read a range with `sed -n '190,249p' references/Realistic-Anime.md`, or grep for `## Part N`. If the line numbers have drifted, grep for the heading.

## Workflow

1. **Pick the length.** Short (≤2 min / 55–70 s Short) → Parts 3–6. Long (8–20 min) → Parts 3–6 **plus Part 7**, because long videos need chapters, re-hooks every 60–90 s and slower average cutting. A constant 1-second rhythm over 10 minutes tires viewers.
2. **Script.** Apply Part 3: second person, present tense, a number in nearly every line, a real science rule as the twist, and 4 planned voice gaps. Fill in `assets/templates/script-beat-sheet.md` (short) or `assets/templates/long-form-beat-sheet.md` (long). Score the hook before moving on, because the first 5 seconds decide retention.
3. **Shot list.** Use `assets/templates/shot-list.csv`: one shot per clause, literal pictures, insert chains for reveals, numbers on in-world props, a weather/grade arc, and impact frames reserved for the biggest hits (3 for a short, about 1 per chapter for a long video).
4. **Build the visuals.** Choose the route in Part 2. The code route uses the `cartoon-3d-short` / claude-animated-shorts skill (Parts 17, 24–27). Note that skill defaults to 9:16 and ~60 s: set 1920×1080 for 16:9, and for long videos build one composition per chapter.
5. **Edit.** Follow the cutting rules in Part 4 (Part 7 for long videos).
6. **Impact frames** on the rendered edit:
   `python3 scripts/impact_frames.py edit.mp4 edit_fx.mp4 --hits <t1> <t2> <t3> --frames 3`
7. **Sound.** Follow Part 5 with `assets/templates/sound-cue-sheet.csv`. Put absolute silence for a few frames before each big hit; that contrast is what makes the hits land.
8. **Master:** `scripts/master_loudness.sh mix.mp4 master.mp4 -14 -1` (−14 LUFS, true peak ≤ −1 dBTP; the reference clipped at +0.7, so don't copy that).
9. **QA.** Measure the export with `python3 scripts/analyze_video.py master.mp4 --out qa/` and check it against Part 6 (and the long-form checklist at the end of Part 7).

## Tools (`scripts/`)
- `analyze_video.py`: cuts, shot-length stats, cuts/min, loudness, digital-silence gaps, per-shot contact sheets, a spectrogram, and (with `pip install faster-whisper`) a transcript with per-line pitch to tell voices apart. Needs numpy and ffmpeg.
- `impact_frames.py`: anime impact frames (cream silhouette → inverted dark → cream, with radial spikes) at given times. Needs numpy, Pillow and ffmpeg.
- `master_loudness.sh`: two-pass ffmpeg loudnorm master.

## Output expectations
When the user asks for a script, return the filled beat sheet plus the narration text with the voice gaps marked. When they ask for a plan, return the beat sheet, shot list and sound cue sheet. When they ask for a full video, work through the workflow above and report the measured QA numbers at the end.
