'use client';

import { useUser } from '@/components/providers/session.provider';
import dayjs from '@/lib/dayjs';
import { useGetTasks } from '@manage-easy/sdk/hooks/tasks';
import { TaskEntity, TaskableEntity } from '@manage-easy/sdk/types';
import { PropsWithChildren, createContext, useContext } from 'react';

export enum TasksTab {
	My = 'my',
	Assigned = 'assigned',
	WaitingReview = 'waitingReview',
	All = 'all',
	Completed = 'completed',
	Archived = 'archived',
}

interface TasksContextProps {
	isLoading: boolean;
	my: {
		today: TaskEntity[];
		tomorrow: TaskEntity[];
		thisWeek: TaskEntity[];
		nextWeek: TaskEntity[];
		later: TaskEntity[];
		overdue: TaskEntity[];
		done: TaskEntity[];
		completed: TaskEntity[];
		count: number;
	};
	assigned: {
		today: TaskEntity[];
		tomorrow: TaskEntity[];
		thisWeek: TaskEntity[];
		nextWeek: TaskEntity[];
		later: TaskEntity[];
		overdue: TaskEntity[];
		done: TaskEntity[];
		completed: TaskEntity[];
		count: number;
	};
	waitingReview: TaskEntity[];
	all: TaskEntity[];
	completed: TaskEntity[];
	archived: TaskEntity[];
}

const TasksContext = createContext<TasksContextProps | null>(null);

function taskCategory(task: TaskEntity) {
	if (task.status === 'Done') {
		return 'done';
	}
	if (task.status === 'Completed') {
		return 'completed';
	}

	const dueDate = dayjs(task.dueDate);
	const now = dayjs();

	if (dueDate.isBefore(now.startOf('day'))) {
		return 'overdue';
	}
	if (now.isSame(dueDate, 'day')) {
		return 'today';
	}
	if (now.add(1, 'day').isSame(dueDate, 'day')) {
		return 'tomorrow';
	}
	if (dayjs(dueDate).isSame(now, 'week')) {
		return 'thisWeek';
	}
	if (
		dayjs(dueDate).isBetween(
			now.add(1, 'week').startOf('week'),
			now.add(1, 'week').endOf('week'),
			'day',
			'[]',
		)
	) {
		return 'nextWeek';
	}

	return 'later';
}

function processTasks(
	data: TaskEntity[],
	currentUserId: number,
	archivedTasks?: TaskEntity[],
): Omit<TasksContextProps, 'isLoading'> {
	const myTasks: TasksContextProps['my'] = {
		today: [],
		tomorrow: [],
		thisWeek: [],
		nextWeek: [],
		later: [],
		overdue: [],
		done: [],
		completed: [],
		count: 0,
	};
	const assignedTasks: TasksContextProps['assigned'] = {
		today: [],
		tomorrow: [],
		thisWeek: [],
		nextWeek: [],
		later: [],
		overdue: [],
		done: [],
		completed: [],
		count: 0,
	};
	const waitingReviewTasks: TasksContextProps['waitingReview'] = [];
	const allTasks: TasksContextProps['all'] = [];
	const completedTasks: TasksContextProps['all'] = [];

	for (const task of data) {
		allTasks.push(task);
		if (task.status === 'Completed') {
			completedTasks.push(task);
		}

		const category = taskCategory(task);
		const members = [
			task.assignee,
			...task.coAssignees,
			...task.observers,
			task.creator,
		].filter((e) => e !== undefined);

		if (
			(members.length === 0 && task.ownerId === currentUserId) ||
			task.assignee?.userId === currentUserId ||
			task.coAssignees.some((member) => member.userId === currentUserId)
		) {
			myTasks[category].push(task);
			if (task.status !== 'Done' && task.status !== 'Completed') {
				myTasks.count += 1;
			}
		} else if (
			task.creator?.userId === currentUserId ||
			task.observers.some((member) => member.userId === currentUserId)
		) {
			assignedTasks[category].push(task);
			if (task.status !== 'Completed') {
				assignedTasks.count += 1;
			}
			if (task.status === 'Done') {
				waitingReviewTasks.push(task);
			}
		}
	}
	return {
		my: myTasks,
		assigned: assignedTasks,
		waitingReview: waitingReviewTasks,
		all: allTasks,
		completed: completedTasks,
		archived: archivedTasks ?? [],
	};
}

export function TasksProvider({
	entity,
	isArchived,
	userId,
	children,
}: PropsWithChildren<{
	entity?: {
		entityId: number;
		entityType: TaskableEntity;
	};
	isArchived?: boolean;
	userId?: number;
}>) {
	const { data, isLoading } = useGetTasks({
		...entity,
		userId,
	});
	const { data: archivedTasks, isLoading: isArchivedLoading } = useGetTasks(
		{
			...entity,
			isArchived: true,
			userId,
		},
		{ query: { enabled: isArchived } },
	);

	const user = useUser();

	const tasks = processTasks(data ?? [], user.id, archivedTasks);

	return (
		<TasksContext value={{ isLoading, ...tasks }}>{children}</TasksContext>
	);
}

export function useTasks() {
	const ctx = useContext(TasksContext);
	if (!ctx) {
		throw new Error('useTasks must be used within a TasksProvider');
	}
	return ctx;
}
