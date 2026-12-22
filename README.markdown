# Multilingual Word Clock

[Open the clock](https://ytlim1.github.io/word-clock/)

Choose EN, 繁 or 简. The clock follows local device time. Each illuminated corner adds one minute to the phrase, clockwise from the top left. English shows the exact 24-hour time below the face. Chinese shows the current two-hour period (時辰 or 时辰).

Choose Moonlit (default) or Charcoal beside the language controls. The page stores language and background separately in localStorage when available. The clock uses no external libraries or analytics.

Open index.html locally or serve the repository root as a static site. Open tests/index.html in a browser to check all 4,320 minute readings with a simulated clock. Run node tests/matrix.js for the Chinese character checks.
