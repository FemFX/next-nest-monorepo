import { Prisma } from '@prisma/client';
import { idType, t } from 'src/libs/typebox';
import { CounterpartyEntity } from 'src/modules/v2/(counterparties)/counterparties/counterparties.models';

const properties = {
	unitPrice: t.Number({ minimum: 0 }),
	subcontractor: CounterpartyEntity,
	subcontractorId: idType({ description: 'Id субподрядчика' }),
	workId: idType({ description: 'Id работы' }),
};

export const subcontractorOnWorkInclude = {
	subcontractor: true,
} satisfies Prisma.SubcontractorOnWorkInclude;

export type SubcontractorOnWorkEntityProps =
	Prisma.SubcontractorOnWorkGetPayload<{
		include: typeof subcontractorOnWorkInclude;
	}>;

export const SubcontractorOnWorkEntity = t.Object({
	unitPrice: properties.unitPrice,
	subcontractor: properties.subcontractor,
	subcontractorId: properties.subcontractorId,
	workId: properties.workId,
});

export function mapWorkSubcontractor({
	unitPrice,
	...props
}: SubcontractorOnWorkEntityProps) {
	return {
		...props,
		unitPrice: unitPrice.toNumber(),
	};
}

export const CreateSubcontractorOnWorkDto = t.Object({
	unitPrice: t.Optional(properties.unitPrice),
	subcontractorId: properties.subcontractorId,
});

export const UpdateSubcontractorOnWorkDto = t.Partial(
	t.Object({
		unitPrice: properties.unitPrice,
	}),
);
