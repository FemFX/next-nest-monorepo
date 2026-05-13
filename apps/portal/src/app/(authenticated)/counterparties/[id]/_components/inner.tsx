'use client';

import { type PropsWithChildren, useCallback } from 'react';

import { Icon, Label, Text } from '@gravity-ui/uikit';
import { DatePickerEditableField } from '@manage-easy/editable-fields';
import { PatternTextInputEditableField } from '@manage-easy/editable-fields';
import { PhoneEditableField } from '@manage-easy/editable-fields';
import { SelectEditableField } from '@manage-easy/editable-fields';
import { TextInputEditableField } from '@manage-easy/editable-fields';
import { EditableDefinitionList } from '@manage-easy/editable-fields';
import {
	useGetCounterparty,
	useUpdateCounterparty,
} from '@manage-easy/sdk/hooks/counterparties';
import {
	type CounterpartyCategory,
	CounterpartyType,
	type UpdateCounterpartyDto,
} from '@manage-easy/sdk/types';

import { counterpartyCategoryOptions } from '@/app-configuration/mappers/counterparty-category';
import {
	counterpartyTypeMapper,
	counterpartyTypeOptions,
} from '@/app-configuration/mappers/counterparty-type';
import { HelpMark } from '@/components/ui/help-mark';
import { Link } from '@/components/ui/link';
import { Briefcase, Layers, Person } from '@gravity-ui/icons';
import { formatDateDefault } from '@manage-easy/utils';
import {
	CounterpartyCategoryEmptyLabel,
	CounterpartyCategoryLabel,
} from './counterparty-category-label';

type FormState = UpdateCounterpartyDto;

