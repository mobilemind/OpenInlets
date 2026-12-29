// verify iOS, iPadOS or visionOS & then prefix URL with protocol of Firefox iOS app
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `firefox://open-url?url=${encodeURIComponent(location.href)}`;
}
