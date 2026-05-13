import { ConfigurationKey, PrismaClient } from '@prisma/client';

export async function seedSettings(prisma: PrismaClient) {
	await prisma.setting.create({
		data: { key: ConfigurationKey.PortalTitle, value: 'Название портала' },
	});
}
