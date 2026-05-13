import { Type } from '@sinclair/typebox';
import { CreateSortableDto, idType } from 'src/libs/typebox';

export const UploadArchitecturalProjectFile = Type.Composite([
	CreateSortableDto,
	Type.Object({
		objectId: idType({
			title: 'Идентификатор файла в S3-хранилище',
			description: 'Идентификатор файла в S3-хранилище',
		}),
		folderId: idType({
			title: 'Идентификатор папки, где хранится файл',
			description: 'Идентификатор папки, где хранится файл',
			// default: 0,
			minimum: 0,
		}),
	}),
]);
