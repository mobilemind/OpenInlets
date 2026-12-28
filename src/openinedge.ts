// iOS, iPadOS & visionOS use microsoft-edge-http(s)://URL_WITHOUT_SCHEME
// macOS uses microsoft-edge:URL

if (/Mac/.test(navigator.userAgent)) {
    location.href = `microsoft-edge${CSS.supports('-webkit-touch-callout', 'none') ? '-' : ':'}${location.href}`;
}
