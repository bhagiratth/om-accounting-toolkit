#!/usr/bin/env bash
# Downloads the Rhubarb Lip Sync binary into ./tools (not committed: ~240 MB)
set -euo pipefail
mkdir -p tools && cd tools
curl -sL -o rb.zip https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v1.14.0/Rhubarb-Lip-Sync-1.14.0-Linux.zip
unzip -qo rb.zip && rm rb.zip
./Rhubarb-Lip-Sync-1.14.0-Linux/rhubarb --version
