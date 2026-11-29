#!/bin/sh
set -eu

# These public settings are embedded in JavaScript. Escape quotes and backslashes,
# and reject control characters so environment values cannot inject JavaScript.
json_string() {
  if [ "$(printf '%s' "$1" | LC_ALL=C tr -d '[:cntrl:]')" != "$1" ]; then
    echo 'Umami settings must not contain control characters' >&2
    exit 1
  fi
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'
}

script_url=$(json_string "${UMAMI_SCRIPT_URL:-}")
website_id=$(json_string "${UMAMI_WEBSITE_ID:-}")
domains=$(json_string "${UMAMI_DOMAINS:-}")
printf 'window.historizonConfig = {"umamiScriptUrl":"%s","umamiWebsiteId":"%s","umamiDomains":"%s"};\n' \
  "$script_url" "$website_id" "$domains" > /usr/share/nginx/html/runtime-config.js
