'use client';
import { useState } from 'react';

import {
	DatePicker,
	NumberInput,
	TextInput,
	zodResolver,
} from '@manage-easy/hook-forms';
import { FormField, TextArea } from '@manage-easy/hook-forms';
import { useForm } from '@manage-easy/hook-forms';
import { useCreatePlanPayment } from '@manage-easy/sdk/hooks/planPayments';
import {
	type CreatePlanPaymentDto,
	PlanPaymentType,
} from '@manage-easy/sdk/types';
import { createPlanPaymentDtoSchema } from '@manage-easy/sdk/zod';

import type { PreviewAttachment } from '@/components/(attachments)/attachment-preview-card';
import { AttachmentsPreviewSection } from '@/components/(attachments)/attachments-preview-section';
import { FormWrapper } from '@/components/ui/dialogs/form-wrapper';

import { Divider, Select, Text } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import { formatPrice } from '@manage-easy/utils';
import { ArchitecturalProjectSelect } from '../form-controls-hooked/architectural-project';
import { ProjectSelect } from '../form-controls-hooked/project';
import { ProjectAgreementSelect } from '../form-controls-hooked/project-agreements';
import { SupplyOrderSelect } from '../form-controls-hooked/supply-order';
import { WorkActSelect } from '../form-controls-hooked/work-act';

type RelationType =
	| 'projectContract'
	| 'architecturalProjectContract'
	| 'workAct'
	| 'supplyOrder'
	| 'projectAgreement';

