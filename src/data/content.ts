export type Locale = 'es' | 'en';

export const REPO_URL = 'https://github.com/cristian-encarnacion/open_with_code';
export const APP_VERSION = '0.2.0';
export const RELEASE_URL = `${REPO_URL}/releases/tag/v${APP_VERSION}`;
export const ALL_RELEASES_URL = `${REPO_URL}/releases`;

export interface ScreenshotItem {
  id: string;
  src: string;
  label: Record<Locale, string>;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

export interface DemoProject {
  id: string;
  name: string;
  rootFolder: string;
  path: string;
  stack: string;
  branch: string;
}

export interface PackageOption {
  id: 'deb' | 'rpm' | 'appimage';
  ext: string;
  fileName: string;
  distros: Record<Locale, string>;
  summary: Record<Locale, string>;
  installCommand: string;
  verifyHint: Record<Locale, string>;
  ctaLabel: Record<Locale, string>;
}

export interface ThemePreset {
  id: string;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
  tokens: {
    bg: string;
    surfaceIsland: string;
    fg: string;
    accentStrong: string;
  };
}

export interface DocChapter {
  id: string;
  index: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  steps?: Record<Locale, { heading: string; body: string; code?: string }[]>;
  table?: {
    headers: Record<Locale, [string, string, string]>;
    rows: Record<Locale, [string, string, string][]>;
  };
  codeBlock?: {
    label: Record<Locale, string>;
    code: string;
  };
  notes?: Record<Locale, string[]>;
}

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'launcher',
    src: './assets/aistudio/image_0c48f5ff.png',
    label: { es: 'Lanzador', en: 'Launcher' },
    title: {
      es: 'Lanzador inmediato orientado al teclado',
      en: 'Keyboard-first instant project launcher',
    },
    description: {
      es: 'Filtra repositorios por nombre o carpeta raíz y ejecuta tu editor o terminal en milisegundos sin despegar las manos del teclado.',
      en: 'Filter repositories by name or root folder and launch your editor or terminal in milliseconds without leaving the keyboard.',
    },
    highlights: {
      es: [
        'Búsqueda instantánea por nombre de proyecto',
        'Filtro rápido por carpeta raíz o todas las carpetas',
        'Doble clic, Enter configurable, Ctrl+Enter terminal y Esc para ocultar',
      ],
      en: [
        'Instant search by project name',
        'Quick filter by root folder or all folders',
        'Double click, configurable Enter, Ctrl+Enter terminal, and Esc to hide',
      ],
    },
  },
  {
    id: 'folders',
    src: './assets/aistudio/image_96c5f76f.png',
    label: { es: 'Carpetas', en: 'Folders' },
    title: {
      es: 'Gestión limpia de carpetas raíz y proyectos',
      en: 'Clean root folders and projects manager',
    },
    description: {
      es: 'Registra múltiples directorios raíz donde guardas tus repositorios. Open With Code descubre tus proyectos automáticamente.',
      en: 'Register multiple root directories where your repositories live. Open With Code discovers projects automatically.',
    },
    highlights: {
      es: [
        'Múltiples carpetas raíz organizadas en un solo lugar',
        'Conteo en vivo de proyectos descubiertos',
        'Acceso directo de vuelta al lanzador en un clic',
      ],
      en: [
        'Multiple root folders organized in one place',
        'Live count of discovered projects',
        'Direct shortcut back to the launcher in one click',
      ],
    },
  },
  {
    id: 'editors',
    src: './assets/aistudio/image_c453c477.png',
    label: { es: 'Editores', en: 'Editors' },
    title: {
      es: 'Cualquier editor CLI con argumentos propios',
      en: 'Any CLI editor with custom arguments',
    },
    description: {
      es: 'Configura tu editor preferido (VS Code incluido por defecto) o añade Zed, Neovim, Cursor o JetBrains usando el marcador {path}.',
      en: 'Set your preferred editor (VS Code built in) or add Zed, Neovim, Cursor, or JetBrains using the {path} placeholder.',
    },
    highlights: {
      es: [
        'Plantilla lista con comando y argumentos línea por línea',
        'Soporte nativo para {path} en cualquier bandera CLI',
        'Cambio inmediato entre editor preferido y alternativas',
      ],
      en: [
        'Clean form with command and line-by-line arguments',
        'Native {path} substitution in any CLI flag',
        'Instant switching between preferred and secondary editors',
      ],
    },
  },
  {
    id: 'terminals',
    src: './assets/aistudio/image_27755a99.png',
    label: { es: 'Terminales', en: 'Terminals' },
    title: {
      es: 'Tu terminal favorita abierta en la ruta exacta',
      en: 'Your favorite terminal opened at the exact path',
    },
    description: {
      es: 'Define comandos para Ptyxis, Alacritty, Kitty, Ghostty o WezTerm y abre la terminal directamente dentro de la carpeta del proyecto.',
      en: 'Define commands for Ptyxis, Alacritty, Kitty, Ghostty, or WezTerm and open a shell directly inside the project directory.',
    },
    highlights: {
      es: [
        'Preconfigurado con ptyxis -d {path} --new-window',
        'Añade Alacritty, Kitty u otros emuladores en segundos',
        'Atajo directo Ctrl+Enter desde cualquier resultado',
      ],
      en: [
        'Preconfigured with ptyxis -d {path} --new-window',
        'Add Alacritty, Kitty, or other emulators in seconds',
        'Direct Ctrl+Enter shortcut from any search result',
      ],
    },
  },
  {
    id: 'settings',
    src: './assets/aistudio/image_59021de2.png',
    label: { es: 'Ajustes', en: 'Settings' },
    title: {
      es: 'Comportamiento, idioma y acción de Enter a tu medida',
      en: 'Tailored behavior, language, and Enter action',
    },
    description: {
      es: 'Elige si Enter abre el editor, la terminal o el explorador de archivos; activa ocultar al perder el foco y alterna entre Español e English.',
      en: 'Choose whether Enter opens your editor, terminal, or file explorer; toggle hide on blur and switch between Español and English.',
    },
    highlights: {
      es: [
        'Acción de Enter: Abrir editor, Abrir terminal o Abrir explorador',
        'Ocultar automáticamente al perder el foco',
        'Interfaz bilingüe Español / English y temas Sistema, Claro y Oscuro',
      ],
      en: [
        'Enter action: Open editor, Open terminal, or Open explorer',
        'Auto-hide window when losing focus',
        'Bilingual Español / English UI and System, Light, Dark themes',
      ],
    },
  },
  {
    id: 'data',
    src: './assets/aistudio/image_417b90a2.png',
    label: { es: 'Datos', en: 'Data' },
    title: {
      es: 'Respaldo portable en un único archivo JSON v1',
      en: 'Portable backup in a single JSON v1 file',
    },
    description: {
      es: 'Exporta e importa tus carpetas raíz, editores, terminales, ajustes y temas en un archivo JSON validado sin tocar jamás tus proyectos.',
      en: 'Export and import your root folders, editors, terminals, settings, and themes in one validated JSON file without ever touching your projects.',
    },
    highlights: {
      es: [
        'Esquema versionado JSON v1 con validación previa al importar',
        'Migra tu entorno completo a otra distro o equipo en segundos',
        'Restablecimiento limpio a valores iniciales cuando lo necesites',
      ],
      en: [
        'Versioned JSON v1 schema validated before import',
        'Migrate your full setup to another distro or machine in seconds',
        'Clean reset to factory defaults whenever needed',
      ],
    },
  },
  {
    id: 'themes',
    src: './assets/aistudio/image_3b92bbc4.png',
    label: { es: 'Themes', en: 'Themes' },
    title: {
      es: 'Sistema de temas Islands con tokens CSS en JSON',
      en: 'Islands theme engine powered by JSON CSS tokens',
    },
    description: {
      es: 'Además de Sistema, Islands Light e Islands Dark, importa tus propios temas mediante archivos JSON con hasta 24 colores hexadecimales.',
      en: 'Alongside System, Islands Light, and Islands Dark, import custom themes via JSON files with up to 24 hex color tokens.',
    },
    highlights: {
      es: [
        'Personaliza --bg, --surface-island, --fg y --accent-strong',
        'Validación de identificador y hasta 24 tokens hexadecimales',
        'Previsualización directa desde Ajustes como tema Instalado',
      ],
      en: [
        'Customize --bg, --surface-island, --fg, and --accent-strong',
        'Validated theme ID and up to 24 hex color tokens',
        'Direct selection from Settings under Installed theme',
      ],
    },
  },
];

