'use client';

import { Card, Text } from '@gravity-ui/uikit';
import { cn } from '@manage-easy/cn';
import { ScrollArea } from '@manage-easy/ui';
import { TaskLabels } from './labels';
import {
	AddTaskEntityButton,
	TaskCoverSection,
	TaskEntities,
	TaskInfo,
	TaskLifeCycle,
	TaskMembersSection,
} from './properties';

export const TaskInfoCard = ({
	taskId,
	className,
}: { taskId: number; className?: string }) => {
	return (
		<Card
			className={cn(
				'flex md:w-[500px] flex-none flex-col px-[24px] py-[20px]',
				className,
			)}
		>
			<ScrollArea className="h-full">
				<TaskCoverSection taskId={taskId} />
				<TaskInfo taskId={taskId} />
				<Text as="h2" variant="subheader-2" className="my-4">
					Участники
				</Text>
				<TaskMembersSection taskId={taskId} />
				<div className="my-4 flex items-center">
					<Text as="h2" variant="subheader-2">
						Связи
					</Text>
					<AddTaskEntityButton taskId={taskId} />
				</div>
				<TaskEntities taskId={taskId} />
				<Text as="h2" variant="subheader-2" className="my-4">
					Жизненный цикл
				</Text>
				<TaskLifeCycle taskId={taskId} />
				{/*<Text as="h2" variant="subheader-2" className="my-4">*/}
				{/*	Теги*/}
				{/*</Text>*/}
				{/*<TaskTags taskId={taskId} />*/}

				<TaskLabels taskId={taskId} />
			</ScrollArea>
		</Card>
	);
};
