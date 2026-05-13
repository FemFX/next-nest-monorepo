import client from '@manage-easy/sdk/client';
import { notFound } from 'next/navigation';

import { InnerPage } from '@/app/(authenticated)/projects/construction/[id]/storage/_inner';
import { storageSearchParamsCache } from '@/app/(authenticated)/storage/_v2/search-params.parser';
import { getFolderQueryOptions } from '@manage-easy/sdk/hooks/folders';
import { getStorageItemsQueryOptions } from '@manage-easy/sdk/hooks/storage';
import {
	HydrationBoundary,
	QueryClient,
	dehydrate,
} from '@tanstack/react-query';
import { ProjectNavBar } from '../_components/project-nav-bar';
import { generateProjectMetadata } from '../_utils/generate-metadata';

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
	const projectId = Number(id);
	const project = await client<{ folderId: number }>({
		method: 'get',
		url: `/api/projects/${id}/folderId`,
		headers: {
			'Content-Type': 'multipart/form-data',
		},
	})
		.then((e) => e.data)
		.catch(() => null);

	if (!project) {
		return notFound();
	}

	const query = new QueryClient();

	const { folderId } = storageSearchParamsCache.parse(await searchParams);

	await query.prefetchQuery(
		getFolderQueryOptions(folderId || project.folderId),
	);
	await query.prefetchQuery(
		getStorageItemsQueryOptions({ folderId: folderId || project.folderId }),
	);

	return (
		<>
			<ProjectNavBar
				top={{
					viewSwitcher: ['grid', 'table'],
				}}
				selectedTab="storage"
				projectId={projectId}
				pathname={`/projects/construction/${projectId}/storage`}
			/>
			<HydrationBoundary state={dehydrate(query)}>
				<InnerPage projectId={projectId} initialFolderId={project.folderId} />
			</HydrationBoundary>
		</>
	);
}
