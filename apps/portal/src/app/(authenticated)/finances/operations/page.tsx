import type { Metadata } from 'next';

import { Layout } from '@/components/layout';
import { OperationsActions } from './_actions';
import { OperationsTable } from './_table';
import { OperationsTabs } from './_tabs';

export const metadata: Metadata = {
	title: 'Денежные операции',
};

export default async function TransactionsPage() {
	return (
		<Layout
			navBar={{
				title: 'Денежные операции',
				top: {
					right: <OperationsActions />,
					search: true,
				},
				tabsSlot: <OperationsTabs />,
			}}
		>
			<OperationsTable />
		</Layout>
	);
}
