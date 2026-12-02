#!/bin/bash
# usage: tools/dashcheck.sh <path> [shotname]   (restarts the mirror, loads the page in Chrome, shows requests + unmatched API calls)
cd "$(dirname "$0")/.." || exit 1
P=$(ss -ltnp 2>/dev/null | grep ':8080' | grep -o 'pid=[0-9]*' | head -1 | cut -d= -f2); [ -n "$P" ] && kill $P; sleep 1
(nohup ./serve.sh >/tmp/serve.log 2>&1 &); sleep 2; rm -f mock/unmatched.log
W=/mnt/c/Users/HP/AppData/Local/Temp; N=${2:-dashshot}; rm -f $W/$N.png
timeout 110 "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --hide-scrollbars --window-size=1440,900 --run-all-compositor-stages-before-draw --virtual-time-budget=${WAIT:-25000} --screenshot="C:\\Users\\HP\\AppData\\Local\\Temp\\$N.png" "http://localhost:8080$1" >/dev/null 2>&1
echo "screenshot: $W/$N.png"
echo '--- requests (non-static):'
grep -E 'GET|POST|PUT' /tmp/serve.log | sed -E 's/^127.0.0.1 - - \[[^]]*\] //' | awk '{print $1,$2,$(NF-1)}' | grep -vE '\.(png|svg|woff2?|ico|jpg|webp|css|js|txt|mjs)( |$)' | grep -vE 'dvXw3Q8|nhsy8NV0S' | head -${LINES_MAX:-40}
echo '--- unmatched API calls (answered with {}):'; cat mock/unmatched.log 2>/dev/null
echo '--- 404s:'; grep ' 404 ' /tmp/serve.log | sed -E 's/^127.0.0.1 - - \[[^]]*\] //' | awk '{print $1,$2}' | grep -vE 'dvXw3Q8|nhsy8NV0S|behaviours|favicon' | head -12
