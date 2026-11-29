#!/usr/bin/env bash
# Makes `npx hyperframes@<version>` work in sandboxes where GitHub release downloads are blocked.
# Why: hyperframes depends on onnxruntime-node, whose install step downloads from GitHub releases (blocked here) and fails
# silently under npx. Rendering does not need onnxruntime, so we install with --ignore-scripts and shim npx.
# Usage:  source scripts/hf-shim/setup.sh      (puts the shim first on PATH for this shell)
set -e
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"; ROOT="$(cd "$HERE/../.." && pwd)"
HF="$ROOT/tools/.hf"; VER="${HYPERFRAMES_VERSION:-0.8.34}"
if [ ! -x "$HF/node_modules/.bin/hyperframes" ]; then
  mkdir -p "$HF" && (cd "$HF" && npm init -y >/dev/null && npm install "hyperframes@$VER" --ignore-scripts --no-audit --no-fund)
fi
mkdir -p "$HF/bin"
cat > "$HF/bin/npx" <<EOF
#!/usr/bin/env bash
out=(); hf=""
for a in "\$@"; do case "\$a" in --yes|-y) ;; hyperframes@*) hf=1 ;; *) out+=("\$a") ;; esac; done
[ -n "\$hf" ] && exec "$HF/node_modules/.bin/hyperframes" "\${out[@]}"
exec /usr/bin/env PATH="\${PATH#*:}" npx "\$@"
EOF
chmod +x "$HF/bin/npx"
export PATH="$HF/bin:$PATH"
# Use the system Chromium if there is one (Playwright image): export BROWSER_EXECUTABLE=/opt/pw-browsers/chromium
echo "hyperframes shim ready: $("$HF/node_modules/.bin/hyperframes" --version)"
