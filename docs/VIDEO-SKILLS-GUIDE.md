# Video-creation skills: what each one does and what you get

Scope: 15 repos from the awesome list (`repos/awesome-claude-video-skills`) that fit our plan (animated stories, Reels, reference-video cloning, free voice and captions), **67 skill files in total**, plus 2 repos with no skill file (`purffle-shorts`, `ClaudeAnimationBase`). The other ~550 entries are in `docs/AWESOME-ALL-570.md` as one line each.

**How this was made, and what it is not.** Each entry below comes from the skill's own `SKILL.md` description (read from the repo, not from memory). **I have not installed or run any of them yet.** "You get" is what the skill says it produces. Whether it works on this Linux machine, and how good the output looks, is unproven until we run it. Third-party code is untrusted: clone to a scratch folder, scan for network and exec use, then install.

**Paid-service flag** (our rule: no paid APIs): ⚠ = the skill names a paid or keyed service. Where a free path exists it is noted.

---

## A. Best fit for the plan "copy the style of a reference video"

### `edenfunf/reelmimic`: 36 skills, one big toolkit
Its headline skill is **`video-clone`**: you give it a reference video (a file, screen recording or YouTube link) plus one sentence ("make a similar-style video about X"). It takes the reference apart (cuts and visual style), decides which style family it is, hands over to the matching maker skill, writes a storyboard, animates it, checks it frame by frame, and outputs an MP4. It then revises from your feedback. This is the closest match to what you described. Skill descriptions are partly in Chinese.

**Style makers (each: ask for a video in this look, get an MP4 made in code):**
| Skill | You ask for | You get |
|---|---|---|
| `anime-cel` | a TV-anime style video | cel-shaded characters with line art, big eyes, anime reactions (sweat drop, sparkle eyes), painted skies, school/street/rooftop sets, speed lines, impact frames |
| `crayon-storybook` | a children's picture-book animation | crayon, coloured-pencil and pastel look on cream paper, slow line boil, page-turn transitions, hand-lettered captions |
| `painted-animation` | a watercolour-and-ink cartoon, a lyric or music video | hand-painted animation (p5.js + p5.brush) starring "Clawd" or any character you describe |
| `paper-cutout` | a stop-motion paper cut-out video | construction-paper pieces with torn edges and soft shadows, jointed puppets moving at 12 fps |
| `pixel-art` | a modern pixel-art video | 480x270 art upscaled, limited palettes (day, dusk, night) with dithering, parallax, 16 character expressions, walk cycles |
| `whiteboard` | a doodle or sketch-note explainer | marker lines drawing themselves, a cartoon hand following the pen, handwritten text, two doodle characters (Bo and Mochi), eraser wipes |

**Workflow skills (turn an input into a finished video):**
| Skill | Input | Output |
|---|---|---|
| `faceless-explainer` | an article, notes or a topic | a faceless explainer with visuals invented per scene (type, diagrams, data charts) |
| `product-launch-video` | a product URL, script or brief | a promo or feature-reveal video |
| `pr-to-video` | a GitHub pull request | a changelog or code-change explainer video |
| `music-to-video` | a music track (or one generated from a mood) | a beat-synced lyric video, slideshow or kinetic promo |
| `talking-head-recut` | an existing interview or podcast video | the same clip with timed graphic overlays (titles, lower-thirds, quotes, picture-in-picture) |
| `embedded-captions` | a talking-head video | captions, including styles that sit behind the speaker, from a 35-style catalogue |
| `motion-graphics` | a short motion brief | kinetic text, stat count-ups, charts, logo stings, animated maps or tweets |
| `slideshow` | a topic | a navigable slide deck (not an MP4) |
| `blender-product-film` | a product photo | a premium 3D product film rendered in Blender (needs a GPU for speed) |
| `general-video` | anything that fits no other skill | a custom multi-scene composition |

