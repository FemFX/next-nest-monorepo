'use client';

import { useCallback } from 'react';

import {
	NumberInputEditableField,
	TextAreaEditableField,
} from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import { useGetWork, useUpdateWork } from '@manage-easy/sdk/hooks/works';
import type { WorkEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

import { UnitMeasureEditableField } from '@/app-configuration/editable-fields/unit-measure';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';
import { declineWord } from '@manage-easy/decline-word';

type FormState = WorkEntity;

export function WorkInnerPage({ workId }: { workId: number }) {
	const { data } = useGetWork(workId);

	const { mutateAsync: updateWork, isPending } = useUpdateWork();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateWork({
				id: workId,
				data: {
					title: values.title,
					description: values.description,
					unitMeasureId: values.unitMeasure?.id,
					unitPrice: values.unitPrice,
					duration: values.duration,
				},
			});
		},
		[workId, updateWork],
	);

	if (!data) {
		return null;
	}

	return (
		<EditableDefinitionList
			responsive
			nameMaxWidth={225}
			entity={data}
			onSave={onSave}
			isLoading={isPending}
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
					name: 'Базовая продолжительность',
					content: `${data.duration} ${declineWord(data.duration, {
						base: 'д',
						one: 'ень',
						two: 'ня',
						five: 'ней',
					})}`,
					form: (
						<NumberInputEditableField<FormState>
							path="duration"
							placeholder="Введите продолжительность"
						/>
					),
					paths: ['duration'],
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
				{
					name: 'Цена за единицу',
					content: data.unitPrice ? formatPrice(data.unitPrice) : undefined,
					form: (
						<NumberInputEditableField<FormState>
							priceFormat
							path="unitPrice"
							placeholder="Введите цену"
						/>
					),
					paths: ['unitPrice'],
				},
				{
					name: 'Единица измерения',
					content: (
						<Link href={routes.unitMeasure(data.unitMeasure.id)}>
							{data.unitMeasure.title}
						</Link>
					),
					form: (
						<UnitMeasureEditableField<FormState>
							placeholder="Выберите ед. из."
							path="unitMeasure.id"
						/>
					),
					paths: ['unitMeasure'],
				},
				// {
				//   name: 'Активна',
				//   note: 'Флаг, который указывает на то, что активна ли данная работа или более не используется в компании',
				//   content: work?.isActive ? 'Да' : 'Нет',
				//   form: <SwitchEditableField<FormState> path="isActive" />,
				// },
				// {
				//   name: 'Специфичная работа',
				//   note: 'Флаг, который указывает на то, что данная работа используется редко или в специфичных случаях',
				//   content: work?.isSpecific ? 'Да' : 'Нет',
				//   form: <SwitchEditableField<FormState> path="isSpecific" />,
				// },
				{
					name: 'ID',
					content: data.id,
				},
				{
					name: 'Создана',
					content: formatDateDefault(data.createdAt),
				},
				{
					name: 'Обновлена',
					content: data.updatedAt
						? formatDateDefault(data.updatedAt)
						: undefined,
				},
			]}
		/>
	);
}
