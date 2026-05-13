'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useGetTask } from '@manage-easy/sdk/hooks/tasks';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string; taskId: string }>();
	const { data: projectTitle } = useGetProject(Number(params.id), {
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
				{ href: routes.constructionProjects, label: 'Строительные' },
				{
					href: routes.constructionProject(params.id),
					label: projectTitle ?? 'Загрузка...',
				},
				{ href: routes.constructionProjectTasks(params.id), label: 'Задачи' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
