#!/bin/zsh
# Installs the arc-mode Release build as its own app, beside an official Ardia.
#
#   extras/arc-mode/install.sh [destination folder] [data folder]
#
# The copy gets its own name (Ardia Arc), its own bundle identifier and its own data folder, so it does not touch
# the data of /Applications/Ardia.app. It is signed ad hoc: macOS asks one time to open it, and it has no updates.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
source_app="$repo/apps/browser/build/Build/Products/Release/Ardia.app"
dest_dir="${1:-/Applications}"
data_dir="${2:-$HOME/Library/Application Support/Ardia Arc}"
app="$dest_dir/Ardia Arc.app"

[ -d "$source_app" ] || { echo "install: no Release build at $source_app" >&2; exit 1; }
if pgrep -f "$app/Contents/MacOS/Ardia" >/dev/null; then echo "install: quit Ardia Arc first" >&2; exit 1; fi

mkdir -p "$dest_dir" "$data_dir/config"
rm -rf "$app"
ditto "$source_app" "$app"
plist="$app/Contents/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.ardia.browser.arcmode" "$plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleName Ardia Arc" "$plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName Ardia Arc" "$plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleDisplayName string Ardia Arc" "$plist"
/usr/libexec/PlistBuddy -c "Delete :LSEnvironment" "$plist" 2>/dev/null || true
/usr/libexec/PlistBuddy -c "Add :LSEnvironment dict" "$plist"
/usr/libexec/PlistBuddy -c "Add :LSEnvironment:ARDIA_DATA_DIR string $data_dir" "$plist"
[ -f "$data_dir/config/config.json" ] || cp "$here/config.json" "$data_dir/config/config.json"
codesign --force --deep --sign - "$app" >/dev/null 2>&1
echo "installed: $app"
echo "data:      $data_dir"
