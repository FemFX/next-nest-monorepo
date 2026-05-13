'use client';
import { useMemo, useState } from 'react';

import { TransactionCategorySelect } from '@/app-configuration/form-controls-hooked/transaction-category';
import type { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { ArrowChevronRight, TrashBin, Xmark } from '@gravity-ui/icons';
import {
	Button,
	Disclosure,
	Divider,
	Icon,
	Select,
	Text,
	Tooltip,
	useMobile,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import {
	NumberInput,
	type UseFormReturn,
	useFieldArray,
	zodResolver,
} from '@manage-easy/hook-forms';
import { DatePicker, FormField, TextArea } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useGetArchitecturalProjectOptions } from '@manage-easy/sdk/hooks/architecturalProjects';
import { useGetProjectOptions } from '@manage-easy/sdk/hooks/projects';
import { useCreateTransaction } from '@manage-easy/sdk/hooks/transactions';
import {
	type CreateTransactionDto,
	type TransactionEntity,
	TransactionType,
} from '@manage-easy/sdk/types';
import { createTransactionDtoSchema } from '@manage-easy/sdk/zod';
import { Show } from '@manage-easy/ui';
import dayjs from 'dayjs';
import { BankAccountSelect } from '../form-controls-hooked/bank-account';
import { CounterpartySelect } from '../form-controls-hooked/counterparty';
import { PaymentStageSelect } from '../form-controls-hooked/payment-stage';
import { ProjectStageSelect } from '../form-controls-hooked/project-stage';

export function CreateTransactionForm({
	onSuccess,
	type,
	fromAccountId,
	toAccountId,
	paymentStageId,
	projectId,
	architecturalProjectId,
	date,
	amount,
	counterpartyId,
}: {
	onSuccess?: (data?: TransactionEntity) => void;
	type: TransactionType | 'transfer';
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
	date?: string;
	amount?: number;
	counterpartyId?: number;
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
			date={date}
			amount={amount}
			counterpartyId={counterpartyId}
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
	date,
	amount,
	counterpartyId,
}: {
	type: TransactionType;
	onSuccess?: (data?: TransactionEntity) => void;
	toAccountId?: number;
	fromAccountId?: number;
	paymentStageId?: number;
	projectId?: number;
	architecturalProjectId?: number;
	date?: string;
	amount?: number;
	counterpartyId?: number;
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
			date: date ? dayjs(date, 'DD.MM.YYYY').toDate() : new Date(),
			amount: amount || 0,
			fromAccountId: initialFromAccountId,
			toAccountId: initialToAccountId,
			counterpartyId,
			cashFlows: [
				{
					amount: amount || 0,
					projectId,
					paymentStageId,
					architecturalProjectId,
					accrualDate: date ? dayjs(date, 'DD.MM.YYYY').toDate() : new Date(),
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

	// const [relation, setRelation] = useState<
	// 	'architecturalProject' | 'constructionProject' | null
	// >(
	// 	projectId
	// 		? 'constructionProject'
	// 		: architecturalProjectId
	// 			? 'architecturalProject'
	// 			: null,
	// );

	const [isProjectDivide, setIsProjectDivide] = useState(false);
	const [isArticleDivide, setIsArticleDivide] = useState(false);
	const [isDateDivide, setIsDateDivide] = useState(false);

	const { data: projects, isLoading: isProjectLoading } =
		useGetProjectOptions();
	const {
		data: architecturalProjects,
		isLoading: isArchitecturalProjectLoading,
	} = useGetArchitecturalProjectOptions();

	const currentProjectId = form.watch('cashFlows.0.projectId');
	const currentArchProjectId = form.watch('cashFlows.0.architecturalProjectId');

	const options = useMemo(() => {
		const constructionOptions = (projects || []).map((p) => ({
			value: `construction_${p.value}`,
			content: `Стр: ${p.content}`,
			type: 'construction' as const,
		}));

		const architecturalOptions = (architecturalProjects || []).map((p) => ({
			value: `architectural_${p.value}`,
			content: `Арх:  ${p.content}`,
			type: 'architectural' as const,
		}));

		return [...constructionOptions, ...architecturalOptions];
	}, [projects, architecturalProjects]);

	const currentValue = useMemo(() => {
		if (currentProjectId) return `construction_${currentProjectId}`;
		if (currentArchProjectId) return `architectural_${currentArchProjectId}`;
		return null;
	}, [currentProjectId, currentArchProjectId]);

	const handleProjectChange = (value: string[]) => {
		const selected = value[0];

		if (!selected) {
			form.setValue('cashFlows.0.projectId', null);
			form.setValue('cashFlows.0.architecturalProjectId', null);
			return;
		}

		const [type, id] = selected.split('_') as [
			'construction' | 'architectural',
			string,
		];

		if (type === 'construction') {
			form.setValue('cashFlows.0.projectId', Number(id));
			form.setValue('cashFlows.0.architecturalProjectId', null);
		} else {
			form.setValue('cashFlows.0.architecturalProjectId', Number(id));
			form.setValue('cashFlows.0.projectId', null);
		}
	};

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) => {
				const baseCashFlow = data?.cashFlows?.[0];

				const transformedCashFlows = (data?.cashFlows ?? []).map((cf) => ({
					...cf,
					articleId: !isArticleDivide ? baseCashFlow?.articleId : cf.articleId,
					projectId: !isProjectDivide ? baseCashFlow?.projectId : cf.projectId,
					architecturalProjectId: !isProjectDivide
						? baseCashFlow?.architecturalProjectId
						: cf.architecturalProjectId,
				}));

				return createTransaction({
					data: {
						...data,
						cashFlows: transformedCashFlows,
						attachments: attachments.map((e, i) => ({
							order: i + 1,
							title: e.title,
							objectId: e.objectId,
						})),
					},
				});
			}}
		>
			<FormField required label="Дата оплаты">
				<DatePicker
					control={form.control}
					name="date"
					className="w-full"
					onUpdate={(e) => {
						const accrualDate = form.getValues('cashFlows.0.accrualDate');
						const date = form.getValues('date');

						if (!isDateDivide) {
							// form.setValue('cashFlows.0.accrualDate', e);
						}
					}}
				/>
			</FormField>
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
			<Show when={!isProjectDivide}>
				<div className="grid w-full grid-cols-5 gap-2">
					<FormField className="col-span-2" required label="Проект">
						<Select
							placeholder="Выберите связь"
							size="l"
							width="max"
							loading={isProjectLoading || isArchitecturalProjectLoading}
							value={currentValue ? [currentValue] : []}
							onUpdate={handleProjectChange}
							options={options}
							// label="Проект:"
							hasClear
							// renderOption={(opt) => {
							//   const type = opt.value.startsWith('construction_')
							//     ? 'Строительный'
							//     : 'Архитектурный';
							//   return <div>{type}: ${opt.content}</div>;
							// }}
						/>
					</FormField>
					{type === TransactionType.Income ? (
						<PaymentStageSelect
							projectId={projectId ?? undefined}
							architecturalProjectId={architecturalProjectId ?? undefined}
							control={form.control}
							name="cashFlows.0.paymentStageId"
							className="col-span-2"
						/>
					) : (
						<ProjectStageSelect
							projectId={projectId ?? undefined}
							disabled={!!architecturalProjectId}
							control={form.control}
							name="cashFlows.0.projectStageId"
							className="col-span-2"
						/>
					)}
					<Button
						onClick={() => {
							setIsProjectDivide(true);
							if (cashFlows.length === 1) {
								const part = form.getValues('amount') / 2;
								const cf = form.getValues('cashFlows.0');
								form.setValue('cashFlows.0.amount', part);

								appendCashFlow({
									amount: part,
									accrualDate: cf.accrualDate,
									projectId: cf.projectId,
									paymentStageId: cf.paymentStageId,
									projectStageId: cf.projectStageId,
									architecturalProjectId: cf.architecturalProjectId,
									articleId: cf.articleId,
									comment: cf.comment,
								});
							}
						}}
						size="l"
						view="outlined-info"
					>
						Разделить
					</Button>
				</div>
			</Show>
			<div className="grid w-full grid-cols-5 gap-2">
				<FormField
					className={cn({
						'col-span-2': !isArticleDivide,
						'col-span-5': isArticleDivide,
					})}
					required
					label="Сумма"
				>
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
				<Show when={!isArticleDivide}>
					<TransactionCategorySelect
						type={type}
						control={form.control}
						name="cashFlows.0.articleId"
						className="col-span-2"
					/>
					<Button
						onClick={() => {
							setIsArticleDivide(true);
							if (cashFlows.length === 1) {
								const part = form.getValues('amount') / 2;
								const cf = form.getValues('cashFlows.0');
								form.setValue('cashFlows.0.amount', part);

								appendCashFlow({
									amount: part,
									accrualDate: cf.accrualDate,
									projectId: cf.projectId,
									paymentStageId: cf.paymentStageId,
									projectStageId: cf.projectStageId,
									architecturalProjectId: cf.architecturalProjectId,
									articleId: cf.articleId,
									comment: cf.comment,
								});
							}
						}}
						size="l"
						view="outlined-info"
					>
						Разделить
					</Button>
				</Show>
			</div>
			{!isDateDivide && (
				<div
					className={cn('grid w-full  gap-2', {
						'grid-cols-5': !isDateDivide,
					})}
				>
					<FormField className="col-span-4" required label="Дата начисления">
						<DatePicker
							control={form.control}
							name="cashFlows.0.accrualDate"
							className="w-full"
							// onUpdate={(e) => {
							// 	if (!isDateDivide && e) {
							// 		form.setValue('cashFlows.0.accrualDate', e);
							// 	}
							// }}
						/>
					</FormField>

					<Button
						onClick={() => {
							setIsDateDivide(true);
							if (cashFlows.length === 1) {
								const part = form.getValues('amount') / 2;
								const cf = form.getValues('cashFlows.0');
								form.setValue('cashFlows.0.amount', part);

								appendCashFlow({
									amount: part,
									accrualDate: cf.accrualDate,
									projectId: cf.projectId,
									paymentStageId: cf.paymentStageId,
									projectStageId: cf.projectStageId,
									architecturalProjectId: cf.architecturalProjectId,
									articleId: cf.articleId,
									comment: cf.comment,
								});
							}
						}}
						size="l"
						view="outlined-info"
					>
						Разделить
					</Button>
				</div>
			)}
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

			{cashFlows.length > 1 && (
				<>
					<Divider />

					<Disclosure
						defaultExpanded
						summary={
							<div className="flex w-full items-center justify-between gap-2">
								<Text variant="subheader-2">
									Движение денежных средств (ДДС)
								</Text>
								<Tooltip content="Отменить распределение" openDelay={0}>
									<Button
										onClick={(e) => {
											e.stopPropagation();
											setIsArticleDivide(false);
											setIsDateDivide(false);
											setIsProjectDivide(false);
											form.setValue('cashFlows', [
												{
													amount: form.getValues('amount'),
													projectId,
													paymentStageId,
													architecturalProjectId,
													accrualDate: form.getValues('date'),
												},
											]);
										}}
										className="shrink-0"
									>
										<Icon data={Xmark} />
									</Button>
								</Tooltip>
							</div>
						}
					>
						<div className="pt-4">
							<div className="overflow-x-auto pb-2">
								<table className="w-full border-collapse border border-gray-200">
									<thead>
										<tr className="bg-gray-50 text-left text-sm">
											<th className="w-[160px] min-w-[140px] border border-gray-200 p-2">
												Сумма
											</th>
											{isDateDivide && (
												<th className="w-[160px] min-w-[140px] border border-gray-200 p-2">
													Дата начисления
												</th>
											)}
											{isArticleDivide && (
												<th className="w-[240px] min-w-[200px] border border-gray-200 p-2">
													Статья
												</th>
											)}
											{isProjectDivide && (
												<th className="w-[220px] min-w-[180px] border border-gray-200 p-2">
													Проект
												</th>
											)}
											{isProjectDivide && (
												<th className="w-[260px] min-w-[220px] border border-gray-200 p-2">
													Этап
												</th>
											)}
											<th className="w-[72px] border border-gray-200 p-2">
												Действия
											</th>
										</tr>
									</thead>
									<tbody>
										{cashFlows.map((cashFlow, index) => {
											const architecturalProjectId =
												cashFlow.architecturalProjectId;
											const projectId = cashFlow.projectId;

											return (
												<tr key={index} className="hover:bg-gray-50/50">
													<td className="border border-gray-200 p-2">
														<NumberInput
															control={form.control}
															name={`cashFlows.${index}.amount`}
															min={0}
															placeholder="Сумма"
															priceFormat
															className="w-full"
															onUpdate={(value) => {
																if (cashFlows.length === 1) {
																	form.setValue('amount', value);
																}
															}}
														/>
													</td>

													{isDateDivide && (
														<td className="border border-gray-200 p-2">
															<DatePicker
																control={form.control}
																name={`cashFlows.${index}.accrualDate`}
																placeholder="Дата"
																className="w-full"
															/>
														</td>
													)}

													{isArticleDivide && (
														<td className="border border-gray-200 p-2">
															<TransactionCategorySelect
																type={type}
																control={form.control}
																name={`cashFlows.${index}.articleId`}
																className="w-full"
															/>
														</td>
													)}

													{isProjectDivide && (
														<>
															<td className="border border-gray-200 p-2">
																<CashFlowRelation form={form} index={index} />
															</td>
															<td className="border border-gray-200 p-2">
																{type === TransactionType.Income ? (
																	<PaymentStageSelect
																		projectId={projectId ?? undefined}
																		architecturalProjectId={
																			architecturalProjectId ?? undefined
																		}
																		control={form.control}
																		name={`cashFlows.${index}.paymentStageId`}
																		className="w-full"
																	/>
																) : (
																	<ProjectStageSelect
																		projectId={projectId ?? undefined}
																		disabled={!!architecturalProjectId}
																		control={form.control}
																		name={`cashFlows.${index}.projectStageId`}
																		className="w-full"
																	/>
																)}
															</td>
														</>
													)}

													<td className="border border-gray-200 p-2">
														{cashFlows.length > 1 && (
															<Button
																size="l"
																view="outlined"
																className="mx-auto! flex! justify-center! w-full"
																onClick={() => {
																	form.setValue(
																		`cashFlows.${index - 1}.amount`,
																		cashFlow.amount +
																			cashFlows[index - 1].amount,
																	);
																	setIsArticleDivide(false);
																	setIsDateDivide(false);
																	setIsProjectDivide(false);
																	removeCashFlow(index);
																}}
															>
																<Icon data={TrashBin} className="h-4 w-4" />
															</Button>
														)}
													</td>
												</tr>
											);
										})}
									</tbody>
								</table>
							</div>
							<div className="mt-4 flex gap-2">
								{cashFlows.length <= 1 ? (
									<Button
										view="outlined-action"
										size="m"
										onClick={() => {
											const part = form.getValues('amount') / 2;
											form.setValue('cashFlows.0.amount', part);
											const cf = form.getValues('cashFlows.0');
											appendCashFlow({
												amount: part,
												accrualDate: cf.accrualDate,
												projectId: cf.projectId,
												paymentStageId: cf.paymentStageId,
												projectStageId: cf.projectStageId,
												architecturalProjectId: cf.architecturalProjectId,
												articleId: cf.articleId,
												comment: cf.comment,
											});
										}}
										className="shrink-0"
									>
										Разбить сумму
									</Button>
								) : (
									<Button
										view="outlined-action"
										size="m"
										onClick={() => {
											const amount = form.getValues('amount');
											const articleId = form.getValues('cashFlows.0.articleId');
											const remainingAmount =
												amount - cashFlows.reduce((a, b) => a + b.amount, 0);
											appendCashFlow({
												amount: remainingAmount,
												accrualDate: date
													? dayjs(date, 'DD.MM.YYYY').toDate()
													: new Date(),
												projectId: projectId,
												paymentStageId,
												architecturalProjectId: architecturalProjectId,
												articleId: articleId,
											});
										}}
										className="shrink-0"
									>
										Добавить строку
									</Button>
								)}
							</div>
						</div>
					</Disclosure>
					<Divider />
				</>
			)}
		</FormWrapper>
	);
}

export function CashFlowRelation({
	index,
	form,
}: {
	index: number;
	form: UseFormReturn<CreateTransactionDto>;
}) {
	const isMobile = useMobile();
	const { data: projects, isLoading: isProjectLoading } =
		useGetProjectOptions();
	const {
		data: architecturalProjects,
		isLoading: isArchitecturalProjectLoading,
	} = useGetArchitecturalProjectOptions();

	const currentProjectId = form.watch(`cashFlows.${index}.projectId`);
	const currentArchProjectId = form.watch(
		`cashFlows.${index}.architecturalProjectId`,
	);

	const options = useMemo(() => {
		const constructionOptions = (projects || []).map((p) => ({
			value: `construction_${p.value}`,
			content: `Стр: ${p.content}`,
			type: 'construction' as const,
		}));

		const architecturalOptions = (architecturalProjects || []).map((p) => ({
			value: `architectural_${p.value}`,
			content: `Арх:  ${p.content}`,
			type: 'architectural' as const,
		}));

		return [...constructionOptions, ...architecturalOptions];
	}, [projects, architecturalProjects]);

	const currentValue = useMemo(() => {
		if (currentProjectId) return `construction_${currentProjectId}`;
		if (currentArchProjectId) return `architectural_${currentArchProjectId}`;
		return null;
	}, [currentProjectId, currentArchProjectId]);

	const handleProjectChange = (value: string[]) => {
		const selected = value[0];

		if (!selected) {
			form.setValue(`cashFlows.${index}.projectId`, null);
			form.setValue(`cashFlows.${index}.architecturalProjectId`, null);
			return;
		}

		const [type, id] = selected.split('_') as [
			'construction' | 'architectural',
			string,
		];

		if (type === 'construction') {
			form.setValue(`cashFlows.${index}.projectId`, Number(id));
			form.setValue(`cashFlows.${index}.architecturalProjectId`, null);
		} else {
			form.setValue(`cashFlows.${index}.architecturalProjectId`, Number(id));
			form.setValue(`cashFlows.${index}.projectId`, null);
		}
	};

	return (
		<div className="flex w-full flex-col sm:w-[300px] sm:flex-row">
			<Select
				placeholder="Выберите связь"
				// pin={!isMobile ? 'round-brick' : undefined}
				size="l"
				width="max"
				loading={isProjectLoading || isArchitecturalProjectLoading}
				value={currentValue ? [currentValue] : []}
				onUpdate={handleProjectChange}
				options={options}
				// label="Проект:"
				hasClear
				// renderOption={(opt) => {
				//   const type = opt.value.startsWith('construction_')
				//     ? 'Строительный'
				//     : 'Архитектурный';
				//   return <div>{type}: ${opt.content}</div>;
				// }}
			/>
		</div>
	);
}

// function ProjectSelect({
// 	index,
// 	form,
// }: {
// 	index: number; // biome-ignore lint/suspicious/noExplicitAny: <explanation>
// 	form: UseFormReturn<CreateTransactionDto, any, undefined>;
// }) {
// 	const { data: projects, isLoading: isProjectLoading } =
// 		useGetProjectOptions();
// 	const {
// 		data: architecturalProjects,
// 		isLoading: isArchitecturalProjectLoading,
// 	} = useGetArchitecturalProjectOptions();

// 	const currentProjectId = form.watch(`cashFlows.${index}.projectId`);
// 	const currentArchProjectId = form.watch(
// 		`cashFlows.${index}.architecturalProjectId`,
// 	);

// 	const options = useMemo(() => {
// 		const constructionOptions = (projects || []).map((p) => ({
// 			value: `construction_${p.value}`,
// 			content: `Стр: ${p.content}`,
// 			type: 'construction' as const,
// 		}));

// 		const architecturalOptions = (architecturalProjects || []).map((p) => ({
// 			value: `architectural_${p.value}`,
// 			content: `Арх:  ${p.content}`,
// 			type: 'architectural' as const,
// 		}));

// 		return [...constructionOptions, ...architecturalOptions];
// 	}, [projects, architecturalProjects]);

// 	const currentValue = useMemo(() => {
// 		if (currentProjectId) return `construction_${currentProjectId}`;
// 		if (currentArchProjectId) return `architectural_${currentArchProjectId}`;
// 		return null;
// 	}, [currentProjectId, currentArchProjectId]);

// 	const handleProjectChange = (value: string[]) => {
// 		const selected = value[0];

// 		if (!selected) {
// 			form.setValue(`cashFlows.${index}.projectId`, null);
// 			form.setValue(`cashFlows.${index}.architecturalProjectId`, null);
// 			return;
// 		}

// 		const [type, id] = selected.split('_') as [
// 			'construction' | 'architectural',
// 			string,
// 		];

// 		if (type === 'construction') {
// 			form.setValue(`cashFlows.${index}.projectId`, Number(id));
// 			form.setValue(`cashFlows.${index}.architecturalProjectId`, null);
// 		} else {
// 			form.setValue(`cashFlows.${index}.architecturalProjectId`, Number(id));
// 			form.setValue(`cashFlows.${index}.projectId`, null);
// 		}
// 	};
// 	const isMobile = useMobile();
// 	return (
// 		<div className="flex w-full flex-col sm:w-[300px] sm:flex-row">
// 			<Select
// 				placeholder="Выберите связь"
// 				pin={!isMobile ? 'round-brick' : undefined}
// 				size="l"
// 				width="max"
// 				loading={isProjectLoading || isArchitecturalProjectLoading}
// 				value={currentValue ? [currentValue] : []}
// 				onUpdate={handleProjectChange}
// 				options={options}
// 				// label="Проект:"
// 				hasClear
// 				// renderOption={(opt) => {
// 				//   const type = opt.value.startsWith('construction_')
// 				//     ? 'Строительный'
// 				//     : 'Архитектурный';
// 				//   return <div>{type}: ${opt.content}</div>;
// 				// }}
// 			/>
// 		</div>
// 	);
// }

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
