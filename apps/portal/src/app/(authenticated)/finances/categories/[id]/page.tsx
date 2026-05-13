import { financialArticlesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { FinancialArticleNavBarTitle } from '@/app/(authenticated)/finances/categories/[id]/_nav-bar';
import { HeaderNavBar } from '@/components/layout/nav-bar/header';
import { TransactionCategoryPageInner } from './_components/inner';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return financialArticlesService
		.getFinancialArticle(Number(id))
		.then(({ data: financialArticle }) => ({
			title: `${financialArticle.title} | Статьи финансового учета`,
		}))
		.catch(() => ({}));
}

export default async function TransactionCategoryPage({
	params,
}: {
	params: Params;
}) {
	const { id } = await params;

	return (
		<>
			<HeaderNavBar title={<FinancialArticleNavBarTitle id={Number(id)} />} />
			<div className="flex flex-col gap-[24px] rounded-[12px] bg-white px-[24px] py-[20px]">
				<TransactionCategoryPageInner id={Number(id)} />
			</div>
		</>
	);
}
