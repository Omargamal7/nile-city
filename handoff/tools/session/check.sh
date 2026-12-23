# check.sh id... : small build, then the whole lesson test of each, at once
cd /home/user/nile-city; S=$(echo /tmp/claude-0/-home-user/*/scratchpad); export CHROMIUM=/opt/pw-browsers/chromium
[ -z "$NB" ] && bash $S/b.sh | tail -1
for i in "$@"; do (timeout 280 $S/venv/bin/python midterm/qa/lessontest.py $i pictures > /tmp/f-$i 2>&1; echo "$i exit $?" >> /tmp/f-$i) & done; wait
for i in "$@"; do tail -n 1 /tmp/f-$i; grep -q "exit 0" /tmp/f-$i || tail -8 /tmp/f-$i; done
