# Validación W3C

Fecha: 11 de diciembre de 2026
Servicio: [Nu Html Checker del W3C](https://validator.w3.org/nu/)
Versión informada anteriormente: `26.11.28`

Después de añadir el formulario de contacto, se volvieron a enviar los seis documentos HTML locales como `text/html` al servicio. Los seis resultados devolvieron `"messages": []` (cero errores y cero avisos).

| Página | Resultado |
|---|---|
| `gemelo-ia/index.html` | Válida; cero mensajes |
| `gemelo-ia/como-funciona/index.html` | Válida; cero mensajes |
| `gemelo-ia/privacidad/index.html` | Válida; cero mensajes |
| `gemelo-ia/aviso-legal/index.html` | Válida; cero mensajes |
| `gemelo-ia/contacto/index.html` | Válida; cero mensajes |
| `gemelo-ia/registro/index.html` | Válida; cero mensajes |

En la revisión anterior, las URLs públicas de inicio, funcionamiento, privacidad, aviso legal y contacto devolvieron `"messages": []`. La consulta pública de registro recibió una pantalla anti-bot de Cloudflare del servicio, no un resultado de validación. Se actualizará la comprobación pública después del siguiente despliegue.

URL base publicada: https://altedante4-cyber.github.io/actividad-c4-gemelo-ia-entrega-2026/

El distintivo enlaza al servicio del W3C desde el pie de página. Se recomienda repetir la revisión tras cambios futuros.
