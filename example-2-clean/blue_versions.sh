#!/bin/sh
# Render the three blue colourways of example-2-no-numbers.mp4.
#   cinematic : ramp + cinematic.html sky haze + vignette + navy floor + grain
#   signal    : ramp only (clean, vivid)
#   midnight  : ramp + vignette
# Usage: ./blue_versions.sh [cinematic|signal|midnight ...]   (default: all three)
set -e
FF="$HOME/.local/ffmpeg/ffmpeg-7.0.2-amd64-static/ffmpeg"
IN=example-2-no-numbers.mp4

python3 make_blue_versions.py
python3 make_cinematic_blue.py >/dev/null   # refreshes luts/sky.ppm + luts/vignette.pgm

ENC="-frames:v 241 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -movflags +faststart -an"
LUTF="format=gbrpf32le,lut3d=interp=tetrahedral:file"

render() {
  case "$1" in
    cinematic)
      "$FF" -hide_banner -v error -y -i "$IN" -loop 1 -i luts/sky.ppm -loop 1 -i luts/vignette.pgm -filter_complex "
        [0:v]$LUTF=luts/cinematic.cube,format=gbrp[v];
        [1:v]scale=1920:1080:flags=bicubic,format=gbrp[sky];
        [2:v]scale=1920:1080:flags=bicubic,format=gbrp[vig];
        [v][sky]blend=all_mode=lighten[a];
        [a][vig]blend=all_mode=multiply[b];
        color=c=0x010408:s=1920x1080:r=24:d=10.041667,format=gbrp[floor];
        [b][floor]blend=all_mode=lighten,format=yuv420p[out]" \
        -map "[out]" $ENC example-2-light-cinematic-blue.mp4
      # Optional baked-grain copy (large file, ~70 MB): GRAIN=1 ./blue_versions.sh cinematic
      if [ "${GRAIN:-0}" = 1 ]; then
        "$FF" -hide_banner -v error -y -i example-2-light-cinematic-blue.mp4 -vf "noise=c0s=9:c0f=t+u" \
          $ENC -tune grain example-2-light-cinematic-blue-grain.mp4
      fi ;;
    signal)
      "$FF" -hide_banner -v error -y -i "$IN" -vf "$LUTF=luts/signal.cube,format=yuv420p" \
        $ENC example-2-light-signal-blue.mp4 ;;
    midnight)
      "$FF" -hide_banner -v error -y -i "$IN" -loop 1 -i luts/vignette.pgm -filter_complex "
        [0:v]$LUTF=luts/midnight.cube,format=gbrp[v];
        [1:v]scale=1920:1080:flags=bicubic,format=gbrp[vig];
        [v][vig]blend=all_mode=multiply,format=yuv420p[out]" \
        -map "[out]" $ENC example-2-light-midnight-blue.mp4 ;;
  esac
  echo "ok $1"
}

for v in ${*:-cinematic signal midnight}; do render "$v"; done
