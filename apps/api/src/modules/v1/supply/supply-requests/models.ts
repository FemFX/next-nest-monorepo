import { Prisma, Role, SupplyRequestStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';
import {
	ProjectMemberEntity,
	projectMemberInclude,
} from 'src/modules/v2/(projects)/(project-team)/project-members/project-members.models';
import { CreateBaseAttachmentDto } from '../../polymorphic/attachments/models';

export const supplyRequestInclude = {
	project: {
		select: {
			title: true,
			client: true,
			members: {
				include: projectMemberInclude,
			},
		},
	},
	owner: true,
} satisfies Prisma.SupplyRequestInclude;

export type SupplyRequestEntityProps = Prisma.SupplyRequestGetPayload<{
	include: typeof supplyRequestInclude;
}>;

export const SupplyRequestEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		content: Type.String({
			description: 'Описание',
			minLength: 1,
			maxLength: 255,
		}),
		client: Type.Optional(CounterpartyEntity),
		foreman: Type.Optional(ProjectMemberEntity),
		status: t.Reference<SupplyRequestStatus>('SupplyRequestStatus'),
		deadline: Nullable(t.Date()),
		deliveryDate: Nullable(t.Date()),
		acceptedAt: Nullable(t.Date()),
		projectId: idType(),
		projectTitle: Type.String(),
	}),
]);

export function mapSupplyRequest({
	project,
	...props
}: SupplyRequestEntityProps): typeof SupplyRequestEntity.static {
	const foreman = project.members.find(
		(member) => member.user.role === Role.Foreman,
	);
	return {
		...props,
		projectTitle: project.title,
		client: project.client ?? undefined,
		foreman,
	};
}

export const CreateSupplyRequestDto = Type.Composite([
	Type.Pick(SupplyRequestEntity, [
		'content',
		'status',
		'acceptedAt',
		'deliveryDate',
		'deadline',
		'projectId',
	] as const),
	Type.Object({
		attachments: Type.Array(CreateBaseAttachmentDto),
	}),
]);

export const UpdateSupplyRequestDto = Type.Partial(
	Type.Pick(CreateSupplyRequestDto, [
		'content',
		'status',
		'acceptedAt',
		'deliveryDate',
		'deadline',
	] as const),
);
