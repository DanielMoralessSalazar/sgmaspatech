# SGM-DIS · Diagramas del sistema · v1.0

GitHub dibuja estos diagramas automáticamente (Mermaid).

## Casos de uso

```mermaid
flowchart LR
    U([Ejecutivo comercial])
    A([Administrador])
    U --> C1[Registrar empresa]
    U --> C2[Eliminar empresa]
    U --> C3[Registrar oportunidad]
    U --> C4[Consultar panel]
    A --> C4
```

## Modelo de datos

```mermaid
classDiagram
    class Empresa {
        id
        nombre
        ciudad
        estatus
    }
    class Oportunidad {
        id
        empresaId
        nombre
        etapa
        monto
        fecha
    }
    Empresa "1" --> "0..*" Oportunidad : tiene
```

## Navegación entre pantallas

```mermaid
flowchart LR
    P[Panel] --> E[Empresas]
    P --> O[Nueva oportunidad]
    E --> P
    O -->|Guardar| P
```
