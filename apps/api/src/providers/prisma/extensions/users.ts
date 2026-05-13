import { Prisma, PrismaClient, Role } from '@prisma/client';
import { hashPassword } from 'src/libs/auth/password';

const xPrisma = new PrismaClient();

export const usersExtension = Prisma.defineExtension({
	name: 'users',
	query: {
		user: {
			async $allOperations({ args, query, operation }) {
				if (
					('create' === operation || 'update' === operation) &&
					args.data.password
				) {
					args.data.password = await hashPassword(
						args.data.password.toString(),
					);
				}
				return query(args);
			},
		},
	},
	model: {
		user: {
			/**
			 * Получение списка опций пользователей
			 */
			findOptions: async (options?: {
				// Массив идентификаторов пользователей, которых нужно исключить из результата
				exclude?: number[];
				// Идентификатор проекта, участников которых нужно вернуть в результате
				projectMember?: number;
				// Роль для возвращения пользователей, имеющих данную роль
				role?: Role;
			}) => {
				return xPrisma.user
					.findMany({
						where: {
							role: options?.role,
							projects: options?.projectMember
								? { some: { projectId: options.projectMember } }
								: undefined,
							id:
								options?.exclude && options?.exclude.length > 0
									? { notIn: options.exclude }
									: undefined,
						},
						select: { id: true, displayName: true },
						orderBy: [{ displayName: 'asc' }],
					})
					.then((users) =>
						users.map((user) => ({
							value: user.id.toString(),
							content: user.displayName,
						})),
					);
			},
		},
	},
});
