import { Disclosure, Divider, Text } from '@gravity-ui/uikit';
import { zodResolver } from '@manage-easy/hook-forms';
import {
	FormField,
	PatternTextInput,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { PhoneTextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateCompanyLegalEntity } from '@manage-easy/sdk/hooks/legalEntities';
import type {
	CompanyLegalEntity,
	CreateCompanyLegalEntityDto,
} from '@manage-easy/sdk/types';
import { createCompanyLegalEntityDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

export function CreateCompanyForm({
	onSuccess,
}: { onSuccess?: (data?: CompanyLegalEntity) => void }) {
	const form = useForm<CreateCompanyLegalEntityDto>({
		resolver: zodResolver(createCompanyLegalEntityDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			fullName: '',
			shortName: '',
			inn: '',
		},
	});

	const { mutateAsync: createCompany } = useCreateCompanyLegalEntity({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	return (
		<FormWrapper form={form} onSubmit={(data) => createCompany({ data })}>
			<FormField label="Внутреннее название" required>
				<TextInput
					control={form.control}
					name="title"
					placeholder="Введите название"
				/>
			</FormField>
			<FormField label="Описание" className="md:col-span-3">
				<TextArea
					control={form.control}
					name="description"
					minRows={3}
					placeholder="Введите описание"
				/>
			</FormField>
			<FormField label="Полное название" required>
				<TextInput
					control={form.control}
					name="fullName"
					placeholder="Общество с ограниченной ответственностью «Компания»"
				/>
			</FormField>
			<FormField label="Краткое название" required>
				<TextInput
					control={form.control}
					name="shortName"
					placeholder="ООО «Компания»"
				/>
			</FormField>
			<FormField label="ИНН" required>
				<PatternTextInput
					format="############"
					control={form.control}
					name="inn"
					placeholder="Введите ИНН"
				/>
			</FormField>
			<FormField label="КПП">
				<PatternTextInput
					format="#########"
					control={form.control}
					name="kpp"
					placeholder="Введите КПП"
				/>
			</FormField>
			{/*<FormField label="ОГРН" required>*/}
			{/*	<TextInput control={form.control} name="ogrn" />*/}
			{/*</FormField>*/}
			{/*<FormField label="ОКПО" required>*/}
			{/*	<TextInput control={form.control} name="okpo" />*/}
			{/*</FormField>*/}
			<Divider />
			<Disclosure
				summary={<Text variant="subheader-2">Контактная информация</Text>}
			>
				<div className="flex flex-col gap-4 pt-4">
					<FormField label="Email">
						<TextInput
							control={form.control}
							name="email"
							placeholder="Email"
						/>
					</FormField>
					<FormField label="Телефон">
						<PhoneTextInput control={form.control} name="phone" />
					</FormField>
					<FormField label="Веб-сайт">
						<TextInput
							control={form.control}
							name="website"
							placeholder="Веб-сайт"
						/>
					</FormField>
				</div>
			</Disclosure>
			<Divider />
			<Disclosure summary={<Text variant="subheader-2">Адреса</Text>}>
				<div className="flex flex-col gap-4 pt-4">
					<FormField label="Юридический адрес">
						<TextInput
							control={form.control}
							name="legalAddress"
							placeholder="Юридический адрес"
						/>
					</FormField>
					<FormField label="Почтовый адрес">
						<TextInput
							control={form.control}
							name="postalAddress"
							placeholder="Почтовый адрес"
						/>
					</FormField>
					<FormField label="Фактический адрес">
						<TextInput
							control={form.control}
							name="actualAddress"
							placeholder="Фактический адрес"
						/>
					</FormField>
				</div>
			</Disclosure>
			<Divider />
			<Disclosure summary={<Text variant="subheader-2">Подписант</Text>}>
				<div className="flex flex-col gap-4 pt-4">
					<FormField label="ФИО подписанта">
						<div className="flex items-center gap-4">
							<TextInput
								control={form.control}
								name="directorSurname"
								placeholder="Фамилия"
							/>
							<TextInput
								control={form.control}
								name="directorName"
								placeholder="Имя"
							/>
							<TextInput
								control={form.control}
								name="directorPatronymic"
								placeholder="Отчество"
							/>
						</div>
					</FormField>
				</div>
			</Disclosure>
		</FormWrapper>
	);
}
