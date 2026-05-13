import { TaskLabel } from '@prisma/client';
import { BaseEntity, idType, t } from 'src/libs/typebox';

const properties = {
	title: t.String({
		description: 'Уникальное название метки',
		minLength: 1,
		maxLength: 255,
		examples: ['Важная задача', 'Срочная задача'],
	}),
	color: t.String({
		description: 'Цвет метки в формате HEX',
		minLength: 4, // Минимальная длина для #RGB и прозрачности
		maxLength: 9, // Максимальная длина для #RRGGBBAA
		pattern: '^#([A-Fa-f0-9]{8}|[A-Fa-f0-9]{6}|[A-Fa-f0-9]{4}|[A-Fa-f0-9]{3})$',
		examples: ['#FF0000', '#00FF00', '#0000FF'],
	}),
	isSystem: t.Boolean({
		description: 'Системная метка?',
		readOnly: true,
	}),
};

export const TaskLabelEntity = t.Composite([
	BaseEntity,
	t.Object({
		title: properties.title,
		color: properties.color,
		isSystem: properties.isSystem,
	}),
]);

export function mapTaskLabel(
	props: TaskLabel & { isSystem?: boolean },
): typeof TaskLabelEntity.static {
	return {
		...props,
		isSystem: typeof props.isSystem === 'undefined' ? false : props.isSystem,
	};
}

export const CreateTaskLabelDto = t.Object({
	title: properties.title,
	color: properties.color,
});

export const ProcessTaskLabelRelationsDto = t.Object({
	labelIDs: t.Array(idType(), { uniqueItems: true }),
});

export const UpdateTaskLabelDto = t.Partial(
	t.Object({
		title: properties.title,
		color: properties.color,
	}),
);
