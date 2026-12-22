#!/bin/bash
# Runs a command with one of the engines from setup.sh. The computer itself is not changed.
#   unshare -m ./run.sh new COMMAND ...
T=${SAFARI_DIR:-/var/tmp/nile-safari}/$1; shift
[ -d "$T/usr/up" ] || { echo "No engine in $T. Run setup.sh first."; exit 1; }
for d in usr etc var; do mount -t overlay overlay -o "lowerdir=/$d,upperdir=$T/$d/up,workdir=$T/$d/wk" /$d || exit 1; done
exec "$@"
