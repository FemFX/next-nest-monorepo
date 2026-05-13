import { PrismaClient, SystemFolderType } from '@prisma/client';

export async function seedFolders(prisma: PrismaClient, ownerId: number) {
	await prisma.folder.create({
		data: {
			title: `%system:${SystemFolderType.Projects}%`,
			systemType: SystemFolderType.Projects,
			canCreateFolders: false,
			canCreateFiles: false,
		},
	});
	await prisma.folder.create({
		data: {
			title: `%system:${SystemFolderType.DocumentTemplates}%`,
			systemType: SystemFolderType.DocumentTemplates,
			canCreateFolders: false,
			canCreateFiles: false,
		},
	});
	await prisma.folder.create({
		data: {
			title: `%system:${SystemFolderType.ArchitecturalProjects}%`,
			systemType: SystemFolderType.ArchitecturalProjects,
			canCreateFolders: false,
			canCreateFiles: false,
		},
	});

	await prisma.folder.create({
		data: {
			title: 'Кадровая документация',
			description: 'Документы по кадровым вопросам, включая трудовые договоры',
			ownerId,
			folders: {
				create: [
					{
						title: 'Трудовые договоры',
						description: 'Все трудовые договоры сотрудников компании',
						ownerId,
					},
					{
						title: 'Сертификаты и аттестации',
						description: 'Документы по аттестации и сертификаты сотрудников',
						ownerId,
					},
					{
						title: 'Личные дела сотрудников',
						description:
							'Документы по каждому сотруднику, включая резюме и анкеты',
						ownerId,
					},
				],
			},
		},
	});

	await prisma.folder.create({
		data: {
			title: 'Обучение и развитие сотрудников',
			description:
				'Материалы для обучения, тренингов и повышения квалификации сотрудников',
			ownerId,
			folders: {
				create: [
					{
						title: 'Программы обучения',
						description:
							'Документы по внутренним и внешним обучающим программам',
						ownerId,
					},
					{
						title: 'Материалы тренингов',
						description: 'Презентации, записи и другие материалы для тренингов',
						ownerId,
					},
					{
						title: 'Отчеты по обучению',
						description:
							'Отчеты и аналитика по результатам обучения сотрудников',
						ownerId,
					},
				],
			},
		},
	});
}
