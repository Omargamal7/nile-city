#!/bin/bash
# Assemble the single-page app from its parts.
set -e
cd "$(dirname "$0")"
MAP=$(cat map.json)
true
{
  cat head.html
  cat body.html
  cat themes.html
  printf '<style>\n'; cat cards.css; printf '</style>\n'
  printf '<script>\n{\n"use strict";\n'
  sed "s|__MAP__|$MAP|" data.js
  cat core.js egypt.js glitch.js kit.js mine.js boot.js
  printf '}\n</script>\n</body>\n</html>\n'
} > ../index.html
echo "built $(wc -c < ../index.html) bytes"
