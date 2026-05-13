'use client';
import { useState } from 'react';

import { ArchitecturalProjectSelect } from '@/app-configuration/form-controls-hooked/architectural-project';
import { ProjectSelect } from '@/app-configuration/form-controls-hooked/project';
import { TransactionCategorySelect } from '@/app-configuration/form-controls-hooked/transaction-category';
import type { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { Card } from '@/components/ui/card';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { ArrowChevronRight, ArrowRight, TrashBin } from '@gravity-ui/icons';
import {
	Button,
	Disclosure,
	Divider,
	Icon,
	Select,
	Text,
	useMobile,
} from '@gravity-ui/uikit';
import {
	NumberInput,
	useFieldArray,
	zodResolver,
} from '@manage-easy/hook-forms';
import { DatePicker, FormField, TextArea } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreateTransaction } from '@manage-easy/sdk/hooks/transactions';
import {
	type CreateTransactionDto,
	type TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { createTransactionDtoSchema } from '@manage-easy/sdk/zod';
import { Show } from '@manage-easy/ui';
import { BankAccountSelect } from '../form-controls-hooked/bank-account';
import { CounterpartySelect } from '../form-controls-hooked/counterparty';
import { PaymentStageSelect } from '../form-controls-hooked/payment-stage';

export function CreateTransactionForm({
	onSuccess,
	type,
	fromAccountId,
	toAccountId,
	paymentStageId,
	projectId,
	architecturalProjectId,
}: {
	onSuccess?: (data?: TransactionEntity) => void;
	type: TransactionType | 'transfer';
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
}) {
	if (type === 'transfer') {
		return (
			<TransferTransactionForm
				onSuccess={onSuccess}
				fromAccountId={fromAccountId}
				toAccountId={toAccountId}
			/>
		);
	}

	return (
		<OperationTransactionForm
			type={type}
			onSuccess={onSuccess}
			fromAccountId={fromAccountId}
			toAccountId={toAccountId}
			paymentStageId={paymentStageId}
			projectId={projectId}
			architecturalProjectId={architecturalProjectId}
		/>
	);
}

function OperationTransactionForm({
	type,
	onSuccess,
	fromAccountId: initialFromAccountId,
	toAccountId: initialToAccountId,
	paymentStageId,
	projectId,
	architecturalProjectId,
}: {
	type: TransactionType;
	onSuccess?: (data?: TransactionEntity) => void;
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
}) {
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);

	const { mutateAsync: createTransaction } = useCreateTransaction({
		mutation: {
			onSuccess: async (data) => {
				form.reset();
				onSuccess?.(data);
			},
		},
	});

	const form = useForm<CreateTransactionDto>({
		resolver: zodResolver(createTransactionDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type,
			comment: '',
			date: new Date(),
			amount: 0,
			fromAccountId: initialFromAccountId,
			toAccountId: initialToAccountId,
			cashFlows: [
				{
					amount: 0,
					projectId,
					paymentStageId,
					architecturalProjectId,
				},
			],
			attachments: [],
		},
	});

	const cashFlows = form.watch('cashFlows') ?? [];

	const {
		append: appendCashFlow,
		remove: removeCashFlow,
		update: updateCashFlow,
	} = useFieldArray({
		control: form.control,
		name: 'cashFlows',
	});

	const isMobile = useMobile();

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createTransaction({
					data: {
						...data,
						attachments: attachments.map((e, i) => ({
							order: i + 1,
							title: e.title,
							objectId: e.objectId,
						})),
					},
				})
			}
		>
			<FormField label="Стороны" required>
				<div className="flex items-center gap-4">
					<Show when={type === TransactionType.Income}>
						<CounterpartySelect
							control={form.control}
							name="counterpartyId"
							label="От контрагента: "
							hasClear
						/>
						<Icon data={ArrowChevronRight} size={32} />

						<BankAccountSelect
							control={form.control}
							multiple={false}
							onSuccess={(data) => form.setValue('toAccountId', data?.id)}
							name="toAccountId"
							label="На счет *: "
						/>
					</Show>
					<Show when={type === TransactionType.Outcome}>
						<BankAccountSelect
							control={form.control}
							multiple={false}
							onSuccess={(data) => form.setValue('fromAccountId', data?.id)}
							name="fromAccountId"
							label="Со счета *: "
						/>
						<Icon data={ArrowChevronRight} size={32} />
						<CounterpartySelect
							control={form.control}
							name="counterpartyId"
							label="Контрагенту: "
							hasClear
						/>
					</Show>
				</div>
			</FormField>

			<FormField required label="Сумма">
				<NumberInput
					control={form.control}
					name="amount"
					min={0}
					placeholder="Введите сумму"
					priceFormat
					onUpdate={(value) => {
						if (cashFlows.length === 1) {
							form.setValue('cashFlows.0.amount', value);
						}
					}}
				/>
			</FormField>
			<FormField required label="Дата оплаты">
				<DatePicker control={form.control} name="date" className="w-full" />
			</FormField>

			<FormField label="Комментарий">
				<TextArea
					control={form.control}
					name="comment"
					className="w-full"
					minRows={3}
					placeholder="Введите комментарий"
				/>
			</FormField>
			<FormField label="Вложения">
				<AttachmentsPreviewSection
					attachments={attachments}
					setAttachments={setAttachments}
					limit={3}
					small
					smallGrid
					hideHeader
				/>
			</FormField>

			<Divider />

			<Disclosure
				defaultExpanded
				summary={
					<Text variant="subheader-2">Движение денежных средств (ДДС)</Text>
				}
			>
				<div className="flex flex-col gap-4 pt-4">
					{cashFlows.map((cashFlow, index) => (
						<Card
							key={index}
							className="flex flex-col gap-4 px-5 py-4"
							size="m"
							view="outlined"
						>
							<div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-0">
								<NumberInput
									control={form.control}
									name={`cashFlows.${index}.amount`}
									min={0}
									placeholder="Введите сумму"
									pin={!isMobile ? 'round-brick' : undefined}
									priceFormat
									className="sm:w-[400px]!"
									onUpdate={(value) => {
										if (cashFlows.length === 1) {
											form.setValue('amount', value);
										}
									}}
								/>
								<TransactionCategorySelect
									type={type}
									control={form.control}
									name={`cashFlows.${index}.articleId`}
									pin={!isMobile ? 'brick-round' : undefined}
									className="sm:w-[300px]!"
								/>

								<Show when={!isMobile}>
									<div className="flex items-center px-[12px]">
										<Icon data={ArrowRight} size={20} />
									</div>
								</Show>
								<PaymentStageSelect
									control={form.control}
									pin={!isMobile ? 'round-brick' : undefined}
									name={`cashFlows.${index}.paymentStageId`}
									className="w-[300px]!"
								/>
								<CashFlowRelation index={index} />

								{cashFlows.length > 1 && (
									<Button
										size="l"
										view="outlined"
										className="w-full! sm:w-auto! ml-4"
										onClick={() => {
											form.setValue(
												`cashFlows.${index - 1}.amount`,
												cashFlow.amount + cashFlows[index - 1].amount,
											);
											removeCashFlow(index);
										}}
									>
										<Icon data={TrashBin} />
									</Button>
								)}
							</div>
						</Card>
					))}

					<div>
						{cashFlows.length <= 1 ? (
							<Button
								view="outlined-action"
								size="m"
								onClick={() => {
									const part = form.getValues('amount') / 2;
									form.setValue('cashFlows.0.amount', part);
									appendCashFlow({
										amount: part,
										projectId,
										paymentStageId,
										architecturalProjectId,
										// @ts-ignore
										accrualDate: null,
									});
								}}
							>
								Разбить сумму
							</Button>
						) : (
							<Button
								view="outlined-action"
								size="m"
								onClick={() => {
									const amount = form.getValues('amount');
									const remainingAmount =
										amount - cashFlows.reduce((a, b) => a + b.amount, 0);

									appendCashFlow({
										amount: remainingAmount,
										projectId,
										paymentStageId,
										architecturalProjectId,
										// @ts-ignore
										accrualDate: null,
									});
								}}
							>
								Добавить строку
							</Button>
						)}
					</div>
				</div>
			</Disclosure>

			<Divider />
		</FormWrapper>
	);
}

