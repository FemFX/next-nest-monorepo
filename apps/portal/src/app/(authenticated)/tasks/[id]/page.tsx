import { tasksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';
import { TaskPageInner } from './_inner';

type Params = Promise<{ id: string }>;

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

export default async function TaskPage({ params }: { params: Params }) {
	const { id } = await params;
	const taskId = Number(id);

	return <TaskPageInner taskId={taskId} />;
}
