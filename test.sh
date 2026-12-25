#!/bin/sh
set -eu
cd "$(dirname "$0")"
./build.sh
mkdir -p build/test
javac --release 17 -encoding UTF-8 -cp build/classes -d build/test test/GameTest.java
java -cp build/classes:build/test GameTest
