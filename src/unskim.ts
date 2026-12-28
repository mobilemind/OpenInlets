// unskim - bypass a redirect or affiliate link: find a common URL query parameter
//          (e.g., "url=") holding a web address, and open that address.
//          On iOS & iPadOS, if the page has no such link, ask for one to be pasted.

// wrap everything in an anon function for isolation

(() => {
    // common param keys used for URLs (in priority order)
    const urlKey: string[] = ['url', 'destination', 'redirect', 'target', 'goto', 'u', 'dest', 'link', 'out'];

    // open the destination of a link; false if it has none
    const follow = (link: string): boolean => {
        // only the query string matters, so a link without "https://" works too
        const params: URLSearchParams = new URLSearchParams(link.trim().replace(/#.*/, '').replace(/^[^?]*\??/, ''));
        const found: string | undefined = urlKey
            .map((key: string) => params.get(key) ?? '')
            // decode again only if the "://" is still encoded
            .map((value: string) => /^https?(%3a|:%2f)/i.test(value) ? decodeURIComponent(value) : value)
            .find((value: string) => /^https?:/i.test(value));
        if (found) {
            // strip common tracking params without re-encoding the rest
            const targetUrl: URL = new URL(found);
            targetUrl.search = targetUrl.search.slice(1).split('&')
                .filter((pair: string) => !/^(utm_|fb_|(fbclid|gclid|msclkid|ref|referrer|ttclid|twclid)(=|$))/i.test(pair))
                .join('&');
            window.location.replace(targetUrl);
        }
        return Boolean(found);
    };

    let link: string = document.location.href;
    // macOS Safari's error page (DNS block) quotes the blocked address
    if (link.startsWith('safari-resource:')) {
        link = document.querySelector('p.error-message')?.textContent?.match(/["\u201C]([^"\u201D]*\?[^"\u201D]*)["\u201D]/)?.[1] ?? '';
    }

    // iPhone & iPad: copy the link first, then paste it here. Only iOS WebKit supports
    // -webkit-touch-callout, so this stays false on a Mac, with or without a touch screen
    if (!follow(link) && CSS.supports('-webkit-touch-callout', 'none')) {
        follow(window.prompt('unskim: paste the link', '') ?? '');
    }
})();
