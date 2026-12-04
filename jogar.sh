#!/usr/bin/env bash
# ============================================================
#  Cidade Vazia no Termux: servidor local + atualização automática
#
#  Uso:
#    bash jogar.sh            (porta 8002, checa o GitHub a cada 15s)
#    PORT=8080 CHECK=30 bash jogar.sh
#
#  O que ele faz:
#    1. git pull inicial (traz a versão mais nova)
#    2. Sobe o servidor em http://127.0.0.1:8002 servindo cidade-vazia/
#       com cache DESLIGADO (reload sempre pega o arquivo atual)
#    3. Em segundo plano, consulta o GitHub a cada $CHECK segundos;
#       se houver commit novo na sua branch, faz pull sozinho.
#       Aí é só dar reload no navegador: já é a versão nova.
#  Parar: Ctrl+C
# ============================================================
set -u
cd "$(dirname "$0")" || exit 1

PORT="${PORT:-8002}"
CHECK="${CHECK:-15}"
GAME_DIR="cidade-vazia"

PYTHON="$(command -v python3 || command -v python || true)"
if [ -z "$PYTHON" ]; then echo "Python não encontrado. No Termux: pkg install python"; exit 1; fi
if ! command -v git >/dev/null; then echo "Git não encontrado. No Termux: pkg install git"; exit 1; fi
if [ ! -f "$GAME_DIR/index.html" ]; then echo "Pasta $GAME_DIR/index.html não encontrada (você está na raiz do repo?)"; exit 1; fi

BRANCH="$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo main)"
echo ">> Repo: $(basename "$PWD") | Branch: $BRANCH"

atualizar() {
  # Atualiza sem apagar nada seu: só avança (ff-only). Se houver mudança
  # local conflitante, ele avisa e não mexe.
  git fetch --quiet origin "$BRANCH" 2>/dev/null || return 1
  local local_head remoto
  local_head="$(git rev-parse HEAD 2>/dev/null)" || return 1
  remoto="$(git rev-parse "origin/$BRANCH" 2>/dev/null)" || return 1
  if [ "$local_head" != "$remoto" ]; then
    if git pull --ff-only --quiet origin "$BRANCH" 2>/dev/null; then
      echo "[$(date +%H:%M:%S)] ✔ Atualizado para $(git rev-parse --short HEAD) — é só dar reload no navegador!"
    else
      echo "[$(date +%H:%M:%S)] ⚠ Tem atualização no GitHub, mas o pull automático falhou (mudança local?). Rode: git pull"
    fi
  fi
  return 0
}

echo ">> Buscando a versão mais nova..."
atualizar

# Vigia: checa o GitHub a cada $CHECK segundos, em segundo plano
vigiando() { while true; do sleep "$CHECK"; atualizar; done; }
vigiando &
WATCHER=$!
trap 'kill "$WATCHER" 2>/dev/null; echo; echo ">> Servidor parado."; exit 0' INT TERM

IP="$(ip -4 addr show wlan0 2>/dev/null | awk '/inet /{print $2}' | cut -d/ -f1 | head -1)"
echo ""
echo "  🎮 CIDADE VAZIA no ar!"
echo "  No celular:   http://127.0.0.1:$PORT/"
[ -n "${IP:-}" ] && echo "  Na rede Wi-Fi: http://$IP:$PORT/  (outro aparelho na mesma rede)"
echo "  Atualização automática: a cada ${CHECK}s (branch $BRANCH). Ctrl+C para parar."
echo ""

# Servidor HTTP sem cache (reload = arquivo atual, sem o navegador guardar CSS/JS velho)
exec "$PYTHON" - "$PORT" "$GAME_DIR" << 'PYEOF'
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

port, directory = int(sys.argv[1]), sys.argv[2]

class NoCache(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=directory, **kw)
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()
    def log_message(self, fmt, *args):
        pass  # terminal limpo

ThreadingHTTPServer(("0.0.0.0", port), NoCache).serve_forever()
PYEOF
