# SGM-PRU · Casos de prueba de interfaz · v1.0

| ID | Caso | Pasos | Resultado esperado |
|---|---|---|---|
| CP-01 | Consultar panel | Abrir `index.html` | Se ven 4 indicadores y las columnas por etapa. |
| CP-02 | Registrar empresa | Empresas → + Nueva empresa → llenar nombre y ciudad → Guardar | La empresa aparece en la tabla. |
| CP-03 | Registrar oportunidad | Nueva oportunidad → llenar campos → Guardar | Se regresa al panel y la tarjeta aparece en su etapa. |
| CP-04 | Oportunidad ganada | Registrar oportunidad con etapa Ganada | La empresa cambia a estatus Cliente. |
| CP-05 | Formulario incompleto | Guardar sin nombre | Aparece el aviso “Error: el formulario no es válido.” |
| CP-06 | Eliminar empresa | Empresas → Borrar | La empresa se elimina. |
