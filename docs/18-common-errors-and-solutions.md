# 18 – Common Errors and Solutions

Format: **Error → Where → Root cause → How to debug → Fix**

## Environment
### `npm: Permission denied` (Git Bash) / npm fails to run
- **Where:** Running `npm -v` with Node v16.20.2 active via nvm-windows.
- **Root cause:** Old, end-of-life Node version active; npm shim for that version is broken/blocked.
- **Debug:** `node -v`, `which node` (Git Bash) or `where.exe node` (PowerShell), `nvm list`.
- **Fix:** `nvm use 22.23.2` (or install Node 24 LTS), open a new terminal, re-run `node -v` and `npm -v`.

### `'node' is not recognized as an internal or external command`
- **Root cause:** Node not installed or not on PATH.
- **Fix:** Install Node LTS via nvm-windows, reopen terminal.
