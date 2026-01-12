// Script to print all usernames and their roles from the database
import prisma from "../utils/prisma";

async function main() {
  const users = await prisma.user.findMany({
    select: { username: true, role: true },
    orderBy: { username: "asc" }
  });
  console.log("Usernames and their roles:");
  users.forEach((u: { username: string; role: string }) => console.log(`${u.username}: ${u.role}`));
  await prisma.$disconnect();
}

main().catch(e => { console.error(e); process.exit(1); });
