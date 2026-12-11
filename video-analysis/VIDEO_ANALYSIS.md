# Breakdown: "What If You Wore 1,000-Pound Weights for 10 Years"

All measurements were taken locally from the uploaded file using ffmpeg, Python and a local Whisper model. Nothing was uploaded anywhere.
Supporting files in this folder: `reference_metrics.json`, `transcript.txt`, `words.txt`, `sheet_0..3.jpg` (one frame per shot), `frames_fast.jpg` (frame-by-frame views of the fast cuts), `spectrogram.png`, `spec_hook.png`, `spec_climax.png`.

---

## 1. Measured profile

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

## 2. Story structure (the script engine)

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

## 3. Visual style and animation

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

## 4. Editing method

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

## 5. Sound design (measured)

### 5.1 Different voices / tones: yes, there are at least two
Pitch (F0) and loudness per line, from `transcript.txt`:

| Lines | Median pitch | Loudness | Reading |
|---|---|---|---|
| Narrator, most of the video | **~125–175 Hz** | ~−18 dB | Calm, deep, documentary-style male narrator |
| **71.4–79.3 s** ("Last three years running… Why did they ever let you in?… Finals are in three weeks… Take your bracelets…") | **~213–219 Hz** | **−15.6 dB (+2–3 dB louder)** | **A separate character voice (the giant)**: higher, louder, mocking. Mixed hotter than the narrator. |
| 24.3 s "This is for my master" and 96.1 s "Someone this week will never be my equal" | ~125–150 Hz | ~−17 dB | In-character lines spoken *inside the scene* (likely the hero/master voice, close in timbre to the narrator) |
| "Pull ups, zero." (40.9 s) | ~209 Hz, brightest tone of the video (4 kHz centroid) | | The narrator **pitches up for comedic delivery** on punchlines |

So the **voice acting changes tone** on purpose: deadpan for facts, an upward inflection on jokes, a different actor or pitched voice for the antagonist.

### 5.2 Layers
- **Voice-over** dominates: centred, compressed and always on top (constant ~−18 dB, very little variation).
- **Music bed**: a continuous score sits under the voice (the low band never goes quiet except in the drops), with orchestral/trailer-style **low-frequency booms**. 80 bass-onset hits were detected, many on scene changes and key words. A **sustained high tonal layer around 1.1–1.2 kHz** runs through almost the whole video (a held string/pad note, or possibly a tonal element of the music) and cuts out only at the climax.
- **SFX on nearly every action**: whooshes on whip moves, metallic clangs (barbell, band, gate), crowd laughter/murmur in the stadium, footstep and scrape foley on the shove, phone clicks.
- **Tonal "stingers" for slow-motion moments**: at 8–10.4 s, after the barbell impact, a pitched sustained tone (~300–350 Hz) hangs in the air, an anime-style "time freezes" sound (visible as a smooth band in `spec_hook.png`).

### 5.3 Dynamic tricks
1. **Digital silence drops**: the whole mix cuts to *absolute zero* for a split second at **~17.6 s** (just before the stadium smash-cut), **~26.5 s** (just before "Three weeks earlier"), and **~99.4 s** (just before the punch). Silence before an impact makes the impact feel twice as loud.
2. **The climax drop (96–104 s)**: mix energy falls by ~10–13 dB (low band from ~27 dB to 13.5 dB) → the punch is a single huge low-end hit at ~99.8 s → a **thin high ringing tone (~3.4 kHz)** rings for ~1.3 s over near-silence (`spec_climax.png`). That's the "hammer on an anvil" / tinnitus ring the narration describes right after. **The sound design literally illustrates the metaphor.**
3. **Voice gaps for SFX/music**: the narrator stops at 6.3–10.5 s, 17.2–19.8 s, 22.4–24.3 s and 98.7–101.4 s. These are exactly the four biggest visual moments. **The voice always gets out of the way for the hits.**
4. **Heavy bus compression** (LRA 3.3 LU) keeps everything loud on phone speakers. The trade-off is the slight clipping (+0.7 dBTP).

---

## 6. Skills the creators used (craft skills)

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

## 7. GitHub skills that match

Matched by searching GitHub. Star counts and descriptions as of 2026-12-11.

