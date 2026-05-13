import { Type } from '@sinclair/typebox';

export const ReorderProjectDto = Type.Object({
	projectId: Type.Number({
		description: 'Идентификатор проекта',
	}),
	order: Type.Number({
		description: 'Порядковый номер для сортировки',
	}),
});
