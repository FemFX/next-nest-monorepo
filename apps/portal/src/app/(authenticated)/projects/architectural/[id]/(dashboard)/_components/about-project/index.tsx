'use client';

import { useCallback } from 'react';

import {
	DatePickerEditableField,
	EditableDefinitionList,
	SelectEditableField,
	TextAreaEditableField,
	TextInputEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetArchitecturalProject,
	useGetLabelsOnArchitecturalProject,
	useSetLabelsOnArchitecturalProject,
	useUpdateArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import {
	ArchitecturalProjectEntity,
	CounterpartyCategory,
} from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';
import { SingleWidget } from '@manage-easy/ui';

import { CounterpartyEditableField } from '@/app-configuration/editable-fields/counterparty';
import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import { PriorityLabel } from '@/app-configuration/labels/priority';
import { architecturalProjectStatusOptions } from '@/app-configuration/mappers/architectural-project-status';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import { useUser } from '@/components/providers/session.provider';
import { useAbility } from '@/lib/casl/components/ability.provider';

import { CompanyEditableField } from '@/app-configuration/editable-fields/company';
import { LabelSelect } from '@/app-configuration/form-controls/project-label';
import { ProjectLabel } from '@/components/project-label';
// import { ProjectsProperty } from '@/app/(authenticated)/projects/construction/[id]/(dashboard)/_components/about-project';
import { Link } from '@/components/ui/link';
import { OverflowList } from '@/components/ui/overflow-list';
import { routes } from '@/lib/routes';
import { Button, DropdownMenu, Text } from '@gravity-ui/uikit';
import { EmptyColumnSymbol } from '@manage-easy/data-table';
import { formatDateDefault } from '@manage-easy/utils';
import { ArchitecturalProjectNotesWidget } from './description-widget';
import { ArchitecturalProjectRequirementsWidget } from './requirements-widget';
import { ArchitecturalProjectSpecificationsWidget } from './specification-widget';

type FormState = NonNullable<ArchitecturalProjectEntity>;

export function AboutArchitecturalProjectWidget({
	architecturalProjectId,
	fullHeight,
}: {
	architecturalProjectId: number;
	fullHeight?: boolean;
}) {
	const user = useUser();
	const canChange =
		user.isAdmin || user.role === 'Director' || user.role === 'Manager';
	const { data: project } = useGetArchitecturalProject(architecturalProjectId);

	const { mutateAsync: updateProject, isPending } =
		useUpdateArchitecturalProject();

	const onSave = useCallback(
		async ({ client, company, ...values }: Partial<FormState>) => {
			await updateProject({
				id: architecturalProjectId,
				data: {
					...values,
					isArchived: false,
					clientId: client?.id,
					companyId: company?.id,
				},
			});
		},
		[architecturalProjectId, updateProject],
	);

	const ability = useAbility();

	return (
		<ScrollArea>
			<SingleWidget title="О проекте">
				<ScrollArea className={fullHeight ? '' : 'h-[400px]'} type="always">
					{project && (
						<EditableDefinitionList
							className="px-[20px] pb-3 pt-[16px]"
							responsive
							entity={project}
							onSave={onSave}
							isLoading={isPending}
							items={[
								// {
								// 	name: 'Название проекта',
								// 	content: canChange ? (
								// 		<ArchitecturalProjectTextField
								// 			name="projectTitle"
								// 			project={project}
								// 			title="Название проекта"
								// 			content={project.projectTitle}
								// 		/>
								// 	) : (
								// 		project.projectTitle
								// 	),
								// 	paths: ['projectTitle'],
								// },
								{
									name: 'Приоритет',
									content: project.priority ? (
										<PriorityLabel value={project.priority} />
									) : undefined,
									form: ability.can(
										'update',
										'ArchitecturalProject',
										'priority',
									) ? (
										<SelectEditableField<FormState>
											path="priority"
											options={priorityOptions}
										/>
									) : undefined,
									paths: ['priority'],
								},
								{
									name: 'Статус',
									content: project.status ? (
										<ArchitecturalProjectStatusLabel value={project.status} />
									) : undefined,
									form: ability.can(
										'update',
										'ArchitecturalProject',
										'status',
									) ? (
										<SelectEditableField<FormState>
											path="status"
											options={architecturalProjectStatusOptions}
										/>
									) : undefined,
									paths: ['status'],
								},
								{
									name: 'Название',
									content: project.title,
									form: canChange ? (
										<TextInputEditableField<FormState>
											name="title"
											path="title"
										/>
									) : (
										project.title
									),
									paths: ['title'],
								},
								{
									name: 'Описание',
									content: project.description,
									form: canChange ? (
										<TextAreaEditableField<FormState> path="description" />
									) : undefined,
									paths: ['description'],
								},

								// {
								// 	name: 'Итоговые характеристики',
								// 	content: project.specification,
								// 	form: canChange ? (
								// 		<TextAreaEditableField<FormState> path="specification" />
								// 	) : undefined,
								// 	paths: ['specification'],
								// },
								// {
								// 	name: 'Этажность',
								// 	content: canChange ? (
								// 		<StoreyField project={project} title="Этажность" />
								// 	) : project.storey ? (
								// 		storeyMapper[project.storey]
								// 	) : undefined,
								// 	paths: ['storey'],
								// },
								// {
								// 	name: 'Габариты',
								// 	content: canChange ? (
								// 		<SizeField project={project} />
								// 	) : project.length || project.width ? (
								// 		`${project.width} x ${project.length} м`
								// 	) : undefined,
								// 	paths: ['width', 'length'],
								// },
								{
									name: 'Заказчик',
									content: project.client?.title ? (
										<Link href={`/counterparties/${project.client.id}`}>
											{project.client.title}
										</Link>
									) : undefined,
									form: canChange ? (
										<CounterpartyEditableField<FormState>
											path="client.id"
											categories={[CounterpartyCategory.Client]}
										/>
									) : undefined,
									paths: ['client'],
								},
								{
									name: 'Компания',
									content: project.company ? (
										<Link href={routes.company(project.company.id)}>
											{project.company.title}
										</Link>
									) : (
										EmptyColumnSymbol
									),
									form: <CompanyEditableField<FormState> path="company.id" />,
									paths: ['company'],
								},
								// {
								// 	name: 'Площадь элементов в один этаж',
								// 	content: project.oneStoreyElementsArea
								// 		? `${project.oneStoreyElementsArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="oneStoreyElementsArea" />
								// 	) : undefined,
								// 	paths: ['oneStoreyElementsArea'],
								// },
								// {
								// 	name: 'Площадь крылец',
								// 	content: project.complexWallsArea
								// 		? `${project.complexWallsArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="complexWallsArea" />
								// 	) : undefined,
								// 	paths: ['complexWallsArea'],
								// },
								// {
								// 	name: 'Площадь террас',
								// 	content: project.terracesArea
								// 		? `${project.terracesArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="terracesArea" />
								// 	) : undefined,
								// 	paths: ['terracesArea'],
								// },
								// {
								// 	name: 'Площадь балконов',
								// 	content: project.balconiesArea
								// 		? `${project.balconiesArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="balconiesArea" />
								// 	) : undefined,
								// 	paths: ['balconiesArea'],
								// },
								// {
								// 	name: 'Площадь дома',
								// 	content: project.houseArea
								// 		? `${project.houseArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="houseArea" />
								// 	) : undefined,
								// 	paths: ['houseArea'],
								// },
								// {
								// 	name: 'Общая площадь',
								// 	content: project.commonArea
								// 		? `${project.commonArea} м²`
								// 		: undefined,
								// 	form: canChange ? (
								// 		<NumberInputEditableField<FormState> path="commonArea" />
								// 	) : undefined,
								// 	paths: ['commonArea'],
								// },
								// {
								// 	name: 'Кол-во спален',
								// 	content: canChange ? (
								// 		<ProjectNumberField
								// 			title="Кол-во спален"
								// 			name="bedrooms"
								// 			project={project}
								// 			content={project.bedrooms ?? undefined}
								// 		/>
								// 	) : (
								// 		(project.bedrooms ?? undefined)
								// 	),
								// 	paths: ['bedrooms'],
								// },
								// {
								// 	name: 'Кол-во сан. узлов',
								// 	content: canChange ? (
								// 		<ProjectNumberField
								// 			title="Кол-во сан. узлов"
								// 			name="bathrooms"
								// 			project={project}
								// 			content={project.bathrooms ?? undefined}
								// 		/>
								// 	) : (
								// 		(project.bathrooms ?? undefined)
								// 	),
								// 	paths: ['bathrooms'],
								// },
								// {
								// 	name: 'Кровля',
								// 	content: canChange ? (
								// 		<RoofField project={project} />
								// 	) : !project.roofType && project.roofColor ? undefined : (
								// 		`${project.roofType}${
								// 			project.roofColor
								// 				? project.roofType
								// 					? ` (${project.roofColor})`
								// 					: project.roofColor
								// 				: ''
								// 		}`
								// 	),
								// 	paths: ['roofType', 'roofColor'],
								// },
								// {
								// 	name: 'Технология строительства',
								// 	content: canChange ? (
								// 		<MaterialField
								// 			project={project}
								// 			title="Технология строительства"
								// 		/>
								// 	) : project.material ? (
								// 		<MaterialLabel value={project.material} />
								// 	) : undefined,
								// 	paths: ['material'],
								// },
								{
									name: 'Крайний срок',
									content: project.deadline
										? formatDateDefault(project.deadline)
										: undefined,
									form: <DatePickerEditableField<FormState> path="deadline" />,
									paths: ['deadline'],
								},
							]}
						/>
					)}
					<ProjectLabels projectId={architecturalProjectId} />

					{/* // TODO */}
					{/* <div className="flex flex-col gap-[8px] pt-[8px]">
					<div className="px-[20px] pb-[16px]">
				<ProjectsProperty  />
					</div>
				</div> */}
				</ScrollArea>
			</SingleWidget>

			<ArchitecturalProjectNotesWidget
				projectId={architecturalProjectId}
				className="mt-3"
			/>

			<ArchitecturalProjectRequirementsWidget
				projectId={architecturalProjectId}
				className="mt-3"
			/>

			<ArchitecturalProjectSpecificationsWidget
				projectId={architecturalProjectId}
				className="mt-3"
			/>
		</ScrollArea>
	);
}

function ProjectLabels({ projectId }: { projectId: number }) {
	const { data: labels } = useGetLabelsOnArchitecturalProject(projectId);
	const { mutateAsync: setLabels } = useSetLabelsOnArchitecturalProject();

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
													architecturalProjectId={projectId}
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
