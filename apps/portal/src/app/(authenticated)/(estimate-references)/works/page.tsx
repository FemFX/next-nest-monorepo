import type { Metadata } from 'next';

import { CreateWorkButton } from '@/app-configuration/create-buttons/create-work-button';
import { WorksDataTable } from '@/app-configuration/data-tables/works';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Справочник работ',
};

export default function WorksPage() {
	return (
		<Layout
			navBar={{
				title: 'Справочник работ',
				top: {
					right: <CreateWorkButton />,
					search: true,
				},
			}}
		>
			<WorksDataTable />
		</Layout>
	);
}
