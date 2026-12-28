// verify iOS, iPadOS or visionOS, then swap in URL protocol of Textastic iOS app
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = location.href.replace(/^https?/, 'textastic');
}
