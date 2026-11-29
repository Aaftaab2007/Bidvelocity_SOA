#!/bin/sh
set -eu

api_base_url=${API_BASE_URL:-http://localhost:8080}

case "$api_base_url" in
    http://*|https://*) ;;
    *)
        echo "API_BASE_URL must start with http:// or https://" >&2
        exit 1
        ;;
esac

case "$api_base_url" in
    *[!A-Za-z0-9:/._-]*)
        echo "API_BASE_URL contains unsupported characters" >&2
        exit 1
        ;;
esac

api_base_url=${api_base_url%/}
printf 'window.__APP_CONFIG__ = { apiBaseUrl: "%s" };\n' "$api_base_url" \
    > /usr/share/nginx/html/runtime-config.js
