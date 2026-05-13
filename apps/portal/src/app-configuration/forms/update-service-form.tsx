'use client';

import { zodResolver } from '@manage-easy/hook-forms';
import { FormField, TextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import {
	type ServiceEntity,
	ServiceEntityType,
	type UpdateServiceDto,
} from '@manage-easy/sdk/types';
import { updateServiceDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { successToast } from '@/lib/toaster';
import { useUpdateService } from '@manage-easy/sdk/hooks/services';

export function UpdateServiceForm({
	onSuccess,
	initial,
}: {
	onSuccess?: (data?: ServiceEntity) => void;
	initial: ServiceEntity;
}) {
	const form = useForm<UpdateServiceDto>({
		resolver: zodResolver(updateServiceDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: initial.title,
			payload: initial.payload,
			secret: initial.secret,
		},
	});

	const { mutateAsync: updateService } = useUpdateService({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
				successToast('services-update-success', 'Сервис успешно обновлен');
			},
		},
	});
	const onSubmit = (data: UpdateServiceDto) => {
		if (initial.type === ServiceEntityType.Iframe) {
			updateService({
				id: initial.id,
				data: {
					...data,
					payload: JSON.stringify({ url: data.payload }),
				},
			});
		} else {
			updateService({ id: initial.id, data });
		}
	};
	return (
		<FormWrapper submitButtonText="Сохранить" form={form} onSubmit={onSubmit}>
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
