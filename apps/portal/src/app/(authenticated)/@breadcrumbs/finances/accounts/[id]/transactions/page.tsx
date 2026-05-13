'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetFinancialAccount } from '@manage-easy/sdk/hooks/financialAccounts';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data } = useGetFinancialAccount(Number(params.id), {
		query: {
			select: (data) => ({
				title: data.title,
				type: data.type,
			}),
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.finances, label: 'Финансы' },
				{
					href: routes.financeAccounts,
					label:
						data?.type === 'Individual'
							? 'Подотчетные счета'
							: 'Счета компании',
				},
				{
					href: routes.financeAccount(params.id),
					label: data?.title ?? 'Загрузка...',
				},
				{ label: 'Денежные операции' },
			]}
		/>
	);
}
