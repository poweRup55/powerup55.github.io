#!/usr/bin/env bash
# Generates abstract placeholder "works" into scripts/source/ so the site has
# something to show until real work is added. Then run: npm run loops
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p scripts/source
D=6
grain="noise=alls=6:allf=t,format=yuv420p"
gen () { # name, lavfi source, extra filters
  ffmpeg -loglevel error -y -f lavfi -i "$2" -t $D -vf "$3,$grain" -c:v libx264 -crf 18 "scripts/source/$1.mp4"
  echo "  $1"
}
gen "after-hours"   "gradients=s=1920x1080:c0=0x1a0b2e:c1=0xff5a1f:c2=0x111111:c3=0xffb38a:n=4:speed=0.02:r=30" "gblur=sigma=30"
gen "soft-machine"  "mandelbrot=s=1080x1920:r=30:start_scale=1.5:end_scale=0.0001:end_pts=60" "hue=s=0,eq=contrast=1.3"
gen "colony"        "life=s=270x270:r=12:mold=10:life_color=0xe8e8e8:death_color=0x0a0a0a:mold_color=0x2a2a2a:ratio=0.3" "scale=1080:1080:flags=neighbor,fps=30,gblur=sigma=2"
gen "blue-hour"     "gradients=s=1920x1080:c0=0x020617:c1=0x1e3a8a:c2=0x93c5fd:c3=0x0b0b0b:n=4:speed=0.025:r=30" "gblur=sigma=40"
gen "fold"          "sierpinski=s=1080x1350:r=30:type=triangle:jump=50" "hue=s=0,negate,eq=brightness=-0.3"
gen "interference"  "zoneplate=s=1920x1080:r=30:kt2=2:kx2=256:ky2=256:k0=64" "hue=s=0,gblur=sigma=1.5"
gen "rule-30"       "cellauto=s=270x480:r=15:rule=30:random_fill_ratio=0.5:scroll=1" "scale=1080:1920:flags=neighbor,fps=30,negate"
gen "blush"         "gradients=s=1080x1080:c0=0x3b0a1e:c1=0xff7eb6:c2=0x0a0a0a:c3=0xffd6e7:n=4:speed=0.03:r=30:type=radial" "gblur=sigma=35"
gen "tide"          "color=c=black:s=1920x1080:r=30" "geq=lum='128+110*sin(X/40+T*2+sin(Y/90+T))':cb=128:cr=128,gblur=sigma=3"
gen "ember"         "life=s=216x270:r=12:mold=25:life_color=0xffa14a:death_color=0x080402:mold_color=0x5a1e00:ratio=0.25" "scale=1080:1350:flags=neighbor,fps=30,gblur=sigma=1"
