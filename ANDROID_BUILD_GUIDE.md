# Android APK 构建指南

## 前置要求

要构建可安装的APK文件，您需要安装以下工具：

### 1. Java JDK 11 或更高版本
- 下载地址：https://adoptium.net/
- 安装后配置环境变量 JAVA_HOME

### 2. Android SDK
- 下载地址：https://developer.android.com/studio
- 安装 Android Studio 会自动安装 Android SDK
- 配置环境变量 ANDROID_HOME

### 3. Gradle（可选，项目已包含Gradle Wrapper）

## 构建步骤

### 方法一：使用 Gradle 构建（推荐）

1. 安装 Java JDK 和 Android SDK

2. 配置环境变量：
   ```powershell
   # 设置 JAVA_HOME
   $env:JAVA_HOME = "C:\Program Files\Java\jdk-11"
   
   # 设置 ANDROID_HOME
   $env:ANDROID_HOME = "C:\Users\你的用户名\AppData\Local\Android\Sdk"
   
   # 添加到 PATH
   $env:Path += ";$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\tools"
   ```

3. 进入 android 目录并构建：
   ```powershell
   cd android
   .\gradlew assembleRelease
   ```

4. APK 文件位置：
   ```
   android\app\build\outputs\apk\release\app-release.apk
   ```

### 方法二：使用 Android Studio

1. 安装 Android Studio

2. 打开 Android Studio，选择 "Open an existing project"

3. 选择项目的 `android` 目录

4. 等待 Gradle 同步完成

5. 点击 Build -> Build Bundle(s) / APK(s) -> Build APK(s)

6. APK 文件位置：
   ```
   android\app\build\outputs\apk\debug\app-debug.apk
   ```

### 方法三：使用 Expo EAS Build（云端构建）

1. 安装 EAS CLI：
   ```powershell
   npm install -g eas-cli
   ```

2. 登录 Expo 账号：
   ```powershell
   eas login
   ```

3. 配置项目：
   ```powershell
   eas build:configure
   ```

4. 构建 APK：
   ```powershell
   eas build --platform android --profile preview
   ```

## 项目结构

```
android/
├── app/
│   ├── src/main/
│   │   ├── java/com/tarovideoapp/
│   │   │   ├── MainActivity.java
│   │   │   └── MainApplication.java
│   │   ├── res/
│   │   │   ├── values/
│   │   │   │   ├── strings.xml
│   │   │   │   └── styles.xml
│   │   │   └── drawable-*/
│   │   ├── assets/
│   │   │   └── index.android.bundle
│   │   └── AndroidManifest.xml
│   └── build.gradle
├── gradle/wrapper/
│   └── gradle-wrapper.properties
├── build.gradle
├── settings.gradle
└── gradle.properties
```

## 已完成的工作

✅ 创建了完整的 Android 项目结构
✅ 生成了 React Native bundle 文件
✅ 复制了所有资源文件到 Android 项目
✅ 配置了 Gradle 构建文件
✅ 创建了 MainActivity 和 MainApplication
✅ 配置了 AndroidManifest.xml

## 下一步

请按照上述方法之一安装必要的工具，然后运行构建命令生成 APK 文件。

如果您不想在本地配置环境，推荐使用 Expo EAS Build 服务在云端构建 APK。
