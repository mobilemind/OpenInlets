// grab the (target) "url" param from the current URL query string (location.search)

(() => {
    // default to getting the current address & making it a URL object to work with
    const origUrl: URL = new URL(document.location.href);

    // exit if URL isn't https or if searchParam is less than 13 chars ('u=https://x.y')
    if (origUrl.protocol !== 'https:' || origUrl.search.length < 13) {
        return;
    }

    // create array of common param keys used for URLs (in priority order)
    const urlKey: string[] = ['url', 'destination', 'redirect', 'target', 'goto', 'u', 'dest', 'link', 'out'],
            origParams: URLSearchParams = new URLSearchParams(origUrl.search);

    // find 1st param key match that's a valid looking URL, starting w/ 'https:'
    const urlCandidate: string | undefined = urlKey
        .map((param: string) => origParams.get(param) ?? '')
        // decode again only if the "://" is still encoded, so "%" and "%26" survive
        .map((value: string) => /^https(%3a|:%2f)/i.test(value) ? decodeURIComponent(value) : value)
        .find((value: string) => /^https:/.test(value));

    // navigate to new URL if found
    if (urlCandidate) {
        window.location.replace(new URL(urlCandidate));
    }
})();
