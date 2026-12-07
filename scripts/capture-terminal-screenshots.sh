#!/usr/bin/env bash
set -euo pipefail

capture_log() {
  local name="$1" title="$2" log_file="$3"
  rm -f -- "screenshots/$name"
  TITLE="$title" LOG_FILE="$log_file" SHOT_FILE="screenshots/$name" \
    xvfb-run -a -s '-screen 0 1920x1080x24' bash -c '
      xterm -geometry 160x46+0+0 -fa "DejaVu Sans Mono" -fs 11 -title "$TITLE" \
        -e bash -lc '\''tail -n 42 "$LOG_FILE"; sleep 3'\'' &
      sleep 2
      scrot -z "$SHOT_FILE"
      wait
    '
}

capture_log 01-minikube-ready.png 'Lab 9 | Minikube Ready' results/minikube-ready.log
capture_log 02-deployment-pods.png 'Lab 9 | Three Nginx pods' results/deployment-pods.log
capture_log 03-self-healing.png 'Lab 9 | Pod self-healing' results/self-healing.log
capture_log 04-microservices-all.png 'Lab 9 | Kubernetes resources' results/microservices-all.log
capture_log 06-scale-update.png 'Lab 9 | Scale, rolling update, rollback' results/scale-update.log
