import { Type } from '@sinclair/typebox';

export const GanttLinkEntity = Type.Object({
	id: Type.String({
		description: 'Идентификатор связи',
	}),
	source: Type.String({
		description: 'Источник связи в формате "work-{id}"',
	}),
	target: Type.String({
		description: 'Цель связи в формате "work-{id}"',
	}),
	type: Type.String({
		description: 'Тип связи, например "finish_to_start" обозначается как "0"',
		// default: '0',
	}),
	editable: Type.Boolean({
		description: 'Указывает, можно ли редактировать связь',
		// default: true,
	}),
});

export function mapGanttLink(props: {
	source: number;
	target: number;
}): typeof GanttLinkEntity.static {
	return {
		id: `link-${props.source}-${props.target}`,
		source: `work-${props.source}`,
		target: `work-${props.target}`,
		type: '0',
		editable: true,
	};
}
