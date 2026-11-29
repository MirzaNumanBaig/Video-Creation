#!/usr/bin/env bash
# Copy the Instagram and YouTube skills from the pinned submodules into .claude/skills/
# (project-local skills must be real files). Re-run after moving a submodule pin.
set -eu
cd "$(dirname "$0")/.."
python3 tools/master.py sync instagram-agent-skill youtube-agent-skill paper-reel explainroo remotion-skills
mkdir -p .claude/skills
for d in repos/instagram-agent-skill/skills/ig-* repos/youtube-agent-skill/skills/yt-*; do
  [ -f "$d/SKILL.md" ] || continue
  rm -rf ".claude/skills/$(basename "$d")"
  cp -r "$d" ".claude/skills/$(basename "$d")"
done
# Video skills stay inside their pinned submodules and are linked in (no copies).
link(){ rm -rf ".claude/skills/$1"; ln -s "$2" ".claude/skills/$1"; }
link paper-reel ../../repos/paper-reel
link explainroo ../../repos/explainroo/skills/explainroo
link remotion-best-practices ../../repos/remotion-skills/skills/remotion-best-practices
link subtle ../../repos/subtle
# Story / animation skills from the awesome list. Linked only when they need no paid service.
# NOT linked on purpose (paid by design): faceless-shorts-creator (ElevenLabs, fal/Seedance), lemo-animi (image model, unverified).
# Pinned but not downloaded (very large): lemo-opuscar, stickman-video-director.
for s in video-clone pixel-art paper-cutout whiteboard painted-animation crayon-storybook anime-cel faceless-explainer embedded-captions talking-head-recut motion-graphics music-to-video; do
  [ -d repos/reelmimic/.claude/skills/$s ] && link $s ../../repos/reelmimic/.claude/skills/$s
done
for d in repos/claude-animation-skills/skills/*/; do b=$(basename "$d"); [ -f "$d/SKILL.md" ] && link "$b" "../../$d"; done
for d in repos/papercut-explainer/skills/papercut-*/; do b=$(basename "$d"); [ -f "$d/SKILL.md" ] && link "$b" "../../$d"; done
for d in repos/riso-windowseat/.claude/skills/riso-*/; do b=$(basename "$d"); [ -f "$d/SKILL.md" ] && link "$b" "../../$d"; done
link what-if-animation ../../repos/what-if-animation
link huashu-art-motion ../../repos/huashu-art-motion
link claude-animation ../../repos/claude-animation-skill/plugins/claude-animation/skills/claude-animation
link story-to-handdrawn-video ../../repos/story-to-handdrawn-video/skill-package/story-to-handdrawn-video
link heditor ../../repos/heditor/skills/heditor
link viralforge ../../repos/viralforge/skills/viralforge
link kinetic-reel ../../repos/opus-video-skills/skills/kinetic-reel
find .claude/skills -name __pycache__ -prune -exec rm -rf {} +
ls .claude/skills | tr '\n' ' '; echo
