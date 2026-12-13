# CYARO MOVIE V2 (core build)
Frontend-only. Open `index.html` directly, or run `npx serve .`.
Pages: series, series-details (seasons/episodes), actors, directors, actor-details, director-details; index, movies, movie-details (reviews, favorites, share, demo player), search (instant, history, keyboard nav). Includes: home (hero slider, promo banner, carousels, genres), movies page with filters, details dialog, watchlist (localStorage), EN/AR/KU with RTL, light/dark, winter mode with snow (respects reduced motion).
Posters are generated gradient art; swap in TMDB images (with attribution) via a `poster` field.

## Added in this update
- New pages: `watchlist.html`, `favorites.html`, `profile.html`, `calendar.html`, `about.html`, `contact.html`, `privacy.html`, `terms.html`, `404.html` (all in EN / AR / KU, light and dark, winter mode).
- `js/pages2.js` holds these pages and their translations; they hook into `app.js` through `window.EXTRA`.
- Fixed: Series and Actors pages crashed on load (script-order error). Header no longer overflows at 320 px.
- Demo data only: the calendar's upcoming titles are fictional, and the contact form saves to localStorage and sends nothing.
- Still to build: admin dashboard, watch/player page, real posters and portraits, series in the watchlist, favorite actors/directors, reviews on series.

## Admin dashboard (frontend demo)
Open `admin/index.html` directly (it is no longer linked from the public footer). Pages: Overview, Movies, Series, Actors, Directors, Advertisements, Seasonal, Settings.
- Add / edit / delete works for movies, series, actors, directors and ad campaigns. Changes are stored in localStorage (`adm`) and applied to the public site by `js/overlay.js`.
- Ads: the homepage shows the first enabled campaign for its placement within its start/end dates. Seeded ads keep their EN/AR/KU text until you edit them; edited ads show the text you typed in every language.
- Poster, backdrop, portrait and banner uploads are previews only and are not saved.
- The admin UI is English-only. "Reset admin changes" in Settings restores the sample data.

## Real images and colours
- `js/images.js` loads real posters, backdrops and portraits at runtime, lazily and cached in localStorage (`img2`). Default source: Wikipedia/Wikimedia (no key). With a free TMDB v3 API key saved in Admin > Settings it uses TMDB instead (posters plus wide backdrops), falling back to Wikipedia. If nothing is found, the gradient poster or initials stay. It needs an internet connection in the browser.
- Wikipedia only provides one image per title, so details-page backdrops reuse the poster unless a TMDB key is set. Film posters on Wikipedia are non-free; check licensing before a public launch. If you use TMDB, keep its attribution and follow its terms.
- Accent colour: the ◐ button in the header (and Profile) offers 7 presets plus a custom colour, saved in localStorage (`accent`). It also themes the admin.

## Watch page / player
- `watch.html?t=m&id=1` (movie) or `watch.html?t=s&id=1&sn=0&ep=0` (series). The Watch / Trailer buttons and episode rows link here.
- Controls: play/pause, seek, volume, speed, subtitles, quality (only when a title has several sources), theater mode, fullscreen, previous/next episode (series), keyboard shortcuts (Space/K, F, M, T, arrow keys). Progress is saved and resumed for titles that have a video source.
- Titles have no video by default, so the page shows a demo state with: a bundled generated clip (`assets/video/demo.webm`, with EN/AR/KU subtitles) and "Open a video file" (plays a file from your device; nothing is uploaded).
- To attach your own licensed or self-made video to a movie: Admin > Movies > Edit > "Video sources" (one per line: `URL` or `720p|URL`) and "Subtitles" (`English|URL-to-.vtt`). Only http(s) and relative URLs are accepted.
- Serve the folder with a server that supports HTTP range requests (for example `npx serve .`) or seeking will not work. Python's `http.server` does not support them.

