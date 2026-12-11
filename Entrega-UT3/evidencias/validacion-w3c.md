# Validación W3C

El 11 de diciembre de 2026 validé las seis páginas locales con [Nu Html Checker](https://validator.w3.org/nu/). Todas pasaron sin errores ni avisos.

| Página | Resultado |
|---|---|
| Inicio | Válida |
| Cómo funciona | Válida |
| Privacidad | Válida |
| Aviso legal | Válida |
| Contacto | Válida |
| Registro | Válida |

## Captura

Envié `gemelo-ia/index.html` como `text/html`. La respuesta del validador fue `"messages": []` (versión `26.12.10`).

![Captura de la respuesta del validador W3C](captura-validacion-w3c.png)

También validé las páginas públicas de inicio, funcionamiento, privacidad, aviso legal y contacto; las cinco pasaron. No pude validar la página pública de registro porque Cloudflare mostró una comprobación anti-bot. Su archivo local sí pasó.

- Web: https://altedante4-cyber.github.io/actividad-c4-gemelo-ia-entrega-2026/
- Repositorio: https://github.com/altedante4-cyber/actividad-c4-gemelo-ia-entrega-2026
