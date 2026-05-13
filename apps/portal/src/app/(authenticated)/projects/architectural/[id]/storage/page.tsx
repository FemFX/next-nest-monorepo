import { architecturalProjectsService } from '@manage-easy/sdk/axios';
import { notFound } from 'next/navigation';

import { storageSearchParamsCache } from '@/app/(authenticated)/storage/_v2/search-params.parser';
import { routes } from '@/lib/routes';
import { getFolderQueryOptions } from '@manage-easy/sdk/hooks/folders';
import { getStorageItemsQueryOptions } from '@manage-easy/sdk/hooks/storage';
import {
	HydrationBoundary,
	QueryClient,
	dehydrate,
} from '@tanstack/react-query';
import { ArchitecturalProjectNavBar } from '../_components/architectural-project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';
import { InnerPage } from './_inner';

export const generateMetadata = generateProjectMetadata('Диск');

type Params = Promise<{ id: string }>;
type SearchParams = Promise<{ folderId: string }>;

export default async function ProjectStoragePage({
	params,
	searchParams,
}: {
	params: Params;
	searchParams: SearchParams;
}) {
	const { id } = await params;
	const architecturalProjectId = Number(id);
	const pathname = routes.architecturalProjectStorage(id);
	const project = await architecturalProjectsService
		.getArchitecturalProject(architecturalProjectId)
		.then((e) => e.data)
		.catch(() => null);
	if (!project) {
		return notFound();
	}
	const query = new QueryClient();

	const { folderId } = storageSearchParamsCache.parse(await searchParams);

	await query.prefetchQuery(
		getFolderQueryOptions(folderId || project.folder.id),
	);
	await query.prefetchQuery(
		getStorageItemsQueryOptions({ folderId: folderId || project.folder.id }),
	);

	return (
		<>
			<ArchitecturalProjectNavBar
				top={{
					viewSwitcher: ['grid', 'table'],
				}}
				selectedTab="storage"
				architecturalProjectId={architecturalProjectId}
				pathname={pathname}
			/>
			<HydrationBoundary state={dehydrate(query)}>
				<InnerPage
					projectId={architecturalProjectId}
					initialFolderId={project.folder.id}
				/>
			</HydrationBoundary>
		</>
	);
}
