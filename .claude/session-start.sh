#!/bin/sh
# Runs by itself at the start of every Claude session on this repo
# (typed, scheduled or started through the API), from .claude/settings.json.
# The design and Superpowers skills are committed in .claude/skills, so only
# the Graphify code map needs building here. It never stops the session.
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

# Fallback: if the skills folder is missing (very old checkout), fetch them.
[ -d .claude/skills/impeccable ] || sh .claude/install-design-skills.sh >/dev/null 2>&1 || true

# Graphify code map (free, local, a few seconds)
if ! command -v graphify >/dev/null 2>&1; then
  pip install --break-system-packages -q graphifyy >/dev/null 2>&1 || pip install -q graphifyy >/dev/null 2>&1 || true
fi
if command -v graphify >/dev/null 2>&1 && graphify update . >/dev/null 2>&1; then
  echo "Graphify code map is ready (graphify-out/GRAPH_REPORT.md). Before any work on the site, load these skills with the Skill tool: on-page-seo, sn-cleaning-conversion, website-conversion, buyer-psychology-and-objections, impeccable, taste-skill, hallmark, frontend-design (see CLAUDE.md)."
else
  echo "Graphify could not be built this session; read the code directly. Before any work on the site, load these skills with the Skill tool: on-page-seo, sn-cleaning-conversion, website-conversion, buyer-psychology-and-objections, impeccable, taste-skill, hallmark, frontend-design (see CLAUDE.md)."
fi
exit 0
