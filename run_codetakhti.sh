#!/bin/sh
cd "$(dirname "$0")" || exit 1
if [ ! -f android/settings.gradle.kts ] && [ ! -f android/settings.gradle ]; then
  flutter create --platforms=android --org com.ibtidaatech --project-name codetakhti . || exit 1
fi
flutter pub get && flutter run
