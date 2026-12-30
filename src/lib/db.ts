// Prisma client singleton. Safe to import even when no DATABASE_URL is set;
// callers should use try/catch (content layer falls back to defaults).
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({ log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"] });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export const hasDatabase = (): boolean => Boolean(process.env.DATABASE_URL);
