

const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function main() {
  console.log("Conectado a Firestore");

  const ref = await db.collection("estudiantes").add({
    nombre: "Tania Oliva",
    carrera: "Ingeniería en Sistemas",
    promedio: 88,
    activo: true,
  });
  console.log("Documento creado con ID:", ref.id);

  await db.collection("estudiantes").doc("estudiante-manual").set({
    nombre: "Luis Flores",
    carrera: "Mercadotecnia",
    promedio: 74,
    activo: true,
  });
  console.log("Documento con ID manual creado");

  const snap = await db.collection("estudiantes").doc(ref.id).get();
  console.log("Datos del primer estudiante:", snap.data());

  const activos = await db.collection("estudiantes")
    .where("activo", "==", true)
    .get();
  console.log("Estudiantes activos:", activos.size);
  activos.forEach((doc) => console.log(" -", doc.data().nombre));

  await db.collection("estudiantes").doc(ref.id).update({ promedio: 95 });
  console.log("Promedio actualizado a 95");

  await db.collection("estudiantes").doc("estudiante-manual").delete();
  console.log("Documento eliminado");

  await db.collection("estudiantes").doc(ref.id).delete();
  console.log("Limpieza completa");
}

main()
  .catch((err) => console.log("Error:", err))
  .finally(() => process.exit());
