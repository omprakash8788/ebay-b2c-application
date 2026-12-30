import "dotenv/config";

import { Umzug, SequelizeStorage } from "umzug";

import sequelize from "../config/database.js";
import * as createUserTables from "./migrations/001-create-user-tables.js";

const queryInterface = sequelize.getQueryInterface();

const migrator = new Umzug({
  migrations: [
    {
      name: "001-create-user-tables",

      up: async () => {
        await createUserTables.up(queryInterface);
      },

      down: async () => {
        await createUserTables.down(queryInterface);
      },
    },
  ],

  context: queryInterface,

  storage: new SequelizeStorage({
    sequelize,
  }),

  logger: console,
});

const run = async (): Promise<void> => {
  try {
    const command = process.argv[2];

    if (command === "up") {
      await migrator.up();
      console.log("User migrations completed.");
    } else if (command === "down") {
      await migrator.down();
      console.log("User migration rollback completed.");
    } else {
      throw new Error(
        "Use: npm run db:migrate or npm run db:rollback"
      );
    }
  } catch (error) {
    console.error("User migration failed:", error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

run();