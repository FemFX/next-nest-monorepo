import { CreateSupplyRequestButton } from '@/app-configuration/create-buttons/create-supply-request-button';
import { SupplyRequestsDataTable } from '@/app-configuration/data-tables/supply-requests';
import { Layout } from '@/components/layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Потребности',
};

export default function SupplyRequestsPage() {
	return (
		<Layout
			navBar={{
				title: 'Заявки',
				top: { right: <CreateSupplyRequestButton /> },
			}}
		>
			<SupplyRequestsDataTable />
		</Layout>
	);
}
