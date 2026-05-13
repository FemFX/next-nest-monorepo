import { Prisma } from '@prisma/client';

import { BaseEntity, idType, t } from 'src/libs/typebox';
import { StorageObjectEntity } from '../storage-objects/storage-objects.models';

const properties = {
	title: t.String({
		minLength: 1,
		maxLength: 255,
		description: 'Название',
		example: 'Фото.jpg',
	}),
	description: t.Nullable(t.String({ maxLength: 1000 }), {
		description: 'Описание',
	}),
	fileId: idType({ description: 'Идентификатор файла' }),
	object: StorageObjectEntity,
	objectId: t.String({
		description: 'Id объекта в хранилище, которым является файл',
	}),
	uploadedAt: t.Date({
		format: 'date-time',
		description: 'Дата загрузки файла',
	}),
};

export const fileVersionInclude = {
	object: true,
} satisfies Prisma.FileVersionInclude;

export type FileVersionEntityProps = Prisma.FileVersionGetPayload<{
	include: typeof fileVersionInclude;
}>;

export const FileVersionEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		description: properties.description,
		object: properties.object,
		objectId: properties.objectId,
		fileId: properties.fileId,
		uploadedAt: properties.uploadedAt,
	}),
]);

export function mapFileVersion(
	props: FileVersionEntityProps,
): typeof FileVersionEntity.static {
	return {
		...props,
		uploadedAt: props.object.uploadedAt,
	};
}
