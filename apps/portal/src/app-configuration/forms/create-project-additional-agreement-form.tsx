import { Button, Divider, Icon } from '@gravity-ui/uikit';
import { zodResolver } from '@manage-easy/hook-forms';
import {
	DatePicker,
	FormField,
	NumberInput,
	TextArea,
	TextInput,
} from '@manage-easy/hook-forms';
import { useFieldArray, useForm } from '@manage-easy/hook-forms';
import { useCreateProjectAgreement } from '@manage-easy/sdk/hooks/projectAgreements';
import { type CreateProjectAgreementDto } from '@manage-easy/sdk/types';
import { createProjectAgreementDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { TrashBin } from '@gravity-ui/icons';
import { For } from '@manage-easy/gravity-ui-extended';
import { getProjectSpecificationLinesQueryKey } from '@manage-easy/sdk/hooks/projectSpecificationLines';
import { formatPrice } from '@manage-easy/utils';
import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { ProjectSpecificationLinesSelect } from '../form-controls-hooked/project-specification-lines';

export function NewAgreementForm({
	onSuccess,
	projectId,
}: {
	onSuccess?: () => void;
	projectId: number;
}) {
	const [termsChanged, setTermsChanged] = useState(false);
	const [newTermsAdded, setNewTermsAdded] = useState(false);
	const form = useForm<CreateProjectAgreementDto>({
		resolver: zodResolver(createProjectAgreementDtoSchema),
		mode: 'onChange',
		defaultValues: {
			amountChange: 0,
			durationChange: 0,
			number: '',
			documentText: '',
			title: '',
			payments: [],
			changedItems: [],
			newItems: [],
		},
	});

	const {
		fields: payments,
		append: appendPayment,
		remove: removePayment,
	} = useFieldArray({
		control: form.control,
		name: 'payments',
	});
	const {
		fields: changedItems,
		append: appendChangeItem,
		remove: removeChangeItem,
	} = useFieldArray({
		control: form.control,
		name: 'changedItems',
	});
	const {
		fields: newItems,
		append: appendNewItem,
		remove: removeNewItem,
	} = useFieldArray({
		control: form.control,
		name: 'newItems',
	});

	const queryClient = useQueryClient();

	const { mutateAsync: createProjectContractAgreement } =
		useCreateProjectAgreement({
			mutation: {
				onSuccess: async () => {
					await queryClient.invalidateQueries({
						queryKey: getProjectSpecificationLinesQueryKey(projectId),
					});
					form.reset();
					onSuccess?.();
				},
			},
		});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createProjectContractAgreement({
					projectId,
					data,
				})
			}
		>
			<FormField label="Дата подписания">
				<DatePicker
					control={form.control}
					name="signedDate"
					className="w-full"
				/>
			</FormField>
			<FormField required label="Название" labelHelpPopover="Краткая суть">
				<div className="grid grid-cols-4 gap-4">
					<TextInput
						control={form.control}
						name="title"
						placeholder="Добавлены мансардные окна"
						className="col-span-3"
					/>
					<TextInput
						control={form.control}
						name="number"
						placeholder="1"
						label="Номер: "
					/>
				</div>
			</FormField>
			<FormField required label="Текст документа">
				<TextArea
					control={form.control}
					name="documentText"
					placeholder="По желанию Заказчика производится установка 2х мансардных окон согласно приложенной спецификации"
					minRows={3}
				/>
			</FormField>
			<Divider />
			<FormField
				label="Изменение суммы"
				labelHelpPopover="На сколько изменилась общая сумма договора"
			>
				<NumberInput
					control={form.control}
					name="amountChange"
					priceFormat
					placeholder={formatPrice(100000)}
				/>
			</FormField>
			<FormField label="Изменение сроков (дни)">
				<NumberInput
					allowNegative
					control={form.control}
					name="durationChange"
					placeholder="10"
				/>
			</FormField>
			<FormField
				label="Изменения в ТЗ"
				labelHelpPopover="Какие существующие позиции в ТЗ были изменены"
			>
				<div className="flex flex-col gap-[12px]">
					<For each={changedItems}>
						{(changedItem, index) => (
							<div key={index} className="flex w-full items-center gap-[12px]">
								<div className="w-full">
									<ProjectSpecificationLinesSelect
										excludeIDs={changedItems
											.map((e) => e.lineId)
											.filter((a) => a !== changedItem.lineId)}
										projectId={projectId}
										control={form.control}
										name={`changedItems.${index}.lineId`}
									/>
								</div>
								<div className="w-full">
									<TextInput
										placeholder="Введите значение"
										control={form.control}
										name={`changedItems.${index}.value`}
									/>
								</div>
								<Button
									size="l"
									view="outlined-danger"
									className="basis-[50px]"
									onClick={() => {
										removeChangeItem(index);
									}}
								>
									<Icon data={TrashBin} />
								</Button>
							</div>
						)}
					</For>
					<div>
						<Button
							size="m"
							view="outlined-action"
							onClick={() => {
								appendChangeItem({
									lineId: undefined,
									value: '',
									// biome-ignore lint/suspicious/noExplicitAny: <explanation>
								} as any);
							}}
						>
							Добавить изменение
						</Button>
					</div>
				</div>
			</FormField>
			<FormField
				label="Новые позиции ТЗ"
				labelHelpPopover="Какие новые позиции были добавлены в ТЗ"
			>
				<div className="flex flex-col gap-[12px]">
					<For each={newItems}>
						{(newItem, index) => (
							<div key={index} className="flex w-full items-center gap-[12px]">
								<div className="w-full">
									<TextInput
										placeholder="Введите значение"
										control={form.control}
										name={`newItems.${index}.value`}
									/>
								</div>
								<Button
									size="l"
									view="outlined-danger"
									className="basis-[50px]"
									onClick={() => {
										removeNewItem(index);
									}}
								>
									<Icon data={TrashBin} />
								</Button>
							</div>
						)}
					</For>
					<div>
						<Button
							size="m"
							view="outlined-action"
							onClick={() => {
								appendNewItem({
									value: '',
								});
							}}
						>
							Добавить новую позицию
						</Button>
					</div>
				</div>
			</FormField>
			<Divider />
			{/* <div className="flex flex-col gap-4">
				<Text variant="subheader-2">Этапы оплаты</Text>
				<Show when={payments.length > 0}>
					<div>
						<div className="flex items-center gap-[16px] border border-b-0 border-[var(--g-color-line-generic)] px-[24px] py-[12px]">
							<div className="basis-[400px]">Сумма</div>
							<div className="basis-[300px]">Дата</div>
							<div className="basis-[50px]" />
						</div>

						<div className="border border-[var(--g-color-line-generic)]">
							<For each={payments}>
								{(payment, index) => (
									<div
										key={index}
										className="flex items-center gap-[16px] px-[24px] py-[12px]"
									>
										<div className="basis-[400px]">
											<NumberInput
												control={form.control}
												name={`payments.${index}.amount`}
												priceFormat
											/>
										</div>
										<div className="basis-[300px]">
											<DatePicker
												control={form.control}
												name={`payments.${index}.date`}
											/>
										</div>
										<Button
											size="l"
											view="outlined-danger"
											className="basis-[50px]"
											onClick={() => {
												removePayment(index);
											}}
										>
											<Icon data={TrashBin} />
										</Button>
									</div>
								)}
							</For>
						</div>
					</div>
				</Show>
				<div>
					<Button
						size="m"
						view="outlined-action"
						onClick={() => {
							appendPayment({
								type: TransactionType.Income,
								title: '',
								amount: 0,
								conditions: '',
								date: new Date(),entityType:PlanPaymentableEntity.ProjectAgreement
							});
						}}
					>
						Добавить платеж
					</Button>
				</div>
			</div> */}
		</FormWrapper>
	);
}
