'use client';

import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { useGetFinancialArticle } from '@manage-easy/sdk/hooks/financialArticles';

export function LegalEntityHeaderNavBar({ id }: { id: number }) {
	const { data: title } = useGetFinancialArticle(id, {
		query: {
			select: (data) => data.title,
		},
	});

	return <HeaderNavBar title={title ?? 'Загрузка'} />;
}
