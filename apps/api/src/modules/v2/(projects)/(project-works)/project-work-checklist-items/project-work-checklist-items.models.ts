import { BaseEntity, idType, t } from 'src/libs/typebox';

const properties = {
	title: t.String({ minLength: 1, maxLength: 255, description: 'Название' }),
	isChecked: t.Boolean({ description: 'Выполнено?' }),
	workId: idType({
		title: 'Идентификатор работы проекта',
		description: 'Идентификатор работы проекта',
	}),
	order: t.Number({
		description: 'Порядок сортировки',
		minimum: 0,
	}),
};

export const ProjectWorkChecklistItemEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		isChecked: properties.isChecked,
		workId: properties.workId,
		order: properties.order,
	}),
]);

export const CreateProjectWorkChecklistItemDto = t.Object({
	title: properties.title,
	isChecked: t.Optional(properties.isChecked),
});

export const UpdateProjectWorkChecklistItemDto = t.Partial(
	t.Object({
		title: properties.title,
		isChecked: properties.isChecked,
	}),
);
export const ReorderProjectWorkChecklistItemDto = t.Partial(
	t.Object({
		id: idType({ description: 'Id' }),
		order: t.Number({ description: 'Сортировка' }),
	}),
);
