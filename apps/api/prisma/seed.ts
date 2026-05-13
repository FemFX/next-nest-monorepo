import { PrismaClient, Role } from '@prisma/client';
import { hashPassword } from '../src/libs/auth/password';
import { seedEstimateReferences } from './seed-data/estimate-references';
import { seedFinancialAccounts } from './seed-data/financial-accounts';
import { seedFinanceArticles } from './seed-data/financial-articles';
import { seedFolders } from './seed-data/folders';
import { seedProjectLabels } from './seed-data/project-labels';
import { seedSettings } from './seed-data/settings';

const prisma = new PrismaClient();
const mode = process.env.NODE_ENV === 'production' ? 'prod' : 'dev';

async function main() {
	try {
		const admin = await prisma.user.create({
			data: {
				role: Role.Admin,
				displayName: 'Админ',
				email: 'admin@company.ru',
				password: await hashPassword('temptemp1'),
			},
		});

		await seedSettings(prisma);
		await seedFolders(prisma, admin.id);
		await seedFinanceArticles(prisma);
		await seedEstimateReferences(prisma);
		await seedFinancialAccounts(prisma);
		await seedProjectLabels(prisma);
	} catch (e) {
		console.log(e);
	}
}

main()
	.then(async () => {
		await prisma.$disconnect();
	})
	.catch(async () => {
		await prisma.$disconnect();
		process.exit(1);
	});
