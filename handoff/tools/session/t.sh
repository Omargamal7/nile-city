# t.sh lite|full modes...
export CHROMIUM=/opt/pw-browsers/chromium; S=$(dirname $0); cd /home/user/nile-city/midterm/qa; k=$1; [ $k = lite ] && a=lite; shift
for m in "$@"; do timeout 150 $S/venv/bin/python pairtest.py $a $m > $S/t_$k$m.txt 2>&1 & done; wait
for m in "$@"; do echo "== $k $m"; tail -n 14 $S/t_$k$m.txt | cut -c1-500; done
