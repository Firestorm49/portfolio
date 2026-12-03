@echo off
rem Publie le portfolio sur GitHub Pages : Gitleaks, fusion dans main, envoi, dépôt public, réglage de Pages.
chcp 65001 >nul
where pwsh >nul 2>nul
if %errorlevel%==0 (
  pwsh -NoProfile -ExecutionPolicy Bypass -File "%~dp0publier-portfolio.ps1"
) else (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0publier-portfolio.ps1"
)
echo.
pause
