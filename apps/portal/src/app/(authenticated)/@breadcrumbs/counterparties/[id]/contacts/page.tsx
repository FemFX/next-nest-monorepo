'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetCounterparty } from '@manage-easy/sdk/hooks/counterparties';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data: title } = useGetCounterparty(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.counterparties, label: 'Контрагенты' },
				{ label: title ?? 'Загрузка...', href: routes.counterparty(params.id) },
				{ label: 'Контакты' },
			]}
		/>
	);
}
