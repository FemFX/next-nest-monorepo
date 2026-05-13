'use client';

import dayjs from '@/lib/dayjs';
import {
	Gantt as BaseGantt,
	CustomObject,
	GanttStatic,
	Link,
	ResourceAssignment,
	Task,
} from '@manage-easy/gantt';
import {
	getGanttDataQueryKey,
	useCreateGanttLink,
	useGetGanttData,
	useUpdateGanttWork,
} from '@manage-easy/sdk/hooks/projects';
import { useQueryClient } from '@tanstack/react-query';
import { RefObject, useEffect, useRef, useState } from 'react';
import '@/styles/gantt.css';
import { dynamicComponent } from '@/utils/dynamic-component';
import NiceModal from '@ebay/nice-modal-react';
import {
	ChevronsCollapseUpRight,
	ChevronsExpandUpRight,
} from '@gravity-ui/icons';
import { Button, Divider, Icon, Switch, useMobile } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ProjectStatus, ProjectWorkStatus } from '@manage-easy/sdk/types';
import { useFullscreen, useHotkeys, useMediaQuery } from '@mantine/hooks';

import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

const DeleteProjectWorkRelationDialog = dynamicComponent(() =>
	import('@/app-configuration/modals/delete-project-work-relation').then(
		(e) => e.DeleteProjectWorkRelationDialog,
	),
);
const UpdateProjectWorkModal = dynamicComponent(() =>
	import('@/app-configuration/modals/update-project-work').then(
		(e) => e.UpdateProjectWorkModal,
	),
);

