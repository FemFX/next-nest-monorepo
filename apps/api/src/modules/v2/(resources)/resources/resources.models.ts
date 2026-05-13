import { Prisma, ResourceType } from '@prisma/client';
import { BaseEntity, OptionsItemDto, idType, t } from 'src/libs/typebox';
import { UnitMeasureEntity } from '../../../v3/unit-measures/unit-measures.models';

const properties = {
	type: t.Reference<ResourceType>('ResourceType', {
		description: 'Тип ресурса',
	}),
	title: t.String({ description: 'Название', minLength: 1, maxLength: 255 }),
	description: t.Nullable(t.String({ maxLength: 5000 })),
	url: t.Nullable(t.String({ maxLength: 5000 })),
	unitPrice: t.Number({ description: 'Стоимость единицы ресурса' }),
	unitMeasure: t.Reference<UnitMeasureEntity>('UnitMeasureEntity'),
	unitMeasureId: idType({ description: 'Id единицы измерения из справочника' }),
	isInteger: t.Boolean({ description: 'Флаг ресурса с целочисленным объемом' }),
	isArchived: t.Boolean({ description: 'Флаг архивирования' }),
	// workQuantities: t.Optional(
	// 	t.Array(
	// 		t.Object({
	// 			volume: t.Number({
	// 				description: 'Объем ресурса из связи с работой',
	// 			}),
	// 			workId: idType(),
	// 		}),
	// 	),
	// ),
};

export const resourceInclude = {
	unitMeasure: true,
	// works:{select:{workId:true,volume:true}}
} satisfies Prisma.ResourceInclude;

export type ResourceEntityProps = Prisma.ResourceGetPayload<{
	include: typeof resourceInclude;
}>;

export const ResourceEntity = t.Composite([
	BaseEntity,
	t.Object({
		type: properties.type,
		title: properties.title,
		description: properties.description,
		url: properties.url,
		unitPrice: properties.unitPrice,
		unitMeasure: properties.unitMeasure,
		unitMeasureId: properties.unitMeasureId,
		isInteger: properties.isInteger,
		isArchived: properties.isArchived,
		// workQuantities:properties.workQuantities
	}),
]);

export function mapResource({ unitPrice, ...props }: ResourceEntityProps) {
	return {
		...props,
		unitPrice: unitPrice.toNumber(),
		// workQuantities: works.map((work) => ({
		// 	volume: work.volume.toNumber(),
		// 	workId: work.workId,
		// })),
	};
}

export const ResourceOptionEntity = t.Composite([
	OptionsItemDto,
	t.Object({
		data: ResourceEntity,
	}),
]);

export function mapResourceOption(data: ResourceEntityProps) {
	return {
		value: data.id.toString(),
		content: data.title,
		data: mapResource(data),
	};
}

export const CreateResourceDto = t.Object({
	type: properties.type,
	title: properties.title,
	description: properties.description,
	url: properties.url,
	unitPrice: properties.unitPrice,
	isInteger: properties.isInteger,
	unitMeasureId: properties.unitMeasureId,
});

export const UpdateResourceDto = t.Partial(
	t.Object({
		type: properties.type,
		title: properties.title,
		description: properties.description,
		url: properties.url,
		unitPrice: properties.unitPrice,
		isInteger: properties.isInteger,
		unitMeasureId: properties.unitMeasureId,
		isArchived: properties.isArchived,
	}),
);
