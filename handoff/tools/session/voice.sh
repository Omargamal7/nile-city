# voice.sh id...  : records the lines of these lessons and rebuilds the lengths
cd /home/user/nile-city; S=$(echo /tmp/claude-0/-home-user/*/scratchpad)
rm -f handoff/tools/voice/out/*.mp3
for l in en ar; do for i in "$@"; do cat midterm/packs/g5t1/lessons/$i-*/$l.txt; echo; done | grep . > /tmp/$l.lines; (cd handoff/tools/voice; VOICE_MODELS=$S/models $S/venv/bin/python say.py $l < /tmp/$l.lines > /tmp/say-$l 2>&1 || tail -3 /tmp/say-$l); done
for f in handoff/tools/voice/out/*.mp3; do b=$(basename $f .mp3); cp $f midterm/packs/g5t1/audio/${b%%-*}-pilot-${b#*-}.mp3; done
echo "$(cat /tmp/en.lines /tmp/ar.lines | wc -l) lines, $(ls handoff/tools/voice/out/*.mp3 | wc -l) files"; $S/venv/bin/python midterm/pairvoice.py --times | tail -1
