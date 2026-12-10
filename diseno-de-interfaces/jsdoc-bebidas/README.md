# jsdoc-bebidas

Práctica de JSDoc de Desarrollo de Interfaces. Es un módulo en JavaScript que hace lo mismo que mi API REST de bebidas (Práctica 2.1), pero en memoria, sin servidor ni base de datos.

- `bebidas.js`: el módulo. Empieza con `// @ts-check`, define el tipo `Bebida` con `@typedef` y documenta cada función con `@param`, `@returns`, `@throws` y `@example`.
- `docs/`: la documentación que genera JSDoc a partir de esos comentarios.

| Función | Equivale en la API a |
|---|---|
| `listarBebidas()` | GET /drinks |
| `obtenerBebida(id)` | GET /drinks/id |
| `anadirBebida(bebida)` | POST /drinks |
| `borrarBebida(id)` | DELETE /drinks/id |

## Generar la documentación

Desde esta carpeta:

```bash
npx jsdoc bebidas.js -d docs
```

Crea (o vuelve a crear) la carpeta `docs/`. Si cambio los comentarios, lanzo el mismo comando otra vez.

## Ver la documentación

[jmalarcontech.github.io/diseno-de-interfaces/jsdoc-bebidas/docs/](https://jmalarcontech.github.io/diseno-de-interfaces/jsdoc-bebidas/docs/index.html)
