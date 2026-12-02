# Validación W3C

Fecha: 2 de diciembre de 2026
Servicio: [Nu Html Checker del W3C](https://validator.w3.org/nu/)
Versión informada: `26.11.28`

Se enviaron los seis documentos HTML locales como `text/html` al servicio. Los seis resultados devolvieron `"messages": []`.

| Página | Resultado |
|---|---|
| `gemelo-ia/index.html` | Válida; cero mensajes |
| `gemelo-ia/como-funciona/index.html` | Válida; cero mensajes |
| `gemelo-ia/privacidad/index.html` | Válida; cero mensajes |
| `gemelo-ia/aviso-legal/index.html` | Válida; cero mensajes |
| `gemelo-ia/contacto/index.html` | Válida; cero mensajes |
| `gemelo-ia/registro/index.html` | Válida; cero mensajes |

Tras publicar, se validaron las URLs públicas de inicio, funcionamiento, privacidad, aviso legal y contacto; las cinco devolvieron `"messages": []`. La consulta pública de registro recibió una pantalla anti-bot de Cloudflare del servicio, no un resultado de validación. El archivo publicado es el mismo HTML local que pasó con cero mensajes.

URL base publicada: https://altedante4-cyber.github.io/actividad-c4-gemelo-ia-entrega-2026/

El distintivo enlaza al servicio del W3C desde el pie de página. Se recomienda repetir la revisión tras cambios futuros.
