#!/usr/bin/env bash
set -euo pipefail

# Converts root-relative file paths (e.g. /assets/..., /msme-logo.png) inside
# static files in a build directory into relative paths based on file depth.

DOCS_DIR="${1:-docs}"

if [[ ! -d "$DOCS_DIR" ]]; then
  echo "Error: directory '$DOCS_DIR' not found." >&2
  exit 1
fi

DOCS_DIR="$(cd "$DOCS_DIR" && pwd)"

escape_ere() {
  printf '%s' "$1" | sed 's/[][\.^$*+?(){}|\\]/\\&/g'
}

escape_sed_repl() {
  printf '%s' "$1" | sed 's/[\\&|]/\\&/g'
}

# Index every actual file inside DOCS_DIR so we only rewrite real file paths
# (ignoring route links like "/", "/terms", comments "//", external URLs, etc.).
declare -a TARGET_FILES=()
while IFS= read -r -d '' file; do
  TARGET_FILES+=("${file#"$DOCS_DIR"/}")
done < <(find "$DOCS_DIR" -type f -print0)

if [[ ${#TARGET_FILES[@]} -eq 0 ]]; then
  echo "No files found in '$DOCS_DIR'."
  exit 0
fi

sed_script="$(mktemp)"
trap 'rm -f "$sed_script"' EXIT

updated_count=0

while IFS= read -r -d '' file; do
  # JS bundles execute in the context of the HTML document URL (typically root),
  # not relative to docs/assets/. HTML, CSS, and other static files resolve
  # relative to their own directory.
  case "$file" in
    *.js|*.mjs)
      base_dir="$DOCS_DIR"
      ;;
    *)
      base_dir="$(dirname "$file")"
      ;;
  esac

  : > "$sed_script"

  for target in "${TARGET_FILES[@]}"; do
    if grep -Fq -- "/$target" "$file"; then
      rel_path="$(realpath --relative-to="$base_dir" "$DOCS_DIR/$target")"
      esc_target="$(escape_ere "$target")"
      esc_rel="$(escape_sed_repl "$rel_path")"
      printf 's|(["\x27`(])/%s([)"\x27`?#])|\\1%s\\2|g\n' \
        "$esc_target" "$esc_rel" >> "$sed_script"
    fi
  done

  if [[ -s "$sed_script" ]]; then
    sed -E -i -f "$sed_script" "$file"
    updated_count=$((updated_count + 1))
    echo "Updated: ${file#"$DOCS_DIR"/}"
  fi
done < <(
  find "$DOCS_DIR" -type f \( \
    -name '*.html' -o \
    -name '*.htm' -o \
    -name '*.css' -o \
    -name '*.js' -o \
    -name '*.mjs' -o \
    -name '*.json' -o \
    -name '*.svg' -o \
    -name '*.xml' -o \
    -name '*.txt' -o \
    -name '*.webmanifest' \
  \) -print0
)

echo "Done. Updated $updated_count file(s) in '$DOCS_DIR'."
