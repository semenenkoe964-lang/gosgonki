#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p build/classes
javac --release 17 -encoding UTF-8 -d build/classes src/*.java
jar --create --file build/gosgonki.new.jar --main-class Main -C build/classes . web
mv build/gosgonki.new.jar build/gosgonki.jar