export function Gantt({
	projectId,
	projectStatus,
}: { projectId: number; projectStatus: ProjectStatus }) {
	const isMobile = useMediaQuery('(max-width: 1024px)');

	const gantt = useRef<GanttStatic>(null);
	const { ref: wrapper, toggle, fullscreen } = useFullscreen();

	const [showBaselines, setShowBaselines] = useState(false);
	const [zoom, setZoom] = useState('День');

	const { data } = useGanttTasks(projectId);

	useEffect(() => {
		if (gantt.current) {
			gantt.current.config.baselines = showBaselines
				? {
						datastore: 'baselines',
						render_mode: 'separateRow',
						dataprocessor_baselines: false,
						row_height: 16,
						bar_height: 8,
					}
				: false;
		}
	}, [showBaselines]);

	useEffect(() => {
		if (gantt.current) {
			gantt.current.ext.zoom.setLevel(zoom);
		}
	}, [zoom]);

	useEffect(() => {
		if (gantt.current) {
			const dateToStr = gantt.current.date.date_to_str(
				gantt.current.config.task_date,
			);

			// gantt.addMarker({
			// 	start_date: start,
			// 	css: 'status_line',
			// 	text: 'Start project',
			// 	title: `Start project: ${dateToStr(start)}`,
			// });
			if (data?.deadline) {
				gantt.current.addMarker({
					start_date: data.deadline,
					css: 'deadline',
					text: 'Крайний срок',
					title: `Крайний срок: ${dateToStr(data.deadline)}`,
				});
			}
			if (data?.realDeadline) {
				gantt.current.addMarker({
					start_date: data.realDeadline,
					css: 'real-deadline',
					text: 'Дедлайн',
					title: `Дедлайн: ${dateToStr(data.realDeadline)}`,
				});
			}
		}
	}, [data?.realDeadline, data?.deadline]);

	useEffect(() => {
		const instance = gantt.current;
		if (instance && data?.data) {
			const scrollPos = instance.getScrollState();
			const tasks = data?.data?.data ?? [];

			const minDateByTasks = tasks.length
				? tasks.reduce(
						(min, task) =>
							task?.start_date && task.start_date < min ? task.start_date : min,
						tasks[0]?.start_date ?? new Date(),
					)
				: new Date();

			const currentDate = dayjs().startOf('day').toDate();
			const minDate = dayjs.min(
				[minDateByTasks, currentDate, data.deadline, data.realDeadline]
					.filter((date) => !!date)
					.map(dayjs),
			);

			const maxDateByTasks = tasks.length
				? tasks.reduce(
						(max, task) =>
							task?.end_date && task.end_date > max ? task.end_date : max,
						tasks[0]?.end_date ?? new Date(),
					)
				: new Date();

			const maxDate = dayjs.max(
				[maxDateByTasks, currentDate, data.deadline, data.realDeadline]
					.filter((date) => !!date)
					.map(dayjs),
			);

			instance.config.start_date = dayjs(minDate)
				.subtract(2, 'day')
				.startOf('day')
				.toDate();
			instance.config.end_date = dayjs(maxDate)
				.add(2, 'month')
				.startOf('day')
				.toDate();

			instance.parse(data.data);

			instance.scrollTo(scrollPos.x, scrollPos.y);
		}
	}, [data?.data, data?.deadline, data?.realDeadline]);

	const toToday = () => {
		if (gantt.current) {
			gantt.current.scrollTo(
				gantt.current.posFromDate(new Date()) -
					gantt.current.$task.offsetWidth / 2,
			);
		}
	};

	const collapseAll = () => {
		gantt.current?.eachTask((task) => {
			task.$open = false;
		});
		gantt.current?.render();
	};

	const expandAll = () => {
		gantt.current?.eachTask((task) => {
			task.$open = true;
		});
		gantt.current?.render();
	};

	return (
		<div
			ref={wrapper}
			className={cn(
				'flex size-full flex-col gap-[24px] overflow-hidden bg-white',
				{
					'rounded-[12px]': !fullscreen,
				},
			)}
		>
			<div className="bg-[#ededed] px-[12px] py-[8px]">
				<div className="flex items-center gap-2 overflow-x-auto">
					<Button
						view={zoom === 'День' ? 'raised' : 'normal-contrast'}
						size="m"
						onClick={(e) => setZoom('День')}
					>
						День
					</Button>
					<Button
						view={zoom === 'Неделя' ? 'raised' : 'normal-contrast'}
						size="m"
						onClick={(e) => setZoom('Неделя')}
					>
						Неделя
					</Button>
					<Button
						view={zoom === 'Месяц' ? 'raised' : 'normal-contrast'}
						size="m"
						onClick={(e) => setZoom('Месяц')}
					>
						Месяц
					</Button>
					<Button
						view={zoom === 'Квартал' ? 'raised' : 'normal-contrast'}
						size="m"
						onClick={(e) => setZoom('Квартал')}
					>
						Квартал
					</Button>
					<Divider orientation="vertical" className="h-[28px]" />
					<Button view="normal-contrast" size="m" onClick={toToday}>
						Сегодня
					</Button>
					<Divider orientation="vertical" className="h-[28px]" />
					<Button view="normal-contrast" size="m" onClick={collapseAll}>
						Свернуть все
					</Button>
					<Button view="normal-contrast" size="m" onClick={expandAll}>
						Развернуть все
					</Button>
					<Divider orientation="vertical" className="h-[28px]" />
					<Button view="normal-contrast" size="m" onClick={toggle}>
						<Icon
							data={
								fullscreen ? ChevronsCollapseUpRight : ChevronsExpandUpRight
							}
						/>
					</Button>
					<Divider orientation="vertical" className="h-[28px]" />
					{projectStatus !== ProjectStatus.Draft && (
						<Switch
							onUpdate={(e) => setShowBaselines(e)}
							content="Показывать план"
							className="my-auto"
						/>
					)}
				</div>
			</div>
			<GanttContainer ref={gantt} projectId={projectId} />
		</div>
	);
}

