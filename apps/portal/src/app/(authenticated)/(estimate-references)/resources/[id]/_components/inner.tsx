'use client';

import { useCallback } from 'react';

import { NumberInputEditableField } from '@manage-easy/editable-fields';
import { SelectEditableField } from '@manage-easy/editable-fields';
import { SwitchEditableField } from '@manage-easy/editable-fields';
import { TextInputEditableField } from '@manage-easy/editable-fields';
import { TextAreaEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetResource,
	useUpdateResource,
} from '@manage-easy/sdk/hooks/resources';
import type { ResourceEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

import { UnitMeasureEditableField } from '@/app-configuration/editable-fields/unit-measure';
import { ResourceTypeLabel } from '@/app-configuration/labels/resource-type';
import { resourceTypeOptions } from '@/app-configuration/mappers/resource-type';
import { Link } from '@/components/ui/link';
import { routes } from '@/lib/routes';

type FormState = ResourceEntity;

export function ResourceInnerPage({ resourceId }: { resourceId: number }) {
	const { data } = useGetResource(resourceId);

	const { mutateAsync: updateResource, isPending } = useUpdateResource();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateResource({
				id: resourceId,
				data: {
					title: values.title,
					description: values.description,
					unitPrice: values.unitPrice,
					type: values.type,
					url: values.url === '' ? null : values.url,
					isArchived: values.isArchived,
					isInteger: values.isInteger,
					unitMeasureId: values.unitMeasure?.id,
				},
			});
		},
		[resourceId, updateResource],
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
					name: 'Цена, ед',
					content: formatPrice(data.unitPrice),
					form: (
						<NumberInputEditableField<FormState>
							path="unitPrice"
							placeholder="Введите цену"
							allowNegative={false}
							priceFormat
						/>
					),
					paths: ['unitPrice'],
				},
				{
					name: 'Тип',
					content: <ResourceTypeLabel value={data.type} />,
					form: (
						<SelectEditableField<FormState>
							path="type"
							options={resourceTypeOptions}
							placeholder="Выберите тип"
						/>
					),
					paths: ['type'],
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
							path="unitMeasure.id"
							placeholder="Выберите ед. из."
						/>
					),
					paths: ['unitMeasure'],
				},
				{
					name: 'Ссылка',
					content: data.url ? (
						<Link href={data.url} target="_blank">
							{data.url}
						</Link>
					) : undefined,
					form: (
						<TextInputEditableField<FormState>
							path="url"
							hasClear
							placeholder="Ссылка"
						/>
					),
					paths: ['url'],
				},
				{
					name: 'Целое число?',
					content: data.isInteger,
					note: 'Флаг, который указывает на то, является ли данный ресурс целым числом',
					form: <SwitchEditableField<FormState> path="isInteger" />,
					paths: ['isInteger'],
				},
				{
					name: 'Архивировано?',
					content: data.isArchived,
					note: 'Флаг, который указывает на то, что заархивирован ли данный ресурс',
					form: <SwitchEditableField<FormState> path="isArchived" />,
					paths: ['isArchived'],
				},
				{ name: 'ID', content: data.id },
				{ name: 'Создан', content: formatDateDefault(data.createdAt) },
				{
					name: 'Обновлен',
					content: data.updatedAt
						? formatDateDefault(data.updatedAt)
						: undefined,
				},
			]}
		/>
	);
}
