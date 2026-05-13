import { Prisma, PrismaClient, TransactionType } from '@prisma/client';
import {
	ProjectEntity,
	mapProject,
	projectInclude,
} from 'src/modules/v1/projects/projects/entities/project.entity';

const xPrisma = new PrismaClient();

export const projectsExtension = Prisma.defineExtension({
	name: 'projects',
	query: {
		project: {
			async findMany({ args, query }) {
				args.orderBy = args.orderBy || { id: 'desc' };
				return query(args);
			},
			// TODO: delete
			async delete({ args, query }) {
				return xPrisma.$transaction(async (tx) => {
					const project = await tx.project.delete(args);
					await tx.folder.delete({
						where: { id: project.folderId },
					});
					return project;
				});
			},
		},
	},
	model: {
		project: {
			/**
			 * Получение топ-10 проектов по суммам транзакций указанного типа.
			 */
			findTopProjectsByTransactionType: async (view: TransactionType) => {
				const projects = await xPrisma.project.findMany({
					include: {
						contractPlanPayments: {
							include: {
								cashFlows: {
									include: {
										transaction: true,
									},
								},
							},
						},
					},
				});

				// TODO: add other cashFlows
				const projectTransactions = projects.map((project) => {
					const totalAmount = project.contractPlanPayments.reduce(
						(total, stage) => {
							const stageAmount = stage.cashFlows.reduce(
								(transactionTotal, transRelation) => {
									const transaction = transRelation.transaction;
									return transaction.type === view
										? transactionTotal +
												Number.parseFloat(transRelation.amount.toString())
										: transactionTotal;
								},
								0,
							);

							return total + stageAmount;
						},
						0,
					);

					return {
						project: project.title,
						amount: totalAmount,
					};
				});

				return projectTransactions
					.sort((a, b) => b.amount - a.amount)
					.slice(0, 10);
			},
			/**
			 * Получение списка опций проектов
			 */
			findOptions: async () => {
				return xPrisma.project
					.findMany({
						select: { id: true, title: true },
						orderBy: [{ title: 'asc' }],
					})
					.then((projects) =>
						projects.map((project) => ({
							value: project.id.toString(),
							content: project.title,
						})),
					);
			},
			/**
			 * Получение идентификатора папки проекта
			 */
			findFolderId: async (projectId: number) => {
				return xPrisma.project
					.findUniqueOrThrow({
						where: { id: projectId },
						select: { folderId: true },
					})
					.then((project) => project.folderId);
			},
			/**
			 * Изменение порядка проектов
			 */
			reorder: async (data: { projectId: number; order: number }[]) =>
				xPrisma
					.$transaction(
						data.map(({ projectId, order }) =>
							xPrisma.project.update({
								where: { id: projectId },
								data: { order },
								include: projectInclude,
								// TODO: add args
							}),
						),
					)
					.then((projects) => projects.map(mapProject)),
			// TODO: delete, inline
			deleteWithFolder: async (
				id: number,
			): Promise<typeof ProjectEntity.static> => {
				return xPrisma.project
					.delete({
						where: { id },
						include: projectInclude,
					})
					.then(mapProject);
			},
		},
	},
});
