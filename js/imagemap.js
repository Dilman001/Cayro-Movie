/* Your own image URLs (fastest and most reliable: no Wikipedia/TMDB lookups in the visitor's browser).
   Key:  'm:ID' = movie, 's:ID' = series, 'p:' + encodeURIComponent('Full Name') = actor or director
   p = poster (2:3 portrait)   b = wide backdrop (16:9)
   Use files you own or are licensed to use. Local files (assets/img/...) or https:// URLs both work.
   Anything not listed here falls back to TMDB (if a key is saved in Admin > Settings), then Wikipedia, then the gradient poster.
   You can also add `poster:` and `backdrop:` fields directly to a title in js/data.js / Admin. */
window.IMGMAP = window.IMGMAP || {
  // 'm:1': { p: 'assets/img/inception.jpg', b: 'assets/img/inception-wide.jpg' },
  // 's:3': { p: 'https://example.com/breaking-bad.jpg' },
  // 'p:Christopher%20Nolan': { p: 'assets/img/nolan.jpg' },
};
