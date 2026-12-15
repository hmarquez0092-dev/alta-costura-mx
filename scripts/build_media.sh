#!/bin/bash
# Builds optimized media derivatives from /tmp/src into /app/frontend/public/media
set -e
S=/tmp/src
O=/app/frontend/public/media
mkdir -p $O/video $O/poster $O/still $O/brand

enc() { # name input-filter-args width
  local name=$1; shift
  ffmpeg -v error -y "$@" -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 -deadline good -cpu-used 4 -pix_fmt yuv420p $O/video/$name.webm
  ffmpeg -v error -y "$@" -an -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -movflags +faststart $O/video/$name.mp4
  ffmpeg -v error -y -i $O/video/$name.mp4 -frames:v 1 -q:v 80 $O/poster/$name.webp
}

# Hero film: C bodice close-up -> fabric/light movement -> full silhouette (crossfaded)
enc hero-film -i $S/c.mp4 -filter_complex "\
[0:v]trim=11.4:14.6,setpts=PTS-STARTPTS,scale=720:1280,fps=30[a];\
[0:v]trim=2.0:5.2,setpts=PTS-STARTPTS,scale=720:1280,fps=30[b];\
[0:v]trim=5.0:8.6,setpts=PTS-STARTPTS,scale=720:1280,fps=30[c];\
[a][b]xfade=transition=fade:duration=0.6:offset=2.6[ab];\
[ab][c]xfade=transition=fade:duration=0.6:offset=5.2,format=yuv420p[v]" -map "[v]"

# Loops (6-12s)
enc firma-negro -ss 2.5 -t 8.5 -i $S/a.mp4 -vf "scale=540:960,fps=30"
enc cristal-plata -ss 0 -t 9 -i $S/b.mp4 -vf "scale=540:960,fps=30"
enc cristal-giro -ss 9 -t 9 -i $S/b.mp4 -vf "scale=540:960,fps=30"
enc fuego-rojo -ss 4.8 -t 7 -i $S/c.mp4 -vf "scale=540:960,fps=30"
enc corona-roja -ss 0 -t 8 -i $S/d.mp4 -vf "scale=540:960,fps=30"

# Scroll-scrubbed angle stills from B (front, three-quarter, back, full)
i=1; for t in 5.2 8.2 10.4 14.6; do
  ffmpeg -v error -y -ss $t -i $S/b.mp4 -frames:v 1 -vf "scale=720:1280" -q:v 82 $O/still/angulo-0$i.webp; i=$((i+1)); done
# Close-up stills
ffmpeg -v error -y -ss 9.2 -i $S/c.mp4 -frames:v 1 -q:v 82 $O/still/detalle-fuego.webp
ffmpeg -v error -y -ss 6.2 -i $S/d.mp4 -frames:v 1 -q:v 82 $O/still/detalle-corona.webp
ffmpeg -v error -y -ss 4.0 -i $S/a.mp4 -frames:v 1 -q:v 82 $O/still/silueta-negro.webp
echo DONE
ls -la $O/video $O/poster $O/still
