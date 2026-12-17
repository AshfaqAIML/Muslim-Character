/**
 * Prisma client singleton.
 *
 * The ONLY module that instantiates PrismaClient. All data access goes
 * through service modules in src/lib (progress-status/00-project-foundation/platform/TECHNICAL_ARCHITECTURE.md §6).
 */
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
