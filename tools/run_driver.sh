#!/bin/bash
# usage: run_driver.sh [seconds]  -- injects tools/form_driver.js into the form page, runs headless Chrome, prints the driver's log, restores the page
cd "$(dirname "$0")/.." || exit 1
P=site/_ext/live.client-onboarding.ig.com/onboarding-form/app/igintl/en_GB/ig/desktop/profile.html
cp $P /tmp/profile.keep
python3 -I - <<'PY'
p='/home/believe/ig-new/site/_ext/live.client-onboarding.ig.com/onboarding-form/app/igintl/en_GB/ig/desktop/profile.html'
s=open(p,encoding='utf-8').read(); d=open('/home/believe/ig-new/tools/form_driver.js').read()
open(p,'w',encoding='utf-8').write(s.replace('</body>','<script>'+d+'</script></body>',1))
PY
N=$(wc -l </tmp/serve.log)
timeout ${1:-75} "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu --window-size=1300,1100 --user-data-dir="C:\Users\HP\AppData\Local\Temp\drvprof$RANDOM" "http://localhost:8080/onboarding-form/igintl/en_GB/ig/desktop/profile" >/dev/null 2>&1
cp /tmp/profile.keep $P
# close only the browsers this script started (matched by its temporary profile folder) and delete the profile
powershell.exe -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { \$_.CommandLine -match 'drvprof' } | ForEach-Object { Stop-Process -Id \$_.ProcessId -Force -ErrorAction SilentlyContinue }" >/dev/null 2>&1
sleep 2; rm -rf /mnt/c/Users/HP/AppData/Local/Temp/drvprof* 2>/dev/null
tail -n +$((N+1)) /tmp/serve.log | grep -a '__drv' | sed -E 's/.*__drv\?m=//; s/ HTTP.*//' | python3 -c "import sys,urllib.parse;[print(urllib.parse.unquote(l.strip())) for l in sys.stdin]"