### Best overall match: the look (2D characters in a 3D world)
| Repo | ★ | Why it matches |
|---|---|---|
| **[mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)** | 6,750 | **Closest match to this video's look.** A Claude skill for "2D characters in a colourful 3D world, with ink outlines, a painted town, lens blur, gliding cameras, a march score and sound effects", rendered with three.js + Remotion. Includes a STYLE_BIBLE measured from 20 reference shorts, a synthesized SFX + music mix with ducking, and frame-QA scripts. MIT. **Already installed in this session as `cartoon-3d-short`.** Limitation: it targets 55–70 s **vertical** shorts. This video is 2 min at 16:9, so you would change the aspect and the shot count. |
| [VUXXE/cartoon-3d-short](https://github.com/VUXXE/cartoon-3d-short) | 16 | Fork of the above, adding **local voice cloning with expression tags** ([laugh], [gasp]) for multiple voices like the narrator + giant here, **48+ procedural SFX generators** (impacts, metal stress, crowd reactions), mastering with speech ducking, and a 3,000-model low-poly asset library |
| [fahniazz/claude-shorts-skills](https://github.com/fahniazz/claude-shorts-skills) | 652 | Includes `cartoon-3d-short` plus word-synced captions. Real channels with 100K–1.8M-view shorts made with it |
| [DuongVuIT/video-short-animation](https://github.com/DuongVuIT/video-short-animation) | 30 | "2D characters in a painted 3D world with Remotion + three.js, local TTS" |
| [nocodehack/make-short](https://github.com/nocodehack/make-short) | 93 | Same 2D-in-3D style, but built in **Blender** with a critic agent |

### Script / "What if" story formula
| Repo | ★ | Why |
|---|---|---|
| **[MageFromEarth/what-if-story-scripts](https://github.com/MageFromEarth/what-if-story-scripts)** | 5 | Exactly this video's script formula: *"appealing power + hidden cost + a specific person who pays for it"*, a hook checklist, beat maps by length and a series "Part 2 teaser". Matches the structure in section 2. |
| [Anil-matcha/zack-d-films-ai-video-generator](https://github.com/Anil-matcha/zack-d-films-ai-video-generator) | 146 | "What if"/curiosity-loop shorts, but made with **AI video models (Veo via MuAPI)** in a plasticine 3D look. Different look; useful for the script/curiosity-loop part. |
| Local skills `zach-d-films` / `zach-3d-films` (installed) | — | "What if" 3D explainer in three.js with slow-motion impacts and whip cuts, but 3D people and 9:16, not 2D-in-3D |

### Impact frames (the anime effect)
| Repo | ★ | Why |
|---|---|---|
| [profesorshader/shader-impact-frames](https://github.com/profesorshader/shader-impact-frames) | 0 | Anime-style impact-frame shader (linear + radial), for Godot. The algorithm (threshold → 2-tone → radial spikes) ports easily to a three.js/Remotion post-pass. |
| [codewithwan/sasuga-ui](https://github.com/codewithwan/sasuga-ui) | 4 | React "impact frames and sound-effect lettering" components, usable in Remotion |
| Local skill `effects` (installed) | — | 56 video effects, including speed ramp and match-cut, but built for talking-head footage |

### Sound design / style cloning
| Repo | ★ | Why |
|---|---|---|
| [mrpaidsocial/mrpaidsocial-video-editor-agent](https://github.com/mrpaidsocial/mrpaidsocial-video-editor-agent) | 227 | "Style-clone a reference reel" into a STYLE-GUIDE, **sound-design with ElevenLabs**, and QA "in pixels and dB". This is the workflow to copy *this video's* editing and sound rules onto new footage. |
| Local skill `sound-effects` (installed) | — | Cue list, beat-grid cuts, CC0 SFX library, loudness-checked mix |
| [Vincentwei1021/video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) | 26k | Remotion shot recipes; more product promos than story |

**Recommended stack to make something like this:**
`what-if-story-scripts` (script) → `cartoon-3d-short` / `claude-animated-shorts` (look, set to 16:9 and 2 min) → an impact-frame post-pass ported from `shader-impact-frames` → the `sound-effects` skill or the VUXXE SFX generator (silence drops, stingers, ring tail) → master to −14 LUFS with true peak ≤ −1 dBTP (fixing the original's clipping).

---

## 8. Reusable recipe (what to copy, what not to)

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
