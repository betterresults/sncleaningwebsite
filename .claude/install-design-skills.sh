#!/bin/sh
# Installs the shared design skills into .claude/skills for this session.
# Pinned versions, free, nothing is committed (see .gitignore).
set -e
DEST=".claude/skills"
mkdir -p "$DEST"
fetch() {
  repo="$1"; sha="$2"; dir="/tmp/design-skills/$3"
  if [ ! -d "$dir/.git" ]; then
    mkdir -p "$dir"
    git -C "$dir" init -q
    git -C "$dir" fetch -q --depth 1 "https://github.com/$repo" "$sha"
    git -C "$dir" checkout -q FETCH_HEAD
  fi
}
copy() { [ -d "$DEST/$2" ] || cp -R "$1" "$DEST/$2"; }

fetch anthropics/skills c82f95bc9d46711013adb11f692bcd915f559ce0 anthropic
fetch leonxlnx/taste-skill 952435f63acece7d2fcb4b4d3c1786c1c43603e0 taste
fetch pbakaus/impeccable ea6c368455ab63a77ae59aabe933fa560691c019 impeccable
fetch nextlevelbuilder/ui-ux-pro-max-skill 95b29e8302d486bb41278b3e0d3602637d7e059a uiux
fetch kylezantos/design-motion-principles 4a9ca879f24a361f4dca4174fe2da0f67b5ddee3 motion
fetch Manavarya09/design-extract a6e441460743aa0db478f01363b2c6876bbd761e extract
fetch Nutlope/hallmark 04977e15f3dfd6ee4b74c887dac3eb52665d6c92 hallmark
fetch heydamir/unslop 896748a3220f50b16070b065941d9abba9e9b4f3 unslop

fetch obra/superpowers 522986dabe61efd8bee711a6ffe30df679cf6195 superpowers

copy /tmp/design-skills/anthropic/skills/frontend-design frontend-design
copy /tmp/design-skills/taste/skills/taste-skill taste-skill
copy /tmp/design-skills/impeccable/.claude/skills/impeccable impeccable
copy /tmp/design-skills/uiux/.claude/skills/ui-ux-pro-max ui-ux-pro-max
copy /tmp/design-skills/motion/skills/design-motion-principles design-motion-principles
copy /tmp/design-skills/anthropic/skills/webapp-testing webapp-testing
copy /tmp/design-skills/extract/skills/extract-design extract-design
copy /tmp/design-skills/hallmark/skills/hallmark hallmark
copy /tmp/design-skills/unslop/skills/unslop unslop

# Superpowers (obra, MIT): planning, debugging and checking workflow
for s in brainstorming diagnosing-superpowers dispatching-parallel-agents executing-plans finishing-a-development-branch receiving-code-review requesting-code-review subagent-driven-development systematic-debugging test-driven-development using-git-worktrees using-superpowers verification-before-completion writing-plans writing-skills; do copy /tmp/design-skills/superpowers/skills/$s $s; done
echo "Design skills ready in $DEST"
