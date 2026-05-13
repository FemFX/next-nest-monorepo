import { worksService } from '@manage-easy/sdk/axios';
import type { Metadata } from 'next';

import { CreateSubcontractorOnWorkButton } from '@/app-configuration/create-buttons/create-work-subcontractor-button';
import { SubcontractorOnWorksDataTable } from '@/app-configuration/data-tables/work-subcontractors';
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

export default async function WorkSubcontractorsPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const workId = Number(id);

	return (
		<WorkLayout
			workId={workId}
			navBar={{
				top: { right: <CreateSubcontractorOnWorkButton workId={workId} /> },
			}}
		>
			<SubcontractorOnWorksDataTable workId={workId} />
		</WorkLayout>
	);
}
