#!/usr/bin/env bash
# Turn a finished video into the file the popup plays, so the work is watched on
# this site and never on Instagram, Facebook, YouTube or Vimeo.
#
#   bash scripts/make-full.sh <video> <slug>
#
# Writes public/works/full/<slug>.mp4: long side 1280px, with sound, H.264,
# ≤1.8 Mbps. Then set full: "/works/full/<slug>.mp4" in content/works.ts.
# GitHub refuses files over 100 MB.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/works/full
ffmpeg -nostdin -loglevel error -y -i "$1" -map 0:v:0 -map 0:a:0? \
  -vf "scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))',format=yuv420p" \
  -c:v libx264 -preset slow -crf 24 -maxrate 1800k -bufsize 3600k -profile:v high \
  -c:a aac -b:a 128k -ac 2 -movflags +faststart "public/works/full/$2.mp4"