export const DEMO_PROJECTS: DemoProject[] = [
  {
    id: 'open-with-code',
    name: 'open_with_code',
    rootFolder: '~/Projects',
    path: '~/Projects/open_with_code',
    stack: 'Desktop · Linux',
    branch: 'main',
  },
  {
    id: 'dotfiles-wayland',
    name: 'dotfiles-wayland',
    rootFolder: '~/Config',
    path: '~/Config/dotfiles-wayland',
    stack: 'Shell · Hyprland',
    branch: 'master',
  },
  {
    id: 'api-payments-rs',
    name: 'api-payments-rs',
    rootFolder: '~/Work',
    path: '~/Work/api-payments-rs',
    stack: 'Rust · Axum',
    branch: 'feat/webhooks',
  },
  {
    id: 'nvim-islands-lua',
    name: 'nvim-islands-lua',
    rootFolder: '~/Config',
    path: '~/Config/nvim-islands-lua',
    stack: 'Lua · Neovim',
    branch: 'main',
  },
  {
    id: 'astro-docs-site',
    name: 'astro-docs-site',
    rootFolder: '~/Projects',
    path: '~/Projects/astro-docs-site',
    stack: 'TypeScript · Vite',
    branch: 'docs/v2',
  },
];

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'oscuro',
    name: { es: 'Islands Dark', en: 'Islands Dark' },
    subtitle: { es: 'Grafito y cobalto', en: 'Graphite & cobalt' },
    tokens: {
      bg: '#2b2d30',
      surfaceIsland: '#1e1f22',
      fg: '#dfe1e5',
      accentStrong: '#3574f0',
    },
  },
  {
    id: 'claro',
    name: { es: 'Islands Light', en: 'Islands Light' },
    subtitle: { es: 'Contraste limpio', en: 'Clean contrast' },
    tokens: {
      bg: '#f2f4f7',
      surfaceIsland: '#ffffff',
      fg: '#1e1f22',
      accentStrong: '#3574f0',
    },
  },
  {
    id: 'cobalto-noche',
    name: { es: 'Cobalto Noche', en: 'Cobalt Night' },
    subtitle: { es: 'Tema JSON importado', en: 'Imported JSON theme' },
    tokens: {
      bg: '#1b202b',
      surfaceIsland: '#131720',
      fg: '#e4eaf5',
      accentStrong: '#4f8bff',
    },
  },
];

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

