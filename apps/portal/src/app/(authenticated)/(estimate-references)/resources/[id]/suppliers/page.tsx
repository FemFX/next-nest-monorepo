import { resourcesService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { CreateSupplierOnResourceButton } from '@/app-configuration/create-buttons/create-resource-supplier-button';
import { SupplierOnResourcesDataTable } from '@/app-configuration/data-tables/resource-suppliers';
import { getResourceTitle } from '@/utils/get-resource-title';

import { ResourceLayout } from '../_components/_layout';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return resourcesService
		.getResource(Number(id))
		.then(({ data: { title } }) => ({
			title: getResourceTitle('Ресурсы', title),
		}))
		.catch(() => ({}));
}

export default async function ResourceSuppliersPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const resourceId = Number(id);

	return (
		<ResourceLayout
			navBar={{
				top: {
					right: <CreateSupplierOnResourceButton resourceId={resourceId} />,
				},
			}}
			resourceId={resourceId}
		>
			<SupplierOnResourcesDataTable resourceId={resourceId} />
		</ResourceLayout>
	);
}