## Update: fixes and improvements
- **Home slider** now changes only the hero (it used to rebuild the whole page every 6.5 s). It pauses on hover/focus and when the tab is hidden, and does not auto-advance with `prefers-reduced-motion`.
- **No more full-page redraws** for watchlist, favourite and "helpful" clicks; buttons and the header count update in place. Scroll position is kept when the page does need to re-render (language, theme, review posted).
- **Continue watching** no longer shows fake default progress; the row is hidden until something has really been watched, and shows a progress bar.
- **"Trending" renamed to "New releases"** (it was only sorted by year). New EN/AR/KU strings are in `js/i18n2.js`; the Kurdish and Arabic text should be reviewed by a native speaker.
- **Christmas countdown** now ticks live (days, hours, minutes, seconds) and only shows in the 45 days before 25 December (before, it counted about 11 months to the next Christmas in January).
- **Security**: reviewer names, review text and search history are HTML-escaped. Search now also finds series by cast, creator and genre.
- **Series page**: the button is "Watch episode 1" (it was labelled "Trailer").
- **SEO**: every page has its own title, description and Open Graph tags, a favicon, `lang="en"` and a `<noscript>` message. Admin pages are `noindex`. Link previews still cannot show per-title details, because content is drawn by JavaScript; that needs pre-rendering or a server.
- The admin demo link was removed from the public footer.
- **Cards are real links** (movies, series, hero Details button): middle-click / open in new tab / copy link now work, and keyboard users tab to a normal link. The watchlist `+` button stays a separate button, and its accessible name includes the title.

## Before a real launch (not done here, needs decisions)
- Admin has **no login** and saves only in the browser, so visitors never see admin changes. Use a real backend with authentication (for example Supabase or Firebase).
- Keep any TMDB key on a server, not in the browser.
- Store image URLs in your database instead of looking them up on Wikipedia for each visitor.
- Use HLS/DASH for real streaming and only licensed content.

## Update: UI/UX and ratings
- **Your rating**: 1-5 star picker on every movie page (hover preview, keyboard accessible, Clear button). Saved in `localStorage` (`myr`), shown as a gold badge on cards, and cleared by Profile > Reset.
- **UI polish**: card lift and accent ring on hover/focus, section headings with accent bar, stronger primary buttons with press feedback, animated hero text, blurred rating chips, and all motion disabled for `prefers-reduced-motion`.

## Update: no row scrollbar, more titles, anime
- **Scrollbars removed** from the horizontal rows (home, similar movies, etc.). Rows still scroll by touch, trackpad, shift+wheel and keyboard, and on desktop hovering a row shows round previous/next arrow buttons (RTL-aware).
- **Anime**: new genre tile, nav link (opens `movies.html?g=anime`), homepage rows "Anime films" and "Anime series", plus a "Top series" row. Spirited Away is now filed under Anime.
- **More titles**: 31 new films (12 anime, plus crime, sci-fi, fantasy, horror, war, drama, three more winter films) and 15 new series (10 anime). New genres: Anime, Crime, Fantasy, Horror. All data is in the block at the end of `js/data.js`.
- Ratings are approximate; EN/AR/KU strings for the new genres should be reviewed by a native speaker.

## Update: UI/UX pass
- **Snow** now sits behind the content, is sparser, and is off on the watch page.
- **Hero**: always light text on a dark scrim (readable in light theme); new **Play** button; prev/next arrows and a pause/play control for the slideshow.
- **Header**: only search, watchlist, profile, language and theme stay in the bar. Season, weather effect and accent colour moved into a Settings popover (Esc or click outside closes it). On phones language and theme are in that popover too.
- **Mobile nav**: last tab is now **More** (actors, directors, watchlist, favourites, calendar, profile, genres, legal links).
- **Home**: the sponsored banner is smaller and sits after the second row; new "My Watchlist" row appears once you add titles.
- **Movies**: genre chips, search above the grid, filters in a bottom sheet on phones (with active-filter count), filters saved in the URL (`?g=&c=&r=&d=&s=&q=`), themed selects and range slider.
- **Cards**: real-poster cards now show the title under the poster (the link keeps an accessible name); the "+" button shows on hover/focus on desktop.
- **Details**: director and cast are clickable chips with portraits; Similar movies come before reviews; Favourite and Share are icon buttons; review form uses the star picker; stars are visible on the dark hero.
- **Watch**: breadcrumb "Back" above the player and a clearer demo badge.
- New EN/AR/KU strings (`ux_*` in `js/i18n2.js`): Arabic and Kurdish should be checked by a native speaker.

