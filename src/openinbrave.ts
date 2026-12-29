// verify iOS, iPadOS or visionOS & then prefix URL with protocol of Brave iOS app
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `brave://open-url?url=${encodeURIComponent(location.href)}`;
}
