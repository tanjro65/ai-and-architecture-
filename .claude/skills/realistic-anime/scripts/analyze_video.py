#!/usr/bin/env python3
"""Measure a reference (or your own) video the way the reference analysis was done.

Outputs, into --out:
  metrics.json        cuts, shot-length stats, cuts/min, 10 s density curve,
                      loudness (LUFS/LRA/true peak), digital-silence gaps
  shots/NNN.jpg       one labelled frame per shot; sheet_K.jpg tiles of 24
  spectrogram.png     full-length spectrogram (look for silence bars, tonal beds, rings)
  voices.txt          (optional, needs faster-whisper) per-line transcript with
                      pitch (F0) and loudness, so you can spot different voices

Needs: Python 3.10+, numpy, ffmpeg. Optional: pip install faster-whisper
Usage: python3 analyze_video.py video.mp4 --out analysis/ [--scene 0.30] [--no-transcript]
"""
import argparse, json, os, re, subprocess, wave
import numpy as np


def run(*c, **k):
    return subprocess.run(list(c), capture_output=True, text=True, **k)


def cuts_of(v, thr):
    r = run("ffmpeg", "-hide_banner", "-i", v, "-vf", f"select='gt(scene,{thr})',showinfo", "-an", "-f", "null", "-")
    return [float(x) for x in re.findall(r"pts_time:([\d.]+)", r.stderr)]


def loudness(v):
    r = run("ffmpeg", "-hide_banner", "-i", v, "-af", "ebur128=peak=true", "-f", "null", "-")
    s = r.stderr[r.stderr.rfind("Summary:"):]
    f = lambda p: float(re.search(p, s).group(1)) if re.search(p, s) else None
    return {"integrated_lufs": f(r"I:\s+(-?[\d.]+)"), "lra_lu": f(r"LRA:\s+(-?[\d.]+)"),
            "true_peak_dbtp": f(r"Peak:\s+(-?[\d.]+)")}


def f0(x, sr):
    fs, N = [], 640
    for i in range(0, len(x) - N, 320):
        fr = x[i:i + N] * np.hanning(N)
        if np.sqrt(np.mean(fr ** 2)) < 0.02:
            continue
        ac = np.correlate(fr, fr, "full")[N - 1:]
        lo, hi = sr // 400, sr // 60
        k = lo + np.argmax(ac[lo:hi])
        if ac[k] > 0.4 * ac[0]:
            fs.append(sr / k)
    return float(np.median(fs)) if fs else 0.0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("--out", default="analysis")
    ap.add_argument("--scene", type=float, default=0.30, help="scene-change threshold (lower = more cuts)")
    ap.add_argument("--no-transcript", action="store_true")
    a = ap.parse_args()
    os.makedirs(os.path.join(a.out, "shots"), exist_ok=True)
    dur = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.video).stdout)
    cuts = cuts_of(a.video, a.scene)
    b = [0.0] + cuts + [dur]
    L = np.diff(b)
    # audio (16 kHz mono) for silence + pitch
    wav = os.path.join(a.out, "_a16k.wav")
    run("ffmpeg", "-v", "error", "-y", "-i", a.video, "-ac", "1", "-ar", "16000", wav)
    w = wave.open(wav); sr = 16000
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    hop = 160; e = np.array([np.max(np.abs(x[i:i + hop])) for i in range(0, len(x) - hop, hop)])
    sil, start = [], None
    for i, v in enumerate(e):
        if v < 1e-4 and start is None: start = i
        if v >= 1e-4 and start is not None:
            if (i - start) * hop / sr >= 0.05: sil.append([round(start * hop / sr, 2), round(i * hop / sr, 2)])
            start = None
    m = {"duration_s": dur, "shot_count": len(L), "cuts": [round(c, 3) for c in cuts],
         "median_shot_s": float(np.median(L)), "p10_s": float(np.percentile(L, 10)),
         "p90_s": float(np.percentile(L, 90)), "share_under_1s": float((L < 1).mean()),
         "cuts_per_min": len(cuts) / dur * 60,
         "density_10s_cpm": [sum(t <= c < t + 10 for c in cuts) * 6 for t in range(0, int(dur), 10)],
         "loudness": loudness(a.video), "digital_silences_s": sil}
    json.dump(m, open(os.path.join(a.out, "metrics.json"), "w"), indent=2)
    for i in range(len(L)):
        t = (b[i] + b[i + 1]) / 2
        run("ffmpeg", "-v", "error", "-y", "-ss", f"{t:.2f}", "-i", a.video, "-frames:v", "1", "-vf",
            f"scale=384:-1,drawtext=text='{i + 1:02d} {b[i]:.1f}s':x=5:y=5:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6",
            os.path.join(a.out, "shots", f"{i + 1:03d}.jpg"))
    for k in range(0, len(L), 24):
        run("ffmpeg", "-v", "error", "-y", "-start_number", str(k + 1), "-i", os.path.join(a.out, "shots", "%03d.jpg"),
            "-frames:v", "1", "-vf", "tile=4x6", os.path.join(a.out, f"sheet_{k // 24}.jpg"))
    run("ffmpeg", "-v", "error", "-y", "-i", a.video, "-lavfi",
        "showspectrumpic=s=1800x500:legend=1:scale=log:fscale=log:stop=12000", os.path.join(a.out, "spectrogram.png"))
    if not a.no_transcript:
        try:
            from faster_whisper import WhisperModel
            segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(x)
            with open(os.path.join(a.out, "voices.txt"), "w") as fo:
                for s in segs:
                    y = x[int(s.start * sr):int(s.end * sr)]
                    db = 20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)
                    fo.write(f"[{s.start:6.2f}-{s.end:6.2f}] F0={f0(y, sr):4.0f}Hz {db:5.1f}dB  {s.text.strip()}\n")
        except ImportError:
            print("faster-whisper not installed: skipping transcript (pip install faster-whisper)")
    os.remove(wav)
    print(json.dumps({k: m[k] for k in ("duration_s", "shot_count", "median_shot_s", "cuts_per_min", "loudness")}, indent=1))


if __name__ == "__main__":
    main()
