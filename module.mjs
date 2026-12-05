// @ts-check
import { appRoot } from "@prisma/composer";
import { variable } from "@prisma/composer-prisma-cloud";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import monetaContractJson from "./backend/src/prisma/contract.json" with { type: "json" };
import monetaService from "./backend/dist/service.mjs";

export default appRoot("moneta", ({ provision }) => {
  const database = provision(
    postgres({
      name: "database",
      contract: dataContract(monetaContractJson),
      config: "./backend/prisma.config.ts",
    }),
  );

  const jwtSecret = provision(variable.secret({ name: "JWT_SECRET" })); // Signs the API's JWT auth tokens.

  provision(monetaService, {
    deps: { db: database },
    input: { jwtSecret },
  });
});
