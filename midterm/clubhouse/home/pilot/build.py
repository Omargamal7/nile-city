from pathlib import Path
import json
p=Path('.')
three=(p/'three/build/three.cjs').read_text()
# Three.js CJS exports are the only dependency; wrap in a standalone scope.
lib='const THREE=(()=>{const exports={};'+three+'\n;return exports;})();'
license_text=(p/'three/LICENSE').read_text()+'\n\nNavigation excerpt from Zhitiyo (js/world/nav.js)\n'+(p/'DONOR-LICENSE.txt').read_text()
app='(()=>{'+(p/'main.js').read_text()+'\n$("licenses").textContent='+json.dumps(license_text)+';})();'
html=(p/'ui.html').read_text().replace('/*THREE_INLINE*/',lib).replace('/*APP_INLINE*/',app)
(p/'Nile-City-My-Home-Pilot.html').write_text(html)
print('Built',len(html.encode()),'bytes')