**Engine and craft skills (not outputs on their own, they make the above better):** `hyperframes` (entry point), `hyperframes-core`, `-animation`, `-audio`, `-cli`, `-creative`, `-keyframes`, `-registry` (about 400 ready-made effects and blocks), `-studio`, `motion-doctrine`, `seam-craft`, `cut-the-curve` (transition techniques), `captions-overlay`, `oversized-cursor`, `media-use` (finds or generates music, sound effects, images and voice), `ffmpeg`, `figma`, `frontend-design`, `remotion-to-hyperframes`.
**Free?** The renderers (p5.js, Canvas, HyperFrames, ffmpeg) are local. `media-use` can call TTS, music and image models: check which before use.

---

## B. Story and character animation skills

### `artemnovitckii/claude-animation-skills`: 11 skills, 3D and flat looks for Reels, no footage needed
| Skill | You ask for | You get |
|---|---|---|
| `minecraft` | a blocky voxel animation | a cottage that builds itself from about 165 bouncing blocks, window lights, smoke, a pixel-font word (three.js) |
| `low-poly` | a PS1/N64-era low-poly short | chunky pixels, wobbly vertices, dithering, small yellow captions. The built-in scene is a dog waiting at a train platform |
| `zach-3d-films` / `zach-d-films` | a 3D cartoon "what if" explainer | procedural cartoon people and props, slow-motion impacts, whip cuts, 1 to 3 word captions timed to voice |
| `stick-figure` | an explainer from a question | 30 to 45 s, stick people in a bright cartoon world, constant camera motion, cartoon sound effects, captions timed word by word |
| `kurzgesagt` | a space explainer shot | flat-vector planets, stars and label tags |
| `breakdown` | a "what's inside" teardown | a 3D exploded phone with labelled parts |
| `map-route` | an animated route | a 3D map with a self-drawing route, pin and ETA card |
| `graph` | a growth chart | a line that draws itself and a big counting number |
| `dan-koe`, `minimalistic-graphics` | calm black-and-white motion | line-art trees or steps with one moving dot and one lowercase line |

This is the nearest thing to the Roblox-style 3D feel of your references (voxel and low-poly), with our own characters. Several skills copy a named creator's look ("Dan Koe style", "Zack D. Films style"): use the look as inspiration only, not as a clone.

### `kelano86/what-if-animation`: 1 skill
Give one topic line ("What if you could rewind 10 seconds?"). It writes the script on a seven-beat "What If" formula, voices it, lays out a shot list, renders a storyboard of stills and self-checks it before animating, then animates a dusk-lit stick-figure episode. ⚠ It uses ElevenLabs for the voice: we would swap in our free Piper/Kokoro voice. It is the closest to your "story with a rule and a twist" flow.

### `kaomei/stickman-video-director`: 1 skill, 8,800 stars
Turns a topic, article or script into stickman videos (explainers, short stories, faceless YouTube/Shorts/TikTok) in styles from minimal line art and retro TV to pixel art, rubber-hose and meme animation. It has a "Model Engine" (storyboards and prompts, or generation with tools you authorise, possibly paid) and a "Code Engine" (renders in code). The repo is large (2,236 files).

### `lemomo-ai/lemo-opuscar` (2 skill files) and `lemo-animi` (1)
- `lemo-opuscar`: a library of 99 film styles made in code (oil painting, watercolour, ukiyo-e, satellite briefing, exploded teardown and more). You name a style and a subject, you get a short film.
- `lemo-animi`: a stop-motion short from one line, in one of eight material styles. It asks for all missing choices first. ⚠ The puppets are drawn by an image model: check whether that is paid.

### `alchaincyf/huashu-art-motion`: 1 skill (Chinese description)
Art-animation skill: 36 ready art styles plus 16 transferable research recipes, 9 explainer-animation grammars (8 renderable to a voice-over). Includes whole-video reference code and a framing check.

### `buildwithhanif/claude-animation-skill`: 1 skill
Hand-drawn 2D animation in JavaScript: storybook and textured-editorial illustration, brush-ink and watercolour explainers. Rendered frame-exact with node canvas and ffmpeg, with synthesised sound (no outside service named).

### `gnipbao/story-to-handdrawn-video`: 1 skill
Chinese story text, or ordered images, into a silent hand-drawn Remotion video. 327 built-in assets (297 style recipes, 30 palettes), a 30-style menu, and reference-image style analysis. Output is silent: you add our voice.

