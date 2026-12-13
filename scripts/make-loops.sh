#!/usr/bin/env bash
# Turn source videos into web loops for the collage.
#
#   Put videos in scripts/source/   (name = slug, e.g. nike-spot.mp4)
#   npm run loops
#
# Per video it writes to public/works/:
#   <slug>.mp4     long side 1280px, ~6s, muted, H.264, ≤1.5 Mbps (desktop, ~1 MB)
#   <slug>-sm.mp4  long side 720px, ≤0.7 Mbps                    (phones, ~0.5 MB)
#   <slug>.jpg     poster (first frame of the loop)
#
# Optional env: START=seconds into the video (default 0), DUR=loop length (default 6)
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=${SRC:-scripts/source}
OUT=public/works
START=${START:-0}
DUR=${DUR:-6}
mkdir -p "$OUT"
shopt -s nullglob nocaseglob
for f in "$SRC"/*.{mp4,mov,m4v,webm,mkv}; do
  slug=$(basename "${f%.*}")
  echo "→ $slug"
  for variant in "1280::1500k" "720:-sm:700k"; do
    IFS=: read -r size suffix rate <<< "$variant"
    ffmpeg -loglevel error -y -ss "$START" -t "$DUR" -i "$f" -an \
      -vf "scale='if(gt(iw,ih),$size,-2)':'if(gt(iw,ih),-2,$size)',fps=30,format=yuv420p" \
      -c:v libx264 -preset slow -crf 26 -maxrate "$rate" -bufsize "$rate" -profile:v high -movflags +faststart \
      "$OUT/$slug$suffix.mp4"
  done
  ffmpeg -loglevel error -y -i "$OUT/$slug.mp4" -frames:v 1 -q:v 4 "$OUT/$slug.jpg"
  printf '   %s  %s\n' "$(du -h "$OUT/$slug.mp4" | cut -f1)" "$(du -h "$OUT/$slug-sm.mp4" | cut -f1)"
done
