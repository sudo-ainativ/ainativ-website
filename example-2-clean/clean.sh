#!/bin/sh
# Remove the top-centre white light and the background numerals from example 2.
#
# How it works (per frame):
#   1. texture mask  - the numerals are fine, high-contrast glyphs; the dome and
#                      its rim are smooth. |Y - blur(Y)| finds the glyphs, then it
#                      is spread and feathered into a soft region mask.
#   2. glow mask     - the bright wash behind the numerals (heavily blurred luma).
#   3. both masks are combined and the masked area is replaced with a flat dark
#      tone that matches the inside of the dome, so the light and the numbers go
#      away while the dome, its rim and their motion are kept.
#
# Usage: ./clean.sh [input] [output] [extra ffmpeg args...]
#   ./clean.sh                                  -> full 1080p render
#   ./clean.sh src/original.mp4 /tmp/t.png -ss 5 -frames:v 1   -> single test frame

FF="$HOME/.local/ffmpeg/ffmpeg-7.0.2-amd64-static/ffmpeg"
IN="${1:-src/original.mp4}"
OUT="${2:-example-2-clean.mp4}"
[ $# -ge 2 ] && shift 2 || set --

# Tunables
TEX_LO=3       # glyph energy where the mask starts (0-255)
TEX_HI=7       # glyph energy where the mask is fully on
GLOW_LO=70     # blurred luma where the glow mask starts
GLOW_HI=120    # blurred luma where the glow mask is fully on
FILL=0x101214  # replacement tone (dark, matches the dome interior)
DUR=10.041667  # clip length; the colour source and output are capped to this

GRAPH="
[0:v]format=gbrp,split=3[orig][a][g];
[a]format=gray,split[y][yb0];
[yb0]gblur=sigma=2[yb];
[y][yb]blend=all_mode=difference,gblur=sigma=22,
  lut=y='clip((val-$TEX_LO)*255/($TEX_HI-$TEX_LO),0,255)',
  gblur=sigma=14[tex];
[g]format=gray,gblur=sigma=50,
  lut=y='clip((val-$GLOW_LO)*255/($GLOW_HI-$GLOW_LO),0,255)'[glow];
[tex][glow]blend=all_mode=lighten,format=gbrp[mask];
color=c=$FILL:s=1920x1080:r=24:d=$DUR,format=gbrp[fill];
[orig][fill][mask]maskedmerge,format=yuv420p[out]
"

exec "$FF" -hide_banner -v error -y -i "$IN" "$@" -filter_complex "$GRAPH" -map "[out]" \
  -t "$DUR" -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -an "$OUT"
