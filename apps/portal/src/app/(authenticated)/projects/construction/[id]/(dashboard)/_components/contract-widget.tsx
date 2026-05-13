'use client';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { declineWord } from '@manage-easy/decline-word';
import {
	EditableDefinitionList,
	NumberInputEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetProject,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import { ProjectEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';
import { useCallback } from 'react';
import { ProjectNumberField } from './about-project/editable-fields/number-input';
import { SignedAtField } from './about-project/editable-fields/signedAt';
import { ProjectSupplementaryAgreementProperty } from './about-project/properties/supplementary-agreements';

type FormState = ProjectEntity;

export function ContractWidget({
	projectId,
	className,
}: { projectId: number; className?: string }) {
	const { data } = useGetProject(projectId, {
		query: {
			select: (data) => ({
				id: data.id,
				contractDeadline: data.contractDeadline,
				contractSignedDate: data.contractSignedDate,
				amount: data.amount,
				contractAmount: data.contractAmount,
				contractDuration: data.contractDuration,
				contractNumber: data.contractNumber,
				realDeadline: data.realDeadline,
			}),
		},
	});
	const project = data as ProjectEntity;
	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	const onSave = useCallback(
		async (values: Partial<FormState>) => {
			await updateProject({
				id: projectId,
				data: {
					...values,
					clientId: values.client?.id ?? undefined,
				},
			});
		},
		[projectId, updateProject],
	);
	const ability = useAbility();
	if (!project) return null;

	return (
		<SingleWidget title="Договор" className={className}>
			{project && (
				<>
					<EditableDefinitionList
						className="px-[20px] pt-[16px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={225}
						items={[
							{
								name: 'Дата подписания',
								content:
									ability.can('update', 'Project', 'contractSignedDate') &&
									!project.isContractSigned &&
									!project.isContractSigned ? (
										<SignedAtField
											project={project}
											title="Дата подписания договора"
										/>
									) : project.contractSignedDate ? (
										formatDateDefault(project.contractSignedDate)
									) : undefined,
								paths: ['contractSignedDate'],
							},
							{
								name: 'Стоимость по договору',
								content:
									ability.can('update', 'Project', 'contractAmount') &&
									!project.isContractSigned ? (
										<ProjectNumberField
											name="contractAmount"
											project={project}
											title="Стоимость договора"
											priceFormat
											content={
												project.contractAmount
													? formatPrice(project.contractAmount)
													: undefined
											}
										/>
									) : project.contractAmount ? (
										formatPrice(project.contractAmount)
									) : undefined,
								paths: ['contractAmount'],
							},
							{
								name: 'Номер договора',
								content: project.contractNumber ?? EmptyColumnSymbol,
								...(ability.can('update', 'Project', 'contractNumber') &&
								!project.isContractSigned
									? {
											form: (
												<TextInputEditableField<FormState>
													name="contractNumber"
													placeholder="Номер договора"
													path="contractNumber"
												/>
											),
										}
									: {}),
								paths: ['contractNumber'],
							},
							{
								name: 'Длительность договора',
								content: `${project.contractDuration} ${declineWord(
									project.contractDuration,
									{ base: 'д', one: 'ень', two: 'ня', five: 'ней' },
								)}`,
								...(ability.can('update', 'Project', 'contractDuration') &&
								!project.isContractSigned
									? {
											form: (
												<NumberInputEditableField<FormState>
													name="contractDuration"
													placeholder="Длительность договора"
													path="contractDuration"
												/>
											),
										}
									: {}),
								paths: ['contractDuration'],
							},
							{
								name: 'Крайний срок по договору',
								content: project.contractDeadline
									? formatDateDefault(project.contractDeadline)
									: undefined,
								paths: ['contractDeadline'],
							},
						]}
					/>
					<EditableDefinitionList
						className="px-[20px] py-[8px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={225}
						direction="vertical"
						items={[
							{
								name: 'Дополнительные соглашения',
								content: (
									<ProjectSupplementaryAgreementProperty
										projectId={projectId}
									/>
								),
							},
						]}
					/>
					<EditableDefinitionList
						className="px-[20px] pb-[16px]"
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						nameMaxWidth={225}
						items={[
							{
								name: 'Стоимость с учетом ДС',
								content: project.amount
									? formatPrice(project.amount)
									: undefined,
							},
						]}
					/>
				</>
			)}
		</SingleWidget>
	);
}
