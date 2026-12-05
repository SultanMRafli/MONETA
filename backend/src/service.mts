import { type } from "arktype";
import nodeBuild from "@prisma/composer/node";
import { field, secretString } from "@prisma/composer/arktype";
import { compute } from "@prisma/composer-prisma-cloud";
import { dataContract, postgres } from "@prisma/composer-prisma-cloud/orm";
import type { Contract } from "./prisma/contract.js";
import contractJson from "./prisma/contract.json" with { type: "json" };

export const contract = dataContract<Contract>(contractJson);

export default compute({
  name: "api",
  deps: { db: postgres(contract) },
  input: type({
    jwtSecret: secretString(),
    aiServiceUrl: field(type("string")),
  }),
  build: nodeBuild({
    module: import.meta.url,
    dir: ".",
    entry: "./server.js",
    dependencies: "external",
  }),
});
