import { SupplyResourceRequestsDataTable } from '@/app-configuration/data-tables/supply-resource-requests';
import { Layout } from '@/components/layout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'Потребности',
};

export default function SupplyResourceRequestsPage() {
	return (
		<Layout
			navBar={{
				title: 'Потребности',
				// top: { right: <CreateResourceRequestButton />, search: true },
				top: { search: true },
			}}
		>
			<SupplyResourceRequestsDataTable />
		</Layout>
	);
}
