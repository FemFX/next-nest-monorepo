import { Prisma } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const supplyOrderItemInclude = {
	projectResource: { select: { resource: { select: { title: true } } } },
} satisfies Prisma.SupplyOrderItemInclude;

export type SupplyOrderItemEntityProps = Prisma.SupplyOrderItemGetPayload<{
	include: typeof supplyOrderItemInclude;
}>;

export const SupplyOrderItemEntity = Type.Object({
	id: idType(),
	volume: Type.Number({
		description: 'Объем ресурса',
		minimum: 0,
		max: 1_000_000_000,
	}),
	unitPrice: Type.Number({
		description: 'Цена за ед',
		minimum: 0,
		max: 1_000_000_000,
	}),
	comment: t.Nullable(Type.String()),
	supplyOrderId: idType(),
	title: Type.String(),
});

export function mapSupplyOrderItem(
	props: SupplyOrderItemEntityProps,
): typeof SupplyOrderItemEntity.static {
	return {
		id: props.id,
		volume: props.volume.toNumber(),
		unitPrice: props.unitPrice.toNumber(),
		comment: props.comment,
		supplyOrderId: props.supplyOrderId,
		title: props.projectResource.resource.title,
	};
}

export const CreateSupplyOrderItemDto = Type.Composite([
	Type.Pick(SupplyOrderItemEntity, ['volume', 'unitPrice'] as const),
	Type.Object({
		comment: Type.Optional(Type.String()),
		projectResourceId: idType(),
	}),
]);

export const UpdateSupplyOrderItemDto = Type.Composite([
	Type.Partial(
		Type.Pick(CreateSupplyOrderItemDto, ['volume', 'comment'] as const),
	),
]);
