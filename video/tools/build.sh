#!/bin/bash
# build.sh <n> <musik>: render frames, mix audio
cd "$(dirname "$0")/.." && mkdir -p build/$1 && NODE_PATH=$(npm root -g) node tools/render.js $1 --workers 3 > build/$1/log.txt 2>&1 && python3 tools/mix.py $1 none >> build/$1/log.txt 2>&1 && echo "OK $1" || echo "FAIL $1"
