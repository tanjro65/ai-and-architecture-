#!/usr/bin/env bash
# Two-pass loudness master for YouTube: -14 LUFS integrated, true peak <= -1 dBTP.
# (The reference video hit -14.1 LUFS but peaked at +0.7 dBTP, i.e. it clipped. Don't copy that.)
# Usage: ./master_loudness.sh in.mp4 out.mp4 [target_lufs=-14] [true_peak=-1]
set -euo pipefail
IN="$1"; OUT="$2"; I="${3:--14}"; TP="${4:--1}"; LRA=7
J=$(ffmpeg -hide_banner -i "$IN" -af "loudnorm=I=$I:TP=$TP:LRA=$LRA:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i "$IN" -c:v copy -c:a aac -b:a 192k -ar 48000 -af \
 "loudnorm=I=$I:TP=$TP:LRA=$LRA:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true" "$OUT"
echo "Result:"; ffmpeg -hide_banner -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
