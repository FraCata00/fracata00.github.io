#!/bin/sh
# Lints the file that Claude has just edited. Exit code 2 sends the errors back
# to Claude, which corrects them before going on.
file=$(jq -r '.tool_input.file_path // empty')
cd "$CLAUDE_PROJECT_DIR" || exit 0

case "$file" in
  "$CLAUDE_PROJECT_DIR"/*.js | "$CLAUDE_PROJECT_DIR"/*.vue) ;;
  *) exit 0 ;;
esac

# Only errors: en.js and it.js are edited one at a time, so their keys are
# compared by `npm run lint`, not here.
npx --no-install eslint --quiet --no-warn-ignored "$file" >&2 || exit 2
