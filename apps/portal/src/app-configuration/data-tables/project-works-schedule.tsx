'use client';

import { declineWord } from '@manage-easy/decline-word';

import dayjs from '@/lib/dayjs';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import {
	CircleCheck,
	CircleExclamation,
	TriangleExclamationFill,
} from '@gravity-ui/icons';
import { Table, useTable } from '@gravity-ui/table';
import type { ExpandedState, Row } from '@gravity-ui/table/tanstack';
import {
	ActionTooltip,
	ArrowToggle,
	Button,
	DropdownMenu,
	Icon,
	Label,
} from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import {
	getProjectStageQueryKey,
	useGetProjectStages,
} from '@manage-easy/sdk/hooks/projectsStages';
import {
	FileEntity,
	PathMediableEntity,
	ProjectIssueEntity,
	ProjectIssueType,
	ProjectWorkChecklistItemEntity,
	ProjectWorkStatus,
	WorkEntity,
} from '@manage-easy/sdk/types';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import {
	projectWorkStatusIconMapper,
	projectWorkStatusMapper,
	projectWorkStatusThemeMapper,
} from '../mappers/project-work-status';

const ProjectWorkDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-details').then(
		(e) => e.ProjectWorkDetailsModal,
	),
);
const ProjectStageDetailsModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-stage-details').then(
		(e) => e.ProjectStageDetailsModal,
	),
);
const StartProjectWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/start-project-work').then(
		(e) => e.StartProjectWorkModal,
	),
);
const CompleteProjectWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/complete-project-work').then(
		(e) => e.CompleteProjectWorkModal,
	),
);
const DoneProjectWorkDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/done-work').then(
		(e) => e.DoneProjectWorkDialog,
	),
);
const CreateSupplyOrderModal = dynamicComponent(() =>
	import('@/app-configuration/modals/create-supply-order').then(
		(e) => e.CreateSupplyOrderModal,
	),
);
const ProjectWorkChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-checklists').then(
		(e) => e.ProjectWorkChecklistModal,
	),
);
const ProjectWorkIssuesModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-work-issues').then(
		(e) => e.ProjectWorkIssuesModal,
	),
);
const ProjectStageChecklistModal = dynamicComponent(() =>
	import('@/app-configuration/modals/project-stage-checklists').then(
		(e) => e.ProjectStageChecklistModal,
	),
);
const ProjectMediaDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/project-media').then(
		(e) => e.ProjectMediaDialog,
	),
);

