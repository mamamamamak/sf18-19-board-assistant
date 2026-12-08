# SF18/19 Board Assistant

[Русский репозиторий (sf18-19-board-assistant-ru)](https://github.com/mamamamamak/sf18-19-board-assistant-ru)

Local Chrome MV3 extension for **Chess.com** and **Lichess** powered by single-threaded **Stockfish 18** and **Stockfish 19** WASM builds.

## Features (v1.3.0 Full Stable)
- **3-Tab Cockpit UI** (`Core` / `Engine` / `Pro Lab`) with animated neon bar & quick color swatches
- **Stockfish 18 & 19 WASM** running offline in an offscreen worker
- **Chess.com & Lichess** support, SVG overlay, custom arrow color, auto-move, bullet mode
- **Humanizer** (`UCI_LimitStrength` + `UCI_Elo`, `MultiPV` variance, randomized delays)
- **Pro Lab**: MultiPV 2/3 arrows, opponent reply threat, vertical Eval Bar, square highlight, live depth streaming, endgame depth 14, mate sound ping, auto-premove, hotkeys `Alt+X` / `Alt+M`

## Installation
1. Download `chess-ext-v1.3.0-full.zip` from [Releases](https://github.com/mamamamamak/sf18-19-board-assistant/releases) (Stockfish 18 & 19 WASM are bundled inside).
2. Unzip, open `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select `chess-ext`.
