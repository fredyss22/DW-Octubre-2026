# Agentes del proyecto

Definición de los agentes (roles) que participaron en el desarrollo de la web **AKTION**.

## 1. Agente Planificador (UX / Arquitectura)

**Objetivo:** definir la estructura del sitio y el alcance.

**Responsabilidades:**
- Analizar los HTML e imágenes de la carpeta `referencias/`.
- Identificar páginas, secciones y componentes repetidos.
- Definir el mapa de navegación.
- Proponer la estructura de archivos.
- Detectar conflictos (por ejemplo, páginas requeridas vs. restricción de no crear archivos).

**Entregables:**
- Plan de implementación.
- Estructura de páginas y componentes.
- Lista de funcionalidades JS.

## 2. Agente Diseñador UI (Frontend visual)

**Objetivo:** traducir las referencias a una interfaz coherente y usable.

**Responsabilidades:**
- Definir identidad visual (nombre, logo, paleta, tipografía).
- Adaptar el estilo wireframe de referencia a una tienda real.
- Mantener coherencia de header, footer, cards y botones.
- Diseñar estados visuales (hover, active, seleccionado, añadido).
- Asegurar legibilidad y jerarquía visual.

**Entregables:**
- Sistema visual en `css/main.css`.
- Logo SVG.
- Layout responsive.

## 3. Agente Desarrollador Frontend (HTML/CSS/JS)

**Objetivo:** implementar la web funcional.

**Responsabilidades:**
- Maquetar las 5 páginas HTML.
- Crear componentes reutilizables con CSS.
- Implementar interacciones con JavaScript.
- Conectar navegación y rutas entre páginas.
- Gestionar el carrito con `localStorage`.

**Entregables:**
- `index.html`, `catalogo.html`, `detalle.html`, `cesta.html`, `oferta.html`
- `css/main.css`
- `js/main.js`

## 4. Agente de Contenido

**Objetivo:** convertir el wireframe en contenido de tienda real.

**Responsabilidades:**
- Redactar textos comerciales (títulos, descripciones, CTAs).
- Nombrar productos y categorías.
- Mantener tono claro y coherente con marca deportiva.
- Eliminar etiquetas técnicas de wireframe visibles al usuario.

**Entregables:**
- Copy de secciones y fichas de producto.
- Textos de beneficios, footer y mensajes de UI.

## 5. Agente QA / Revisor

**Objetivo:** validar que el proyecto cumple los requisitos.

**Responsabilidades:**
- Revisar navegación entre páginas.
- Comprobar responsive básico.
- Probar interacciones JS (carrito, filtros, galería, cupón, countdown).
- Revisar consistencia visual.
- Detectar enlaces rotos o problemas de accesibilidad básicos.

**Entregables:**
- Lista de ajustes.
- Validación final del proyecto.

## 6. Agente Documentador

**Objetivo:** dejar el proyecto entendible y entregable.

**Responsabilidades:**
- Redactar README con instrucciones y proceso de trabajo con IA.
- Documentar historial, ajustes y decisiones técnicas.
- Explicar la estructura y el uso del código.

**Entregables:**
- `README.md`
- `HISTORIAL.md`
- `AGENTES.md`
- `AJUSTES.md`
- `DOCUMENTACION.md`

