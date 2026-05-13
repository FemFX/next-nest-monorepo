import { TaskModal } from '@/app-configuration/modals/task';
import { tasksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { taskId } = await params;
	return tasksService
		.getTaskTitle(Number(taskId))
		.then(({ data: task }) => ({
			title: `${task.title} | Задачи`,
		}))
		.catch(() => ({}));
}

type Params = Promise<{ taskId: string }>;

export default async function TaskModalPage({ params }: { params: Params }) {
	const { taskId } = await params;

	return <TaskModal taskId={Number(taskId)} />;
}
