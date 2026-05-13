import {
	Priority,
	Prisma,
	ProjectStatus,
	ProjectWorkStatus,
	TaskStatus,
} from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';
import { Type } from '@sinclair/typebox';
import dayjs from 'dayjs';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';
import {
	ProjectMemberEntity,
	projectMemberInclude,
} from 'src/modules/v2/(projects)/(project-team)/project-members/project-members.models';
import {
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';
import {
	ProjectLabelEntity,
	mapProjectLabel,
} from '../../../../v2/(projects)/project-labels/project-labels.models';
import { CompanyLegalEntity } from '../../../../v3/legal-entities/legal-entities.models';
import {
	ProjectDocumentationFileEntity,
	mapProjectDocumentationFile,
} from '../../project-documentation-files/models';

export const projectInclude = {
	client: true,
	agreements: {
		where: {
			signedDate: { not: null },
		},
		select: {
			amountChange: true,
			durationChange: true,
		},
	},
	labels: { select: { label: true } },
	members: { include: projectMemberInclude },
	projectArchitecturalDocumentationFiles: {
		include: { file: { include: fileInclude } },
		orderBy: { id: 'asc' },
	},
	contractScan: { include: fileInclude },
	contractTemplate: { include: fileInclude },
	tasks: {
		select: {
			task: {
				select: {
					status: true,
				},
			},
		},
	},
	company: true,
	stages: {
		select: {
			works: {
				select: {
					factCompletedAt: true,
					status: true,
				},
			},
		},
	},
} satisfies Prisma.ProjectInclude;

export type ProjectEntityProps = Prisma.ProjectGetPayload<{
	include: typeof projectInclude;
}>;

export const ProjectEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		coverId: Nullable(
			Type.String({
				description: 'Id обложки',
			}),
		),
		labels: Type.Array(ProjectLabelEntity),
		priority: t.Reference<Priority>('Priority', {
			description: 'Приоритет проекта',
		}),
		status: t.Reference<ProjectStatus>('ProjectStatus', {
			description: 'Статус проекта',
		}),
		deadline: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Крайний срок',
			}),
		),
		title: Type.String({
			description: 'Название проекта',
		}),
		description: Nullable(
			Type.String({
				description: 'Описание проекта',
			}),
		),
		notes: Nullable(
			Type.String({
				description: 'Заметки',
			}),
		),
		order: Type.Number({
			description: 'Сортировка',
		}),
		yMapsUrl: Type.Optional(
			Type.String({
				description: 'Ссылка на Яндекс карты',
			}),
		),
		latitude: Type.Number({
			description: 'Широта',
		}),
		longitude: Type.Number({
			description: 'Долгота',
		}),
		address: Type.String({
			description: 'Адрес',
		}),
		cadastralNumber: Type.String({
			description: 'Кадастровый номер',
		}),
		distanceFromMKAD: Type.Number({
			description: 'Расстояние от МКАД',
		}),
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
		realDeadline: Nullable(
			t.Date({
				format: 'date-time',
				description: 'Крайний срок по договору включая изменения',
			}),
		),
		duration: Type.Number({
			description: 'Итоговая длительность',
		}),
		amount: Type.Number({
			description: 'Итоговая сумма',
		}),
		completedWorksCount: Type.Number({
			description: 'Количество завершенных работ',
		}),
		totalWorksCount: Type.Number({
			description: 'Общее количество работ',
		}),
		worksProgress: Type.Number({
			description: 'Прогресс выполнения работ (в процентах)',
		}),
		completedTasksCount: Type.Number({
			description: 'Количество завершенных задач',
		}),
		totalTasksCount: Type.Number({
			description: 'Общее количество задач',
		}),
		tasksProgress: Type.Number({
			description: 'Прогресс выполнения задач (в процентах)',
		}),
		isArchived: Type.Boolean({
			description: 'Проект архивирован?',
		}),
		projectDocumentationFiles: Type.Array(ProjectDocumentationFileEntity),
		contractScan: Type.Optional(FileEntity),
		contractTemplate: Type.Optional(FileEntity),
		isContractSigned: Type.Boolean(),
		members: Type.Array(ProjectMemberEntity, {
			description: 'Участники проекта',
		}),
		folderId: Type.Number({
			description: 'Идентификатор папки проекта',
		}),
		documentsFolderId: Type.Number({
			description: 'Идентификатор папки документов проекта',
		}),
		mediaFilesFolderId: Type.Number({
			description: 'Идентификатор папки фотографий проекта',
		}),
		architecturalDocumentsFolderId: Type.Number({
			description: 'Идентификатор для проектной документации проекта',
		}),
		client: Type.Optional(CounterpartyEntity),
		company: Type.Optional(
			t.Reference<CompanyLegalEntity>('CompanyLegalEntity'),
		),
	}),
]);

export function mapProject(
	props: ProjectEntityProps,
): typeof ProjectEntity.static {
	const duration =
		props.contractDuration +
		props.agreements.reduce((a, b) => a + b.durationChange, 0);
	const works = props.stages.flatMap((stage) => stage.works);
	const completedWorksCount = works.filter(
		(work) => work.status === ProjectWorkStatus.Completed,
	).length;
	const completedTasksCount = props.tasks.filter(
		(e) => e.task.status === TaskStatus.Completed,
	).length;

	return {
		...props,
		labels: props.labels.map((e) => mapProjectLabel(e.label)),
		client: props.client ?? undefined,
		company: props.company ?? undefined,
		contractAmount: props.contractAmount.toNumber(),
		duration,
		amount: props.contractAmount
			.add(
				props.agreements.reduce(
					(a, b) => a.add(b.amountChange),
					new Decimal(0),
				),
			)
			.toNumber(),
		contractDeadline: props.contractSignedDate
			? dayjs(props.contractSignedDate)
					.add(props.contractDuration, 'day')
					.toDate()
			: undefined,
		realDeadline: props.contractSignedDate
			? dayjs(props.contractSignedDate)
					.add(
						duration +
							props.agreements.reduce((a, b) => a + b.durationChange, 0),
						'day',
					)
					.toDate()
			: undefined,
		completedTasksCount,
		totalTasksCount: props.tasks.length,
		completedWorksCount,
		totalWorksCount: works.length,
		worksProgress:
			works.length === 0 || completedWorksCount === 0
				? 0
				: 100 * (completedWorksCount / works.length),
		yMapsUrl:
			typeof props.latitude !== 'undefined' &&
			typeof props.longitude !== 'undefined'
				? `https://yandex.ru/maps/?text=${props.latitude},${props.longitude}`
				: undefined,
		tasksProgress:
			props.tasks.length === 0 || completedTasksCount === 0
				? 0
				: 100 * (completedTasksCount / props.tasks.length),
		projectDocumentationFiles: props.projectArchitecturalDocumentationFiles.map(
			mapProjectDocumentationFile,
		),
		contractTemplate: props.contractTemplate
			? mapFile(props.contractTemplate)
			: undefined,
		contractScan: props.contractScan ? mapFile(props.contractScan) : undefined,
		members: props.members,
	};
}
