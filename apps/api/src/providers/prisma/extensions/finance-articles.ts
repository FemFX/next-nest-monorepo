import { Prisma, PrismaClient, TransactionType } from '@prisma/client';

const xPrisma = new PrismaClient();

export const financeArticlesExtension = Prisma.defineExtension({
	name: 'finance-articles',
	model: {
		financialArticle: {
			/**
			 * Получение списка опций категорий транзакций
			 */
			findOptions: async (options?: {
				// Тип транзакции
				type?: TransactionType;
			}) => {
				return xPrisma.financialArticle
					.findMany({
						where: { type: options?.type },
						select: { id: true, title: true },
						orderBy: [{ title: 'asc' }],
					})
					.then((financialArticles) =>
						financialArticles.map((article) => ({
							value: article.id.toString(),
							content: article.title,
						})),
					);
			},
		},
	},
});
