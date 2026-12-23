#!/bin/sh
# Joins the files in src/ into the single index.html that the browser runs.
cd "$(dirname "$0")" || exit 1
{
  cat src/00-head.html
  for f in 10-core 05-data 20-world 30-kit 40-models 45-variants 46-blocks 50-life 60-game 65-living 66-quarry 67-control 68-ways 70-ui 80-main; do cat "src/$f.js"; echo; done
  printf '</script>\n</body>\n</html>\n'
} > index.html
