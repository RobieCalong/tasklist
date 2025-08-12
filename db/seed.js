import db from "#db/client";

import { createTask } from "#db/queries/tasks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  const users = ["fullstack", "robc", "jai"];
  const passwords = ["password", "bro", "karekare"];

  for (let i = 0; i < users.length; i++) {
    await createUser(users[i], passwords[i]);
  }

  const tasksArray = [
    "dhfoenaohth nsdoth",
    "hrtoeehrewned dfjh",
    "dfe heohehsond",
    "hdsaoneone",
    "sdhoneorh adfefa",
    "zzzzhadfheofegrrrr",
    "dhfoenhth nsdoefeth",
    "hrtoeehrewffffneddfjh",
    "dfe hedfefefsond",
    "hdsadfsadfeoneone",
  ];
  const doneArray = [true, false];
  const user_idArray = [1, 2, 3];
  for (let i = 1; i <= 30; i++) {
    const randomTaskNumber = Math.floor(Math.random() * 10); //random range 0 - 9
    const randomDoneNumber = Math.floor(Math.random() * 2); //random range 0 or 1
    const randomUserNumber = Math.floor(Math.random() * 3); //random range 0 - 2
    await createTask(
      `Task ${i}: random text - ${tasksArray[randomTaskNumber]}`,
      doneArray[randomDoneNumber],
      user_idArray[randomUserNumber]
    );
  }
}
