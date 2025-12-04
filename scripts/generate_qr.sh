#!/bin/bash

# Check if the URL is provided
if [ -z "$1" ]; then
  echo "Usage: $0 <url>"
  exit 1
fi

URL=$1
QR_CODE_FILE="qr_code.png"

# Generate QR code using qrencode
qrencode -o $QR_CODE_FILE "$URL"

if [ $? -eq 0 ]; then
  echo "QR code generated successfully: $QR_CODE_FILE"
else
  echo "Failed to generate QR code."
  exit 1
fi