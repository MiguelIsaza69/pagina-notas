# Página Notas — Réplica frontend del portal Epik EAFIT

Réplica estática (HTML / CSS / JS puro) del portal estudiantil **Epik** de la Universidad EAFIT. Sin backend — toda la información está hardcodeada en los HTML.

## Páginas

| Archivo | Descripción |
|---------|-------------|
| [index.html](index.html) | Login de Epik (usuario, contraseña) |
| [dashboard.html](dashboard.html) | Página inicial con las 15 tiles del estudiante |
| [datos-personales.html](datos-personales.html) | Perfil del estudiante (cédula, fecha nacimiento, nombres) |
| [informacion-academica.html](informacion-academica.html) | Historial de Cursos |
| [consulta-calificaciones.html](consulta-calificaciones.html) | Lista de semestres |
| [calificaciones-semestre.html](calificaciones-semestre.html) | Detalle de notas del semestre 2026-1 |

## Flujo

`index.html` → click "Ingresa a Epik" → `dashboard.html` → tiles → páginas internas → click en el primer semestre desde *Consulta de Calificaciones* → `calificaciones-semestre.html`

## Assets

- `servicios.eafit.edu.co/` — SVGs oficiales descargados del portal Epik (logo, iconos de tiles, iconos de header)
- `assets/` — SVGs personalizados para iconos que no estaban disponibles (Información académica, Evaluación Docente)
- `styles.css` — Estilos unificados
- `script.js` — Lógica del login + spinner del semestre

## Cómo abrirlo

Doble click en `index.html` o usa Live Server desde VSCode.
