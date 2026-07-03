#!/usr/bin/env bash
# Localize all images: download every Wix CDN asset referenced in the HTML
# into images/, then rewrite the HTML to use the local copies.
# Run once from the site folder:  bash fetch_images.sh
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p images files

echo "Collecting CDN URLs..."
urls=$(grep -ohE "https://static\.wixstatic\.com/media/[^\"' )]+" ./*.html css/*.css 2>/dev/null | sort -u)

i=0
while IFS= read -r url; do
  [ -z "$url" ] && continue
  i=$((i+1))
  # stable name from URL hash + extension from final path segment
  hash=$(printf '%s' "$url" | shasum | cut -c1-10)
  ext="${url##*.}"
  case "$ext" in png|jpg|jpeg|webp|gif) ;; *) ext="jpg" ;; esac
  out="images/img_${hash}.${ext}"
  if [ ! -f "$out" ]; then
    echo "  [$i] $out"
    curl -sfL "$url" -o "$out" || { echo "  !! failed: $url"; continue; }
  fi
  # rewrite references (BSD sed on macOS)
  for f in ./*.html; do
    sed -i '' "s|${url}|${out}|g" "$f" 2>/dev/null || sed -i "s|${url}|${out}|g" "$f"
  done
done <<< "$urls"

# Thesis PDF
thesis_url=$(grep -ohE "https://[a-z0-9-]+\.filesusr\.com/[^\"' )]+" ./*.html | head -1 || true)
if [ -n "$thesis_url" ]; then
  echo "Downloading thesis PDF..."
  curl -sfL "$thesis_url" -o files/master-thesis.pdf && \
  for f in ./*.html; do
    sed -i '' "s|${thesis_url}|files/master-thesis.pdf|g" "$f" 2>/dev/null || sed -i "s|${thesis_url}|files/master-thesis.pdf|g" "$f"
  done
fi

echo "Done. $(ls images | wc -l | tr -d ' ') images localized. Review with: open index.html"
