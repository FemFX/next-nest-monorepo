import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import { CreateFileDto } from 'src/modules/v2/(storage)/files/files.models';
import {
	FileEntity,
	fileInclude,
	mapFile,
} from 'src/modules/v2/(storage)/files/files.models';
// import { projectReportInclude } from '../../project-reports/entities';
// import { projectStageInclude } from '../../project-stages/entities/project-stage.entity';
// import { projectWorkInclude } from '../../project-works/entities/project-work.entity';

export const projectMediaInclude = {
	file: { include: fileInclude },
	work: {
		select: {
			factCompletedAt: true,
			factStartedAt: true,
			work: { select: { title: true } },
		},
	},
	stage: {
		select: {
			works: { select: { factCompletedAt: true, factStartedAt: true } },
			stage: { select: { title: true } },
		},
	},
	report: { select: { title: true } },
	// report: { include: projectReportInclude },
	// stage: { include: projectStageInclude },
	// work: { include: projectWorkInclude },
	// stageChecklist: true,
	// workChecklist: true,
} satisfies Prisma.ProjectMediaFileInclude;

export type ProjectMediaEntityProps = Prisma.ProjectMediaFileGetPayload<{
	include: typeof projectMediaInclude;
}>;

export const ProjectMediaEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		file: FileEntity,
		workId: Nullable(idType()),
		stageId: Nullable(idType()),
		reportId: Nullable(idType()),
		workTitle: Type.Optional(Type.String()),
		stageTitle: Type.Optional(Type.String()),
		reportTitle: Type.Optional(Type.String()),
		startedAt: Nullable(
			t.Date({
				format: 'date-time',
				description: 'дата начала',
			}),
		),
		completedAt: Nullable(
			t.Date({
				format: 'date-time',
				description: 'дата завершения',
			}),
		),
	}),
]);

export function mapProjectMedia(
	props: ProjectMediaEntityProps,
): typeof ProjectMediaEntity.static {
	let startedAt = null;
	let completedAt = null;
	if (!props.stageId && !props.workId) {
		startedAt = props.createdAt;
		completedAt = props.createdAt;
	}
	if (props.stageId && !props.workId) {
		if (props.stageId && !props.workId && props.stage?.works?.length) {
			const startedDates = props.stage.works
				.map((e) => e.factStartedAt?.getTime())
				.filter((e) => e !== undefined) as number[];
			const completedDates = props.stage.works
				.map((e) => e.factCompletedAt?.getTime())
				.filter((e) => e !== undefined) as number[];

			startedAt = startedDates.length
				? new Date(Math.min(...startedDates))
				: null;
			completedAt = completedDates.length
				? new Date(Math.max(...completedDates))
				: null;
		}
	}
	if (props.workId) {
		startedAt = props.work?.factStartedAt || null;
		completedAt = props.work?.factCompletedAt || null;
	}
	return {
		file: mapFile(props.file),
		workId: props.workId,
		stageId: props.stageId,
		reportId: props.reportId,
		workTitle: props.work?.work.title,
		stageTitle: props.stage?.stage.title,
		reportTitle: props.report?.title,
		id: props.id,
		createdAt: props.createdAt,
		updatedAt: props.updatedAt,
		startedAt,
		completedAt,
	};
}

export const CreateProjectMediaDto = CreateFileDto;

export const CreateProjectMediaFromFileDto = Type.Object({
	stageId: Nullable(idType()),
	workId: Nullable(idType()),
	reportId: Nullable(idType()),
});
export const CreateManyProjectMediaFromFileDto = Type.Object({
	ids: Type.Array(idType()),
	data: CreateProjectMediaFromFileDto,
});

export const CreateManyProjectMediaDto = Type.Object({
	data: Type.Array(
		Type.Composite([
			CreateProjectMediaDto,
			Type.Object({
				stageId: Type.Optional(idType()),
				workId: Type.Optional(idType()),
				reportId: Type.Optional(idType()),
			}),
		]),
		{
			description: 'Массив файлов',
		},
	),
});
// @IdField({ isOptional: true })
// stageId?: number;
// @IdField({ isOptional: true })
// workId?: number;
// @IdField({ isOptional: true })
// reportId?: number;
// @IdField({ isOptional: true })
// workChecklistId?: number;
// @IdField({ isOptional: true })
// stageChecklistId?: number;

export const UpdateProjectMediaDto = Type.Composite([
	Type.Partial(
		Type.Pick(CreateProjectMediaDto, ['title', 'description'] as const),
	),
	Type.Partial(
		Type.Object({
			workId: idType(),
			stageId: idType(),
			reportId: idType(),
		}),
	),
]);
