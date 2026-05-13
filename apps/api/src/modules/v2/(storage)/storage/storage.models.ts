import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { idType, t } from 'src/libs/typebox';
import { FileEntity } from '../files/files.models';
import {
	BaseFolderEntity,
	FolderTreeBreadcrumbsEntity,
	FolderTreeEntity,
	RecursiveFolderEntity,
} from '../folders/folders.models';
import { StorageObjectEntity } from '../storage-objects/storage-objects.models';

export enum StorageItemType {
	File = 'file',
	Folder = 'folder',
}

export const StorageItemEntity = Type.Object({
	id: Type.Number({ description: 'Идентификатор элемента хранилища' }),
	order: Type.Number({ description: 'Порядок сортировки элемента' }),
	type: t.Reference<StorageItemType>('StorageItemType', {
		description: 'Тип элемента хранилища',
	}),
	title: Type.String({ description: 'Название элемента хранилища' }),
	size: t.BigInt({ description: 'Размер элемента (bigint)' }),
	folderId: Type.Optional(
		Type.Number({
			description: 'Идентификатор папки, в которой хранится элемент',
		}),
	),
	object: Type.Optional(StorageObjectEntity),
	foldersCount: Type.Number({ description: 'Количество вложенных папок' }),
	filesCount: Type.Number({ description: 'Количество вложенных файлов' }),
	itemsCount: Type.Number({
		description: 'Общее количество вложенных элементов',
	}),
	allowedFileTypes: Type.Array(Type.String(), {
		description: 'Список разрешенных типов файлов',
	}),
	canCreateFolders: Type.Boolean({
		description: 'Флаг, указывающий, разрешено ли создание папок',
	}),
	canCreateFiles: Type.Boolean({
		description: 'Флаг, указывающий, разрешено ли создание файлов',
	}),
	isSystem: Type.Boolean({
		description: 'Флаг, указывающий, является ли элемент системным',
	}),
	projectWorkId: Nullable(
		idType({
			description: 'Идентификатор работы, связанного с файлом',
		}),
	),
	projectStageId: Nullable(
		idType({
			description: 'Идентификатор этапа, связанного с файлом',
		}),
	),
	projectReportId: Nullable(
		idType({
			description: 'Идентификатор отчета, связанного с файлом',
		}),
	),
	createdAt: t.Date({
		format: 'date-time',
		description: 'Дата создания элемента',
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления элемента',
	}),
});

export function mapStorageItem(
	props:
		| { file: typeof FileEntity.static }
		| { folder: typeof RecursiveFolderEntity.static },
): typeof StorageItemEntity.static {
	if ('file' in props) {
		return {
			id: props.file.id,
			order: props.file.order,
			type: StorageItemType.File,
			title: props.file.title,
			size: props.file.object.size,
			folderId: props.file.folderId,
			object: props.file.object,
			isSystem: props.file.isSystem,
			allowedFileTypes: [],
			foldersCount: 0,
			filesCount: 0,
			itemsCount: 0,
			canCreateFiles: false,
			canCreateFolders: false,
			projectWorkId: props.file.relations.projectWorkId,
			projectStageId: props.file.relations.projectStageId,
			projectReportId: props.file.relations.projectReportId,
			createdAt: props.file.createdAt,
			updatedAt: props.file.updatedAt,
		};
	}
	return {
		id: props.folder.id,
		order: props.folder.order,
		type: StorageItemType.Folder,
		title: props.folder.title,
		size: props.folder.size,
		folderId: props.folder.parentId,
		foldersCount: props.folder.folders.length,
		filesCount: props.folder.files.length,
		itemsCount: props.folder.folders.length + props.folder.files.length,
		canCreateFiles: props.folder.canCreateFiles,
		canCreateFolders: props.folder.canCreateFolders,
		allowedFileTypes: props.folder.allowedFileTypes,
		isSystem: props.folder.isSystem,
		createdAt: props.folder.createdAt,
		updatedAt: props.folder.updatedAt,
	};
}

export const ReorderStorageItemDto = Type.Object({
	itemId: Type.Number({
		description: 'Id файла или папки',
	}),
	itemType: t.Reference<StorageItemType>('StorageItemType'),
	order: Type.Number(),
});

export const LightStorageItemEntity = Type.Object({
	id: idType({ description: 'Идентификатор элемента хранилища' }),
	order: Type.Number({
		description: 'Порядок сортировки элемента',
	}),
	type: t.Reference<StorageItemType>('StorageItemType', {
		description: 'Тип элемента хранилища',
	}),
	title: Type.String({ description: 'Название элемента хранилища' }),
	size: Type.Optional(t.BigInt({ description: 'Размер элемента (bigint)' })),
	folderId: Type.Optional(
		Type.Number({
			description: 'Идентификатор папки, в которой хранится элемент',
		}),
	),
	object: Type.Optional(StorageObjectEntity),
	allowedFileTypes: Type.Optional(
		Type.Array(Type.String(), {
			description: 'Список разрешенных типов файлов',
		}),
	),
	canCreateFolders: Type.Boolean({
		description: 'Флаг, указывающий, разрешено ли создание папок',
	}),
	canCreateFiles: Type.Boolean({
		description: 'Флаг, указывающий, разрешено ли создание файлов',
	}),
	isSystem: Type.Boolean({
		description: 'Флаг, указывающий, является ли элемент системным',
	}),
	createdAt: t.Date({
		format: 'date-time',
		description: 'Дата создания элемента',
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления элемента',
	}),
});

export function mapLightStorageItem(
	props:
		| { file: typeof FileEntity.static }
		| { folder: typeof BaseFolderEntity.static },
): typeof LightStorageItemEntity.static {
	if ('file' in props) {
		return {
			id: props.file.id,
			order: props.file.order,
			type: StorageItemType.File,
			title: props.file.title,
			size: props.file.object.size,
			folderId: props.file.folderId,
			object: props.file.object,
			isSystem: props.file.isSystem,
			canCreateFiles: false,
			canCreateFolders: false,
			createdAt: props.file.createdAt,
			updatedAt: props.file.updatedAt,
		};
	}
	return {
		id: props.folder.id,
		order: props.folder.order,
		type: StorageItemType.Folder,
		title: props.folder.title,
		size: undefined,
		folderId: props.folder.parentId,
		canCreateFiles: props.folder.canCreateFiles,
		canCreateFolders: props.folder.canCreateFolders,
		allowedFileTypes: props.folder.allowedFileTypes,
		isSystem: props.folder.isSystem,
		createdAt: props.folder.createdAt,
		updatedAt: props.folder.updatedAt,
	};
}

export const StorageItemsEntity = Type.Object({
	size: t.BigInt({
		description: 'Размер папки в байтах',
	}),
	level: Type.Number({
		description: 'Уровень вложенности папки',
	}),
	breadcrumbs: Type.Array(FolderTreeBreadcrumbsEntity, {
		description: 'Навигационная цепочка папок',
	}),
	items: Type.Array(StorageItemEntity),
});

export function mapStorageItems(props: typeof FolderTreeEntity.static) {
	return {
		...props,
		items: [
			...props.folders.map((folder) => mapStorageItem({ folder })),
			...props.files.map((file) => mapStorageItem({ file })),
		],
	};
}
