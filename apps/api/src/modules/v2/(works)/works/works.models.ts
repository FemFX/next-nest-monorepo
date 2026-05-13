import { Prisma } from '@prisma/client';
import { BaseEntity, OptionsItemDto, idType } from 'src/libs/typebox';
import { t } from 'src/libs/typebox';
import { UnitMeasureEntity } from '../../../v3/unit-measures/unit-measures.models';
import {
	ResourceOnWorkEntity,
	mapResourceOnWork,
	resourceOnWorkInclude,
} from '../work-resources/work-resources.models';

const properties = {
	title: t.String({ description: 'Название', minLength: 1, maxLength: 255 }),
	description: t.Nullable(t.String({ maxLength: 5000 })),
	duration: t.Number({ description: 'Базовая продолжительность (дни)' }),
	unitPrice: t.Number({ description: 'Цена за единицу' }),
	unitMeasure: t.Reference<UnitMeasureEntity>('UnitMeasureEntity'),
	unitMeasureId: idType({ description: 'Id единицы измерения из справочника' }),
	resources: t.Array(ResourceOnWorkEntity),
	checklistItems: t.Array(t.String()),
	isArchived: t.Boolean({ description: 'Флаг архивирования' }),
};

export const workInclude = {
	unitMeasure: true,
	resources: {
		include: resourceOnWorkInclude,
	},
} satisfies Prisma.WorkInclude;

export type WorkEntityProps = Prisma.WorkGetPayload<{
	include: typeof workInclude;
}>;

export const WorkEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		description: properties.description,
		duration: properties.duration,
		unitPrice: properties.unitPrice,
		unitMeasure: properties.unitMeasure,
		unitMeasureId: properties.unitMeasureId,
		resources: properties.resources,
		checklistItems: properties.checklistItems,
		isArchived: properties.isArchived,
	}),
]);

export function mapWork({ unitPrice, resources, ...props }: WorkEntityProps) {
	return {
		...props,
		unitPrice: unitPrice.toNumber(),
		resources: resources.map(mapResourceOnWork),
	};
}

export const WorkOptionEntity = t.Composite([
	OptionsItemDto,
	t.Object({
		data: WorkEntity,
	}),
]);

export function mapWorkOption(props: WorkEntityProps) {
	return {
		value: props.id.toString(),
		content: props.title,
		data: mapWork(props),
	};
}

export const CreateWorkDto = t.Object({
	title: properties.title,
	description: properties.description,
	duration: properties.duration,
	unitPrice: properties.unitPrice,
	unitMeasureId: properties.unitMeasureId,
});

export const UpdateWorkDto = t.Partial(
	t.Object({
		title: properties.title,
		description: properties.description,
		duration: properties.duration,
		unitPrice: properties.unitPrice,
		unitMeasureId: properties.unitMeasureId,
		checklistItems: properties.checklistItems,
		isArchived: properties.isArchived,
	}),
);
