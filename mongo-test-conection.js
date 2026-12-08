const mongoose = require("mongoose");

// process.argv contiene los argumentos pasados en la CLI:
// [0] ruta de node, [1] ruta del script, [2] primer argumento del usuario
if (process.argv.length < 3) {
  console.log("give password as argument");
  // Termina el proceso con código de error (1) si no se proporcionó la contraseña
  process.exit(1);
}

// Obtiene la contraseña del usuario de la base de datos desde la línea de comandos
const password = process.argv[2];


// - Opciones: retryWrites=true y w=majority (revisa que no haya espacios extras)
const url = `mongodb+srv://debon-fso:${password}@fso-cluster.dx83ari.mongodb.net/phonebook?retryWrites=true&w=majority`;

// Permite filtros de consulta más flexibles en Mongoose sin advertencias estrictas
mongoose.set("strictQuery", false);

// Define la estructura y los tipos de datos de cada documento de contacto
const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

// Crea el modelo a partir del esquema.
// Nota: la convención en Mongoose es usar el singular ("Person") para que apunte a la colección "persons".
const Person = mongoose.model("Person", personSchema);


console.log("Conectando...");

// Inicia la conexión asíncrona a MongoDB Atlas (retorna una Promise)
mongoose
  .connect(url)
  .then(() => {
    // Se ejecuta cuando la conexión fue exitosa: crea una instancia del modelo
    const person = new Person({
      name: "debon",
      number: "1122334455",
    });

    // Guarda el documento en la base de datos y retorna la Promise de save()
    // para encadenar el siguiente .then()
    return person.save();
  })
  .then(() => {
    // Se ejecuta cuando person.save() se completó correctamente
    console.log("New contact saved!");

    // Cierra la conexión con MongoDB para que el script pueda finalizar
    return mongoose.connection.close();
  })
  .catch((error) => {
    // Captura y muestra cualquier error ocurrido en la conexión o en el guardado
    // (recomendable también llamar a mongoose.connection.close() aquí si quedó abierta)
    console.error("Error: ", error.message);
  });