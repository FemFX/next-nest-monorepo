'use client';

import { useCallback } from 'react';

import { TextAreaEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import { useGetStage, useUpdateStage } from '@manage-easy/sdk/hooks/stages';
import type { StageEntity } from '@manage-easy/sdk/types';

type FormState = StageEntity;

export function StageInnerPage({ stageId }: { stageId: number }) {
	const { data } = useGetStage(stageId);

	const { mutateAsync: updateStage, isPending } = useUpdateStage();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateStage({
				id: stageId,
				data: {
					title: values.title,
					description: values.description,
				},
			});
		},
		[stageId, updateStage],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			entity={data}
			onSave={onSave}
			isLoading={isPending}
			nameMaxWidth={150}
			items={[
				{
					name: 'Название',
					content: data.title,
					form: (
						<TextAreaEditableField<FormState>
							path="title"
							placeholder="Введите название"
						/>
					),
					paths: ['title'],
				},
				{
					name: 'Описание',
					content: data.description,
					form: (
						<TextAreaEditableField<FormState>
							path="description"
							placeholder="Введите описание"
						/>
					),
					paths: ['description'],
				},
				// {
				//   name: 'Активна',
				//   note: 'Флаг, который указывает на то, что активен ли данный этап или более не используется в компании',
				//   content: stage?.isActive ? 'Да' : 'Нет',
				//   form: <SwitchEditableField<FormState> path="isActive" />,
				// },
				// {
				//   name: 'Специфичная работа',
				//   note: 'Флаг, который указывает на то, что данный этап используется редко или в специфичных случаях',
				//   content: stage?.isSpecific ? 'Да' : 'Нет',
				//   form: <SwitchEditableField<FormState> path="isSpecific" />,
				// },
			]}
		/>
	);
}
