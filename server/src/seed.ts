// Creates the first super admin. Run once: npx tsx src/seed.ts
import { db } from "./app/db";
import { seedSuperAdmin } from "./app/utils/seed-super-admin";

seedSuperAdmin()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