export const DOCUMENTATION_CHAPTERS: DocChapter[] = [
  {
    id: 'quickstart',
    index: '01',
    title: { es: 'Inicio rápido', en: 'Quick Start' },
    summary: {
      es: 'Instala el paquete correspondiente a tu distribución Linux, añade tus carpetas raíz y empieza a lanzar proyectos en menos de un minuto.',
      en: 'Install the package for your Linux distribution, register your root folders, and launch projects in under a minute.',
    },
    steps: {
      es: [
        {
          heading: '1. Descarga e instala tu paquete desde GitHub Releases',
          body: 'Elige .deb para Debian/Ubuntu, .rpm para Fedora/openSUSE o .AppImage si prefieres ejecución portátil sin instalación.',
          code: `# Debian / Ubuntu\nsudo apt install ./Open.With.Code_${APP_VERSION}_amd64.deb\n\n# Fedora / RHEL\nsudo dnf install ./Open.With.Code-${APP_VERSION}-1.x86_64.rpm\n\n# Universal AppImage\nchmod +x Open.With.Code_${APP_VERSION}_amd64.AppImage && ./Open.With.Code_${APP_VERSION}_amd64.AppImage`,
        },
        {
          heading: '2. Registra una carpeta raíz en el Gestor',
          body: 'Al iniciar por primera vez verás el asistente inicial. Pulsa «Gestionar» → «Carpetas y proyectos» → «Añadir carpeta» y selecciona tus directorios (por ejemplo ~/Projects o ~/Work).',
        },
        {
          heading: '3. Verifica tu editor y terminal preferida',
          body: 'Open With Code viene preconfigurado con VS Code y Ptyxis. Si usas Zed, Neovim, Alacritty o Kitty, añádelos en las pestañas Editores y Terminales y márcalos como preferidos.',
        },
      ],
      en: [
        {
          heading: '1. Download and install from GitHub Releases',
          body: 'Pick .deb for Debian/Ubuntu, .rpm for Fedora/openSUSE, or .AppImage if you want a portable binary without system installation.',
          code: `# Debian / Ubuntu\nsudo apt install ./Open.With.Code_${APP_VERSION}_amd64.deb\n\n# Fedora / RHEL\nsudo dnf install ./Open.With.Code-${APP_VERSION}-1.x86_64.rpm\n\n# Universal AppImage\nchmod +x Open.With.Code_${APP_VERSION}_amd64.AppImage && ./Open.With.Code_${APP_VERSION}_amd64.AppImage`,
        },
        {
          heading: '2. Register a root folder in the Manager',
          body: 'On first launch, click "Manage" → "Folders & projects" → "Add folder" and pick your code directories (such as ~/Projects or ~/Work).',
        },
        {
          heading: '3. Confirm your preferred editor and terminal',
          body: 'Open With Code comes preconfigured with VS Code and Ptyxis. If you use Zed, Neovim, Alacritty, or Kitty, add them under Editors and Terminals and set them as preferred.',
        },
      ],
    },
  },
  {
    id: 'shortcuts',
    index: '02',
    title: { es: 'Lanzador y atajos', en: 'Launcher & Shortcuts' },
    summary: {
      es: 'Toda la interacción del lanzador está pensada para ejecutarse sin usar el ratón, con acciones configurables desde Ajustes.',
      en: 'Every launcher interaction is built for keyboard speed, with customizable Enter behavior inside Settings.',
    },
    table: {
      headers: {
        es: ['Atajo', 'Acción', 'Personalización'],
        en: ['Shortcut', 'Action', 'Customization'],
      },
      rows: {
        es: [
          ['↑ / ↓', 'Mover selección en la lista de proyectos', 'Navegación circular inmediata'],
          ['Enter', 'Ejecuta la acción principal sobre el proyecto', 'Ajustes → Acción de Enter (Editor / Terminal / Explorador)'],
          ['Ctrl + Enter', 'Abre el proyecto en la terminal preferida', 'Usa la terminal marcada en la sección Terminales'],
          ['Doble clic', 'Abre el proyecto directamente en el editor', 'Usa el editor marcado como preferido'],
          ['Esc', 'Oculta la ventana del lanzador', 'También puedes activar «Ocultar al perder el foco»'],
        ],
        en: [
          ['↑ / ↓', 'Move selection across filtered projects', 'Instant wrap-around navigation'],
          ['Enter', 'Runs primary action on selected project', 'Settings → Enter action (Editor / Terminal / Explorer)'],
          ['Ctrl + Enter', 'Opens project in your preferred terminal', 'Uses the active terminal in Terminals'],
          ['Double click', 'Opens project directly in your editor', 'Uses the active preferred editor'],
          ['Esc', 'Hides the launcher window', 'Can also enable "Hide on focus loss"'],
        ],
      },
    },
    notes: {
      es: [
        'Puedes filtrar proyectos combinando texto libre en «Buscar proyecto» con el selector «Carpeta raíz».',
        'Desde Ajustes puedes desactivar las animaciones de transición si prefieres cambios instantáneos.',
      ],
      en: [
        'Combine free-text filtering in "Search project" with the "Root folder" dropdown to narrow results.',
        'You can disable view transition animations in Settings if you prefer instant switches.',
      ],
    },
  },
  {
    id: 'editors-terminals',
    index: '03',
    title: { es: 'Editores y terminales', en: 'Editors & Terminals' },
    summary: {
      es: 'Configura cualquier editor de código o emulador de terminal Linux indicando su binario CLI y argumentos uno por línea con el marcador {path}.',
      en: 'Configure any Linux code editor or terminal emulator by providing its CLI binary and line-by-line arguments using the {path} placeholder.',
    },
    codeBlock: {
      label: {
        es: 'Ejemplos listos para copiar en Editores y Terminales',
        en: 'Ready-to-paste examples for Editors and Terminals',
      },
      code: `# Editor: VS Code (incluido por defecto)
Identificador: vscode   | Comando: code
Argumentos:
  --new-window
  {path}

# Editor: Zed
Identificador: zed      | Comando: zed
Argumentos:
  --new-window
  {path}

# Terminal: Ptyxis (incluido por defecto)
Identificador: ptyxis   | Comando: ptyxis
Argumentos:
  -d
  {path}
  --new-window

# Terminal: Alacritty / Kitty
Identificador: alacritty | Comando: alacritty
Argumentos:
  --working-directory
  {path}`,
    },
    notes: {
      es: [
        'Escribe un argumento por línea exactamente como se pasará al proceso hijo; Open With Code sustituye {path} por la ruta absoluta del proyecto.',
        'Puedes mantener múltiples editores y terminales guardados y alternar el preferido en un solo clic.',
      ],
      en: [
        'Enter one argument per line exactly as passed to the child process; {path} is replaced with the absolute project path.',
        'Keep multiple editors and terminals saved and switch your active preferred option in one click.',
      ],
    },
  },
  {
    id: 'themes-json',
    index: '04',
    title: { es: 'Temas JSON', en: 'JSON Themes' },
    summary: {
      es: 'Además de los 3 modos integrados (Sistema, Islands Light e Islands Dark), puedes importar temas personalizados en formato JSON.',
      en: 'Alongside the 3 built-in modes (System, Islands Light, Islands Dark), import custom themes defined in JSON.',
    },
    codeBlock: {
      label: {
        es: 'Esquema válido de tema (.json)',
        en: 'Valid theme schema (.json)',
      },
      code: `{
  "id": "cobalto-noche",
  "nombre": "Cobalto Noche",
  "tokens": {
    "--bg": "#2b2d30",
    "--surface-island": "#1e1f22",
    "--fg": "#dfe1e5",
    "--accent-strong": "#3574f0"
  }
}`,
    },
    notes: {
      es: [
        'El campo "id" acepta letras, números, guiones y guiones bajos.',
        'Cada token debe ser un color hexadecimal válido (#RRGGBB) y el archivo puede incluir hasta 24 colores.',
        'Una vez importado desde la pestaña Themes, aparecerá disponible en Ajustes bajo la tarjeta «Instalado».',
      ],
      en: [
        'The "id" field accepts letters, numbers, hyphens, and underscores.',
        'Every token must be a valid hexadecimal color (#RRGGBB), up to 24 tokens per theme file.',
        'Once imported in the Themes tab, select it inside Settings under the "Installed" theme card.',
      ],
    },
  },
  {
    id: 'backup-json',
    index: '05',
    title: { es: 'Respaldo JSON v1', en: 'JSON v1 Backup' },
    summary: {
      es: 'Tu biblioteca completa se guarda de forma limpia y puede exportarse o restaurarse en un solo archivo JSON versionado.',
      en: 'Your entire configuration can be exported or restored in a single versioned JSON file.',
    },
    steps: {
      es: [
        {
          heading: 'Qué incluye la copia de seguridad JSON v1',
          body: 'Carpetas raíz registradas, proyectos descubiertos, lista de editores, terminales, ajustes de idioma/comportamiento y temas importados.',
        },
        {
          heading: 'Validación segura al importar',
          body: 'Antes de aplicar cualquier respaldo desde Datos → Importar, Open With Code valida la estructura JSON v1. Si el archivo no es válido, la configuración actual permanece intacta.',
        },
        {
          heading: 'Cero intrusión en tus repositorios',
          body: 'La aplicación nunca escribe archivos ocultos ni modifica tus carpetas de código fuente; toda la configuración vive aislada.',
        },
      ],
      en: [
        {
          heading: 'What is included in JSON v1 backups',
          body: 'Registered root folders, discovered projects, editors, terminals, language/behavior settings, and imported custom themes.',
        },
        {
          heading: 'Validated safe import',
          body: 'Before applying a backup in Data → Import, Open With Code validates the JSON v1 structure. Invalid files leave your existing setup untouched.',
        },
        {
          heading: 'Zero intrusion in your repositories',
          body: 'The app never writes dot-files or modifies anything inside your project folders; configuration lives completely isolated.',
        },
      ],
    },
  },
];

