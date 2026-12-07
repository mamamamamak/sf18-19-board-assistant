# SF18/19 Board Assistant

Локальное Chrome MV3-расширение для **Chess.com** и **Lichess** на базе однопоточных WASM-сборок **Stockfish 18** и **Stockfish 19**.

## Возможности (v1.2.0)
- **Stockfish 18 & 19 WASM** (однопоточные сборки в offscreen-воркере)
- **Chess.com & Lichess** (SVG-оверлей, оценка позиции, автоход, режим пули)
- **Humanizer** (`UCI_LimitStrength` + `UCI_Elo`, `MultiPV` вариативность и задержки)
- **Экспериментальные опции** (`MultiPV` 2 стрелки, ответ соперника, джиттер автохода)
- **Онлайн-предупреждение** и двуязычная справка (`RU` / `EN`)

## Установка
1. Скачай WASM-движки (не включены в репозиторий из-за лимита GitHub 100 МБ):
   ```powershell
   .\setup-engines.ps1
   ```
2. Открой `chrome://extensions`, включи **Developer mode**, нажми **Load unpacked** и выбери папку `chess-ext`.

## Прошлые версии (Releases)
Все релизы (`v1.1.0`, `v1.2.0` и далее) доступны для скачивания на странице [Releases](https://github.com/mamamamamak/sf18-19-board-assistant/releases).