## Update: UI/UX details pass 2
Found by rendering every page on desktop and phone, in English and Kurdish (RTL), and reading the code.
- **Bug: "Back to details" was invisible on phones** (watch page). A generic `nav{display:none}` rule hid every `<nav>`, not only the header menu. The breadcrumb now stays visible and has a 44 px tap target.
- **Bug: watch page demo state was clipped on phones.** The "Play demo clip" and "Open a video file" buttons were cut off. The box now grows to its content and the buttons are full width.
- **Review box used a monospace font** (textarea did not inherit the site font). Fixed, with a minimum height.
- **Two rating widgets disagreed on the details page.** The review form pre-filled 5 stars while "Rate this movie" was empty. The review form now starts from your own rating and asks you to pick stars before posting.
- **Series page matches Movies:** genre chips (also `series.html?g=anime`) replace the unlabeled "Any" dropdown; search and sort have accessible names.
- **Grammar:** "1 seasons" is now "1 season" (English); counts for episodes follow the same rule.
- **Arabic/Kurdish pages:** English titles and synopses keep their own text direction (the full stop no longer jumps to the wrong side); the reviews heading no longer leaves its accent bar alone on a line; the "(4 reviews)" brackets use `<bdi>`.
- **Mobile hero:** Play sits on its own row; Details and Add to watchlist share the next row, with no wrapped labels. Season tabs scroll sideways instead of wrapping into several rows.
- **Small things:** a "Skip to content" link for keyboard users; only one toast at a time (they used to overlap); placeholder colour; a stray unstyled link removed from the "title not found" state.
- New strings `ux_skip` and `ux_pickrate` (EN/AR/KU) are in `js/i18n2.js`; Arabic and Kurdish need a native-speaker check.

### Still recommended (not done here, needs a decision)
- Series cannot be added to the watchlist or favourites, and have no reviews/rating (the movie page does).
- Arabic/Kurdish translations of synopses and titles (only the interface is translated).
- Real images: with no network or API key the site shows gradient posters, so the hero's right side is empty.
- The review form and contact form still save only in the browser.

## Update: snow and rain v2
- **Why it looked weak before:** the effect canvas sat behind the page, so the hero, posters and cards (all opaque) hid almost all of it. It was only visible in the gaps between sections.
- **Two layers now.** `#snow` (behind the page) holds far flakes and drops; `#snow2` (created by `js/app.js`, above the content but below the header, popovers and bottom bar) holds the near ones, so weather is visible over the hero and posters. Both ignore clicks.
- **Snow:** crystals and six-arm flakes now tumble in 3D, soft out-of-focus flakes add depth, and flakes shift with a depth-based **parallax when you scroll**. Light theme uses a blue-grey colour that stays visible on both the dark hero and the pale page. The pointer still pushes flakes aside.
- **Rain:** near-layer streaks in front of the content, ripples and splashes that land on the **top edge of the bottom bar** on phones (and the bottom of the screen on desktop), droplets running down the glass, a soft overcast tint and a low fog gradient.
- **Lightning is gentler:** it was a full-screen flicker; it is now a dim glow from the top with two soft pulses, rare (every 16 to 42 s), dark theme only. This stays far below the limit of 3 flashes per second.
- **Performance:** measured in a software-rendered browser, rain averages 56 fps against 44 fps before (weather off: 61). Large canvas gradients (fog) were the slowest part and are now CSS; the pixel density is capped at 1.5; and if a device stays below about 30 fps the particle count is cut by 40% automatically.
- **Settings:** the weather button that cycled through modes is now a picker with four options: Auto, Snow, Rain, Off. It applies instantly without reloading the page and keeps keyboard focus.
- Still off on the watch page, and fully off (no canvas, no tint, no fog) with `prefers-reduced-motion`.
- Note: the old "Snow animation" checkbox in Admin > Settings still sets only the default; the picker in the header Settings is the main control.


