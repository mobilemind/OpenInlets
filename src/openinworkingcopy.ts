// verify host is 'github.com' (or 'bitbucket.org') & on iOS, iPadOS or visionOS
// then use URL protocol of Working Copy with "show" and top-level repo URL
// Working Copy "show" will open to the repo, performing a clone if needed
if (CSS.supports('-webkit-touch-callout', 'none') &&
    (location.host === 'bitbucket.org' || location.host === 'github.com')) {
    const repo = location.pathname.split('/').slice(0, 3).join('/');
    location.href = `working-copy://show?remote=${encodeURIComponent(location.origin + repo)}.git`;
}
