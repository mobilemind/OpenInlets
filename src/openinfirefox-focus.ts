// verify iOS, iPadOS or visionOS, prefix URL w/ Firefox Focus protocol, & add private suffix
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `firefox-focus://open-url?url=${encodeURIComponent(location.href)}&private=true`;
}
