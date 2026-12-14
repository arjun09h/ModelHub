import {Pool} from "pg";
import {PrismaClient} from "./generated/prisma/client";
import {PrismaPg} from "@prisma/adapter-pg";
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };
const pool = new Pool({
  connectionString: process.env.DIRECT_URL,
});
pool.query(`
  SELECT current_database(), current_schema(), current_user
`)
  .then((result) => {
    console.log("BETTER AUTH DATABASE:", result.rows);
  })
  .catch(console.error);
const adapter = new PrismaPg(pool);
export const prisma = globalForPrisma.prisma ?? new PrismaClient({adapter: adapter});
console.log(
  "PRISMA RUNTIME MODELS:",
  Object.keys((prisma as any)._runtimeDataModel?.models ?? {})
);

console.log("PRISMA DELEGATES:", {
  user: typeof (prisma as any).user,
  session: typeof (prisma as any).session,
  account: typeof (prisma as any).account,
  verification: typeof (prisma as any).verification,
});
if (process.env.NODE_ENV !== "production") {globalForPrisma.prisma = prisma};