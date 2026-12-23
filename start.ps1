# Detect current LAN IPv4 (falls back to 127.0.0.1 if offline)
$lanIp = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue |
    Where-Object {
        $_.IPAddress -notlike "127.*" -and
        $_.IPAddress -notlike "169.254.*" -and
        $_.InterfaceAlias -notmatch "vEthernet|WSL|Hyper-V|Loopback"
    } |
    Select-Object -First 1 -ExpandProperty IPAddress)

if (-not $lanIp) { $lanIp = "127.0.0.1" }

Write-Host "Phone URL: http://$lanIp`:5173" -ForegroundColor Cyan
Write-Host "API/WS URL: http://$lanIp`:8000" -ForegroundColor Cyan

# Backend (Daphne on all interfaces for LAN + WebSockets)
$backendCmd = "Set-Location '$PSScriptRoot\backend'; .\.venv\Scripts\Activate.ps1; daphne -b 0.0.0.0 -p 8000 config.asgi:application"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $backendCmd

# Frontend (Vite exposed to LAN)
$frontendCmd = "Set-Location '$PSScriptRoot\frontend'; npm run dev -- --host 0.0.0.0 --port 5173"
Start-Process powershell -ArgumentList "-NoExit", "-Command", $frontendCmd

# Optional: run WSL without blocking the rest of the script
# Start-Process wsl.exe

# Open project in VS Code
Set-Location "$PSScriptRoot\frontend"
code .