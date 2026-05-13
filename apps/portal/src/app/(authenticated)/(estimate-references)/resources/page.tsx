import type { Metadata } from 'next';

import { CreateResourceButton } from '@/app-configuration/create-buttons/create-resource-button';
import { ResourcesDataTable } from '@/app-configuration/data-tables/resources';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Справочник ресурсов',
};

export default function ResourcesPage() {
	return (
		<Layout
			navBar={{
				title: 'Справочник ресурсов',
				top: { right: <CreateResourceButton />, search: true },
			}}
		>
			<ResourcesDataTable />
		</Layout>
	);
}
