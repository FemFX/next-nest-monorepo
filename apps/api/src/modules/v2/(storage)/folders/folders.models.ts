import { Prisma } from '@prisma/client';
import { baseEntityProperties, idType, t } from 'src/libs/typebox';
import {
	FileEntity,
	FileEntityProps,
	fileInclude,
	mapFile,
} from '../files/files.models';

const properties = {
	id: idType({ readOnly: true, minimum: 0 }),
	title: t.String({ minLength: 1, maxLength: 255, description: 'Название' }),
	description: t.Nullable(
		t.String({ maxLength: 1000, description: 'Описание' }),
	),
	parentId: t.Number({
		minimum: 0,
		description: 'Id родительской папки, в которой находиться текущая папка',
	}),
	isSystem: t.Boolean({ description: 'Флаг системной папки' }),
	allowedFileTypes: t.Array(t.String(), {
		description: 'Разрешенные типы файлов',
	}),
	canCreateFolders: t.Boolean({ description: 'Разрешено создание папок?' }),
	canCreateFiles: t.Boolean({ description: 'Разрешено создание файлов?' }),
};

export const baseFolderInclude = {
	project: { select: { title: true } },
	architecturalProject: { select: { title: true } },
	projectDocuments: { select: { title: true } },
	projectArchitecturalDocuments: { select: { id: true, title: true } },
	projectMediaFiles: { select: { id: true, title: true } },
} satisfies Prisma.FolderInclude;

export type BaseFolderEntityProps = Prisma.FolderGetPayload<{
	include: typeof baseFolderInclude;
}>;

export const BaseFolderEntity = t.Object({
	id: properties.id,
	order: t.Number({ description: 'Сортировка' }),
	title: properties.title,
	description: properties.description,
	parentId: properties.parentId,
	// TODO:
	projectMediaFilesId: t.Nullable(idType()),
	allowedFileTypes: properties.allowedFileTypes,
	canCreateFolders: properties.canCreateFiles,
	canCreateFiles: properties.canCreateFiles,
	isSystem: properties.isSystem,
	createdAt: baseEntityProperties.createdAt,
	updatedAt: baseEntityProperties.updatedAt,
});

export function mapBaseFolder(
	props: BaseFolderEntityProps,
): typeof BaseFolderEntity.static {
	switch (props.systemType) {
		case 'ArchitecturalProjects': {
			props.title = 'Архитектурные проекты';
			props.description = 'Системная папка для всех архитектурных проектов';
			break;
		}
		case 'DocumentTemplates': {
			props.title = 'Шаблоны документов';
			props.description = 'Системная папка для всех шаблонов документов';
			break;
		}
		case 'Projects': {
			props.title = 'Строительные проекты';
			props.description = 'Системная папка для всех строительных проектов';
			break;
		}
	}

	if (props.project) {
		props.title = props.project.title;
		props.description = `Системная папка для проекта ${props.project.title}`;
	}
	if (props.architecturalProject) {
		props.title = props.architecturalProject.title;
		props.description = `Системная папка для архитектурного проекта ${props.architecturalProject.title}`;
	}
	if (props.projectDocuments) {
		props.description = `Системная папка для документов проекта ${props.projectDocuments.title}`;
	}
	if (props.projectArchitecturalDocuments) {
		props.description = `Системная папка для проектной документации проекта ${props.projectArchitecturalDocuments.title}`;
		props.canCreateFiles = false;
		props.canCreateFolders = false;
	}
	if (props.projectMediaFiles) {
		props.title = 'Фото и видео';
		props.description = `Системная папка для медиафайлов проекта ${props.projectMediaFiles.title}`;
		props.canCreateFolders = false;
	}

	return {
		...props,
		projectMediaFilesId: props.projectMediaFiles?.id ?? null,
		isSystem:
			!!props.systemType ||
			!!props.project ||
			!!props.architecturalProject ||
			!!props.projectDocuments ||
			!!props.projectArchitecturalDocuments ||
			!!props.projectMediaFiles,
		parentId: props.parentId ?? 0,
	};
}

