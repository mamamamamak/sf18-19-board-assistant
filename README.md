# SF18/19 Board Assistant

Локальное Chrome MV3-расширение для **Chess.com** и **Lichess** на базе однопоточных WASM-сборок **Stockfish 18** и **Stockfish 19**, плюс локальный сайт-лендинг с синхронизацией версии.

## Структура
- `chess-ext/` — расширение для Chrome/Edge/Brave (MV3, offscreen WASM worker, SVG-оверлей)
- `chess-site/` — локальный сайт (`http://localhost:3000`) с `/api/version`, синхронизированным с `chess-ext/manifest.json`
- `setup-engines.ps1` — скрипт автоматической загрузки `stockfish-18-single` и `stockfish-19-single` WASM в `chess-ext/engine/`

## Установка
1. Скачай WASM-движки (не включены в репозиторий из-за лимита GitHub 100 МБ):
   ```powershell
   .\setup-engines.ps1
   ```
2. Открой `chrome://extensions`, включи **Developer mode**, нажми **Load unpacked** и выбери папку `chess-ext`.
3. (Опционально) Запусти локальный сайт:
   ```powershell
   node chess-site/server.js
   ```
