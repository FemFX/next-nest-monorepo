'use client';
import { BackButton } from '@/components/ui/back-button';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import {
	EditableDefinitionList,
	SwitchEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetUnitMeasure,
	useUpdateUnitMeasure,
} from '@manage-easy/sdk/hooks/unitMeasures';
import type { UnitMeasureEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';
import { useCallback } from 'react';

export function UnitMeasureInnerPage({ id }: { id: number }) {
	const { data } = useGetUnitMeasure(id);

	const { mutateAsync: updateUnitMeasure, isPending } = useUpdateUnitMeasure();

	const onSave = useCallback(
		async (values: Partial<UnitMeasureEntity>) => {
			await updateUnitMeasure({
				id,
				data: {
					title: values.title,
					alias: values.alias,
					isArchived: values.isArchived,
				},
			});
		},
		[id, updateUnitMeasure],
	);

	return (
		<div className="flex flex-col gap-4">
			<div className="flex w-full items-center gap-4 pt-[12px]">
				<BackButton>
					<Icon data={ArrowLeft} />
				</BackButton>

				<Text variant="subheader-2">{data?.title ?? 'Загрузка...'}</Text>
			</div>
			{data && (
				<EditableDefinitionList
					entity={data}
					onSave={onSave}
					isLoading={isPending}
					items={[
						{
							name: 'Название',
							content: data.title,
							form: (
								<TextInputEditableField<UnitMeasureEntity>
									path="title"
									placeholder="Введите название"
								/>
							),
							paths: ['title'],
						},
						{
							name: 'Краткое название',
							content: data.alias,
							form: (
								<TextInputEditableField<UnitMeasureEntity>
									path="alias"
									placeholder="Введите краткое название"
								/>
							),
							paths: ['alias'],
						},
						{
							name: 'Архивирован?',
							content: data.isArchived,
							form: (
								<SwitchEditableField<UnitMeasureEntity> path="isArchived" />
							),
							paths: ['isArchived'],
						},
						{ name: 'ID', content: data.id },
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
			)}
		</div>
	);
}
