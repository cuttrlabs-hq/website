#!/bin/sh
# Runs on every Netlify build. Does nothing unless CUTTR_NOINDEX=1 (set only on the beta project).
if [ "$CUTTR_NOINDEX" = "1" ]; then
  printf '/*\n  X-Robots-Tag: noindex, nofollow\n' >> _headers
  printf 'User-agent: *\nDisallow: /\n' > robots.txt
  # share preview image must resolve on the beta domain
  sed -i 's#https://cuttrlabs.com/assets/img/og.jpg#https://beta.cuttrlabs.com/assets/img/og.jpg#' index.html
  echo "noindex applied (beta)"
else
  echo "production build: no noindex"
fi
