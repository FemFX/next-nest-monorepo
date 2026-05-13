import { ExtendedPrismaClient } from './prisma';

export type PrismaTransactionalClient = Parameters<
	Parameters<ExtendedPrismaClient['$transaction']>[0]
>[0];