## Update: more titles, cartoons, details panel
- **Content nearly doubled:** 78 films (was 43) and 36 series (was 21). New file `js/data2.js` (loaded after `i18n2.js` on every page, admin included) holds everything added here, so `data.js` is untouched.
- **New genres:** Cartoons, Adventure, Mystery, Family, Documentary (EN/AR/KU labels in `data2.js`). They appear in the genre tiles, filters, search and the More menu automatically.
- **New titles:** 15 cartoons and family films (Toy Story, The Lion King, Spider-Verse, Up, Inside Out, Zootopia, Frozen and more), 8 anime films (Castle in the Sky, Paprika, Kaguya, Suzume, The Boy and the Heron and more), adventure and mystery (Raiders, Jurassic Park, Life of Pi, Knives Out, Memento), documentaries (Free Solo, My Octopus Teacher, Senna), and world cinema (Capernaum, The Salesman, Persepolis). Series: Avatar: The Last Airbender, Rick and Morty, Arcane, Hunter x Hunter, Naruto, Mob Psycho 100, Your Lie in April, Haikyu!!, Spy x Family, Frieren, Planet Earth II, Band of Brothers, The Last of Us, Mindhunter, Wednesday.
- **Home page:** new rows "Cartoons and family animation", "Animated series", "Adventure and mystery" and "Documentaries".
- **Details panel** on every movie and series page: runtime (or total episodes), country, decade, rank in its genre, "Good for" mood chips, and awards for titles where a win is well known. Runtime, country, decade, rank and mood are calculated from the existing data; awards are a short hand-written list in `window.AWARDS` (`data2.js`).
- Ratings, runtimes and episode counts are approximate; check them before a public launch. Arabic and Kurdish labels need a native-speaker review.

## Update: v3 visual pass (`css/v3.css`)
- **Hero:** sharp poster card beside the text on a soft blurred backdrop (a small poster stretched to full width looked blurry). Real wide backdrops (TMDB) stay sharp.
- **Details page bug fixed:** director, cast, tags and rating were invisible once the backdrop loaded, because `.im span` hid every span inside the banner. The backdrop now sits on its own layer (`.bdb`).
- **Cards:** gold rating pill, hover play button, add button, accent ring, row arrows outside the posters. Series cards match.
- **Genre tiles:** one colour pair, icon, film count and a tilted poster for each genre.
- **Language switch:** EN | عربي | کوردی buttons in the header (the select stays in the phone settings menu).
- **Arabic and Kurdish Sorani:** Kufi headings, taller line height, English titles aligned to the right edge, `lang="ckb"` for Kurdish.
- New string `tt` (EN/AR/KU) needs a native-speaker check. Movie titles and synopses are still English.

## Update: v3.1 UX pass
- **Honest buttons:** titles with no video attached say "Watch preview" and hide the trailer button (attach video in Admin > Movies to get "Play").
- **Shorter home:** removed the Adventure, Documentary and animated-series rows (still reachable from genres); genre tiles now come right after Top Rated.
- **Hero swipe** on touch screens (direction follows the language).
- **Loading shimmer** on posters until the image arrives.
- **Weather effects start off on phones** unless the visitor chose one.
- **Arabic-style digits** (`js/v3.js`) for ratings, years and counts in Arabic and Kurdish. Titles keep their own digits.
- Search page spacing is now right-to-left safe; RTL card titles align to the right.
- Not done: series watchlist/ratings/reviews, translated titles and synopses.

## Update: v4 (images, series, ads, weather, animation)
New files: `js/v4.js`, `css/v4.css`, `js/i18n4.js`, `js/imagemap.js`. They load on every public page after the older files.

**Images**
- `js/imagemap.js` lets you list your own poster/backdrop URLs (or local files in `assets/img/`) per title; titles can also have `poster:` / `backdrop:` fields. These win over TMDB and Wikipedia and need no lookups. Only http(s) or plain relative paths are accepted.
- Lookups to TMDB/Wikipedia now run at most 4 at a time, so a page with many posters no longer fires dozens of requests at once.
- Posters with no image yet have a textured fallback (light, shade and diagonal grain) instead of a flat gradient.
- Not done: real image files. No images are bundled, so add your own licensed images or a TMDB key (see above).

