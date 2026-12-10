#!/bin/sh
# Roda a suite do SEI 3 local com trava: o sei3-local tem um usuario so (teste) e duas sessoes simultaneas dele se
# atrapalham, entao duas rodadas (de sessoes ou agentes diferentes) esperam uma pela outra.
#   tests/e2e-sei3/rodar.sh [args do playwright, ex.: controle.spec.ts -g "kanban"]
cd "$(dirname "$0")/../.." || exit 1
exec lockf -t 3600 /tmp/seipro-e2e-sei3.lock npx playwright test -c tests/e2e-sei3 "$@"
