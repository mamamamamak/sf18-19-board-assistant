# SF18/19 Board Assistant

[Русский репозиторий (sf18-19-board-assistant-ru)](https://github.com/mamamamamak/sf18-19-board-assistant-ru)

Local Chrome MV3 extension for **Chess.com** and **Lichess** powered by single-threaded **Stockfish 18** and **Stockfish 19** WASM builds.

## Features
- **Stockfish 18 & 19 WASM** (single-threaded builds running locally inside an offscreen worker)
- **Chess.com & Lichess** (SVG overlay, evaluation badge, custom arrow color, auto-move, bullet mode)
- **Humanizer** (`UCI_LimitStrength` + `UCI_Elo`, `MultiPV` variance, and randomized delays)
- **Beta Lab (`v1.2.1-beta`)** — `MultiPV` 3 arrows, vertical Eval Bar, square highlight, live depth streaming, endgame turbo, mate sound ping, auto-premove (beta), hotkeys `Alt+X` / `Alt+M`

## Installation (Pre-built Archive with Engines)
1. Go to [Releases](https://github.com/mamamamamak/sf18-19-board-assistant/releases) and download any `*-full.zip`:
   - **v1.2.1-beta** (`chess-ext-v1.2.1-beta-full.zip`) — beta pre-release with arrow color picker and Beta Lab
   - **v1.2.1-alpha** (`chess-ext-v1.2.1-alpha-full.zip`) — initial alpha build
   - **v1.2.0** (`chess-ext-v1.2.0-full.zip`) — clean stable UI build
   - **v1.1.0** (`chess-ext-v1.1.0-full.zip`) — build with local landing site `chess-site/`
2. Extract the archive — `stockfish-18-single.wasm` and `stockfish-19-single.wasm` are already bundled inside `chess-ext/engine/`.
3. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the `chess-ext` folder.
