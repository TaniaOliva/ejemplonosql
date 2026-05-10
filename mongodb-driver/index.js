
const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");

async function main() {
 
  await client.connect();
  console.log("Conectado a MongoDB con el driver nativo");

  const db = client.db("tienda");
  const productos = db.collection("productos");

  await productos.deleteMany({});

  const resultado = await productos.insertOne({
    nombre: "Laptop",
    precio: 8500,
    stock: 10,
  });
  console.log("Producto insertado, ID:", resultado.insertedId);

  await productos.insertMany([
    { nombre: "Mouse", precio: 250, stock: 50 },
    { nombre: "Teclado", precio: 450, stock: 30 },
  ]);
  console.log("Dos productos más insertados");

  const todos = await productos.find().toArray();
  console.log("Total de productos:", todos.length);

  const baratos = await productos.find({ precio: { $lt: 100 } }).toArray();
  console.log("Productos menores a $100:");
  baratos.forEach((p) => console.log(" -", p.nombre, "Lps" + p.precio));

  await productos.updateOne(
    { nombre: "Laptop" },
    { $set: { stock: 8 } }
  );
  console.log("Stock de Laptop actualizado a 8");

  await productos.deleteOne({ nombre: "Mouse" });
  console.log("Mouse eliminado");

  const restantes = await productos.countDocuments();
  console.log("Productos restantes:", restantes);
}

main()
  .catch((err) => console.log("Error:", err))
  .finally(() => client.close());
