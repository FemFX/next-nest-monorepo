import { MutualSettlementsDataTable } from '@/app-configuration/data-tables/mutual-settlements';
import { Layout } from '@/components/layout';

export default async function MutualSettlementsPage() {
	return (
		<Layout
			navBar={{
				title: 'Взаиморасчеты',
				top: { viewSwitcher: ['subcontractors', 'suppliers', 'clients'] },
			}}
		>
			<MutualSettlementsDataTable />
		</Layout>
	);
}
