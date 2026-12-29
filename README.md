# SF15-19 Board Assistant (v2.0.0)

Offline Chrome extension for **Chess.com** and **Lichess** powered by **Stockfish 15, 16, 17.1, 18 & 19** single-threaded WASM engines.

## What's New in v2.0.0 (Global Creative Update)
- **All Stockfish Engines (15–19)**: Switch on the fly between Stockfish 15, 16, 17.1, 18 (default), and 19.
- **Brilliant Mode (`!!`)**: Scans `MultiPV=3` for tactical sacrifices and sharp forcing shots, highlighting them in Chess.com turquoise (`#1baca6`) with a `!!` badge.
- **Hard / Complex Mode (`!`)**: Avoids simplifying trades and prefers sharp, double-edged lines to pressure opponents.
- **Chess.com Move Badges (`!!`, `!`, `★`, `✓`, `?!`, `?`, `??`)**: Live move classification badges in the top-right corner of the destination square.
- **Creative Lab Tab**:
  - **Tactical Heatmap** — highlights target and opponent threat squares.
  - **Eval Sparkline Graph** — mini 16-ply centipawn history chart in the board corner.
  - **Win / Draw / Loss % HUD** — live W/D/L probability bar.
  - **Neon Cyber Glow** — SVG glow filter for arrows and badges.
  - **Stealth Panic (`Alt+H`)** — instantly hides/restores the overlay without resetting state.
- **Pro Lab & Anti-Ban**: MultiPV (2/3 arrows), Opponent reply, Vertical Eval Bar, Bullet mode (70 ms), Target Elo (1350–2600), and Auto-move jitter.

## Installation
1. Download `sf15-19-board-assistant-v2.0.0.zip` from **Releases** and extract it.
2. Open `chrome://extensions`, enable **Developer mode**.
3. Click **Load unpacked** and select the extracted folder.
4. Press `Alt+X` to toggle the assistant, `Alt+H` for Stealth Panic.
