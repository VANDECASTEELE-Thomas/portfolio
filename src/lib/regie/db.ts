import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

function createDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL manquante : copie .env.example en .env.local et renseigne ta chaîne de connexion Neon.",
    );
  }
  return drizzle({ client: neon(url), schema });
}

export type Db = ReturnType<typeof createDb>;

let instance: Db | undefined;

/**
 * Connexion créée à la première utilisation (et non à l'import),
 * pour que `next build` et la CI fonctionnent sans base de données.
 */
export function getDb(): Db {
  instance ??= createDb();
  return instance;
}
