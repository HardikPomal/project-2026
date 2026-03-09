const dotenv = require("dotenv");
dotenv.config({ path: ".env.local" });

const { PrismaClient } = require("@prisma/client");
const { PrismaLibSql } = require("@prisma/adapter-libsql");
const { createClient } = require("@libsql/client");
const path = require("path");

console.log("DATABASE_URL is:", process.env.DATABASE_URL);

const dbPath = path.resolve(process.cwd(), "dev.db");
const dbUrl = `file:${dbPath}`;

const libsql = createClient({ url: dbUrl });
const adapter = new PrismaLibSql(libsql);
const prisma = new PrismaClient({ adapter });

async function main() {
    try {
        const user = await prisma.user.findFirst();
        console.log("Database connection successful. First user:", user);
    } catch (e) {
        console.error("Database error:", e);
    }
}

main();
