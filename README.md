# Sonny — ...no cheer

Static, mobile-first site for the fictional dark Americana project. No backend. Video plays from YouTube only.

Live: https://sonny-no-cheer.vercel.app

## Local preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## Add a release

All catalogue data lives in [`data/releases.js`](data/releases.js).

1. Paste the YouTube ID into `youtubeId`.
2. Set `published: true` on the release and on each track that should appear.
3. Save. Unpublished items stay in the file and stay off the page.

`Raise You Right` is already filled in with lyrics and `published: false`. When the video is up, add the ID and flip the flags.

## Images

Keep stills in [`images/`](images/) as compressed `.webp` files, ideally under ~250 KB each. Do not put MP4, MOV, or WAV files in this repo.

## Deploy

Push to GitHub and import the repo on Vercel. Framework preset: Other. No build command. Output directory: `.`
