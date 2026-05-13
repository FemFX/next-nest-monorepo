import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import { UserEntity } from '../../../v3/users/users.models';
import { CreateBaseAttachmentDto } from '../../polymorphic/attachments/models';

export const projectReportInclude = {
	owner: true,
	project: { select: { title: true } },
	projectStage: { select: { stage: { select: { title: true } } } },
	projectWork: { select: { work: { select: { title: true } } } },
	// task: {
	// 	include: taskInclude,
	// },
} satisfies Prisma.ProjectReportInclude;

export type ProjectReportEntityProps = Prisma.ProjectReportGetPayload<{
	include: typeof projectReportInclude;
}>;
export const ProjectReportEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
		}),
		description: Type.Optional(
			Type.Union([Type.String({ maxLength: 5000 }), Type.Null()]),
		),
		from: t.Date(),
		to: t.Date(),
		// tripDate: Type.Optional(
		// 	Type.Union([t.Date({ description: 'Дата выезда' }), Type.Null()]),
		// ),
		// task: TaskEntity,
		owner: Nullable(t.Reference<UserEntity>('UserEntity')),
		projectTitle: Type.String(),
		projectId: idType({
			title: 'Идентификатор проекта',
			description: 'Идентификатор проекта',
		}),
		projectStageId: Nullable(
			idType({
				title: 'Идентификатор этапа',
				description: 'Идентификатор этапа',
			}),
		),
		projectWorkId: Nullable(
			idType({
				title: 'Идентификатор работы',
				description: 'Идентификатор работы',
			}),
		),
		projectStageTitle: Nullable(
			Type.String({
				title: 'Название этапа',
				description: 'Название этапа',
			}),
		),
		projectWorkTitle: Nullable(
			Type.String({
				title: 'Название работы',
				description: 'Название работы',
			}),
		),
	}),
]);

export function mapProjectReport({
	// task,
	owner,
	projectStage,
	projectWork,
	...props
}: ProjectReportEntityProps): typeof ProjectReportEntity.static {
	return {
		...props,
		description: props.content,
		projectTitle: props.project.title,
		// task: mapTask(task),
		projectStageTitle: projectStage?.stage.title,
		projectWorkTitle: projectWork?.work.title,
	};
}

export const CreateProjectReportDto = Type.Composite([
	Type.Pick(ProjectReportEntity, ['title', 'to', 'from'] as const),
	Type.Partial(
		Type.Pick(ProjectReportEntity, [
			'projectStageId',
			'projectWorkId',
			'description',
		] as const),
	),
	Type.Object({
		// isMaterialsNeeded: Type.Boolean(),
		attachments: Type.Array(CreateBaseAttachmentDto),
	}),
	// attachments
]);

export const UpdateProjectReportDto = Type.Partial(
	Type.Pick(CreateProjectReportDto, [
		'title',
		'to',
		'from',
		'description',
		'projectStageId',
		'projectWorkId',
	] as const),
);
