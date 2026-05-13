import { Prisma } from '@prisma/client';
import { idType, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';

const properties = {
	unitPrice: t.Number({ minimum: 0 }),
	url: t.Nullable(t.String()),
	supplier: CounterpartyEntity,
	supplierId: idType({ description: 'Id поставщика' }),
	resourceId: idType({ description: 'Id ресурса' }),
};

export const supplierOnResourceInclude = {
	supplier: true,
} satisfies Prisma.SupplierOnResourceInclude;

export type SupplierOnResourceEntityProps =
	Prisma.SupplierOnResourceGetPayload<{
		include: typeof supplierOnResourceInclude;
	}>;

export const SupplierOnResourceEntity = t.Object({
	unitPrice: properties.unitPrice,
	url: properties.url,
	supplier: properties.supplier,
	supplierId: properties.supplierId,
	resourceId: properties.resourceId,
});

export function mapResourceSupplier({
	unitPrice,
	...props
}: SupplierOnResourceEntityProps) {
	return {
		...props,
		unitPrice: unitPrice.toNumber(),
	};
}

export const CreateSupplierOnResourceDto = t.Object({
	unitPrice: t.Optional(properties.unitPrice),
	url: t.Optional(properties.url),
	supplierId: properties.supplierId,
});

export const UpdateSupplierOnResourceDto = t.Partial(
	t.Object({
		unitPrice: properties.unitPrice,
		url: properties.url,
	}),
);
