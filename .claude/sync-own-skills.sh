#!/bin/sh
# Refreshes Silvia's own skills in .claude/skills from her Claude account copies,
# when this session has them (they sync to ~/.claude/skills/synced/<id>/<skill>).
# Run it after Silvia changes one of these skills, then commit the result.
SKILLS="on-page-seo off-page-seo seo-geo-aeo website-conversion buyer-psychology-and-objections humanizer grill-me irresistible-offer-creator creative-thinking sn-cleaning-conversion sn-cleaning-website-agent sn-cleaning-services-quote google-business-profile"
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 1
found=0
for s in $SKILLS; do
  src=$(ls -d "$HOME"/.claude/skills/synced/*/"$s" 2>/dev/null | head -1)
  [ -n "$src" ] || { echo "not synced in this session: $s"; continue; }
  rm -rf ".claude/skills/$s" && cp -R "$src" ".claude/skills/$s" && found=$((found+1))
done
echo "Refreshed $found skills. Check git diff .claude/skills, then commit."
