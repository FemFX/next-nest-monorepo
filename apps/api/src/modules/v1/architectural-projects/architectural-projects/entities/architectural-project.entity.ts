import {
	ArchitecturalProjectStatus,
	CompanyLegalEntity,
	Priority,
	Prisma,
} from '@prisma/client';
import { Type } from '@sinclair/typebox';
import dayjs from 'dayjs';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';
import {
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';
import {
	FolderEntity,
	folderInclude,
	mapFolder,
} from 'src/modules/v2/(storage)/folders/folders.models';
import { StorageObjectEntity } from 'src/modules/v2/(storage)/storage-objects/storage-objects.models';
import {
	ProjectLabelEntity,
	mapProjectLabel,
} from '../../../../v2/(projects)/project-labels/project-labels.models';

export const architecturalProjectInclude = {
	cover: true,
	folder: { include: folderInclude },
	client: true,
	labels: { select: { label: true } },
	contractScan: { include: fileInclude },
	contractTemplate: { include: fileInclude },
	company: true,
} satisfies Prisma.ArchitecturalProjectInclude;

export type ArchitecturalProjectEntityProps =
	Prisma.ArchitecturalProjectGetPayload<{
		include: typeof architecturalProjectInclude;
	}>;

export const ArchitecturalProjectEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		cover: Nullable(StorageObjectEntity, {
			description: 'Обложка',
		}),
		labels: Type.Array(ProjectLabelEntity),
		coverId: Nullable(Type.String(), {
			description: 'Id обложки',
		}),
		priority: t.Reference<Priority>('Priority', {
			description: 'Приоритет',
			// default: Priority.Normal,
		}),
		status: t.Reference<ArchitecturalProjectStatus>(
			'ArchitecturalProjectStatus',
			{
				description: 'Статус',
				// default: ArchitecturalProjectStatus.Draft,
			},
		),
		title: Type.String({
			description: 'Название проекта',
			example: 'Арми ГБ 250 - Иванов',
			minLength: 1,
			maxLength: 255,
		}),
		description: Nullable(
			Type.String({
				description: 'Описание проекта',
				maxLength: 255,
			}),
		),
		notes: Nullable(
			Type.String({
				description: 'Заметки',
				maxLength: 5000,
			}),
		),
		contractScan: Type.Optional(FileEntity),
		contractTemplate: Type.Optional(FileEntity),
		requirements: Type.String({
			description: 'Требования заказчика',
			maxLength: 5000,
		}),
		specification: Type.String({
			description: 'Итоговые характеристики',
			maxLength: 5000,
		}),
		deadline: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Крайний срок',
			}),
		),
		order: Type.Number({
			description: 'Сортировка',
		}),
		folder: FolderEntity,
		client: Nullable(CounterpartyEntity),
		clientId: Nullable(
			idType({
				title: 'Идентификатор клиента (контрагента)',
				description: 'Идентификатор клиента (контрагента)',
			}),
		),
		contractNumber: Nullable(
			Type.String({
				description: 'Номер контракта',
			}),
		),
		contractSignedDate: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Дата подписания контракта',
			}),
		),
		contractAmount: Type.Number({
			description: 'Сумма контракта',
		}),
		contractDuration: Type.Number({
			description: 'Длительность контракта',
		}),
		contractDeadline: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Крайний срок по договору',
			}),
		),
		isContractSigned: Type.Boolean({ default: false }),
		isArchived: Type.Boolean({
			description: 'Запись архивирована?',
			// default: false,
		}),
		company: Type.Optional(
			t.Reference<CompanyLegalEntity>('CompanyLegalEntity'),
		),
		companyId: Nullable(
			Type.Number({
				description: 'Идентификатор компании',
			}),
		),
	}),
]);

export function mapArchitecturalProject(
	props: ArchitecturalProjectEntityProps,
): typeof ArchitecturalProjectEntity.static {
	return {
		...props,
		contractTemplate: props.contractTemplate
			? mapFile(props.contractTemplate)
			: undefined,
		contractScan: props.contractScan ? mapFile(props.contractScan) : undefined,
		labels: props.labels.map((e) => mapProjectLabel(e.label)),
		folder: mapFolder(props.folder),
		contractAmount: props.contractAmount.toNumber(),
		contractDeadline: props.contractSignedDate
			? dayjs(props.contractSignedDate)
					.add(props.contractDuration, 'day')
					.toDate()
			: undefined,
		company: props.company ?? undefined,
	};
}
