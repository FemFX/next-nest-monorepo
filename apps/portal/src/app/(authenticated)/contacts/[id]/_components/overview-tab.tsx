'use client';

import { useCallback } from 'react';

import {
	DatePickerEditableField,
	EditableDefinitionList,
	PhoneEditableField,
	SelectEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetContact,
	useUpdateContact,
} from '@manage-easy/sdk/hooks/contacts';
import type { ContactEntity } from '@manage-easy/sdk/types';
import { formatDateDefault, formatPhoneNumber } from '@manage-easy/utils';

import { ContactTypeLabel } from '@/app-configuration/labels/contact-type';
import { contactTypeOptions } from '@/app-configuration/mappers/contact-type';
import {
	genderMapper,
	genderOptions,
} from '@/app-configuration/mappers/gender';
import {
	maritalStatusMapperByGender,
	maritalStatusOptions,
} from '@/app-configuration/mappers/marital-status';
import { Link } from '@/components/ui/link';
import { DefinitionListSocialNetworkEditableField } from './social-networks-table';

type FormState = ContactEntity;

export function OverviewTab({
	contactId,
	isUser,
}: {
	contactId: number;
	isUser?: boolean;
}) {
	const { data: contact } = useGetContact(contactId);

	// useResourceTitle(
	// 	pathname.includes('profile')
	// 		? ''
	// 		: pathname.includes('users')
	// 			? (userEntity?.displayName ?? '')
	// 			: (contact?.title ?? ''),
	// 	{
	// 		resource: pathname.includes('profile')
	// 			? 'Профиль'
	// 			: pathname.includes('contacts')
	// 				? 'Контакты'
	// 				: 'Пользователи',
	// 		resourcePath: pathname.includes('profile')
	// 			? '/profile'
	// 			: pathname.includes('contacts')
	// 				? '/contacts'
	// 				: '/users',
	// 	},
	// );

	const { mutateAsync: updateContact, isPending } = useUpdateContact();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			const { notes, ...data } = values;

			if (contactId) {
				await updateContact({
					id: contactId,
					data,
				});
			}
		},
		[contactId, updateContact],
	);

	if (!contact) {
		return null;
	}

	return (
		<div className="flex flex-col gap-4">
			<EditableDefinitionList
				responsive
				entity={contact}
				onSave={onSave}
				isLoading={isPending}
				items={[
					{
						name: 'Тип',
						content:
							contact.types.length > 0 ? (
								<div className="flex gap-2">
									{contact.types.map((type) => (
										<ContactTypeLabel key={type} value={type} />
									))}
								</div>
							) : undefined,
						form: (
							<SelectEditableField<FormState>
								options={contactTypeOptions}
								multiple
								path="types"
								placeholder="Выберите тип"
							/>
						),
						paths: ['types'],
					},
					{
						name: 'ФИО',
						content: `${contact.fullName}${contact.clarification ? `, ${contact.clarification}` : ''}`,
						form: (
							<div className="grid grid-cols-3 gap-4">
								<TextInputEditableField<FormState>
									path="surname"
									placeholder="Введите фамилию"
								/>
								<TextInputEditableField<FormState>
									path="name"
									placeholder="Введите имя"
								/>
								<TextInputEditableField<FormState>
									path="patronymic"
									placeholder="Введите отчество"
								/>
								<TextInputEditableField<FormState>
									path="clarification"
									placeholder="Введите уточнение"
									className="col-span-3"
									label="Уточнение:"
								/>
							</div>
						),
						paths: ['surname', 'name', 'patronymic', 'clarification'],
					},
					{
						name: 'Email',
						copyText: contact.email ?? undefined,
						content: contact.email ? (
							<Link href={`mailto:${contact.email}`}>{contact.email}</Link>
						) : undefined,
						form: (
							<TextInputEditableField<FormState>
								path="email"
								placeholder="Введите email"
							/>
						),
						paths: ['email'],
					},
					{
						name: 'Телефон',
						content: contact.phone ? (
							<Link href={`tel:${contact.phone}`}>
								{formatPhoneNumber(contact.phone)}
							</Link>
						) : undefined,
						copyText: contact.phone ?? undefined,
						form: <PhoneEditableField<FormState> path="phone" />,
						paths: ['phone'],
					},
					{
						name: 'Пол',
						content: genderMapper[contact.gender],
						form: (
							<SelectEditableField<FormState>
								path="gender"
								options={genderOptions}
							/>
						),
						paths: ['gender'],
						hidden: isUser,
					},
					{
						name: 'Семейное положение',
						content: maritalStatusMapperByGender(contact.gender)[
							contact.maritalStatus
						],
						form: (
							<SelectEditableField<FormState>
								path="maritalStatus"
								options={maritalStatusOptions}
							/>
						),
						paths: ['maritalStatus'],
						hidden: isUser,
					},
					{
						name: 'День рождения',
						content: contact.birthday
							? formatDateDefault(contact.birthday)
							: undefined,
						form: <DatePickerEditableField<FormState> path="birthday" />,
						paths: ['birthday'],
					},
				]}
			/>
			<DefinitionListSocialNetworkEditableField
				contactId={contact.id}
				field={
					contact.socialNetworks.length > 0
						? contact.socialNetworks.map((e) => (
								<Link key={e.id} href={e.url} target="_blank">
									{e.url}
								</Link>
							))
						: undefined
				}
				title="Социальные сети"
				socialNetworks={contact.socialNetworks}
			/>
			<EditableDefinitionList
				entity={contact}
				onSave={onSave}
				items={[
					{
						name: 'ID',
						content: contact.id,
						hidden: isUser,
					},
					{
						name: 'Создан',
						content: formatDateDefault(contact.createdAt),
						hidden: isUser,
					},
					{
						name: 'Обновлен',
						content: contact.updatedAt
							? formatDateDefault(contact.updatedAt)
							: undefined,
						hidden: isUser,
					},
				]}
			/>
		</div>
	);
}
