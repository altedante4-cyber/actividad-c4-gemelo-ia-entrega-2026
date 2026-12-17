# Moodboard UT3 · Gemelo IA

## Dirección visual

La web presenta un asistente personal que ayuda a organizar información y tareas. He elegido una identidad tranquila y cercana para que la experiencia transmita claridad y confianza, sin parecer una herramienta fría o recargada. La jerarquía visual prioriza primero la propuesta y después explica el servicio por pasos.

## Paleta de color

| Color | Nombre | Aplicación en la web |
|---|---|---|
| `#C5EBC3` | Verde menta | Fondo de la portada, números de los pasos y algunas etiquetas. Aporta el acento fresco de la identidad. |
| `#B7C8B5` | Verde salvia | Bordes y separadores suaves entre bloques. |
| `#A790A5` | Malva | Color secundario de la paleta y detalles gráficos. |
| `#875C74` | Malva oscuro | Botones principales, enlaces destacados y superficies de acento. |
| `#54414E` | Ciruela | Texto principal, títulos y fondo del pie de página. Da contraste visual a los tonos claros. |
| `#FAF8F9` | Fondo claro | Fondo general de lectura. |
| `#FFFFFF` | Blanco | Tarjetas y superficies sobre fondos coloreados. |

Los colores están definidos como variables en `gemelo-ia/css/tema.css` y se aplican desde las hojas de estilos de la web. La combinación busca mantener continuidad entre portada, tarjetas, sección de privacidad y pie.

## Tipografías y composición

- **Fraunces** para títulos: aporta personalidad y hace que los encabezados se distingan del texto corrido.
- **Inter** para párrafos, navegación y controles: mantiene una lectura clara en bloques informativos y formularios.
- **Grid y Flexbox** ordenan la portada, los tres pasos, la galería y la cabecera. En pantallas estrechas, la hoja `estructura.css` cambia varias rejillas a una columna.
- Los títulos, el texto, los botones y las imágenes siguen una jerarquía reconocible: propuesta principal, explicación breve y acción.

## Imágenes del proyecto

La portada usa una escena de una persona trabajando con un ordenador para conectar el concepto con una situación cotidiana de trabajo.

![Portada de Gemelo IA](gemelo-ia/assets/foto-hero.jpg)

En la galería, las imágenes apoyan tres ideas del contenido: planificación, concentración y productividad.

![Planificación junto a libros](gemelo-ia/assets/recursos/foto-planificacion.jpg)

![Trabajo junto a plantas](gemelo-ia/assets/recursos/foto-trabajo-verde.jpg)

![Ordenador y planta](gemelo-ia/assets/recursos/foto-productividad.jpg)

Las imágenes tienen texto alternativo y pies con créditos. Los créditos y las fuentes de los recursos están reunidos en [la página de créditos](gemelo-ia/creditos-imagenes.md). La portada ofrece variantes con `srcset` para adaptar la descarga al ancho de pantalla.

## Cómo explicarlo en la exposición

> «He elegido verdes suaves, malva y ciruela para que la propuesta de un asistente personal transmita calma y confianza. En la web, el verde menta destaca la portada y los pasos; la ciruela se usa en los textos y el pie; y el malva oscuro destaca los botones. Uso Fraunces en los títulos e Inter en el texto para separar visualmente las ideas principales de la lectura. Las fotografías conectan la propuesta con planificación, concentración y productividad.»

Esta identidad visual está aplicada en las páginas actuales. La legibilidad se debe comprobar también en el uso real, especialmente en móvil y con distintos niveles de contraste.
