#!/bin/sh
set -eu
grep -Fq 'address: "Садовая, 17А", opens: 10' locations.js || { echo "Сверьте Садовую"; exit 1; }
grep -Fq 'address: "Речная, 8", opens: 11' locations.js || { echo "Сверьте Речную"; exit 1; }
echo "Обе строки на месте"
