// iOS, iPadOS & visionOS use googlechrome(s)://URL_WITHOUT_SCHEME
// macOS uses google-chrome:URL

if (/Mac/.test(navigator.userAgent)) {
    type ChromeScheme = 'googlechrome://' | 'googlechromes://';
    const chromeScheme: ChromeScheme = `googlechrome${location.protocol === 'https:' ? 's' : ''}://`;
    location.href = CSS.supports('-webkit-touch-callout', 'none')
        ? `${chromeScheme}${location.host}${location.pathname}${location.search}${location.hash}`
        : `google-chrome:${location.href}`;
}
