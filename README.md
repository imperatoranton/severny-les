# Severny Les — BMW Winter Drive

Severny Les is a browser-based 3D winter driving game featuring a rear-wheel-drive BMW E34.

## Features

- Two ways to drive: endless rally and a 2.5 km sprint.
- A practice route, restart and corner-retry options.
- Adjustable graphics quality, including automatic quality and resolution settings.
- A Russian/English language selector in the main and mobile versions; the −34° edition includes a nine-language selector.
- In-game engine and exhaust audio controls and mix settings.
- Customizable camera position, mirrors, and visual lens effects.
- Gamepad support, touch controls in the mobile version, and fullscreen support where available.
- Record a run as an MP4 video (up to Full HD, 30 fps, stereo; browser support may vary).

## Play locally

The game is a static website with no build step or `npm install`. Its main and mobile pages share a local language script, so run the server from the project directory.

### 1. Download the repository

```bash
git clone https://github.com/imperatoranton/severny-les.git
cd severny-les
```

You can also use **Code → Download ZIP** on GitHub and extract the archive.

### 2. Start the local server

Python 3's built-in HTTP server is sufficient.

**Windows (PowerShell):**

```powershell
py -m http.server 8000 --bind 127.0.0.1
```

**macOS / Linux:**

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Keep the terminal open and visit [http://localhost:8000/](http://localhost:8000/) in your browser. The default `index.html` game will load. Press `Ctrl+C` in the terminal to stop the server.

> Use the local HTTP server instead of opening the HTML file directly with a `file://` URL.

## Game versions

- `index.html` — the main BMW Winter Drive game.
- `iphone-44.html` — a layout optimized for mobile/iPhone screens.
- `minus-34.html` — the −34° rally and sprint version.

To open another version, append its filename to the local address. For example: [http://localhost:8000/iphone-44.html](http://localhost:8000/iphone-44.html).

## Controls

| Action | Control |
| --- | --- |
| Accelerate | `W` or `↑` |
| Brake / reverse | `S` or `↓` |
| Steer | `A` / `D` |
| Handbrake | `Space` |
| Go to the practice area | `G` |
| Pause and settings | `Esc` |
| Record a run | `V` |
| Toggle sound | `M` |
| Look around | Drag with the mouse |

Gamepads are supported. The in-game help menu shows the available bindings and driving tips.
Use the **RU/EN** button in the top-right corner of the main and mobile versions to switch languages. They default to Russian in Russian-language browsers and English otherwise, then remember your selection. The −34° edition has its own language selector.

## Requirements and notes

- A modern browser with WebGL 2 support is required. Chrome or Edge on desktop is recommended.
- If 3D does not start, update the browser and enable hardware acceleration.
- Game settings, local records, and language preference are stored in the browser's local storage. Use the same browser profile and avoid clearing site data if you want to keep them.
- Online records in `minus-34.html` require an internet connection and HTTPS. They are unavailable when playing from the local `http://localhost` server; the game itself can still be played locally.

## Documentation

- [Russian README](README_RU.md)
- [Development roadmap](ROADMAP.md) · [English roadmap](ROADMAP_EN.md)
- [Contribution guide](CONTRIBUTING.md) · [English contribution guide](CONTRIBUTING_EN.md)
- [Usage license](LICENSE) · [Third-party components](THIRD_PARTY.md) · [English third-party list](THIRD_PARTY_EN.md)
