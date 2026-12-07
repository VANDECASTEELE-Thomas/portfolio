import { getDb } from "../src/lib/regie/db";
import { resetDemo } from "../src/lib/regie/seed";

resetDemo(getDb())
  .then(() => {
    console.log("Données de démo chargées.");
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
