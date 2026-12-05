import { readFileSync } from "node:fs";
import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "../prisma/contract.js";

// Klien lokal untuk skrip seed (di luar aplikasi yang di-deploy):
// aplikasinya sendiri menerima klien dari service.load().db.client.
const contractJson = JSON.parse(
  readFileSync(new URL("../prisma/contract.json", import.meta.url), "utf8"),
);

export const prisma = postgres({
  contract: contractFromJson<Contract>(contractJson),
  url: process.env["DATABASE_URL"]!,
});
