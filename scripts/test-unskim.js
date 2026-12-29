#!/usr/bin/env node
/**
 * Test the built unskim bookmarklet (dist/)
 * Run: npm run build && node scripts/test-unskim.js
 */
// cSpell:words skimresources sref
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');

const bookmarklet = fs.readFileSync(path.join(__dirname, '..', 'dist', 'unskim.bookmarklet'), 'utf8');
const code = decodeURIComponent(bookmarklet.slice('javascript:'.length));

// returns the URL the bookmarklet navigates to, or null if it stays put
function unskim(href, {pasted = null, error = '', ios = true} = {}) {
    let destination = null;
    vm.runInNewContext(code, {
        URL,
        URLSearchParams,
        CSS: {supports: () => ios},
        document: {location: {href}, querySelector: () => ({textContent: error})},
        window: {location: {replace: (url) => { destination = String(url); }}, prompt: () => pasted}
    });
    return destination;
}

const target = 'https://example.com/page';
const bare = `go.skimresources.com/?id=1&url=${encodeURIComponent(target)}&sref=a%7Cb`;
const wrap = (url) => `https://go.skimresources.com/?url=${encodeURIComponent(url)}`;
const errorPage = 'safari-resource:/ErrorPage.html';
const errorText = `Safari can’t open the page “${bare}” because Safari can’t find the server.`;

// [name, actual, expected]
const cases = [
    ['skim page', unskim(`https://${bare}`), target],
    ['Mac error page', unskim(errorPage, {error: errorText}), target],
    ['pasted link', unskim('data:text/html,', {pasted: ` https://${bare} `}), target],
    ['pasted without scheme', unskim('https://example.com/', {pasted: bare}), target],
    ['Mac, no skim link', unskim('https://example.com/', {pasted: bare, ios: false}), null],
    ['cancelled', unskim('data:text/html,'), null],
    ['pasted non-link', unskim('data:text/html,', {pasted: 'not a link'}), null],
    ['double-encoded', unskim(wrap(encodeURIComponent(target))), target],
    ['partly double-encoded', unskim('https://r.example/?url=https%3A%252F%252Fexample.com%252Fpage'), target],
    ['literal % kept', unskim(wrap('https://x.com/100%')), 'https://x.com/100%'],
    ['tracking stripped', unskim(wrap('https://x.com/?q=a%20b&utm_source=z&ref=1&refund=2')), 'https://x.com/?q=a%20b&refund=2']
];

for (const [name, actual, expected] of cases) {
    assert.strictEqual(actual, expected, name);
}
console.log(`unskim tests passed: ${cases.length}`);
