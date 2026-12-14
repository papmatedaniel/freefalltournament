#!/bin/sh
# Start a local web server for the portable viewer.
# The file:// protocol does not work: the reader fetches and unpacks the zip.
cd "$(dirname "$0")" || exit 1
echo "Hordozható nézegető: http://127.0.0.1:8095/"
exec python3 -m http.server 8095 --bind 127.0.0.1
