import { TaskModal } from '@/app-configuration/modals/task';
import { tasksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return tasksService
		.getTaskTitle(Number(id))
		.then(({ data: task }) => ({
			title: `${task.title} | Задачи`,
		}))
		.catch(() => ({}));
}

type Params = Promise<{ id: string }>;

export default async function TaskModalPage({ params }: { params: Params }) {
	const { id } = await params;
	const taskId = Number(id);

	return <TaskModal taskId={taskId} />;
}
