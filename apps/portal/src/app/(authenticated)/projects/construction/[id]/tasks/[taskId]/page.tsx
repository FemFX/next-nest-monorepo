import { TaskPageInner } from '@/app/(authenticated)/tasks/[id]/_inner';
import { tasksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

type Params = Promise<{ taskId: string }>;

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

export default async function TaskPage({ params }: { params: Params }) {
	const { taskId } = await params;

	return <TaskPageInner taskId={Number(taskId)} />;
}
