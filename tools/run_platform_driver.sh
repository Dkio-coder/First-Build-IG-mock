#!/bin/bash
# usage: run_platform_driver.sh [seconds] -- signs in, opens Indices, clicks an asset; prints the driver's log; restores the page
cd "$(dirname "$0")/.." || exit 1
P=${PAGE:-site/web-platform/index.html}; export P
if grep -q "__drv" "$P"; then echo "refusing to start: $P already contains test code (another run unfinished?)"; exit 1; fi
cp $P /tmp/wp-index.keep
python3 -I - <<'PY'
p='/home/believe/ig-new/'+__import__("os").environ["P"]
s=open(p,encoding='utf-8').read(); d=open("/home/believe/ig-new/tools/"+__import__("os").environ.get("DRIVER","platform_driver.js")).read()
open(p,'w',encoding='utf-8').write(s.replace('<head>','<head><script>'+d+'</script>',1))
PY
TIMING=${VT:+--virtual-time-budget=$VT}; TIMING=${TIMING:---timeout=${SHOT_AFTER:-40000}}
N=$(wc -l </tmp/serve.log)
UD="C:\\Users\\HP\\AppData\\Local\\Temp\\pdrv$RANDOM"
timeout ${1:-90} "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --window-size=1440,900 --user-data-dir="$UD" ${SHOT:+--hide-scrollbars --run-all-compositor-stages-before-draw $TIMING --screenshot="$SHOT"} "${ORIGIN:-http://localhost:8080}${START:-/en/choose-account/select?mode=${MODE:-live}}" >/dev/null 2>&1
cp /tmp/wp-index.keep $P
powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { \$_.CommandLine -match 'AppData.Local.Temp.pdrv' } | ForEach-Object { Stop-Process -Id \$_.ProcessId -Force -ErrorAction SilentlyContinue }" >/dev/null 2>&1
sleep 2; rm -rf /mnt/c/Users/HP/AppData/Local/Temp/pdrv* 2>/dev/null
tail -n +$((N+1)) /tmp/serve.log | grep -a '__drv' | sed -E 's/.*__drv\?m=//; s/ HTTP.*//' | python3 -c "import sys,urllib.parse;[print(urllib.parse.unquote(l.strip())) for l in sys.stdin]"
