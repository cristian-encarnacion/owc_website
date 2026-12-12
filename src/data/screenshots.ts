import type { ScreenshotItem } from './types';

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'launcher',
    src: './captures/0.png',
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
    src: './captures/1.png',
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
    src: './captures/2.png',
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
    src: './captures/3.png',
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
    src: './captures/4.png',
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
    src: './captures/5.png',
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
    src: './captures/6.png',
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
