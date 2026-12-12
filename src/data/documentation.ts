import { APP_VERSION } from './meta';
import type { DocChapter } from './types';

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
