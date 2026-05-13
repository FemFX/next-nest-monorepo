'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string; architecturalProjectId: string }>();
	const { data: projectTitle } = useGetProject(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});
	const { data: title } = useGetProject(Number(params.id), {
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

				{
					label: 'Проектирование',
					href: routes.constructionProjectDesign(params.id),
				},
				{
					label: title ?? 'Загрузка...',
				},
			]}
		/>
	);
}
