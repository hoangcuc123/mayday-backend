import { seedPermissions } from "./permissionSeeder.js";
import { seedRoles } from "./roleSeeder.js";
import { seedRolePermissions } from "./rolePermissionSeeder.js";

const runSeed = async () => {
    await seedPermissions();
    await seedRoles();
    await seedRolePermissions();

    console.log("All seeders done");
    process.exit();
};

runSeed();