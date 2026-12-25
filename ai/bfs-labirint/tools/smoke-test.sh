#!/bin/bash
# Barcha bosqichlarni headless Chrome'da sinab ko'rish (ishlab chiqish vositasi)
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
DIR="$(cd "$(dirname "$0")/.." && pwd)"
PROFILE=/tmp/bfs-chrome-profile

run_one() {
  "$CHROME" --headless=new --no-sandbox --disable-gpu --disable-breakpad \
    --disable-crash-reporter --no-first-run --allow-file-access-from-files \
    --user-data-dir="$PROFILE" --virtual-time-budget=60000 --dump-dom \
    "file://$DIR/index.html#lvl=$1&solve=1&run=1" 2>/dev/null
}

fail=0
for n in $(seq 1 10); do
  out="$(run_one "$n")"
  err="$(printf '%s' "$out" | grep -o 'data-err="[^"]*"\|data-rej="[^"]*"' | head -1)"
  win="$(printf '%s' "$out" | grep -c 'stars-big')"
  taken="$(printf '%s' "$out" | grep -o 'is-taken' | wc -l | tr -d ' ')"
  if [ -z "$err" ] && [ "$win" -ge 1 ] && [ "$taken" -ge 1 ]; then
    printf 'OK  bosqich %2d  (olmoslar yigildi, g alaba oynasi ochildi)\n' "$n"
  else
    fail=$((fail + 1))
    printf 'X   bosqich %2d  oyna=%s taken=%s xato=%s\n' "$n" "$win" "$taken" "${err:-yoq}"
  fi
done

echo
if [ "$fail" -eq 0 ]; then echo "HAMMASI ISHLADI ✓"; else echo "$fail ta bosqichda muammo"; fi
exit $fail
