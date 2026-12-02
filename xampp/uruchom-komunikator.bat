@echo off
setlocal

if not defined XAMPP_DIR set "XAMPP_DIR=C:\xampp"
for %%I in ("%~dp0..") do set "PROJECT_DIR=%%~fI"
set "PROJECT_LINK=%XAMPP_DIR%\htdocs\Komunikator"

if not exist "%XAMPP_DIR%\xampp_start.exe" (
    echo Nie znaleziono %XAMPP_DIR%\xampp_start.exe.
    echo Ustaw zmienna XAMPP_DIR na katalog instalacji XAMPP i sprobuj ponownie.
    pause
    exit /b 1
)

if not exist "%XAMPP_DIR%\htdocs\" (
    echo Nie znaleziono katalogu %XAMPP_DIR%\htdocs.
    pause
    exit /b 1
)

powershell -NoProfile -Command "$ErrorActionPreference = 'Stop'; $target = [IO.Path]::GetFullPath($env:PROJECT_DIR).TrimEnd('\'); if (Test-Path -LiteralPath $env:PROJECT_LINK) { $link = Get-Item -LiteralPath $env:PROJECT_LINK -Force; if ($link.LinkType -ne 'Junction' -or [IO.Path]::GetFullPath([string]$link.Target).TrimEnd('\') -ine $target) { throw 'Istnieje juz htdocs\Komunikator, ale nie wskazuje na ten katalog projektu.' } } else { New-Item -ItemType Junction -Path $env:PROJECT_LINK -Target $target | Out-Null }"
if errorlevel 1 (
    echo Nie udalo sie przygotowac katalogu projektu dla Apache.
    pause
    exit /b 1
)

start "" "%XAMPP_DIR%\xampp_start.exe"
timeout /t 3 /nobreak >nul
start "" "http://localhost/Komunikator/"
