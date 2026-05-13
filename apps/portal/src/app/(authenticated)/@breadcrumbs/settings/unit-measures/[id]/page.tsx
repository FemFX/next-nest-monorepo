'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetUnitMeasure } from '@manage-easy/sdk/hooks/unitMeasures';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetUnitMeasure(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.settings, label: 'Настройки' },
				{ href: routes.unitMeasures, label: 'Единицы измерения' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
