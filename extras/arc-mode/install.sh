#!/bin/zsh
set -euo pipefail
if [ "${1:-}" = "--help" ] || [ "${1:-}" = "-h" ]; then
  echo "extras/arc-mode/install.sh [destination folder] [data folder]"
  echo "Installs the arc-mode Release build as Arc Clone.app with its own data folder. The data of an official Ardia stays as it is."
  echo "If Arc is installed, the icon is the icon of that Arc with a different hue. The script makes the icon on this computer."
  exit 0
fi
here="$(cd "$(dirname "$0")" && pwd)"
repo="$(cd "$here/../.." && pwd)"
source_app="$repo/apps/browser/build/Build/Products/Release/Ardia.app"
dest_dir="${1:-/Applications}"
data_dir="${2:-$HOME/Library/Application Support/Arc Clone}"
name="Arc Clone"
app="$dest_dir/$name.app"
arc_icon="/Applications/Arc.app/Contents/Resources/AppIcon.icns"

[ -d "$source_app" ] || { echo "install: no Release build at $source_app" >&2; exit 1; }
if pgrep -f "$app/Contents/MacOS/" >/dev/null; then echo "install: quit $name first" >&2; exit 1; fi

mkdir -p "$dest_dir" "$data_dir/config"
rm -rf "$app"
ditto "$source_app" "$app"
plist="$app/Contents/Info.plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.ardia.browser.arcmode" "$plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleName $name" "$plist"
/usr/libexec/PlistBuddy -c "Set :CFBundleDisplayName $name" "$plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleDisplayName string $name" "$plist"
mv "$app/Contents/MacOS/Ardia" "$app/Contents/MacOS/$name"
/usr/libexec/PlistBuddy -c "Set :CFBundleExecutable $name" "$plist"
if [ -f "$arc_icon" ]; then
  work="$(mktemp -d)"
  if swift "$here/icon.swift" "$arc_icon" "$work/AppIcon.iconset" && iconutil -c icns "$work/AppIcon.iconset" -o "$app/Contents/Resources/AppIcon.icns"; then
    /usr/libexec/PlistBuddy -c "Delete :CFBundleIconName" "$plist" 2>/dev/null || true
    /usr/libexec/PlistBuddy -c "Set :CFBundleIconFile AppIcon" "$plist" 2>/dev/null || /usr/libexec/PlistBuddy -c "Add :CFBundleIconFile string AppIcon" "$plist"
  else
    echo "install: no icon change" >&2
  fi
  rm -rf "$work"
fi
/usr/libexec/PlistBuddy -c "Delete :LSEnvironment" "$plist" 2>/dev/null || true
/usr/libexec/PlistBuddy -c "Add :LSEnvironment dict" "$plist"
/usr/libexec/PlistBuddy -c "Add :LSEnvironment:ARDIA_DATA_DIR string $data_dir" "$plist"
[ -f "$data_dir/config/config.json" ] || cp "$here/config.json" "$data_dir/config/config.json"
codesign --force --deep --sign - "$app" >/dev/null 2>&1
echo "installed: $app"
echo "data:      $data_dir"
