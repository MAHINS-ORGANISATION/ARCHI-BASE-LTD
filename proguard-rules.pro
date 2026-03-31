# Baseonix — R8 / ProGuard rules (append via expo-build-properties)
# Keep generic attributes for reflection used by RN / Expo
-keepattributes SourceFile,LineNumberTable
-keepattributes *Annotation*
-keepattributes Signature
-keepattributes Exceptions

# Hermes / JSC
-keep class com.facebook.hermes.** { *; }
-keep class com.facebook.jni.** { *; }
-keep class com.facebook.react.bridge.** { *; }
-keep,includedescriptorclasses class com.facebook.react.turbomodule.** { *; }

# React Native
-keep class com.facebook.react.** { *; }
-dontwarn com.facebook.react.**

# Expo modules
-keep class expo.modules.** { *; }
-keep class org.unimodules.** { *; }

# Reanimated & Gesture Handler
-keep class com.swmansion.reanimated.** { *; }
-keep class com.swmansion.gesturehandler.** { *; }

# OkHttp / Okio (transitive)
-dontwarn okhttp3.**
-dontwarn okio.**
-dontwarn javax.annotation.**