**Series**
- Series can now be added to the watchlist (+ on cards and a button on the page), marked as favourite, and rated 1 to 5 stars. They appear on the Watchlist and Favorites pages in their own "Series" section; the header count includes them. Stored in `swl`, `sfav`, `smyr`; Profile > Reset clears them.
- Not done: written reviews for series.

**Ads (reklam)**
- Six placements: top strip (home, movies, series; closable for the session), homepage banner, winter banner, between rows (home), details-page box, and a skippable video pre-roll on the watch page (skip after 5 s, auto-continues after 10 s, shown once per title per session).
- Several ads in the same placement rotate (every 8 to 9 s, paused on hover). Banner images: Admin > Advertisements > "Banner image URL".
- Views and clicks per campaign are counted and shown in Admin (Views, Clicks, CTR). A view is counted when at least half the ad is on screen. These counts live in this browser only (`adstat`).
- The ad class was renamed from `.ad` to `.promo`, because some ad blockers hide `.ad`.
- Still needs a backend: visitors never see ads made in the admin, and counts are not shared between visitors. Replace `localStorage` with a real database for that.
- The sample ads advertise the ad space itself; replace them with real campaigns.

**Snow and rain**
- Near snowflakes fade out over headings, text, buttons and chips, so they never cover what people read.
- Rain: droplet trails fade out smoothly; ripples are weaker on desktop and only strong where the phone's bottom bar is; frosted-glass header while it rains.
- Winter: a thin uneven snow drift sits on the header (not on the watch page).
- Phones: weather is now on by default with a lighter particle count, but stays off on devices with fewer than 4 CPU cores or with Data Saver on. The visitor's own choice still wins.

**Animation** (all off with `prefers-reduced-motion`)
- Page fade-in and cross-page fade (Chromium), sections and cards that fade up in sequence as you scroll, and a slow drift on the hero backdrop.
- Not done: hover trailer previews (needs real trailer files per title).

**Layout**
- Phone hero no longer has empty space above and below the text, so the first row of titles is visible sooner.
- The last row of genre tiles stretches to fill the row.

**Still not done (needs decisions or a server)**
- Translated titles and synopses; per-title link previews and SEO (pages are drawn by JavaScript; needs pre-rendering); a real admin login and database; Arabic and Kurdish text for the new strings should be checked by a native speaker.


## Update: v5 (fixes and details)
New files: `js/data3.js`, `css/v5.css` (loaded on every page).
- **Fixed:** "Open a video file" on the watch page was white on pale blue (almost invisible); it is now a clear outlined button.
- **New content:** 14 films and 3 series, including 2023–2025 titles (Dune: Part Two, Oppenheimer, Inside Out 2, The Wild Robot, Anora, Sinners, KPop Demon Hunters; Shōgun, Adolescence, Severance) so "New releases" is really new. Extra comedy, romance, horror, mystery and family titles. Ratings and runtimes are approximate; check them before launch.
- **Brand:** "V2" removed from the logo, footer, page titles and About/legal text.
- **Ratings** always show one decimal (9.0, not 9).
- **Similar movies** now ranks by genre, shared director, shared cast, era and rating (it used to take any title in the same genre, then anything).
- **Sample reviews** are labelled "Sample" so they are not mistaken for real ones.
- **Sponsor box** on details pages moved below "Similar" so the details come first.
- **Movies filters:** new Decade filter (saved in the URL as `?y=`), and the rating slider says "Any" instead of 0.
- **Genre tiles** with only one title are hidden.
- **Search / not found:** no-results state shows genre links; "title not found" pages have a Search button.
- **Mobile:** details page poster is smaller so the Watch button is visible without scrolling; larger touch targets (hero arrows, rating stars, filter chips, ad close, footer links, card + button).
- Not done: real poster images, hero height with real backdrops, translated titles/synopses, backend for admin/ads/reviews, and a native-speaker check of the new Arabic/Kurdish strings (`ux_sample`, `ux_decade`, `ux_older`).
