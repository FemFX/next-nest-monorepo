'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetStage } from '@manage-easy/sdk/hooks/stages';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetStage(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.stages, label: 'Этапы' },
				{
					href: routes.stage(params.id),
					label: title ?? 'Загрузка...',
				},
				{ label: 'Чек-листы' },
			]}
		/>
	);
}
