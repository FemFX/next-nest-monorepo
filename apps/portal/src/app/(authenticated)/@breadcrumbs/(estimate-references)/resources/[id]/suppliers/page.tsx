'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetResource } from '@manage-easy/sdk/hooks/resources';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetResource(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.resources, label: 'Ресурсы' },
				{
					href: routes.resource(params.id),
					label: title ?? 'Загрузка...',
				},
				{ label: 'Поставщики' },
			]}
		/>
	);
}
