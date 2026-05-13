import type { Metadata } from 'next';

import { CreateStageButton } from '@/app-configuration/create-buttons/create-stage-button';
import { StagesDataTable } from '@/app-configuration/data-tables/stages';
import { Layout } from '@/components/layout';

export const metadata: Metadata = {
	title: 'Справочник этапов',
};

export default async function StagesPage() {
	return (
		<Layout
			navBar={{
				title: 'Справочник этапов',
				top: { right: <CreateStageButton />, search: true },
			}}
		>
			<StagesDataTable />
		</Layout>
	);
}
