// import "dotenv/config";

// import { Umzug, SequelizeStorage } from "umzug";
// import sequelize from "../config/database.js";

// // import sequelize from "../config/database.js";

// import * as createCatalogTables from "./migrations/001-create-catalog-tables.js";

// const queryInterface = sequelize.getQueryInterface();

// const migrator = new Umzug({
//   migrations: [
//     {
//       name: "001-create-catalog-tables",
//       up: async () => {
//         await createCatalogTables.up(queryInterface);
//       },
//       down: async () => {
//         await createCatalogTables.down(queryInterface);
//       },
//     },
//   ],

//   context: queryInterface,

//   storage: new SequelizeStorage({
//     sequelize,
//   }),

//   logger: console,
// });

// const run = async (): Promise<void> => {
//   try {
//     const command = process.argv[2];

//     if (command === "up") {
//       await migrator.up();
//       console.log("Migrations completed.");
//     } else if (command === "down") {
//       await migrator.down();
//       console.log("Migration rollback completed.");
//     } else {
//       throw new Error("Use: npm run db:migrate or npm run db:rollback");
//     }
//   } catch (error) {
//     console.error("Migration failed:", error);
//     process.exitCode = 1;
//   } finally {
//     await sequelize.close();
//   }
// };

// run();


import "dotenv/config";

import { Umzug, SequelizeStorage } from "umzug";
import sequelize from "../config/database.js";

import * as createCatalogTables from "./migrations/001-create-catalog-tables.js";
import * as renameImageUrlToObjectKey from "./migrations/002-rename-image-url-to-object-key.js";

const queryInterface = sequelize.getQueryInterface();

const migrator = new Umzug({
  migrations: [
    {
      name: "001-create-catalog-tables",
      up: async () => {
        await createCatalogTables.up(queryInterface);
      },
      down: async () => {
        await createCatalogTables.down(queryInterface);
      },
    },
    {
      name: "002-rename-image-url-to-object-key",
      up: async () => {
        await renameImageUrlToObjectKey.up({
          context: queryInterface,
        });
      },
      down: async () => {
        await renameImageUrlToObjectKey.down({
          context: queryInterface,
        });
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
      console.log("Migrations completed.");
    } else if (command === "down") {
      await migrator.down();
      console.log("Migration rollback completed.");
    } else {
      throw new Error("Use: npm run db:migrate or npm run db:rollback");
    }
  } catch (error) {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

run();
