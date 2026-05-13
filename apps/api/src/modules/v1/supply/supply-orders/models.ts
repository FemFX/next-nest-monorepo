import { Prisma, SupplyOrderStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { BaseEntity, idType, t } from 'src/libs/typebox';

import { TypeBox } from '@sinclair/typemap';
import {
	CreatePlanPaymentSchema,
	PlanPaymentSchema,
	mapPlanPayment,
	planPaymentInclude,
} from '../../../v3/(finances)/plan-payments/plan-payments.models';
import { attachmentInclude } from '../../polymorphic/attachments/models';
import {
	CreateSupplyOrderItemDto,
	SupplyOrderItemEntity,
	mapSupplyOrderItem,
	supplyOrderItemInclude,
} from '../supply-order-items/models';

export const supplyOrderInclude = {
	project: {
		select: { title: true },
	},
	items: { include: supplyOrderItemInclude },
	supplier: { select: { title: true, id: true } },
	attachments: {
		include: attachmentInclude,
	},
	planPayments: { include: planPaymentInclude },
} satisfies Prisma.SupplyOrderInclude;

export type SupplyOrderEntityProps = Prisma.SupplyOrderGetPayload<{
	include: typeof supplyOrderInclude;
}>;

export const SupplyOrderEntity = Type.Composite([
	BaseEntity,
	Type.Object({
		title: Type.String({
			description: 'Название',
			minLength: 1,
			maxLength: 255,
			readOnly: true,
		}),
		comment: Nullable(
			Type.String({
				description: 'Описание',
				maxLength: 255,
			}),
		),
		status: t.Reference<SupplyOrderStatus>('SupplyOrderStatus'),
		deliveryDate: Nullable(t.Date()),
		productionStartDate: Nullable(t.Date()),
		productionEndDate: Nullable(t.Date()),
		supplierId: Nullable(idType()),
		supplierTitle: Type.Optional(Type.String()),
		projectId: idType(),
		projectTitle: Type.Optional(Type.String()),
		items: Type.Array(SupplyOrderItemEntity),
		planPayments: Type.Array(TypeBox(PlanPaymentSchema)),
	}),
]);

export function mapSupplyOrder({
	planPayments,
	...props
}: SupplyOrderEntityProps): typeof SupplyOrderEntity.static {
	return {
		...props,
		title: props.title,
		planPayments: planPayments.map(mapPlanPayment),
		projectTitle: props.project.title,
		items: props.items.map((item) => mapSupplyOrderItem(item)),
		supplierTitle: props.supplier?.title,
	};
}

export const SupplyOrderDeliveriesCountEntity = Type.Object({
	month: Type.String(),
	count: Type.Number(),
});
export const SupplyOrderDeliveryEventsEntity = Type.Object({
	date: Type.String(),
	title: Type.String(),
	id: idType(),
	projectId: idType(),
	projectTitle: Type.String(),
});

export const CreateSupplyOrderDto = Type.Composite([
	Type.Pick(SupplyOrderEntity, [
		'title',
		'status',
		'productionStartDate',
		'productionEndDate',
		'supplierId',
		'projectId',
		'deliveryDate',
	] as const),
	Type.Object({
		comment: Type.Optional(Type.String()),
		payUntilDate: Nullable(t.Date()),
		deliverUntilDate: Nullable(t.Date()),
		resourceRequests: Type.Array(CreateSupplyOrderItemDto),

		planPayments: Type.Optional(Type.Array(TypeBox(CreatePlanPaymentSchema))),
	}),
]);

export const UpdateSupplyOrderDto = Type.Partial(
	Type.Pick(CreateSupplyOrderDto, [
		'title',
		'status',
		'deliverUntilDate',
		'payUntilDate',
		'productionStartDate',
		'productionEndDate',
		'deliveryDate',
		'comment',
		'supplierId',
	] as const),
);
