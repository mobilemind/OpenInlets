// verify iOS, iPadOS or visionOS & then prefix URL with protocol for Opera iOS app
// touch-http://URL_WITHOUT_SCHEME or touch-https://URL_WITHOUT_SCHEME

if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `touch-${location.href}`;
}
