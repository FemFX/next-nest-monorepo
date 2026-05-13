'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import { useGetTask } from '@manage-easy/sdk/hooks/tasks';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string; taskId: string }>();
	const { data: projectTitle } = useGetArchitecturalProject(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	const { data: title } = useGetTask(Number(params.taskId), {
		query: {
			select: (data) => data.title,
		},
	});
	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.projects, label: 'Проекты' },
				{ href: routes.architecturalProjects, label: 'Проектирование' },
				{
					href: routes.architecturalProject(params.id),
					label: projectTitle ?? 'Загрузка...',
				},
				{ href: routes.architecturalProjectTasks(params.id), label: 'Задачи' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
