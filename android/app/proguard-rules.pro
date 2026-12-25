# The workspace page calls these methods by name.
-keep class com.ibtidaatech.codetakhti.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