export function CounterpartyPageInner({ id: counterpartyId }: { id: number }) {
	const { data: counterparty } = useGetCounterparty(counterpartyId, {
		query: {
			select: (data) => {
				const entity: UpdateCounterpartyDto = {
					type: data.type,
					categories: data.categories,
					title: data.title,
					fullName: data.fullName,
					shortName: data.shortName,
					inn: data.inn,
					kpp: data.kpp,
					ogrn: data.ogrn,
					okpo: data.okpo,
					name: data.name,
					surname: data.surname,
					patronymic: data.patronymic,
					passportSeries: data.passportSeries,
					passportNumber: data.passportNumber,
					passportIssueDate: data.passportIssueDate,
					passportIssuedBy: data.passportIssuedBy,
					passportDepartmentCode: data.passportDepartmentCode,
					email: data.email,
					phone: data.phone,
					website: data.website,
					legalAddress: data.legalAddress,
					postalAddress: data.postalAddress,
					actualAddress: data.actualAddress,
					notes: data.notes,
				};
				return {
					entity,
					data,
				};
			},
		},
	});

	const { mutateAsync: updateCounterparty, isPending } =
		useUpdateCounterparty();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateCounterparty({ id: counterpartyId, data: values });
		},
		[counterpartyId, updateCounterparty],
	);

	if (!counterparty) {
		return null;
	}
	const data = counterparty.data;

	return (
		<>
			<Section title="Основные данные">
				<EditableDefinitionList
					responsive
					nameMaxWidth={225}
					entity={counterparty.entity}
					onSave={(values) => onSave(values)}
					isLoading={isPending}
					items={[
						{
							name: 'Тип контрагента',
							content: data.type ? (
								<Label>{counterpartyTypeMapper[data.type]}</Label>
							) : undefined,
							form: (
								<SelectEditableField<FormState>
									path="type"
									placeholder="Тип Контрагента"
									options={counterpartyTypeOptions}
									renderOption={(opt) => {
										return (
											<div className="flex items-center gap-1.5">
												<Icon
													data={
														opt.value === CounterpartyType.LegalEntity
															? Layers
															: opt.value ===
																	CounterpartyType.IndividualEntrepreneur
																? Briefcase
																: Person
													}
												/>
												{opt.content}
											</div>
										);
									}}
								/>
							),
							paths: ['type'],
						},
						{
							name: 'Категории контрагента',
							content:
								data.categories && data.categories.length > 0
									? data.categories.map((c) => (
											<CounterpartyCategoryLabel category={c} key={c} />
										))
									: undefined,
							form: (
								<SelectEditableField<FormState>
									path="categories"
									multiple
									placeholder="Категории Контрагента"
									options={counterpartyCategoryOptions}
									renderOption={(opt) => {
										return (
											<div className="flex items-center gap-1.5">
												<CounterpartyCategoryEmptyLabel
													category={opt.value as CounterpartyCategory}
												/>
												{opt.content}
											</div>
										);
									}}
								/>
							),
							paths: ['categories'],
						},
						{
							name: (
								<div className="inline-flex items-center gap-2">
									Название контрагента
									<HelpMark>
										Уникальное внутреннее название
										<br />
										Например, ФИО или название компании
									</HelpMark>
								</div>
							),
							content: data.title,
							form: (
								<TextInputEditableField<FormState>
									path="title"
									placeholder="Введите название контрагента"
								/>
							),
							paths: ['title'],
						},
						{
							name: 'ИНН',
							content: data.inn,
							form: (
								<PatternTextInputEditableField<FormState>
									format="############"
									path="inn"
									placeholder="ИНН"
								/>
							),
							paths: ['inn'],
						},
						{
							name: 'ФИО',
							content: `${data.surname ?? ''} ${data.name ?? ''} ${data.patronymic ?? ''}`,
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
								</div>
							),
							paths: ['surname', 'name', 'patronymic'],
							hidden: data.type === 'LegalEntity',
						},
						{
							name: 'Полное название',
							content: data.fullName,
							form: (
								<TextInputEditableField<FormState>
									path="fullName"
									placeholder="Юридическое полное название"
								/>
							),
							hidden: data.type !== 'LegalEntity',
							paths: ['fullName'],
						},
						{
							name: 'Краткое название',
							content: data.shortName,
							form: (
								<TextInputEditableField<FormState>
									path="shortName"
									placeholder="Юридическое краткое название"
								/>
							),
							hidden: data.type !== 'LegalEntity',
							paths: ['shortName'],
						},
						{
							name: 'КПП',
							content: data.kpp,
							form: (
								<PatternTextInputEditableField<FormState>
									format="#########"
									path="kpp"
									placeholder="КПП"
								/>
							),
							hidden: data.type !== 'LegalEntity',
							paths: ['kpp'],
						},
						{
							name: data.type === 'LegalEntity' ? 'ОГРН' : 'ОГРНИП',
							content: data.ogrn,
							form: (
								<PatternTextInputEditableField<FormState>
									format={
										data.type === CounterpartyType.IndividualEntrepreneur
											? '###############'
											: '#############'
									}
									path="ogrn"
									placeholder={`Введите ${
										data.type === 'LegalEntity' ? 'ОГРН' : 'ОГРНИП'
									}`}
								/>
							),
							hidden: data.type === 'Individual',
							paths: ['ogrn'],
						},
						{
							name: 'ОКПО',
							content: data.okpo,
							form: (
								<PatternTextInputEditableField<FormState>
									format="##########"
									path="okpo"
									placeholder="ОКПО"
								/>
							),
							hidden: data.type === 'Individual',
							paths: ['okpo'],
						},
					]}
				/>
			</Section>
			{(data.type === 'Individual' ||
				data.type === 'IndividualEntrepreneur') && (
				<Section title="Паспортные данные">
					<EditableDefinitionList
						responsive
						entity={counterparty.entity}
						onSave={(values) => onSave(values)}
						isLoading={isPending}
						items={[
							{
								name: 'Серия и номер',
								content: `${data.passportSeries ?? ''} ${data.passportNumber ?? ''}`,
								form: (
									<div className="grid grid-cols-2 gap-4">
										<PatternTextInputEditableField<FormState>
											format="####"
											path="passportSeries"
											placeholder="Серия"
										/>
										<PatternTextInputEditableField<FormState>
											format="######"
											path="passportNumber"
											placeholder="Номер"
										/>
									</div>
								),
								paths: ['passportSeries', 'passportNumber'],
							},
							{
								name: 'Кем выдан',
								content: data.passportIssuedBy,
								form: (
									<TextInputEditableField<FormState>
										path="passportIssuedBy"
										placeholder="Кем выдан"
									/>
								),
								paths: ['passportIssuedBy'],
							},
							{
								name: 'Код отдела',
								content: data.passportDepartmentCode,
								form: (
									<PatternTextInputEditableField<FormState>
										format="######"
										path="passportDepartmentCode"
										placeholder="Код отдела"
									/>
								),
								paths: ['passportDepartmentCode'],
							},
							{
								name: 'Дата выдачи',
								content: data.passportIssueDate
									? formatDateDefault(data.passportIssueDate)
									: undefined,
								form: (
									<DatePickerEditableField<FormState>
										path="passportIssueDate"
										placeholder="Дата выдачи"
									/>
								),
								paths: ['passportIssueDate'],
							},
						]}
					/>
				</Section>
			)}
			<Section title="Контактные данные">
				<EditableDefinitionList
					responsive
					entity={counterparty.entity}
					onSave={(values) => onSave(values)}
					isLoading={isPending}
					items={[
						{
							name: 'Email',
							copyText: data.email ?? undefined,
							content: data.email ? (
								<Link href={`mailto:${data.email}`}>{data.email}</Link>
							) : undefined,
							form: (
								<TextInputEditableField<FormState>
									path="email"
									placeholder="Email"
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
								<PhoneEditableField<FormState>
									path="phone"
									placeholder="Телефон"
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
								<TextInputEditableField<FormState>
									path="website"
									placeholder="Веб-сайт"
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
								<TextInputEditableField<FormState>
									path="legalAddress"
									placeholder="Юридический адрес"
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
								<TextInputEditableField<FormState>
									path="postalAddress"
									placeholder="Почтовый адрес"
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
								<TextInputEditableField<FormState>
									path="actualAddress"
									placeholder="Фактический адрес"
								/>
							),
							paths: ['actualAddress'],
						},
					]}
				/>
			</Section>
		</>
	);
}

function Section({ title, children }: PropsWithChildren<{ title: string }>) {
	return (
		<div className="flex flex-col gap-[12px]">
			<div className="flex w-full items-center justify-between">
				<Text variant="subheader-2">{title}</Text>
			</div>
			{children}
			{/*<Divider />*/}
		</div>
	);
}
