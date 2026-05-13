'use client';

import { TasksDashboardGrid } from '@/app/(authenticated)/tasks/_components/dashboard/grid';
import { TasksDashboardMenu } from '@/app/(authenticated)/tasks/_components/dashboard/menu';
import {
	TasksProvider,
	TasksTab,
} from '@/app/(authenticated)/tasks/_components/provider';
import { Card } from '@/components/ui/card';
import { Text, useMobile } from '@gravity-ui/uikit';
import { Show } from '@manage-easy/gravity-ui-extended';
import { TaskableEntity } from '@manage-easy/sdk/types';
import { PanelHeaderBack } from '@vkontakte/vkui';
import { useState } from 'react';
import { TaskStats } from './task-stats';

type Tab = TasksTab | 'dashboard';

export function TasksDashboard() {
	const isMobile = useMobile();
	const [history, setHistory] = useState<Array<Tab | null>>([TasksTab.My]);
	const [view, setView] = useState<Tab | null>(
		isMobile ? null : history[history.length - 1],
	);

	// const go = useCallback((panel: Tab) => {
	// 	setHistory((prevHistory) => [...prevHistory, panel]);
	// }, []);

	// const goBack = useCallback(() => {
	// 	setHistory((prevHistory) => prevHistory.slice(0, -1));
	// }, []);

	const [userId, setUserId] = useState<number | null>(null);
	const [entity, setEntity] = useState<{
		entityId: number;
		entityType: TaskableEntity;
	} | null>(null);

	return (
		<TasksProvider
			isArchived
			entity={entity ?? undefined}
			userId={userId ?? undefined}
		>
			<div className="size-full flex flex-col gap-5 sm:flex-row">
				<Show when={!view || !isMobile}>
					<div className="flex w-full flex-col gap-[24px] overflow-hidden rounded-[12px] bg-white sm:w-[350px]">
						<TasksDashboardMenu
							view={view as Tab}
							setView={setView}
							entity={entity}
							setEntity={setEntity}
							userId={userId}
							setUserId={setUserId}
						/>
					</div>
				</Show>
				<Show when={view && isMobile}>
					<Card
						view="raised"
						className="flex w-full items-center justify-between px-2"
					>
						<PanelHeaderBack onClick={() => setView(null)} />

						<Text variant="subheader-3">{viewTitleMapper[view as Tab]}</Text>
					</Card>
				</Show>
				<Show when={view}>
					<div className="size-full flex flex-col gap-[8px]">
						<div className="size-full flex flex-col gap-[24px] overflow-hidden rounded-[12px] bg-white">
							{view === 'dashboard' ? (
								<TaskStats />
							) : (
								<TasksDashboardGrid view={view as TasksTab} entity={entity} />
							)}
						</div>
					</div>
				</Show>
			</div>
		</TasksProvider>
	);
}
const viewTitleMapper: Record<Tab, string> = {
	[TasksTab.All]: 'Все',
	[TasksTab.My]: 'Мои задачи',
	[TasksTab.Assigned]: 'Наблюдаю',
	[TasksTab.WaitingReview]: 'Принять в работу',
	[TasksTab.Completed]: 'Завершенные',
	[TasksTab.Archived]: 'Архивированные',
	dashboard: 'Статистика',
};
