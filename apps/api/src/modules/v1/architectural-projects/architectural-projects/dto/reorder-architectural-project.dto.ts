import { Type } from '@sinclair/typebox';
import { idType } from 'src/libs/typebox';

export const ReorderArchitecturalProjectDto = Type.Object({
	projectId: idType({
		title: 'Идентификатор проекта',
		description: 'Идентификатор проекта',
	}),
	order: Type.Number({
		description: 'Сортировка',
	}),
});

export const ReorderArchitecturalProjectsDto = Type.Object({
	data: Type.Array(ReorderArchitecturalProjectDto, {
		description: 'Массив проектов',
	}),
});
