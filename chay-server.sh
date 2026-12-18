#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v java >/dev/null 2>&1; then
  echo "Khong tim thay Java (JDK 11+)."
  echo "Ban van co the mo truc tiep frontend/index.html de dung che do Offline."
  exit 1
fi
java backend/simple-server/SimpleJavaServer.java "$@"
