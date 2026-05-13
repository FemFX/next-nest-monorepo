import { Prisma, PrismaClient } from '@prisma/client';
import {
	CreateFileVersionDto,
	fileInclude,
	mapFile,
} from '../../../modules/v2/(storage)/files/files.models';

const xPrisma = new PrismaClient();

export const filesExtension = Prisma.defineExtension({
	name: 'files',
	query: {
		file: {
			async create({ args, operation, query }) {
				const object = await xPrisma.storageObject.findUniqueOrThrow({
					where: { id: args.data.objectId },
				});
				const title = args.data.title;
				return query({
					...args,
					data: {
						...args.data,
						title: title.endsWith(object.extension)
							? title.slice(0, -object.extension.length)
							: title,
					},
				});
			},
			// async createManyAndReturn({ args, operation, query }) {
			// 	const objectIds = (args.data as Prisma.FileCreateManyInput[]).map(
			// 		({ objectId }) => objectId,
			// 	);
			// 	const objects = await xPrisma.storageObject.findMany({
			// 		where: { id: { in: objectIds } },
			// 	});
			// 	const objectMap = new Map(objects.map((obj) => [obj.id, obj]));
			// 	return query({
			// 		data: (args.data as Prisma.FileCreateManyInput[]).map(
			// 			({ objectId, title, ...file }) => {
			// 				const object = objectMap.get(objectId);

			// 				return {
			// 					...file,
			// 					objectId,
			// 					title: object
			// 						? title.endsWith(object.extension)
			// 							? title.slice(0, -object.extension.length)
			// 							: title
			// 						: title,
			// 				};
			// 			},
			// 		),
			// 	});
			// },
		},
	},
	model: {
		file: {
			createVersion: async (
				id: number,
				data: typeof CreateFileVersionDto.static,
			) => {
				return xPrisma
					.$transaction(async (tx) => {
						const currentFile = await tx.file.findUniqueOrThrow({
							where: { id },
							select: {
								title: true,
								description: true,
								objectId: true,
							},
						});
						return tx.file.update({
							where: { id },
							data: {
								title: data.title,
								description: data.description,
								objectId: data.objectId,
								versions: {
									create: {
										title: currentFile.title,
										description: currentFile.description,
										objectId: currentFile.objectId,
									},
								},
							},
							include: fileInclude,
						});
					})
					.then(mapFile);
			},
		},
	},
});
