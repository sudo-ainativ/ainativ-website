#!/bin/sh
# Example 2: remove ONLY the background numerals, keep the white light.
#
# Same detection mask as clean.sh (glyph texture + bright glow region), but the
# masked area is filled with a heavily blurred copy of the same frame instead of
# a flat dark tone. The blur is larger than the glyphs, so the digits vanish,
# while the light keeps its original brightness, shape and motion.
#
# Usage: ./clean_keep_light.sh [input] [output] [extra ffmpeg args...]
#   ./clean_keep_light.sh src/original.mp4 /tmp/t.png -ss 5 -frames:v 1   -> test frame

FF="$HOME/.local/ffmpeg/ffmpeg-7.0.2-amd64-static/ffmpeg"
IN="${1:-src/original.mp4}"
OUT="${2:-example-2-no-numbers.mp4}"
[ $# -ge 2 ] && shift 2 || set --

TEX_LO=3; TEX_HI=7        # glyph-texture mask ramp (same as clean.sh)
GLOW_LO=70; GLOW_HI=120   # bright-region mask ramp (same as clean.sh)
SMOOTH=16                 # blur radius for the fill; must exceed glyph size

GRAPH="
[0:v]format=gbrp,split=4[orig][a][g][f];
[a]format=gray,split[y][yb0];
[yb0]gblur=sigma=2[yb];
[y][yb]blend=all_mode=difference,gblur=sigma=22,
  lut=y='clip((val-$TEX_LO)*255/($TEX_HI-$TEX_LO),0,255)',
  gblur=sigma=14[tex];
[g]format=gray,gblur=sigma=50,
  lut=y='clip((val-$GLOW_LO)*255/($GLOW_HI-$GLOW_LO),0,255)'[glow];
[tex][glow]blend=all_mode=lighten,format=gbrp[mask];
[f]gblur=sigma=$SMOOTH:steps=3[fill];
[orig][fill][mask]maskedmerge,format=yuv420p[out]
"

case "$OUT" in
  *.png|*.jpg|*.raw|*.gray) ENC="" ;;
  *) ENC="-frames:v 241 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -an" ;;
esac

exec "$FF" -hide_banner -v error -y -i "$IN" "$@" -filter_complex "$GRAPH" -map "[out]" $ENC "$OUT"
