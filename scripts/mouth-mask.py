"""Builds the "mouth window" alpha for the intro clip.

Reads raw gray frames (W x H, 8-bit) from stdin, writes raw gray alpha frames
to stdout: 255 = opaque clay/background, 0 = see-through (inside the mouth).

Dark pixels connected to the frame border are background and stay opaque.
Dark pixels enclosed by the head (the open mouth) become transparent. Once the
mouth has swallowed the frame (it reaches the border) every dark pixel is
mouth, so it keys on darkness and the lips stay visible until they leave the
frame.

usage: ffmpeg ... -f rawvideo -pix_fmt gray - | python mouth-mask.py W H START [SWALLOW]
  START    first frame where the mouth may open (earlier frames stay opaque)
  SWALLOW  frame where the mouth reaches the frame edges (default: detected)
"""
import sys
import numpy as np
from scipy import ndimage

W, H = int(sys.argv[1]), int(sys.argv[2])
START = int(sys.argv[3])  # first frame where the mouth may open (earlier frames stay opaque)
SWALLOW = int(sys.argv[4]) if len(sys.argv) > 4 else None
DARK = 22                 # luma below this counts as "black"
size = W * H
inp, out = sys.stdin.buffer, sys.stdout.buffer
i = 0
swallowed = False
while True:
    buf = inp.read(size)
    if len(buf) < size:
        break
    y = np.frombuffer(buf, np.uint8).reshape(H, W).astype(np.float32)
    alpha = np.ones((H, W), np.float32)
    if i >= START:
        dark = y < DARK
        labels, n = ndimage.label(dark)
        border = np.unique(np.concatenate([labels[0], labels[-1], labels[:, 0], labels[:, -1]]))
        border = border[border > 0]
        inner = dark & ~np.isin(labels, border)
        # the mouth is the biggest enclosed dark hole; ignore pupils and nostrils
        if inner.any():
            lab2, n2 = ndimage.label(inner)
            sizes = ndimage.sum(inner, lab2, range(1, n2 + 1))
            big = int(np.argmax(sizes))
            keep = (lab2 == big + 1) if sizes[big] > size * 0.003 else np.zeros_like(inner)
        else:
            keep = inner
        # the mouth has eaten the frame once a big dark region touching the border
        # sits in the middle of the picture
        if SWALLOW is not None:
            swallowed = i >= SWALLOW
        elif not swallowed and dark[H // 2 - H // 10:H // 2 + H // 10, W // 2 - W // 10:W // 2 + W // 10].mean() > 0.95 \
                and not keep[H // 2, W // 2] and dark.mean() > 0.5:
            swallowed = True
        if swallowed:
            # the mouth now reaches the frame edges: every dark pixel is inside the
            # mouth, so key on darkness; the clay lips stay until they leave frame
            hole = ndimage.gaussian_filter(np.clip((DARK + 26 - y) / 26, 0, 1), 1.5)
        else:
            hole = ndimage.binary_dilation(keep, iterations=2).astype(np.float32)
            hole = ndimage.gaussian_filter(hole, 2.0) * np.clip((DARK + 30 - y) / 30, 0, 1)
        alpha = 1 - np.clip(hole, 0, 1)
    out.write((alpha * 255).astype(np.uint8).tobytes())
    i += 1
