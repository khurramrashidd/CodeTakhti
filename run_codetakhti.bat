@echo off
cd /d "%~dp0"
where flutter >nul 2>nul
if errorlevel 1 (
  echo Flutter was not found. Install Flutter and add it to PATH, then run this again.
  pause
  exit /b 1
)
if not exist "android\settings.gradle.kts" if not exist "android\settings.gradle" (
  echo Adding the Gradle files for your Flutter version...
  call flutter create --platforms=android --org com.ibtidaatech --project-name codetakhti .
)
call flutter pub get
if errorlevel 1 (
  pause
  exit /b 1
)
call flutter run
pause
