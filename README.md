# Traffic Dash

A responsive 2D HTML5 Canvas racing game project built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a modern browser, or serve the project directory with a local static server:

```sh
cd /path/to/Traffic-Dash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project structure

- `index.html` - page structure and canvas element
- `style.css` - responsive layout and canvas presentation
- `game.js` - basic game initialization and rendering setup
- `assets/` - intended location for future images, audio, and other game assets

The current project includes the arcade-style menu interface, level selection,
instructions panel, race view, pause controls, and restart controls. Full
traffic and collision gameplay has not been implemented yet.
