#!/usr/bin/env bash
# Combines slide frames (frames/f-NN.png) with narration (audio/slideNN.wav) into presentation.mp4
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p seg
: > seg/list.txt
n=$(ls frames/f-*.png | wc -l)
for i in $(seq -w 1 "$n"); do
  img="frames/f-$i.png"; wav="audio/slide$i.wav"; out="seg/s$i.mp4"
  if [ ! -f "$out" ] || [ "$img" -nt "$out" ] || [ "$wav" -nt "$out" ]; then
    ffmpeg -y -loglevel error -loop 1 -framerate 25 -i "$img" -i "$wav" \
      -c:v libx264 -preset veryfast -tune stillimage -crf 20 -pix_fmt yuv420p -r 25 \
      -c:a aac -b:a 160k -ar 48000 -ac 2 -shortest -movflags +faststart "$out"
  fi
  echo "file 's$i.mp4'" >> seg/list.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i seg/list.txt -c copy -movflags +faststart presentation.mp4
ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 presentation.mp4
