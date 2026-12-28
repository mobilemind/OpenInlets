// verify iOS, iPadOS or visionOS, prefix URL w/ Firefox iOS protocol, & add private suffix
if (CSS.supports('-webkit-touch-callout', 'none')) {
    location.href = `firefox://open-url?url=${encodeURIComponent(location.href)}&private=true`;
}
