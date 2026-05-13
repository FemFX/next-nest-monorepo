'use client';
import { TaskEntity, TaskableEntity } from '@manage-easy/sdk/types';
import { ScrollArea } from '@manage-easy/ui';

import { TasksCollectionWrapper } from '@/app-configuration/collection-wrappers/tasks-collection-wrapper';

import { TaskCard, TaskCardLine } from '@/app-configuration/cards/task-card';
import {
	TasksTab,
	useTasks,
} from '@/app/(authenticated)/tasks/_components/provider';
import { Disclosure, Divider, Text } from '@gravity-ui/uikit';

export function TasksDashboardGrid({
	view,
	entity,
}: {
	view: TasksTab;
	entity: {
		entityId: number;
		entityType: TaskableEntity;
	} | null;
}) {
	const tasks = useTasks();

	switch (view) {
		case TasksTab.All:
			return (
				<TasksCollectionWrapper
					isEmpty={tasks.all.length === 0}
					description={getEmptyDescription(view)}
				>
					<ScrollArea>
						<div className="flex flex-col">
							{tasks.all.map((task) => (
								<TaskCard key={task.id} item={task} wide hasBorderBottom />
							))}
						</div>
					</ScrollArea>
				</TasksCollectionWrapper>
			);
		case TasksTab.Assigned:
			return (
				<ScrollArea>
					<TaskCategory title="На сегодня" tasks={tasks.assigned.today} />
					<Divider />
					<TaskCategory title="На завтра" tasks={tasks.assigned.tomorrow} />
					<Divider />
					<TaskCategory
						title="На этой неделе"
						tasks={tasks.assigned.thisWeek}
					/>
					<Divider />
					<TaskCategory
						title="На следующей неделе"
						tasks={tasks.assigned.nextWeek}
					/>
					<Divider />
					<TaskCategory title="Позже" tasks={tasks.assigned.later} />
					<Divider />
					<TaskCategory title="Просроченные" tasks={tasks.assigned.overdue} />
					<Divider />
					<TaskCategory title="На проверке" tasks={tasks.assigned.done} />
					<Divider />
					<TaskCategory
						title="Выполнены"
						tasks={tasks.assigned.completed}
						noDefaultExpanded
					/>
				</ScrollArea>
			);
		case TasksTab.Completed:
			return (
				<TasksCollectionWrapper
					isEmpty={tasks.completed.length === 0}
					description={getEmptyDescription(view)}
				>
					<ScrollArea>
						<div className="flex flex-col">
							{tasks.completed.map((task) => (
								<TaskCard key={task.id} item={task} wide hasBorderBottom />
							))}
						</div>
					</ScrollArea>
				</TasksCollectionWrapper>
			);
		case TasksTab.My:
			return (
				<ScrollArea>
					<TaskCategory title="На сегодня" tasks={tasks.my.today} />
					<Divider />
					<TaskCategory title="На завтра" tasks={tasks.my.tomorrow} />
					<Divider />
					<TaskCategory title="На этой неделе" tasks={tasks.my.thisWeek} />
					<Divider />
					<TaskCategory title="На следующей неделе" tasks={tasks.my.nextWeek} />
					<Divider />
					<TaskCategory title="Позже" tasks={tasks.my.later} />
					<Divider />
					<TaskCategory title="Просроченные" tasks={tasks.my.overdue} />
					<Divider />
					<TaskCategory
						title="На проверке"
						tasks={tasks.my.done}
						noDefaultExpanded
					/>
					<Divider />
					<TaskCategory
						title="Выполненные"
						tasks={tasks.my.completed}
						noDefaultExpanded
					/>
				</ScrollArea>
			);
		case TasksTab.WaitingReview:
			return (
				<TasksCollectionWrapper
					isEmpty={tasks.waitingReview.length === 0}
					description={getEmptyDescription(view)}
				>
					<ScrollArea>
						<div className="flex flex-col">
							{tasks.waitingReview.map((task) => (
								<TaskCard key={task.id} item={task} wide hasBorderBottom />
							))}
						</div>
					</ScrollArea>
				</TasksCollectionWrapper>
			);
		case TasksTab.Archived:
			return (
				<TasksCollectionWrapper
					isEmpty={tasks.archived.length === 0}
					description={getEmptyDescription(view)}
				>
					<ScrollArea>
						<div className="flex flex-col">
							{tasks.archived.map((task) => (
								<TaskCard key={task.id} item={task} wide hasBorderBottom />
							))}
						</div>
					</ScrollArea>
				</TasksCollectionWrapper>
			);
	}
}

function getEmptyDescription(tab: TasksTab) {
	switch (tab) {
		case TasksTab.My:
			return 'Нет задач, в которых вы исполнитель или соисполнитель';
		case TasksTab.All:
			return 'Нет задач';
		case TasksTab.Assigned:
			return 'Нет задач, в которых вы постановщик или наблюдатель';
		case TasksTab.WaitingReview:
			return 'Нет задач, которые нужно принять';
		case TasksTab.Completed:
			return 'Нет завершенных задач';
		case TasksTab.Archived:
			return 'Нет архивированных задач';
	}
}

function TaskCategory({
	title,
	tasks,
	noDefaultExpanded,
}: {
	title: string;
	tasks: TaskEntity[];
	noDefaultExpanded?: boolean;
}) {
	return (
		<div className="px-[16px] py-[12px]">
			<Disclosure
				defaultExpanded={tasks.length > 0 && !noDefaultExpanded}
				disabled={tasks.length === 0}
				summary={
					<>
						<Text>{title}</Text> <Text color="secondary">({tasks.length})</Text>
					</>
				}
			>
				<div className="mx-[-16px] mb-[-12px] pt-[12px]">
					<div className="flex flex-col border-t border-black/10">
						{tasks.map((task, i) => (
							<TaskCardLine
								key={task.id}
								item={task}
								noBorderBottom={i === tasks.length - 1}
							/>
						))}
					</div>
				</div>
			</Disclosure>
		</div>
	);
}
