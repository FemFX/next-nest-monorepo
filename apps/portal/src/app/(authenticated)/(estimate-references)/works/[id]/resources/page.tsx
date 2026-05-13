import { worksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { CreateResourceOnWorkButton } from '@/app-configuration/create-buttons/create-work-resource-button';
import { WorkResourcesDataTable } from '@/app-configuration/data-tables/work-resources';
import { getResourceTitle } from '@/utils/get-resource-title';

import { WorkLayout } from '../_components/_layout';

type Params = Promise<{ id: string }>;

export async function generateMetadata({
	params,
}: {
	params: Params;
}): Promise<Metadata> {
	const { id } = await params;
	return worksService
		.getWork(Number(id))
		.then(({ data: { title } }) => ({
			title: getResourceTitle('Работы', title),
		}))
		.catch(() => ({}));
}

export default async function WorkResourcesPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const workId = Number(id);

	return (
		<WorkLayout
			workId={workId}
			navBar={{
				top: { right: <CreateResourceOnWorkButton workId={workId} /> },
			}}
		>
			<WorkResourcesDataTable workId={workId} />
		</WorkLayout>
	);
}
