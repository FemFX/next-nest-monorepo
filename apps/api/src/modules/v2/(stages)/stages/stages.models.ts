import { Prisma } from '@prisma/client';
import { BaseEntity, t } from 'src/libs/typebox';
import { workInclude } from '../../(works)/works/works.models';
import {
	WorkOnStageEntity,
	mapWorkOnStage,
} from '../stage-works/stage-works.models';

const properties = {
	title: t.String({ description: 'Название', minLength: 1, maxLength: 255 }),
	description: t.Nullable(t.String({ maxLength: 5000 })),
	works: t.Array(WorkOnStageEntity),
	checklistItems: t.Array(t.String()),
	isArchived: t.Boolean({ description: 'Флаг архивирования' }),
};

export const stageInclude = {
	works: { include: { work: { include: workInclude } } },
} satisfies Prisma.StageInclude;

export type StageEntityProps = Prisma.StageGetPayload<{
	include: typeof stageInclude;
}>;

export const StageEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		description: properties.description,
		works: properties.works,
		checklistItems: properties.checklistItems,
		isArchived: properties.isArchived,
	}),
]);

export function mapStage({
	works,
	...props
}: StageEntityProps): typeof StageEntity.static {
	return {
		...props,
		works: works.map(mapWorkOnStage),
	};
}

export const CreateStageDto = t.Object({
	title: properties.title,
	description: properties.description,
});

export const UpdateStageDto = t.Partial(
	t.Object({
		title: properties.title,
		description: properties.description,
		checklistItems: properties.checklistItems,
		isArchived: properties.isArchived,
	}),
);
