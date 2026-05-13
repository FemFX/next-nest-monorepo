'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetWork } from '@manage-easy/sdk/hooks/works';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetWork(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.works, label: 'Работы' },
				{
					href: routes.work(params.id),
					label: title ?? 'Загрузка...',
				},
				{ label: 'Субподрядчики' },
			]}
		/>
	);
}
