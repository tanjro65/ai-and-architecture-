#!/usr/bin/env python3
"""Insert anime-style "impact frames" into a video at given hit times.

At each hit time, the next N frames (default 3) are replaced by stylised
versions of themselves: a 2-tone ink/cream silhouette with radial spike lines,
alternating dark and inverted (negative) frames. This is the look measured in
the reference video at its three biggest hits.

Needs: Python 3.10+, numpy, Pillow, ffmpeg/ffprobe on PATH.

Usage:
  python3 impact_frames.py in.mp4 out.mp4 --hits 6.4 23.0 99.9 [--frames 3]
         [--ink "#14161c"] [--cream "#efe6cf"] [--spikes 90]

Tips:
  * Use it on the 3 biggest contacts only. Overuse kills the effect.
  * Put an absolute-silence gap of 2-6 frames in the audio just BEFORE each
    hit, and a low "boom" + bright ring right ON it (see guides/04).
"""
import argparse, json, math, os, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0",
                          "-show_entries", "stream=width,height,r_frame_rate",
                          "-of", "json", path], capture_output=True, text=True, check=True)
    s = json.loads(out.stdout)["streams"][0]
    n, d = s["r_frame_rate"].split("/")
    return s["width"], s["height"], float(n) / float(d)


def hexrgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def stylise(img, ink, cream, invert, spikes, seed):
    w, h = img.size
    g = np.asarray(img.convert("L").filter(ImageFilter.GaussianBlur(2)), np.float32)
    thr = np.percentile(g, 45)                       # adaptive threshold -> silhouette
    mask = g > thr
    fg, bg = (cream, ink) if not invert else (ink, cream)
    arr = np.where(mask[..., None], np.array(fg, np.uint8), np.array(bg, np.uint8))
    out = Image.fromarray(arr.astype(np.uint8))
    # radial spikes from the brightest region's centre (approx. the subject)
    ys, xs = np.nonzero(g > np.percentile(g, 92))
    cx, cy = (xs.mean(), ys.mean()) if len(xs) else (w / 2, h / 2)
    rng = np.random.default_rng(seed)
    d = ImageDraw.Draw(out)
    R = math.hypot(w, h)
    for _ in range(spikes):
        a = rng.uniform(0, 2 * math.pi)
        r0 = rng.uniform(0.12, 0.35) * min(w, h)
        width = rng.uniform(0.004, 0.02)
        p0 = (cx + r0 * math.cos(a), cy + r0 * math.sin(a))
        p1 = (cx + R * math.cos(a - width), cy + R * math.sin(a - width))
        p2 = (cx + R * math.cos(a + width), cy + R * math.sin(a + width))
        d.polygon([p0, p1, p2], fill=fg)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("inp"); ap.add_argument("out")
    ap.add_argument("--hits", type=float, nargs="+", required=True, help="hit times in seconds")
    ap.add_argument("--frames", type=int, default=3)
    ap.add_argument("--ink", default="#14161c"); ap.add_argument("--cream", default="#efe6cf")
    ap.add_argument("--spikes", type=int, default=90)
    a = ap.parse_args()
    w, h, fps = probe(a.inp)
    ink, cream = hexrgb(a.ink), hexrgb(a.cream)
    tmp = tempfile.mkdtemp(prefix="impact_")
    # Build an ffmpeg overlay chain: each stylised frame is shown for exactly 1 frame.
    inputs, chain, last = [], [], "[0:v]"
    k = 0
    for hit in a.hits:
        for i in range(a.frames):
            t = hit + i / fps
            src = os.path.join(tmp, f"src_{k}.png")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.4f}", "-i", a.inp,
                            "-frames:v", "1", src], check=True)
            dst = os.path.join(tmp, f"fx_{k}.png")
            stylise(Image.open(src).convert("RGB"), ink, cream, invert=(i % 2 == 1),
                    spikes=a.spikes, seed=k).save(dst)
            inputs += ["-i", dst]
            nxt = f"[v{k}]"
            chain.append(f"{last}[{k + 1}:v]overlay=enable='between(t,{t - 0.5 / fps:.4f},{t + 0.49 / fps:.4f})'{nxt}")
            last = nxt
            k += 1
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", a.inp, *inputs, "-filter_complex", ";".join(chain),
           "-map", last, "-map", "0:a?", "-c:v", "libx264", "-crf", "18", "-pix_fmt", "yuv420p",
           "-c:a", "copy", a.out]
    subprocess.run(cmd, check=True)
    print(f"wrote {a.out}: {k} impact frames at {a.hits}")


if __name__ == "__main__":
    sys.exit(main())
