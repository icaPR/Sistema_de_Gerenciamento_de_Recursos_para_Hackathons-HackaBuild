import { config } from "../src/config";

export default {
  orm:{
  schema: "schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node prisma/seed.ts",
  },
  datasource: {
    url: config.db
  },
}};
