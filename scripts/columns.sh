#!/bin/bash
# columns.sh out.png <columns> <column-width> tall.png : split a tall picture into columns side by side
set -e
o=$1; n=$2; w=$3; f=$4
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$f"); h=$(( (H + n - 1) / n ))
fc="[0:v]pad=iw:$((h * n))[a];[a]split=$n"; tail=""
for ((i = 0; i < n; i++)); do fc+="[s$i]"; done
for ((i = 0; i < n; i++)); do fc+=";[s$i]crop=iw:$h:0:$((h * i)),scale=$w:-2[c$i]"; tail+="[c$i]"; done
[ "$n" -gt 1 ] && fc+=";${tail}hstack=$n" || fc="scale=$w:-2"
ffmpeg -y -loglevel error -i "$f" -filter_complex "$fc" -frames:v 1 "$o"
