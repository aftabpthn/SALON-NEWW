export interface DownloadVariant {
  id: string;
  label: string;
  arch: string;
  ext: string;
  filename: string;
  url: string;
  size?: string;
  isRecommended?: boolean;
}

export interface DesktopPlatform {
  id: "windows" | "mac" | "linux";
  name: string;
  badge: string;
  iconName: string;
  variants: DownloadVariant[];
}

export interface MobileStore {
  id: "android" | "ios";
  name: string;
  subtext: string;
  storeName: string;
  url: string;
}

export interface DownloadConfig {
  version: string;
  releaseDate: string;
  mobile: {
    android: MobileStore;
    ios: MobileStore;
    directApk?: string;
  };
  desktop: {
    windows: DesktopPlatform;
    mac: DesktopPlatform;
    linux: DesktopPlatform;
  };
}

export const DOWNLOAD_CONFIG: DownloadConfig = {
  version: "v2.5.0",
  releaseDate: "November 2026",
  mobile: {
    android: {
      id: "android",
      name: "Google Play",
      subtext: "Get it on",
      storeName: "Google Play",
      url: "https://play.google.com/store/apps/details?id=com.aurasalon.crm",
    },
    ios: {
      id: "ios",
      name: "App Store",
      subtext: "Download on the",
      storeName: "App Store",
      url: "https://apps.apple.com/app/aura-salon-pos/id6440000000",
    },
    directApk: "/demo#android-apk",
  },
  desktop: {
    windows: {
      id: "windows",
      name: "Windows",
      badge: "Win 10/11",
      iconName: "windows",
      variants: [
        {
          id: "win-x64",
          label: "Windows 64-bit Installer",
          arch: "x64 (Intel & AMD)",
          ext: ".exe",
          filename: "Aura-POS-Setup-x64.exe",
          url: "/demo#download-windows-x64",
          size: "~88 MB",
          isRecommended: true,
        },
        {
          id: "win-arm64",
          label: "Windows ARM64 Installer",
          arch: "ARM64 (Snapdragon / Copilot+ PC)",
          ext: ".exe",
          filename: "Aura-POS-Setup-arm64.exe",
          url: "/demo#download-windows-arm64",
          size: "~85 MB",
        },
        {
          id: "win-portable",
          label: "Windows Portable (No Install)",
          arch: "x64 Zip",
          ext: ".zip",
          filename: "Aura-POS-Portable-x64.zip",
          url: "/demo#download-windows-zip",
          size: "~92 MB",
        },
      ],
    },
    mac: {
      id: "mac",
      name: "macOS",
      badge: "macOS 12+",
      iconName: "apple",
      variants: [
        {
          id: "mac-arm64",
          label: "Apple Silicon (M1 / M2 / M3 / M4)",
          arch: "ARM64",
          ext: ".dmg",
          filename: "Aura-POS-AppleSilicon.dmg",
          url: "/demo#download-mac-arm64",
          size: "~82 MB",
          isRecommended: true,
        },
        {
          id: "mac-x64",
          label: "Intel Mac",
          arch: "x86_64",
          ext: ".dmg",
          filename: "Aura-POS-Intel.dmg",
          url: "/demo#download-mac-intel",
          size: "~86 MB",
        },
        {
          id: "mac-universal",
          label: "Universal macOS Package",
          arch: "Universal (Intel + Apple Silicon)",
          ext: ".pkg",
          filename: "Aura-POS-Universal.pkg",
          url: "/demo#download-mac-universal",
          size: "~165 MB",
        },
      ],
    },
    linux: {
      id: "linux",
      name: "Linux",
      badge: "Ubuntu / Fedora",
      iconName: "linux",
      variants: [
        {
          id: "linux-deb",
          label: "Debian / Ubuntu Package",
          arch: "x86_64 / amd64",
          ext: ".deb",
          filename: "aura-pos_amd64.deb",
          url: "/demo#download-linux-deb",
          size: "~79 MB",
          isRecommended: true,
        },
        {
          id: "linux-appimage",
          label: "Universal AppImage",
          arch: "x86_64 (All Distros)",
          ext: ".AppImage",
          filename: "Aura-POS-x86_64.AppImage",
          url: "/demo#download-linux-appimage",
          size: "~95 MB",
        },
        {
          id: "linux-rpm",
          label: "RedHat / Fedora / SUSE",
          arch: "x86_64 (rpm)",
          ext: ".rpm",
          filename: "aura-pos.x86_64.rpm",
          url: "/demo#download-linux-rpm",
          size: "~81 MB",
        },
        {
          id: "linux-tar",
          label: "Linux Tarball (.tar.gz)",
          arch: "x86_64",
          ext: ".tar.gz",
          filename: "aura-pos-linux-x64.tar.gz",
          url: "/demo#download-linux-tar",
          size: "~94 MB",
        },
      ],
    },
  },
};
