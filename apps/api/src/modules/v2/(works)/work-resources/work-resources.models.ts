import { Prisma } from '@prisma/client';
import { t } from 'src/libs/typebox';
import { idType } from 'src/libs/typebox';
import {
	ResourceEntity,
	mapResource,
	resourceInclude,
} from '../../(resources)/resources/resources.models';

const properties = {
	volume: t.Number({
		description:
			'Объем ресурса, который необходимо заказать в рамках этой работы',
		minimum: 0,
	}),
	volumeFrozen: t.Boolean({
		title:
			'Флаг, который указывает на то, что объем ресурса в рамках этой работы зафиксирован',
	}),
	resource: ResourceEntity,
	resourceId: idType({ description: 'Id ресурса' }),
	workId: idType({ description: 'Id работы' }),
};

export const resourceOnWorkInclude = {
	resource: { include: resourceInclude },
} satisfies Prisma.ResourceOnWorkInclude;

export type ResourceOnWorkEntityProps = Prisma.ResourceOnWorkGetPayload<{
	include: typeof resourceOnWorkInclude;
}>;

export const ResourceOnWorkEntity = t.Object({
	volume: properties.volume,
	volumeFrozen: properties.volumeFrozen,
	resource: properties.resource,
	resourceId: properties.resourceId,
	workId: properties.workId,
});

export function mapResourceOnWork({
	resource,
	volume,
	...props
}: ResourceOnWorkEntityProps) {
	return {
		...props,
		resource: mapResource(resource),
		volume: volume.toNumber(),
	};
}

export const CreateResourceOnWorkDto = t.Object({
	volume: t.Optional(properties.volume),
	volumeFrozen: t.Optional(properties.volumeFrozen),
	resourceId: properties.resourceId,
});

export const UpdateResourceOnWorkDto = t.Partial(
	t.Object({
		volume: t.Optional(properties.volume),
		volumeFrozen: t.Optional(properties.volumeFrozen),
	}),
);
