# Makes the file for the Play Store. Run it through release_codetakhti.bat.
# The first run also creates your signing key, outside this project folder.
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Stop-Release([string]$message) {
    Write-Host ''
    Write-Host $message -ForegroundColor Red
    exit 1
}

function Find-Keytool {
    $found = Get-Command keytool -ErrorAction SilentlyContinue
    if ($found) { return $found.Source }
    $places = @()
    if ($env:JAVA_HOME) { $places += Join-Path $env:JAVA_HOME 'bin\keytool.exe' }
    if ($env:ProgramFiles) { $places += Join-Path $env:ProgramFiles 'Android\Android Studio\jbr\bin\keytool.exe' }
    if ($env:LOCALAPPDATA) { $places += Join-Path $env:LOCALAPPDATA 'Programs\Android Studio\jbr\bin\keytool.exe' }
    foreach ($place in $places) { if (Test-Path $place) { return $place } }
    Write-Host 'Looking for the Java that Flutter uses...'
    foreach ($line in (& flutter doctor -v)) {
        if ($line -match 'Java binary at: (.+)$') {
            $place = Join-Path (Split-Path -Parent $Matches[1].Trim()) 'keytool.exe'
            if (Test-Path $place) { return $place }
        }
    }
    return $null
}

function Read-Password([string]$question) {
    $secure = Read-Host $question -AsSecureString
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer) }
}

function Save-KeyFile([string]$path, [string]$store, [string]$password) {
    # .properties files are plain ASCII, so other letters in the path are written as \uXXXX.
    $safe = [regex]::Replace(($store -replace '\\', '/'), '[^\x20-\x7E]', { param($m) '\u{0:x4}' -f [int][char]$m.Value })
    $lines = @("storeFile=$safe", "storePassword=$password", 'keyAlias=upload', "keyPassword=$password")
    [IO.File]::WriteAllLines($path, $lines, (New-Object Text.ASCIIEncoding))
}

if (-not (Get-Command flutter -ErrorAction SilentlyContinue)) { Stop-Release 'Flutter was not found. Add it to PATH and run this again.' }
$keytool = Find-Keytool
if (-not $keytool) { Stop-Release 'keytool was not found. It comes with Android Studio. Install Android Studio, then run this again.' }

# ---- signing key: made once, never replaced ----
$userHome = if ($env:USERPROFILE) { $env:USERPROFILE } else { $HOME }
$keyFolder = Join-Path $userHome 'CodeTakhti-key'
$store = Join-Path $keyFolder 'codetakhti-upload.jks'
$keyFile = Join-Path $keyFolder 'key.properties'

if (-not (Test-Path $store)) {
    if (Test-Path $keyFile) { Stop-Release "key.properties is in $keyFolder but codetakhti-upload.jks is missing. Restore it from your backup. Do not make a new key." }
    Write-Host ''
    Write-Host 'Creating your Play signing key for CodeTakhti.' -ForegroundColor Cyan
    Write-Host 'Choose a password: 8 or more letters and numbers. Do not send it to anyone, including in chat.'
    do {
        $password = Read-Password 'New password'
        if ($password -cnotmatch '^[A-Za-z0-9_@%+.-]{8,}$') {
            Write-Host 'Use at least 8 characters: letters, numbers and _ @ % + . -' -ForegroundColor Yellow
            $again = $null
            continue
        }
        $again = Read-Password 'Same password again'
        if ($password -cne $again) { Write-Host 'The two passwords are different. Try again.' -ForegroundColor Yellow }
    } while ($password -cne $again)
    New-Item -ItemType Directory -Force -Path $keyFolder | Out-Null
    $env:CT_KEY_PASS = $password
    try {
        & $keytool -genkeypair -keystore $store -alias upload -keyalg RSA -keysize 4096 -validity 10950 -storetype PKCS12 '-storepass:env' CT_KEY_PASS -dname 'CN=Ibtidaa Tech, O=Ibtidaa Tech, L=Navi Mumbai, ST=Maharashtra, C=IN'
        if ($LASTEXITCODE -ne 0 -or -not (Test-Path $store)) { Stop-Release 'The key could not be created. The message above says why.' }
    }
    finally { $env:CT_KEY_PASS = $null }
    Save-KeyFile $keyFile $store $password
    Write-Host ''
    Write-Host "Key saved in $keyFolder" -ForegroundColor Green
    Write-Host 'Copy that folder to a USB drive or private cloud now. You need it for every update.' -ForegroundColor Yellow
}
elseif (-not (Test-Path $keyFile)) {
    $password = Read-Password 'Password of your existing CodeTakhti key'
    $env:CT_KEY_PASS = $password
    try { & $keytool -list -keystore $store -alias upload '-storepass:env' CT_KEY_PASS | Out-Null }
    finally { $env:CT_KEY_PASS = $null }
    if ($LASTEXITCODE -ne 0) { Stop-Release 'That password does not open the key.' }
    Save-KeyFile $keyFile $store $password
}
else { Write-Host "Using your key in $keyFolder" }

# ---- build ----
if (-not ((Test-Path 'android/settings.gradle.kts') -or (Test-Path 'android/settings.gradle'))) {
    & flutter create --platforms=android --org com.ibtidaatech --project-name codetakhti .
    if ($LASTEXITCODE -ne 0) { Stop-Release 'flutter create did not finish. The message above says why.' }
}
if (Test-Path 'android/app/build.gradle') { Stop-Release 'Your Flutter is too old for this project. Run "flutter upgrade", delete android/app/build.gradle, and run this again.' }
& flutter pub get
if ($LASTEXITCODE -ne 0) { Stop-Release 'flutter pub get did not finish. The message above says why.' }
& flutter build appbundle --release
if ($LASTEXITCODE -ne 0) { Stop-Release 'The build did not finish. Copy the message above and send it to Claude.' }

# ---- check that the file really has your key, then hand it over ----
$built = 'build/app/outputs/bundle/release/app-release.aab'
if (-not (Test-Path $built)) { Stop-Release "The build finished but $built is missing." }
$owner = (& $keytool -printcert -jarfile $built) -join "`n"
if ($owner -match 'Android Debug' -or $owner -notmatch 'Ibtidaa Tech') { Stop-Release 'The file is not signed with your Play key, so Play would refuse it. Nothing was copied.' }
$version = ((Get-Content 'pubspec.yaml') -match '^version:')[0] -replace '^version:\s*', ''
New-Item -ItemType Directory -Force -Path 'release' | Out-Null
$target = "release/codetakhti_$($version.Trim() -replace '\+', '_build').aab"
Copy-Item $built $target -Force
Write-Host ''
Write-Host "Ready for Play: $(Join-Path $root $target)" -ForegroundColor Green
Write-Host "Size: $([math]::Round((Get-Item $target).Length / 1MB, 1)) MB"
if ($env:OS -eq 'Windows_NT') { Start-Process explorer.exe "/select,`"$((Resolve-Path $target).Path)`"" }
exit 0
