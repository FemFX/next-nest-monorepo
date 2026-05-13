import { Divider } from '@gravity-ui/uikit';
import { zodResolver } from '@manage-easy/hook-forms';
import {
	FormField,
	Select,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { PhoneTextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateContact } from '@manage-easy/sdk/hooks/contacts';
import type { ContactEntity, CreateContactDto } from '@manage-easy/sdk/types';
import { createContactDtoSchema } from '@manage-easy/sdk/zod';

import { genderOptions } from '@/app-configuration/mappers/gender';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { contactTypeOptions } from '../mappers/contact-type';

export function CreateContactForm({
	onSuccess,
}: {
	onSuccess?: (data?: ContactEntity) => void;
}) {
	const form = useForm<CreateContactDto>({
		resolver: zodResolver(createContactDtoSchema),
		mode: 'onChange',
		defaultValues: { types: [] },
	});

	const { mutateAsync: createContact } = useCreateContact({
		mutation: {
			onSuccess: async (data) => {
				onSuccess?.(data);
				form.reset();
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createContact({ data })}>
			<FormField label="Тип">
				<Select
					options={contactTypeOptions}
					multiple
					control={form.control}
					name="types"
					placeholder="Выберите тип"
				/>
			</FormField>
			<FormField label="ФИО" required>
				<div className="flex items-center gap-4">
					<TextInput
						control={form.control}
						name="surname"
						placeholder="Введите фамилию"
					/>
					<TextInput
						control={form.control}
						name="name"
						placeholder="Введите имя"
					/>
					<TextInput
						control={form.control}
						name="patronymic"
						placeholder="Введите отчество"
					/>
				</div>
			</FormField>
			<FormField label="Уточнение">
				<TextInput
					control={form.control}
					name="clarification"
					placeholder="Введите уточнение"
				/>
			</FormField>
			<FormField label="Пол">
				<Select
					control={form.control}
					name="gender"
					placeholder="Выберите"
					options={genderOptions}
				/>
			</FormField>
			<FormField label="Телефон">
				<PhoneTextInput control={form.control} name="phone" />
			</FormField>
			<FormField label="Email">
				<TextInput
					control={form.control}
					name="email"
					placeholder="example@yandex.ru"
				/>
			</FormField>
			<Divider />
			<FormField label="Заметки">
				<TextArea
					control={form.control}
					name="notes"
					minRows={3}
					placeholder="Ваши заметки"
				/>
			</FormField>
			{/*<Divider />*/}
			{/*<FormField label="Адрес регистрации">*/}
			{/*	<TextArea*/}
			{/*		control={form.control}*/}
			{/*		name="registrationAddress"*/}
			{/*		placeholder="Россия, г. Москва, ул. Жуки 2, кв. 23"*/}
			{/*	/>*/}
			{/*</FormField>*/}
			{/*<FormField label="Адрес проживания">*/}
			{/*	<TextArea*/}
			{/*		control={form.control}*/}
			{/*		name="address"*/}
			{/*		placeholder="Россия, г. Москва, ул. Жуки 2, кв. 23"*/}
			{/*	/>*/}
			{/*</FormField>*/}
		</FormWrapper>
	);
}
