import { Prisma } from '@prisma/client';

export const commonExtensions = Prisma.defineExtension({
	name: 'common',
	model: {
		$allModels: {
			async exists<T>(
				this: T,
				where: Prisma.Args<T, 'findFirst'>['where'],
			): Promise<boolean> {
				const context = Prisma.getExtensionContext(this);
				// biome-ignore lint: reason
				const result = await (context as any).findFirst({ where });
				return result !== null;
			},
		},
	},
});
