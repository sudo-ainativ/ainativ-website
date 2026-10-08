#!/bin/sh
# Cleaned example 2 -> cinematic.html "Layers" blue (dark mode).
#   1. luma -> NAVY..MID ramp (luts/cinematic-blue.cube)
#   2. lighten with the navy sky + haze gradient (luts/sky.ppm)
#   3. multiply by the vignette (luts/vignette.pgm)
#   4. floor at DEEP*0.6, then luma-only film grain
set -e
FF="$HOME/.local/ffmpeg/ffmpeg-7.0.2-amd64-static/ffmpeg"
IN="${1:-example-2-clean.mp4}"
OUT="${2:-example-2-cinematic-blue.mp4}"
DUR=10.041667

python3 make_cinematic_blue.py

GRAPH="
[0:v]format=gbrpf32le,lut3d=file=luts/cinematic-blue.cube:interp=tetrahedral,format=gbrp[v];
[1:v]scale=1920:1080:flags=bicubic,format=gbrp[sky];
[2:v]scale=1920:1080:flags=bicubic,format=gbrp[vig];
[v][sky]blend=all_mode=lighten[a];
[a][vig]blend=all_mode=multiply[b];
color=c=0x010408:s=1920x1080:r=24:d=$DUR,format=gbrp[floor];
[b][floor]blend=all_mode=lighten,format=yuv420p,noise=c0s=9:c0f=t+u[out]
"

# Frame-exact length (241 frames). Moving grain is costly to encode, so the
# CRF is a bit higher and the bitrate is capped.
exec "$FF" -hide_banner -v error -y -i "$IN" -loop 1 -i luts/sky.ppm -loop 1 -i luts/vignette.pgm \
  -filter_complex "$GRAPH" -map "[out]" -frames:v 241 \
  -c:v libx264 -preset medium -crf 20 -tune grain \
  -pix_fmt yuv420p -movflags +faststart -an "$OUT"