export function CreatePlanPaymentForm({
	onSuccess,
	projectId: initialProjectId,
	architecturalProjectId: initialArchitecturalProjectId,
	orderId: initialOrderId,
	workActId: initialWorkActId,
	projectAgreementId: initialProjectAgreementId,
	projectContractId: initialProjectContractId,
	architecturalProjectContractId: initialArchitecturalProjectContractId,
	type,
}: {
	onSuccess?: () => void;
	projectId?: number;
	architecturalProjectId?: number;
	orderId?: number;
	workActId?: number;
	projectAgreementId?: number;
	projectContractId?: number;
	architecturalProjectContractId?: number;
	type: PlanPaymentType;
}) {
	const [attachments, setAttachments] = useState<PreviewAttachment[]>([]);
	const [groupType, setGroupType] = useState<
		'construction' | 'architectural' | undefined
	>(
		initialProjectId
			? 'construction'
			: initialArchitecturalProjectId
				? 'architectural'
				: undefined,
	);
	const [relationType, setRelationType] = useState<RelationType | null>(null);
	const form = useForm<CreatePlanPaymentDto>({
		resolver: zodResolver(createPlanPaymentDtoSchema),
		mode: 'onChange',
		defaultValues: {
			description: '',
			attachments: [],
			projectId: initialProjectId,
			architecturalProjectId: initialArchitecturalProjectId,
			supplyOrderId: initialOrderId,
			workActId: initialWorkActId,
			projectAgreementId: initialProjectAgreementId,
			projectContractId: initialProjectContractId,
			architecturalProjectContractId: initialArchitecturalProjectContractId,
			type,
		},
	});

	const { mutateAsync: createPlanPayment } = useCreatePlanPayment({
		mutation: {
			onSuccess: async () => {
				form.reset();
				onSuccess?.();
			},
		},
	});
	const projectId = form.watch('projectId');
	const architecturalProjectId = form.watch('architecturalProjectId');
	const fieldsToReset = [
		'projectContractId',
		'projectAgreementId',
		'supplyOrderId',
		'workActId',
	] as const;
	function resetOtherFields(selectedField?: keyof CreatePlanPaymentDto) {
		for (const field of fieldsToReset) {
			if (field !== selectedField) {
				form.setValue(field, null);
			}
		}
	}

	return (
		<FormWrapper
			form={form}
			onSubmit={(data) =>
				createPlanPayment({
					data: { ...data, attachments },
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
			<FormField label="Примечание" required>
				<TextArea
					control={form.control}
					name="description"
					minRows={3}
					placeholder="При уведомлении об окончании работ по изготовлению фундамента"
				/>
			</FormField>

			{!initialOrderId &&
				!initialWorkActId &&
				!initialProjectAgreementId &&
				!initialProjectContractId &&
				!initialArchitecturalProjectContractId && (
					<>
						<Divider />
						<div className="flex w-full items-center justify-between">
							<Text variant="subheader-2">Группа</Text>
						</div>
						<div className="grid grid-cols-2">
							<Select
								multiple={false}
								value={groupType ? [groupType] : undefined}
								onUpdate={(e) => {
									setRelationType(null);
									if (e[0] === 'construction') {
										form.setValue('architecturalProjectId', null);
									}
									if (e[0] === 'architectural') {
										form.setValue('projectId', null);
									}
									for (const field of fieldsToReset) {
										form.setValue(field, null);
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
										resetOtherFields();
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
										resetOtherFields();
										form.setValue(
											'architecturalProjectId',
											e ? Number(e) : null,
										);
									}}
								/>
							)}
							{/* </FormField> */}
						</div>
						<Show when={projectId || architecturalProjectId}>
							<Divider />
							<div className="flex w-full items-center justify-between">
								<Text variant="subheader-2">Связь</Text>
							</div>
							<div className="grid grid-cols-2">
								<Select
									key={`${groupType}-${relationType}`}
									placeholder="Выберите тип связи"
									size="l"
									hasClear
									multiple={false}
									onUpdate={(e) => {
										resetOtherFields();
										setRelationType(e[0] as RelationType);
									}}
									value={relationType ? [relationType] : undefined}
									options={[
										{
											value: 'projectContract',
											content: 'Договор подряда',
											disabled: !projectId,
										},
										{
											value: 'projectAgreement',
											content: 'Доп. соглашение',
											disabled: !projectId,
										},
										{
											value: 'supplyOrder',
											content: 'Заказ',
											disabled: !projectId,
										},
										{
											value: 'workAct',
											content: 'Акт работ',
											disabled: !projectId,
										},
										{
											value: 'architecturalProjectContract',
											content: 'Договор на проектирование',
											disabled: !architecturalProjectId,
										},
									]}
									pin="round-brick"
								/>

								{projectId && (
									<>
										<Show when={relationType === 'projectContract'}>
											<ProjectSelect
												pin="brick-round"
												control={form.control}
												name="projectContractId"
												hasClear
												onUpdate={(e) => {
													form.setValue(
														'projectContractId',
														e ? Number(e) : null,
													);
													resetOtherFields('projectContractId');
												}}
											/>
										</Show>
										<Show when={relationType === 'projectAgreement'}>
											<ProjectAgreementSelect
												pin="brick-round"
												control={form.control}
												name="projectAgreementId"
												hasClear
												onUpdate={(e) => {
													form.setValue(
														'projectAgreementId',
														e ? Number(e) : null,
													);
													resetOtherFields('projectAgreementId');
												}}
											/>
										</Show>
										<Show when={relationType === 'supplyOrder'}>
											<SupplyOrderSelect
												pin="brick-round"
												projectId={projectId}
												control={form.control}
												name="supplyOrderId"
												hasClear
												onUpdate={(e) => {
													form.setValue('supplyOrderId', e ? Number(e) : null);
													resetOtherFields('supplyOrderId');
												}}
											/>
										</Show>
										<Show when={relationType === 'workAct'}>
											<WorkActSelect
												pin="brick-round"
												projectId={projectId}
												control={form.control}
												name="workActId"
												hasClear
												onUpdate={(e) => {
													form.setValue('workActId', e ? Number(e) : null);
													resetOtherFields('workActId');
												}}
											/>
										</Show>
									</>
								)}
								{architecturalProjectId && (
									<Show when={relationType === 'architecturalProjectContract'}>
										<ArchitecturalProjectSelect
											pin="brick-round"
											control={form.control}
											name="architecturalProjectContractId"
											hasClear
											onUpdate={(e) =>
												form.setValue(
													'architecturalProjectContractId',
													e ? Number(e) : null,
												)
											}
										/>
									</Show>
								)}
								<Show when={!relationType}>
									<Select width="max" size="l" pin="brick-round" />
								</Show>
							</div>
						</Show>
					</>
				)}
			<Divider />
			<AttachmentsPreviewSection
				attachments={attachments}
				setAttachments={setAttachments}
				limit={3}
			/>
		</FormWrapper>
	);
}
