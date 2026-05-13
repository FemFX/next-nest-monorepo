'use client';

import { BreadcrumbSlotTemplate } from '@/components/ui/breadcrumbs-slot';
import { routes } from '@/lib/routes';
import { useGetFinancialArticle } from '@manage-easy/sdk/hooks/financialArticles';
import { useParams } from 'next/navigation';

export default function BreadcrumbSlot() {
	const params = useParams<{ id: string }>();

	const { data: title } = useGetFinancialArticle(Number(params.id), {
		query: {
			select: (data) => data.title,
		},
	});

	return (
		<BreadcrumbSlotTemplate
			items={[
				{ href: routes.finances, label: 'Финансы' },
				{
					href: routes.financeCategories,
					label: 'Статьи финансового учета',
				},
				{ label: title ?? 'Загрузка...' },
			]}
		/>
	);
}
