'use client';

import { useCallback } from 'react';

import {
	DatePickerEditableField,
	EditableDefinitionList,
	NumberInputEditableField,
	TextAreaEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetLabelsOnProject,
	useGetProject,
	useSetLabelsOnProject,
	useUpdateProject,
} from '@manage-easy/sdk/hooks/projects';
import {
	CounterpartyCategory,
	type ProjectEntity,
} from '@manage-easy/sdk/types';

import { CounterpartyEditableField } from '@/app-configuration/editable-fields/counterparty';
import { LabelSelect } from '@/app-configuration/form-controls/project-label';
import { AddressField } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/editable-fields/address';
import { ProjectNumberField } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/editable-fields/number-input';
import { SignedAtField } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/editable-fields/signedAt';
import { ProjectTextField } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/editable-fields/text-input';
import { ProjectCadastralNumberProperty } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project/properties/cadastral-number';
import { ProjectLabel } from '@/components/project-label';
import { OverflowList } from '@/components/ui/overflow-list';
import { Section } from '@/components/ui/section';
import { Button, Card, DropdownMenu, Text } from '@gravity-ui/uikit';
import { declineWord } from '@manage-easy/decline-word';
import { formatDateDefault, formatPrice } from '@manage-easy/utils';

type FormState = NonNullable<Omit<ProjectEntity, 'contacts'>>;

export function ProjectSettingsInner({ projectId }: { projectId: number }) {
	const { data: project } = useGetProject(projectId);
	const { mutateAsync: updateProject, isPending } = useUpdateProject();

	const onSave = useCallback(
		async ({ client, ...values }: Partial<FormState>) => {
			await updateProject({
				id: projectId,
				data: {
					...values,
					clientId: client?.id ?? undefined,
				},
			});
		},
		[projectId, updateProject],
	);

	return (
		<div className="flex flex-col gap-[16px]">
			<Card
				view="raised"
				className="sticky top-0 z-[100] flex w-full items-center justify-between gap-[16px] px-[16px] py-[12px]"
			>
				<Text variant="subheader-3">Настройки проекта</Text>
			</Card>

			<Card view="raised" className="py-5">
				<Section title="Основное">
					{project && (
						<EditableDefinitionList
							className="px-[20px] py-[16px]"
							entity={project}
							onSave={onSave}
							isLoading={isPending}
							nameMaxWidth={225}
							items={[
								//   priority Priority      @default(Normal)
								//   status   ProjectStatus @default(Draft)
								//   architecturalProjectId Int                  @unique @map("architectural_project_id")
								{
									name: 'Название',
									content: project.title,
									form: <TextInputEditableField<FormState> path="title" />,
									paths: ['title'],
								},
								{
									name: 'Описание',
									content: project.description,
									form: <TextAreaEditableField<FormState> path="description" />,
									paths: ['description'],
								},
								{
									name: 'Крайний срок',
									content: project.deadline
										? formatDateDefault(project.deadline)
										: undefined,
									form: <DatePickerEditableField<FormState> path="deadline" />,
									paths: ['deadline'],
								},
								{
									name: 'Заказчик',
									content: project.client?.title,
									form: (
										<CounterpartyEditableField<FormState>
											categories={[CounterpartyCategory.Client]}
											path="client.id"
										/>
									),
									paths: ['client'],
								},
								{
									name: 'Адрес объекта',
									content: <AddressField project={project} />,
									paths: [
										'address',
										'latitude',
										'longitude',
										'distanceFromMKAD',
									],
								},
								{
									name: 'Кадастровый номер',
									content: (
										<ProjectTextField
											title="Кадастровый номер"
											project={project}
											name="cadastralNumber"
											content={
												<ProjectCadastralNumberProperty
													cadastralNumber={project.cadastralNumber}
												/>
											}
										/>
									),
									paths: ['cadastralNumber'],
								},
							]}
						/>
					)}
				</Section>
			</Card>
			<Card view="raised" className="py-5">
				<ProjectLabels projectId={projectId} />
			</Card>
			<Card view="raised" className="py-5">
				<Section title="Договор">
					{project && (
						<EditableDefinitionList
							className="px-[20px] py-[16px]"
							entity={project}
							onSave={onSave}
							isLoading={isPending}
							nameMaxWidth={225}
							items={[
								{
									name: 'Дата подписания',
									content: (
										<SignedAtField
											project={project}
											title="Дата подписания договора"
										/>
									),
									paths: ['contractSignedDate'],
								},
								{
									name: 'Стоимость по договору',
									content: (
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
									),
									paths: ['contractAmount'],
								},
								{
									name: 'Номер договора',
									content: project.contractNumber,
									form: (
										<TextInputEditableField<FormState>
											name="contractNumber"
											placeholder="Номер договора"
											path="contractNumber"
										/>
									),
									paths: ['contractNumber'],
								},
								{
									name: 'Длительность по договору',
									content: `${project.contractDuration} ${declineWord(
										project.contractDuration,
										{ base: 'д', one: 'ень', two: 'ня', five: 'ней' },
									)}`,
									form: (
										<NumberInputEditableField<FormState>
											name="contractDuration"
											placeholder="Длительность договора"
											path="contractDuration"
										/>
									),
									paths: ['contractDuration'],
								},
							]}
						/>
					)}
				</Section>
			</Card>
		</div>
	);
}

function ProjectLabels({ projectId }: { projectId: number }) {
	const { data: labels } = useGetLabelsOnProject(projectId);
	const { mutateAsync: setLabels } = useSetLabelsOnProject();

	const labelIds = (labels ?? [])
		.filter((l) => !l.isSystem)
		.map((l) => l.id.toString());

	return (
		<>
			<div className="flex w-full items-center gap-2 px-[20px]">
				<Text variant="subheader-2">Метки</Text>
				<div className="max-w-[500px]! w-full">
					<LabelSelect
						defaultValue={labelIds}
						value={labelIds}
						size="m"
						onSuccess={(data) =>
							setLabels({
								projectId,
								data: { labelIDs: [...labelIds.map(Number), data.id] },
							})
						}
						multiple={true}
						onUpdate={async (e) => {
							await setLabels({
								projectId,
								data: { labelIDs: e.map(Number) },
							});
						}}
					/>
				</div>
			</div>
			<div className="px-[20px] py-[16px]">
				<div className="flex items-center">
					<div className="max-w-[450px]">
						{labels && labels.length > 0 && (
							<OverflowList
								className="flex items-center gap-3"
								items={labels ?? []}
								// overflowRenderer={(items) => <Button>+ {items.length}</Button>}

								overflowRenderer={(items) => (
									<DropdownMenu
										items={items.map((item) => ({
											className: 'mt-1',
											action: () => {},
											text: (
												<ProjectLabel
													labelId={item.id}
													projectId={projectId}
													key={item.id}
													color={item.color}
													title={item.title}
												/>
											),
										}))}
										// popupProps={{
										// 	placement: 'top-start',
										// }}
										renderSwitcher={(props) => (
											<Button className="g-avatarStack__moreButton" {...props}>
												+ {items.length}
											</Button>
										)}
									/>
								)}
								itemRenderer={(label) => (
									<ProjectLabel
										labelId={label.id}
										projectId={projectId}
										key={label.id}
										color={label.color}
										title={label.title}
									/>
								)}
							/>
						)}
					</div>
				</div>
			</div>
		</>
	);
}
