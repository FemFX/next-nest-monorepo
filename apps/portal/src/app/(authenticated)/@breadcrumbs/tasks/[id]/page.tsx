'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetTask } from '@manage-easy/sdk/hooks/tasks';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data: title } = useGetTask(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.tasks, label: 'Задачи' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
