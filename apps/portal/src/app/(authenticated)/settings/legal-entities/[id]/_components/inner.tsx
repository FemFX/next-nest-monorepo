'use client';

import { useCallback } from 'react';

import { BackButton } from '@/components/ui/back-button';
import { Link } from '@/components/ui/link';
import { ArrowLeft } from '@gravity-ui/icons';
import { Icon, Text } from '@gravity-ui/uikit';
import { PatternTextInputEditableField } from '@manage-easy/editable-fields';
import { PhoneEditableField } from '@manage-easy/editable-fields';
import { TextInputEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetCompanyLegalEntity,
	useUpdateCompanyLegalEntity,
} from '@manage-easy/sdk/hooks/legalEntities';
import type { CompanyLegalEntity } from '@manage-easy/sdk/types';
import { formatDateDefault } from '@manage-easy/utils';

export function CompanyInnerPage({ id }: { id: number }) {
	const { data } = useGetCompanyLegalEntity(id);

	const { mutateAsync: updateCompany, isPending } =
		useUpdateCompanyLegalEntity();

	const onSave = useCallback(
		async (values: Partial<CompanyLegalEntity>) => {
			await updateCompany({
				id,
				data: {
					...values,
					legalAddress: values.legalAddress ?? undefined,
				},
			});
		},
		[id, updateCompany],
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
								<TextInputEditableField<CompanyLegalEntity>
									path="title"
									placeholder="Введите название"
								/>
							),
							paths: ['title'],
						},
						{
							name: 'Полное название',
							content: data.fullName,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="fullName"
									placeholder="Введите полное название"
								/>
							),
							paths: ['fullName'],
						},
						{
							name: 'Краткое название',
							content: data.shortName,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="shortName"
									placeholder="Введите краткое название"
								/>
							),
							paths: ['shortName'],
						},
						{
							name: 'Описание',
							content: data.description,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="description"
									placeholder="Введите описание"
								/>
							),
							paths: ['description'],
						},
						{
							name: 'ИНН',
							content: data.inn,
							form: (
								<PatternTextInputEditableField<CompanyLegalEntity>
									format="############"
									path="inn"
									placeholder="Введите ИНН"
								/>
							),
							paths: ['inn'],
						},
						{
							name: 'КПП',
							content: data.kpp,
							form: (
								<PatternTextInputEditableField<CompanyLegalEntity>
									format="#########"
									path="kpp"
									placeholder="Введите КПП"
								/>
							),
							paths: ['kpp'],
						},
						// {
						// 	name: 'ОКПО',
						// 	content: data.okpo,
						// 	form: (
						// 		<TextInputEditableField<CompanyLegalEntity>
						// 			path="okpo"
						// 			placeholder="Введите ОКПО"
						// 		/>
						// 	),
						// 	paths: ['okpo'],
						// },
						{
							name: 'Email',
							copyText: data.email ?? undefined,
							content: data.email ? (
								<Link href={`mailto:${data.email}`}>{data.email}</Link>
							) : undefined,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="email"
									placeholder="Введите email"
								/>
							),
							paths: ['email'],
						},
						{
							name: 'Телефон',
							copyText: data.phone ?? undefined,
							content: data.phone ? (
								<Link href={`tel:${data.phone}`}>{data.phone}</Link>
							) : undefined,
							form: (
								<PhoneEditableField<CompanyLegalEntity>
									path="phone"
									placeholder="Введите телефон"
								/>
							),
							paths: ['phone'],
						},
						{
							name: 'Веб-сайт',
							content: data.website ? (
								<Link target="_blank" href={data.website}>
									{data.website}
								</Link>
							) : undefined,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="website"
									placeholder="Введите веб-сайт"
								/>
							),
							paths: ['website'],
						},
						{
							name: 'Юридический адрес',
							content: data.legalAddress ? (
								<Link
									target="_blank"
									href={`https://yandex.ru/maps?text=${data.legalAddress}`}
								>
									{data.legalAddress}
								</Link>
							) : undefined,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="legalAddress"
									placeholder="Введите юридический адрес"
								/>
							),
							paths: ['legalAddress'],
						},
						{
							name: 'Почтовый адрес',
							content: data.postalAddress ? (
								<Link
									target="_blank"
									href={`https://yandex.ru/maps?text=${data.postalAddress}`}
								>
									{data.postalAddress}
								</Link>
							) : undefined,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="postalAddress"
									placeholder="Введите почтовый адрес"
								/>
							),
							paths: ['postalAddress'],
						},
						{
							name: 'Фактический адрес',
							content: data.actualAddress ? (
								<Link
									target="_blank"
									href={`https://yandex.ru/maps?text=${data.actualAddress}`}
								>
									{data.actualAddress}
								</Link>
							) : undefined,
							form: (
								<TextInputEditableField<CompanyLegalEntity>
									path="actualAddress"
									placeholder="Введите фактический адрес"
								/>
							),
							paths: ['actualAddress'],
						},
						{
							name: 'ФИО подписанта',
							content: [
								data.directorSurname,
								data.directorName,
								data.directorPatronymic,
							]
								.filter((e) => e !== null)
								.join(' '),
							form: (
								<div className="grid grid-cols-3 gap-4">
									<TextInputEditableField<CompanyLegalEntity>
										path="directorSurname"
										placeholder="Введите фамилию"
									/>
									<TextInputEditableField<CompanyLegalEntity>
										path="directorName"
										placeholder="Введите имя"
									/>
									<TextInputEditableField<CompanyLegalEntity>
										path="directorPatronymic"
										placeholder="Введите отчество"
									/>
								</div>
							),
							paths: ['directorSurname', 'directorName', 'directorPatronymic'],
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
