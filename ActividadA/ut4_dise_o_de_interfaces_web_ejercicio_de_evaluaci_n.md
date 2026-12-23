# UT4 DISEÑO DE INTERFACES WEB

## Ejercicio de evaluación

### Punto de partida
Recuperas tu proyecto de la UT3.

En esta entrega le das al proyecto la capa que le faltaba: comportamiento. Vas a añadir JavaScript real que reaccione a lo que hace la persona que visita tu sitio, sin tocar el HTML semántico ni el CSS que ya tienes, salvo lo estrictamente necesario para dar soporte a la nueva interactividad.

### Qué entregar en esta unidad

#### 1. Vinculación de JavaScript
- Un archivo `js/app.js`, enlazado con `<script src="js/app.js" defer></script>` (o al final de `<body>`).
- No puede aparecer ningún atributo `onclick` (ni similares) en el HTML: toda la interactividad se registra desde `app.js` con `addEventListener`.

#### 2. Un componente interactivo básico
- Un menú de navegación tipo "hamburguesa" para móvil, o un acordeón (con `<details>`/`<summary>`), el que mejor encaje en tu proyecto.
- Si es un menú, el botón debe actualizar su atributo `aria-expanded` al abrir y cerrar.

#### 3. Un componente interactivo avanzado
- Pestañas, un carrusel de imágenes o un modal (`<dialog>`) que debe manipular clases con `classList` (no estilos en línea escritos desde JavaScript).

#### 4. Formulario con validación
- Un formulario de contacto (o el que corresponda a tu proyecto) con validación nativa HTML5 (`required`, `type`, `minlength` según el campo).
- Validación adicional en JavaScript que impida el envío si hay un error, mostrando un mensaje claro junto al campo afectado.

#### 5. Verificación de compatibilidad
- Tu proyecto probado en al menos dos navegadores distintos, sin errores en la consola (F12).
- Todos los componentes interactivos comprobados también con solo teclado (Tab + Enter/Espacio).

#### 6. Actualización del tablero Kanban
- No olvides añadir las tarjetas que correspondan a lo trabajado en esta unidad y actualizar su status según las vayas avanzando.

### Cómo se evalúa

| Criterio | Qué se valora | % |
| :--- | :--- | :--- |
| Vinculación y organización del JS | Archivo externo bien enlazado, sin atributos `onclick` en el HTML, código legible | 5% |
| Componente interactivo básico | Funciona correctamente y usa `classList`; si es un menú, gestiona `aria-expanded` | 15% |
| Componente interactivo avanzado | Funciona correctamente, con una lógica JS clara (eventos, DOM) adaptada a tu proyecto | 20% |
| Formulario y validación | Validación nativa presente y validación JavaScript que impide el envío con errores, con mensajes claros | 20% |
| Compatibilidad y verificación | Probado en 2+ navegadores, sin errores de consola, y navegable con teclado | 15% |
| Tablero Kanban | Refleja el progreso real de esta entrega | 5%; **IMPORTANTE:** Este apartado es eliminatorio. El no tener bien actualizado el Kanban puede significar el suspenso de la entrega. |
| Impresión subjetiva de la página | Funcionamiento, experiencia de usuario personal. | 20% |

### Entrega
Sube un documento al aula virtual con el enlace a la web publicada y al repositorio donde almacenes tus fuentes.

No olvides también incluir en ese documento también la evidencia de que has pasado el validador W3C con el nuevo código y el enlace con tu tablero Kanban actualizado. Organiza la información de un modo ordenado.