function GanttContainer({
	ref,
	projectId,
}: {
	ref: RefObject<GanttStatic | null>;
	projectId: number;
}) {
	const isMobile = useMobile();
	const container = useRef<HTMLDivElement>(null);

	const queryClient = useQueryClient();
	const { mutateAsync: updateWork } = useUpdateGanttWork({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getGanttDataQueryKey(projectId),
				});
			},
		},
	});
	const { mutateAsync: createLink } = useCreateGanttLink({
		mutation: {
			onSuccess: async () => {
				await queryClient.invalidateQueries({
					queryKey: getGanttDataQueryKey(projectId),
				});
			},
		},
	});

	useEffect(() => {
		if (!container.current) return;
		const instance = getInstance(isMobile);

		instance.attachEvent('onTaskDblClick', (id) => {
			if (id.toString().startsWith('stage-')) {
				return false;
			}

			NiceModal.show(UpdateProjectWorkModal, {
				workId: +id.toString().replace('work-', ''),
				workTitle: instance.getTask(id).text,
				projectId,
				isOverhead: instance.getTask(id).isOverhead,
			});
			return false;
		});
		instance.attachEvent('onLinkDblClick', (id) => {
			const link = instance.getLink(id);
			NiceModal.show(DeleteProjectWorkRelationDialog, {
				projectId,
				source: {
					id: +link.source.toString().replace('work-', ''),
					title: instance.getTask(link.source).text,
				},
				target: {
					id: +link.target.toString().replace('work-', ''),
					title: instance.getTask(link.target).text,
				},
				onSuccess: () => {
					instance.deleteLink(id);
				},
			});

			return false;
		});

		instance.init(container.current);

		ref.current = instance;

		return () => {
			// ref.current?.destructor();
			if (container.current) {
				container.current.innerHTML = '';
			}
		};
	}, [ref, projectId, isMobile]);

	useEffect(() => {
		if (ref.current) {
			ref.current.createDataProcessor(
				async (
					entity: string,
					action: string,
					item: Task | Link | ResourceAssignment | CustomObject,
					id: string | number,
				) => {
					if (entity === 'task' && action === 'update') {
						if (id.toString().startsWith('work-')) {
							return updateWork({
								id: +id.toString().split('-')[1],
								data: {
									parentId: item.parent
										? +item.parent.replace('stage-')
										: undefined,
									startDate: item.start_date
										? dayjs.utc(item.start_date, 'DD-MM-YYYY HH:mm').toDate()
										: undefined,
									endDate: item.end_date
										? dayjs.utc(item.end_date, 'DD-MM-YYYY HH:mm').toDate()
										: undefined,
									shouldUpdateDependencies: false,
								},
							});
						}
						return Promise.resolve({
							action: 'updated',
						});
					}
					if (entity === 'link') {
						if (action === 'create') {
							return createLink({
								data: {
									source: +item.source.replace('work-', ''),
									target: +item.target.replace('work-', ''),
								},
							});
						}
						// if (action === 'delete') {
						// 	const [source, target] = id
						// 		.toString()
						// 		.replace('link-', '')
						// 		.split('-');
						// 	return deleteLink({
						// 		source: +source,
						// 		target: +target,
						// 	});
						// }
					}
					return Promise.resolve();
				},
			);
		}
	}, [ref, createLink, updateWork]);

	useHotkeys([
		['mod+Z', () => ref.current?.undo()],
		['mod+shift+Z', () => ref.current?.redo()],
	]);

	return <div ref={container} className="size-full" />;
}

