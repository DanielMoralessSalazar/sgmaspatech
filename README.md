# SGMASPATECH · Prototipo de interfaz

Prototipo web del CRM **SGMASPATECH** para ASPATECH (Hermosillo, Sonora). Sirve para dar seguimiento a empresas prospecto y clientes, y a sus oportunidades de venta por etapa.

Es un prototipo de interfaz: no usa servidor ni base de datos. Los datos de ejemplo se guardan en el navegador (localStorage).

## Cómo abrirlo

1. Descarga o clona el repositorio.
2. Abre `index.html` con doble clic (Chrome, Edge o Firefox).

Para volver a los datos de ejemplo, borra los datos del sitio en el navegador.

## Pantallas

| Pantalla | Qué permite |
|---|---|
| Panel de seguimiento | Indicadores y tablero de oportunidades por etapa |
| Empresas | Listado, alta y eliminación de empresas |
| Nueva oportunidad | Registrar un trato con etapa y monto estimado |

## Estructura

```
index.html        Pantallas del prototipo
css/styles.css    Estilos
js/app.js         Lógica de la interfaz
docs/             Objetos de configuración (requisitos, diseño, pruebas, manual)
```

## Control de versiones

- `main` solo recibe cambios revisados mediante pull request.
- Ramas de trabajo: `feature/<descripcion>`.
- Commits: `tipo(alcance): descripción (#issue)` con tipos `feat`, `fix` y `docs`.
- Versiones con etiquetas: `v1.0`, `v1.1`…

## Versiones

- **v1.0** — Prototipo inicial: panel, empresas y nueva oportunidad.
- **v1.1** — Mejoras de interfaz a partir de la evaluación del cliente:
  - Mensajes de error junto a cada campo y avisos de confirmación al guardar (#1).
  - Diálogo de confirmación antes de eliminar una empresa (#1).
  - Menú lateral con sección activa, ruta de navegación, buscador y filtros (#2).
  - Botón de ayuda “?” en cada pantalla, textos guía y manual de usuario v1.1 (#2).
