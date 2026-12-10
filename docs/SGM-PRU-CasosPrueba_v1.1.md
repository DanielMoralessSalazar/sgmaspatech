# SGM-PRU · Casos de prueba de interfaz · v1.1

| ID | Caso | Pasos | Resultado esperado |
|---|---|---|---|
| CP-01 | Consultar panel | Abrir `index.html` | Se ven 4 indicadores y las columnas por etapa. |
| CP-02 | Registrar empresa | Empresas → + Nueva empresa → llenar nombre y ciudad → Guardar | La empresa aparece en la tabla. |
| CP-03 | Registrar oportunidad | Nueva oportunidad → llenar campos → Guardar | Se regresa al panel y la tarjeta aparece en su etapa. |
| CP-04 | Oportunidad ganada | Registrar oportunidad con etapa Ganada | La empresa cambia a estatus Cliente. |
| CP-05 | Formulario incompleto | Guardar sin nombre | El campo se marca en rojo con un mensaje que dice qué falta. |
| CP-06 | Monto inválido | Escribir “85 mil” en monto → Guardar | Mensaje: “Escribe solo números, por ejemplo 85000.” |
| CP-07 | Aviso de éxito | Guardar una empresa válida | Aparece el aviso “guardada correctamente”. |
| CP-08 | Confirmar eliminación | Empresas → Eliminar → Cancelar | La empresa no se elimina. |
| CP-09 | Eliminar empresa | Empresas → Eliminar → Sí, eliminar | Se elimina la empresa y sus oportunidades. |
| CP-10 | Buscar empresa | Escribir “pino” en el buscador | Solo aparece Ferretería El Pino. |
| CP-11 | Sección activa | Entrar a Empresas | “Empresas” se resalta en el menú y la ruta dice “Inicio › Empresas”. |
| CP-12 | Ayuda | Dar clic en “?” | Se abre el panel de ayuda de esa pantalla. |
