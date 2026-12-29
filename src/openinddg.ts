// verify iOS, iPadOS or visionOS & then prefix URL with protocol for DuckDuckGo Browser

if (CSS.supports('-webkit-touch-callout', 'none')) {
        location.href = `ddgQuickLink://${location.host}${location.pathname}${location.search}${location.hash}`;
}
