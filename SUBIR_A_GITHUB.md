# 🚀 Cómo subir a GitHub + activar GitHub Pages

El repositorio local ya está creado y con el primer commit hecho. Solo falta enviarlo a GitHub.
Como en este equipo **no está instalado `gh`** (GitHub CLI), aquí tienes las dos formas de hacerlo.

---

## Opción A — Rápida, con GitHub CLI (recomendada)

1. Instala GitHub CLI (una vez): https://cli.github.com  → o en PowerShell:
   ```powershell
   winget install --id GitHub.cli
   ```
2. Cierra y abre la terminal, autentícate y crea el repo + push en un paso:
   ```powershell
   gh auth login
   gh repo create tamagotchi-rachel --public --source="." --remote=origin --push
   ```
3. Activa **GitHub Pages**:
   ```powershell
   gh api -X POST repos/{owner}/tamagotchi-rachel/pages -f source[branch]=main -f source[path]=/
   ```
   (O desde la web: repo → **Settings → Pages → Branch: `main` / carpeta `/root`** → Save.)

Tu app quedará en:  `https://TU-USUARIO.github.io/tamagotchi-rachel/`

---

## Opción B — Manual, desde la web (sin instalar nada)

1. Entra en https://github.com/new y crea un repo **nuevo y vacío** (sin README), por ejemplo
   `tamagotchi-rachel`. **Público**.
2. Copia la URL que te da GitHub (algo como `https://github.com/TU-USUARIO/tamagotchi-rachel.git`).
3. En esta carpeta, ejecuta:
   ```bash
   git remote add origin https://github.com/TU-USUARIO/tamagotchi-rachel.git
   git push -u origin main
   ```
4. En el repo: **Settings → Pages → Branch: `main`, carpeta `/ (root)` → Save**.
5. Espera 1–2 min y abre `https://TU-USUARIO.github.io/tamagotchi-rachel/` en el móvil.

---

## 📱 En el móvil (instalar como app)

Abre la URL de GitHub Pages en el navegador del móvil y elige **"Añadir a pantalla de inicio"**.
Al ser una PWA, se abrirá a pantalla completa como una app normal.

> Nota: el nombre `tamagotchi-rachel` es solo una sugerencia; puedes usar el que quieras.
> Si cambias el nombre del repo, la URL de Pages cambiará en consecuencia.
