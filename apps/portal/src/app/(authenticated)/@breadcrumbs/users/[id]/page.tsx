'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetUser } from '@manage-easy/sdk/hooks/users';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data: title } = useGetUser(Number(params.id), {
		query: {
			select: (data) => data.displayName,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.users, label: 'Пользователи' },
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
