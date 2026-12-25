#!/bin/sh
set -eu
cd "$(dirname "$0")"
./build.sh
exec java -jar build/night-racing.jar "${1:-8081}"
