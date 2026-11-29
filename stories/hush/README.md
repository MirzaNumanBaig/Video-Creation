# The "hush" test story

A condensed, retold cut of the first reference video (the owner's private reference; do not publish as-is, make an original story before posting).
- `script.txt`: the 90-word narration (22.7 s).
- `vo.words.json`: word timings. The voice is Piper `en_US-ryan-medium`, made with `vendor/reel-studio-kit/.venv-tts`; regenerate with `scripts/alt-voice` + Whisper.
- Per-skill scene sources live in `stories/hush/<skill>/`. Finished videos go to `outputs/<skill>.mp4` (git-ignored, large).
Naming: `outputs/<skill>.mp4` = the hush story in that skill; `outputs/<skill>-demo.mp4` = the skill's own built-in demo.
