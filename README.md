# Open With Code

**Open With Code** es un lanzador rápido de proyectos para Linux orientado al teclado. Permite explorar carpetas raíz configuradas, filtrar repositorios por nombre y abrirlos al instante en tu editor de código, emulador de terminal o explorador de archivos favorito.

- Repositorio: <https://github.com/cristian-encarnacion/open_with_code>
- Descargas (GitHub Releases): <https://github.com/cristian-encarnacion/open_with_code/releases/latest>

---

## Desarrollo local

Este repositorio contiene únicamente la landing page de Open With Code (React + TypeScript + Vite + Tailwind CSS). El lanzador de escritorio vive en el repositorio principal. La versión se mantiene alineada con la app (**0.2.0**).

Requisitos: Node.js 22+ y pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build    # genera dist/
```

El workflow `.github/workflows/deploy.yml` publica `dist/` en GitHub Pages al hacer push a `main`.

---

## Instalación en Linux

Los binarios compilados de la versión **[v0.2.0](https://github.com/cristian-encarnacion/open_with_code/releases/tag/v0.2.0)** se distribuyen en **GitHub Releases** en tres formatos nativos:

### Debian / Ubuntu / Pop!_OS / Linux Mint (`.deb`)

```bash
sudo apt install ./Open.With.Code_0.2.0_amd64.deb
```

### Fedora / RHEL / AlmaLinux / openSUSE (`.rpm`)

```bash
# Fedora / RHEL
sudo dnf install ./Open.With.Code-0.2.0-1.x86_64.rpm

# openSUSE
sudo zypper install ./Open.With.Code-0.2.0-1.x86_64.rpm
```

### Portable para cualquier distribución Linux (`.AppImage`)

```bash
chmod +x Open.With.Code_0.2.0_amd64.AppImage
./Open.With.Code_0.2.0_amd64.AppImage
```

---

## Atajos de teclado del lanzador

| Atajo | Acción |
| :--- | :--- |
| `↑` / `↓` | Navegar entre los proyectos filtrados |
| `Enter` | Ejecutar la acción configurada en Ajustes (Editor, Terminal o Explorador) |
| `Ctrl + Enter` | Abrir el proyecto directamente en la terminal preferida |
| `Doble clic` | Abrir el proyecto en el editor preferido |
| `Esc` | Ocultar la ventana del lanzador |

---

## Configuración de Editores y Terminales CLI

Desde el Gestor (**Editores** / **Terminales**) puedes registrar cualquier comando CLI indicando sus argumentos uno por línea y usando `{path}` como marcador para la ruta del proyecto.

### Ejemplos de editores

- **VS Code** (incluido): `code --new-window {path}`
- **Zed**: `zed --new-window {path}`

### Ejemplos de terminales

- **Ptyxis** (incluida): `ptyxis -d {path} --new-window`
- **Alacritty**: `alacritty --working-directory {path}`

---

## Temas Islands y temas JSON personalizados

Open With Code incluye tres apariencias integradas (**Sistema**, **Islands Light** e **Islands Dark**) y permite importar temas personalizados en formato `.json` desde la pestaña **Themes**:

```json
{
  "id": "cobalto-noche",
  "nombre": "Cobalto Noche",
  "tokens": {
    "--bg": "#2b2d30",
    "--surface-island": "#1e1f22",
    "--fg": "#dfe1e5",
    "--accent-strong": "#3574f0"
  }
}
```

- El campo `id` admite letras, números, guiones y guiones bajos.
- Cada token debe ser un color hexadecimal válido (hasta 24 colores por archivo).

---

## Respaldo portable (`JSON v1`)

Desde la sección **Datos** puedes exportar e importar toda tu biblioteca (carpetas raíz, proyectos, editores, terminales, ajustes y temas) en un solo archivo `JSON v1` validado. Open With Code nunca modifica archivos dentro de tus repositorios.
