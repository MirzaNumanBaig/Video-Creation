# Master log

One line per action: `- <date> · <agent> · <what> · <result>`

- 2026-11-27 · master · Created registry, 10 liaison agents, CLI and handoff queue; linked 10 repos + 1 vendored kit · see docs/ARCHITECTURE.md
- 2026-11-27 · master · Installed 13 ig-* and 11 yt-* skills into .claude/skills via scripts/install-skills.sh · hookscore smoke test OK
- 2026-11-27 · video-liaison · reel-studio-kit: npm install, typecheck OK, demo rendered 1080x1920 15.2s (BROWSER_EXECUTABLE=/opt/pw-browsers/chromium) · caption sync (Whisper) and voice not yet set up
- 2026-11-27 · video-liaison · Added free Piper voice provider + Whisper captions to reel-studio-kit; demo rendered with real voice (13.7s, h264+aac), self-check clean, contact sheet viewed · no paid APIs per owner
- 2026-11-27 · video-liaison · Vendored remotion-captioneer styles (14 styles, 23 presets, MIT) into reel-studio-kit/src/captioneer + StyledCaptions + CaptionGallery; demo variants Cap-TikTok/Cap-Bounce rendered, self-check clean, contact sheet viewed
- 2026-11-27 · video-liaison · From awesome-claude-video-skills installed explainroo, paper-reel, remotion-skills as submodules + linked skills. explainroo verified end to end on Linux (voice 69s, check, render, verify passed). paper-reel installed but doctor shows whisper-cli/kokoro/model/fonts missing (macOS-oriented), not ported
- 2026-11-27 · master · added subtle (39 caption styles, local) as submodule + skill link; doctor ok, 1 test render ok (59 s, no key) · pending: style sheet
- 2026-11-29 · master · linked awesome-claude-video-skills as submodule (f60a4a0, 570 entries, 44 MB) · catalogue only, nothing to run
- 2026-11-29 · master · wrote docs/VIDEO-SKILLS-GUIDE.md (67 skill files from 15 repos, from SKILL.md text, none run) and docs/AWESOME-ALL-570.md · nothing installed
- 2026-11-29 · master · installed 15 repos from the awesome list as submodules (2 more pinned, not downloaded), linked 70 skills total, scanned: nothing malicious, paid paths blocked by rule · no test renders yet
- 2026-11-29 · video-liaison · ran claude-animation-skills/minecraft end to end (4 s clip, 3m40s render, software WebGL) · needed hyperframes installed with --ignore-scripts (onnxruntime download blocked); fix saved in scripts/hf-shim
- 2026-11-29 · video-liaison · rendered 7 claude-animation-skills clips from the hush story (minecraft, low-poly, graph, dan-koe, minimalistic-graphics, map-route, breakdown), all pass, silent 4 s clips · files in scratchpad, not in repo; kurzgesagt skipped (fixed planet scene)
- 2026-11-29 · video-liaison · pixel-art hush story rendered (22.7 s, voice, 1920x1080) + demos of pixel-art, paper-cutout run; sources in stories/hush
- 2026-11-29 · video-liaison · hush story rendered in pixel-art, paper-cutout, whiteboard (22.7 s each, Piper voice); demos run for anime-cel; painted-animation demo failed; crayon needs rsync shim
