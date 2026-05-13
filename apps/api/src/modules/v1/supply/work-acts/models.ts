import { Prisma, WorkActStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	PlanPaymentSchema,
	mapPlanPayment,
	planPaymentInclude,
} from 'src/modules/v3/(finances)/plan-payments/plan-payments.models';
import {
	CreateBaseAttachmentDto,
	attachmentInclude,
} from '../../polymorphic/attachments/models';

import { TypeBox } from '@sinclair/typemap';
import dayjs from 'dayjs';
import { CreatePlanPaymentSchema } from '../../../v3/(finances)/plan-payments/plan-payments.models';
import {
	CreateWorkActItemDto,
	WorkActItemEntity,
	mapWorkActItem,
	workActItemInclude,
} from '../work-act-items/models';

export const workActInclude = {
	project: {
		select: { title: true },
	},
	subcontractor: {
		select: { title: true },
	},
	attachments: {
		include: attachmentInclude,
	},
	items: { include: workActItemInclude },
	planPayments: { include: planPaymentInclude },
} satisfies Prisma.WorkActInclude;

export type WorkActEntityProps = Prisma.WorkActGetPayload<{
	include: typeof workActInclude;
}>;

export const WorkActEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		status: t.Reference<WorkActStatus>('WorkActStatus'),
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
		}),
		comment: Nullable(
			Type.String({
				description: 'Примечание',
				maxLength: 255,
			}),
		),
		date: Nullable(t.Date()),
		items: Type.Array(WorkActItemEntity),
		projectId: idType(),
		projectTitle: Type.String(),
		planPayments: Type.Array(TypeBox(PlanPaymentSchema)),
		subcontractorId: Type.Optional(idType()),
		subcontractorTitle: Type.Optional(Type.String()),
	}),
]);

export function mapWorkAct({
	planPayments,
	items,
	...props
}: WorkActEntityProps): typeof WorkActEntity.static {
	return {
		...props,
		title: `Заказ #${props.id} от ${dayjs(props.createdAt).format('YYYY-MM-DD')}`,

		planPayments: planPayments.map(mapPlanPayment),
		items: items.map(mapWorkActItem),
		subcontractorId: props.subcontractorId ?? undefined,
		projectTitle: props.project.title,
		subcontractorTitle: props.subcontractor?.title,
	};
}

// export const SupplyOrderDeliveriesCountEntity = Type.Object({
// 	month: Type.String(),
// 	count: Type.Number(),
// });
// export const SupplyOrderDeliveryEventsEntity = Type.Object({
// 	date: Type.String(),
// 	title: Type.String(),
// 	id: idType(),
// });

export const CreateWorkActDto = Type.Composite([
	Type.Pick(WorkActEntity, [
		'comment',
		'date',
		'status',
		'projectId',
		'subcontractorId',
	] as const),
	Type.Object({
		// comment: Type.Optional(Type.String()),
		items: Type.Array(CreateWorkActItemDto),
		attachments: Type.Array(CreateBaseAttachmentDto),
		planPayments: Type.Optional(Type.Array(TypeBox(CreatePlanPaymentSchema))),
	}),
]);

export const UpdateWorkActDto = Type.Partial(
	Type.Pick(CreateWorkActDto, [
		'comment',
		'status',
		'date',
		'subcontractorId',
	] as const),
);
