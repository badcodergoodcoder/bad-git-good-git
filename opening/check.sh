#!/bin/sh
set -eu
cd "$(dirname "$0")"
# The exercise edits only the values of the two rows in the starter file.
actual=$(tr -d '[:space:]' <locations.js)
actual=${actual%;}
case "$actual" in
 'constlocations=[{name:"Садовая",address:"Садовая,17А",opens:10},{name:"Речная",address:"Речная,8",opens:11}]'|'constlocations=[{name:"Садовая",address:"Садовая,17А",opens:10},{name:"Речная",address:"Речная,8",opens:11},]') ;;
 *) echo 'Проверьте обе строки, порядок полей и запятую. Сохраните формат исходного файла.'; exit 1;;
esac
echo 'Структура совпала. В index.html нажмите «Проверить выдачу» и сверьте шесть заказов.'
