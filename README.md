# Spotify Clone

A lightweight frontend clone of the Spotify web player built with HTML, CSS and vanilla JavaScript. This project is a static demo that plays local MP3 files from the `songs/` folder and displays a simple UI.

## Features

- Browse and play local MP3 files from the `songs/` folder
- Play / Pause, Next / Previous controls
- Seek bar and volume control
- Responsive layout

## Project Structure

- `index.html` — main HTML page
- `style.css`, `utility.css` — styles
- `script.js` — JavaScript player logic
- `img/` — icons and images
- `songs/` — place MP3 files here

## Run locally

This is a static project. To run it locally you can open `index.html` directly in a browser, or serve it with a simple static server. Example using Python 3:

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Notes:

- Ensure your MP3 files are placed under the `songs/` directory.
- If the player cannot list songs, run a local static server (browsers restrict file listing for `fetch`).

## Add to GitHub

1. Create a new repository on GitHub (via the website or `gh` CLI).
2. Add the remote and push:

```bash
# replace <your-remote-url> with the repository HTTPS/SSH URL
git remote add origin <your-remote-url>
git branch -M main
git push -u origin main
```

If you prefer the GitHub CLI, after creating a repo on the website you can run:

```bash
gh repo create <your-username>/<repo-name> --public --source=. --remote=origin --push
```

## License

This project is distributed under the MIT License — see `LICENSE`.

## Credits

Created as a small demo. Replace the license name in `LICENSE` with your name if desired.
