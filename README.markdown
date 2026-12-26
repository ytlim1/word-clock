# Multilingual Word Clock

[Open the clock](https://ytlim1.github.io/word-clock/)

Choose EN, 繁 or 简. The clock follows local device time. Each illuminated corner adds one minute to the phrase, clockwise from the top left. English shows the exact 24-hour time below the face. Chinese shows the current two-hour period (時辰 or 时辰).

Choose Automatic (default), Dawn, Daylight, Sunset, Moonlit or Charcoal beside the language controls. The page stores language and background separately in localStorage when available. The clock uses no external libraries or analytics.

Open index.html locally or serve the repository root as a static site. Open tests/index.html in a browser to check all 4,320 minute readings with a simulated clock. Run node tests/matrix.js for the Chinese character checks.

## Automatic backgrounds

Choose Automatic / 自動 / 自动. Saved selections take priority. Fixed choices never rotate. Automatic changes at the start of each local clock minute. On regular days, two landscapes are followed by one zodiac scene (12-minute cycle). On days 1–15 of Lunar New Year, landscapes and zodiac scenes alternate (8-minute cycle). Day 16 restores the regular pattern. Landscapes cycle through Dawn → Daylight → Sunset → Moonlit. The lunar year's animal changes on New Year's Day and its scenes cycle through plum dusk → moonlight → golden dawn → lantern night. Both patterns start with Dawn at local midnight. Outside the supported Gregorian years, Automatic cycles the four landscapes only. Only the current image is referenced. The browser manages caching, so repeated downloads are possible. Missing images leave the dark background visible.

The first-day table covers 2024–2047 from the [Hong Kong Observatory](https://www.hko.gov.hk/en/gts/time/conversion.htm). Extend js/zodiac.js and tests/zodiac.test.js before 2048. No remote calendar calls. Run node tests/zodiac.test.js for the date, minute and file size checks. The browser tests simulate the first and last days of the 2027 festival, focus and page restoration. Check physical iPhone layout and resume separately.

## Background preview

Open preview.html. Choose Normal or Zodiac using the floating preview controls. In Normal mode, select a background from the clock’s regular menu (Automatic changes every minute) or press Play to cycle the four landscapes every five seconds. In Zodiac mode, choose any animal and scene or play its four scenes. The clock face, header and footer use the same responsive layout as the released clock for each background. Hide controls for an unobstructed comparison; they do not affect clock size or position. The clock stays on real time. Changing a selection or hiding the page pauses playback. Exit preview returns to the normal clock. Preview selections are never saved. Run tests/preview.html over local HTTP to exercise the controls.

Select the information button beside the background menu for the version, developer and GitHub links. The current release is v1.1.0. Run tests/about.html over local HTTP to check the panel in all three languages.
