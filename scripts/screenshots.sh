#!/bin/sh
# Retakes the landing page's screenshots (public/images/v5) from the demo build
# installed in node_modules: the app on its fake backend, dark, 1440x900 at 2x,
# saved as 2400px WebP. Run it after bumping @harbur/kubernetic-portal-demo.
#
# Needs Google Chrome, python3 and cwebp (brew install webp).
set -eu

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
OUT="public/images/v5"
PORT="${PORT:-8931}"
WORK=$(mktemp -d)
trap 'kill $SERVER 2>/dev/null; wait $SERVER 2>/dev/null; rm -rf "$WORK"' EXIT

# A page that mounts the demo full-window at ?path=…
cp node_modules/@harbur/kubernetic-portal-demo/dist/index.js "$WORK/demo.js"
cat > "$WORK/index.html" <<'EOF'
<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;height:100%;background:#000}#box{height:100vh}</style></head>
<body><div id="box"></div><script type="module">
import { mount } from "./demo.js";
const q = new URLSearchParams(location.search);
mount(document.getElementById("box"), { path: q.get("path"), theme: "dark" });
</script></body></html>
EOF
python3 -m http.server "$PORT" --directory "$WORK" >/dev/null 2>&1 &
SERVER=$!
sleep 1

shot() { # shot <name> <demo path>
  enc=$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1],safe=""))' "$2")
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --user-data-dir="$WORK/profile" --window-size=1440,900 --force-device-scale-factor=2 \
    --virtual-time-budget=15000 --screenshot="$WORK/$1.png" "http://localhost:$PORT/?path=$enc" 2>/dev/null
  cwebp -quiet -q 82 -resize 2400 0 "$WORK/$1.png" -o "$OUT/$1.webp"
  echo "$OUT/$1.webp"
}

mkdir -p "$OUT"
shot home /p/home
shot argocd /p/argocd
shot form /create/web-service
shot topology "/r/prod-eu-west-1/core/v1/namespaces/_/payments?tab=topology"
shot studio /studio/home
