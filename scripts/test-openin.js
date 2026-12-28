#!/usr/bin/env node
/**
 * Test the built OpenIn* bookmarklets (dist/) on each platform
 * Run: npm run build && node scripts/test-openin.js
 */
// cSpell:words openin openinbrave openinddg openinedge openinopera openinorion openintextastic openinworkingcopy
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');

const platforms = {
    iPhone: {ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', touchCallout: true},
    iPadDesktopMode: {ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', touchCallout: true},
    macOS: {ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', touchCallout: false},
    Android: {ua: 'Mozilla/5.0 (Linux; Android 10; K)', touchCallout: false},
    Windows: {ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', touchCallout: false}
};

const page = 'https://github.com/mobilemind/OpenInlets?a=1&b=x%20y#top';
const bare = page.slice('https://'.length);
const encoded = encodeURIComponent(page);

// [bookmarklet, URL on iOS/iPadOS, URL on macOS (null = stays put)]
const cases = [
    ['openinbrave', `brave://open-url?url=${encoded}`, null],
    ['openinchrome', `googlechromes://${bare}`, `google-chrome:${page}`],
    ['openinddg', `ddgQuickLink://${bare}`, null],
    ['openinedge', `microsoft-edge-${page}`, `microsoft-edge:${page}`],
    ['openinfirefox', `firefox://open-url?url=${encoded}`, null],
    ['openinfirefox-focus', `firefox-focus://open-url?url=${encoded}&private=true`, null],
    ['openinfirefox-private', `firefox://open-url?url=${encoded}&private=true`, null],
    ['openinopera', `touch-${page}`, null],
    ['openinorion', `orion://open-url?url=${encoded}`, null],
    ['openintextastic', `textastic://${bare}`, null],
    ['openinworkingcopy', `working-copy://show?remote=${encodeURIComponent('https://github.com/mobilemind/OpenInlets')}.git`, null]
];

// returns the URL the bookmarklet navigates to, or null if it stays put
function run(name, {ua, touchCallout}) {
    const file = path.join(__dirname, '..', 'dist', `${name}.bookmarklet`);
    const code = decodeURIComponent(fs.readFileSync(file, 'utf8').slice('javascript:'.length));
    const url = new URL(page);
    let destination = null;
    const location = {
        hash: url.hash,
        host: url.host,
        origin: url.origin,
        pathname: url.pathname,
        protocol: url.protocol,
        search: url.search,
        get href() { return page; },
        set href(value) { destination = value; }
    };
    vm.runInNewContext(code, {CSS: {supports: () => touchCallout}, location, navigator: {userAgent: ua}});
    return destination;
}

let passed = 0;
for (const [name, ios, mac] of cases) {
    const expected = {iPhone: ios, iPadDesktopMode: ios, macOS: mac, Android: null, Windows: null};
    for (const [platform, url] of Object.entries(expected)) {
        assert.strictEqual(run(name, platforms[platform]), url, `${name} on ${platform}`);
        passed += 1;
    }
}
console.log(`OpenIn tests passed: ${passed}`);
