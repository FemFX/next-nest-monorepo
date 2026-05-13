'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetArchitecturalProject } from '@manage-easy/sdk/hooks/architecturalProjects';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data: title } = useGetArchitecturalProject(Number(params.id), {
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
					label: title ?? 'Загрузка...',
				},
				{ label: 'История взаимодействия' },
			]}
		/>
	);
}
