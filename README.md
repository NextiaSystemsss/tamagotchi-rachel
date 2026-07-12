# 🐰 Tamagotchi de Rachel — Rachel Bunny

Una mascota virtual (tipo Tamagotchi) hecha con amor 💙. Es una **PWA** (web app instalable) pensada
para el móvil: cuidas a Rachel Bunny, juegas a mini-juegos, desbloqueas recuerdos y hay eventos sorpresa.

## ✨ Qué tiene

- **Cuidados**: Alimentar 🥕, Jugar 🎮, Dormir 💤 y Mensajes de amor 💌.
- **Barras de estado**: Hambre, Felicidad y Energía (bajan con el tiempo, súbelas cuidándola).
- **Sistema de experiencia y niveles** con desbloqueo de recuerdos en el álbum 📷.
- **4 mini-juegos**:
  - ✂️ Piedra, Papel o Tijeras
  - 🐰 Flappy Rabbit
  - 🐍 Snake
  - 🎴 **Memory de parejas** (¡nuevo!)
- **Eventos**:
  - 🎉 **Evento sorpresa** aleatorio (una vez al día): mensaje especial + lluvia de corazones + regalo de exp.
  - 🎂 **Fechas especiales** (cumpleaños 18-jul, aniversario 18-nov) con confeti y regalo.

## ▶️ Cómo probarla

Es HTML/CSS/JS puro, sin dependencias. Opciones:

1. **Abrir directamente**: doble clic en `index.html` (algunas cosas de PWA funcionan mejor con servidor).
2. **Con un servidor local** (recomendado):
   ```bash
   # Con Python
   python -m http.server 8000
   # Luego abre http://localhost:8000
   ```
3. **En el móvil**: si está publicado con GitHub Pages, abre la URL pública y añádela a la pantalla de inicio.

## 🖼️ Cambiar las fotos del álbum por fotos reales

El álbum usa placeholders en `images/memory1.svg` … `memory5.svg`. Para poner **fotos reales**:

1. Mete tus fotos en la carpeta `images/`.
2. O bien las nombras `memory1.svg`…`memory5.svg`, o bien editas las rutas en `tamagotchi.js`
   (busca `availableImages` y cambia cada `url:` por tu archivo, p.ej. `images/foto-playa.jpg`).

## 🧰 Utilidades de desarrollo (consola del navegador)

- `resetAllData()` — reinicia todo el progreso guardado.
- `forceSurprise()` — fuerza el evento sorpresa para probarlo.
- `launchConfetti()` / `launchHearts()` — prueba las animaciones.
- `debugInfo()` — imprime el estado actual.

## 📁 Estructura

```
index.html        # Estructura de la app
styles.css        # Estilos y animaciones
tamagotchi.js     # Toda la lógica (estado, juegos, eventos)
manifest.json     # Configuración PWA
icon.png          # Icono / sprite del conejo
images/           # Recuerdos del álbum (placeholders, cámbialos por fotos)
```

Hecho con mucho cariño 💙
