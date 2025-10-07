# TurnoSmart – Módulo de Convenios Colectivos (Backlog v1)

**Fecha:** 2025-09-23  
**Ámbito:** /settings/collective-agreement

## 1) Resumen
Arquitectura ya operativa al ~80%: carga manual de convenios, procesamiento manual con Edge Function, normalización + extracción determinista (ANEXO II → NIVELES/CATEGORÍAS), Q&A contextual, y dropdowns de Empleo/Cualificación atados al convenio activo.

## 2) Estado actual (high-level)
- **Procesamiento manual** (sin auto-trigger tras subir).
- **Descarga coherente** del archivo (ruta privada `file_storage_path` o `file_url` público, no ambos).
- **Parser**: normalización, detección de *ANEXO II* y división por `- NIVEL I/II/...`.
- **UI**: listar convenios, procesar/cancelar/eliminar, revisión básica, activar convenio.
- **RLS/Policies**: alineadas por `org_id`.
- **Q&A**: con chunks cacheados y búsqueda léxica simple.

## 3) Mini-Backlog (priorizado)

| Prioridad | Tarea | Descripción / Criterios de Aceptación |
|---|---|---|---|
| 🔥 Alta | UX edición/aprobación | Edición inline de grupos/categorías; botón Guardar por fila; resaltar cambios no guardados. |
| 🔥 Alta | Ordenación automática | Generar `order_index` fiel al convenio (I→VIII). Pruebas con niveles romanos/arábigos. |
| 🔥 Alta | Persistencia de estado UI | Recordar convenio seleccionado y panel de revisión abierto (localStorage o URL state). |
| ⚡ Media | Extracción de salarios | Parsear tablas salariales (anexo salarial), mapear salario base a nivel/categoría (periodo mensual/anual) y moneda EUR. |
| ⚡ Media | Comparador de versiones | Vista diff v1 vs v2: cambios en grupos, categorías y salarios; resaltar altas/bajas/modificados. |
| ⚡ Media | Histórico Q&A | Pestaña lateral con histórico de preguntas/respuestas, exportable a Markdown/CSV. |
| 🧪 Baja | Tests E2E | Cypress/Playwright: subir → procesar → detectar niveles → aprobar → dropdowns. Incluye caso de cancelación y 429 OpenAI. |
| 🧪 Baja | Dashboard analítico | Distribución de empleados por nivel/categoría; alertas de desbalance y cobertura. |

## 4) Detalles técnicos sugeridos
- **Normalización PDF**: NFD → quitar diacríticos, `toUpperCase()`, colapsar espacios y romper solo guiones de fin de línea (no intermedios).
- **Detección de bloque**: buscar `ANEXO II` + (`NIVELES DEL PERSONAL` o `CATEGORIAS O NIVELES DEL PERSONAL`); fin en `ANEXO III`.
- **Split por niveles**: regex `(?:^|\n)\s*-\s*NIVEL\s+([IVX]+)\s*(?=\n)`; agrupar líneas hasta el siguiente nivel o anexo.
- **Mapper**: `professional_groups` ⇢ nivel; dropdown 2 ⇢ categorías del nivel (si no hay subniveles retributivos).
- **Salarios**: localizar tablas/filas con `NIVEL` y `SALARIO BASE` + cantidad `\d{3,5}[.,]?\d{0,2}` y periodo `MENSUAL/ANUAL`.

## 5) Métricas de calidad (DoD)
- Extracción de **≥95%** de niveles del Anexo II en pruebas con 3 convenios distintos.
- **0 loops**: cada fase tiene timeout y cancelación respeta estado en DB.
- UI muestra feedback claro (success/fail) y **nunca** deja el convenio en estado ambiguo.
- Dropdowns reflejan el **convenio activo** y se actualizan en <300ms tras aprobación.

## 6) Próximo Sprint (recomendado)
1) **Extracción de salarios** (parser + mapeo) — foco negocio.  
2) **Comparador de versiones** — seguridad operativa al actualizar convenios.  
3) **UX edición** — acelerar validación humana antes de activar.

---

© TurnoSmart — Convenios Colectivos con IA
