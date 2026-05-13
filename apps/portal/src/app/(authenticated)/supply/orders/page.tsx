import type { Metadata } from 'next';

import { CreateBaseSupplyOrderButton } from '@/app-configuration/create-buttons/create-base-supply-order-button';
import { SupplyOrdersDataTable } from '@/app-configuration/data-tables/supply-orders';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Заказы',
};

export default function ResourceOrdersPage() {
	return (
		<Layout
			navBar={{
				title: 'Заказы',
				top: {
					right: <CreateBaseSupplyOrderButton resources={[]} />,
					search: true,
				},
			}}
		>
			<SupplyOrdersDataTable />
		</Layout>
	);
}
