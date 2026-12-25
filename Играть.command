#!/bin/sh
set -eu
cd "$(dirname "$0")"
if [ -x /opt/homebrew/opt/openjdk@17/bin/java ]; then
  export PATH="/opt/homebrew/opt/openjdk@17/bin:$PATH"
fi
if [ ! -f build/night-racing.jar ]; then ./build.sh; fi
if curl -fs -o /dev/null http://127.0.0.1:8081/icon.svg; then
  open http://127.0.0.1:8081/
  exit 0
fi
java -jar build/night-racing.jar &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
for i in 1 2 3 4 5; do
  sleep 1
  kill -0 "$pid" 2>/dev/null || exit 1
  if curl -fs -o /dev/null http://127.0.0.1:8081/; then
    open http://127.0.0.1:8081/
    break
  fi
done
wait "$pid"
