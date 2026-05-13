import { Disclosure, Divider, Text } from '@gravity-ui/uikit';
import {
	DatePicker,
	FormField,
	PatternTextInput,
	Select,
	TextInput,
	zodResolver,
} from '@manage-easy/hook-forms';
import { InnTextInput } from '@manage-easy/hook-forms';
import { PhoneTextInput } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateCounterparty } from '@manage-easy/sdk/hooks/counterparties';
import {
	CounterpartyCategory,
	type CounterpartyEntity,
	CounterpartyType,
	type CreateCounterpartyDto,
} from '@manage-easy/sdk/types';
import { createCounterpartyDtoSchema } from '@manage-easy/sdk/zod';

import { counterpartyTypeOptions } from '@/app-configuration/mappers/counterparty-type';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { CounterpartyCategorySelect } from '@/app/(authenticated)/counterparties/[id]/_components/counterparty-category-select';

export function CreateCounterpartyForm({
	onSuccess,
	categories,
}: {
	onSuccess?: (data?: CounterpartyEntity) => void;
	categories?: CounterpartyCategory[];
}) {
	const form = useForm<CreateCounterpartyDto>({
		resolver: zodResolver(createCounterpartyDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type: CounterpartyType.Individual,
			// contacts: [],
			categories: categories ?? [],
		},
	});

	const categoriesForm = form.watch('categories');
	const title = form.watch('title');
	const type = form.watch('type');

	// const { fields, append, remove } = useFieldArray({
	// 	control: form.control,
	// 	name: 'contacts',
	// });

	const { mutateAsync: createCounterparty } = useCreateCounterparty({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	return (
		<FormWrapper
			disabled={!title || (categoriesForm ?? []).length === 0}
			form={form}
			onSubmit={(data) => createCounterparty({ data })}
		>
			<FormField required label="Категория">
				<CounterpartyCategorySelect
					control={form.control}
					name="categories"
					disabled={categories && categories?.length > 0}
				/>
			</FormField>
			<FormField required label="Тип">
				<Select
					control={form.control}
					options={counterpartyTypeOptions}
					name="type"
					placeholder="Тип"
				/>
			</FormField>
			<FormField
				required
				label="Название"
				labelHelpPopover={
					<>
						Уникальное внутреннее название
						<br />
						Например, ФИО или название компании
					</>
				}
			>
				<TextInput
					control={form.control}
					name="title"
					placeholder="Название компании или ФИО"
				/>
			</FormField>
			<FormField label="ИНН">
				<InnTextInput
					control={form.control}
					name="inn"
					placeholder="Введите произвольное название компании или ФИО"
				/>
			</FormField>
			<div className="flex flex-col gap-4">
				{type === CounterpartyType.LegalEntity ? (
					<>
						<FormField label="Полное название">
							<TextInput
								control={form.control}
								name="fullName"
								placeholder="Общество с ограниченной ответственностью «Компания»"
							/>
						</FormField>
						<FormField label="Краткое название">
							<TextInput
								control={form.control}
								name="shortName"
								placeholder="ООО «Компания»"
							/>
						</FormField>
						<FormField label="ОКПО">
							<PatternTextInput
								format="##########"
								control={form.control}
								name="okpo"
								placeholder="ОКПО"
							/>
						</FormField>
						<FormField label="КПП">
							<PatternTextInput
								format="#########"
								control={form.control}
								name="kpp"
								placeholder="КПП"
							/>
						</FormField>
					</>
				) : null}
				{type === CounterpartyType.IndividualEntrepreneur ||
				type === CounterpartyType.LegalEntity ? (
					<>
						<FormField
							label={
								type === CounterpartyType.IndividualEntrepreneur
									? 'ОГРНИП'
									: 'ОГРН'
							}
						>
							<PatternTextInput
								format={
									type === CounterpartyType.IndividualEntrepreneur
										? '###############'
										: '#############'
								}
								control={form.control}
								name="ogrn"
								placeholder={
									type === CounterpartyType.IndividualEntrepreneur
										? 'ОГРНИП'
										: 'ОГРН'
								}
							/>
						</FormField>
					</>
				) : null}
				{type === CounterpartyType.Individual ||
				type === CounterpartyType.IndividualEntrepreneur ? (
					<>
						<Divider />
						<Disclosure summary={<Text variant="subheader-2">ФИО</Text>}>
							<div className="flex flex-col gap-4 pt-4">
								<FormField label="ФИО">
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
							</div>
						</Disclosure>
						<Divider />
						<Disclosure
							summary={<Text variant="subheader-2">Паспортные данные</Text>}
						>
							<div className="flex flex-col gap-4 pt-4">
								<FormField label="Серия и номер">
									<div className="flex items-center gap-4">
										<PatternTextInput
											format="####"
											control={form.control}
											name="passportSeries"
											placeholder="Введите серию"
										/>
										<PatternTextInput
											format="######"
											control={form.control}
											name="passportNumber"
											placeholder="Введите номер"
										/>
									</div>
								</FormField>
								<FormField label="Кем выдан">
									<TextInput
										control={form.control}
										name="passportIssuedBy"
										placeholder="Кем выдан"
									/>
								</FormField>
								<FormField label="Код подразделения">
									<PatternTextInput
										format="###-###"
										control={form.control}
										name="passportDepartmentCode"
										placeholder="Код подразделения"
									/>
								</FormField>
								<FormField label="Дата выдачи">
									<DatePicker
										className="w-full"
										control={form.control}
										name="passportIssueDate"
										placeholder="Дата выдачи"
									/>
								</FormField>
							</div>
						</Disclosure>
					</>
				) : null}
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
							<PhoneTextInput
								control={form.control}
								name="phone"
								placeholder="Телефон"
							/>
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

				{/* <div className="md:col-span-3">
					<div className="col-span-3 mb-2 font-bold">Адреса</div>
					<div className="grid gap-4 md:grid-cols-3">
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
				</div> */}
				{/* <Divider className="col-span-3" /> */}
				{/*<div className="md:col-span-3">*/}
				{/*	{fields.length > 0 && (*/}
				{/*		<>*/}
				{/*			<div className="col-span-3 mb-2 font-bold">Контакты</div>*/}
				{/*			<div className="mb-4 flex flex-col gap-[16px]">*/}
				{/*				{fields.map((contact, index) => (*/}
				{/*					<div*/}
				{/*						className="grid w-full grid-cols-2 gap-4 rounded-xl border border-black/10 p-[12px]"*/}
				{/*						key={contact.id}*/}
				{/*					>*/}
				{/*						<FormField label={`Контакт №${index + 1}`} required>*/}
				{/*							<ContactSelect*/}
				{/*								name={`contacts.${index}.contactId`}*/}
				{/*								onSuccess={(data) => {*/}
				{/*									if (data) {*/}
				{/*										form.setValue(*/}
				{/*											`contacts.${index}.contactId`,*/}
				{/*											data.id,*/}
				{/*										);*/}
				{/*									}*/}
				{/*								}}*/}
				{/*								numberValue*/}
				{/*								defaultValue={undefined}*/}
				{/*								control={form.control}*/}
				{/*							/>*/}
				{/*						</FormField>*/}
				{/*						<div className="flex items-end gap-2">*/}
				{/*							<FormField label="Примечание" className="w-full">*/}
				{/*								<TextInput*/}
				{/*									name={`contacts.${index}.position`}*/}
				{/*									control={form.control}*/}
				{/*									placeholder="Введите примечание"*/}
				{/*								/>*/}
				{/*							</FormField>*/}
				{/*							<Button*/}
				{/*								view="outlined-danger"*/}
				{/*								size="l"*/}
				{/*								onClick={() => remove(index)}*/}
				{/*							>*/}
				{/*								<Icon data={TrashBin} />*/}
				{/*							</Button>*/}
				{/*						</div>*/}
				{/*					</div>*/}
				{/*				))}*/}
				{/*			</div>*/}
				{/*		</>*/}
				{/*	)}*/}

				{/*	<div className="col-span-3">*/}
				{/*		/!* @ts-expect-error *!/*/}
				{/*		<CreateButton onClick={() => append({})} view="outlined-action">*/}
				{/*			Добавить контакт*/}
				{/*		</CreateButton>*/}
				{/*	</div>*/}
				{/*</div>*/}
			</div>
		</FormWrapper>
	);
}
