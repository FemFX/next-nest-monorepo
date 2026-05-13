'use client';

import {
	EditableDefinitionList,
	SelectEditableField,
	TextAreaEditableField,
} from '@manage-easy/editable-fields';
import {
	useGetArchitecturalProject,
	useUpdateArchitecturalProject,
} from '@manage-easy/sdk/hooks/architecturalProjects';
import {
	ArchitecturalProjectEntity,
	CounterpartyCategory,
} from '@manage-easy/sdk/types';
import { useCallback } from 'react';

import { UnlinkArchitecturalProjectButton } from '@/app-configuration/create-buttons/unlink-architectural-project-button';
import { CounterpartyEditableField } from '@/app-configuration/editable-fields/counterparty';
import { ArchitecturalProjectStatusLabel } from '@/app-configuration/labels/architectural-project-status';
import { PriorityLabel } from '@/app-configuration/labels/priority';
import { architecturalProjectStatusOptions } from '@/app-configuration/mappers/architectural-project-status';
import { priorityOptions } from '@/app-configuration/mappers/priority';
import { ArchitecturalProjectTextField } from '@/app/(authenticated)/projects/architectural/[id]/(dashboard)/_components/about-project/editable-fields/text-input';
import { AuditTrailCard } from '@/components/(audit-trails)/audit-trail-card';
import { Link } from '@/components/ui/link';
import { useAbility } from '@/lib/casl/components/ability.provider';
import { routes } from '@/lib/routes';
import { Card, Text } from '@gravity-ui/uikit';
import { For } from '@manage-easy/gravity-ui-extended';
import { useGetAuditTrails } from '@manage-easy/sdk/hooks/auditTrails';
import { AuditableEntity } from '@manage-easy/sdk/types';
import { SingleWidget } from '@manage-easy/ui';
import { formatDateDefault } from '@manage-easy/utils';

type FormState = NonNullable<ArchitecturalProjectEntity>;

export function AboutArchitecturalProjectWidget({
	projectId,
	architecturalProjectId,
}: {
	projectId: number;
	architecturalProjectId: number;
}) {
	return (
		<AboutArchitecturalProjectWidgetInner
			projectId={projectId}
			architecturalProjectId={architecturalProjectId}
		/>
	);
}

