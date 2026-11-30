package update

import (
	"strings"

	"github.com/yetone/magpie/internal/settings"
)

// PersonalReleaseRepo is the GitHub repository for Korean macOS releases.
const (
	PersonalReleaseRepo = "devonlyian/magpie"
	personalTagPrefix   = "ko-v"
)

// personalReleaseKey is the base64 Ed25519 public key set by the Korean
// macOS release build. Its presence selects the personal release source.
var personalReleaseKey string

// PersonalRelease reports whether this build uses the Korean fork's releases.
func PersonalRelease() bool { return personalReleaseKey != "" }

func githubReleaseRepo() string {
	if PersonalRelease() {
		return PersonalReleaseRepo
	}
	return releaseRepo
}

func releaseVersion(tag string) string {
	if PersonalRelease() {
		v, ok := strings.CutPrefix(tag, personalTagPrefix)
		if !ok {
			return ""
		}
		return v
	}
	return strings.TrimPrefix(tag, "v")
}

// Source is Settings' update source, "" when it is automatic: the
// usemagpie.ai feed, then GitHub when the feed can't be reached
// (fallback.go). settings.UpdateSourceSite never goes to GitHub, and
// settings.UpdateSourceGitHub never to usemagpie.ai (RootSir and Sakugar_
// on X: the site's download is slow): not for the release, on any channel
// (coldin04 on X), its files or the notes. Whichever it is, the release goes
// through Release.verify: the same ed25519 signature over SHA256SUMS, the
// version inside it and every file's hash from it. MAGPIE_UPDATE_FEED, a
// test's feed, is never overridden by it.
// Korean releases use the fork regardless of the saved source.
func Source() string {
	if PersonalRelease() {
		return settings.UpdateSourceGitHub
	}
	switch s := settings.Shared().UpdateSource; s {
	case settings.UpdateSourceSite, settings.UpdateSourceGitHub:
		return s
	}
	return ""
}