function getInstance(isMobile: boolean) {
	const instance = BaseGantt.getGanttInstance({
		plugins: {
			marker: true,
			tooltip: true,
			multiselect: true,
			click_drag: true,
			auto_scheduling: true,
			undo: true,
		},
		templates: {
			tooltip_text(start, end, task) {
				return `<div><b>${task.text}</b><br/>${dayjs(start).startOf('day').format('DD.MM.YYYY')} → ${dayjs(end).startOf('day').format('DD.MM.YYYY')}</div>`;
			},
			task_class: (start, end, task) => {
				if (task.id.toString().startsWith('stage-')) {
					return `stage classic_project${task.open ? '' : ' collapsed'}`;
				}
				if (task.id.toString().startsWith('work-')) {
					return 'work';
				}
				return '';
			},
			timeline_cell_class: (item, date) => {
				if (date.getDay() === 0 || date.getDay() === 6) {
					return 'weekend';
				}
			},
			scale_cell_class: (date) => {
				if (date.getDay() === 0 || date.getDay() === 6) {
					return 'weekend';
				}
			},
			task_text: (start, end, task) => {
				return !(task.id as string).includes('stage')
					? `<div class="resize-container">
			          <div class="resize-group left" data-task-id="${task.id}">
			            ${Array(9)
										.fill(0)
										.map(() => '<div class="resize-handle"></div>')
										.join('')}
			          </div>
<!--			          <span class="task-label">${task.text}</span>-->
			          <div class="resize-group right" data-task-id="${task.id}">
			            ${Array(9)
										.fill(0)
										.map(() => '<div class="resize-handle"></div>')
										.join('')}
			          </div>
			        </div>`
					: task.text;
			},
			leftside_text: (start, end, task) => {
				if (task.type === 'project' && task.open) {
					return "<div class='project-left'></div>";
				}
			},
			rightside_text: (start, end, task) => {
				if (task.type === 'project' && task.open) {
					return "<div class='project-right'></div>${task.text}";
				}

				return `<div class='flex h-[36px] items-center pl-[32px]'>${task.text}</div>`;
			},
		},
		config: {
			show_progress: false,
			reorder_grid_columns: true,
			auto_scheduling: true,
			auto_scheduling_strict: false,
			auto_scheduling_compatibility: true,
			multiselect: true,
			autoscroll: true,
			autoscroll_speed: 50,
			drag_project: true,
			keyboard_navigation: true,
			inline_editors_multiselect_open: true,
			// drag_resize: false,
		},
	});

	instance.config.click_drag = {
		callback(
			startPoint,
			endPoint,
			startDate,
			endDate,
			tasksBetweenDates,
			tasksInRows,
		) {
			if (tasksBetweenDates && tasksInRows) {
				instance.eachSelectedTask((item) => {
					instance.unselectTask(item.id);
				});
				for (let i = 0; i < tasksBetweenDates.length; i++) {
					for (let j = 0; j < tasksInRows.length; j++) {
						if (tasksBetweenDates[i] === tasksInRows[j]) {
							instance.selectTask(tasksBetweenDates[i].id);
						}
					}
				}
			}
		},
	};

	// instance.setSkin('material');

	instance.i18n.setLocale('ru');

	instance.config.columns = [
		{
			name: 'text',
			label: 'Работы',
			tree: true,
			resize: true,
			width: 180,
			template: (task) => `${instance.getWBSCode(task)} ${task.text}`,
		},
		{
			name: 'start_date',
			label: 'Начало',
			resize: true,
			width: 100,
			editor: { type: 'date', map_to: 'start_date' },
			template: (task) => dayjs(task.start_date).format('DD.MM.YYYY'),
		},
		{
			name: 'period',
			label: 'Дни',
			width: 60,
			resize: true,
			editor: { type: 'number', map_to: 'duration', min: 0, max: 1000 },
			template: (task) => {
				const startDate = dayjs(task.start_date).startOf('day');
				const endDate = dayjs(task.end_date).startOf('day');
				const duration = endDate.diff(startDate, 'days');
				return `${duration} дн.`;
			},
		},
		{
			name: 'end_date',
			label: 'Конец',
			width: 100,
			resize: true,
			editor: { type: 'date', map_to: 'end_date' },
			template: (task) => dayjs(task.end_date).format('DD.MM.YYYY'),
		},
	];

	instance.config.layout = isMobile
		? {
				css: 'gantt_container',
				cols: [
					{
						rows: [
							{
								view: 'timeline',
								scrollX: 'scrollHor',
								scrollY: 'scrollVer',
							},
							{ view: 'scrollbar', id: 'scrollHor', group: 'horizontal' },
						],
					},
					{ view: 'scrollbar', id: 'scrollVer' },
				],
			}
		: {
				css: 'gantt_container',
				cols: [
					{
						min_width: 200,
						width: 200,
						rows: [
							{
								view: 'grid',
								scrollX: 'gridScroll',
								scrollable: true,
								scrollY: 'scrollVer',
							},
							{ view: 'scrollbar', id: 'gridScroll', group: 'horizontal' },
						],
					},
					{ resizer: true, width: 1 },
					{
						rows: [
							{
								view: 'timeline',
								scrollX: 'scrollHor',
								scrollY: 'scrollVer',
							},
							{ view: 'scrollbar', id: 'scrollHor', group: 'horizontal' },
						],
					},
					{ view: 'scrollbar', id: 'scrollVer' },
				],
			};

	const today = dayjs().startOf('day').toDate();
	const dateToStr = instance.date.date_to_str(instance.config.task_date);

	instance.addMarker({
		start_date: today,
		css: 'today',
		text: 'Сегодня',
		title: `Сегодня: ${dateToStr(today)}`,
	});

	instance.attachEvent('onBeforeLinkAdd', (id, link) => {
		const targetTask = instance.getTask(link.target);

		if (targetTask.id.toString().startsWith('stage-')) {
			alert('Нельзя создать связь с этапом.');
			return false;
		}
		return true;
	});

	instance.attachEvent('onGanttReady', () => {
		instance.addTaskLayer(() => {
			const baselines = document.querySelectorAll('.gantt_task_baseline');

			for (const baseline of baselines) {
				const taskId = baseline.getAttribute('data-task-id');

				if (taskId?.includes('stage')) {
					(baseline as HTMLElement).style.backgroundColor = '#ffd180';
				}
			}
		});
	});

	instance.ext.zoom.init({
		levels: [
			{
				name: 'День',
				scale_height: 50,
				min_column_width: 80,
				scales: [
					{ unit: 'month', step: 1, format: '%F, %Y' },
					{ unit: 'day', step: 1, format: '%j, %D' },
				],
			},
			{
				name: 'Неделя',
				scale_height: 50,
				min_column_width: 50,
				scales: [
					{
						unit: 'week',
						step: 1,
						format: (date) => {
							const dateToStr = instance.date.date_to_str('%d %M');
							const endDate = instance.date.add(date, 7 - date.getDay(), 'day');
							const weekNum = instance.date.date_to_str('%W')(date);
							return `#${weekNum}, ${dateToStr(date)} - ${dateToStr(endDate)}`;
						},
					},
					{ unit: 'day', step: 1, format: '%j %D' },
				],
			},
			{
				name: 'Месяц',
				scale_height: 50,
				min_column_width: 120,
				scales: [
					{ unit: 'month', step: 1, format: '%F' },
					{ unit: 'week', step: 1, format: '#%W' },
				],
			},
			{
				name: 'Квартал',
				height: 50,
				min_column_width: 90,
				scales: [
					{ unit: 'month', step: 1, format: '%M' },
					{
						unit: 'quarter',
						step: 1,
						format: (date) => {
							const dateToStr = instance.date.date_to_str('%M');
							const endDate = instance.date.add(
								date,
								2 - (date.getMonth() % 3),
								'month',
							);
							return `${dateToStr(date)} - ${dateToStr(endDate)}`;
						},
					},
				],
			},
		],
		useKey: 'ctrlKey',
		trigger: 'wheel',
		element: () => instance.$root.querySelector('.gantt_task') as HTMLElement,
	});

	return instance;
}

