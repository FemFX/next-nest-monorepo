'use client';
import { Card } from '@/components/ui/card';
import CalendarHeatmap from 'react-calendar-heatmap';
import 'react-calendar-heatmap/dist/styles.css';
import { FileCard } from '@/components/(storage)/file-card';
import { FileType } from '@/lib/file-type';
import { getStorageObjectViewUrl } from '@/utils/get-storage-object-view-url';
import { Text } from '@gravity-ui/uikit';
import { useGetProjectIssues } from '@manage-easy/sdk/hooks/projectIssues';
import { useGetProjectMedia } from '@manage-easy/sdk/hooks/projectMedia';
import { useGetProjectReports } from '@manage-easy/sdk/hooks/projectReports';
import { useGetProjectWorks } from '@manage-easy/sdk/hooks/projectsWorks';
import { ProjectIssueType, ProjectWorkStatus } from '@manage-easy/sdk/types';
import { formatDateDefault, formatFileSize } from '@manage-easy/utils';
import dayjs from 'dayjs';
import { ReactNode } from 'react';
import 'dayjs/locale/ru';

dayjs.locale('ru');

export function ProjectConstructionPageInner({
	projectId,
}: { projectId: number }) {
	const { data: reports } = useGetProjectReports({ projectId });
	const { data: media } = useGetProjectMedia({ projectId });
	const { data: works } = useGetProjectWorks(
		{ projectId },
		{
			query: {
				select: (data) =>
					data.filter((item) => item.status !== ProjectWorkStatus.Open),
			},
		},
	);
	const { data: issues } = useGetProjectIssues({ projectId });

	const values = [
		...(reports?.flatMap((report) => {
			const createdAt = dayjs(report.createdAt);
			const dates = [];

			dates.push(createdAt.format('YYYY-MM-DD'));

			return dates;
		}) ?? []),
		...(works?.flatMap((work) => {
			const from = dayjs(work.factStartedAt);
			const to = dayjs(work.factCompletedAt);
			const dates = [];

			for (
				let date = from;
				date.isBefore(to) || date.isSame(to, 'day');
				date = date.add(1, 'day')
			) {
				dates.push(date.format('YYYY-MM-DD'));
			}

			return dates;
		}) ?? []),
		...(issues?.flatMap((issue) => {
			const dates = [];
			if (issue.createdAt)
				dates.push(dayjs(issue.createdAt).format('YYYY-MM-DD'));
			if (issue.revealedAt)
				dates.push(dayjs(issue.revealedAt).format('YYYY-MM-DD'));
			if (issue.resolvedAt)
				dates.push(dayjs(issue.resolvedAt).format('YYYY-MM-DD'));
			return dates;
		}) ?? []),
		...(media
			?.filter((item) => item.startedAt !== null && item.completedAt !== null)
			.flatMap((item) => {
				const from = dayjs(item.startedAt);
				const to = dayjs(item.completedAt);
				const dates = [];

				for (
					let date = from;
					date.isBefore(to) || date.isSame(to, 'day');
					date = date.add(1, 'day')
				) {
					dates.push(date.format('YYYY-MM-DD'));
				}

				return dates;
			}) ?? []),
	].reduce(
		(acc, date) => {
			acc[date] = (acc[date] || 0) + 1;
			return acc;
		},
		{} as Record<string, number>,
	);

	const heatmapValues = Object.entries(values || {}).map(([date, count]) => ({
		date,
		count,
	}));

	const allEvents = [
		...(reports?.map((report) => ({
			date: formatDateDefault(report.createdAt),
			content: `Добавлен отчет: ${report.title}`,
			type: 'report',
		})) ?? []),
		// ...(reports?.map((report) => ({
		// 	date: formatDateDefault(report.to),
		// 	content: `Отчет: ${report.title} (Дата конца)`,
		// 	type: 'report',
		// })) ?? []),
		...(works?.map((work) => ({
			date: formatDateDefault(work.factStartedAt),
			content: `Начата работа: ${work.title} `,
			type: 'work',
		})) ?? []),
		...(works?.map((work) => ({
			date: formatDateDefault(work.factCompletedAt),
			content: `Завершена работа: ${work.title}`,
			type: 'work',
		})) ?? []),
		...(issues?.map((issue) => ({
			date: formatDateDefault(issue.createdAt),
			content: `${issue.type === ProjectIssueType.Defect ? 'Добавлена дефектовка' : 'Добавлено предписание'}: ${issue.title}`,
			type: 'issue',
		})) ?? []),
		...(issues?.map((issue) => ({
			date: formatDateDefault(issue.revealedAt),
			content: `${issue.type === ProjectIssueType.Defect ? 'Выявлена дефектовка' : 'Выявлено предписание'}: ${issue.title}`,
			type: 'issue',
		})) ?? []),
		...(issues?.map((issue) => ({
			date: formatDateDefault(issue.resolvedAt),
			content: `${issue.type === ProjectIssueType.Defect ? 'Исправлена дефектовка' : 'Исправлено предписание'}: ${issue.title}`,
			type: 'issue',
		})) ?? []),
		...(media?.map(({ file, createdAt }) => ({
			date: formatDateDefault(createdAt),
			content: (
				<FileCard
					className="w-fit min-w-[300px]"
					key={file.id}
					title={`${file.title}${!file.title.includes(file.object.extension) ? file.object.extension : ''}`}
					description={formatFileSize(BigInt(file.object.size), true, 2)}
					type={FileType.Image}
					src={getStorageObjectViewUrl(file.object.id)}
					owner={file.owner}
				/>
			),
			type: 'media',
		})) ?? []),
	];

	const groupedEvents = allEvents.reduce(
		(acc, event) => {
			const dateKey = event.date;
			if (!acc[dateKey]) {
				acc[dateKey] = [];
			}
			acc[dateKey].push(event);
			return acc;
		},
		{} as Record<string, { date: string; content: ReactNode; type: string }[]>,
	);

	const sortedDates = Object.keys(groupedEvents).sort((a, b) => {
		const dateA = dayjs(a, 'DD.MM.YYYY');
		const dateB = dayjs(b, 'DD.MM.YYYY');

		return dateB.isAfter(dateA) ? 1 : -1;
	});

	return (
		<Card
			view="raised"
			className="size-full! px-[16px] pb-[16px] overflow-y-auto relative"
		>
			<div className="sticky top-0 pb-1 pt-[16px] bg-white z-[99999]">
				<CalendarHeatmap
					monthLabels={[
						dayjs().month(0).format('MMM'),
						dayjs().month(1).format('MMM'),
						dayjs().month(2).format('MMM'),
						dayjs().month(3).format('MMM'),
						dayjs().month(4).format('MMM'),
						dayjs().month(5).format('MMM'),
						dayjs().month(6).format('MMM'),
						dayjs().month(7).format('MMM'),
						dayjs().month(8).format('MMM'),
						dayjs().month(9).format('MMM'),
						dayjs().month(10).format('MMM'),
						dayjs().month(11).format('MMM'),
					]}
					startDate={dayjs().startOf('year').toDate()}
					endDate={dayjs().endOf('year').toDate()}
					values={heatmapValues}
					titleForValue={(value) =>
						value ? `Дата: ${value.date}, Количество: ${value.count}` : ''
					}
				/>
			</div>
			{/* <ScrollArea className="h-full!  block! mt-2"> */}
			<div className="mt-8 h-full  flex flex-col">
				<Text className="mb-2" variant="subheader-2">
					Активность
				</Text>

				{sortedDates.map((date) => (
					<div key={date}>
						<div className="my-2 ps-2 first:mt-0">
							<h3 className="text-xs font-medium uppercase text-gray-500 dark:text-neutral-400">
								{date}
							</h3>
						</div>
						{groupedEvents[date].map((event, index) => (
							<TimelineItem
								key={`${event.type}-${index}`}
								date={event.date}
								content={event.content}
							/>
						))}
					</div>
				))}
			</div>
			{/* </ScrollArea> */}
		</Card>
	);
}
const TimelineItem = ({
	date,
	content,
}: {
	date: string;
	content: ReactNode;
}) => {
	return (
		<div className="group relative flex gap-x-3 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10">
			<div className="relative after:absolute after:bottom-0 after:start-3.5 after:top-0 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 last:after:hidden dark:after:bg-neutral-700 dark:group-hover:after:bg-neutral-600">
				<div className="size-7 relative z-10 flex items-center justify-center">
					<div className="size-2 rounded-full border-2 border-gray-300 bg-white group-hover:border-gray-600 dark:border-neutral-600 dark:bg-neutral-800 dark:group-hover:border-neutral-600" />
				</div>
			</div>
			<div className="grow p-2 pb-8">
				<h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
					{content}
				</h3>

				{/* {description && (
					<p className="mt-1 text-sm text-gray-600 dark:text-neutral-400">
						{description}
					</p>
				)}
				{author && (
					<button
						type="button"
						className="hover:shadow-2xs relative z-10 -ms-1 mt-1 inline-flex items-center gap-x-2 rounded-lg border border-transparent p-1 text-xs text-gray-500 hover:bg-white disabled:pointer-events-none disabled:opacity-50 dark:text-neutral-400 dark:hover:bg-neutral-800"
					>
						{authorImg ? (
							<img
								className="size-4 shrink-0 rounded-full"
								src={authorImg}
								alt="Avatar"
							/>
						) : (
							<span className="size-4 flex shrink-0 items-center justify-center rounded-full border border-gray-200 bg-white text-[10px] font-semibold uppercase text-gray-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400">
								{author[0]}
							</span>
						)}
						{author}
					</button>
				)} */}
			</div>
		</div>
	);
};
