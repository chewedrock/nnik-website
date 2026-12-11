# projects

One file per project. The file name is the page address: `the-cities-of-io.json` → nikhilnagaraj.in/works/the-cities-of-io.
The homepage wall, the popups and the project pages all read these files.

- `title`, `subtitle`, `year` ("2020" or "2019–2022"): newest first is automatic.
- `order`: only breaks ties between projects of the same year (lower first). Optional.
- `filter`: which homepage filter it sits under: installations, theatre, concerts, compositions or podcast.
- `poster` (still in public/media/posters/, gets the glitch by default), `video` (short clip, optional), `focus` ("50% 22%": which part of the poster stays in frame when a wall tile crops it; centre if left out).
- `description`, `credits` ["role: name"], `support`, `links` [["phrase", "https://…"]] (first mention only).
- `performances` + `performancesLabel`, `gallery` [{src, w, h, wide}], players: `bandcampAlbum` + `tracks`, `spotifyShow` + `episodes`, `soundcloud`, `youtube`.
