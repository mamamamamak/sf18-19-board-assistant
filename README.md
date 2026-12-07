# SF18/19 Board Assistant

Локальное Chrome MV3-расширение для **Chess.com** и **Lichess** на базе однопоточных WASM-сборок **Stockfish 18** и **Stockfish 19**.

## Возможности
- **Stockfish 18 & 19 WASM** (однопоточные сборки в offscreen-воркере)
- **Chess.com & Lichess** (SVG-оверлей, оценка позиции, автоход, режим пули)
- **Humanizer** (`UCI_LimitStrength` + `UCI_Elo`, `MultiPV` вариативность и задержки)
- **Alpha Lab (v1.2.1-alpha)** — `MultiPV` 3 стрелки, вертикальный Eval Bar, подсветка клеток, стриминг глубины, эндшпиль-турбо, звук при мате, авто-премув (бета), хоткеи `Alt+X` / `Alt+M`

## Установка
1. Скачай WASM-движки (не включены в репозиторий из-за лимита GitHub 100 МБ):
   ```powershell
   .\setup-engines.ps1
   ```
2. Открой `chrome://extensions`, включи **Developer mode**, нажми **Load unpacked** и выбери папку `chess-ext`.

## Прошлые версии (Releases)
Все релизы (`v1.1.0`, `v1.2.0`, `v1.2.1-alpha`) доступны на странице [Releases](https://github.com/mamamamamak/sf18-19-board-assistant/releases).
