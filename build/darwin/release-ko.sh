#!/bin/bash
set -euo pipefail

if [[ $# != 3 ]]; then
  echo "Usage: bash build/darwin/release-ko.sh VERSION ED25519_PEM OUTPUT_DIR" >&2
  exit 2
fi
version=$1
key=$2
output=$3
if [[ ! $version =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]; then
  echo "Use a numeric release version such as 1.0.0." >&2
  exit 2
fi
if [[ $(uname -s) != Darwin ]]; then
  echo "Build the app on macOS." >&2
  exit 2
fi
if [[ -e $output || -L $output ]]; then
  echo "Choose a new output directory: $output" >&2
  exit 2
fi

openssl=${OPENSSL:-openssl}
tmp=$(mktemp -d /tmp/magpie-ko-release.XXXXXXXX)
trap 'rm -rf "$tmp"' EXIT
"$openssl" pkey -in "$key" -pubout -outform DER -out "$tmp/public.der"
# Ed25519 SubjectPublicKeyInfo has a fixed header and a 32-byte public key.
if [[ $(wc -c < "$tmp/public.der") -ne 44 || $(xxd -p -l 12 "$tmp/public.der") != 302a300506032b6570032100 ]]; then
  echo "Use an Ed25519 release key." >&2
  exit 2
fi
public_key=$(tail -c 32 "$tmp/public.der" | base64 | tr -d '\n')
arch=$(uname -m)
[[ $arch != x86_64 ]] || arch=amd64

# The runtime overlay cannot target a file under the Go module cache.
goroot=$(go env GOROOT)
ln -s "$goroot" "$tmp/go"
GOROOT="$tmp/go" GOTOOLCHAIN=local PATH="$tmp/go/bin:$PATH" GOOS=darwin GOARCH="$arch" CGO_ENABLED=1 \
  make app VERSION="$version" LDFLAGS="-s -w -X main.version=$version -X github.com/yetone/magpie/internal/update.personalReleaseKey=$public_key"

app=magpie.app
install -m 755 build/darwin/magpie-ko "$app/Contents/MacOS/magpie-ko"
/usr/libexec/PlistBuddy \
  -c 'Set :CFBundleIdentifier io.github.devonlyian.magpie.korean' \
  -c 'Set :CFBundleExecutable magpie-ko' \
  -c 'Set :CFBundleName Magpie Korean' \
  -c 'Set :CFBundleDisplayName Magpie 한국어' "$app/Contents/Info.plist"
codesign --force --sign - "$app/Contents/MacOS/magpie"
codesign --force --sign - "$app"
codesign --verify --deep --strict "$app"

asset="magpie-darwin-$arch.zip"
ditto -c -k --keepParent "$app" "$tmp/$asset"
(
  cd "$tmp"
  shasum -a 256 "$asset" > SHA256SUMS
  { printf 'magpie release %s\n' "$version"; cat SHA256SUMS; } > signed-message
)
"$openssl" pkeyutl -sign -rawin -inkey "$key" -in "$tmp/signed-message" -out "$tmp/signature"
base64 < "$tmp/signature" | tr -d '\n' > "$tmp/SHA256SUMS.sig"
printf '\n' >> "$tmp/SHA256SUMS.sig"
mkdir -- "$output"
mv -- "$tmp/$asset" "$tmp/SHA256SUMS" "$tmp/SHA256SUMS.sig" "$output/"
printf '%s\n' "$output/$asset"
