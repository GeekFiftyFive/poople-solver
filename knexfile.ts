import type { Knex } from "knex";

const config: Knex.Config = {
  client: "pg",
  connection: {
    host: "localhost",
    port: 5432,
    user: "root",
    password: "root",
    database: "poople-solver",
  },
  migrations: {
    directory: "./migrations",
    extension: "ts",
  },
};

export default config;
