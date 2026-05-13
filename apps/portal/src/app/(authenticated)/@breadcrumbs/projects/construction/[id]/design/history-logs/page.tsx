'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetProject } from '@manage-easy/sdk/hooks/projects';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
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
					label: title ?? 'Загрузка...',
				},
				{
					href: routes.constructionProjectConstruction(params.id),
					label: 'Строительство',
				},
				{
					href: routes.constructionProjectDesign(params.id),
					label: 'Проектирование',
				},
				{ label: 'История взаимодействия' },
			]}
		/>
	);
}
