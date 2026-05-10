
const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/universidad")
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.log("Error al conectar:", err));


const esquemaEstudiante = new mongoose.Schema({
  nombre: { type: String, required: true },
  carrera: String,
  promedio: { type: Number, min: 0, max: 100 },
});

const Estudiante = mongoose.model("Estudiante", esquemaEstudiante);

async function main() {
  
  const estudiante = await Estudiante.create({
    nombre: "Tania Oliva",
    carrera: "Ingeniería en Sistemas",
    promedio: 88,
  });
  console.log("Estudiante creado:", estudiante.nombre);

  const todos = await Estudiante.find();
  console.log("Total de estudiantes:", todos.length);

  const buenos = await Estudiante.find({ promedio: { $gt: 80 } });
  console.log("Estudiantes con promedio > 80:", buenos.length);

  await Estudiante.findByIdAndUpdate(estudiante._id, { promedio: 95 });
  console.log("Promedio actualizado a 95");

  await Estudiante.deleteOne({ _id: estudiante._id });
  console.log("Estudiante eliminado");

  const restantes = await Estudiante.countDocuments();
  console.log("Estudiantes restantes:", restantes);
}

main().finally(() => mongoose.disconnect());