export function CashFlowRelation({ index }: { index: number }) {
	const [relation, setRelation] = useState<string | null>(null);
	const isMobile = useMobile();
	return (
		<div className="flex w-full flex-col sm:w-[700px]">
			<Select
				pin={!isMobile ? 'brick-round' : undefined}
				size="l"
				width="max"
				value={relation ? [relation] : []}
				onUpdate={(value) => setRelation(value.length === 0 ? null : value[0])}
				options={[
					{
						value: 'constructionProject',
						content: 'Строительный',
					},
					{
						value: 'architecturalProject',
						content: 'Архитектурный',
					},
				]}
				label="Проект: "
				hasClear
			/>
			{relation === 'constructionProject' && (
				<ProjectSelect
					hasClear
					placeholder="Строительный проект"
					name={`cashFlows.${index}.projectId`}
				/>
			)}
			{relation === 'architecturalProject' && (
				<ArchitecturalProjectSelect
					hasClear
					placeholder="Архитектурный проект"
					name={`cashFlows.${index}.architecturalProjectId`}
				/>
			)}
		</div>
	);
}

function TransferTransactionForm({
	onSuccess,
	fromAccountId: initialFromAccountId,
	toAccountId: initialToAccountId,
}: { onSuccess?: () => void; fromAccountId?: number; toAccountId?: number }) {
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);

	const form = useForm<CreateTransactionDto>({
		resolver: zodResolver(createTransactionDtoSchema),
		mode: 'onChange',
		defaultValues: {
			type: TransactionType.Transfer,
			attachments: [],
			fromAccountId: initialFromAccountId,
			toAccountId: initialToAccountId,
		},
	});

	const { mutateAsync: createTransfer } = useCreateTransaction({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createTransfer({
					data: {
						...data,
						attachments: attachments.map((e, i) => ({
							order: i + 1,
							title: e.title,
							objectId: e.objectId,
						})),
					},
				})
			}
		>
			<FormField label="Счета" required>
				<div className="flex items-center gap-4">
					<BankAccountSelect
						control={form.control}
						multiple={false}
						onSuccess={(data) => form.setValue('fromAccountId', data?.id)}
						name="fromAccountId"
						label="Со счета *: "
						readOnly={!!initialFromAccountId}
					/>

					<Icon data={ArrowChevronRight} size={32} />

					<BankAccountSelect
						control={form.control}
						multiple={false}
						onSuccess={(data) => form.setValue('toAccountId', data?.id)}
						name="toAccountId"
						label="На счет *"
						readOnly={!!initialToAccountId}
					/>
				</div>
			</FormField>
			<FormField required label="Сумма">
				<NumberInput
					control={form.control}
					name="amount"
					min={0}
					placeholder="Введите сумму"
					priceFormat
				/>
			</FormField>
			<FormField required label="Дата перевода">
				<DatePicker control={form.control} name="date" className="w-full" />
			</FormField>
			<FormField label="Комментарий">
				<TextArea
					control={form.control}
					name="comment"
					className="w-full"
					minRows={3}
					placeholder="Введите комментарий"
				/>
			</FormField>
			<FormField label="Вложения">
				<AttachmentsPreviewSection
					attachments={attachments}
					setAttachments={setAttachments}
					limit={3}
					small
					smallGrid
					hideHeader
				/>
			</FormField>
		</FormWrapper>
	);
}