interface Item extends Omit<WorkEntity, 'checklistItems'> {
	order: number;
	type: 'work' | 'stage';
	deviationStartDays: number;
	deviationEndDays: number;
	duration: number;
	factDuration: number;
	prevWorks: string;
	parentStageId: number;
	startedAt: Date;
	completedAt: Date;
	factCompletedAt?: Date;
	factStartedAt?: Date;
	subRows: Item[];
	checklistItems: ProjectWorkChecklistItemEntity[];
	issues: ProjectIssueEntity[];
	mediaFiles: FileEntity[];
	status?: ProjectWorkStatus;
	referenceId: number;
}
export function ProjectWorksScheduleDataTable({
	projectId,
}: { projectId: number }) {
	const { data: mediaFilesFolderId } = useGetProject(projectId, {
		query: { select: (data) => data.mediaFilesFolderId },
	});
	const queryClient = useQueryClient();
	const { data, isLoading } = useGetProjectStages(projectId, {
		query: {
			select: (stages) =>
				stages.map((stage, stageIndex) => ({
					...stage,
					title: `${stageIndex + 1}. ${stage.title}`,
					order: stageIndex + 1,
					type: 'stage',
					duration: dayjs(stage.completedAt).diff(stage.startedAt, 'day'),
					factDuration: dayjs(stage.factCompletedAt).diff(
						stage.factStartedAt,
						'day',
					),
					issues: [],
					referenceId: stage.stageId,
					subRows: (stage.works ?? []).map((work, workIndex) => ({
						...work,
						referenceId: work.workId,
						order: workIndex + 1,
						title: `${stageIndex + 1}.${workIndex + 1}. ${work.title}`,
						type: 'work',
						deviationStartDays: dayjs(work.startedAt).diff(
							work.factStartedAt,
							'day',
						),
						deviationEndDays: dayjs(work.completedAt).diff(
							work.factCompletedAt,
							'day',
						),
						duration: dayjs(work.completedAt).diff(work.startedAt, 'day'),
						factDuration: dayjs(work.factCompletedAt).diff(
							work.factStartedAt,
							'day',
						),
						prevWorks: stage.works
							.filter((w) => w.dependencies.includes(work.id))
							.map((w) => w.title)
							.join(', '),
						parentStageId: stage.id,
					})),
				})),
		},
	});
	const items = (data ?? []) as unknown as Item[];
	const getGroupTitle = (row: Row<Item>) => row.getValue<string>('title');
	const expandedState = useMemo(() => {
		const expanded: ExpandedState = {};

		const stagesWithInProgressWorks = items.filter((stage) =>
			(stage.subRows ?? []).some((work) => work.status !== 'Completed'),
		);

		if (stagesWithInProgressWorks.length > 0) {
			// biome-ignore lint/complexity/noForEach: <explanation>
			stagesWithInProgressWorks.forEach((stage) => {
				const index = items.indexOf(stage);
				expanded[index] = true;
			});
		} else {
			const firstIncompleteStageIndex = items.findIndex((stage) =>
				(stage.subRows ?? []).some((work) => work.status !== 'Completed'),
			);

			if (firstIncompleteStageIndex !== -1) {
				expanded[firstIncompleteStageIndex] = true;
			}
		}

		return expanded;
	}, [items]);

	const [expanded, setExpanded] = useState<ExpandedState>(expandedState);

	function getStatus(row: Row<Item>) {
		return row.original.type === 'work'
			? (row.original.status ?? ProjectWorkStatus.Open)
			: row.original.subRows.length > 0
				? row.original.subRows.some(
						(work) => work.status === ProjectWorkStatus.InProgress,
					)
					? ProjectWorkStatus.InProgress
					: row.original.subRows.every(
								(work) => work.status === ProjectWorkStatus.Completed,
							)
						? ProjectWorkStatus.Completed
						: ProjectWorkStatus.Open
				: ProjectWorkStatus.Open;
	}

	useEffect(() => {
		if (
			items &&
			items.length > 0 &&
			items.some((item) => item.subRows && item.subRows.length > 0)
		) {
			setExpanded(expandedState);
		}
	}, [items, expandedState]);

	const table = useTable({
		columns: [
			{
				id: 'expander',
				header: '',
				size: 35,
				cell: ({ row }) =>
					row.getCanExpand() ? (
						<div className="flex items-center justify-center">
							<Button
								className="size-[32px]! flex items-center justify-center"
								size="s"
								type="button"
								view="flat-secondary"
								onClick={row.getToggleExpandedHandler()}
							>
								<ArrowToggle
									direction={row.getIsExpanded() ? 'bottom' : 'right'}
								/>
							</Button>
						</div>
					) : null,
			},
			{
				accessorKey: 'title',
				header: 'Название',
				size: 300,
				cell: ({ row }) => {
					if (row.original.type === 'stage') {
						return (
							<div
								className={cn('flex items-center gap-1.5 pr-[12px] py-[4px]', {
									'pl-[24px]': !row.original.subRows,
								})}
							>
								<Button
									onClick={() => {
										return NiceModal.show(ProjectStageDetailsModal, {
											stageId: row.original.id,
										});
									}}
								>
									{row.original.title}
								</Button>
							</div>
						);
					}

					const status: ProjectWorkStatus = getStatus(row);

					return (
						<div
							className={cn('flex items-center gap-1.5 pr-[12px] py-[4px]', {
								'pl-[24px]': !row.original.subRows,
							})}
						>
							<ActionTooltip
								title={projectWorkStatusMapper[status]}
								openDelay={0}
								placement="right"
							>
								<Label
									onClick={() => {
										return NiceModal.show(ProjectWorkDetailsModal, {
											workId: row.original.id,
											projectId,
										});
									}}
									theme={projectWorkStatusThemeMapper[status]}
									icon={projectWorkStatusIconMapper[status]}
									className="flex w-full items-center gap-1"
									size="m"
								>
									{row.original.title}
								</Label>
							</ActionTooltip>
							{row.original.status === ProjectWorkStatus.Done && (
								<ActionTooltip
									title="Необходимо принять работу"
									openDelay={0}
									placement="bottom"
								>
									<Button
										view="outlined-warning"
										type="button"
										size="m"
										onClick={() =>
											NiceModal.show(CompleteProjectWorkModal, {
												workId: row.original.id,
												defaultValue: row.original.completedAt,
												projectId,
											})
										}
									>
										<Icon data={TriangleExclamationFill} />
									</Button>
								</ActionTooltip>
							)}
						</div>
					);
				},
			},

			{
				size: 250,
				minSize: 220,
				id: 'period',
				header: 'Период',
				cell: ({ row }) => {
					const {
						factStartedAt,
						factCompletedAt,
						deviationStartDays,
						startedAt,
						completedAt,
					} = row.original;
					const period = formatPeriod(
						factStartedAt || startedAt,
						factCompletedAt || completedAt,
					);
					return (
						<>
							{period}
							{deviationStartDays && deviationStartDays !== 0 ? (
								<ActionTooltip
									openDelay={0}
									title="Отклонение от графика"
									description={`Начало работ ${deviationStartDays > 0 ? 'раньше' : 'позже'} на ${Math.abs(deviationStartDays)} ${declineWord(
										Math.abs(deviationStartDays),
										{
											base: 'д',
											one: 'ень',
											two: 'ня',
											five: 'ней',
										},
									)} от запланированной даты`}
								>
									<span
										className={cn('font-semibold', {
											'text-green-500': deviationStartDays > 0,
											'text-red-500': deviationStartDays < 0,
										})}
									>
										&nbsp; (Δ {Math.abs(deviationStartDays)}&nbsp;дн)
									</span>
								</ActionTooltip>
							) : null}
						</>
					);
				},
			},
			{
				size: 150,
				minSize: 150,
				id: 'duration',
				header: 'Длительность',
				cell: ({ row }) => {
					const diff = row.original.factDuration - row.original.duration;
					return (
						<div>
							{row.original.factDuration || 0} дн.
							{diff && diff !== 0 ? (
								<ActionTooltip
									openDelay={0}
									title="Отклонение от графика"
									description={`Длительность ${diff > 0 ? 'дольше' : 'меньше'} на ${Math.abs(diff)} ${declineWord(
										Math.abs(diff),
										{
											base: 'д',
											one: 'ень',
											two: 'ня',
											five: 'ней',
										},
									)} от запланированной`}
								>
									<span
										className={cn('font-semibold', {
											'text-red-500': diff > 0,
											'text-green-500': diff < 0,
										})}
									>
										&nbsp; (Δ {Math.abs(diff)}&nbsp;дн)
									</span>
								</ActionTooltip>
							) : null}
						</div>
					);
				},
			},
			{
				header: 'Предыдущие работы',
				accessorKey: 'prevWorks',
				size: 200,
			},
			{
				size: 60,
				id: 'photo',
				header: 'Фото',
				cell: ({ row }) => (
					<Button
						type="button"
						onClick={() =>
							NiceModal.show(ProjectMediaDialog, {
								title: `Фотографии ${row.original.type === 'stage' ? 'этапа' : 'работы'}`,
								entityType:
									row.original.type === 'stage'
										? PathMediableEntity.stages
										: PathMediableEntity.works,
								entityId: row.original?.id,
								folderId: mediaFilesFolderId,
								projectId,
								onSuccess: async () => {
									await queryClient.invalidateQueries({
										queryKey: getProjectStageQueryKey(projectId),
									});
								},
							})
						}
					>
						{(row.original.mediaFiles ?? []).length}
					</Button>
				),
			},
			{
				size: 100,
				id: 'progress',
				header: 'Чек-лист',
				cell: ({ row }) => {
					return (
						<Button
							type="button"
							onClick={() => {
								if (row.original.type === 'stage') {
									return NiceModal.show(ProjectStageChecklistModal, {
										checklists: row.original?.checklistItems ?? [],
										stageId: row.original?.id,
										projectId,
									});
								}
								return NiceModal.show(ProjectWorkChecklistModal, {
									checklists: row.original?.checklistItems ?? [],
									workId: row.original?.id,
									projectId,
								});
							}}
						>
							{
								(row.original.checklistItems ?? []).filter(
									(checklist) => checklist.isChecked,
								).length
							}
							/{(row.original.checklistItems ?? []).length}
						</Button>
					);
				},
			},
			{
				size: 150,
				id: 'issues',
				header: 'Отклонения',
				cell: ({ row }) => {
					const defects =
						row.original.issues.filter(
							(issue) => issue.type === ProjectIssueType.Defect,
						) ?? [];
					const completedDefects = defects.filter(
						(defect) => !!defect.resolvedAt,
					);
					const directives =
						row.original.issues.filter(
							(issue) => issue.type === ProjectIssueType.Directive,
						) ?? [];
					const completedDirectives = directives.filter(
						(defect) => !!defect.resolvedAt,
					);
					if (row.original.type === 'stage') {
						return <></>;
					}
					return (
						<div className="flex gap-1.5">
							<ActionTooltip
								openDelay={0}
								title={defects.length > 0 ? 'Дефекты:' : 'Дефекты'}
								description={
									defects.length > 0 ? (
										<ul>
											{defects.map((item) => (
												<li key={item.id}>- {item.title}</li>
											))}
										</ul>
									) : null
								}
							>
								<Button
									size="s"
									style={{
										color: defects.length === 0 ? 'black' : 'white',
										backgroundColor:
											defects.length === 0
												? 'inherit'
												: completedDefects.length === defects.length
													? '#1d8d4cd7'
													: '#c03a2be8',
									}}
									onClick={() =>
										NiceModal.show(ProjectWorkIssuesModal, {
											projectId,
											workId: row.original.id,
											type: ProjectIssueType.Defect,
											disabled:
												row.original.status === ProjectWorkStatus.Completed,
										})
									}
								>
									<Icon data={CircleExclamation} size={12} />
									{completedDefects.length}/{defects.length}
								</Button>
							</ActionTooltip>
							<ActionTooltip
								openDelay={0}
								title={directives.length > 0 ? 'Предписания:' : 'Предписания'}
								description={
									directives.length > 0 ? (
										<ul>
											{directives.map((item) => (
												<li key={item.id}>- {item.title}</li>
											))}
										</ul>
									) : null
								}
							>
								<Button
									size="s"
									style={{
										color: directives.length === 0 ? 'black' : 'white',
										backgroundColor:
											directives.length === 0
												? 'inherit'
												: completedDirectives.length === directives.length
													? '#1d8d4cd7'
													: '#c03a2be8',
									}}
									onClick={() =>
										NiceModal.show(ProjectWorkIssuesModal, {
											projectId,
											workId: row.original.id,
											type: ProjectIssueType.Directive,
											disabled:
												row.original.status === ProjectWorkStatus.Completed,
										})
									}
								>
									<Icon data={CircleCheck} size={12} />
									{completedDirectives.length}/{directives.length}
								</Button>
							</ActionTooltip>
						</div>
					);
				},
			},
			{
				// width: '5%',
				size: 50,
				id: 'actions',
				header: '',
				cell: ({ row }) => (
					<DropdownMenu
						items={[
							{
								text: 'Начать работу',
								action: () =>
									NiceModal.show(StartProjectWorkModal, {
										workId: row.original.id,
										defaultValue: row.original.startedAt,
										projectId,
									}),
								hidden:
									row.original.status === ProjectWorkStatus.InProgress ||
									row.original.status === ProjectWorkStatus.Done ||
									row.original.type === 'stage',
							},
							{
								text: 'Завершить работу',
								action: () =>
									NiceModal.show(DoneProjectWorkDialog, {
										workId: row.original.id,
										projectId,
									}),
								hidden:
									row.original.status === ProjectWorkStatus.Open ||
									row.original.status === ProjectWorkStatus.Done ||
									row.original.type === 'stage' ||
									(row.original.checklistItems ?? []).filter(
										(checklist) => checklist.isChecked,
									).length !== (row.original.checklistItems ?? []).length ||
									row.original.status === ProjectWorkStatus.Completed,
							},
							{
								text: 'Принять работу',
								action: () =>
									NiceModal.show(CompleteProjectWorkModal, {
										workId: row.original.id,
										defaultValue: row.original.completedAt,
										projectId,
									}),
								hidden:
									(row.original.checklistItems ?? []).filter(
										(checklist) => checklist.isChecked,
									).length !== (row.original.checklistItems ?? []).length ||
									row.original.status === ProjectWorkStatus.Completed ||
									row.original.status === ProjectWorkStatus.Open ||
									row.original.status === ProjectWorkStatus.InProgress ||
									row.original.type === 'stage',
							},
							{
								text: 'Заказать материал',
								action: () =>
									NiceModal.show(CreateSupplyOrderModal, {
										projectId,
										//TODO
										resourceIds: [],
										initialResources: [],
										// initialResourceIds: row.original.resources.flatMap((r) => r.requestIDs),
									}),
								// hidden: row.original.resources.flatMap((r) => r.requestIDs).length === 0,
								hidden: true,
							},
							{
								text: 'Открыть чек-лист',
								action: () => {
									if (row.original.type === 'work') {
										NiceModal.show(ProjectWorkChecklistModal, {
											checklists: row.original.checklistItems ?? [],
											workId: row.original.id,
											projectId,
										});
									} else {
										NiceModal.show(ProjectStageChecklistModal, {
											checklists: row.original.checklistItems ?? [],
											stageId: row.original.id,
											projectId,
										});
									}
								},
							},
						]}
					/>
				),
			},
		],
		data: items ?? [],
		enableExpanding: true,
		getSubRows: (item) => ('subRows' in item ? item.subRows : undefined),
		onExpandedChange: setExpanded,
		state: {
			expanded,
		},
	});

	return (
		<div className="overflow-y-scroll rounded-[12px] bg-white">
			<Table
				stickyHeader
				headerCellClassName="content-center! align-middle!"
				cellClassName="content-center! align-middle!"
				rowClassName={(row) => {
					let rowClassName = 'h-[40px]';
					if (row) {
						const status = getStatus(row);
						rowClassName +=
							status === ProjectWorkStatus.Open
								? 'bg-[#DAE0E7]!'
								: status === ProjectWorkStatus.InProgress
									? 'bg-[#A4CFFB]!'
									: 'bg-[#8AD554]!';
					}

					return rowClassName;
				}}
				headerClassName="h-[40px]"
				table={table}
				className="w-full"
				getGroupTitle={getGroupTitle}
			/>
		</div>
	);
}

