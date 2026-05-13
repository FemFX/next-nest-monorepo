import { BaseEntity, idType, t } from 'src/libs/typebox';

const properties = {
	title: t.String({ minLength: 1, maxLength: 255, description: 'Название' }),
	isChecked: t.Boolean({ description: 'Выполнено?' }),
	stageId: idType({
		title: 'Идентификатор этапа проекта',
		description: 'Идентификатор этапа проекта',
	}),
	order: t.Number({
		description: 'Порядок сортировки',
		minimum: 0,
	}),
};

export const ProjectStageChecklistItemEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		isChecked: properties.isChecked,
		stageId: properties.stageId,
		order: properties.order,
	}),
]);

export const CreateProjectStageChecklistItemDto = t.Object({
	title: properties.title,
	isChecked: t.Optional(properties.isChecked),
});

export const UpdateProjectStageChecklistItemDto = t.Partial(
	t.Object({
		title: properties.title,
		isChecked: properties.isChecked,
	}),
);
export const ReorderProjectStageChecklistItemDto = t.Partial(
	t.Object({
		id: idType({ description: 'Id' }),
		order: t.Number({ description: 'Сортировка' }),
	}),
);
