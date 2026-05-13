'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetCompanyLegalEntity } from '@manage-easy/sdk/hooks/legalEntities';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetCompanyLegalEntity(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.settings, label: 'Настройки' },
				{ href: routes.legalEntities, label: 'Юридические лица' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
