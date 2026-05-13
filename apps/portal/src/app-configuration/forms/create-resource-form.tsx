'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import {
	FormField,
	NumberInput,
	Select,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateResource } from '@manage-easy/sdk/hooks/resources';
import {
	type CreateResourceDto,
	type ResourceEntity,
	ResourceType,
} from '@manage-easy/sdk/types';
import { createResourceDtoSchema } from '@manage-easy/sdk/zod';

import { UnitMeasureSelect } from '@/app-configuration/form-controls-hooked/unit-measure';
import { resourceTypeOptions } from '@/app-configuration/mappers/resource-type';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { SegmentedRadioGroup } from '@gravity-ui/uikit';
import { useState } from 'react';

export function CreateResourceForm({
	onSuccess,
}: {
	onSuccess?: (data: ResourceEntity) => void;
}) {
	const [isInteger, setIsInteger] = useState(false);
	const form = useForm<CreateResourceDto>({
		resolver: zodResolver(createResourceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type: ResourceType.Material,
			unitMeasureId: undefined,
			unitPrice: 0,
			title: '',
			url: '',
			description: '',
			isInteger: false,
		},
	});

	const { mutateAsync: createResource } = useCreateResource({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createResource({
					data: {
						...data,
						isInteger,
					},
				})
			}
		>
			<FormField required label="Тип">
				<Select
					control={form.control}
					name="type"
					options={resourceTypeOptions}
					placeholder="Выберите тип"
				/>
			</FormField>
			<FormField required label="Название" className="col-span-2">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание">
				<TextArea
					control={form.control}
					name="description"
					placeholder="Введите описание"
					minRows={3}
				/>
			</FormField>
			<FormField label="Ссылка">
				<TextInput
					control={form.control}
					name="url"
					placeholder="Введите ссылку"
				/>
			</FormField>
			<FormField required label="Цена за единицу">
				<div className="flex items-center">
					<NumberInput
						control={form.control}
						name="unitPrice"
						placeholder="Введите цену"
						priceFormat
						pin="round-brick"
					/>
					<UnitMeasureSelect
						numberValue
						control={form.control}
						name="unitMeasureId"
						placeholder="Выберите"
						pin="brick-round"
					/>
				</div>
			</FormField>
			<FormField
				label="Тип объема"
				labelHelpPopover="Вещественные - любые числа, целые - без дробной части"
			>
				<SegmentedRadioGroup
					size="m"
					name="isInteger"
					onUpdate={(value) => setIsInteger(value === 'true')}
					value={isInteger ? 'true' : 'false'}
					options={[
						{ value: 'false', content: 'Вещественное число' },
						{ value: 'true', content: 'Целое число' },
					]}
				/>
			</FormField>
		</FormWrapper>
	);
}
