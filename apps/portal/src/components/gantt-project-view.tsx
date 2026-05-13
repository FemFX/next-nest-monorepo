import dayjs from '@/lib/dayjs';
import { Gantt as BaseGantt, GanttStatic, Task } from '@manage-easy/gantt';
import { useGetGanttData } from '@manage-easy/sdk/hooks/projects';
import { ProjectWorkStatus } from '@manage-easy/sdk/types';
import { useEffect, useRef } from 'react';
import '@/styles/gantt.css';
import { cn } from '@manage-easy/cn';
import { useMediaQuery } from '@mantine/hooks';

export function ProjectGanttView({
	projectId,
	zoom,
	short,
	className,
}: {
	projectId: number;
	zoom?: 'День' | 'Неделя' | 'Месяц' | 'Квартал';
	short?: boolean;
	className?: string;
}) {
	if (short) {
		return (
			<GanttShort projectId={projectId} zoom={zoom} className={className} />
		);
	}

	return <Gantt projectId={projectId} zoom={zoom} className={className} />;
}

function GanttShort({
	projectId,
	zoom,
	className,
}: {
	projectId: number;
	zoom?: 'День' | 'Неделя' | 'Месяц' | 'Квартал';
	className?: string;
}) {
	const isMobile = useMediaQuery('(max-width: 1024px)');
	const gantt = useRef<GanttStatic>(null);
	const container = useRef<HTMLDivElement>(null);

	const { data } = useGetGanttData(projectId, {
		query: {
			select: (data) => ({
				realDeadline: data.realDeadline
					? new Date(data.realDeadline)
					: undefined,
				deadline: data.deadline ? new Date(data.deadline) : undefined,
				data: {
					data: data.tasks
						.filter((e) => e.id.startsWith('stage-'))
						.map((e) => ({
							...e,
							text: e.title,
							start_date: new Date(e.startDate ?? e.planStartDate),
							end_date: new Date(e.endDate ?? e.planEndDate),
							textColor:
								e.status === ProjectWorkStatus.Open ? 'black' : 'white',
							color:
								e.status === ProjectWorkStatus.Open
									? '#DAE0E7'
									: e.status === ProjectWorkStatus.InProgress
										? '#A4CFFB'
										: '#8AD554',
							readonly: true,
						})),
				},
			}),
		},
	});

	useEffect(() => {
		if (!container.current) {
			return;
		}
		const instance = BaseGantt.getGanttInstance();

		instance.setSkin('material');

		instance.plugins({
			marker: true,
			tooltip: true,
		});

		instance.templates.tooltip_text = (start: Date, end: Date, task: Task) => {
			const startDate = dayjs(start).format('DD.MM.YYYY');
			const endDate = dayjs(end).format('DD.MM.YYYY');

			return `
				<div>
					<b>${task.text}</b><br/>
					${startDate} → ${endDate}
				</div>
			`;
		};

		instance.i18n.setLocale('ru');

		instance.config.show_progress = false;

		instance.config.columns = [
			{
				name: 'text',
				label: 'Этапы',
				tree: true,
				min_width: 180,
				resize: true,
			},
			{
				name: 'period',
				label: 'Период',
				width: 350,
				min_width: 200,
				resize: true,
				template: (task) => {
					const startDate = dayjs(task.start_date);
					const endDate = dayjs(task.end_date);

					let formattedDates: string;

					if (startDate.year() === endDate.year()) {
						if (startDate.month() === endDate.month()) {
							formattedDates = `${startDate.format('DD')}-${endDate.format('DD MMM')}`;
						} else {
							formattedDates = `${startDate.format('DD MMM')} - ${endDate.format('DD MMM')}`;
						}
					} else {
						formattedDates = `${startDate.format('DD.MM.YYYY')} - ${endDate.format('DD.MM.YYYY')}`;
					}

					const duration = endDate.diff(startDate, 'days') + 1;
					return `${formattedDates} (${duration} дн.)`;
				},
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
							min_width: 300,
							width: 400,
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
								const endDate = instance.date.add(
									date,
									7 - date.getDay(),
									'day',
								);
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
		});

		instance.templates.task_class = (start, end, task) => 'work';

		instance.templates.timeline_cell_class = (item, date) => {
			if (date.getDay() === 0 || date.getDay() === 6) {
				return 'weekend';
			}
		};
		instance.templates.scale_cell_class = (date) => {
			if (date.getDay() === 0 || date.getDay() === 6) {
				return 'weekend';
			}
		};

		const today = new Date();
		const dateToStr = instance.date.date_to_str(instance.config.task_date);

		instance.addMarker({
			start_date: today,
			css: 'today',
			text: 'Сегодня',
			title: `Сегодня: ${dateToStr(today)}`,
		});

		instance.init(container.current);

		gantt.current = instance;

		return () => {
			// gantt.current?.destructor();
			if (container.current) {
				container.current.innerHTML = '';
			}
		};
	}, [isMobile]);

	useEffect(() => {
		if (gantt.current && zoom) {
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
		if (instance && data) {
			const scrollPos = instance.getScrollState();
			instance.parse(data.data);
			instance.scrollTo(scrollPos.x, scrollPos.y);
		}
	}, [data]);

	return <div ref={container} className={cn('size-full', className)} />;
}

function Gantt({
	projectId,
	zoom,
	className,
}: {
	projectId: number;
	zoom?: 'День' | 'Неделя' | 'Месяц' | 'Квартал';
	className?: string;
}) {
	const isMobile = useMediaQuery('(max-width: 1024px)');
	const gantt = useRef<GanttStatic>(null);
	const container = useRef<HTMLDivElement>(null);

	const { data } = useGetGanttData(projectId, {
		query: {
			select: (data) => ({
				realDeadline: data.realDeadline
					? new Date(data.realDeadline)
					: undefined,
				deadline: data.deadline ? new Date(data.deadline) : undefined,
				data: {
					data: data.tasks.map((e) => ({
						...e,
						text: e.title,
						start_date: new Date(e.startDate ?? e.planStartDate),
						end_date: new Date(e.endDate ?? e.planEndDate),
						textColor: e.status === ProjectWorkStatus.Open ? 'black' : 'white',
						color:
							e.status === ProjectWorkStatus.Open
								? '#DAE0E7'
								: e.status === ProjectWorkStatus.InProgress
									? '#A4CFFB'
									: '#8AD554',
						readonly: true,
					})),
					links: data.links.map((e) => ({
						...e,
						readonly: true,
					})),
				},
			}),
		},
	});

	useEffect(() => {
		if (!container.current) {
			return;
		}
		const instance = BaseGantt.getGanttInstance();

		instance.setSkin('material');

		instance.plugins({
			marker: true,
			tooltip: true,
		});

		instance.templates.tooltip_text = (start: Date, end: Date, task: Task) => {
			const startDate = dayjs(start).format('DD.MM.YYYY');
			const endDate = dayjs(end).format('DD.MM.YYYY');

			return `
				<div>
					<b>${task.text}</b><br/>
					${startDate} → ${endDate}
				</div>
			`;
		};

		instance.i18n.setLocale('ru');

		instance.config.show_progress = false;

		instance.config.columns = [
			{
				name: 'text',
				label: 'Работы',
				tree: true,
				min_width: 180,
				resize: true,
				template: (task) => `${instance.getWBSCode(task)} ${task.text}`,
			},
			{
				name: 'period',
				label: 'Период',
				width: 350,
				min_width: 200,
				resize: true,
				template: (task) => {
					const startDate = dayjs(task.start_date);
					const endDate = dayjs(task.end_date);

					let formattedDates: string;

					if (startDate.year() === endDate.year()) {
						if (startDate.month() === endDate.month()) {
							formattedDates = `${startDate.format('DD')}-${endDate.format('DD MMM')}`;
						} else {
							formattedDates = `${startDate.format('DD MMM')} - ${endDate.format('DD MMM')}`;
						}
					} else {
						formattedDates = `${startDate.format('DD.MM.YYYY')} - ${endDate.format('DD.MM.YYYY')}`;
					}

					const duration = endDate.diff(startDate, 'days') + 1;
					return `${formattedDates} (${duration} дн.)`;
				},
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
							min_width: 300,
							width: 400,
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
								const endDate = instance.date.add(
									date,
									7 - date.getDay(),
									'day',
								);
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
		});

		instance.templates.task_class = (start, end, task) => {
			if (task.id.toString().startsWith('stage-')) {
				return 'stage';
			}
			if (task.id.toString().startsWith('work-')) {
				return 'work';
			}
			return '';
		};

		instance.templates.timeline_cell_class = (item, date) => {
			if (date.getDay() === 0 || date.getDay() === 6) {
				return 'weekend';
			}
		};
		instance.templates.scale_cell_class = (date) => {
			if (date.getDay() === 0 || date.getDay() === 6) {
				return 'weekend';
			}
		};

		const today = new Date();
		const dateToStr = instance.date.date_to_str(instance.config.task_date);

		instance.addMarker({
			start_date: today,
			css: 'today',
			text: 'Сегодня',
			title: `Сегодня: ${dateToStr(today)}`,
		});

		instance.init(container.current);

		gantt.current = instance;

		return () => {
			// gantt.current?.destructor();
			if (container.current) {
				container.current.innerHTML = '';
			}
		};
	}, [isMobile]);

	useEffect(() => {
		if (gantt.current && zoom) {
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
		if (instance && data) {
			const scrollPos = instance.getScrollState();
			instance.parse(data.data);
			instance.scrollTo(scrollPos.x, scrollPos.y);
		}
	}, [data]);

	return <div ref={container} className={cn('size-full', className)} />;
}
