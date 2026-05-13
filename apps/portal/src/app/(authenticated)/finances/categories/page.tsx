import { TransactionType } from '@manage-easy/sdk/types';
import type { Metadata } from 'next';

import { CreateTransactionCategoryButton } from '@/app-configuration/create-buttons/create-transaction-category-button';
import { TransactionCategoriesDataTable } from '@/app-configuration/data-tables/transaction-categories';
import { Layout } from '@/components/layout';
import { ViewSwitcherPanel } from '@/components/layout/nav-bar';

export const metadata: Metadata = {
	title: 'Статьи финансового учета',
};

export default function TransactionCategoriesPage() {
	return (
		<Layout
			navBar={{
				title: 'Статьи финансового учета',
				top: {
					viewSwitcher: ['outcome', 'income'],
					right: <CreateTransactionCategoryButton />,
					search: true,
				},
			}}
		>
			<ViewSwitcherPanel id="outcome" views={['outcome', 'income']}>
				<TransactionCategoriesDataTable type={TransactionType.Outcome} />
			</ViewSwitcherPanel>
			<ViewSwitcherPanel id="income" views={['outcome', 'income']}>
				<TransactionCategoriesDataTable type={TransactionType.Income} />
			</ViewSwitcherPanel>
		</Layout>
	);
}
