import { APP_VERSION } from './meta';
import type { PackageOption } from './types';

export const PACKAGES: PackageOption[] = [
  {
    id: 'deb',
    ext: '.deb',
    fileName: `Open.With.Code_${APP_VERSION}_amd64.deb`,
    distros: {
      es: 'Debian · Ubuntu · Pop!_OS · Linux Mint',
      en: 'Debian · Ubuntu · Pop!_OS · Linux Mint',
    },
    summary: {
      es: 'Paquete nativo para distribuciones basadas en Debian y APT. Se integra con tu lanzador de escritorio y menú de aplicaciones.',
      en: 'Native package for Debian and APT-based distributions. Integrates cleanly with your desktop application menu.',
    },
    installCommand: `sudo apt install ./Open.With.Code_${APP_VERSION}_amd64.deb`,
    verifyHint: {
      es: 'Descarga el archivo .deb desde GitHub Releases y ejecuta en la carpeta de descargas.',
      en: 'Download the .deb asset from GitHub Releases and run in your downloads folder.',
    },
    ctaLabel: {
      es: 'Descargar paquete .deb',
      en: 'Download .deb package',
    },
  },
  {
    id: 'rpm',
    ext: '.rpm',
    fileName: `Open.With.Code-${APP_VERSION}-1.x86_64.rpm`,
    distros: {
      es: 'Fedora · RHEL · AlmaLinux · openSUSE',
      en: 'Fedora · RHEL · AlmaLinux · openSUSE',
    },
    summary: {
      es: 'Paquete RPM listo para instalar con DNF o Zypper en estaciones de trabajo Fedora y derivados Enterprise Linux.',
      en: 'RPM package ready to install with DNF or Zypper on Fedora workstations and Enterprise Linux derivatives.',
    },
    installCommand: `sudo dnf install ./Open.With.Code-${APP_VERSION}-1.x86_64.rpm`,
    verifyHint: {
      es: `En openSUSE puedes usar sudo zypper install ./Open.With.Code-${APP_VERSION}-1.x86_64.rpm.`,
      en: `On openSUSE you can use sudo zypper install ./Open.With.Code-${APP_VERSION}-1.x86_64.rpm.`,
    },
    ctaLabel: {
      es: 'Descargar paquete .rpm',
      en: 'Download .rpm package',
    },
  },
  {
    id: 'appimage',
    ext: '.AppImage',
    fileName: `Open.With.Code_${APP_VERSION}_amd64.AppImage`,
    distros: {
      es: 'Arch · NixOS · Void · Cualquier Linux x86_64',
      en: 'Arch · NixOS · Void · Any Linux x86_64',
    },
    summary: {
      es: 'Binario portátil autocontenido sin instalación ni dependencias del sistema. Solo otorga permisos de ejecución y ábrelo.',
      en: 'Self-contained portable binary with zero system dependencies. Just mark it executable and launch.',
    },
    installCommand: `chmod +x Open.With.Code_${APP_VERSION}_amd64.AppImage && ./Open.With.Code_${APP_VERSION}_amd64.AppImage`,
    verifyHint: {
      es: 'Ideal si usas Arch Linux, Manjaro o quieres probarlo sin instalar paquetes.',
      en: 'Ideal for Arch Linux, Manjaro, or trying the launcher without system-wide installation.',
    },
    ctaLabel: {
      es: 'Descargar .AppImage',
      en: 'Download .AppImage',
    },
  },
];
