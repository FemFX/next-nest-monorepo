import { FinancialAccountType, Prisma, PrismaClient } from '@prisma/client';
import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

const xPrisma = new PrismaClient();

export const financialAccountsExtension = Prisma.defineExtension({
	name: 'financial-accounts',
	model: {
		financialAccount: {
			/**
			 * Получение списка опций финансовых счетов
			 */
			findOptions: async ({ types }: { types?: FinancialAccountType[] }) => {
				return xPrisma.financialAccount
					.findMany({
						where: {
							type: (types?.length ?? 0) > 0 ? { in: types } : undefined,
						},
						select: { id: true, title: true },
						orderBy: [{ type: 'desc' }, { title: 'asc' }],
					})
					.then((accounts) =>
						accounts.map((account) => ({
							value: account.id.toString(),
							content: account.title,
						})),
					);
			},
		},
	},
});
