'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetTransaction } from '@manage-easy/sdk/hooks/transactions';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();
	const { data } = useGetTransaction(Number(params.id), {
		query: { select: (data) => ({ id: data.id, title: data.title }) },
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.finances, label: 'Финансы' },
				{ href: routes.financeOperations, label: 'Денежные операции' },
				{
					href: routes.financeOperation(params.id),
					label: data?.title ?? 'Загрузка...',
				},
				{ label: 'Комментарии' },
			]}
		/>
	);
}
