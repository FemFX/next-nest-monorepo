import { getProjectMediaQueryOptions } from '@manage-easy/sdk/hooks/projectMedia';
import { getProjectReportsQueryOptions } from '@manage-easy/sdk/hooks/projectReports';
import { getProjectWorksQueryOptions } from '@manage-easy/sdk/hooks/projectsWorks';
import {
	HydrationBoundary,
	QueryClient,
	dehydrate,
} from '@tanstack/react-query';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { ProjectConstructionPageInner } from './_components/inner';

export const generateMetadata = generateProjectMetadata('Строительство');

type Params = Promise<{ id: string }>;

export default async function ProjectConstructionPage({
	params,
}: { params: Params }) {
	const { id } = await params;
	const projectId = Number(id);
	const query = new QueryClient();

	await query.prefetchQuery(getProjectReportsQueryOptions({ projectId }));
	await query.prefetchQuery(getProjectMediaQueryOptions({ projectId }));
	await query.prefetchQuery(getProjectWorksQueryOptions({ projectId }));

	return (
		<HydrationBoundary state={dehydrate(query)}>
			<ProjectConstructionPageInner projectId={projectId} />
		</HydrationBoundary>
	);
}
