'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetContact } from '@manage-easy/sdk/hooks/contacts';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data: title } = useGetContact(Number(params.id), {
		query: { select: (data) => data.title },
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.contacts, label: 'Контакты' },
				{ label: title ?? 'Загрузка...', href: routes.contact(params.id) },
				{ label: 'История взаимодействия' },
			]}
		/>
	);
}
