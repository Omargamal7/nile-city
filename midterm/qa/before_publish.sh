#!/bin/bash
# The tests that must pass before the website is published (.github/workflows/pages.yml). Needs python with playwright, and a finished build.
#   python3 build.py && python3 build.py sample && python3 midterm/web_build.py && bash midterm/qa/before_publish.sh
# Nobody has to stay with it: it starts its own server, shows the end of every test that fails, and stops the server.
cd "$(dirname "$0")/../.."
cp Nile-City-Two-Lessons.html midterm/build/ 2>/dev/null
port=${PORT:-3177}; export NILE_URL="http://127.0.0.1:$port/"
python3 -m http.server "$port" --bind 127.0.0.1 --directory midterm/build >/dev/null 2>&1 & server=$!
trap 'kill $server 2>/dev/null' EXIT
sleep 1; out=$(mktemp -d); failed=0
run(){ local name=$1; shift; if "$@" >"$out/$name" 2>&1; then echo "ok  $name"; else echo "NOT OK  $name"; tail -n 15 "$out/$name"; touch "$out/failed"; fi; }
run whole-page python3 midterm/qa/coretest.py & a=$!
run clubhouse python3 midterm/qa/housetest.py & b=$!
run pair-lesson python3 midterm/qa/pairtest.py lite paths & wait $a $b $!   # never a bare wait: the server is a child too
for part in "ar01 ar02 ar04 ar05" "ar06 ar07 ar08 ar09 ar10" "ss01 ss02 ss03 ss03c ss04" "ss05 ss06 ss07 ss08 ss09a ss11 ss12"; do run "doors-${part%% *}" python3 midterm/qa/doortest.py $part & pids+=($!); done; wait "${pids[@]}"
# Every lesson that is in the page. One whose scene is not drawn yet is not there (midterm/scenes/README.md).
python3 -c "import sys;sys.path.insert(0,'midterm');from pilot_build import lesson_folders,lesson_id;print(*map(lesson_id,lesson_folders()),sep='\n')" | xargs -P 4 -I{} bash -c 'if python3 midterm/qa/lessontest.py {} phone >"$0/{}" 2>&1; then echo "ok  lesson {}"; else echo "NOT OK  lesson {}"; tail -n 8 "$0/{}"; touch "$0/failed"; fi' "$out"
echo kit mine egypt glitch penalty-shootout plural-crafting spot-the-foul egypt-treasure-map match-weather-report era-draft-league build-a-baller team-doctor | xargs -n 1 -P 4 bash -c 'if SIZE=1 python3 midterm/qa/gametest.py "$1" >"$0/game-$1" 2>&1; then echo "ok  game $1"; else echo "NOT OK  game $1"; tail -n 15 "$0/game-$1"; touch "$0/failed"; fi' "$out"
run second-pack python3 midterm/qa/packtest.py
run columns python3 midterm/qa/columnstest.py   # carrying: every piece is there, ten move, the rest stays
run website python3 midterm/qa/webtest.py
if [ -f midterm/clubhouse/home/engine/index.js ] && [ -f midterm/clubhouse/home/art/index.js ]; then
  run my-home python3 midterm/qa/hometest.py
  run my-home-placement-feedback python3 midterm/qa/homeplacementfeedbacktest.py
  run my-home-garden-art python3 midterm/qa/homegardenarttest.py
fi
[ ! -e "$out/failed" ]
