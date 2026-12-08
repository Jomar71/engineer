# MEMORY.md

## Estado actual
- App estática funcionando (`?v=13`): 44 semanas, 4 trimestres, 24 bloques de inglés, 4 sprints exprés y 16 credenciales (9 sin pago, 7 de pago).
- Persistencia en localStorage (`ai-engineer-tracker`) con toggles/horas/notas por semana y mapas booleanos de ruta exprés y certificados; tema en `ai-engineer-tema` (`dark` por defecto) y pestaña activa en `ai-engineer-vista` (`ruta` por defecto).
- Interfaz organizada por pestañas (`Ruta exprés`, `Certificados`, `Pensum completo`, `Ver todo`), tarjetas de semana colapsables (solo la primera pendiente abierta por defecto + botón `Expandir todo`/`Compactar todo`) y cinta de 44 bloques clicable.
- Hero con telemetría conectada a Ruta exprés (`0 / 4`) y Certificados sin pago (`0 / 9`); tarjetas de trimestre con progreso y barra visual; filtro de certificados inicia en `Sin pago (9)` con etiquetas de prioridad.
- Paleta Deep Teal (activa): `#062C30/#0B6B6E/#0FA3A8/#2ED4C7/#82ECE4/#D9FAF6` aplicada a tokens en `styles.css` (light + dark), glassmorphism, red neuronal interactiva en `<canvas>` (`#neural-canvas`) que conecta sinapsis al cursor, spotlight reactivo + micro-inclinación 3D delegados en tarjetas, escaneo HUD y pulso en `.status-dot`, copia/restauración JSON en el pie.

## Decisiones importantes
- **Sin dependencias ni bundler**: SPA de `index.html` + `app.js` clásico + `styles.css`, cache bust `?v=13`.
- **`SEED` como única fuente de verdad** de las 44 semanas; mes derivado con `Math.ceil(id / 4)`, sin campo `mes`.
- **`RECURSOS[id]` sobrescribe** `SEED.link`; el fallback solo aplica si no hay entrada.
- **`normalizarEstado` reconstruye** semanas y mapas globales; al añadir estado hay que tocar `crearEstadoBase()`/`ESTADO_INICIAL` y `normalizarEstado`.
- **`renderSemanas()` rehace todo `#weeks-list`** y reengancha listeners (incluyendo `.week-expand-btn`); controles nuevos van ahí o por delegación.
- **`textoSemana()`** centraliza campos indexables (acentos/mayúsculas insensibles); **`escapeHtml` obligatorio** en strings dinámicos.
- **Totales hardcodeados** ("44 semanas", "0 / 24", "0 / 4", "0 / 15", "0 / 8") deben actualizarse si cambian `SEED`, `INGLES`, `RUTA_EXPRESA` o `CERTIFICADOS`.
- **Ruta exprés y pensum blindados 03-12-2026**: Sprint 2 pasa directo de Python+LLM a FastAPI + Pydantic + Neon + `BackgroundTasks` (async) + retries/fallbacks + Docker + pytest + deploy sin depender de `scikit-learn`. Se incorporaron **MCP (Model Context Protocol)**, **model routing/caché/costes**, **UI web con streaming SSE (HTML/CSS/JS)** y bloque paralelo de **Inglés para desarrolladores** en los 4 sprints (`A2/B1` freeCodeCamp + `Cisco English for IT 1`).
- **Certificados gratuitos priorizados**: `Hugging Face Agents`, `Microsoft Applied Skills (IA y Agentes)`, `freeCodeCamp Python (python-v9)` y `freeCodeCamp Relational Databases` marcados como `Recomendado`; inglés gratis (`fCC B1`, `Cisco English for IT 1`, `fCC A2`), `LangSmith Essentials` (práctico sin cert) e `IBM ML` (badge opcional).
- **Cinta interactiva**: `construirRibbon()` crea 44 `<button>` una sola vez en `init()` con salto a `irASemana(id)`; `renderDashboard()` solo alterna `done`/`current` y actualiza progreso de trimestres, ruta exprés y certs gratis.
- **Temas y vista**: `ai-engineer-tema` y `ai-engineer-vista` NO van dentro de `ai-engineer-tracker`.

## Errores a evitar
- No añadir `package.json`, scripts npm, bundler ni imports ES.
- No usar `file://` para probar persistencia; usar HTTP local.
- No olvidar actualizar IDs del dashboard en `index.html` antes de leerlos en `renderDashboard()`.
- No romper breakpoints (min 768, min 1024, max 560, max 380) ni introducir overflow a 320 px.
- No introducir copy ni ARIA en inglés; todo en español.
- No dejar listeners fuera de `renderSemanas()` ni reconstruir la cinta en `renderDashboard()`.
- No importar JSON sin validar contra `SEED`.
- No volver a meter dependencia de `scikit-learn` en Sprint 2 de la Ruta exprés ni volver a `AI-900` / `unit0`.

## Pendientes / notas
- Validar URLs externas cambiadas (HTTP 200 o redirect OK) al modificar `RECURSOS` o `RUTA_EXPRESA`.
- Smoke-check tras cambios: 44 cards, 4 grupos, 24 inglés, 4 sprints, 15 certificados (8 gratis / 7 pago), pestañas, colapso/expansión, cinta clicable, búsqueda, 3 filtros, persistencia y sin overflow a 320/768/1440 px.
