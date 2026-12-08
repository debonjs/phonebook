const mongoose = require("mongoose");

if (process.argv.length < 3) {
  console.log("give password as argument");
  process.exit(1);
}

const password = process.argv[2];

const url = `mongodb+srv://debon-fso:${password}@fso-cluster.dx83ari.mongodb.net/phonebook?retryWrites=true&w=majority`;

mongoose.set("strictQuery", false);

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Person = mongoose.model("Person", personSchema);

console.log("Conectando...");

mongoose
  .connect(url)
  .then(() => {
    if (process.argv.length === 3) {
      return Person.find({}).then((persons) => {
        console.log("phonebook:");
        persons.forEach((person) => {
          console.log(`${person.name} ${person.number}`);
        });
      });
    }

    const name = process.argv[3];
    const number = process.argv[4];

    if (!name || !number) {
      console.log("Usage: node mongo.js <password> [<name> <number>]");
      return Promise.resolve();
    }

    const person = new Person({ name, number });

    return person.save().then(() => {
      console.log(`added ${name} number ${number} to phonebook`);
    });
  })
  .then(() => {
    return mongoose.connection.close();
  })
  .catch((error) => {
    console.error("Error: ", error.message);
    mongoose.connection.close();
  });
