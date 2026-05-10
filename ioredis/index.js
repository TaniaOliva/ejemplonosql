
const Redis = require("ioredis");

const redis = new Redis({ host: "127.0.0.1", port: 6379 });

async function main() {
  console.log("Conectado a Redis");

  await redis.set("usuario:nombre", "Tania Oliva");
  const nombre = await redis.get("usuario:nombre");
  console.log("Nombre guardado:", nombre);

  await redis.setex("sesion:abc", 30, "activa");
  const sesion = await redis.get("sesion:abc");
  const tiempoRestante = await redis.ttl("sesion:abc");
  console.log("Sesión:", sesion, "| Expira en:", tiempoRestante, "segundos");

  await redis.hset("producto:1", {
    nombre: "Laptop",
    precio: "8500",
    stock: "10",
  });
  const producto = await redis.hgetall("producto:1");
  console.log("Producto guardado:", producto);

  const precio = await redis.hget("producto:1", "precio");
  console.log("Solo el precio:", precio);

  await redis.del("tareas"); 
  await redis.rpush("tareas", "enviar email", "generar reporte", "actualizar stock");
  const tareas = await redis.lrange("tareas", 0, -1);
  console.log("Tareas pendientes:", tareas);

  const primera = await redis.lpop("tareas");
  console.log("Tarea completada:", primera);

  await redis.del("usuario:nombre", "producto:1");
  console.log("Claves eliminadas");
}

main()
  .catch((err) => console.log("Error:", err))
  .finally(() => redis.quit());
