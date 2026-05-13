'use client';
import { useGetFinancialArticle } from '@manage-easy/sdk/hooks/financialArticles';

export function FinancialArticleNavBarTitle({ id }: { id: number }) {
	const { data: title } = useGetFinancialArticle(id, {
		query: {
			select: (data) => data.title,
		},
	});
	return title ?? 'Загрузка...';
}