function useGanttTasks(projectId: number) {
	return useGetGanttData(projectId, {
		query: {
			select: (data) => ({
				realDeadline: data.realDeadline
					? dayjs(data.realDeadline).startOf('day').toDate()
					: undefined,
				deadline: data.deadline
					? dayjs(data.deadline).startOf('day').toDate()
					: undefined,
				data: {
					data: data.tasks.map((e) => ({
						...e,
						type: e.id.startsWith('stage') ? 'project' : 'task',
						text: e.title,
						start_date: dayjs(e.startDate ?? e.planStartDate)
							.startOf('day')
							.toDate(),
						end_date: dayjs(e.endDate ?? e.planEndDate)
							.startOf('day')
							.toDate(),
						plan_start_date: dayjs(e.planStartDate).startOf('day').toDate(),
						plan_end_date: dayjs(e.planEndDate).startOf('day').toDate(),
						textColor: 'black', // e.status === ProjectWorkStatus.Open ? 'black' : 'white',
						isOverhead: e.isOverhead,
						color:
							e.status === ProjectWorkStatus.Open
								? '#979797'
								: e.status === ProjectWorkStatus.InProgress
									? '#537cfa'
									: e.status === ProjectWorkStatus.Done
										? '#f1c40f'
										: '#8AD554',
					})),
					baselines: data.tasks.map((e, idx) => ({
						id: idx + 1,
						task_id: e.id,
						start_date: dayjs(e.planStartDate).startOf('day').toDate(),
						end_date: dayjs(e.planEndDate).startOf('day').toDate(),
						duration: dayjs(e.planEndDate)
							.startOf('day')
							.diff(dayjs(e.planStartDate).startOf('day'), 'day'),
					})),
					links: data.links,
				},
			}),
		},
	});
}
