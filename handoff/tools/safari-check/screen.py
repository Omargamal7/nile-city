"""Opens a page in the Safari-type engine, taps through it with small pieces of JavaScript, and takes a picture after each step.
It grabs the real screen, as a person would see it. Start it through run.sh:
    WEBKIT_DISABLE_DMABUF_RENDERER=1 LIBGL_ALWAYS_SOFTWARE=1 NO_AT_BRIDGE=1 timeout 60 unshare -m ./run.sh new \\
      xvfb-run -a -s "-screen 0 390x664x24" /usr/bin/python3.12 screen.py http://127.0.0.1:3000/Nile-City-Two-Lessons.html /var/tmp/shot 390 664 "home=document.title"
Use python3.12: that is the Python this engine is built for on Ubuntu 24.04.
Each step is name=javascript. The picture is saved as /var/tmp/shot-name.png, and what the JavaScript returned is printed.
"""
import subprocess, sys
import gi
gi.require_version('Gtk', '3.0'); gi.require_version('WebKit2', '4.1')
from gi.repository import GLib, Gtk, WebKit2

url, out, w, h, steps = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5:]
window, view = Gtk.Window(), WebKit2.WebView()
window.set_default_size(w, h); window.set_decorated(False); window.move(0, 0)
view.get_settings().set_media_playback_requires_user_gesture(False)
view.set_size_request(w, h); window.add(view); window.show_all()

def next_step():
    if not steps:
        Gtk.main_quit()
        return False
    name, js = steps.pop(0).split('=', 1)
    def done(_, result):
        try: print(name, '->', view.evaluate_javascript_finish(result).to_string()[:300])
        except Exception as e: print(name, 'ERROR', str(e)[:200])
        def picture():
            subprocess.run(['import', '-window', 'root', '-crop', f'{w}x{h}+0+0', f'{out}-{name}.png'])
            next_step()
            return False
        GLib.timeout_add(600, picture)
    view.evaluate_javascript(js, -1, None, None, None, done)
    return False

view.connect('load-changed', lambda _, e: GLib.timeout_add(900, next_step) if e == WebKit2.LoadEvent.FINISHED else None)
view.load_uri(url)
GLib.timeout_add_seconds(50, lambda: (print('Stopped after 50 seconds'), Gtk.main_quit()))
Gtk.main()
