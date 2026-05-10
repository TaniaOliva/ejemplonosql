
const cassandra = require("cassandra-driver");

const client = new cassandra.Client({
  contactPoints: ["127.0.0.1"],
  localDataCenter: "datacenter1",
});

async function main() {
  await client.connect();
  console.log("Conectado a Cassandra");

  await client.execute(`
    CREATE KEYSPACE IF NOT EXISTS escuela
    WITH replication = { 'class': 'SimpleStrategy', 'replication_factor': '1' }
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS escuela.cursos (
      id       uuid PRIMARY KEY,
      nombre   text,
      docente  text,
      creditos int
    )
  `);
  console.log("Tabla creada (o ya existía)");

  const insertQuery = "INSERT INTO escuela.cursos (id, nombre, docente, creditos) VALUES (?, ?, ?, ?)";

  const id1 = cassandra.types.Uuid.random();
  const id2 = cassandra.types.Uuid.random();

  await client.execute(insertQuery, [id1, "Bases de Datos NoSQL", "Ing. Morales", 4], { prepare: true });
  await client.execute(insertQuery, [id2, "Programación Web", "Ing. Ramos", 3], { prepare: true });
  console.log("Dos cursos insertados");

  const resultado = await client.execute("SELECT * FROM escuela.cursos");
  console.log("Cursos en la base de datos:", resultado.rowLength);
  resultado.rows.forEach((row) =>
    console.log(" -", row.nombre, "| Docente:", row.docente, "| Créditos:", row.creditos)
  );

  await client.execute(
    "UPDATE escuela.cursos SET creditos = ? WHERE id = ?",
    [5, id1],
    { prepare: true }
  );
  console.log("Créditos del primer curso actualizados a 5");

  await client.execute(
    "DELETE FROM escuela.cursos WHERE id = ?",
    [id2],
    { prepare: true }
  );
  console.log("Segundo curso eliminado");

  const restantes = await client.execute("SELECT COUNT(*) FROM escuela.cursos");
  console.log("Cursos restantes:", restantes.rows[0]["count"].toString());
}

main()
  .catch((err) => console.log("Error:", err))
  .finally(() => client.shutdown());
