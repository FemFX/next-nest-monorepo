'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	type CreateServiceDto,
	CreateServiceDtoType,
	type ServiceEntity,
} from '@manage-easy/sdk/types';
import { createServiceDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import { useCreateService } from '@manage-easy/sdk/hooks/services';

export function CreateServiceForm({
	onSuccess,
}: {
	onSuccess?: (data: ServiceEntity) => void;
}) {
	const form = useForm<CreateServiceDto>({
		resolver: zodResolver(createServiceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type: CreateServiceDtoType.Iframe,
		},
	});

	const { mutateAsync: createService } = useCreateService({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('services-create-success', 'Сервис успешно создан');
			},
		},
	});
	const onSubmit = (data: CreateServiceDto) => {
		if (data.type === CreateServiceDtoType.Iframe) {
			createService({
				data: {
					...data,
					payload: JSON.stringify({ url: data.payload }),
				},
			});
		} else {
			createService({ data });
		}
	};
	return (
		<FormWrapper form={form} onSubmit={onSubmit}>
			<FormField required label="Название">
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField required label="Ссылка">
				<TextInput
					control={form.control}
					name="payload"
					placeholder="Введите ссылку"
				/>
			</FormField>
			<FormField required label="Секрет">
				<TextInput
					control={form.control}
					name="secret"
					placeholder="Введите секрет"
				/>
			</FormField>
		</FormWrapper>
	);
}
