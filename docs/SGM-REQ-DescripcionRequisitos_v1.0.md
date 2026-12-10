# SGM-REQ · Descripción y requisitos del sistema · v1.0

## 1. Propósito

SGMASPATECH ayuda a ASPATECH a dar seguimiento ordenado a sus prospectos y clientes, desde el primer contacto hasta el cierre de la venta.

## 2. Usuarios

| Usuario | Descripción |
|---|---|
| Administrador | Consulta el panel y revisa el avance comercial. |
| Ejecutivo comercial | Registra empresas y oportunidades y les da seguimiento. |
| Desarrollador / soporte | Mantiene el sistema y publica nuevas versiones. |

## 3. Requisitos funcionales

| ID | Requisito |
|---|---|
| RF-01 | El sistema mostrará un panel con indicadores: empresas, oportunidades abiertas, monto en negociación y clientes. |
| RF-02 | El sistema mostrará las oportunidades agrupadas por etapa. |
| RF-03 | El usuario podrá registrar empresas con nombre, ciudad y estatus. |
| RF-04 | El usuario podrá eliminar una empresa y sus oportunidades. |
| RF-05 | El usuario podrá registrar oportunidades con empresa, nombre, etapa, monto estimado (MXN) y fecha estimada de cierre. |
| RF-06 | Al registrar una oportunidad como Ganada, la empresa cambiará a estatus Cliente. |

## 4. Requisitos no funcionales

| ID | Requisito |
|---|---|
| RNF-01 | La interfaz estará en español y usará la misma navegación en todas las pantallas. |
| RNF-02 | El prototipo funcionará en Chrome, Edge y Firefox sin instalar software adicional. |
| RNF-03 | Registrar una empresa u oportunidad no requerirá más de 3 pasos. |

## 5. Restricciones

- Prototipo de interfaz: sin servidor ni base de datos; los datos se guardan en el navegador.
- Los datos mostrados son de ejemplo.