export const CONFIG_SNIPPETS = {
  editor: {
    label: { es: 'Editor · Zed / VS Code', en: 'Editor · Zed / VS Code' },
    filename: 'editor-preset.txt',
    description: {
      es: 'Configura cualquier editor CLI indicando el binario y los argumentos uno por línea. Usa {path} para inyectar la ruta del proyecto.',
      en: 'Configure any CLI editor with its command and line-by-line arguments. Use {path} to inject the selected project path.',
    },
    code: `# Editor preferido (incluido)
Identificador: vscode
Nombre:        VS Code
Comando:       code
Argumentos:
  --new-window
  {path}

# Añadir otro editor (ejemplo Zed)
Identificador: zed
Nombre:        Zed
Comando:       zed
Argumentos:
  --new-window
  {path}`,
  },
  terminal: {
    label: { es: 'Terminal · Ptyxis / Alacritty', en: 'Terminal · Ptyxis / Alacritty' },
    filename: 'terminal-preset.txt',
    description: {
      es: 'Abre la terminal directamente dentro de la carpeta del proyecto usando Ctrl+Enter o configurando Enter como acción principal.',
      en: 'Launch your terminal directly inside the project directory with Ctrl+Enter or by setting Enter as your primary action.',
    },
    code: `# Terminal preferido (incluido)
Identificador: ptyxis
Nombre:        Ptyxis
Comando:       ptyxis
Argumentos:
  -d
  {path}
  --new-window

# Añadir otro terminal (ejemplo Alacritty)
Identificador: alacritty
Nombre:        Alacritty
Comando:       alacritty
Argumentos:
  --working-directory
  {path}`,
  },
  theme: {
    label: { es: 'Tema · JSON personalizado', en: 'Theme · Custom JSON' },
    filename: 'cobalto-noche.theme.json',
    description: {
      es: 'Importa temas propios en JSON con id, nombre y hasta 24 tokens hexadecimales para adaptar cada superficie de la ventana.',
      en: 'Import custom JSON themes with id, name, and up to 24 hex tokens to style every surface of the window.',
    },
    code: `{
  "id": "cobalto-noche",
  "tokens": {
    "--bg": "#2b2d30",
    "--surface-island": "#1e1f22",
    "--fg": "#dfe1e5",
    "--accent-strong": "#3574f0"
  },
  "nombre": "Cobalto Noche"
}`,
  },
};

