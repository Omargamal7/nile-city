#!/bin/bash
# Installs a Safari-type browser engine (WebKitGTK) into its own folder. The computer itself is not changed. Ubuntu 24.04, needs root, about 160 MB, usually under a minute.
#   timeout 600 unshare -m ./setup.sh new 2.52.6-0ubuntu0.24.04.2      the newer engine
#   timeout 600 unshare -m ./setup.sh old 2.44.0-2                     the older engine
# The folder is SAFARI_DIR, or /var/tmp/nile-safari. Never put it inside the project.
T=${SAFARI_DIR:-/var/tmp/nile-safari}/$1; V=$2
[ -n "$V" ] || { echo "Say which name and which version, see the top of this file."; exit 1; }
for d in usr etc var; do mkdir -p "$T/$d/up" "$T/$d/wk"; done
for d in usr etc var; do mount -t overlay overlay -o "lowerdir=/$d,upperdir=$T/$d/up,workdir=$T/$d/wk" /$d || exit 1; done
export DEBIAN_FRONTEND=noninteractive
apt-get install -y --no-install-recommends --allow-downgrades libwebkit2gtk-4.1-0=$V libjavascriptcoregtk-4.1-0=$V gir1.2-webkit2-4.1=$V gir1.2-javascriptcoregtk-4.1=$V \
  python3-gi python3-gi-cairo gir1.2-gtk-3.0 gstreamer1.0-plugins-base gstreamer1.0-plugins-good > "$T/log.txt" 2>&1
echo "installer finished with $?"; tail -2 "$T/log.txt"
/usr/bin/python3.12 -c "
import gi; gi.require_version('WebKit2','4.1'); from gi.repository import WebKit2 as W; print('WebKitGTK', W.get_major_version(), W.get_minor_version(), W.get_micro_version())"
