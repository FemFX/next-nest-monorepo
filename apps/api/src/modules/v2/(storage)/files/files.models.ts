import { Prisma } from '@prisma/client';
import { BaseEntity, CreateSortableDto, idType, t } from 'src/libs/typebox';
import { UserEntity } from '../../../v3/users/users.models';
import { StorageObjectEntity } from '../storage-objects/storage-objects.models';
import {
	FileVersionEntity,
	fileVersionInclude,
	mapFileVersion,
} from './file-versions.models';

const properties = {
	order: t.Number({ description: 'Сортировка' }),
	title: t.String({
		minLength: 1,
		maxLength: 255,
		description: 'Название',
		example: 'Фото.jpg',
	}),
	description: t.Nullable(t.String({ maxLength: 1000 }), {
		description: 'Описание',
	}),
	folderId: t.Number({
		description: 'Id папки, в которой хранится файл',
		minimum: 0,
	}),
	object: StorageObjectEntity,
	objectId: t.String({
		description: 'Id объекта в хранилище, которым является файл',
	}),
	relations: t.Object({
		projectReportId: t.Nullable(
			idType({
				description: 'Идентификатор отчета, связанного с файлом',
			}),
		),
		projectStageId: t.Nullable(
			idType({ description: 'Идентификатор этапа, связанного с файлом' }),
		),
		projectWorkId: t.Nullable(
			idType({ description: 'Идентификатор работы, связанного с файлом' }),
		),
		projectArchitecturalDocumentationId: t.Nullable(idType()),
		agreementScanId: t.Nullable(idType()),
		agreementTemplateId: t.Nullable(idType()),
		contractScanId: t.Nullable(idType()),
		contractTemplateId: t.Nullable(idType()),
		architecturalContractScanId: t.Nullable(idType()),
		architecturalContractTemplateId: t.Nullable(idType()),
		projectMediaFileId: t.Nullable(idType()),
	}),
	previousVersions: t.Array(FileVersionEntity, {
		description: 'Список предыдущих версий файла',
	}),
	isSystem: t.Boolean({
		description: 'Флаг, указывающий, является ли файл системным',
	}),
	owner: t.Nullable(t.Reference<UserEntity>('UserEntity')),
	uploadedAt: t.Date({
		format: 'date-time',
		description: 'Дата загрузки файла',
	}),
};

export const fileInclude = {
	object: true,
	//
	projectArchitecturalDocumentation: { select: { id: true } },
	projectMediaFile: {
		select: { id: true, stageId: true, workId: true, reportId: true },
	},
	//
	versions: { include: fileVersionInclude, orderBy: { createdAt: 'desc' } },
	owner: true,
} satisfies Prisma.FileInclude;

export type FileEntityProps = Prisma.FileGetPayload<{
	include: typeof fileInclude;
}>;

export const FileEntity = t.Composite([
	BaseEntity,
	t.Object({
		order: properties.order,
		title: properties.title,
		description: properties.description,
		object: properties.object,
		folderId: properties.folderId,
		relations: properties.relations,
		previousVersions: properties.previousVersions,
		isSystem: properties.isSystem,
		owner: properties.owner,
		uploadedAt: properties.uploadedAt,
	}),
]);

export function mapFile(props: FileEntityProps): typeof FileEntity.static {
	return {
		...props,
		title: props.title.endsWith(props.object.extension)
			? props.title.slice(0, -props.object.extension.length)
			: props.title,
		previousVersions: props.versions.map(mapFileVersion),
		isSystem:
			!!props.projectArchitecturalDocumentation ||
			!!props.agreementScanId ||
			!!props.agreementTemplateId ||
			!!props.contractScanId ||
			!!props.contractTemplateId ||
			!!props.projectMediaFile,
		relations: {
			projectReportId: props.projectMediaFile?.reportId ?? null,
			projectStageId: props.projectMediaFile?.stageId ?? null,
			projectWorkId: props.projectMediaFile?.workId ?? null,
			projectArchitecturalDocumentationId:
				props.projectArchitecturalDocumentation?.id ?? null,
			agreementScanId: props.agreementScanId,
			agreementTemplateId: props.agreementTemplateId,
			contractScanId: props.contractScanId,
			contractTemplateId: props.contractTemplateId,
			architecturalContractScanId: props.architecturalContractScanId,
			architecturalContractTemplateId: props.architecturalContractTemplateId,
			projectMediaFileId: props.projectMediaFile?.id ?? null,
		},
		folderId: props.folderId ?? 0,
		uploadedAt: props.object.uploadedAt,
	};
}

export const CopyFileDto = t.Object({
	title: t.Optional(properties.title),
	description: t.Optional(properties.description),
	destinationId: idType({
		description: 'Id папки, в которую копируется текущий файл',
		minimum: 0,
	}),
});

export const CreateFileDto = t.Composite([
	CreateSortableDto,
	t.Object({
		title: properties.title,
		description: t.Optional(properties.description),
		folderId: t.Optional(properties.folderId),
		objectId: properties.objectId,
		// TODO
		contractScanId: t.Optional(idType({ description: 'Id скана контракта' })),
		agreementScanId: t.Optional(idType({ description: 'Id скана соглашения' })),
		architecturalContractScanId: t.Optional(
			idType({ description: 'Id скана контракта' }),
		),
		architecturalAgreementScanId: t.Optional(
			idType({ description: 'Id скана соглашения' }),
		),
		projectDocumentationId: t.Optional(
			idType({ description: 'Id проектной документацией проекта' }),
		),
	}),
]);

export const CreateManyFilesDto = t.Array(CreateFileDto, {
	description: 'Массив файлов',
});

export const CreateFileVersionDto = t.Object({
	title: properties.title,
	description: t.Optional(properties.description),
	objectId: properties.objectId,
});

export const UpdateFileDto = t.Partial(
	t.Object({
		order: properties.order,
		title: properties.title,
		description: properties.description,
		folderId: properties.folderId,
	}),
);
export const UpdateManyFilesDto = t.Object({
	ids: t.Array(idType()),
	data: UpdateFileDto,
});
export const DeleteManyFilesDto = t.Object({
	ids: t.Array(idType({ description: 'Id файла' })),
});
