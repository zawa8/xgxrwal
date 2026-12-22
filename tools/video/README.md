# tools/video

python scripts that made the home page video and the tricolor flag image (not part of the website build).

- `make_video.py` - animated lesson (python snake teaches monkey, bear, rabbit). draws frames with pillow, hindi voice from `espeak-ng`, encodes with ffmpeg (`imageio-ffmpeg`). edit `LINES` (text on board, xnglo spelling) and `PHRASES` (spoken hindi), run `python3 make_video.py`, output `school_video.mp4` -> copy to `public/video/`. `python3 make_video.py snap 2.2 9.8` saves single frames as png for checking.
- `make_flag.py` - flag image with xnglo letters in 3 bands -> `flag.png` -> copy to `public/`.
- needs fonts next to the scripts: `xe52asc.ttf`, `xh52asc.ttf`, `xp52asc.ttf` from zawa8/xfont `xnglofonts/ttf/52/asc/`.
- setup: `pip install pillow imageio-ffmpeg numpy` and `apt-get install espeak-ng`.
- `make_sparrow_video.py` - second lesson video: a sparrow (glasses + teacher cap) teaches "x se xnar, a se adhar / mera adhar meri pehchan / india bharxt hindustan / punxmsoft.vercel.app" to rabbit, monkey and bear. same scene code as `make_video.py`, plus a small id-card drawing and a flag. edit `LINES` (board text) and `PHRASES` (spoken hindi). the web address is also shown in a plain font under the xnglo text. output `sparrow_video.mp4`; the same file is used on punxmsoft.vercel.app.
