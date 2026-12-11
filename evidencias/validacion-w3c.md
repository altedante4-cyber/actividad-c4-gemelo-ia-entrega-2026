# Validación W3C

Fecha: 11 de diciembre de 2026
Servicio: [Nu Html Checker del W3C](https://validator.w3.org/nu/)

Después de añadir el formulario de contacto, se volvieron a enviar los seis documentos HTML locales como `text/html` al servicio. Los seis resultados devolvieron `"messages": []` (cero errores y cero avisos).

| Página | Resultado |
|---|---|
| `gemelo-ia/index.html` | Válida; cero mensajes |
| `gemelo-ia/como-funciona/index.html` | Válida; cero mensajes |
| `gemelo-ia/privacidad/index.html` | Válida; cero mensajes |
| `gemelo-ia/aviso-legal/index.html` | Válida; cero mensajes |
| `gemelo-ia/contacto/index.html` | Válida; cero mensajes |
| `gemelo-ia/registro/index.html` | Válida; cero mensajes |

## Captura del resultado

La captura muestra la respuesta JSON real del Nu HTML Checker al enviar `gemelo-ia/index.html` como `text/html`. `"messages": []` indica cero errores y cero avisos. Versión del servicio: `26.12.10`.

![Captura de la respuesta satisfactoria del validador W3C](captura-validacion-w3c.png)

Después del despliegue, las URLs públicas de inicio, funcionamiento, privacidad, aviso legal y contacto devolvieron `"messages": []` (cero errores y cero avisos). La consulta pública de registro recibió una pantalla anti-bot de Cloudflare, así que no produjo un resultado de validación; su archivo local sí pasó con cero mensajes.

URL base publicada: https://altedante4-cyber.github.io/actividad-c4-gemelo-ia-entrega-2026/

El distintivo enlaza al servicio del W3C desde el pie de página. Se recomienda repetir la revisión tras cambios futuros.
