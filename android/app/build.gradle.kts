import java.util.Properties

// CodeTakhti's own build file. "flutter create" keeps it and only adds the
// Gradle files around it that match the Flutter version on this computer.
plugins {
    id("com.android.application")
    id("dev.flutter.flutter-gradle-plugin")
}

// The Play signing key lives outside the project, in your user folder, so a new
// copy of the project can never lose it. release_codetakhti.bat creates it.
val signingFile = File(System.getProperty("user.home"), "CodeTakhti-key/key.properties")
val signing = Properties()
if (signingFile.exists()) {
    signingFile.inputStream().use { signing.load(it) }
}

android {
    namespace = "com.ibtidaatech.codetakhti"
    compileSdk = maxOf(36, flutter.compileSdkVersion)
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        applicationId = "com.ibtidaatech.codetakhti"
        minSdk = maxOf(24, flutter.minSdkVersion)
        targetSdk = 36
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    signingConfigs {
        if (signingFile.exists()) {
            create("play") {
                storeFile = File(signing.getProperty("storeFile"))
                storePassword = signing.getProperty("storePassword")
                keyAlias = signing.getProperty("keyAlias")
                keyPassword = signing.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        getByName("release") {
            // Without a Play key the release build still runs on your own phone.
            signingConfig = signingConfigs.getByName(if (signingFile.exists()) "play" else "debug")
        }
    }
}

// Flutter also turns on Kotlin. Without this block Kotlin follows the Java version of
// the computer (21, for example) and the build stops, because our Java code uses 17.
kotlin {
    compilerOptions {
        jvmTarget = org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17
    }
}

flutter {
    source = "../.."
}

dependencies {
    // Google Play in-app updates: tells the app that a newer version is on Play.
    implementation("com.google.android.play:app-update:2.1.0")
    implementation("com.google.android.gms:play-services-tasks:18.2.0")
}
