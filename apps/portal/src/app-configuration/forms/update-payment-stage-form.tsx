import { useEffect } from 'react';

import {
	DatePicker,
	NumberInput,
	TextInput,
	useFieldArray,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { type UpdatePaymentStageDto } from '@manage-easy/sdk/types';
import { updatePaymentStageDtoSchema } from '@manage-easy/sdk/zod';

import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';
import { TrashBin } from '@gravity-ui/icons';
import { Button, Disclosure, Divider, Icon, Text } from '@gravity-ui/uikit';
import {
	NumberInput as BaseNumberInput,
	Show,
} from '@manage-easy/gravity-ui-extended';
import {
	useGetPaymentStage,
	useUpdatePaymentStage,
} from '@manage-easy/sdk/hooks/paymentStages';
import { ProjectStageSelect } from '../form-controls-hooked/project-stage';

export function UpdatePaymentStageForm({
	onSuccess,
	id,
}: {
	id: number;
	onSuccess?: () => void;
}) {
	const { data } = useGetPaymentStage(id);
	const form = useForm<UpdatePaymentStageDto>({
		resolver: zodResolver(updatePaymentStageDtoSchema),
		mode: 'onChange',
		defaultValues: {},
	});

	const { mutateAsync: updatePlanPayment } = useUpdatePaymentStage({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});

	useEffect(() => {
		if (data) {
			form.setValue('title', data.title);
			form.setValue('amount', data.amount);
			form.setValue('date', data.date);
			form.setValue('projectId', data.projectId);
			form.setValue('architecturalProjectId', data.architecturalProjectId);
			form.setValue('projectStages', data.projectStages);
		}
	}, [data, form]);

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

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				updatePlanPayment({
					data,
					id,
				})
			}
		>
			<FormField label="Название" required>
				<TextInput control={form.control} name="title" />
			</FormField>
			<FormField label="Дата платежа" required>
				<DatePicker className="w-full" control={form.control} name="date" />
			</FormField>
			<FormField label="Сумма платежа" required>
				<NumberInput control={form.control} name="amount" priceFormat />
			</FormField>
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