export function formatPeriod(start: Date, end: Date) {
	const startDate = dayjs(start);
	const endDate = dayjs(end);
	const currentYear = dayjs().year();

	// Если одна из дат некорректна, возвращаем пустую строку
	if (!startDate.isValid() || !endDate.isValid()) return '';

	// Определяем, совпадают ли год и месяц
	const sameYear = startDate.year() === endDate.year();
	const sameMonth = sameYear && startDate.month() === endDate.month();

	if (sameMonth) {
		// Формат: "D1 - D2 Month [YYYY]"
		// Например: "1 - 10 января 2025" или "1 - 10 января" если год текущий
		const dayStart = startDate.format('D');
		const dayEnd = endDate.format('D');
		const monthName = startDate.format('MMMM'); // Полное название месяца
		const yearSuffix =
			startDate.year() !== currentYear ? ` ${startDate.format('YYYY')}` : '';
		return `${dayStart} - ${dayEnd} ${monthName}${yearSuffix}`;
	}
	if (sameYear) {
		// Формат: "D1 Month1 - D2 Month2 [YYYY]"
		// Например: "28 февраля - 3 марта 2025" или без года, если год текущий
		const startStr = startDate.format('D MMMM');
		const endStr = endDate.format('D MMMM');
		const yearSuffix =
			startDate.year() !== currentYear ? ` ${startDate.format('YYYY')}` : '';
		return `${startStr} - ${endStr}${yearSuffix}`;
	}
	// Если годы различны, выводим полные даты для обеих дат
	// Формат: "D MMMM YYYY - D MMMM YYYY"
	const startStr = startDate.format('D MMMM YYYY');
	const endStr = endDate.format('D MMMM YYYY');
	return `${startStr} - ${endStr}`;
}
