'use client';
import { useState } from 'react';

import {
	DatePicker,
	NumberInput,
	TextInput,
	useFieldArray,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { CreatePaymentStageDto } from '@manage-easy/sdk/types';
import { createPaymentStageDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { TrashBin } from '@gravity-ui/icons';
import {
	Button,
	Disclosure,
	Divider,
	Icon,
	Select,
	Text,
} from '@gravity-ui/uikit';
import {
	NumberInput as BaseNumberInput,
	Show,
} from '@manage-easy/gravity-ui-extended';
import { useCreatePaymentStage } from '@manage-easy/sdk/hooks/paymentStages';
import { formatPrice } from '@manage-easy/utils';
import { ArchitecturalProjectSelect } from '../form-controls-hooked/architectural-project';
import { ProjectSelect } from '../form-controls-hooked/project';
import { ProjectStageSelect } from '../form-controls-hooked/project-stage';

export function CreatePaymentStageForm({
	onSuccess,
	projectId: initialProjectId,
	architecturalProjectId: initialArchitecturalProjectId,
}: {
	onSuccess?: () => void;
	projectId?: number;
	architecturalProjectId?: number;
}) {
	const [groupType, setGroupType] = useState<
		'construction' | 'architectural' | undefined
	>(
		initialProjectId
			? 'construction'
			: initialArchitecturalProjectId
				? 'architectural'
				: undefined,
	);
	const form = useForm<CreatePaymentStageDto>({
		resolver: zodResolver(createPaymentStageDtoSchema),
		mode: 'onChange',
		defaultValues: {
			title: '',
			projectId: initialProjectId,
			architecturalProjectId: initialArchitecturalProjectId,
			projectStages: [],
		},
	});

	const { mutateAsync: createPaymentStage } = useCreatePaymentStage({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	const projectStages = form.watch('projectStages') ?? [];

	const totalPercent = projectStages.reduce(
		(sum, stage) => sum + (stage.percent || 0),
		0,
	);

	const {
		append: appendProjectStage,
		remove: removeProjectStage,
		update: updateProjectStage,
	} = useFieldArray({
		control: form.control,
		name: 'projectStages',
	});
	// function handlePercentChange(index: number, value: number) {
	// 	const stages = [...projectStages];
	// 	stages[index].percent = value;

	// 	const total = stages.reduce((sum, stage) => sum + stage.percent, 0);
	// 	if (total > 100) {
	// 		const overflow = total - 100;
	// 		stages[index].percent -= overflow;
	// 	}

	// 	form.setValue('projectStages', stages);
	// }
	return (
		<FormWrapper
			form={form}
			disabled={totalPercent > 100}
			onSubmit={(data) =>
				createPaymentStage({
					data,
				})
			}
		>
			<FormField label="Дата" required>
				<DatePicker className="w-full" control={form.control} name="date" />
			</FormField>
			<FormField label="Сумма" required>
				<NumberInput
					control={form.control}
					name="amount"
					priceFormat
					placeholder={formatPrice(100000)}
				/>
			</FormField>
			<FormField label="Название" required>
				<TextInput
					control={form.control}
					name="title"
					placeholder="Оплата за фундамент"
				/>
			</FormField>

			<Divider />
			<div className="flex w-full items-center justify-between">
				<Text variant="subheader-2">Группа</Text>
			</div>
			<div className="grid grid-cols-2">
				<Select
					multiple={false}
					value={groupType ? [groupType] : undefined}
					onUpdate={(e) => {
						if (e[0] === 'construction') {
							form.setValue('architecturalProjectId', null);
						}
						if (e[0] === 'architectural') {
							form.setValue('projectId', null);
						}

						setGroupType(e[0] as 'construction' | 'architectural');
					}}
					pin="round-brick"
					size="l"
					placeholder="Выберите тип группы"
					options={[
						{
							value: 'construction',
							content: 'Строительный проект',
						},
						{
							value: 'architectural',
							content: 'Архитектурный проект',
						},
					]}
				/>
				{/* <FormField label="Проект"> */}
				{groupType === 'construction' && (
					<ProjectSelect
						pin="brick-round"
						control={form.control}
						name="projectId"
						hasClear
						onUpdate={(e) => {
							form.setValue('projectId', e ? Number(e) : null);
						}}
					/>
				)}
				<Show when={!groupType}>
					<Select width="max" size="l" pin="brick-round" />
				</Show>
				{/* </FormField> */}
				{/* <FormField label="Арх. проект"> */}
				{groupType === 'architectural' && (
					<ArchitecturalProjectSelect
						pin="brick-round"
						control={form.control}
						name="architecturalProjectId"
						hasClear
						onUpdate={(e) => {
							form.setValue('architecturalProjectId', e ? Number(e) : null);
						}}
					/>
				)}
				{/* </FormField> */}
			</div>
			<Divider />
			{projectStages.length > 0 && (
				<div
					className={
						totalPercent !== 100
							? 'text-red-500 font-bold'
							: 'text-green-500 font-bold'
					}
				>
					Распределено {totalPercent}% из 100%
				</div>
			)}
			<Disclosure
				defaultExpanded
				summary={
					<div className="flex w-full items-center justify-between gap-2">
						<Text variant="subheader-2">Распределение по этапам</Text>
					</div>
				}
			>
				<div className="pt-4">
					<div className="overflow-x-auto pb-2">
						<Show when={projectStages.length > 0}>
							<table className="w-full border-collapse border border-gray-200">
								<thead>
									<tr className="bg-gray-50 text-left text-sm">
										<th className="w-[160px] border border-gray-200 p-2">
											Процент
										</th>
										<th className="border border-gray-200 p-2">Этап</th>
										<th className="w-[72px] border border-gray-200 p-2">
											Действия
										</th>
									</tr>
								</thead>
								<tbody>
									{projectStages.map((projectStage, index) => {
										const percent = form.watch(
											`projectStages.${index}.percent`,
										);
										return (
											<tr key={index} className="hover:bg-gray-50/50">
												<td className="border border-gray-200 p-2">
													<BaseNumberInput
														// control={form.control}
														name={`projectStages.${index}.percent`}
														min={0}
														max={100}
														value={percent}
														onUpdate={(value) => {
															if (value) {
																if (value > 100) {
																	form.setValue(
																		`projectStages.${index}.percent`,
																		100,
																	);
																} else {
																	form.setValue(
																		`projectStages.${index}.percent`,
																		value,
																	);
																}
															}

															// if (value) {
															// 	const remaining =
															// 		100 -
															// 		(totalPercent -
															// 			(projectStages[index].percent || 0));
															// 	console.log({ remaining });

															// 	form.setValue(
															// 		`projectStages.${index}.percent`,
															// 		value,
															// 	);
															// 	if (value > remaining) {
															// 		console.log({ value, remaining });

															// 		return form.setValue(
															// 			`projectStages.${index}.percent`,
															// 			remaining,
															// 		);
															// 	}
															// }
														}}
														placeholder="Процент"
														className="w-full"
													/>
												</td>
												<td className="border border-gray-200 p-2">
													<ProjectStageSelect
														control={form.control}
														name={`projectStages.${index}.projectStageId`}
														className="w-full"
													/>
												</td>
												<td className="border border-gray-200 p-2">
													{projectStages.length > 1 && (
														<Button
															size="l"
															view="outlined"
															className="mx-auto! flex! justify-center! w-full"
															onClick={() => {
																removeProjectStage(index);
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
						</Show>
						<Button
							disabled={totalPercent >= 100}
							view="outlined-action"
							size="m"
							onClick={() => {
								appendProjectStage({
									// @ts-ignore
									projectStageId: null,
								});
							}}
							className="mt-2 shrink-0"
						>
							Добавить строку
						</Button>
					</div>
				</div>
			</Disclosure>
		</FormWrapper>
	);
}