### `JohnHeibel/ClaudeAnimationBase` (no skill file)
A starter kit: p5.js + p5.brush code, the Clawd character with 31 acted emotions and a guide for the model. Its approach is what `painted-animation` (above) packages.

---

## C. Cut-paper and papercut reels

### `0xS4N4TG/papercut-explainer`: 9 skills, a full pipeline for short vertical cut-paper explainers
You run them in order, or `papercut-explainer` runs them all from a link.
| Skill | Does |
|---|---|
| `papercut-strategy` | picks the topic, one familiar format, audience level and a comment-keyword call to action; studies competitor reels; reviews a posted reel afterwards |
| `papercut-script` | researches facts from a link, writes a 75-95 word script on a 10-beat structure with a humour pass |
| `papercut-hook` | five scored hook variants, the frame-0 cover title |
| `papercut-storyboard` | a camera and cut table, frame-level events on stressed words, a sound-effect plan |
| `papercut-voice` | voices it three ways: local Qwen3-TTS (free), your own recording, or a placeholder |
| `papercut-build` | scaffolds the project, builds scenes with parallel agents, renders the MP4 |
| `papercut-qa` | contact sheets and a checklist, then a delivery summary |
| `papercut-setup` | installs and checks the toolchain |

It has the strongest "strategy, script, hook, QA" workflow of the set, and a local voice option. Compare with `paper-reel` (already in our repo).

---

## D. Faceless Shorts and editing

### `hassancs91/claude-faceless-shorts-creator`: 5 skills
`make-short` (a ~40 s TSX short from a topic ⚠ ElevenLabs voice), `make-ai-short` (generative video from a locked character ⚠ fal/Seedance, paid), `make-vox` (layered-collage documentary style), `suggest-sfx` (proposes and previews sound effects), `vidtsx-2d-generator` (a 2D shot or title card in Remotion). Good structure, but its voice and generative-video paths are paid.

### `pycodebr/heditor`: 1 skill
Edits a talking-head, class, live or podcast video into a vertical Reel or a long video: pauses removed, chapters, captions or SRT, lower thirds, intro and end cards, sound design, in a named style.

### `fendouai/ViralForge`: 1 skill
Give it a viral short (Douyin, TikTok, Xiaohongshu, YouTube Shorts). It writes a "DNA report" on why it works, replicates the structure for a different product or script, and generates 10 costed variants. Useful for our analyse-then-recreate step; the Instagram agent skills cover the analysis side too.

### `Chamanrajragu/purffle-shorts` (no skill file)
A free open-source Python YouTube Shorts generator and faceless video maker that works with any LLM. It is a program, not a skill pack.

---

## E. Others read but off-plan
`sevenevesai/riso-windowseat` (3 skills: `riso-film`, `riso-score`, `riso-still`) makes risograph-print-look films and stills with a sound score. `tuzhechen2005/opus-video-skills` (2 skills): `kinetic-reel` (bold kinetic type, three.js, beat-locked score) and `painted-animation` (same as above).

---

## What this means for your plan
1. **Analyse trending videos:** use the Instagram skills we already have (`ig-viral`, `ig-audit`); `ViralForge` and `video-clone` can take a reference video apart as well.
2. **Make similar videos:** the best candidates are `video-clone` + the six style makers (reelmimic), `claude-animation-skills` (voxel and low-poly 3D), and `what-if-animation` (story formula). Clay-meets-pixel from our earlier test maps to `pixel-art` and `paper-cutout` plus a post-process.
3. **Voice:** nearly every pipeline here assumes ElevenLabs or a similar paid voice. We keep our free Piper/Kokoro voices and wire your voice-over skills in as the one place voices come from.
4. **Instagram agent runs the account; I act as the backend developer:** the Instagram agent (`social-liaison`) writes scripts and captions, hands a story brief to `video-liaison` through a handoff, and nothing is posted without your approval.

## Next, if you approve
Install `reelmimic` and `claude-animation-skills` as pinned submodules, run `doctor`/setup on Linux, then make one test video per skill and show you the output.
