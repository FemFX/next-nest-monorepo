import { PrismaClient } from '@prisma/client';

export async function seedProjectLabels(prisma: PrismaClient) {
	await prisma.projectLabel.createMany({
		data: [
			{
				title: 'По рекомендации',
				color: '#B805FF',
			},
			{
				title: 'Ипотека',
				color: '#15AC54',
			},
			{
				title: 'Инженерные системы',
				color: '#0099FF',
			},
		],
	});
}
