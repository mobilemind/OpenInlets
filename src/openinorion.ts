// verify iOS, iPadOS or visionOS & then prefix URL with protocol of Orion iOS app
// not macOS: Orion there treats orion: as its own pages ("Failed to open page")
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `orion://open-url?url=${encodeURIComponent(location.href)}`;
}