export const folderInclude = {
	...baseFolderInclude,
	folders: {
		include: baseFolderInclude,
	},
	files: {
		include: fileInclude,
	},
} satisfies Prisma.FolderInclude;

export type FolderEntityProps = Prisma.FolderGetPayload<{
	include: typeof folderInclude;
}>;

export const FolderEntity = t.Composite([
	BaseFolderEntity,
	t.Object({
		folders: t.Array(BaseFolderEntity, {
			description: 'Папки, находящиеся в этой папке',
		}),
		files: t.Array(FileEntity, {
			description: 'Файлы, находящиеся в этой папке',
		}),
	}),
]);

export function mapFolder(
	props: FolderEntityProps,
): typeof FolderEntity.static {
	return {
		...props,
		...mapBaseFolder(props),
		folders: props.folders.map(mapBaseFolder),
		files: props.files.map(mapFile),
	};
}

export const RecursiveFolderEntity = t.Recursive(
	(Self) =>
		t.Composite([
			BaseFolderEntity,
			t.Object({
				size: t.BigInt({ description: 'Размер папки' }),
				level: t.Number({ description: 'Уровень вложенности папки' }),
				folders: t.Array(Self, {
					description: 'Папки, находящиеся в этой папке',
				}),
				files: t.Array(FileEntity, {
					description: 'Файлы, находящиеся в этой папке',
				}),
			}),
		]),
	{ $id: '#/components/schemas/RecursiveFolderEntity' },
);

export type FolderNode = BaseFolderEntityProps & {
	size: bigint;
	level: number;
	folders: FolderNode[];
	files: FileEntityProps[];
};

export function mapRecursiveFolder(
	props: FolderNode,
): typeof RecursiveFolderEntity.static {
	return {
		size: props.size,
		level: props.level,
		...mapBaseFolder(props),
		folders: props.folders.map(mapRecursiveFolder),
		files: props.files.map(mapFile),
	};
}

export const FolderTreeBreadcrumbsEntity = t.Object({
	title: properties.title,
	folderId: properties.id,
});

export const FolderTreeEntity = t.Intersect(
	[
		RecursiveFolderEntity,
		t.Object({
			breadcrumbs: t.Array(FolderTreeBreadcrumbsEntity, {
				description: 'Навигационная цепочка папок',
			}),
		}),
	],
	{ $id: '#/components/schemas/FolderTreeEntity' },
);

export const CopyFolderDto = t.Object({
	title: t.Optional(properties.title),
	description: t.Optional(properties.description),
	destinationId: t.Number({
		minimum: 0,
		description: 'Идентификатор папки, в которую копируется текущая папка',
	}),
	allowedFileTypes: t.Optional(properties.allowedFileTypes),
	canCreateFolders: t.Optional(properties.canCreateFolders),
	canCreateFiles: t.Optional(properties.canCreateFiles),
});

export const CreateFolderDto = t.Object({
	title: properties.title,
	description: t.Optional(properties.description),
	parentId: t.Optional(properties.parentId),
	allowedFileTypes: t.Optional(properties.allowedFileTypes),
	canCreateFolders: t.Optional(properties.canCreateFolders),
	canCreateFiles: t.Optional(properties.canCreateFiles),
});

export const UpdateFolderDto = t.Partial(
	t.Object({
		title: properties.title,
		description: properties.description,
		parentId: properties.parentId,
		allowedFileTypes: properties.allowedFileTypes,
		canCreateFolders: properties.canCreateFolders,
		canCreateFiles: properties.canCreateFiles,
	}),
);
export const UpdateManyFoldersDto = t.Object({
	ids: t.Array(idType()),
	data: UpdateFolderDto,
});
export const DeleteManyFoldersDto = t.Object({
	ids: t.Array(idType({ description: 'Id папки' })),
});
