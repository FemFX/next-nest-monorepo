import { PrismaClient } from '@prisma/client';

export async function seedFinancialAccounts(prisma: PrismaClient) {
	await prisma.financialAccount.createMany({
		data: [
			{
				type: 'Settlement',
				title: 'Расчетный счет',
				initialBalance: 0,
			},
			{
				type: 'Cash',
				title: 'Наличные',
				initialBalance: 0,
			},
		],
	});
}