export const UI_COPY = {
  nav: {
    flow: { es: 'Flujo', en: 'Workflow' },
    screenshots: { es: 'Capturas', en: 'Screenshots' },
    docs: { es: 'Documentación', en: 'Docs' },
    downloads: { es: 'Descargas', en: 'Downloads' },
    cta: { es: 'Descargar', en: 'Download' },
  },
  hero: {
    kicker: {
      es: 'Lanzador nativo para Linux · Código abierto en GitHub',
      en: 'Native Linux launcher · Open source on GitHub',
    },
    headline: {
      es: 'Lanza cualquier proyecto desde el teclado en milisegundos.',
      en: 'Launch any project from your keyboard in milliseconds.',
    },
    subhead: {
      es: 'Filtra tus carpetas raíz, dispara VS Code, Zed, Neovim o tu terminal favorita con un atajo y personaliza cada tema en JSON. Disponible en .deb, .rpm y .AppImage.',
      en: 'Filter your root folders, trigger VS Code, Zed, Neovim, or your favorite terminal with one shortcut, and customize themes in JSON. Available as .deb, .rpm, and .AppImage.',
    },
    primaryCta: {
      es: 'Descargar para Linux',
      en: 'Download for Linux',
    },
    secondaryCta: {
      es: 'Repositorio en GitHub',
      en: 'GitHub Repository',
    },
    docsCta: {
      es: 'Leer documentación',
      en: 'Read docs',
    },
    metaLine: {
      es: '.deb · .rpm · .AppImage · Respaldo JSON v1 · Español / English',
      en: '.deb · .rpm · .AppImage · JSON v1 backup · Español / English',
    },
  },
  bento: {
    heading: {
      es: 'Diseñado para el ritmo real de una terminal en Linux.',
      en: 'Built around the real pace of a Linux developer workflow.',
    },
    subheading: {
      es: 'Sin indexación invasiva ni procesos pesados. Solo tus carpetas raíz, comandos CLI exactos y atajos predecibles.',
      en: 'No heavy background indexing or bloated daemons. Just your root folders, exact CLI commands, and predictable shortcuts.',
    },
  },
  tour: {
    heading: {
      es: 'Explora las 7 vistas de Open With Code.',
      en: 'Explore all 7 views of Open With Code.',
    },
    subheading: {
      es: 'Desde el lanzador minimalista hasta el gestor de carpetas, editores, terminales, ajustes, respaldos JSON v1 y temas personalizados.',
      en: 'From the minimalist launcher to folders, editors, terminals, settings, JSON v1 backups, and custom JSON themes.',
    },
  },
  docs: {
    heading: {
      es: 'Documentación técnica del proyecto.',
      en: 'Project technical documentation.',
    },
    subheading: {
      es: 'Guía completa de instalación por distribución, referencia de atajos, plantillas CLI para editores/terminales y esquema de temas JSON.',
      en: 'Complete distro installation guide, shortcut reference, CLI editor/terminal templates, and JSON theme schema.',
    },
  },
  downloads: {
    heading: {
      es: 'Descarga Open With Code para tu distribución.',
      en: 'Download Open With Code for your distribution.',
    },
    subheading: {
      es: 'Elige el paquete nativo para tu sistema Linux (.deb, .rpm o .AppImage portátil) y empieza a abrir tus proyectos al instante.',
      en: 'Choose the native package for your Linux system (.deb, .rpm, or portable .AppImage) and start opening projects instantly.',
    },
    allReleases: {
      es: 'Ver todas las versiones en GitHub',
      en: 'Browse all versions on GitHub',
    },
    sourceTitle: {
      es: '¿Prefieres clonar el repositorio o revisar el código fuente?',
      en: 'Prefer to clone the repository or inspect the source code?',
    },
  },
};
