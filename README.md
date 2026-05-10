# Ejemplos NoSQL con Node.js

Ejemplos de conexión y operaciones CRUD con bases de datos no relacionales usando Node.js.

## Paquetes utilizados

| Carpeta | Paquete | Base de datos |
|---|---|---|
| `01-mongoose` | mongoose | MongoDB |
| `02-mongodb-driver` | mongodb | MongoDB |
| `03-ioredis` | ioredis | Redis |
| `04-firebase-admin` | firebase-admin | Cloud Firestore |
| `05-cassandra-driver` | cassandra-driver | Apache Cassandra |

## Requisitos

- Node.js 18 o superior
- npm

## Uso

Entrar a cada carpeta e instalar dependencias:

```bash
cd 01-mongoose
npm install
node index.js
```

> Cada carpeta tiene su propio `package.json` y sus instrucciones de configuración en los comentarios del archivo `index.js`.
