#!/usr/bin/env node
/**
 * Test the built OpenURLParam bookmarklet (dist/)
 * Run: npm run build && node scripts/test-openurlparam.js
 */
// cSpell:words openurlparam
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('node:vm');

const bookmarklet = fs.readFileSync(path.join(__dirname, '..', 'dist', 'openurlparam.bookmarklet'), 'utf8');
const code = decodeURIComponent(bookmarklet.slice('javascript:'.length));

// returns the URL the bookmarklet navigates to, or null if it stays put
function openUrlParam(href) {
    let destination = null;
    vm.runInNewContext(code, {
        URL,
        URLSearchParams,
        document: {location: {href}},
        window: {location: {replace: (url) => { destination = String(url); }}}
    });
    return destination;
}

const target = 'https://example.com/page';
const wrap = (value, key = 'url') => `https://example.org/?${key}=${encodeURIComponent(value)}`;

// [name, actual, expected]
const cases = [
    ['plain', openUrlParam(wrap(target)), target],
    ['other key', openUrlParam(wrap(target, 'destination')), target],
    ['key priority', openUrlParam(`${wrap('https://b.example/', 'out')}&url=https%3A%2F%2Fa.example%2F`), 'https://a.example/'],
    ['literal % kept', openUrlParam(wrap('https://example.com/100%')), 'https://example.com/100%'],
    ['%26 kept', openUrlParam(wrap('https://example.com/?q=a%26b')), 'https://example.com/?q=a%26b'],
    ['double-encoded', openUrlParam(wrap(encodeURIComponent(target))), target],
    ['partly double-encoded', openUrlParam('https://r.example/?url=https%3A%252F%252Fexample.com%252Fpage'), target],
    ['http page', openUrlParam(`http://example.org/?url=${encodeURIComponent(target)}`), null],
    ['http target', openUrlParam(wrap('http://example.com/')), null],
    ['no link', openUrlParam('https://example.org/?q=nothing-to-follow'), null]
];

for (const [name, actual, expected] of cases) {
    assert.strictEqual(actual, expected, name);
}
console.log(`OpenURLParam tests passed: ${cases.length}`);