function AboutArchitecturalProjectWidgetInner({
	architecturalProjectId,
	projectId,
}: { architecturalProjectId: number; projectId: number }) {
	const { data: project } = useGetArchitecturalProject(architecturalProjectId);
	const { data } = useGetAuditTrails({
		entityId: architecturalProjectId,
		entityType: AuditableEntity.ArchitecturalProject,
	});

	const { mutateAsync: updateProject, isPending } =
		useUpdateArchitecturalProject();

	const onSave = useCallback(
		async ({ client, ...values }: Partial<FormState>) => {
			await updateProject({
				id: architecturalProjectId,
				data: {
					...values,
					isArchived: false,
					clientId: client?.id,
				},
			});
		},
		[architecturalProjectId, updateProject],
	);

	const ability = useAbility();

	return (
		<div className="flex w-full flex-col gap-[12px]">
			<Card view="raised" className="sticky top-0 z-[100] py-[16px]">
				<div className="flex w-full items-center justify-between px-[20px]">
					<Text variant="subheader-3">{project?.title ?? 'Загрузка...'}</Text>

					<UnlinkArchitecturalProjectButton
						projectId={projectId}
						architecturalProjectId={architecturalProjectId}
					/>
				</div>
			</Card>

			<SingleWidget title="Основные данные">
				{project && (
					<EditableDefinitionList
						className="px-[20px] py-[16px]"
						responsive
						entity={project}
						onSave={onSave}
						isLoading={isPending}
						items={[
							{
								name: 'Название проекта',
								content: ability.can(
									'update',
									'ArchitecturalProject',
									'title',
								) ? (
									<ArchitecturalProjectTextField
										name="title"
										project={project}
										title="Название проекта"
										content={project.title}
									/>
								) : (
									project.title
								),
								paths: ['title'],
							},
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
							// {
							// 	name: 'Технология строительства',
							// 	content: ability.can(
							// 		'update',
							// 		'ArchitecturalProject',
							// 		'material',
							// 	) ? (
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
								name: 'Крайний срок',
								content: project.deadline
									? formatDateDefault(project.deadline)
									: undefined,
								paths: ['deadline'],
							},
							{
								name: 'Описание',
								content: project.description,
								form: ability.can(
									'update',
									'ArchitecturalProject',
									'description',
								) ? (
									<TextAreaEditableField<FormState> path="description" />
								) : undefined,
								paths: ['description'],
							},
							// {
							// 	name: 'Этажность',
							// 	content: <Label>{storeyMapper[project.storey]}</Label>,
							// 	form: ability.can(
							// 		'update',
							// 		'ArchitecturalProject',
							// 		'storey',
							// 	) ? (
							// 		<SelectEditableField<FormState>
							// 			options={storeyOptions}
							// 			path="storey"
							// 		/>
							// 	) : undefined,
							// 	paths: ['storey'],
							// },
							{
								name: 'Заказчик',
								content: project.client?.title ? (
									<Link href={routes.counterparty(project.client.id)}>
										{project.client.title}
									</Link>
								) : undefined,
								form: ability.can(
									'update',
									'ArchitecturalProject',
									'client',
								) ? (
									<CounterpartyEditableField<FormState>
										path="client.id"
										categories={[CounterpartyCategory.Client]}
									/>
								) : undefined,
								paths: ['client'],
							},
						]}
					/>
				)}
			</SingleWidget>

			{/*<Section title="Площадь">*/}
			{/*	{project && (*/}
			{/*		<EditableDefinitionList*/}
			{/*			className="px-[20px] py-[16px]"*/}
			{/*			entity={project}*/}
			{/*			onSave={onSave}*/}
			{/*			isLoading={isPending}*/}
			{/*			items={[*/}
			{/*				{*/}
			{/*					name: 'Габариты',*/}
			{/*					content: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'size',*/}
			{/*					) ? (*/}
			{/*						<SizeField project={project} />*/}
			{/*					) : project.length || project.width ? (*/}
			{/*						`${project.width} x ${project.length} м`*/}
			{/*					) : undefined,*/}
			{/*					paths: ['width', 'length'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Площадь элементов в один этаж',*/}
			{/*					content: project.oneStoreyElementsArea*/}
			{/*						? `${project.oneStoreyElementsArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'oneStoreyElementsArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="oneStoreyElementsArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['oneStoreyElementsArea'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Площадь крылец',*/}
			{/*					content: project.complexWallsArea*/}
			{/*						? `${project.complexWallsArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'complexWallsArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="complexWallsArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['complexWallsArea'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Площадь террас',*/}
			{/*					content: project.terracesArea*/}
			{/*						? `${project.terracesArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'terracesArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="terracesArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['terracesArea'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Площадь балконов',*/}
			{/*					content: project.balconiesArea*/}
			{/*						? `${project.balconiesArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'balconiesArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="balconiesArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['balconiesArea'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Площадь дома',*/}
			{/*					content: project.houseArea*/}
			{/*						? `${project.houseArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'houseArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="houseArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['houseArea'],*/}
			{/*				},*/}
			{/*				{*/}
			{/*					name: 'Общая площадь',*/}
			{/*					content: project.commonArea*/}
			{/*						? `${project.commonArea} м²`*/}
			{/*						: undefined,*/}
			{/*					form: ability.can(*/}
			{/*						'update',*/}
			{/*						'ArchitecturalProject',*/}
			{/*						'commonArea',*/}
			{/*					) ? (*/}
			{/*						<NumberInputEditableField<FormState> path="commonArea" />*/}
			{/*					) : undefined,*/}
			{/*					paths: ['commonArea'],*/}
			{/*				},*/}
			{/*			]}*/}
			{/*		/>*/}
			{/*	)}*/}
			{/*</Section>*/}
			{/*<Card view="raised" className="pt-[16px]">*/}
			{/*	<Section title="Дополнительная информация">*/}
			{/*		{project && (*/}
			{/*			<EditableDefinitionList*/}
			{/*				className="px-[20px] py-[16px]"*/}
			{/*				entity={project}*/}
			{/*				onSave={onSave}*/}
			{/*				isLoading={isPending}*/}
			{/*				items={[*/}
			{/*					// {*/}
			{/*					// 	name: 'Кол-во спален',*/}
			{/*					// 	content: ability.can(*/}
			{/*					// 		'update',*/}
			{/*					// 		'ArchitecturalProject',*/}
			{/*					// 		'bedrooms',*/}
			{/*					// 	) ? (*/}
			{/*					// 		<ProjectNumberField*/}
			{/*					// 			title="Кол-во спален"*/}
			{/*					// 			name="bedrooms"*/}
			{/*					// 			project={project}*/}
			{/*					// 			content={project.bedrooms ?? undefined}*/}
			{/*					// 		/>*/}
			{/*					// 	) : (*/}
			{/*					// 		(project.bedrooms ?? undefined)*/}
			{/*					// 	),*/}
			{/*					// 	paths: ['bedrooms'],*/}
			{/*					// },*/}
			{/*					// {*/}
			{/*					// 	name: 'Кол-во сан. узлов',*/}
			{/*					// 	content: ability.can(*/}
			{/*					// 		'update',*/}
			{/*					// 		'ArchitecturalProject',*/}
			{/*					// 		'bathrooms',*/}
			{/*					// 	) ? (*/}
			{/*					// 		<ProjectNumberField*/}
			{/*					// 			title="Кол-во сан. узлов"*/}
			{/*					// 			name="bathrooms"*/}
			{/*					// 			project={project}*/}
			{/*					// 			content={project.bathrooms ?? undefined}*/}
			{/*					// 		/>*/}
			{/*					// 	) : (*/}
			{/*					// 		(project.bathrooms ?? undefined)*/}
			{/*					// 	),*/}
			{/*					// 	paths: ['bathrooms'],*/}
			{/*					// },*/}

			{/*					// {*/}
			{/*					// 	name: 'Кровля',*/}
			{/*					// 	content: ability.can(*/}
			{/*					// 		'update',*/}
			{/*					// 		'ArchitecturalProject',*/}
			{/*					// 		'roof',*/}
			{/*					// 	) ? (*/}
			{/*					// 		<RoofField project={project} />*/}
			{/*					// 	) : !project.roofType && project.roofColor ? undefined : (*/}
			{/*					// 		`${project.roofType ? project.roofType : ''}${*/}
			{/*					// 			project.roofColor*/}
			{/*					// 				? project.roofType*/}
			{/*					// 					? ` (${project.roofColor})`*/}
			{/*					// 					: project.roofColor*/}
			{/*					// 				: ''*/}
			{/*					// 		}`*/}
			{/*					// 	),*/}
			{/*					// 	paths: ['roofType', 'roofColor'],*/}
			{/*					// },*/}
			{/*				]}*/}
			{/*			/>*/}
			{/*		)}*/}
			{/*	</Section>*/}
			{/*</Card>*/}

			<SingleWidget title="Лента активности">
				<div className="w-full overflow-x-auto">
					<div className="flex min-w-fit flex-col">
						<For each={data ?? []}>
							{(auditTrail, index) => (
								<AuditTrailCard
									type="architecturalProject"
									key={auditTrail.id}
									isFirst={index === 0}
									isLast={index + 1 === data?.length}
									auditTrail={auditTrail}
									entityType={AuditableEntity.ArchitecturalProject}
								/>
							)}
						</For>
					</div>
				</div>
			</SingleWidget>
		</div>
	);
}
