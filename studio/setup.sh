#!/bin/bash
# Installs the voice and font into studio/assets (not committed).
set -e
cd "$(dirname "$0")"; mkdir -p assets; cd assets
python3 -c "import piper_tts" 2>/dev/null || pip install -q --break-system-packages piper-tts
python3 -c "import scipy,cv2,playwright" 2>/dev/null || pip install -q --break-system-packages scipy opencv-python-headless playwright
if [ ! -f voice/ne_NP-chitwan-medium.onnx ]; then mkdir -p voice; curl -fsSL -o v.tbz https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-ne_NP-chitwan-medium.tar.bz2; tar xjf v.tbz -C voice --strip-components=1; rm v.tbz; fi
if [ ! -f mukta-latin-400-normal.woff2 ]; then npm pack @fontsource/mukta >/dev/null 2>&1; tar xzf fontsource-mukta-*.tgz; for w in 400 600 700 800; do for s in devanagari latin; do cp package/files/mukta-$s-$w-normal.woff2 .; done; done; rm -rf package fontsource-mukta-*.tgz; fi
echo READY
