// Script to create HQMANAGER and MANAGER users if they do not exist
import prisma from "../utils/prisma";
import { Role } from "@prisma/client";
import { hashPassword } from "./hash";

async function main() {
  const usersToSeed: { username: string; password: string; role: Role }[] = [
    { username: "hqmanager", password: "hqmanager123", role: "HQMANAGER" },
    { username: "manager", password: "manager123", role: "MANAGER" }
  ];

  for (const user of usersToSeed) {
    const exists = await prisma.user.findUnique({ where: { username: user.username } });
    if (!exists) {
      const hashed = await hashPassword(user.password);
      await prisma.user.create({
        data: { username: user.username, password: hashed, role: user.role }
      });
      console.log(`Created user: ${user.username} (${user.role})`);
    } else {
      console.log(`User already exists: ${user.username}`);
    }
  }
  await prisma.$disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
